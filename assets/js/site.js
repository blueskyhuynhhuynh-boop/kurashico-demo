/* ---- language switch ---- */
function setLang(lang){
  document.querySelectorAll('[data-en]').forEach(function(el){
    el.textContent = el.dataset[lang] || el.dataset.en;
  });
  document.querySelectorAll('[data-en-ph]').forEach(function(el){
    el.placeholder = el.dataset[lang+'Ph'] || el.dataset.enPh;
  });
  document.documentElement.lang = lang;
  document.querySelectorAll('.langs button, .foot-langs button').forEach(function(b){
    b.classList.toggle('active', b.dataset.lang===lang);
  });
  try{ localStorage.setItem('kurashico_lang', lang); }catch(e){}
}
document.querySelectorAll('[data-lang]').forEach(function(b){
  b.addEventListener('click', function(){ setLang(b.dataset.lang); });
});
/* restore saved language */
try{
  var saved = localStorage.getItem('kurashico_lang');
  if(saved && saved!=='en'){ setLang(saved); }
}catch(e){}

/* ---- header scrolled + parallax ---- */
var hdr=document.getElementById('hdr'), collage=document.getElementById('collage'), hbg=document.getElementById('heritageBg');
var ticking=false;
function onScroll(){
  var y=window.scrollY;
  if(hdr) hdr.classList.toggle('scrolled', y>20);
  if(collage) collage.style.transform='translateY('+(y*0.12)+'px)';
  if(hbg){
    var r=hbg.parentElement.getBoundingClientRect();
    hbg.style.transform='translateY('+(r.top*-0.08)+'px)';
  }
  ticking=false;
}
window.addEventListener('scroll', function(){ if(!ticking){ requestAnimationFrame(onScroll); ticking=true; } });
onScroll();

/* ---- reveal on scroll ---- */
var io=new IntersectionObserver(function(entries){
  entries.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
}, {threshold:0.12, rootMargin:'0px 0px -8% 0px'});
document.querySelectorAll('.reveal').forEach(function(el){ io.observe(el); });

/* ---- mobile menu ---- */
var burger=document.getElementById('burger'), menu=document.getElementById('menu');
if(burger && menu){
  burger.addEventListener('click', function(){ menu.classList.toggle('open'); });
  menu.querySelectorAll('a').forEach(function(a){ a.addEventListener('click', function(){ menu.classList.remove('open'); }); });
}

/* ---- demo form (only where present) ---- */
var inq=document.getElementById('inq');
if(inq){
  inq.addEventListener('submit', function(e){
    e.preventDefault();
    this.style.display='none';
    var t=document.getElementById('thanks');
    if(t) t.classList.add('show');
  });
}
