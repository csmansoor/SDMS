// SDMS — interactions
const nav=document.getElementById('nav');
addEventListener('scroll',()=>nav.classList.toggle('scrolled',scrollY>12));

// scroll-reveal
const io=new IntersectionObserver((es)=>{es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.15,rootMargin:'0px 0px -8% 0px'});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));

// stat count-up
const cu=new IntersectionObserver((es)=>{es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target,t=+el.dataset.count,sfx=el.dataset.suffix||'';let n=0;const step=Math.max(1,Math.round(t/40));const tick=()=>{n+=step;if(n>=t){el.textContent=t+sfx;}else{el.textContent=n+sfx;requestAnimationFrame(tick);}};tick();cu.unobserve(el);});},{threshold:.6});
document.querySelectorAll('[data-count]').forEach(el=>cu.observe(el));

// mobile menu
const burger=document.querySelector('.burger'),links=document.querySelector('.nav-links');
if(burger){
  burger.addEventListener('click',()=>links.classList.toggle('open'));
  links.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>links.classList.remove('open')));
}

// Apple-style scroll-driven reveal for app screenshots
(function(){
  const phones=[].slice.call(document.querySelectorAll('.scroll-phone img'));
  if(!phones.length) return;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.body.classList.add('sp');
  let ticking=false;
  function update(){
    ticking=false;
    const vh=innerHeight||document.documentElement.clientHeight;
    for(let i=0;i<phones.length;i++){
      const img=phones[i], r=img.getBoundingClientRect(), center=r.top+r.height/2;
      let p=(vh-center)/(vh*0.62);
      p=p<0?0:(p>1?1:p);
      const e=1-Math.pow(1-p,3); // easeOutCubic
      img.style.transform='translateY('+((1-e)*80).toFixed(1)+'px) scale('+(0.88+e*0.12).toFixed(4)+')';
      img.style.opacity=(0.1+0.9*e).toFixed(3);
    }
  }
  function onScroll(){ if(!ticking){ticking=true;requestAnimationFrame(update);} }
  addEventListener('scroll',onScroll,{passive:true});
  addEventListener('resize',onScroll);
  addEventListener('load',update);
  update();
})();
