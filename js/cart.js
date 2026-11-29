(function(){
var C=window.CONFIG,BZ=window.BZ,KEY="bz_cart",items=[],promo=null,P=[],$=BZ.$;
function load(){try{items=JSON.parse(localStorage.getItem(KEY))||[]}catch(e){items=[]}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(items))}catch(e){}}
var cart=BZ.cart={};
function prod(id){return P.filter(function(p){return p.id===id})[0]}
function totQ(id){return items.filter(function(i){return i.id===id}).reduce(function(a,i){return a+i.q},0)}
cart.add=function(id,v,btn){var p=prod(id);if(!p||p.stock<=0)return;if(totQ(id)>=p.stock){BZ.toast("Stock maximum atteint");return}
  var it=items.filter(function(i){return i.id===id&&i.v===(v||"")})[0];if(it)it.q++;else items.push({id:id,v:v||"",q:1});save();render();
  var c=$("#cart-count");c.classList.remove("bump");void c.offsetWidth;c.classList.add("bump");
  if(btn){var t=btn.textContent;btn.classList.add("done");btn.textContent="Ajouté ✓";setTimeout(function(){btn.classList.remove("done");btn.textContent=t},1400)}
  BZ.toast("Ajouté au panier","Voir",open);window.BZ_track&&BZ_track("ajout_panier",{id:id})};
var step=1,B=document.body;
function open(){BZ.menu(false);B.classList.add("cart-open");BZ.lock();$("#cart-open").setAttribute("aria-expanded","true");window.BZ_track&&BZ_track("debut_commande")}
function close(){B.classList.remove("cart-open");BZ.lock();$("#cart-open").setAttribute("aria-expanded","false")}
BZ.cartClose=close;BZ.cartOpen=open;
function show(n){step=n;BZ.$$(".step").forEach(function(s){s.hidden=+s.dataset.step!==n});BZ.$$("#stepper li").forEach(function(li){var k=+li.dataset.s;li.classList.toggle("on",k===n);li.classList.toggle("done",k<n)});
  $("#next").hidden=n===3;$("#send-wa").hidden=n!==3;$("#back").hidden=n===1;$("#cart-err").textContent="";$(".dbody").scrollTop=0}
function bad(n){var el=null;BZ.$$('[data-step="'+n+'"] [required]').forEach(function(x){x.classList.remove("bad");if(!el&&!x.checkValidity())el=x});
  if(el){el.classList.add("bad");$("#cart-err").textContent="Veuillez renseigner "+(el.getAttribute("data-lbl")||"ce champ")+".";try{el.focus()}catch(e){}return true}return false}
function totals(){var sub=0;items.forEach(function(i){var p=prod(i.id);if(p)sub+=p.prix*i.q});
  var rem=promo?Math.round(sub*promo.pct)/100:0,z=C.zones.find(function(zone){return zone.id===$("#zone").value}),ret=$("#m2").checked;
  return{sub:sub,rem:rem,liv:ret?0:z?z.fraisCDF:null,zn:ret?"Retrait à Kintambo":z?z.nom:"À préciser",ret:ret,total:sub-rem}}
function shipping(t){return t.ret?"Sans frais de livraison":t.liv===null?"À confirmer":BZ.cdf(t.liv)}
function totalLabel(t){return BZ.money(t.total)+(t.ret?"":t.liv===null?" + livraison à confirmer":" + "+BZ.cdf(t.liv))}
function render(){
  var n=items.reduce(function(a,i){return a+i.q},0),cn=$("#cart-count");cn.textContent=n;cn.classList.toggle("on",n>0);
  $("#dtitle").textContent="Mon panier"+(n?" ("+n+")":"");if(!P.length)return;items=items.filter(function(i){return prod(i.id)});
  $("#cart-lines").innerHTML=items.map(function(i,k){var p=prod(i.id);return'<div class="line"><div>'+BZ.ph(p)+'</div><div><strong>'+BZ.esc(p.nom)+'</strong><div class="meta">'+(i.v?BZ.esc(i.v)+" · ":"")+"Réf. "+p.id+"<br>"+BZ.money(p.prix)+'</div><div class="qty"><button type="button" aria-label="Retirer une unité" data-m="'+k+'">−</button><span aria-live="polite">'+i.q+'</span><button type="button" aria-label="Ajouter une unité" data-p="'+k+'">+</button></div></div><button type="button" class="icon-btn" style="width:44px;height:44px" aria-label="Supprimer '+BZ.esc(p.nom)+'" data-d="'+k+'">✕</button></div>'}).join("");
  var has=items.length;$("#steps").hidden=!has;$("#dfoot").hidden=!has;$("#stepper").hidden=!has;$("#vide").hidden=!!has;if(!has&&step!==1)show(1);
  var t=totals();$("#cart-tot").innerHTML='<div class="tot"><span>Sous-total</span><span>'+BZ.money(t.sub)+"</span></div>"+(t.rem?'<div class="tot"><span>Remise ('+promo.code+")</span><span>−"+BZ.money(t.rem)+"</span></div>":"")+'<div class="tot"><span>Livraison</span><span>'+shipping(t)+'</span></div><div class="tot g"><span>Total indicatif</span><span>'+totalLabel(t)+"</span></div>"}
