const englishColumns=[
        [
          "The works combine acrylic, wood, copper wire, pre-revolutionary hand-forged nails, gauze, broken and stained glass, molten tin, textile fibre, relief compounds, photographs, and found objects.",
          "Original clippings from newspapers, magazines, books, and photo almanacs from the Soviet era and earlier are especially important.",
        ],
        [
          "These are not contemporary printouts, but physical archival materials carrying histories of their own.",
          "Disparate elements are brought together by a final polymer coating into a single physical body.",
          "Recurring motifs include eyes and glass.",
        ],
        [
          "The visual language has affinities with Neo-Expressionism and the aesthetics of Art Brut, but is not confined to any single movement.",
          "What matters more to Evgeniy is the freedom of material and process, a sense of layering, and the possibility of sustained looking.",
        ],
      ];
const sectionsText={
ru:{nav:['Автор','Работы','Выставки','Контакты'],menu:'Разделы',portrait:'Евгений Шмуклер на выставке',process:'Евгений за работой',window:'Евгений у окна',photo:'Вид экспозиции',mail:'Электронная почта',critic:'Карина Арго'},
en:{nav:['Artist','Works','Exhibitions','Contact'],menu:'Sections',portrait:'Evgeniy Shmukler at the exhibition',process:'Evgeniy at work',window:'Evgeniy by the window',photo:'Installation view',mail:'Email',critic:'Karina Argo'},
he:{nav:['האמן','עבודות','תערוכות','יצירת קשר'],menu:'מדורים',portrait:'יבגני שמוקלר בתערוכה',process:'יבגני בעבודה',window:'יבגני ליד החלון',photo:'מראה התצוגה',mail:'דוא״ל',critic:'קרינה ארגו'}};
const sectionKeys=['artist','works','exhibitions','contact'];
function renderSection(lang,work,requested){
 const key=(!work&&sectionKeys.includes(requested))?requested:'works';
 const t=sectionsText[lang],u=ui[lang],a=artistText[lang],h=exhibitionHistory[lang];
 const nav=document.querySelector('#sectionsNav');nav.setAttribute('aria-label',t.menu);
 nav.replaceChildren(...sectionKeys.map((k,i)=>{const el=document.createElement(k===key&&!work?'span':'a');if(el.tagName==='A')el.href='?lang='+lang+(k==='works'?'':'&page='+k);if(k===key)el.setAttribute('aria-current',work?'location':'page');el.textContent=t.nav[i];return el}));
 const page=document.querySelector('#editorial');page.hidden=key==='works';if(page.hidden)return false;
 document.querySelector('#catalog').hidden=true;document.title=t.nav[sectionKeys.indexOf(key)]+' · Evgeniy Shmukler';
 const paras=list=>list.map(p=>'<p>'+p+'</p>').join('');
 const still=(file,alt)=>'<img loading="lazy" src="'+file+'" alt="'+alt+'">';
 const section=(pic,copy,cl='')=>'<section class="spread '+cl+'"><div class="plate">'+pic+'</div><div class="prose">'+copy+'</div></section>';
 const head=x=>'<h2>'+x+'</h2>';
 const playLabel={ru:'Смотреть видео',en:'Play video',he:'הפעלת הסרטון'}[lang];
 const media=(file,poster,label)=>'<button type="button" class="film-cover" data-film="'+file+'" data-title="'+label+'" aria-haspopup="dialog" aria-label="'+playLabel+': '+label+'"><img src="exhibition/'+poster+'.jpg" alt=""><span class="play-icon" aria-hidden="true"></span></button>';
 const title='<h1>'+t.nav[sectionKeys.indexOf(key)]+'</h1>';
 if(key==='artist'){
 page.innerHTML=section(still('artist/evgeniy-with-work.jpg',t.portrait),'<p class="eyebrow">'+t.nav[0]+'</p><h1>'+a.name+'</h1>'+paras([a.lead]),'intro')+
 section(still('artist/berlin-process.jpg',t.process),head(a.practiceTitle)+paras(a.practice))+
 section(still('artist/windowsill.jpg',t.window),head(a.workTitle)+paras(a.work),'reverse')+
 '<section class="last-copy">'+head(a.materialsTitle)+'<div class="cols">'+(lang==='en'?englishColumns:a.materials.map(p=>[p])).map(c=>'<div>'+paras(c)+'</div>').join('')+'</div></section>';
 }else if(key==='exhibitions'){
 const paragraphs=h.paragraphs.slice();
 const last=paragraphs.length-1;
 for(const piece of works.filter(piece=>piece.exhibition)){
   const title=piece.title[lang];
   const link='<a class="work-reference" href="work/'+piece.slug+'/?lang='+lang+'"><bdi>'+title+'</bdi></a>';
   paragraphs[last]=paragraphs[last].replace(title,()=>link);
 }
 const historyCopy=paras(paragraphs).replaceAll('International Exhibition Complex Art-space','<bdi>International Exhibition Complex Art-space</bdi>').replaceAll('Art-space','<span class="unbroken">Art-space</span>');
 const viewsLabel={ru:'Виды экспозиции',en:'Installation views',he:'מראות התצוגה'}[lang];
 const views='<section class="exhibition-views" aria-label="'+viewsLabel+'">'+head(viewsLabel)+'<div class="views-grid">'+['room-03','room-04','room-05','portrait'].map(f=>'<img loading="lazy" decoding="async" src="exhibition/'+f+'.jpg" alt="'+t.photo+'">').join('')+'</div></section>';
 const channel={ru:'Автор популярного Telegram-канала',en:'Author of the popular Telegram channel',he:'כותבת ערוץ הטלגרם הפופולרי'}[lang];
 const channelLink='<p class="channel">'+channel+' <a href="https://t.me/zhertva_gedonizma"><bdi>«Жертва гедонизма»</bdi></a>.</p>';
 page.innerHTML='<div class="exhibition-story"><section class="exhibition-opening"><p class="eyebrow">'+t.nav[2]+'</p><div class="prose"><h1>'+h.title+'</h1>'+historyCopy+'</div><div class="room-film">'+media('the-room','the-room-frame',u.room)+head(u.room)+paras([u.roomText])+'</div></section>'+views+
 '<section class="exhibition-response"><div class="prose">'+head(u.critic)+'<p class="critic-name">'+t.critic+'</p>'+paras([u.criticText])+channelLink+'</div>'+media('karina-argo','room-06',u.critic)+'</section></div>';
 }else{
 page.innerHTML='<section class="contact-sheet">'+title+'<div class="contact-items"><p class="eyebrow">'+t.mail+'</p><a class="email" href="mailto:seekerom@gmail.com" dir="ltr">seekerom@gmail.com</a><div class="social"><a href="https://wa.me/972586862152" rel="noreferrer" target="_blank">WhatsApp</a><a href="https://t.me/EvgeniyShmukler" rel="noreferrer" target="_blank">Telegram</a></div></div></section>';
 }
 return true;
}
