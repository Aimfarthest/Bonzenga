/* Chargé dans <head> : gère logo, favicon et hero sans clignotement ni image cassée */
(function(){
var cs=document.currentScript,ROOT=cs?cs.src.replace(/js\/boot\.js.*$/,""):"/";
document.addEventListener("error",function(e){var i=e.target;if(!i||i.tagName!=="IMG"||!i.getAttribute("data-base"))return;
  var t=(i.getAttribute("data-try")||"").split(",").filter(Boolean);
  if(t.length){var x=t.shift();i.setAttribute("data-try",t.join(","));i.src=i.getAttribute("data-base")+"."+x}
  else if(i.getAttribute("data-fallback")){var f=i.getAttribute("data-fallback");i.removeAttribute("data-fallback");i.removeAttribute("data-base");i.src=f}
  else if(i.closest(".ph"))i.remove();else i.classList.add("miss")},true);
document.addEventListener("load",function(e){var i=e.target;if(i&&i.tagName==="IMG")i.classList.add("ok")},true);
function find(base,exts,cb){var k=0;(function n(){if(k>=exts.length)return cb(null);var u=base+"."+exts[k++],im=new Image();im.onload=function(){cb(u)};im.onerror=n;im.src=u})()}
document.addEventListener("DOMContentLoaded",function(){
  [].forEach.call(document.images,function(i){if(i.complete&&i.naturalWidth)i.classList.add("ok")});
  find(ROOT+"images/favicon/favicon",["webp","png","svg","jpg"],function(u){if(!u)return;var l=document.querySelector('link[rel="icon"]');if(!l){l=document.createElement("link");l.rel="icon";document.head.appendChild(l)}
    if(l.getAttribute("href")!==u&&l.href!==u){l.href=u;l.type={svg:"image/svg+xml",png:"image/png",webp:"image/webp",jpg:"image/jpeg"}[u.split(".").pop()]}});
  var h=document.querySelector(".hero[data-bg]");
  if(h)find(ROOT+"images/hero/fond",["webp","jpg","png"],function(u){if(!u)return;h.style.setProperty("--hero-img",'url("'+u+'")');h.classList.add("has-bg")});
  setTimeout(function(){[].forEach.call(document.images,function(i){if(i.naturalWidth)i.classList.add("ok")})},2500);
});
})();
