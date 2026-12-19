document.documentElement.classList.add("js");
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];

// mobile menu
const burger=$(".burger"),links=$(".navlinks");
burger&&burger.addEventListener("click",()=>links.classList.toggle("open"));

// scroll reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.12});
$$(".reveal").forEach(el=>io.observe(el));

// smooth page transition
$$("a[href$='.html']").forEach(a=>a.addEventListener("click",e=>{
  if(a.target||e.metaKey||e.ctrlKey)return;
  e.preventDefault();document.body.classList.add("leaving");
  setTimeout(()=>location.href=a.href,250);
}));
addEventListener("pageshow",e=>{if(e.persisted)document.body.classList.remove("leaving")});

// project filter
$$(".chip").forEach(c=>c.addEventListener("click",()=>{
  $$(".chip").forEach(x=>x.classList.remove("on"));c.classList.add("on");
  const f=c.dataset.filter;
  $$("#projectGrid .card").forEach(card=>{
    const show=f==="all"||card.dataset.type===f;
    card.classList.toggle("hide",!show);
    if(show){card.classList.remove("pop");void card.offsetWidth;card.classList.add("pop")}
  });
}));

// copy to clipboard
const toast=$(".toast");
$$("[data-copy]").forEach(el=>el.addEventListener("click",()=>{
  navigator.clipboard&&navigator.clipboard.writeText(el.dataset.copy);
  toast.textContent="Copied to clipboard";toast.classList.add("show");
  setTimeout(()=>toast.classList.remove("show"),1800);
}));

