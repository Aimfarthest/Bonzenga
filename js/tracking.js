(function(){
var C=window.CONFIG,K="bz_consent",loaded=false;
function get(){try{return JSON.parse(localStorage.getItem(K))}catch(e){return null}}
function set(v){try{localStorage.setItem(K,JSON.stringify(v))}catch(e){}}
function script(src){var s=document.createElement("script");s.async=true;s.src=src;document.head.appendChild(s)}
function load(c){
  if(loaded||!c)return;loaded=true;var i=C.ids;
  if(c.stats&&i.ga4){window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag("js",new Date());gtag("config",i.ga4);script("https://www.googletagmanager.com/gtag/js?id="+i.ga4)}
  if(c.ads&&i.metaPixel){!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version="2.0";n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,"script","https://connect.facebook.net/en_US/fbevents.js");fbq("init",i.metaPixel);fbq("track","PageView")}
  if(c.ads&&i.tiktokPixel){window.ttq=window.ttq||[];script("https://analytics.tiktok.com/i18n/pixel/events.js?sdkid="+i.tiktokPixel+"&lib=ttq")}
}
window.BZ_track=function(name,p){try{var c=get();if(!c)return;if(window.gtag&&c.stats)gtag("event",name,p||{});if(window.fbq&&c.ads)fbq("trackCustom",name,p||{});if(window.ttq&&c.ads&&ttq.track)ttq.track(name,p||{})}catch(e){}};
document.addEventListener("click",function(e){var a=e.target.closest("a");if(!a)return;var h=a.href||"";
  if(h.indexOf("wa.me")>-1)BZ_track("clic_whatsapp");else if(h.indexOf("tel:")===0)BZ_track("appel");
  else if(/instagram|tiktok|facebook/.test(h))BZ_track("clic_reseau",{reseau:h})});
document.addEventListener("DOMContentLoaded",function(){
  var b=document.getElementById("cookies");if(!b)return;var c=get();
  if(c){load(c)}else b.classList.add("open");
  function save(v){set(v);b.classList.remove("open");load(v)}
  document.getElementById("ck-ok").onclick=function(){save({stats:true,ads:true})};
  document.getElementById("ck-no").onclick=function(){save({stats:false,ads:false})};
  document.getElementById("ck-perso").onclick=function(){document.getElementById("ck-opts").hidden=false};
  document.getElementById("ck-save").onclick=function(){save({stats:document.getElementById("ck-stats").checked,ads:document.getElementById("ck-ads").checked})};
  var r=document.getElementById("rouvrir-cookies");if(r)r.onclick=function(ev){ev.preventDefault();b.classList.add("open")};
});
})();
