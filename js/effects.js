(function(){
var BZ=window.BZ,$=BZ.$,$$=BZ.$$,RM=matchMedia("(prefers-reduced-motion:reduce)").matches;
// ondulation au toucher
document.addEventListener("pointerdown",function(e){var t=e.target.closest(".btn,.social a,.opt button,.qty button,.chips a");if(!t||RM||t.disabled)return;var r=t.getBoundingClientRect(),d=document.createElement("span");d.className="rp";d.style.left=(e.clientX-r.left)+"px";d.style.top=(e.clientY-r.top)+"px";t.appendChild(d);setTimeout(function(){d.remove()},650)},{passive:true});
// vol vers le panier
function fly(from){if(!from||RM)return;var a=from.getBoundingClientRect(),c=$("#cart-open"),b=c.getBoundingClientRect(),d=document.createElement("div"),x=b.left+b.width/2-(a.left+a.width/2),y=b.top+b.height/2-(a.top+a.height/2);
  d.className="fly";d.style.left=(a.left+a.width/2-14)+"px";d.style.top=(a.top+a.height/2-14)+"px";document.body.appendChild(d);
  d.animate([{transform:"translate(0,0) scale(1)"},{transform:"translate("+x*.45+"px,"+(y*.45-80)+"px) scale(1.1)",offset:.45},{transform:"translate("+x+"px,"+y+"px) scale(.3)",opacity:.5}],{duration:720,easing:"cubic-bezier(.5,0,.3,1)"}).onfinish=function(){d.remove();c.classList.remove("wig");void c.offsetWidth;c.classList.add("wig")}}
var add=BZ.cart.add;BZ.cart.add=function(id,v,btn){var n=$("#cart-count").textContent;add.apply(this,arguments);if($("#cart-count").textContent!==n)fly(btn)};
// apparition au défilement
var io=window.IntersectionObserver&&new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("on");io.unobserve(e.target)}})},{threshold:.12,rootMargin:"0px 0px -30px"});
function scan(){if(!io)return;var i=0;$$(".card:not(.rv),.cats a:not(.rv),.reass>div:not(.rv),.head:not(.rv),.cta-band:not(.rv)").forEach(function(el){el.classList.add("rv");el.style.setProperty("--rd",(i++%4)*80+"ms");io.observe(el)})}
var q=0;new MutationObserver(function(){cancelAnimationFrame(q);q=requestAnimationFrame(scan)}).observe(document.body,{childList:true,subtree:true});scan();
// menu : bouton panier + compteur
$("#menu-cart").onclick=function(){$("#cart-open").click()};
var cc=$("#cart-count");function sync(){var n=+cc.textContent||0,m=$("#menu-count");m.textContent=n;m.classList.toggle("on",n>0)}new MutationObserver(sync).observe(cc,{childList:true,characterData:true,subtree:true});sync();
// progression de la commande
var f=$("#cart-form");function prog(){var n=0;["nom","tel","ville","adresse"].forEach(function(k){if(f.elements[k].value.trim())n++});if(f.elements.cgv.checked)n++;if(+cc.textContent>0)n++;$("#prog-bar").style.width=Math.round(n/6*100)+"%"}
["input","change","click"].forEach(function(t){f.addEventListener(t,function(){setTimeout(prog,0)})});new MutationObserver(prog).observe(cc,{childList:true,characterData:true,subtree:true});prog();
})();
