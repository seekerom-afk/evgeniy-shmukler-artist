const by=id=>document.getElementById(id), V=by('vp'), F=by('full'), D=by('viewer');
const labels={
 ru:['Работы','Ко всем работам','Выставка','Международный выставочный комплекс','Тверская 9, Москва','Рассмотреть в деталях','Перемещайте изображение','Закрыть','Увеличить','Уменьшить'],
 en:['Works','All works','Exhibition','International Exhibition Complex','Tverskaya 9, Moscow','Explore the details','Pan to explore','Close','Zoom in','Zoom out'],
 he:['עבודות','לכל העבודות','תערוכה','International Exhibition Complex','טברסקאיה 9, מוסקבה','לצפייה בפרטים','אפשר לגרור את התמונה','סגירה','הגדלה','הקטנה']};
const params=new URLSearchParams(location.search), slug=document.documentElement.dataset.work||params.get('work'), work=works.find(w=>w.slug===slug);
const pagerText={ru:['Предыдущая работа','Следующая работа'],en:['Previous work','Next work'],he:['העבודה הקודמת','העבודה הבאה']};
const workHref=(w,l)=>'work/'+w.slug+'/?lang='+l, gridThumb=w=>w.thumb.replace('images/','images/grid/').replace(/\.\w+$/,'.webp');
function language(l){
 const t=labels[l], root=document.documentElement; root.lang=l;root.dir=l==='he'?'rtl':'ltr';document.title=(work?work.title[l]:t[0])+' · Evgeniy Shmukler';
 const path='?lang='+l;by('back').href=path;by('back').textContent=t[1];by('catalog').hidden=!!work;by('detail').hidden=!work;
 document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===l)));
 if(renderSection(l,work,params.get('page')))return;
 if(!work){
 by('sectionTitle').textContent=t[0];by('grid').replaceChildren(...works.map(w=>{
 const a=document.createElement('a');a.className='tile';a.href=workHref(w,l);
 const frame=document.createElement('span');frame.className='frame';const img=new Image();img.loading='lazy';img.decoding='async';img.src=gridThumb(w);img.alt='';frame.append(img);
 const title=document.createElement('bdi');title.className='caption';title.textContent=w.title[l];const year=document.createElement('small');year.textContent=w.year;
 a.append(frame,title,year);return a}));return}
 by('titleText').textContent=work.title[l];by('year').textContent=work.year;by('dimensions').textContent=work.size[l];by('material').textContent=work.materials[l];by('support').textContent=({ru:'Основа: ',en:'Support: ',he:'מצע: '})[l]+work.support[l].replace(/^./u,c=>c.toLocaleLowerCase(l));document.querySelector('.venue').hidden=!work.exhibition;
 by('venue').dir=l==='he'?'ltr':'auto';by('venue').replaceChildren(t[3]+' ');const brand=document.createElement('span');brand.style.whiteSpace='nowrap';brand.textContent='Art-space';by('venue').append(brand);by('address').innerHTML=t[4]+' · <bdi dir="ltr">2025–2026</bdi>';
 ['label','enter','hint','closeView'].forEach((id,i)=>by(id).textContent=t[[2,5,6,7][i]]);by('plus').ariaLabel=t[8];by('minus').ariaLabel=t[9];by('mini').alt=F.alt=work.title[l];by('art').ariaLabel=t[5];by('mini').src=work.slug==='ashamed-before-people'?'pered-isolated-900.webp':work.thumb;
 const i=works.indexOf(work),prev=works[(i-1+works.length)%works.length],next=works[(i+1)%works.length];
 by('prev').href=workHref(prev,l);by('prev').textContent=pagerText[l][0];by('next').href=workHref(next,l);by('next').textContent=pagerText[l][1];
}
document.querySelectorAll('[data-lang]').forEach(b=>b.onclick=()=>{const u=new URL(location.href);u.searchParams.set('lang',b.dataset.lang);history.replaceState(null,'',u);language(b.dataset.lang)});language(Object.hasOwn(labels,params.get('lang'))?params.get('lang'):'ru');
let step=1, drag=null;function fit(){return Math.min(V.clientWidth/work.dim[0],V.clientHeight/work.dim[1],1)}
function size(n,x,y){step=n;const ratio=fit()**(1-n/3);const w=Math.round(work.dim[0]*ratio),h=Math.round(work.dim[1]*ratio);F.style.width=w+'px';F.style.height=h+'px';V.scrollLeft=x*w-V.clientWidth/2;V.scrollTop=y*h-V.clientHeight/2;by('minus').disabled=n===0;by('plus').disabled=n===3}
function openAt(x,y){D.showModal();document.body.style.overflow='hidden';F.src=work.full;size(2,x,y);V.focus()}
function zoom(d){const a=F.getBoundingClientRect(),b=V.getBoundingClientRect();size(Math.min(3,Math.max(0,step+d)),(b.left+V.clientWidth/2-a.left)/a.width, Math.min(1,(b.top+V.clientHeight/2-a.top)/a.height))}
by('art').onclick=e=>{const r=by('mini').getBoundingClientRect();openAt(e.detail?(e.clientX-r.left)/r.width:.5,e.detail?(e.clientY-r.top)/r.height:.5)};by('enter').onclick=()=>openAt(.5,.5);
by('minus').onclick=()=>zoom(-1);by('plus').onclick=()=>zoom(1);by('closeView').onclick=()=>D.close();D.onclose=()=>{document.body.style.overflow='';drag=null};
V.onpointerdown=e=>{if(e.pointerType==='mouse'&&e.button===0){V.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,V.scrollLeft,V.scrollTop]}};V.onpointermove=e=>{if(drag){V.scrollLeft=drag[2]+drag[0]-e.clientX;V.scrollTop=drag[3]+drag[1]-e.clientY}};V.onpointerup=V.onlostpointercapture=()=>drag=null;
