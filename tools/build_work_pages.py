#!/usr/bin/env python3
"""Создаёт отдельную страницу для каждой работы: docs/work/<slug>/index.html.

Зачем: Telegram, Facebook и поисковики не выполняют скрипты, поэтому видят
только заголовок и картинку из HTML. У каждой работы теперь свой заголовок,
описание и превью (docs/images/og/<slug>.jpg). Сама страница работает так же,
как ?work=<slug>: это копия index.html с <base href="../../">.

Запускать из корня репозитория после любой правки works.js или index.html:
    python3 tools/build_work_pages.py
Нужен Pillow (pip install pillow).
"""
import html, json, os, re, shutil
from PIL import Image

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'docs')
SITE = 'https://seekerom-afk.github.io/evgeniy-shmukler-artist/'
LANG = 'ru'


def load_works():
    src = open(os.path.join(ROOT, 'works.js'), encoding='utf-8').read()
    body = src[src.index('['):src.rindex(']') + 1]
    return json.loads(body)


def og_image(work):
    out_rel = 'images/og/%s.jpg' % work['slug']
    out = os.path.join(ROOT, out_rel)
    src = os.path.join(ROOT, work['full'])
    if work['slug'] == 'ashamed-before-people':
        src = os.path.join(ROOT, 'pered-isolated-full.webp')
    im = Image.open(src)
    im.thumbnail((1200, 1200), Image.LANCZOS)
    if im.mode in ('RGBA', 'LA', 'P'):
        im = im.convert('RGBA')
        bg = Image.new('RGB', im.size, '#fdfdfc')
        bg.paste(im, mask=im.getchannel('A'))
        im = bg
    im.convert('RGB').save(out, 'JPEG', quality=84, optimize=True, progressive=True)
    return out_rel, im.size


def set_meta(page, attr, key, value):
    pattern = re.compile(r'<meta %s="%s" content="[^"]*">' % (attr, re.escape(key)))
    tag = '<meta %s="%s" content="%s">' % (attr, key, html.escape(value, quote=True))
    if pattern.search(page):
        return pattern.sub(lambda _: tag, page, count=1)
    return page.replace('</title>', '</title>' + tag, 1)


def main():
    template = open(os.path.join(ROOT, 'index.html'), encoding='utf-8').read()
    works = load_works()
    os.makedirs(os.path.join(ROOT, 'images', 'og'), exist_ok=True)
    shutil.rmtree(os.path.join(ROOT, 'work'), ignore_errors=True)
    for w in works:
        img_rel, (iw, ih) = og_image(w)
        title = w['title'][LANG] + ' · Евгений Шмуклер'
        desc = '%s · %s. %s' % (w['year'], w['size'][LANG], w['materials'][LANG])
        url = SITE + 'work/%s/' % w['slug']
        page = template.replace('<html lang="ru">', '<html lang="ru" data-work="%s">' % w['slug'], 1)
        page = page.replace('<meta charset="utf-8">', '<meta charset="utf-8"><base href="../../">', 1)
        page = re.sub(r'<title>[^<]*</title>', lambda _: '<title>%s</title>' % html.escape(title), page, count=1)
        page = set_meta(page, 'name', 'description', desc)
        page = set_meta(page, 'property', 'og:title', title)
        page = set_meta(page, 'property', 'og:description', desc)
        page = set_meta(page, 'property', 'og:image', SITE + img_rel)
        page = set_meta(page, 'property', 'og:image:width', str(iw))
        page = set_meta(page, 'property', 'og:image:height', str(ih))
        page = set_meta(page, 'property', 'og:url', url)
        page = page.replace('</title>', '</title><link rel="canonical" href="%s">' % url, 1)
        d = os.path.join(ROOT, 'work', w['slug'])
        os.makedirs(d, exist_ok=True)
        open(os.path.join(d, 'index.html'), 'w', encoding='utf-8').write(page)
        print('work/%s/' % w['slug'], img_rel, '%dx%d' % (iw, ih))


if __name__ == '__main__':
    main()
