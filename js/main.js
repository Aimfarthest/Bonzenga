(function(){
var C=window.CONFIG,BZ=window.BZ={};
var $=function(s,r){return(r||document).querySelector(s)},$$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};
BZ.$=$;BZ.$$=$$;
BZ.esc=function(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})};
BZ.money=function(n){return n.toLocaleString("fr-FR",{maximumFractionDigits:2})+" "+C.devise};
BZ.cdf=function(n){return Math.round(n*C.tauxCDF).toLocaleString("fr-FR")+" "+C.deviseSecondaire};
BZ.wa=function(t){return"https://wa.me/"+C.whatsapp+"?text="+encodeURIComponent(t)};
BZ.search=function(){return new URLSearchParams(location.search)};
BZ.root=(function(){var s=document.querySelector('script[src$="js/main.js"]');return s?s.getAttribute("src").replace(/js\/main\.js$/,""):""})();
BZ.products=function(){return BZ._p||(BZ._p=fetch(BZ.root+"data/products.json").then(function(r){return r.json()}).catch(function(){return[]}))};
BZ.toast=function(t,lbl,fn){var d=document.createElement("div");d.className="toast";d.setAttribute("role","status");d.textContent=t;
  if(lbl){var b=document.createElement("button");b.textContent=lbl;b.onclick=function(){fn();d.remove()};d.appendChild(b)}
  document.body.appendChild(d);setTimeout(function(){d.remove()},2600)};
try{var q=BZ.search(),u=[];["utm_source","utm_medium","utm_campaign"].forEach(function(k){if(q.get(k))u.push(k+"="+q.get(k))});if(u.length)sessionStorage.setItem("bz_utm",u.join("&"))}catch(e){}
BZ.utm=function(){try{return sessionStorage.getItem("bz_utm")||""}catch(e){return""}};
function hx(c){c=(c||"").toLowerCase();return/blond/.test(c)?"#b98a45":/brun|marron/.test(c)?"#4b2c1d":/roux|cuivr/.test(c)?"#8c3b1c":/bordeaux|rouge/.test(c)?"#5a1420":"#1a130e"}
function art(p){
  if(p.categorie!=="perruques")return'<svg class="art" viewBox="0 0 300 400" aria-hidden="true"><rect x="112" y="120" width="76" height="210" rx="22" fill="#e8d5a3" opacity=".9"/><rect x="132" y="84" width="36" height="42" rx="8" fill="#c9a24a"/><rect x="124" y="190" width="52" height="70" rx="10" fill="#14100b" opacity=".55"/></svg>';
  var h=(p.couleurs&&p.couleurs[0]&&p.couleurs[0].h)||hx(p.couleur),L=p.longueur||18,y=Math.min(388,150+L*9),t=(p.texture||"").toLowerCase(),g="",i,k,id="h"+p.id;
  if(t.indexOf("lisse")>-1)for(i=0;i<16;i++)g+='<path d="M'+(64+i*11.5)+' 50V'+y+'"/>';
  else if(t.indexOf("ond")>-1)for(i=0;i<8;i++){g+='<path d="M'+(66+i*24)+' 56'+" q14 24 0 48 t0 48".repeat(Math.ceil((y-60)/96))+'"/>'}
  else for(i=0;i<Math.ceil((y-50)/(t.indexOf("cr")>-1?15:26));i++)for(k=0;k<(t.indexOf("cr")>-1?13:7);k++)g+='<circle cx="'+(66+k*(t.indexOf("cr")>-1?14.5:30)+(i%2)*8)+'" cy="'+(54+i*(t.indexOf("cr")>-1?15:26))+'" r="'+(t.indexOf("cr")>-1?7:12)+'"/>';
  return'<svg class="art" viewBox="0 0 300 400" aria-hidden="true"><defs><linearGradient id="'+id+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+h+'"/><stop offset="1" stop-color="#050403"/></linearGradient><clipPath id="c'+id+'"><path d="M150 34C72 34 50 120 55 210c3 '+(y-250)+' -12 '+(y-210)+' 8 '+(y-205)+'L237 '+y+'c20-15 5-'+(y-170)+' 8-'+(y-250)+'C250 120 228 34 150 34Z"/></clipPath></defs><g clip-path="url(#c'+id+')"><rect width="300" height="400" fill="url(#'+id+')"/><g fill="none" stroke="rgba(232,213,163,.2)" stroke-width="2">'+g+'</g></g><rect x="128" y="250" width="44" height="60" fill="#5a3b2b"/><ellipse cx="150" cy="190" rx="58" ry="76" fill="#7a5340"/><path d="M86 176C88 96 212 96 214 176C192 130 108 130 86 176Z" fill="url(#'+id+')"/></svg>'}
