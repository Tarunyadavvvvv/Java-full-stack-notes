(function(){
"use strict";
var contentsEl=document.getElementById("contents");
var contentsBtn=document.getElementById("contentsBtn");
function closeContents(){ contentsEl.classList.remove("is-open"); contentsBtn.setAttribute("aria-expanded","false"); }
function toggleContents(){
  var open=contentsEl.classList.toggle("is-open");
  contentsBtn.setAttribute("aria-expanded", open?"true":"false");
}
document.addEventListener("keydown",function(e){ if(e.key==="Escape") closeContents(); });

document.addEventListener("click",function(e){
  if(e.target.closest("#contentsBtn")){ toggleContents(); return; }
  if(e.target.closest(".contents-link")){ closeContents(); return; }
  if(contentsEl.classList.contains("is-open") && !e.target.closest(".contents-panel")){ closeContents(); }

  var fc=e.target.closest(".flip");
  if(fc){ fc.classList.toggle("is-flipped"); return; }

  var opt=e.target.closest(".q__opt");
  if(opt && !opt.disabled){
    var group=opt.closest(".q");
    group.querySelectorAll(".q__opt").forEach(function(o){
      o.disabled=true;
      if(o.getAttribute("data-correct")==="true") o.classList.add("correct");
      else if(o===opt) o.classList.add("incorrect");
    });
    var ex=group.querySelector(".q__explain");
    if(ex) ex.classList.add("is-shown");
  }
});

function initReveal(){
  var els=document.querySelectorAll(".reveal");
  if(!("IntersectionObserver" in window) || !els.length){ els.forEach(function(el){el.classList.add("in-view");}); return; }
  var io=new IntersectionObserver(function(entries,obs){
    entries.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add("in-view"); obs.unobserve(en.target); } });
  },{threshold:.1});
  els.forEach(function(el){ io.observe(el); });
}
initReveal();
})();
