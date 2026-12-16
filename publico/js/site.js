// aparecer ao rolar
(function(){
  const els=document.querySelectorAll(".sobe");
  if(!("IntersectionObserver" in window)){els.forEach(e=>e.classList.add("ok"));return}
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("ok");io.unobserve(e.target)}}),{rootMargin:"0px 0px -8% 0px"});
  els.forEach((e,i)=>{e.style.transitionDelay=(i%4)*70+"ms";io.observe(e)});
})();
