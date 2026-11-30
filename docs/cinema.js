const cinema=document.getElementById('cinema'), movie=document.getElementById('cinemaVideo');
const closeFilm=document.getElementById('cinemaClose');
let opener=null, wasFullscreen=false;
document.getElementById('editorial').addEventListener('click',e=>{
 const cover=e.target.closest('button[data-film]');if(!cover)return;
 opener=cover;
 const lang=document.documentElement.lang;
 document.getElementById('cinemaTitle').textContent=cover.dataset.title;
 closeFilm.textContent={ru:'Закрыть',en:'Close',he:'סגירה'}[lang];
 movie.setAttribute('aria-label',cover.dataset.title);
 movie.poster=cover.querySelector('img').src;
 movie.src='exhibition/'+cover.dataset.film+'.mp4';
 cinema.showModal();
 document.body.style.overflow='hidden';
 if(cinema.requestFullscreen)cinema.requestFullscreen().catch(()=>{});
 movie.play().catch(()=>{});
});
closeFilm.addEventListener('click',()=>cinema.close());
document.addEventListener('fullscreenchange',()=>{
 if(document.fullscreenElement===cinema)wasFullscreen=true;
 else if(!document.fullscreenElement&&wasFullscreen&&cinema.open)cinema.close();
});
cinema.addEventListener('close',()=>{
 wasFullscreen=false; movie.pause(); movie.removeAttribute('src'); movie.load();
 if(document.fullscreenElement===cinema)document.exitFullscreen().catch(()=>{});
 document.body.style.overflow=''; opener?.focus();
});
