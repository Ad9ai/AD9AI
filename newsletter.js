
/* AD9AI newsletter popup — AD9AI + email identity, risk accepted 2026-12-17 */
(function(){
"use strict";
var KEY="ad9ai-newsletter", DAY=864e5;
try{var st=JSON.parse(localStorage.getItem(KEY)||"null");if(st&&(st.done||Date.now()-st.t<7*DAY))return;}catch(e){}
var T={
en:{h:"Nine's Newsletter",p:"AI tips for shops + 20% off setup code after you confirm your email. Max 2 emails a month.",c:"Email me AD9AI tips, updates and offers. Unsubscribe anytime.",b:"Subscribe",ph:"you@yourshop.com",ok:"Almost done — check your inbox to confirm. Your 20% code arrives after confirmation.",err:"Something failed — email ad9ai.support@gmail.com and we will add you manually.",small:"AD9AI · Warsaw · ad9ai.support@gmail.com · Privacy",close:"Close"},
pl:{h:"Newsletter Nine'a",p:"Wskazówki AI dla sklepów + kod -20% na wdrożenie po potwierdzeniu e-maila. Maks. 2 e-maile miesięcznie.",c:"Wysyłajcie mi wskazówki, nowości i oferty AD9AI. Wypisz się w każdej chwili.",b:"Zapisz mnie",ph:"ty@twojsklep.pl",ok:"Prawie gotowe — sprawdź skrzynkę i potwierdź zapis. Kod -20% wyślemy po potwierdzeniu.",err:"Coś poszło nie tak — napisz na ad9ai.support@gmail.com, dodamy Cię ręcznie.",small:"AD9AI · Warszawa · ad9ai.support@gmail.com · Prywatność",close:"Zamknij"},
de:{h:"Nines Newsletter",p:"KI-Tipps für Shops + 20% Rabatt auf die Einrichtung nach E-Mail-Bestätigung. Max. 2 E-Mails/Monat.",c:"Sendet mir AD9AI-Tipps, Updates und Angebote. Jederzeit abbestellbar.",b:"Abonnieren",ph:"du@deinshop.de",ok:"Fast geschafft — bitte Posteingang prüfen und bestätigen. Der 20%-Code folgt nach Bestätigung.",err:"Fehler — schreib an ad9ai.support@gmail.com, wir tragen dich manuell ein.",small:"AD9AI · Warschau · ad9ai.support@gmail.com · Datenschutz",close:"Schließen"},
fr:{h:"La newsletter de Nine",p:"Conseils IA pour boutiques + code -20% sur l'installation après confirmation e-mail. Max 2 e-mails/mois.",c:"Envoyez-moi conseils, nouveautés et offres AD9AI. Désinscription à tout moment.",b:"S'inscrire",ph:"vous@votreboutique.fr",ok:"Presque fini — vérifiez votre boîte mail pour confirmer. Le code -20% arrive après confirmation.",err:"Échec — écrivez à ad9ai.support@gmail.com, nous vous ajouterons manuellement.",small:"AD9AI · Varsovie · ad9ai.support@gmail.com · Confidentialité",close:"Fermer"},
ar:{h:"نشرة Nine",p:"نصائح ذكاء اصطناعي للمتاجر + خصم 20% على الإعداد بعد تأكيد البريد. بحد أقصى رسالتان شهريًا.",c:"أرسلوا لي نصائح وتحديثات وعروض AD9AI. إلغاء الاشتراك في أي وقت.",b:"اشترك",ph:"you@yourshop.com",ok:"اقتربنا — تحقق من بريدك للتأكيد. يصلك كود الخصم بعد التأكيد.",err:"حدث خطأ — راسل ad9ai.support@gmail.com وسنضيفك يدويًا.",small:"AD9AI · وارسو · ad9ai.support@gmail.com · الخصوصية",close:"إغلاق"}};
function lang(){var l=(document.documentElement.lang||"en").slice(0,2);return T[l]?l:"en";}
function save(done){try{localStorage.setItem(KEY,JSON.stringify({t:Date.now(),done:!!done}));}catch(e){}}
function show(){
 if(document.getElementById("ad9ai-newsletter"))return;
 var t=T[lang()];
 var box=document.createElement("div");box.id="ad9ai-newsletter";box.setAttribute("role","dialog");box.setAttribute("aria-label",t.h);
 box.style.cssText="position:fixed;right:16px;bottom:16px;z-index:9997;width:min(360px,calc(100vw - 32px));background:#12142a;color:#eef0f7;border:1px solid rgba(139,123,255,.55);border-radius:18px;padding:20px;box-shadow:0 16px 48px rgba(0,0,0,.55);font:15px/1.5 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif";
 box.innerHTML='<button type="button" data-close aria-label="'+t.close+'" style="position:absolute;top:8px;right:12px;background:none;border:0;color:#b7adff;font-size:20px;cursor:pointer">×</button>'
 +'<div style="font-weight:800;font-size:18px;margin-bottom:6px">'+t.h+'</div><p style="margin:0 0 12px;opacity:.9">'+t.p+'</p>'
 +'<form data-form><input type="email" required data-email placeholder="'+t.ph+'" style="width:100%;box-sizing:border-box;padding:11px 12px;border-radius:10px;border:1px solid rgba(255,255,255,.3);background:#0a0c14;color:#fff;margin-bottom:10px">'
 +'<label style="display:flex;gap:8px;align-items:flex-start;font-size:13px;margin-bottom:12px;cursor:pointer"><input type="checkbox" required data-consent style="margin-top:3px"><span>'+t.c+'</span></label>'
 +'<input type="text" data-honey style="display:none" tabindex="-1" autocomplete="off">'
 +'<button type="submit" style="width:100%;padding:12px;border:0;border-radius:999px;background:#8b7bff;color:#0a0c14;font:inherit;font-weight:800;cursor:pointer">'+t.b+'</button>'
 +'<p data-msg style="margin:10px 0 0;font-size:13px"></p>'
 +'<p style="margin:10px 0 0;font-size:11px;opacity:.65"><a href="privacy.html" style="color:#b7adff">'+t.small+'</a></p></form>';
 document.body.appendChild(box);
 box.querySelector("[data-close]").addEventListener("click",function(){save(false);box.remove();});
 box.querySelector("[data-form]").addEventListener("submit",function(e){
  e.preventDefault();
  if(box.querySelector("[data-honey]").value)return;
  var email=box.querySelector("[data-email]").value.trim(),msg=box.querySelector("[data-msg]");
  msg.textContent="…";
  fetch("https://formsubmit.co/ajax/ad9ai.support@gmail.com",{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},
   body:JSON.stringify({_subject:"AD9AI newsletter signup (confirm before adding)",_template:"table",_replyto:email,email:email,consent:"marketing_email explicit checkbox ticked",language:lang(),page:location.pathname,source:"newsletter popup",promo:"NINE20 after confirmation"})})
  .then(function(r){if(!r.ok)throw 0;if(window.AD9AI&&AD9AI.track)AD9AI.track('newsletter_signup');msg.textContent=t.ok;save(true);setTimeout(function(){box.remove();},6000);})
  .catch(function(){msg.textContent=t.err;});
 });
}
function maybe(){if(document.getElementById("ad9ai-cookie-banner")){setTimeout(maybe,3000);return;}show();}
document.addEventListener("ad9ai-lang-change",function(){
 var box=document.getElementById("ad9ai-newsletter");if(!box)return;
 var email=box.querySelector("[data-email]").value,consent=box.querySelector("[data-consent]").checked;
 box.remove();show();
 var nb=document.getElementById("ad9ai-newsletter");
 if(nb){nb.querySelector("[data-email]").value=email;nb.querySelector("[data-consent]").checked=consent;}
});
setTimeout(maybe,10000);
})();