function message(){var f=$("#cart-form"),v=function(n){return f.elements[n].value.trim()},t=totals(),d=new Date(),
  no="BZ-"+String(d.getFullYear()).slice(2)+("0"+(d.getMonth()+1)).slice(-2)+("0"+d.getDate()).slice(-2)+"-"+Math.floor(100+Math.random()*900);
  var l=["*Nouvelle commande "+no+"*","Date : "+d.toLocaleString("fr-FR"),"","*Articles*"];
  items.forEach(function(i){var p=prod(i.id);l.push("• "+p.nom+" (réf. "+p.id+")"+(i.v?" – "+i.v:"")+" × "+i.q+" = "+BZ.money(p.prix*i.q))});
  l.push("","Sous-total : "+BZ.money(t.sub));if(t.rem)l.push("Remise ("+promo.code+") : −"+BZ.money(t.rem));
  l.push("Réception ("+t.zn+") : "+shipping(t),"*Total indicatif : "+totalLabel(t)+"*","","Nom : "+v("nom"),"Téléphone : "+v("tel"),"Ville/quartier : "+v("ville"));
  if(!t.ret)l.push("Adresse : "+v("adresse"));
  l.push("Paiement : "+v("paiement"));
  if(v("note"))l.push("Note : "+v("note"));l.push("CGV acceptées : oui");var u=BZ.utm();if(u)l.push("Source : "+u);return{no:no,txt:l.join("\n")}}
document.addEventListener("DOMContentLoaded",function(){
  load();var z=$("#zone");z.innerHTML='<option value="">Choisir une zone</option>'+C.zones.map(function(x){return'<option value="'+x.id+'">'+BZ.esc(x.nom+" — "+BZ.cdf(x.fraisCDF))+"</option>"}).join("")+'<option value="autre">Autre quartier — tarif à confirmer</option>';
  var zoneHelp=document.createElement("a");zoneHelp.className="meta";zoneHelp.href="/livraison-paiement.html";zoneHelp.target="_blank";zoneHelp.rel="noopener";zoneHelp.textContent="Voir les quartiers par zone (nouvel onglet)";z.after(zoneHelp);
  z.dataset.lbl="votre zone de livraison";
  $("#paiement").innerHTML=C.paiements.map(function(x){return"<option>"+BZ.esc(x)+"</option>"}).join("");
  BZ.products().then(function(l){P=l;render();document.addEventListener("click",function(e){var a=e.target.closest("[data-add]");if(a)cart.add(a.dataset.add,"",a)})});
  $("#cart-open").onclick=function(){B.classList.contains("cart-open")?close():open()};$("#cart-close").onclick=close;$("#vide-go").addEventListener("click",close);
  show(1);
  $("#next").onclick=function(){if(step===1){if(items.length)show(2)}else if(step===2&&!bad(2))show(3)};
  $("#back").onclick=function(){if(step>1)show(step-1)};
  BZ.$$("#stepper li").forEach(function(li){li.onclick=function(){if(+li.dataset.s<step)show(+li.dataset.s)}});
  $("#cart-form").addEventListener("input",function(e){e.target.classList.remove("bad");$("#cart-err").textContent=""});
  $("#cart-lines").addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;var d=b.dataset;
    if(d.p!==undefined){var it=items[+d.p],p=prod(it.id);if(totQ(it.id)<p.stock)it.q++;else BZ.toast("Stock maximum atteint")}
    if(d.m!==undefined){items[+d.m].q--;if(items[+d.m].q<=0)items.splice(+d.m,1)}
    if(d.d!==undefined)items.splice(+d.d,1);save();render()});
  function reception(){var retrait=$("#m2").checked;$("#zone-box").hidden=retrait;z.required=!retrait;$("#adresse").required=!retrait;$("label[for=adresse]").hidden=retrait;$("#adresse").hidden=retrait;render()}
  ["m1","m2"].forEach(function(id){document.getElementById(id).onchange=reception});z.onchange=render;reception();
  $("#promo-btn").onclick=function(){var c=$("#promo").value.trim().toUpperCase(),m=$("#promo-msg");if(C.promos[c]){promo={code:c,pct:C.promos[c]};m.textContent="Code appliqué : −"+C.promos[c]+" %";m.className="ok"}else{promo=null;m.textContent="Code invalide.";m.className="err"}render()};
  var f=$("#cart-form");
  function ready(){if(bad(2)){show(2);bad(2);return false}if(bad(3)){show(3);bad(3);return false}return true}
  $("#send-wa").onclick=function(){if(!ready())return;var m=message();window.BZ_track&&BZ_track("envoi_commande",{order:m.no});
    var a=document.createElement("a");a.href=BZ.wa(m.txt);a.target="_blank";a.rel="noopener";document.body.appendChild(a);a.click();a.remove();
    items=[];promo=null;save();render();show(1);$("#vide").hidden=false;$("#vide").innerHTML='<p class="ok" role="status"><strong>Commande '+m.no+' prête.</strong><br>Envoyez le message dans WhatsApp pour la confirmer.</p><a class="btn or" href="'+BZ.root+'boutique.html">Continuer mes achats</a>'};
  $("#copy-order").onclick=function(){if(!ready())return;var m=message();(navigator.clipboard?navigator.clipboard.writeText(m.txt):Promise.reject()).then(function(){BZ.toast("Commande copiée")},function(){window.prompt("Copiez votre commande :",m.txt)})};
});
})();