function pic(p,i){var fmt=C.formatProduit||"webp",o=["webp","jpg","png"].filter(function(x){return x!==fmt});
  if(p.images&&p.images[i])return'<img src="'+BZ.esc(p.images[i])+'" alt="'+BZ.esc(p.nom)+'" width="600" height="800" loading="lazy" onerror="this.remove()">';
  if(!p.dossier)return"";var base=BZ.root+p.dossier+"/"+(i+1);
  return'<img src="'+BZ.esc(base+"."+fmt)+'" data-base="'+BZ.esc(base)+'" data-try="'+o.join(",")+'" alt="'+BZ.esc(p.nom)+'" width="600" height="800" loading="lazy" decoding="async">'}
function ph(p,big){var img=pic(p,0);
  var b=(p.badges||[]).map(function(x){return'<span class="badge">'+BZ.esc(x)+"</span>"}).join("");
  return'<div class="ph">'+b+art(p)+'<span class="tx">'+BZ.esc([p.texture,p.longueur?p.longueur+'"':""].filter(Boolean).join(" · "))+"</span>"+img+"</div>"}
BZ.ph=ph;
BZ.href=function(p){return BZ.root+"produit.html?slug="+encodeURIComponent(p.slug)};
BZ.card=function(p){
  var out=p.stock<=0,nv=(p.tailles&&p.tailles.length)||(p.couleurs&&p.couleurs.length>1);
  var sw=p.couleurs&&p.couleurs.length?'<div class="sw" aria-label="Couleurs disponibles">'+p.couleurs.map(function(c){return'<i style="background:'+c.h+'" title="'+BZ.esc(c.n)+'"></i>'}).join("")+(p.couleurs.length>1?"<span>"+p.couleurs.length+" couleurs</span>":"")+"</div>":(p.tailles&&p.tailles.length?'<div class="sz" aria-label="Tailles">'+p.tailles.map(function(t){return"<span>"+t+"</span>"}).join("")+"</div>":'<div class="sw"></div>');
  var eco=p.ancienPrix?'<span class="eco">−'+Math.round((1-p.prix/p.ancienPrix)*100)+" %</span>":"";
  var btn=out?'<button class="btn sm" disabled>Épuisé</button>':nv?'<a class="btn sm or" href="'+BZ.href(p)+'">Choisir mes options</a>':'<button class="btn sm or" data-add="'+BZ.esc(p.id)+'">Ajouter au panier</button>';
  return'<article class="card"><a class="t" href="'+BZ.href(p)+'" aria-label="'+BZ.esc(p.nom)+'">'+ph(p)+'</a><div class="ci"><div class="kind">'+BZ.esc(p.type||"")+'</div><h3><a class="t" href="'+BZ.href(p)+'">'+BZ.esc(p.nom)+'</a></h3>'+sw+'<div class="pr"><span class="prix">'+BZ.money(p.prix)+"</span>"+(p.ancienPrix?"<s>"+BZ.money(p.ancienPrix)+"</s>":"")+eco+"</div>"+(out?'<div class="rupt">Rupture de stock</div>':p.stock<=3?'<div class="rupt">Plus que '+p.stock+"</div>":"")+btn+"</div></article>"};
