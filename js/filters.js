(function(){
var BZ=window.BZ;
var map={cat:"categorie",type:"type",mat:"matiere",tex:"texture",long:"longueur",col:"couleur",den:"densite"};
BZ.initShop=function(){
  var g=BZ.$("#liste");if(!g)return;var P=[],F={q:"",cat:"",type:"",mat:"",tex:"",long:"",col:"",den:"",taille:"",pmax:"",sort:"new"};
  var s=BZ.search();Object.keys(F).forEach(function(k){if(s.has(k))F[k]=s.get(k)});
  function uniq(k){var o={};P.forEach(function(p){if(p[k]!==""&&p[k]!=null)o[p[k]]=1});return Object.keys(o).sort(function(a,b){return isNaN(a)?a.localeCompare(b):a-b})}
  function toURL(){var q=new URLSearchParams();Object.keys(F).forEach(function(k){if(F[k]&&!(k==="sort"&&F[k]==="new"))q.set(k,F[k])});history.replaceState(null,"",location.pathname+(q.toString()?"?"+q:""))}
  function list(){var r=P.filter(function(p){if(F.q&&(p.nom+" "+p.type+" "+p.description).toLowerCase().indexOf(F.q.toLowerCase())<0)return false;
    for(var k in map)if(F[k]&&String(p[map[k]])!==F[k])return false;if(F.taille&&(p.tailles||[]).indexOf(F.taille)<0)return false;if(F.pmax&&p.prix>+F.pmax)return false;return true});
    function rank(p){var position=window.CONFIG.selection.indexOf(p.slug);return position<0?Infinity:position}
    var o=F.sort;r.sort(function(a,b){return o==="asc"?a.prix-b.prix:o==="desc"?b.prix-a.prix:o==="pop"?(rank(a)-rank(b)||0):P.indexOf(b)-P.indexOf(a)});return r}
  function show(){var r=list();toURL();BZ.$("#compte").textContent=r.length+" produit"+(r.length>1?"s":"");
    g.innerHTML=r.length?r.map(BZ.card).join(""):'<div style="grid-column:1/-1;text-align:center;padding:40px 0"><p>Aucun produit ne correspond à votre recherche.</p><button class="btn" id="aucun-produit">Réinitialiser les filtres</button></div>';
    var v=BZ.$("#aucun-produit");if(v)v.onclick=reset;BZ.$$("#chips a").forEach(function(a){a.toggleAttribute("aria-current",(a.dataset.cat||"")===F.cat)})}
  function sync(){Object.keys(F).forEach(function(k){var e=BZ.$("#f-"+k);if(!e)return;if(e.type==="checkbox")e.checked=!!F[k];else e.value=F[k]});BZ.$("#pmax-val").textContent=F.pmax?F.pmax+" $":"Tous"}
  function reset(){Object.keys(F).forEach(function(k){F[k]=k==="sort"?"new":""});sync();show()}
  BZ.products().then(function(l){P=l;
    var max=Math.ceil(Math.max.apply(null,P.map(function(p){return p.prix}))/10)*10,pr=BZ.$("#f-pmax");pr.max=max;pr.min=0;pr.step=5;
    var tl={};P.forEach(function(p){(p.tailles||[]).forEach(function(t){tl[t]=1})});
    var o={cat:uniq("categorie"),type:uniq("type"),mat:uniq("matiere"),tex:uniq("texture"),long:uniq("longueur"),col:uniq("couleur"),den:uniq("densite"),taille:Object.keys(tl).sort()};
    Object.keys(o).forEach(function(k){BZ.$("#f-"+k).innerHTML='<option value="">Tous</option>'+o[k].map(function(x){return'<option value="'+BZ.esc(x)+'">'+BZ.esc(x)+(k==="long"?'"':k==="den"?" %":"")+"</option>"}).join("")});
    Object.keys(F).forEach(function(k){var e=BZ.$("#f-"+k);if(!e)return;e.addEventListener(e.type==="range"||e.type==="search"?"input":"change",function(){F[k]=e.type==="checkbox"?(e.checked?"1":""):e.value;if(k==="pmax"&&+e.value>=max)F[k]="";sync();show()})});
    BZ.$$("#chips a").forEach(function(a){a.onclick=function(ev){ev.preventDefault();ev.stopPropagation();F.cat=a.dataset.cat||"";sync();show()}});
    sync();show()});
  BZ.$("#btnFiltrer").onclick=function(){BZ.$("#filtres").classList.add("open")};
  BZ.$("#fermerFiltres").onclick=function(){BZ.$("#filtres").classList.remove("open")};BZ.$("#reset").onclick=reset;
};
})();