function fiche(l,f){
  var s=BZ.search().get("slug"),p=l.filter(function(x){return x.slug===s})[0];
  if(!p){f.innerHTML='<p>Produit introuvable. <a href="boutique.html">Retour à la boutique</a></p>';return}
  document.title=p.nom+" | Bonzenga by Chag";var selC=null,selT=null,hasC=p.couleurs&&p.couleurs.length>1,hasT=p.tailles&&p.tailles.length;
  var rows=[["Référence",p.id],["Famille",p.groupe],["Type",p.type],["Matière",p.matiere],["Texture",p.texture],["Longueur",p.longueur?p.longueur+" pouces":""],["Couleur",p.couleur],["Densité",p.densite?p.densite+" %":""],["Disponibilité",p.stock>0?(p.stock<=3?"Dernières pièces ("+p.stock+")":"En stock"):"Rupture de stock"]].filter(function(r){return r[1]});
  var cl=hasC?'<p id="lc"><strong>Couleur</strong> <span id="cn" class="meta"></span></p><div class="opt" role="group" aria-labelledby="lc">'+p.couleurs.map(function(c){return'<button type="button" aria-pressed="false" data-c="'+BZ.esc(c.n)+'" aria-label="'+BZ.esc(c.n)+'"><i style="background:'+c.h+'"></i></button>'}).join("")+"</div>":"";
  var tl=hasT?'<p id="lt"><strong>Taille de bonnet</strong></p><div class="opt" role="group" aria-labelledby="lt">'+p.tailles.map(function(t){return'<button type="button" aria-pressed="false" data-t="'+t+'">'+t+"</button>"}).join("")+"</div>":"";
  f.innerHTML='<div>'+ph(p)+'<div class="thumbs" id="thumbs"></div></div><div><h1>'+BZ.esc(p.nom)+'</h1><p class="prix" style="font-size:1.5rem">'+BZ.money(p.prix)+(p.ancienPrix?"<s>"+BZ.money(p.ancienPrix)+"</s>":"")+' <span class="meta">≈ '+BZ.cdf(p.prix)+"</span></p><p>"+BZ.esc(p.description)+"</p>"+cl+tl+'<p id="er" class="err" role="alert"></p><div class="row" style="margin-top:0"><button class="btn or" id="add"'+(p.stock<=0?" disabled":"")+'>Ajouter au panier</button><a class="btn wa" id="wa" href="#"><span class="ico" style="--m:var(--i-whatsapp)"></span>Commander sur WhatsApp</a></div><table class="spec">'+rows.map(function(r){return"<tr><td>"+r[0]+"</td><td>"+BZ.esc(r[1])+"</td></tr>"}).join("")+"</table></div>";
  (function(){var th=$("#thumbs",f);if(!th||!p.dossier)return;var u2=[];
    [2,3,4,5].forEach(function(n){BZ.probe(BZ.root+p.dossier+"/"+n).then(function(u){if(!u)return;var b=document.createElement("button");b.type="button";b.setAttribute("aria-label","Photo "+n);b.innerHTML='<img src="'+u+'" alt="">';
      b.onclick=function(){var m=$(".ph>img",f);if(m){m.removeAttribute("data-base");m.src=u;m.classList.add("ok")}};th.appendChild(b)})})})();
  var wa=$("#wa",f),er=$("#er",f);
  function v(){return[selC,selT].filter(Boolean).join(" / ")}
  function upd(){wa.href=BZ.wa("Bonjour, je suis intéressée par "+p.nom+" (réf. "+p.id+")"+(v()?" – "+v():"")+".")}upd();
  $$("[data-c]",f).forEach(function(b){b.onclick=function(){selC=b.dataset.c;$$("[data-c]",f).forEach(function(x){x.setAttribute("aria-pressed",x===b)});$("#cn",f).textContent=selC;er.textContent="";upd()}});
  $$("[data-t]",f).forEach(function(b){b.onclick=function(){selT=b.dataset.t;$$("[data-t]",f).forEach(function(x){x.setAttribute("aria-pressed",x===b)});er.textContent="";upd()}});
  $("#add",f).onclick=function(){var m=[];if(hasC&&!selC)m.push("une couleur");if(hasT&&!selT)m.push("une taille");
    if(m.length){er.textContent="Choisissez "+m.join(" et ")+" avant d'ajouter au panier.";er.classList.remove("shake");void er.offsetWidth;er.classList.add("shake");return}
    BZ.cart.add(p.id,v(),this)};
  var br=$("#crumb-nom");if(br)br.textContent=p.nom;
  var sim=$("#similaires");if(sim)sim.innerHTML=l.filter(function(x){return x.id!==p.id&&x.categorie===p.categorie&&x.stock>0}).slice(0,4).map(BZ.card).join("");
}
BZ.init=function(){
  $$("[data-wa]").forEach(function(a){a.href=BZ.wa(a.getAttribute("data-wa"))});
  $$("[data-mail]").forEach(function(a){a.href="mailto:"+C.email});$$("[data-tel]").forEach(function(a){a.href="tel:"+C.telephone.replace(/\s/g,"")});
  var g=$("#avis-g");if(g){if(C.lienAvisGoogle)g.href=C.lienAvisGoogle;else g.style.display="none"}
  var ph=$("#phares"),f=$("#fiche");
  if(ph||f)BZ.products().then(function(l){if(ph)ph.innerHTML=l.filter(function(p){return p.badges&&p.badges.length&&p.stock>0}).slice(0,4).map(BZ.card).join("");if(f)fiche(l,f)});
  if(BZ.initShop)BZ.initShop();
};
function cur(){var p=location.pathname.replace(/\/$/,"/index.html");$$("nav.main a,#menu a.l").forEach(function(a){if(a.pathname===p)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")})}
var B=document.body;
BZ.lock=function(){B.classList.toggle("lock",B.classList.contains("menu-open")||B.classList.contains("cart-open"))};
function menu(o){o=!!o;if(o&&BZ.cartClose)BZ.cartClose();B.classList.toggle("menu-open",o);BZ.lock();var b=$("#burger");if(b){b.setAttribute("aria-expanded",o);b.setAttribute("aria-label",o?"Fermer le menu":"Ouvrir le menu")}}
BZ.menu=menu;BZ.closeAll=function(){menu(false);if(BZ.cartClose)BZ.cartClose()};
/* images : le site cherche tout seul .svg, .webp, .png, .jpg dans images/ */
var EXT=C.formatsImages||["webp","png","jpg","svg"],dev=!/\.[a-z]{2,}$/i.test(location.hostname),mem={};
function cg(k){if(dev)return;try{var v=sessionStorage.getItem("bza:"+k);return v===null?undefined:v}catch(e){}}
function cs(k,v){if(dev)return;try{sessionStorage.setItem("bza:"+k,v)}catch(e){}}
BZ.probe=function(base){if(mem[base])return mem[base];var c=cg(base);if(c!==undefined)return mem[base]=Promise.resolve(c||null);
  return mem[base]=new Promise(function(res){var i=0;(function next(){if(i>=EXT.length){cs(base,"");return res(null)}var u=base+"."+EXT[i++],im=new Image();im.onload=function(){cs(base,u);res(u)};im.onerror=next;im.src=u})()})};
BZ.assets=function(){var R=BZ.root+"images/";
  $$("[data-icon]").forEach(function(el){BZ.probe(R+"icons/"+el.getAttribute("data-icon")).then(function(u){if(u){el.classList.add("has");el.style.setProperty("--src",'url("'+u+'")')}})})};
/* navigation : tout est délégué, donc les boutons marchent partout, même après retour arrière */
document.addEventListener("click",function(e){var t=e.target;
  if(t.closest("#burger")){menu(!B.classList.contains("menu-open"));return}
  if(t.closest("#scrim")){BZ.closeAll();return}
  var a=t.closest("#menu a[href]");if(a&&a.getAttribute("href").charAt(0)!=="#"&&a.target!=="_blank")menu(false)});
document.addEventListener("keydown",function(e){if(e.key==="Escape")BZ.closeAll()});
addEventListener("pageshow",function(){BZ.closeAll();cur()});
addEventListener("pagehide",function(){BZ.closeAll()});
document.addEventListener("DOMContentLoaded",function(){
  BZ.closeAll();var h=$("header.top");addEventListener("scroll",function(){h.classList.toggle("sc",scrollY>8)},{passive:true});
  BZ.init();cur();BZ.assets()});
})();
