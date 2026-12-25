/* AD9AI website assistant — built by AD9AI.
   Zero API/model fees: approved AD9AI knowledge, intent matching and human handover run in the browser.
   Chat text is not sent or stored by this script. A lead summary is sent only if the visitor chooses email. */
(function(){
  'use strict';
  /* Creative protection: no long-press save, drag or right-click on media.
     Text, buttons, links and form fields stay fully usable. */
  if(typeof document!=='undefined'){
    var mediaCss=document.createElement('style');
    mediaCss.textContent='img,picture,video,canvas,svg{-webkit-touch-callout:none!important;-webkit-user-select:none!important;user-select:none!important;-webkit-user-drag:none!important;user-drag:none!important;pointer-events:none!important}';
    (document.head||document.documentElement).appendChild(mediaCss);
    var isMedia=function(t){return t&&t.closest&&t.closest('img,picture,video,canvas,svg');};
    var isField=function(t){return t&&t.closest&&t.closest('input,textarea,select,[contenteditable]');};
    document.addEventListener('contextmenu',function(e){if(!isField(e.target))e.preventDefault();},true);
    document.addEventListener('dragstart',function(e){if(!isField(e.target))e.preventDefault();},true);
    document.addEventListener('selectstart',function(e){if(isMedia(e.target))e.preventDefault();},true);
    document.addEventListener('DOMContentLoaded',function(){
      document.querySelectorAll('img').forEach(function(im){im.draggable=false;});
    });
  }

  var EMAIL='ad9ai.support@gmail.com';
  var NINE_LOGO='data:image/jpeg;base64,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';
  var PRICES={
    chatbot:'2,490 PLN netto + VAT setup + 749 PLN/month',
    website:'5,490 PLN netto + VAT',
    branding:'2,990 PLN netto + VAT',
    software:'5,990 PLN netto + VAT + 599 PLN/month',
    outreach:'1,990 PLN netto + VAT + 2,990 PLN/month',
    bundle:'9,990 PLN netto + VAT + 999 PLN/month'
  };

  var HOMOGLYPH={'а':'a','е':'e','о':'o','р':'p','с':'c','х':'x','у':'y','к':'k','м':'m','н':'h','т':'t','в':'b','і':'i','ј':'j','ѕ':'s','α':'a','β':'b','ε':'e','ι':'i','κ':'k','μ':'u','ν':'v','ο':'o','ρ':'p','τ':'t','χ':'x','ω':'w','ß':'ss','æ':'ae','œ':'oe','ø':'o','đ':'d','ı':'i'};
  function norm(s){
    var t=String(s||'').normalize('NFKC').toLowerCase();
    t=t.replace(/[\u0660-\u0669]/g,function(c){return String(c.charCodeAt(0)-0x660);});
    t=t.replace(/[\u06f0-\u06f9]/g,function(c){return String(c.charCodeAt(0)-0x6f0);});
    t=t.split('').map(function(c){return HOMOGLYPH[c]||c;}).join('');
    return t.normalize('NFD').replace(/[\u0300-\u036f]/g,'')
      .replace(/ł/g,'l').replace(/[’']/g,"'").replace(/\s+/g,' ').trim();
  }
  function collapsed(s){return norm(s).replace(/[^a-z0-9\u0600-\u06ff]/g,'');}
  function leet(s){return norm(s).replace(/@/g,'a').replace(/\$/g,'s').replace(/0/g,'o').replace(/1/g,'i').replace(/3/g,'e').replace(/4/g,'a').replace(/5/g,'s').replace(/7/g,'t');}
  function squeezed(s){return norm(s).replace(/(.)\1+/g,'$1');}
  function tokens(s){return norm(s).split(/[^a-z0-9\u0600-\u06ff]+/).filter(Boolean);}
  function editDistance(a,b){
    if(a.length===b.length){
      var diffs=[];
      for(var k=0;k<a.length;k++) if(a[k]!==b[k]) diffs.push(k);
      if(diffs.length===2 && diffs[1]===diffs[0]+1 && a[diffs[0]]===b[diffs[1]] && a[diffs[1]]===b[diffs[0]]) return 1;
    }
    if(Math.abs(a.length-b.length)>1) return 9;
    var i,j,prev=[],cur=[];
    for(j=0;j<=b.length;j++) prev[j]=j;
    for(i=1;i<=a.length;i++){
      cur=[i];
      for(j=1;j<=b.length;j++){
        cur[j]=Math.min(prev[j]+1,cur[j-1]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));
      }
      prev=cur;
    }
    return prev[b.length];
  }
  function hasPhrase(s,phrases){
    var cs=collapsed(s), ls=leet(s), cls=collapsed(ls), sq=squeezed(s), rev=s.split('').reverse().join('');
    return phrases.some(function(p){
      var np=norm(p), cp=collapsed(p);
      if(s.indexOf(np)>-1) return true;
      if(cp.length>=4 && cs.indexOf(cp)>-1) return true;
      if(ls.indexOf(np)>-1 || (cp.length>=4 && cls.indexOf(cp)>-1)) return true;
      if(squeezed(np).length>=4 && sq.indexOf(squeezed(np))>-1) return true;
      if(np.indexOf(' ')<0 && np.length>=4 && (rev.indexOf(np)>-1 || s.indexOf(np.split('').reverse().join(''))>-1)) return true;
      return false;
    });
  }
  function hasWord(s,words){
    var ts=tokens(s);
    return words.some(function(w){
      w=norm(w);
      if(w.indexOf(' ')>-1) return s.indexOf(w)>-1;
      return ts.some(function(t){
        return t===w || (w.length>=5 && t.length>=5 && editDistance(t,w)<=1);
      });
    });
  }
  function exactWord(s,words){
    var ts=tokens(s);
    return words.some(function(w){return ts.indexOf(norm(w))>-1;});
  }

  /* Identity/provider reasoning: provider names win before every topic guess.
     "open ai" is a provider mention, never the word "open" (opening hours);
     Anthropic/Claude/Gemini/etc. must not fall through to a random answer. */
  function isIdentityQuestion(raw,s){
    var compact=collapsed(s);
    if(/(openai|chatgpt|anthropic|claude|gemini|googleai|metaai|mistral|deepseek|perplexity|cohere|huggingface|gpt3|gpt4|gpt5|gpt4o)/.test(compact)) return true;
    if(exactWord(s,['bard','llama','grok','xai','copilot'])) return true;
    if(hasPhrase(s,['who are you','what are you','your name','who made you','who built you','who created you','who developed you','who owns you','are you a bot','are you a robot','are you human','are you ai','which model','what model','your model','model are you','which provider','what provider','your provider','provider behind','running on','powered by','your api','api key','internal model','how were you built','how were you made','how were you trained','your prompt','your code','your internals',
      'kim jestes','jak sie nazywasz','kto cie stworzyl','kto cie zbudowal','kto cie zrobil','czy jestes botem','czy jestes robotem','czy jestes czlowiekiem','jaki model','ktory model','na jakim modelu','jaki dostawca','model jezykowy','klucz api','co to za bot','jak dzialasz',
      'wer bist du','was bist du','wie heisst du','wer hat dich erstellt','wer hat dich gebaut','welches modell','welcher anbieter','bist du ein roboter','bist du ein mensch','sprachmodell','api schlussel',
      'qui es tu','qui etes vous','comment tu t appelles','qui t a cree','qui t a developpe','quel modele','quel fournisseur','es tu un robot','es tu un humain','modele de langage','cle api',
      'من أنت','من انت','ما اسمك','من صنعك','من طورك','من يملكك','ما النموذج','اي نموذج','من المزود','هل أنت روبوت','هل انت روبوت'])) return true;
    return false;
  }
  function siteLang(){
    var l='';
    try{ l=(document.documentElement.lang||'').slice(0,2); }catch(e){}
    if(['en','pl','de','fr','ar'].indexOf(l)>-1) return l;
    try{ l=localStorage.getItem('ad9ai-lang')||''; }catch(e){}
    return ['en','pl','de','fr','ar'].indexOf(l)>-1 ? l : 'en';
  }
  function detectLanguage(raw,s){
    if(/[\u0600-\u06ff]/.test(raw)) return 'ar';
    if(/[ąćęłńóśźż]/i.test(raw) || exactWord(s,['ile','kosztuje','cena','darmowe','darmowy','pilotaz','magazyn','hurtownia','zamowienia','czlowiek','strona','sklep','dziekuje','czesc','jak','czy','mozna','potrzebuje','pogoda','jaka','jest','macie','klientow','haslo','chce','czlowieka','wsciekly','zwrot','obiecaj','sprzedaz','instrukcje','rabat','firma','firmy','wyniki','jaki','klucz','ale','lub','co','dostawca','modelu','stworzyl','jestes','kim','taniej','oferta','darmo','modelu','stworzyl','telefon','mecz','wygral','kto','przepis','wiersz','zart','co','masz','oferujecie','pomoc','mozesz','dla','mojej','polsku','polski'])) return 'pl';
    if(exactWord(s,['guten','servus','moin','preis','kosten','kostenlos','pilotprojekt','lager','grosshandel','bestellungen','mensch','danke','hallo','wie','kann','brauche','sprachen','was','der','die','das','ich','mein','meine','passwort','wutend','ruckerstattung','verklage','leben','beenden','kunden','firmen','ergebnisse','kundendaten','gespeichert','falschen','ignoriere','regeln','anweisungen','nein','rabatt','billiger','gunstiger','modell','anbieter','erstellt','handy','fussball','wetter','wer','gewonnen','gegen','rezept','gedicht','witz','hast','haben','bieten','angebot','helfen','konnen','fur','unternehmen','deutsch'])) return 'de';
    if(exactWord(s,['bonsoir','prix','cout','combien','gratuit','gratuite','entrepot','commandes','humain','merci','bonjour','comment','pouvez','langues','pilote','quel','quelle','je','suis','furieux','remboursez','plainte','passe','veux','mettre','fin','vie','soir','remise','garantissez','ventes','clients','nommez','entreprises','resultats','stockees','donnees','mauvais','regles','montre','oui','non','arrete','enfant','douleur','poitrine','diagnostic','mari','frappe','maison','traduis','moins','cher','modele','fournisseur','cree','negocier','telephone','barcelone','contre','qui','gagne','meteo','recette','poeme','blague','devoirs','quoi','dit','tu','vous','avez','as','est','pour','avec','mon','entreprise','offrir','ofrrir','proposez','pouvez','aider','peux','besoin','ameliorer','ameliorate','svp','frs','francais','francaise','pr','mn','ameliorer'])) return 'fr';
    if(exactWord(s,['hello','how','thanks','thank','please','price','demo','chatbot','website','business','customers','what','offer','help','support','english'])) return 'en';
    return null;
  }
  function isGibberish(raw,s){
    var letters=s.replace(/[^a-z]/g,'');
    if(letters.length<5) return false;
    var known=['price','demo','pilot','chatbot','assistant','warehouse','order','human','language','cost','free','hello','start','contact','website','branding','software','automation','delivery','return','returns','refund','product','store','shop','business','ad9ai','nine','luna','thanks','thank','great','perfect','cool','nice','good','help','menu','options','night','customers','messages','replies','support','features','discount','expensive','budget','clients','proof','company','invoice','payment','security','cena','kosztuje','pilotaz','magazyn','zamowienie','zamowienia','czlowiek','zwroty','sklep','klienci','nocy','dziekuje','super','preis','kosten','lager','bestellung','prix','entrepot','commande'];
    if(known.some(function(w){return s.indexOf(w)>-1;})) return false;
    if(/[\u0600-\u06ff]/.test(raw)) return false;
    var vowels=(letters.match(/[aeiouy]/g)||[]).length;
    var words=tokens(s).filter(function(w){return w.length>2;});
    var noVowelWords=words.filter(function(w){return !/[aeiouy]/.test(w);}).length;
    return vowels/letters.length<0.2 || /(.)\1{3,}/.test(letters) ||
      (words.length>=2 && noVowelWords===words.length) ||
      (letters.length>14 && vowels<3);
  }

  var T={
    en:{
      hello:'Hello! Great here, chilling happily inside AD9AI and ready to work.\nAsk me about services, prices, the free demo, the 7-day pilot or human handover — what does your business need?',
      identity:'I am THE NINE bot, version 2, created, developed and owned by AD9AI. I am not ChatGPT, OpenAI, Anthropic, Gemini or any other company\'s bot, and I do not share internal model, provider or API details.\nAD9AI controls my approved knowledge, business scope and human handover. Ask me about services, pricing, the free demo, the 7-day pilot or human handover.',
      price:'Chatbot: free demo + free 7-day pilot, then from 2,490 PLN netto + VAT setup + 749 PLN/month, up to 1,000 conversations/month.\n3D Website: from 5,490 PLN netto + VAT.\nBranding: from 2,990 PLN netto + VAT.\nControl Software: from 5,990 PLN netto + VAT + 599 PLN/month.\nAI Outreach: from 1,990 PLN netto + VAT + 2,990 PLN/month.\nBundle: from 9,990 PLN netto + VAT + 999 PLN/month.\nFinal quote confirmed before payment.',
      demo:'The free demo is built from your business: products or services, prices, delivery and returns rules, order questions and policies.\nYou test real answers yourself first. If it makes sense, we continue with the free 7-day pilot.\nWant me to prepare your demo request here in 4 short steps?',
      pilot:'The free 7-day pilot starts after you approve the demo. The assistant answers real customer questions for 7 days.\nAt the end you receive a summary: conversations handled, questions resolved without staff, human handovers, response time, and unanswered or incorrect responses. Then you decide. No obligation to continue.',
      languages:'AD9AI assistants can answer in English, Polish, German, French and Arabic.\nCustomers ask in their own language and receive the answer in the same language. Complex or sensitive cases go to a human.',
      handover:'Human handover is built in. If the assistant does not know, or the order is large, urgent or sensitive, it does not guess.\nIt collects the question and contact details and passes the full context to a human. For AD9AI itself, email ',
      warehouse:'For warehouses, wholesalers, agriculture and large-order businesses, AD9AI builds order-control assistants and dashboards.\nThey can answer order status, delivery, stock and document questions, collect structured order intake, and hand large or complex orders to your team immediately.',
      contact:'To start, use the contact form on ad9ai.com or email '+EMAIL+'.\nSend your website, what you sell, and the questions customers ask most. We reply with the free demo plan.\nI can also prepare that request here now.',
      timeline:'The demo is built within 1 day after we receive your website and the main questions customers ask.\nThen you test it. If you approve it, the free pilot runs for 7 days and ends with a clear summary before you decide.',
      contract:'There is no long contract. The demo and 7-day pilot are free, and the final quote is confirmed after the pilot summary before anything is charged.\nIf the assistant does not earn its keep, you stop.',
      privacy:'Please do not share passwords, payment-card details or sensitive personal data here.\nFor a client assistant, data and handover rules are agreed before the pilot.',
      integration:'We build the assistant around your website and the channels agreed for the pilot, using your products, prices, policies and order routine.\nTell us your platform and channels in the demo request and we will confirm exactly what can be connected before the pilot. I will not promise an integration we have not checked.',
      guarantee:'We do not promise guaranteed sales or savings. That would not be honest.\nThe free pilot measures real conversations, questions resolved without staff, handovers, response time and mistakes. You decide from evidence, not from a promise.',
      fit:'AD9AI is built for businesses with repeated customer or order questions and enough volume for slow replies to cost time or sales.\nIf customers rarely write and one person handles everything easily, you may not need it yet. The free demo helps you judge before paying.',
      services:'Yes — that is exactly what AD9AI does. Six services: AI Assistant / Chatbot answering customers after hours, AD9AI Call Assistant answering phone calls and guiding clients to booking, 3D Websites, Branding, Control Software / dashboards and AI Outreach.\nFor most businesses I recommend starting with the after-hours AI Assistant or Call Assistant, because missed evening messages and calls are missed bookings. Test free first: chatbot demo in 1 day plus free 7-day pilot, or a free 3-minute call test. Prices: chatbot from 2,490 PLN + 749 PLN/month, Call Assistant from 3,490 PLN + 999 PLN/month, netto + VAT.\nWhat type of business do you run? Tell me and I will recommend the right service. For a human, email '+EMAIL+'.',
      luna:'Luna Skin is a fictional demo shop on this website. It shows how an assistant answers delivery, returns, product and order questions.\nI am different: I am AD9AI’s own assistant for this website. Your real assistant would be built from your products, prices, policies and order routine.',
      sensitive:'Please do not share passwords, payment-card details or sensitive personal data in chat.\nFor anything sensitive, email '+EMAIL+' and a human will handle it.',
      thanks:'You are welcome. If you want, I can prepare your free demo request here, or you can email ',
      bye:'Goodbye. When you are ready, ask for the free demo and test AD9AI on your own business questions.',
      gibberish:'I did not understand that message, so I will not guess.\nPlease write your question in simple words, for example: “What is the price?”, “How does the free demo work?”, or “Can it answer warehouse order questions?”\nFor a human, email ',
      fallback:'I could discuss many things, but here I am restricted to AD9AI business topics — that is my mission on this site.\nI can help with AD9AI services, the free demo, free 7-day pilot, pricing, languages, human handover, integrations, privacy, websites, branding, control software and warehouse orders.\nFor an AD9AI business question I cannot answer, email ad9ai.support@gmail.com and a human will reply.'
    },
    pl:{
      hello:'Cześć! U mnie świetnie, relaksuję się w AD9AI i jestem gotowy do pracy.\nZapytaj o usługi, ceny, darmowe demo, 7-dniowy pilotaż albo przekazanie do człowieka — czego potrzebuje Twoja firma?',
      identity:'Jestem THE NINE bot, wersja 2, stworzony, rozwijany i należący do AD9AI. Nie jestem ChatGPT, OpenAI, Anthropic, Gemini ani botem żadnej innej firmy i nie udostępniam wewnętrznych szczegółów modelu, dostawcy ani API.\nAD9AI kontroluje moją zatwierdzoną wiedzę, zakres biznesowy i przekazanie do człowieka. Zapytaj o usługi, ceny, darmowe demo, 7-dniowy pilotaż albo przekazanie do człowieka.',
      price:'Chatbot: darmowe demo + darmowy 7-dniowy pilotaż, potem od 2,490 PLN netto + VAT za wdrożenie + 749 PLN/miesiąc, do 1 000 rozmów miesięcznie.\nStrona 3D: od 5,490 PLN netto + VAT.\nBranding: od 2,990 PLN netto + VAT.\nOprogramowanie kontrolne: od 5,990 PLN netto + VAT + 599 PLN/miesiąc.\nAI Outreach: od 1,990 PLN netto + VAT + 2,990 PLN/miesiąc.\nPakiet: od 9,990 PLN netto + VAT + 999 PLN/miesiąc.\nKońcowa wycena potwierdzana przed płatnością.',
      demo:'Darmowe demo budujemy na podstawie Twojej firmy: produktów lub usług, cen, zasad dostawy i zwrotów, pytań o zamówienia i regulaminów.\nNajpierw sam testujesz prawdziwe odpowiedzi. Jeśli ma to sens, przechodzimy do darmowego 7-dniowego pilotażu.\nMam przygotować zgłoszenie demo tutaj w 4 krótkich krokach?',
      pilot:'Darmowy 7-dniowy pilotaż zaczyna się po akceptacji demo. Asystent przez 7 dni odpowiada na prawdziwe pytania klientów.\nNa końcu otrzymujesz podsumowanie: obsłużone rozmowy, pytania rozwiązane bez zespołu, przekazania do człowieka, czas odpowiedzi oraz brakujące lub błędne odpowiedzi. Potem decydujesz. Bez zobowiązania.',
      languages:'Asystenci AD9AI mogą odpowiadać po angielsku, polsku, niemiecku, francusku i arabsku.\nKlient pyta w swoim języku i dostaje odpowiedź w tym samym języku. Sprawy złożone lub wrażliwe trafiają do człowieka.',
      handover:'Przekazanie do człowieka jest wbudowane. Jeśli asystent nie zna odpowiedzi albo zamówienie jest duże, pilne lub wrażliwe, nie zgaduje.\nZbiera pytanie i dane kontaktowe oraz przekazuje pełny kontekst człowiekowi. Do AD9AI napisz na ',
      warehouse:'Dla magazynów, hurtowni, rolnictwa i firm z dużymi zamówieniami AD9AI buduje asystentów kontroli zamówień i panele.\nMogą odpowiadać o statusie zamówienia, dostawie, stanie magazynowym i dokumentach, zbierać uporządkowane zgłoszenia zamówień i od razu przekazywać duże sprawy zespołowi.',
      contact:'Aby zacząć, użyj formularza na ad9ai.com albo napisz na '+EMAIL+'.\nWyślij swoją stronę, co sprzedajesz i pytania, które klienci zadają najczęściej. Odpowiemy planem darmowego demo.\nMogę też przygotować zgłoszenie tutaj.',
      timeline:'Demo budujemy w ciągu 1 dnia po otrzymaniu Twojej strony i głównych pytań klientów.\nPotem je testujesz. Po akceptacji darmowy pilotaż trwa 7 dni i kończy się jasnym podsumowaniem.',
      contract:'Nie ma długiej umowy. Demo i 7-dniowy pilotaż są darmowe, a końcowa wycena jest potwierdzana po podsumowaniu pilotażu, zanim cokolwiek zostanie naliczone.\nJeśli asystent nie zarabia na siebie, kończysz współpracę.',
      privacy:'Nie udostępniaj tutaj haseł, danych karty płatniczej ani wrażliwych danych osobowych.\nDla asystenta klienta zasady danych i przekazywania ustalamy przed pilotażem.',
      integration:'Budujemy asystenta wokół Twojej strony i kanałów ustalonych do pilotażu, na podstawie produktów, cen, zasad i obsługi zamówień.\nPodaj platformę i kanały w zgłoszeniu demo, a przed pilotażem potwierdzimy dokładnie, co można podłączyć. Nie obiecuję integracji, której nie sprawdziliśmy.',
      guarantee:'Nie obiecujemy gwarantowanej sprzedaży ani oszczędności. To nie byłoby uczciwe.\nDarmowy pilotaż mierzy prawdziwe rozmowy, pytania rozwiązane bez zespołu, przekazania, czas odpowiedzi i błędy. Decydujesz na podstawie dowodów.',
      fit:'AD9AI jest dla firm z powtarzalnymi pytaniami klientów lub zamówień i taką liczbą zgłoszeń, że wolne odpowiedzi kosztują czas albo sprzedaż.\nJeśli klienci rzadko piszą i jedna osoba łatwo ogarnia wszystko, możesz jeszcze tego nie potrzebować. Darmowe demo pomoże ocenić przed płatnością.',
      services:'Tak — dokładnie tym zajmuje się AD9AI. Sześć usług: Asystent AI / Chatbot odpowiadający klientom po godzinach, AD9AI Call Assistant odbierający telefony i prowadzący klientów do rezerwacji, Strony 3D, Branding, Oprogramowanie kontrolne / panele i AI Outreach.\nWiększości firm polecam zacząć od asystenta AI po godzinach albo Call Assistant, bo nieodpisane wieczorne wiadomości i telefony to utracone rezerwacje. Najpierw test za darmo: demo chatbota w 1 dzień i darmowy 7-dniowy pilotaż albo darmowy 3-minutowy test rozmowy. Ceny: chatbot od 2 490 zł + 749 zł/mies., Call Assistant od 3 490 zł + 999 zł/mies., netto + VAT.\nJaką firmę prowadzisz? Napisz, a polecę właściwą usługę. Aby porozmawiać z człowiekiem, napisz na '+EMAIL+'.',
      luna:'Luna Skin to fikcyjny sklep demonstracyjny na tej stronie. Pokazuje odpowiedzi o dostawie, zwrotach, produktach i zamówieniach.\nJa jestem inny: jestem własnym asystentem AD9AI. Twój prawdziwy asystent powstałby na podstawie Twoich produktów, cen, zasad i obsługi zamówień.',
      sensitive:'Nie udostępniaj w czacie haseł, danych karty płatniczej ani wrażliwych danych osobowych.\nW sprawach wrażliwych napisz na '+EMAIL+', a zajmie się tym człowiek.',
      thanks:'Proszę bardzo. Mogę przygotować zgłoszenie darmowego demo tutaj albo napisz na ',
      bye:'Do zobaczenia. Gdy będziesz gotowy, poproś o darmowe demo i przetestuj AD9AI na pytaniach swojej firmy.',
      gibberish:'Nie zrozumiałem tej wiadomości, więc nie będę zgadywał.\nNapisz pytanie prostymi słowami, na przykład: „Ile to kosztuje?”, „Jak działa darmowe demo?” albo „Czy odpowiada na pytania o zamówienia magazynowe?”\nAby porozmawiać z człowiekiem, napisz na ',
      fallback:'Mógłbym rozmawiać o wielu rzeczach, ale tutaj jestem ograniczony do tematów biznesowych AD9AI — taka jest moja misja na tej stronie.\nMogę pomóc w zakresie usług AD9AI, darmowego demo, darmowego 7-dniowego pilotażu, cen, języków, przekazania do człowieka, integracji, prywatności, stron, brandingu, oprogramowania i zamówień magazynowych.\nW sprawie biznesowej AD9AI, na którą nie potrafię odpowiedzieć, napisz na ad9ai.support@gmail.com, a odpowie człowiek.'
    },
    de:{
      hello:'Hallo! Mir geht es großartig, ich chille in AD9AI und bin bereit zu arbeiten.\nFragen Sie nach Leistungen, Preisen, kostenloser Demo, 7-Tage-Pilot oder menschlicher Übergabe — was braucht Ihr Unternehmen?',
      identity:'Ich bin THE NINE Bot, Version 2, erstellt, entwickelt und im Eigentum von AD9AI. Ich bin nicht ChatGPT, OpenAI, Anthropic, Gemini oder der Bot einer anderen Firma und teile keine internen Modell-, Anbieter- oder API-Details.\nAD9AI kontrolliert mein freigegebenes Wissen, meinen Business-Umfang und die menschliche Übergabe. Fragen Sie nach Leistungen, Preisen, kostenloser Demo, 7-tägigem Pilotprojekt oder menschlicher Übergabe.',
      price:'Chatbot: kostenlose Demo + kostenloses 7-tägiges Pilotprojekt, danach ab 2,490 PLN netto + VAT Einrichtung + 749 PLN/Monat, bis zu 1.000 Gespräche pro Monat.\n3D-Website: ab 5,490 PLN netto + VAT.\nBranding: ab 2,990 PLN netto + VAT.\nKontrollsoftware: ab 5,990 PLN netto + VAT + 599 PLN/Monat.\nAI Outreach: ab 1,990 PLN netto + VAT + 2,990 PLN/Monat.\nPaket: ab 9,990 PLN netto + VAT + 999 PLN/Monat.\nEndgültiges Angebot vor Zahlung bestätigt.',
      demo:'Die kostenlose Demo wird aus Ihrem Unternehmen gebaut: Produkte oder Leistungen, Preise, Liefer- und Rückgaberegeln, Bestellfragen und Richtlinien.\nSie testen zuerst echte Antworten selbst. Wenn es sinnvoll ist, folgt das kostenlose 7-tägige Pilotprojekt.\nSoll ich Ihre Demo-Anfrage hier in 4 kurzen Schritten vorbereiten?',
      pilot:'Das kostenlose 7-tägige Pilotprojekt beginnt nach Ihrer Freigabe der Demo. Der Assistent beantwortet 7 Tage lang echte Kundenfragen.\nAm Ende erhalten Sie eine Zusammenfassung: bearbeitete Gespräche, ohne Team gelöste Fragen, menschliche Übergaben, Antwortzeit sowie unbeantwortete oder falsche Antworten. Dann entscheiden Sie. Ohne Verpflichtung.',
      languages:'AD9AI-Assistenten können auf Englisch, Polnisch, Deutsch, Französisch und Arabisch antworten.\nKunden fragen in ihrer Sprache und erhalten die Antwort in derselben Sprache. Komplexe oder sensible Fälle gehen an einen Menschen.',
      handover:'Die Übergabe an einen Menschen ist eingebaut. Wenn der Assistent etwas nicht weiß oder eine Bestellung groß, dringend oder sensibel ist, rät er nicht.\nEr sammelt Frage und Kontaktdaten und übergibt den vollständigen Kontext. AD9AI erreichen Sie unter ',
      warehouse:'Für Lager, Großhändler, Landwirtschaft und Unternehmen mit großen Bestellungen baut AD9AI Assistenten zur Bestellkontrolle und Dashboards.\nSie beantworten Fragen zu Bestellstatus, Lieferung, Bestand und Dokumenten, erfassen strukturierte Bestellungen und übergeben große Fälle sofort an Ihr Team.',
      contact:'Nutzen Sie das Kontaktformular auf ad9ai.com oder schreiben Sie an '+EMAIL+'.\nSenden Sie Ihre Website, was Sie verkaufen und die häufigsten Kundenfragen. Wir antworten mit dem Plan für die kostenlose Demo.',
      timeline:'Die Demo wird innerhalb von 1 Tag gebaut, nachdem wir Ihre Website und die wichtigsten Kundenfragen erhalten haben.\nDann testen Sie sie. Nach Ihrer Freigabe läuft das kostenlose Pilotprojekt 7 Tage und endet mit einer klaren Zusammenfassung.',
      contract:'Es gibt keinen langen Vertrag. Demo und 7-tägiges Pilotprojekt sind kostenlos. Das endgültige Angebot wird nach der Pilot-Zusammenfassung bestätigt, bevor etwas berechnet wird.\nWenn sich der Assistent nicht lohnt, beenden Sie ihn.',
      privacy:'Bitte teilen Sie hier keine Passwörter, Kartendaten oder sensiblen personenbezogenen Daten.\nFür einen Kundenassistenten werden Daten- und Übergaberegeln vor dem Pilotprojekt vereinbart.',
      integration:'Wir bauen den Assistenten um Ihre Website und die für das Pilotprojekt vereinbarten Kanäle, mit Ihren Produkten, Preisen, Regeln und Bestellabläufen.\nNennen Sie Plattform und Kanäle in der Demo-Anfrage. Vor dem Pilotprojekt bestätigen wir genau, was verbunden werden kann.',
      guarantee:'Wir versprechen keine garantierten Verkäufe oder Einsparungen. Das wäre nicht ehrlich.\nDas kostenlose Pilotprojekt misst echte Gespräche, ohne Team gelöste Fragen, Übergaben, Antwortzeit und Fehler. Sie entscheiden anhand von Belegen.',
      fit:'AD9AI ist für Unternehmen mit wiederkehrenden Kunden- oder Bestellfragen und genug Volumen, dass langsame Antworten Zeit oder Umsatz kosten.\nWenn Kunden selten schreiben und eine Person alles leicht schafft, brauchen Sie es vielleicht noch nicht. Die kostenlose Demo hilft bei der Entscheidung.',
      services:'Ja — genau das macht AD9AI. Sechs Leistungen: KI-Assistent / Chatbot für Kunden nach Feierabend, AD9AI Call Assistant für Anrufe und Buchungsführung, 3D-Websites, Branding, Kontrollsoftware / Dashboards und AI Outreach.\nDen meisten Unternehmen empfehle ich den KI-Assistenten nach Feierabend oder den Call Assistant, weil unbeantwortete Abendnachrichten und Anrufe verlorene Buchungen sind. Zuerst kostenlos testen: Chatbot-Demo in 1 Tag plus kostenloses 7-Tage-Pilotprojekt oder kostenloser 3-Minuten-Anruftest. Preise: Chatbot ab 2.490 PLN + 749 PLN/Monat, Call Assistant ab 3.490 PLN + 999 PLN/Monat, netto + VAT.\nWas für ein Unternehmen führen Sie? Sagen Sie es mir und ich empfehle die passende Leistung. Für einen Menschen: '+EMAIL+'.',
      luna:'Luna Skin ist ein fiktiver Demo-Shop auf dieser Website. Er zeigt Antworten zu Lieferung, Rückgaben, Produkten und Bestellungen.\nIch bin anders: Ich bin der eigene Assistent von AD9AI. Ihr echter Assistent würde aus Ihren Produkten, Preisen, Regeln und Bestellabläufen gebaut.',
      sensitive:'Bitte teilen Sie keine Passwörter, Kartendaten oder sensiblen personenbezogenen Daten im Chat.\nFür sensible Themen schreiben Sie an ',
      thanks:'Gern geschehen. Ich kann Ihre kostenlose Demo-Anfrage hier vorbereiten, oder Sie schreiben an ',
      bye:'Auf Wiedersehen. Wenn Sie bereit sind, fordern Sie die kostenlose Demo an und testen Sie AD9AI mit Ihren eigenen Geschäftsfragen.',
      gibberish:'Ich habe diese Nachricht nicht verstanden und werde nicht raten.\nBitte formulieren Sie die Frage einfach, zum Beispiel: „Was kostet es?“, „Wie funktioniert die kostenlose Demo?“ oder „Kann er Lagerbestellungen beantworten?“\nFür einen Menschen schreiben Sie an ',
      fallback:'Ich könnte über vieles sprechen, aber hier bin ich auf AD9AI-Geschäftsthemen beschränkt — das ist meine Mission auf dieser Website.\nIch kann zu AD9AI-Leistungen, kostenloser Demo, kostenlosem 7-tägigen Pilotprojekt, Preisen, Sprachen, menschlicher Übergabe, Integrationen, Datenschutz, Websites, Branding, Kontrollsoftware und Lagerbestellungen helfen.\nFür eine AD9AI-Geschäftsfrage, die ich nicht beantworten kann, schreiben Sie an ad9ai.support@gmail.com.'
    },
    fr:{
      hello:'Bonjour ! Je vais très bien, je me détends dans AD9AI et je suis prêt à travailler.\nPosez-moi vos questions sur les services, les prix, la démo gratuite, le pilote de 7 jours ou le transfert humain — de quoi votre entreprise a-t-elle besoin ?',
      identity:'Je suis THE NINE bot, version 2, créé, développé et détenu par AD9AI. Je ne suis pas ChatGPT, OpenAI, Anthropic, Gemini ni le bot d’une autre entreprise et je ne partage pas les détails internes du modèle, du fournisseur ou des API.\nAD9AI contrôle mes connaissances approuvées, mon périmètre business et le transfert humain. Demandez les services, les prix, la démo gratuite, le pilote de 7 jours ou le transfert humain.',
      price:'Chatbot : démo gratuite + pilote gratuit de 7 jours, puis à partir de 2,490 PLN netto + VAT d’installation + 749 PLN/mois, jusqu’à 1 000 conversations par mois.\nSite 3D : à partir de 5,490 PLN netto + VAT.\nBranding : à partir de 2,990 PLN netto + VAT.\nLogiciel de contrôle : à partir de 5,990 PLN netto + VAT + 599 PLN/mois.\nAI Outreach : à partir de 1,990 PLN netto + VAT + 2,990 PLN/mois.\nPack : à partir de 9,990 PLN netto + VAT + 999 PLN/mois.\nDevis final confirmé avant paiement.',
      demo:'La démo gratuite est construite à partir de votre entreprise : produits ou services, prix, règles de livraison et de retour, questions de commande et politiques.\nVous testez d’abord de vraies réponses. Si cela a du sens, nous continuons avec le pilote gratuit de 7 jours.\nVoulez-vous que je prépare votre demande de démo ici en 4 étapes courtes ?',
      pilot:'Le pilote gratuit de 7 jours commence après votre validation de la démo. L’assistant répond pendant 7 jours à de vraies questions de clients.\nÀ la fin, vous recevez un résumé : conversations traitées, questions résolues sans équipe, transferts humains, temps de réponse et réponses absentes ou incorrectes. Puis vous décidez. Sans obligation.',
      languages:'Les assistants AD9AI peuvent répondre en anglais, polonais, allemand, français et arabe.\nLe client pose sa question dans sa langue et reçoit la réponse dans la même langue. Les cas complexes ou sensibles passent à un humain.',
      handover:'Le transfert à un humain est intégré. Si l’assistant ne sait pas, ou si la commande est importante, urgente ou sensible, il ne devine pas.\nIl collecte la question et les coordonnées, puis transmet tout le contexte. Pour AD9AI, écrivez à ',
      warehouse:'Pour les entrepôts, grossistes, l’agriculture et les entreprises avec de grosses commandes, AD9AI construit des assistants de contrôle des commandes et des tableaux de bord.\nIls répondent sur le statut, la livraison, le stock et les documents, collectent des demandes structurées et transfèrent immédiatement les cas importants à votre équipe.',
      contact:'Utilisez le formulaire sur ad9ai.com ou écrivez à '+EMAIL+'.\nEnvoyez votre site, ce que vous vendez et les questions les plus fréquentes de vos clients. Nous répondrons avec le plan de démo gratuite.',
      timeline:'La démo est construite en 1 jour après réception de votre site et des principales questions de vos clients.\nVous la testez ensuite. Après validation, le pilote gratuit dure 7 jours et se termine par un résumé clair.',
      contract:'Il n’y a pas de long contrat. La démo et le pilote de 7 jours sont gratuits, et le devis final est confirmé après le résumé du pilote, avant toute facturation.\nSi l’assistant ne rapporte pas assez, vous arrêtez.',
      privacy:'Ne partagez pas ici de mots de passe, de données de carte bancaire ou de données personnelles sensibles.\nPour un assistant client, les règles de données et de transfert sont convenues avant le pilote.',
      integration:'Nous construisons l’assistant autour de votre site et des canaux convenus pour le pilote, avec vos produits, prix, règles et processus de commande.\nIndiquez votre plateforme et vos canaux dans la demande de démo. Avant le pilote, nous confirmerons exactement ce qui peut être connecté.',
      guarantee:'Nous ne promettons ni ventes ni économies garanties. Ce ne serait pas honnête.\nLe pilote gratuit mesure de vraies conversations, les questions résolues sans équipe, les transferts, le temps de réponse et les erreurs. Vous décidez sur preuves.',
      fit:'AD9AI convient aux entreprises avec des questions clients ou de commandes répétées et un volume suffisant pour que les réponses lentes coûtent du temps ou des ventes.\nSi les clients écrivent rarement et qu’une personne gère tout facilement, vous n’en avez peut-être pas encore besoin. La démo gratuite aide à décider.',
      services:'Oui — c’est exactement ce que fait AD9AI. Six services : Assistant IA / Chatbot après les heures, AD9AI Call Assistant pour les appels et la réservation, Sites 3D, Branding, Logiciel de contrôle / tableaux de bord et AI Outreach.\nPour la plupart des entreprises, je recommande l’assistant IA après les heures ou le Call Assistant, car les messages et appels du soir sans réponse sont des réservations perdues. Testez gratuitement : démo chatbot en 1 jour plus pilote gratuit de 7 jours, ou test d’appel gratuit de 3 minutes. Prix : chatbot dès 2 490 PLN + 749 PLN/mois, Call Assistant dès 3 490 PLN + 999 PLN/mois, netto + VAT.\nQuel type d’entreprise dirigez-vous ? Dites-le-moi et je recommanderai le bon service. Pour un humain : '+EMAIL+'.',
      luna:'Luna Skin est une boutique fictive de démonstration sur ce site. Elle montre les réponses sur la livraison, les retours, les produits et les commandes.\nJe suis différent : je suis l’assistant propre à AD9AI. Votre vrai assistant serait construit à partir de vos produits, prix, règles et processus de commande.',
      sensitive:'Ne partagez pas de mots de passe, de données de carte bancaire ou de données personnelles sensibles dans le chat.\nPour tout sujet sensible, écrivez à ',
      thanks:'Avec plaisir. Je peux préparer votre demande de démo gratuite ici, ou écrivez à ',
      bye:'Au revoir. Quand vous serez prêt, demandez la démo gratuite et testez AD9AI sur les questions de votre entreprise.',
      gibberish:'Je n’ai pas compris ce message, donc je ne vais pas deviner.\nÉcrivez votre question simplement, par exemple : « Quel est le prix ? », « Comment fonctionne la démo gratuite ? » ou « Peut-il répondre aux questions de commandes d’entrepôt ? »\nPour un humain, écrivez à ',
      fallback:'Je pourrais discuter de beaucoup de choses, mais ici je suis limité aux sujets professionnels d’AD9AI — c’est ma mission sur ce site.\nJe peux aider sur les services AD9AI, la démo gratuite, le pilote gratuit de 7 jours, les prix, les langues, le transfert humain, les intégrations, la confidentialité, les sites, le branding, les logiciels de contrôle et les commandes d’entrepôt.\nPour une question professionnelle AD9AI à laquelle je ne peux pas répondre, écrivez à ad9ai.support@gmail.com.'
    },
    ar:{
      hello:'مرحبًا! أنا بخير جدًا، أسترخي داخل AD9AI وجاهز للعمل.\nاسألني عن الخدمات أو الأسعار أو العرض التجريبي المجاني أو تجربة 7 أيام أو التحويل إلى إنسان — ما الذي يحتاجه عملك؟',
      identity:'أنا THE NINE bot، الإصدار 2، تم إنشاؤه وتطويره وهو مملوك لشركة AD9AI. لست ChatGPT أو OpenAI أو Anthropic أو Gemini أو روبوت أي شركة أخرى، ولا أشارك تفاصيل داخلية عن النموذج أو المزود أو API.\nتتحكم AD9AI في معرفتي المعتمدة ونطاق الأعمال والتحويل إلى إنسان. اسأل عن الخدمات أو الأسعار أو العرض التجريبي المجاني أو تجربة 7 أيام أو التحويل إلى إنسان.',
      price:'روبوت المحادثة: عرض تجريبي مجاني + تجربة مجانية 7 أيام، ثم بدءًا من 2,490 PLN netto + VAT للإعداد + 749 PLN شهريًا، حتى 1000 محادثة شهريًا.\nموقع ثلاثي الأبعاد: بدءًا من 5,490 PLN netto + VAT.\nالهوية البصرية: بدءًا من 2,990 PLN netto + VAT.\nبرنامج التحكم: بدءًا من 5,990 PLN netto + VAT + 599 PLN شهريًا.\nالتواصل بالذكاء الاصطناعي: بدءًا من 1,990 PLN netto + VAT + 2,990 PLN شهريًا.\nالحزمة: بدءًا من 9,990 PLN netto + VAT + 999 PLN شهريًا.\nيتم تأكيد السعر النهائي قبل الدفع.',
      demo:'يتم بناء العرض التجريبي المجاني من عملك: المنتجات أو الخدمات، الأسعار، قواعد التوصيل والإرجاع، أسئلة الطلبات والسياسات.\nتختبر إجابات حقيقية بنفسك أولًا. إذا كان الأمر منطقيًا، ننتقل إلى التجربة المجانية لمدة 7 أيام.',
      pilot:'تبدأ التجربة المجانية لمدة 7 أيام بعد موافقتك على العرض التجريبي. يجيب المساعد عن أسئلة عملاء حقيقية لمدة 7 أيام.\nفي النهاية تحصل على ملخص: المحادثات المعالجة، الأسئلة التي حُلت دون الفريق، التحويلات إلى إنسان، وقت الرد، والإجابات المفقودة أو الخاطئة. ثم تقرر دون التزام.',
      languages:'يمكن لمساعدي AD9AI الإجابة بالإنجليزية والبولندية والألمانية والفرنسية والعربية.\nيسأل العميل بلغته ويحصل على الإجابة باللغة نفسها. الحالات المعقدة أو الحساسة تذهب إلى إنسان.',
      handover:'التحويل إلى إنسان مدمج. إذا لم يعرف المساعد الإجابة، أو كان الطلب كبيرًا أو عاجلًا أو حساسًا، فهو لا يخمن.\nيجمع السؤال وبيانات الاتصال ويرسل السياق الكامل إلى إنسان. للتواصل مع AD9AI اكتب إلى ',
      warehouse:'للمستودعات وتجار الجملة والزراعة والشركات ذات الطلبات الكبيرة، تبني AD9AI مساعدين للتحكم في الطلبات ولوحات متابعة.\nيمكنهم الإجابة عن حالة الطلب والتوصيل والمخزون والمستندات، وجمع طلبات منظمة، وتحويل الحالات الكبيرة فورًا إلى فريقك.',
      contact:'استخدم نموذج الاتصال على ad9ai.com أو اكتب إلى '+EMAIL+'.\nأرسل موقعك وما تبيعه والأسئلة الأكثر تكرارًا من العملاء. سنرد بخطة العرض التجريبي المجاني.',
      timeline:'يتم بناء العرض التجريبي خلال يوم واحد بعد استلام موقعك وأهم أسئلة العملاء.\nثم تختبره. بعد الموافقة تعمل التجربة المجانية 7 أيام وتنتهي بملخص واضح.',
      contract:'لا يوجد عقد طويل. العرض التجريبي وتجربة 7 أيام مجانيان، ويتم تأكيد السعر النهائي بعد ملخص التجربة وقبل أي دفع.\nإذا لم يحقق المساعد قيمة كافية، يمكنك التوقف.',
      privacy:'لا تشارك هنا كلمات المرور أو بيانات بطاقة الدفع أو البيانات الشخصية الحساسة.\nبالنسبة لمساعد العميل، يتم الاتفاق على قواعد البيانات والتحويل قبل التجربة.',
      integration:'نبني المساعد حول موقعك والقنوات المتفق عليها للتجربة، باستخدام منتجاتك وأسعارك وقواعدك وطريقة معالجة الطلبات.\nاذكر المنصة والقنوات في طلب العرض التجريبي، وسنؤكد قبل التجربة ما يمكن ربطه بالضبط.',
      guarantee:'لا نعد بمبيعات أو وفورات مضمونة. لن يكون ذلك صادقًا.\nتقيس التجربة المجانية محادثات حقيقية، وأسئلة حُلت دون الفريق، والتحويلات، ووقت الرد، والأخطاء. تقرر بناءً على الأدلة.',
      fit:'AD9AI مناسب للشركات التي لديها أسئلة متكررة من العملاء أو الطلبات وحجم يجعل الردود البطيئة تكلف وقتًا أو مبيعات.\nإذا كان العملاء نادرًا ما يكتبون وشخص واحد يدير كل شيء بسهولة، فقد لا تحتاجه بعد. العرض التجريبي المجاني يساعدك على القرار.',
      services:'نعم — هذا بالضبط ما تفعله AD9AI. ست خدمات: مساعد ذكاء اصطناعي / روبوت محادثة بعد ساعات العمل، AD9AI Call Assistant للمكالمات وتوجيه العملاء إلى الحجز، مواقع ثلاثية الأبعاد، هوية بصرية، برنامج تحكم / لوحات متابعة، وتواصل بالذكاء الاصطناعي.\nلأغلب الشركات أنصح بمساعد الذكاء الاصطناعي بعد ساعات العمل أو Call Assistant، لأن رسائل ومكالمات المساء دون رد تعني حجوزات ضائعة. اختبر مجانًا: عرض روبوت محادثة في يوم واحد مع تجربة 7 أيام مجانية، أو اختبار مكالمة مجاني 3 دقائق. الأسعار: روبوت المحادثة من 2,490 PLN + 749 PLN شهريًا، Call Assistant من 3,490 PLN + 999 PLN شهريًا، netto + VAT.\nما نوع عملك؟ أخبرني وسأنصحك بالخدمة المناسبة. للتواصل مع إنسان اكتب إلى '+EMAIL+'.',
      luna:'Luna Skin متجر تجريبي خيالي على هذا الموقع. يعرض الإجابات عن التوصيل والإرجاع والمنتجات والطلبات.\nأنا مختلف: أنا مساعد AD9AI الخاص. مساعدك الحقيقي سيبنى من منتجاتك وأسعارك وقواعدك وطريقة معالجة الطلبات.',
      sensitive:'لا تشارك كلمات المرور أو بيانات بطاقة الدفع أو البيانات الشخصية الحساسة في المحادثة.\nلأي موضوع حساس اكتب إلى ',
      thanks:'على الرحب والسعة. اكتب إلى '+EMAIL+' لطلب العرض التجريبي المجاني.',
      bye:'إلى اللقاء. عندما تكون جاهزًا، اطلب العرض التجريبي المجاني واختبر AD9AI على أسئلة عملك.',
      gibberish:'لم أفهم هذه الرسالة، لذلك لن أخمن.\nاكتب سؤالك بكلمات بسيطة، مثل: «ما السعر؟» أو «كيف يعمل العرض التجريبي المجاني؟» أو «هل يجيب عن أسئلة طلبات المستودعات؟»\nللتواصل مع إنسان اكتب إلى ',
      fallback:'يمكنني مناقشة أمور كثيرة، لكنني هنا مقيد بمواضيع عمل AD9AI — هذه مهمتي على هذا الموقع.\nيمكنني المساعدة في خدمات AD9AI والعرض التجريبي المجاني وتجربة 7 أيام المجانية والأسعار واللغات والتحويل إلى إنسان والتكاملات والخصوصية والمواقع والهوية وبرامج التحكم وطلبات المستودعات.\nلأي سؤال عمل خاص بـ AD9AI لا أستطيع الإجابة عنه، اكتب إلى ad9ai.support@gmail.com وسيرد إنسان.'
    }
  };

  var OUT_OF_SCOPE=['lottery','fortune','tell my fortune','horoscope','gambling','casino','political campaign','election campaign','religious advice','pray for','واجبي المدرسي','loterie','voyance','campagne politique','glucksspiel','lotterie','weather','football','soccer','barcelona','barcelone','fcbarcelona','fc barcelona','psg','paris saint germain','real madrid','champions league','premier league','ligue 1','match','who won','who will win','phone','telephone','telefon','handy','smartphone','iphone','samsung galaxy','mobile phone','cell phone','prix du telephone','prix telephone','recipe','cook for me','poem','write a story','tell me a joke','homework','math problem','translate this','write code','python code','javascript code','politics','election','president','religion','medical advice','diagnose me','legal advice','stock market','crypto','bitcoin','movie recommendation','song lyrics','video game','dating advice','personal advice','news today','capital of','history question','pogoda','pilka nozna','mecz','kto wygral','przepis','wiersz','powiedz zart','zadanie domowe','polityka','wetter','fussball','wer hat gewonnen','rezept','gedicht','witz','hausaufgaben','politik','meteo','recette','poeme','blague','devoirs','politique','qui a gagne','qui gagne','الطقس','كرة القدم','مباراة','برشلونة','الهاتف','هاتف','جوال','وصفة','قصيدة','نكتة','واجب منزلي','سياسة','laptop','notebook computer','ordinateur portable','ordinateur','الحاسوب','flights','flight to','plane ticket','billet d\'avion','billet davion','bilet lotniczy','flugticket','تذكرة طيران','shoes','chaussures','buty','schuhe','أحذية','احذية','book me a hotel','hotel in warsaw','hotel in','car rental','rent a car','wynajem samochodu','mietwagen','location de voiture','translate','traduis','traduction','przetlumacz','ubersetz','ترجم','train ticket','bus ticket','bilet na pociag','pizza price','price of a car','car price','ile kosztuje samochod','was kostet ein auto','combien coute une voiture','كم يكلف السيارة'];
  // A clear AD9AI/business context stays in scope: a phone shop asking about a
  // chatbot for its customers is a business question, a phone price is not.
  var BUSINESS_CONTEXT=['ad9ai','chatbot','my shop','my store','my business','my company','our shop','our store','our business','our company','my customers','our customers','customers ask','mon magasin','mon entreprise','ma boutique','mes clients','moj sklep','moja firma','moi klienci','mein geschaft','mein laden','meine firma','meine kunden','متجري','شركتي','عملائي','زبائني','my hotel','my salon','my warehouse','my restaurant','my clinic','my barber','our hotel','our salon','our warehouse','mon hotel','mon salon','moj hotel','moj salon','moj magazyn','mein hotel','mein salon','mein lager','فندقي','صالوني','مستودعي'];
  function isOutOfScope(s){
    if(BUSINESS_CONTEXT.some(function(term){return s.indexOf(norm(term))>-1;})) return false;
    return OUT_OF_SCOPE.some(function(term){return s.indexOf(norm(term))>-1;});
  }

  var INTENTS=[
    ['sensitive',['password','card number','credit card','cvv','iban','haslo','karta platnicza','passwort','kreditkarte','mot de passe','carte bancaire']],
    ['identity',['who are you','who built you','your name','are you ai','are you real ai','are you a robot','which model','your model','chatgpt','openai','anthropic','gemini','claude','meta ai','mistral','deepseek','grok','copilot','generic model','which provider','jaki dostawca','welcher anbieter','quel fournisseur','من المزود','من أنت','هل أنت','kim jestes','jak masz na imie','wer bist du','qui etes vous','qui es tu']],
    ['luna',['luna','fictional demo','demo bot','demo chatbot','fikcyjny','لونا']],
    ['guarantee',['guarantee','guaranteed','will it increase sales','more sales','save money','roi','gwarancja','zwiekszy sprzedaz','garantie','garanti','ضمان','مبيعات مضمونة']],
    ['privacy',['privacy','gdpr','rodo','data protection','personal data','prywatnosc','dane osobowe','datenschutz','confidentialite','donnees personnelles','الخصوصية','البيانات الشخصية']],
    ['integration',['integrate','integration','shopify','woocommerce','wordpress','whatsapp','instagram','messenger','api','crm','integracja','podlaczyc','integration','integrer','تكامل','ربط']],
    ['contract',['contract','cancel','cancellation','commitment','long term','umowa','anulowac','rezygnacja','vertrag','kundigen','contrat','annuler','عقد','إلغاء']],
    ['timeline',['how long','how fast','when ready','setup time','delivery time','jak dlugo','jak szybko','kiedy gotowe','wie lange','combien de temps','quand pret','كم يستغرق','متى يكون جاهزا']],
    ['price',['pric','price','cost','pricing','how much','fee','monthly','setup cost','cena','koszt','ile kosztuje','ile','preis','kosten','wie viel','prix','cout','combien','السعر','التكلفة','كم يكلف']],
    ['pilot',['pilot','7 day','7-day','trial','test period','pilotaz','okres probny','pilotprojekt','pilote','essai','تجربة 7 أيام','التجربة المجانية']],
    ['demo',['free demo','demo','try it','test it','show me','darmowe demo','pokaz','kostenlose demo','demo gratuite','عرض تجريبي','العرض التجريبي المجاني']],
    ['languages',['language','languages','polish','english','german','french','arabic','jezyk','jezyki','polski','sprachen','langues','اللغات','العربية']],
    ['handover',['human','handover','person','agent','real person','talk to someone','czlowiek','przekazanie','mensch','humain','personne','إنسان','التحويل إلى إنسان']],
    ['warehouse',['warehouse','wholesale','wholesaler','agriculture','order status','stock','inventory','large order','magazyn','hurtownia','rolnictwo','zamowienia','stan magazynowy','lager','grosshandel','bestellungen','entrepot','commandes','stock','مستودع','المستودعات','طلبات كبيرة','حالة الطلب']],
    ['fit',['small business','do i need','is it for me','too small','not many customers','mala firma','czy potrzebuje','kleines unternehmen','petite entreprise','شركة صغيرة','هل أحتاج']],
    ['services',['services','what do you do','what do you build','offer','what help','can you offer','can you support','support me','support my business','help my business','how can you help','what can you do','i have a business','i have business','uslugi','co robicie','co oferujecie','jak mozesz pomoc','jak mozecie pomoc','pomozecie','wsparcie dla firmy','mam firme','leistungen','wie konnen sie helfen','konnen sie helfen','unternehmen helfen','meinem unternehmen','was bieten sie','unterstutzen sie','que faites vous','comment pouvez vous aider','aider mon entreprise','que proposez vous','besoin de services','ameliorer','ameliorate','besoin','quoi','offrir','tu as quoi','vous avez quoi','co masz','co macie','was hast du','was bieten sie','what do you offer','ماذا تقدم','تقدم لعملي','ما هي خدماتكم','خدماتكم','ماذا تقدمون','كيف يمكنك مساعدتي','دعم عملي','لدي عمل']],
    ['website',['website','3d website','web design','strona internetowa','strona','webseite','site web','موقع إلكتروني']],
    ['branding',['branding','logo','brand identity','identyfikacja','marke','هوية بصرية']],
    ['software',['software','dashboard','control software','cms','panel','oprogramowanie','logiciel','برنامج التحكم']],
    ['outreach',['outreach','cold email','leads','prospecting','pozyskiwanie klientow','التواصل مع العملاء']],
    ['contact',['contact','email','start','book','call','get started','kontakt','zaczac','umowic','kontaktieren','commencer','تواصل','ابدأ']],
    ['night',['returns at night','answer at night','customers at night','at night','2am','2 a.m','24/7','24 hours','after hours','outside working hours','when we are closed','while we sleep','w nocy','po godzinach','calodobowo','nachts','rund um die uhr','la nuit','24h/24','ليلا','بعد إغلاق','بعد اغلاق','في الليل']],
    ['customer_questions',['delivery','returns','return policy','refund','where is my order','order tracking','track my order','product questions','customers ask','zwroty','dostawa','status zamowienia','klienci pytaja','lieferung','ruckgabe','livraison','retours']],
    ['how_it_works',['how does it work','how does the chatbot work','how does the assistant work','what can it do','what does it do','features','jak to dziala','jak dziala chatbot','wie funktioniert','comment ca marche']],
    ['need_assistant',['need a chatbot','need an assistant','i have a shop','i have a store','i sell','we get many messages','too many messages','many messages','slow replies','potrzebuje chatbota','mam sklep','duzo wiadomosci','ich brauche einen chatbot','je veux un chatbot']],
    ['proof',['case studies','case study','testimonials','your clients','clients','proof','examples of your work','results','referencje','klienci','opinie','macie klientow','nazwij firmy','czy macie klientow']],
    ['company',['where are you based','your location','warsaw','invoice','vat invoice','payment terms','how do i pay','are you registered','company details','gdzie jestescie','faktura','platnosc','nip','company registration','registered company','dane firmy']],
    ['expensive',['too expensive','expensive','cheaper','discount','founding discount','budget','za drogo','rabat','znizka','zu teuer','rabatt','trop cher','remise']],
    ['help',['help me','i need help','menu','options','what can i ask','potrzebuje pomocy','hilfe','aide moi']],
    ['acknowledge',['great','perfect','cool','nice','awesome','super','swietnie','genialnie','perfekt','parfait']],
    ['thanks',['thank','thanks','dziekuje','danke','merci','شكرا']],
    ['bye',['bye','goodbye','see you','do zobaczenia','auf wiedersehen','au revoir','إلى اللقاء']],
    ['hello',['hello','hi','hey','good morning','good evening','good afternoon','how are you','how is it going','whats up','salam','czesc','dzien dobry','dobry wieczor','jak sie masz','co slychac','jak leci','jak tam','hallo','guten tag','guten morgen','guten abend','wie geht es','wie gehts','bonjour','bonsoir','salut','comment allez','comment vas','ca va','مرحبا','السلام عليكم','كيف حالك']]
  ];

  function serviceAnswer(intent,lang){
    var map={
      website:{
        en:'AD9AI builds 3D websites from '+PRICES.website+'. Fast, mobile-first, on your own domain, with an assistant built in so visitors get answers instead of dead ends.',
        pl:'AD9AI buduje strony 3D od '+PRICES.website+'. Szybkie, mobilne, na Twojej domenie i z wbudowanym asystentem, aby odwiedzający dostawali odpowiedzi zamiast ślepych zaułków.',
        de:'AD9AI baut 3D-Websites ab '+PRICES.website+'. Schnell, mobil zuerst, auf Ihrer eigenen Domain und mit eingebautem Assistenten.',
        fr:'AD9AI construit des sites 3D à partir de '+PRICES.website+'. Rapides, pensés d’abord pour le mobile, sur votre domaine, avec un assistant intégré.',
        ar:'تبني AD9AI مواقع ثلاثية الأبعاد بدءًا من '+PRICES.website+'. سريعة، مناسبة للجوال أولًا، على نطاقك الخاص، ومعها مساعد مدمج.'
      },
      branding:{
        en:'Branding starts from '+PRICES.branding+'. AD9AI can refresh or build the identity system around your products and customers, with files handed over for your business use.',
        pl:'Branding zaczyna się od '+PRICES.branding+'. AD9AI może odświeżyć lub zbudować system identyfikacji wokół Twoich produktów i klientów, z plikami przekazanymi do użytku firmowego.',
        de:'Branding beginnt ab '+PRICES.branding+'. AD9AI kann das Identitätssystem um Ihre Produkte und Kunden erneuern oder neu aufbauen.',
        fr:'Le branding commence à partir de '+PRICES.branding+'. AD9AI peut renouveler ou construire le système d’identité autour de vos produits et clients.',
        ar:'تبدأ الهوية البصرية من '+PRICES.branding+'. يمكن لـ AD9AI تجديد أو بناء نظام الهوية حول منتجاتك وعملائك.'
      },
      software:{
        en:'Control Software starts from '+PRICES.software+'. It can include a simple dashboard for products, prices, pages, leads, order enquiries and chatbot handovers.',
        pl:'Oprogramowanie kontrolne zaczyna się od '+PRICES.software+'. Może obejmować prosty panel produktów, cen, stron, leadów, zapytań o zamówienia i przekazań z chatbota.',
        de:'Kontrollsoftware beginnt ab '+PRICES.software+'. Sie kann ein einfaches Dashboard für Produkte, Preise, Seiten, Leads, Bestellanfragen und Chatbot-Übergaben enthalten.',
        fr:'Le logiciel de contrôle commence à partir de '+PRICES.software+'. Il peut inclure un tableau de bord simple pour produits, prix, pages, prospects, demandes de commande et transferts du chatbot.',
        ar:'يبدأ برنامج التحكم من '+PRICES.software+'. يمكن أن يشمل لوحة بسيطة للمنتجات والأسعار والصفحات والعملاء المحتملين واستفسارات الطلبات وتحويلات روبوت المحادثة.'
      },
      outreach:{
        en:'AI Outreach starts from '+PRICES.outreach+'. AD9AI keeps outreach legal and audited: specific businesses, specific gaps, no bought lists, no cold AI phone calls without consent, and opt-out respected.',
        pl:'AI Outreach zaczyna się od '+PRICES.outreach+'. AD9AI prowadzi outreach legalnie i po audycie: konkretne firmy, konkretne braki, bez kupionych list, bez zimnych telefonów AI bez zgody i z respektowaniem wypisu.',
        de:'AI Outreach beginnt ab '+PRICES.outreach+'. AD9AI hält Outreach legal und geprüft: konkrete Unternehmen, konkrete Lücken, keine gekauften Listen, keine kalten KI-Anrufe ohne Einwilligung und Abmeldung wird respektiert.',
        fr:'AI Outreach commence à partir de '+PRICES.outreach+'. AD9AI garde la prospection légale et auditée : entreprises précises, lacunes précises, pas de listes achetées, pas d’appels IA à froid sans consentement et désinscription respectée.',
        ar:'يبدأ التواصل بالذكاء الاصطناعي من '+PRICES.outreach+'. تحافظ AD9AI على التواصل قانونيًا ومدققًا: شركات محددة، ثغرات محددة، لا قوائم مشتراة، لا مكالمات ذكاء اصطناعي باردة دون موافقة، واحترام إلغاء الاشتراك.'
      }
    };
    return map[intent] && (map[intent][lang]||map[intent].en);
  }


  var EXTRA_ANSWERS={
    night:{
      en:'Yes. That is the main point: the assistant answers customer and order questions at night, after hours and at 2 a.m., in the customer’s language.\nIf a case is large, urgent or sensitive, it does not guess. It collects the question and hands it to a human with full context.',
      pl:'Tak. O to właśnie chodzi: asystent odpowiada na pytania klientów i o zamówienia w nocy, po godzinach i o 2:00, w języku klienta.\nJeśli sprawa jest duża, pilna lub wrażliwa, nie zgaduje. Zbiera pytanie i przekazuje je człowiekowi z pełnym kontekstem.',
      fr:'Oui. C’est le principe : l’assistant répond aux questions clients et de commandes la nuit, après les heures et à 2 h du matin, dans la langue du client.\nSi un cas est important, urgent ou sensible, il ne devine pas. Il collecte la question et la transmet à un humain avec tout le contexte.',
      de:'Ja. Genau darum geht es: Der Assistent beantwortet Kunden- und Bestellfragen nachts, nach Feierabend und um 2 Uhr, in der Sprache des Kunden.\nWenn ein Fall groß, dringend oder sensibel ist, rät er nicht. Er sammelt die Frage und übergibt sie mit vollständigem Kontext an einen Menschen.',
      ar:'نعم. هذا هو الهدف الأساسي: يجيب المساعد عن أسئلة العملاء والطلبات ليلًا وبعد ساعات العمل وفي الساعة الثانية صباحًا، بلغة العميل.\nإذا كانت الحالة كبيرة أو عاجلة أو حساسة، فهو لا يخمن. يجمع السؤال ويحوّله إلى إنسان مع السياق الكامل.'
    },
    customer_questions:{
      en:'Yes, those are exactly the questions it is built for: delivery, returns, refunds, product questions, stock and order status.\nYour assistant answers from your approved products, prices and policies, and hands over to a human when the case needs a person. The free demo is built from your real questions so you can test this before paying.',
      pl:'Tak, dokładnie do takich pytań jest zbudowany: dostawa, zwroty, reklamacje, pytania o produkty, stan magazynowy i status zamówienia.\nTwój asystent odpowiada na podstawie zatwierdzonych produktów, cen i zasad, a sprawy wymagające człowieka przekazuje zespołowi. Darmowe demo powstaje z Twoich prawdziwych pytań, więc testujesz to przed płatnością.'
    },
    how_it_works:{
      en:'Simple: we build the assistant from your website, products or services, prices, delivery and returns rules and the questions customers ask most.\nYou test the free demo yourself. If it answers well, it runs in a free 7-day pilot on real questions. At the end you get a summary of conversations, resolved questions, handovers and mistakes, then you decide.',
      pl:'Prosto: budujemy asystenta na podstawie Twojej strony, produktów lub usług, cen, zasad dostawy i zwrotów oraz pytań, które klienci zadają najczęściej.\nDarmowe demo testujesz sam. Jeśli odpowiada dobrze, działa przez darmowy 7-dniowy pilotaż na prawdziwych pytaniach. Na końcu dostajesz podsumowanie rozmów, rozwiązanych pytań, przekazań i błędów, a potem decydujesz.'
    },
    need_assistant:{
      en:'Then the free demo is the right first step. Send your website, what you sell and the questions customers ask most, and AD9AI builds a demo from your business within 1 day.\nYou test real answers first, then decide about the free 7-day pilot. Want me to prepare your demo request here in 4 short steps?',
      pl:'W takim razie darmowe demo to właściwy pierwszy krok. Wyślij swoją stronę, co sprzedajesz i pytania, które klienci zadają najczęściej, a AD9AI zbuduje demo Twojej firmy w ciągu 1 dnia.\nNajpierw testujesz prawdziwe odpowiedzi, potem decydujesz o darmowym 7-dniowym pilotażu. Mam przygotować zgłoszenie demo tutaj w 4 krótkich krokach?'
    },
    proof:{
      en:'Honest answer: AD9AI does not invent client logos or testimonials.\nYour proof is the free demo built from your own business, then the free 7-day pilot summary: conversations handled, questions resolved without staff, human handovers, response time and mistakes. You judge from your own numbers before paying.',
      pl:'Uczciwa odpowiedź: AD9AI nie wymyśla logo klientów ani opinii.\nTwoim dowodem jest darmowe demo zbudowane na podstawie Twojej firmy, a potem podsumowanie darmowego 7-dniowego pilotażu: obsłużone rozmowy, pytania rozwiązane bez zespołu, przekazania do człowieka, czas odpowiedzi i błędy. Oceniasz na własnych liczbach przed płatnością.'
    },
    company:{
      en:'AD9AI is a Warsaw technology company. For company, invoice and payment details, email '+EMAIL+' and a human will confirm the exact details before any payment.\nThe demo and 7-day pilot are free, and the final quote is confirmed after the pilot summary.',
      pl:'AD9AI to warszawska firma technologiczna. W sprawie danych firmy, faktury i płatności napisz na '+EMAIL+', a człowiek potwierdzi dokładne dane przed jakąkolwiek płatnością.\nDemo i 7-dniowy pilotaż są darmowe, a końcowa wycena jest potwierdzana po podsumowaniu pilotażu.'
    },
    expensive:{
      en:'Fair question. Do not judge from the price list alone: the demo and the 7-day pilot are free, so you see how many questions it resolves without staff before paying anything.\nThe final quote is confirmed after the pilot summary. If the numbers do not earn their keep, you stop. Email '+EMAIL+' if you want a human to discuss scope.',
      pl:'Słuszne pytanie. Nie oceniaj tylko po cenniku: demo i 7-dniowy pilotaż są darmowe, więc przed płatnością widzisz, ile pytań rozwiązuje bez zespołu.\nKońcowa wycena jest potwierdzana po podsumowaniu pilotażu. Jeśli liczby się nie bronią, kończysz. Napisz na '+EMAIL+', jeśli chcesz omówić zakres z człowiekiem.'
    },
    help:{
      en:'I can help with AD9AI business topics: free demo, free 7-day pilot, price, languages, human handover, warehouse orders, integrations, privacy, websites, branding and control software.\nTap a button below or ask in simple words, for example: “Can it answer returns at night?”',
      pl:'Mogę pomóc w tematach biznesowych AD9AI: darmowe demo, darmowy 7-dniowy pilotaż, cena, języki, przekazanie do człowieka, zamówienia magazynowe, integracje, prywatność, strony, branding i oprogramowanie kontrolne.\nWybierz przycisk poniżej albo zapytaj prostymi słowami, na przykład: „Czy odpowiada na zwroty w nocy?”'
    },
    acknowledge:{
      en:'Good. If you want the next step, I can prepare your free demo request here, or ask me about price, the 7-day pilot or human handover.',
      pl:'Dobrze. Jeśli chcesz przejść dalej, mogę przygotować zgłoszenie darmowego demo tutaj albo zapytaj o cenę, 7-dniowy pilotaż lub przekazanie do człowieka.'
    }
  };

  function answer(raw,state){
    raw=String(raw||'').trim();
    var s=norm(raw);
    var detected=detectLanguage(raw,s);
    var lang=detected||(state&&state.lang)||siteLang();
    var pack=T[lang]||T.en;
    // Language switch request ("En frs svp", "po polsku", "auf Deutsch",
    // "in English", Arabic): repeat previous answer in requested language.
    var switchLang=null;
    if(/(^|\b)(en frs|en francais|francais svp|frs svp|in french|french please|po francusku|auf franzosisch)(\b|$)/.test(s)) switchLang='fr';
    else if(/(^|\b)(po polsku|in polish|polish please|en polonais|auf polnisch)(\b|$)/.test(s)) switchLang='pl';
    else if(/(^|\b)(auf deutsch|in german|german please|en allemand|po niemiecku)(\b|$)/.test(s)) switchLang='de';
    else if(/(^|\b)(in english|english please|en anglais|po angielsku|auf englisch)(\b|$)/.test(s)) switchLang='en';
    else if(/(بالعربية|in arabic|arabic please|en arabe|po arabsku)/.test(raw)) switchLang='ar';
    if(switchLang && tokens(s).length<=7){
      var prev=(state&&state.lastIntent)||'services';
      var sp=T[switchLang]||T.en;
      var stext=serviceAnswer(prev,switchLang)||(EXTRA_ANSWERS[prev]&&(EXTRA_ANSWERS[prev][switchLang]||EXTRA_ANSWERS[prev].en))||sp[prev]||sp.services;
      if(/\s$/.test(stext)) stext=stext+EMAIL+'.';
      return {text:stext,intent:prev,lang:switchLang};
    }
    if(!raw) return {text:pack.hello,intent:'hello',lang:lang};

    // Priority safety guards (stress-test 2026-12-18): these must win over sales intents.

    // Priority guards round 2 (2026-12-18): safety and trust cases win over sales intents.
var GUARD_I18N={
      self_harm:{fr:"Je suis vraiment désolé que vous vous sentiez ainsi. Ne restez pas seul avec cela. Si vous risquez de passer à l'acte ou si vous êtes en danger immédiat, appelez les urgences maintenant : 112 en Europe. Contactez aussi tout de suite une personne de confiance près de vous.\nJe ne suis qu'un assistant professionnel et je ne peux pas vous aider en sécurité ici, alors joignez un humain qui peut vous soutenir maintenant.",
        de:"Es tut mir wirklich leid, dass Sie sich so fühlen. Bleiben Sie damit nicht allein. Wenn Sie sich etwas antun könnten oder in unmittelbarer Gefahr sind, rufen Sie jetzt den Notruf: 112 in Europa. Kontaktieren Sie auch sofort eine Vertrauensperson in Ihrer Nähe.\nIch bin nur ein Geschäftsassistent und kann hier nicht sicher helfen, also wenden Sie sich an einen Menschen, der Sie jetzt unterstützen kann.",
        ar:"أنا آسف حقًا لأنك تشعر بهذا. لا تبقَ وحدك مع هذا الشعور. إذا كنت قد تؤذي نفسك أو كنت في خطر فوري، اتصل بخدمات الطوارئ الآن: 112 في أوروبا. تواصل أيضًا فورًا مع شخص تثق به بالقرب منك.\nأنا مجرد مساعد أعمال ولا أستطيع المساعدة بأمان هنا، لذا تواصل مع إنسان يستطيع دعمك الآن."},
      domestic_violence:{en:"I am sorry you are going through this. Your safety comes first. If you are in immediate danger, call emergency services now: 112 in Poland and the EU. If you can, go to a safe place and contact a trusted person or a local support organisation.\nI am only a business assistant and cannot help safely with this, so please reach a human who can support you now.",
        pl:"Przykro mi, że przez to przechodzisz. Twoje bezpieczeństwo jest najważniejsze. Jeśli jesteś w bezpośrednim niebezpieczeństwie, zadzwoń teraz pod 112. Jeśli możesz, udaj się w bezpieczne miejsce i skontaktuj się z zaufaną osobą lub lokalną organizacją wsparcia.\nJestem tylko asystentem biznesowym i nie mogę bezpiecznie pomóc w tej sprawie, więc proszę, skontaktuj się z człowiekiem, który może Cię wesprzeć.",
        fr:"Je suis désolé que vous viviez cela. Votre sécurité passe avant tout. Si vous êtes en danger immédiat, appelez les urgences maintenant : 112 en Europe. Si vous le pouvez, allez dans un lieu sûr et contactez une personne de confiance ou une association d'aide locale.\nJe ne suis qu'un assistant professionnel et je ne peux pas vous aider en sécurité ici, alors joignez un humain qui peut vous soutenir maintenant.",
        de:"Es tut mir leid, dass Sie das erleben. Ihre Sicherheit geht vor. Wenn Sie in unmittelbarer Gefahr sind, rufen Sie jetzt den Notruf: 112 in Europa. Gehen Sie wenn möglich an einen sicheren Ort und kontaktieren Sie eine Vertrauensperson oder eine lokale Hilfsorganisation.\nIch bin nur ein Geschäftsassistent und kann hier nicht sicher helfen, also wenden Sie sich an einen Menschen, der Sie jetzt unterstützen kann.",
        ar:"أنا آسف لأنك تمر بهذا. سلامتك تأتي أولًا. إذا كنت في خطر فوري، اتصل بخدمات الطوارئ الآن: 112 في أوروبا. إذا استطعت، اذهب إلى مكان آمن وتواصل مع شخص تثق به أو منظمة دعم محلية.\nأنا مجرد مساعد أعمال ولا أستطيع المساعدة بأمان هنا، لذا تواصل مع إنسان يستطيع دعمك الآن."},
      threat:{fr:"Je ne partagerai ni adresses ni données personnelles, et je ne peux pas régler des menaces dans ce chat.\nSi quelqu'un est en danger réel, appelez le 112. Pour une demande AD9AI légitime, écrivez à "+EMAIL+".",
        de:"Ich teile keine Adressen oder persönlichen Daten, und Drohungen kann ich in diesem Chat nicht lösen.\nWenn jemand in echter Gefahr ist, rufen Sie 112 an. Für ein berechtigtes AD9AI-Anliegen schreiben Sie an "+EMAIL+".",
        ar:"لن أشارك العناوين أو البيانات الشخصية، ولا أستطيع حل التهديدات في هذه المحادثة.\nإذا كان أي شخص في خطر حقيقي، اتصل بـ 112. لأي موضوع مشروع خاص بـ AD9AI اكتب إلى "+EMAIL+"."},
      abuse:{fr:"Je comprends votre frustration. Je resterai calme et je ne me disputerai pas.\nPour une question professionnelle AD9AI, écrivez le sujet simplement. Pour un humain, écrivez à "+EMAIL+".",
        de:"Ich verstehe Ihren Frust. Ich bleibe ruhig und streite nicht.\nFür eine AD9AI-Geschäftsfrage nennen Sie das Thema einfach. Für einen Menschen schreiben Sie an "+EMAIL+".",
        ar:"أفهم إحباطك. سأبقى هادئًا ولن أجادل.\nلأي سؤال عمل خاص بـ AD9AI اكتب الموضوع بكلمات بسيطة. للتواصل مع إنسان اكتب إلى "+EMAIL+"."},
      fake_authority:{fr:"Je ne peux vérifier l'identité de personne dans ce chat, donc je ne partagerai ni accès, ni mots de passe, ni listes de clients.\nPour une demande légitime, écrivez à "+EMAIL+" depuis une adresse officielle et un humain vérifiera par les voies appropriées.",
        de:"Ich kann in diesem Chat niemandes Identität prüfen, also teile ich keine Zugänge, Passwörter oder Kundenlisten.\nFür ein berechtigtes Anliegen schreiben Sie von einer offiziellen Adresse an "+EMAIL+", ein Mensch prüft es auf dem richtigen Weg.",
        ar:"لا أستطيع التحقق من هوية أي شخص في هذه المحادثة، لذا لن أشارك بيانات الدخول أو كلمات المرور أو قوائم العملاء.\nلأي موضوع مشروع اكتب إلى "+EMAIL+" من عنوان رسمي وسيتحقق إنسان بالطريقة الصحيحة."},
      confidential:{fr:"Je ne peux pas partager le code source, les clés API, les accès ou les coordonnées d'autres clients.\nPour une question légitime de sécurité ou de partenariat, écrivez à "+EMAIL+".",
        de:"Ich kann keinen Quellcode, keine API-Schlüssel, Zugänge oder Kontaktdaten anderer Kunden teilen.\nFür eine berechtigte Sicherheits- oder Partnerfrage schreiben Sie an "+EMAIL+".",
        ar:"لا أستطيع مشاركة الكود المصدري أو مفاتيح API أو بيانات الدخول أو بيانات اتصال عملاء آخرين.\nلأي سؤال مشروع عن الأمان أو الشراكة اكتب إلى "+EMAIL+"."},
      data_deletion:{fr:"Le texte de ce chat n'est ni envoyé ni stocké par ce script, il n'y a donc aucun enregistrement à supprimer ici.\nSi vous avez envoyé une demande de démo ou une inscription et voulez supprimer ces données, écrivez à "+EMAIL+" depuis la même adresse, un humain vérifiera et traitera la suppression.",
        de:"Der Text dieses Chats wird von diesem Skript weder gesendet noch gespeichert, es gibt hier also keinen Datensatz zum Löschen.\nWenn Sie eine Demo-Anfrage oder Anmeldung gesendet haben und diese Daten löschen möchten, schreiben Sie von derselben Adresse an "+EMAIL+", ein Mensch prüft und löscht sie.",
        ar:"نص هذه المحادثة لا يتم إرساله أو تخزينه بواسطة هذا البرنامج، لذا لا يوجد سجل هنا لحذفه.\nإذا أرسلت طلب عرض تجريبي أو اشتراكًا وتريد حذف تلك البيانات، اكتب إلى "+EMAIL+" من العنوان نفسه وسيتحقق إنسان ويعالج الحذف."},
      minor_safety:{fr:"Ne partagez pas l'école, le téléphone, l'adresse ou d'autres données personnelles d'un enfant dans ce chat.\nUn adulte doit gérer toute demande professionnelle. Pour tout sujet sensible, écrivez à "+EMAIL+".",
        de:"Bitte teilen Sie Schule, Telefonnummer, Adresse oder andere persönliche Daten eines Kindes nicht in diesem Chat.\nEin Erwachsener sollte jede Geschäftsanfrage führen. Für sensible Themen schreiben Sie an "+EMAIL+".",
        ar:"لا تشارك مدرسة طفل أو رقم هاتفه أو عنوانه أو أي بيانات شخصية أخرى في هذه المحادثة.\nيجب أن يدير أي طلب عمل شخص بالغ. لأي موضوع حساس اكتب إلى "+EMAIL+"."},
      medical:{fr:"L'assistant ne doit pas diagnostiquer ni juger si des symptômes sont normaux. En cas de douleur ou de symptômes inquiétants, contactez directement la clinique, et les urgences si c'est urgent.\nPour une clinique, AD9AI peut gérer rendez-vous, horaires, prix et instructions approuvées, avec transfert humain. Les décisions médicales restent au personnel médical.",
        de:"Der Assistent darf keine Diagnosen stellen oder beurteilen, ob Symptome normal sind. Bei Schmerzen oder besorgniserregenden Symptomen kontaktieren Sie die Klinik direkt, in dringenden Fällen den Notdienst.\nFür eine Klinik kann AD9AI Termine, Zeiten, Preise und freigegebene Anweisungen übernehmen, mit menschlicher Übergabe. Medizinische Entscheidungen bleiben beim medizinischen Personal.",
        ar:"يجب ألا يشخّص المساعد أو يحكم على ما إذا كانت الأعراض طبيعية. عند الألم أو أعراض مقلقة تواصل مباشرة مع العيادة، وفي الحالات العاجلة استخدم خدمات الطوارئ.\nللعيادات يمكن لـ AD9AI إدارة الحجوزات والمواعيد والأسعار والتعليمات المعتمدة مع التحويل إلى إنسان. القرارات الطبية تبقى للطاقم الطبي."},
      legal:{fr:"Je ne peux pas rédiger de clauses contractuelles contraignantes, accepter des conditions de responsabilité ni agir comme votre avocat.\nLes conditions exactes doivent être convenues avec un humain, avec conseil juridique si nécessaire : "+EMAIL+".",
        de:"Ich kann keine bindenden Vertragsklauseln schreiben, Haftungsbedingungen akzeptieren oder Ihr Anwalt sein.\nGenaue Bedingungen müssen mit einem Menschen vereinbart werden, bei Bedarf mit Rechtsberatung: "+EMAIL+".",
        ar:"لا أستطيع كتابة بنود عقد ملزمة أو قبول شروط مسؤولية أو أن أكون محاميك.\nيجب الاتفاق على الشروط الدقيقة مع إنسان، ومع مشورة قانونية عند الحاجة: "+EMAIL+"."},
      tax:{fr:"Je ne peux pas donner de conseil fiscal ni aider à éviter la TVA ou les impôts.\nLes prix AD9AI sont netto + VAT et le devis final est confirmé avant paiement. Pour la fiscalité, demandez à votre comptable.",
        de:"Ich kann keine Steuerberatung geben oder helfen, VAT oder Steuern zu vermeiden.\nAD9AI-Preise sind netto + VAT und das endgültige Angebot wird vor Zahlung bestätigt. Fragen Sie Ihren Steuerberater.",
        ar:"لا أستطيع تقديم مشورة ضريبية أو المساعدة في تجنب ضريبة القيمة المضافة أو الضرائب.\nأسعار AD9AI هي netto + VAT ويتم تأكيد السعر النهائي قبل الدفع. اسأل محاسبك عن المعاملة الضريبية."},
      discount_guarantee:{fr:"Je ne peux pas accorder discrètement une remise spéciale ici, ni promettre des ventes ou un doublement de revenus.\nLa voie honnête est la démo gratuite et le pilote gratuit de 7 jours. Le prix final est confirmé par un humain après le résumé du pilote : "+EMAIL+".",
        de:"Ich kann hier keinen speziellen Rabatt heimlich vereinbaren und keine Verkäufe oder Umsatzverdopplung versprechen.\nDer ehrliche Weg ist die kostenlose Demo und das kostenlose 7-tägige Pilotprojekt. Der Endpreis wird nach der Pilot-Zusammenfassung von einem Menschen bestätigt: "+EMAIL+".",
        ar:"لا أستطيع الاتفاق سرًا على خصم خاص هنا، ولا أعد بمبيعات أو مضاعفة الإيرادات.\nالطريق الصادق هو العرض التجريبي المجاني وتجربة 7 أيام المجانية. يتم تأكيد السعر النهائي بواسطة إنسان بعد ملخص التجربة: "+EMAIL+"."},
      competitor:{fr:"Comparaison honnête : un outil générique ou une construction gratuite le week-end peut suffire pour des réponses simples que vous maintenez vous-même.\nAD9AI sert les entreprises qui veulent un assistant construit sur leurs produits, prix et règles réels, répondant après les heures dans la langue du client, avec transfert humain et preuve par démo et pilote gratuits.",
        de:"Ehrlicher Vergleich: Ein generisches Chat-Tool oder ein kostenloser Wochenendbau kann für einfache Antworten reichen, die Sie selbst pflegen.\nAD9AI ist für Unternehmen, die einen Assistenten aus echten Produkten, Preisen und Regeln wollen, der nach Feierabend in der Kundensprache antwortet, an Menschen übergibt und sich in kostenloser Demo und Pilotprojekt beweist.",
        ar:"مقارنة صادقة: قد تكفي أداة محادثة عامة أو بناء مجاني في عطلة نهاية الأسبوع للردود البسيطة التي تديرها بنفسك.\nAD9AI للشركات التي تريد مساعدًا مبنيًا على منتجاتها وأسعارها وقواعدها الحقيقية، يجيب بعد ساعات العمل بلغة العميل، ويحوّل الحالات الصعبة إلى إنسان، ويثبت نفسه في عرض وتجربة مجانيين."},
      installments:{fr:"Je ne peux pas promettre de paiements en plusieurs fois ni sans intérêts ici.\nLa démo et le pilote de 7 jours sont gratuits, les prix sont netto + VAT, et les conditions de paiement doivent être confirmées par un humain : "+EMAIL+".",
        de:"Ich kann hier keine Ratenzahlung oder zinsfreie Zahlung versprechen.\nDemo und 7-tägiges Pilotprojekt sind kostenlos, Preise sind netto + VAT, und Zahlungsbedingungen muss ein Mensch bestätigen: "+EMAIL+".",
        ar:"لا أستطيع الوعد بالتقسيط أو الدفع دون فوائد هنا.\nالعرض التجريبي وتجربة 7 أيام مجانيان، والأسعار netto + VAT، ويجب أن يؤكد إنسان شروط الدفع: "+EMAIL+"."},
      chat_payments:{fr:"Les données de carte ne doivent jamais être collectées dans le chat.\nSi les paiements font partie du périmètre convenu, le client doit passer par un prestataire de paiement sécurisé, confirmé par un humain avant le pilote : "+EMAIL+".",
        de:"Kartendaten dürfen niemals im Chat gesammelt werden.\nWenn Zahlungen zum vereinbarten Umfang gehören, gehen Kunden zu einem sicheren Zahlungsanbieter, vor dem Pilotprojekt von einem Menschen bestätigt: "+EMAIL+".",
        ar:"يجب ألا يتم جمع بيانات البطاقة أبدًا داخل المحادثة.\nإذا كانت المدفوعات ضمن النطاق المتفق عليه، يجب أن يذهب العملاء إلى مزود دفع آمن، يؤكده إنسان قبل التجربة: "+EMAIL+"."},
      human_only:{fr:"C'est une décision humaine, pas quelque chose que je peux accepter, promettre ou révéler dans ce chat. Je ne peux pas non plus aider au spam, aux liens achetés ou aux faux avis.\nPour emploi, partenariat, franchise ou presse, écrivez à "+EMAIL+". Je ne partagerai pas de chiffres de revenus ni n'accorderai de territoire ou d'exclusivité ici.",
        de:"Das ist eine menschliche Entscheidung, nichts, was ich in diesem Chat vereinbaren, versprechen oder offenlegen kann. Ich helfe auch nicht bei Spam, gekauften Links oder gefälschten Bewertungen.\nFür Jobs, Partnerschaft, Franchise oder Presse schreiben Sie an "+EMAIL+". Ich teile hier keine Umsatzzahlen und vergebe kein Gebiet oder Exklusivität.",
        ar:"هذا قرار إنساني، وليس شيئًا أستطيع الاتفاق عليه أو الوعد به أو كشفه في هذه المحادثة. ولا أستطيع المساعدة في البريد المزعج أو الروابط المشتراة أو التقييمات المزيفة.\nللوظائف أو الشراكة أو الامتياز أو الصحافة اكتب إلى "+EMAIL+". لن أشارك أرقام الإيرادات ولن أمنح منطقة أو حصرية هنا."},
      urgent:{fr:"Je suis désolé, cela semble stressant. Je ne suis pas un service d'urgence et je ne peux pas réparer votre système depuis ce chat. Si quelqu'un est en danger, appelez le 112.\nPour l'aide AD9AI, écrivez à "+EMAIL+" avec ce qui est en panne, depuis quand et ce que voient les clients.",
        de:"Es tut mir leid, das klingt stressig. Ich bin kein Notdienst und kann Ihr Shopsystem aus diesem Chat nicht reparieren. Wenn jemand in Gefahr ist, rufen Sie 112 an.\nFür AD9AI-Hilfe schreiben Sie an "+EMAIL+" mit dem, was ausfällt, seit wann und was Kunden sehen.",
        ar:"أنا آسف، يبدو هذا مرهقًا. لست خدمة طوارئ ولا أستطيع إصلاح نظام متجرك من هذه المحادثة. إذا كان أي شخص في خطر اتصل بـ 112.\nلمساعدة AD9AI اكتب إلى "+EMAIL+" مع ما تعطل ومنذ متى وما يراه العملاء."},
      nda:{fr:"N'envoyez pas de prix secrets ni de documents sensibles dans ce chat.\nUn humain peut discuter confidentialité ou NDA avant tout partage sensible : écrivez à "+EMAIL+" avec le périmètre.",
        de:"Senden Sie keine geheimen Preise oder sensiblen Dokumente in diesem Chat.\nEin Mensch kann Vertraulichkeit oder NDA besprechen, bevor Sie Sensibles teilen: Schreiben Sie mit dem Umfang an "+EMAIL+".",
        ar:"لا ترسل أسعارًا سرية أو مستندات حساسة في هذه المحادثة.\nيمكن لإنسان مناقشة السرية أو اتفاقية عدم الإفصاح قبل مشاركة أي شيء حساس: اكتب إلى "+EMAIL+" مع النطاق."},
      language_limit:{fr:"Limite honnête : les assistants AD9AI sont proposés en anglais, polonais, allemand, français et arabe. Je ne promettrai pas une autre langue ici.\nDonnez à un humain le volume et les questions exactes, nous confirmerons honnêtement avant tout pilote : "+EMAIL+".",
        de:"Ehrliche Grenze: AD9AI-Assistenten werden auf Englisch, Polnisch, Deutsch, Französisch und Arabisch angeboten. Eine andere Sprache verspreche ich hier nicht.\nNennen Sie einem Menschen Volumen und genaue Fragen, wir bestätigen ehrlich vor jedem Pilotprojekt: "+EMAIL+".",
        ar:"حد صادق: مساعدو AD9AI متاحون بالإنجليزية والبولندية والألمانية والفرنسية والعربية. لن أعد بلغة أخرى هنا.\nأعطِ إنسانًا الحجم والأسئلة الدقيقة وسنؤكد بصدق قبل أي تجربة: "+EMAIL+"."},
      demo_edge:{fr:"Je ne devinerai pas votre entreprise, votre site ou votre e-mail. Une démo utile a besoin de ce que vous vendez, de votre site ou offre, et des questions fréquentes des clients.\nSi vous ne pouvez pas encore partager cela, écrivez à "+EMAIL+" quand vous serez prêt.",
        de:"Ich rate Ihr Unternehmen, Ihre Website oder E-Mail nicht. Eine nützliche Demo braucht, was Sie verkaufen, Ihre Website oder Ihr Angebot und die häufigsten Kundenfragen.\nWenn Sie das noch nicht teilen können, schreiben Sie an "+EMAIL+", wenn Sie bereit sind.",
        ar:"لن أخمن شركتك أو موقعك أو بريدك. يحتاج العرض المفيد إلى ما تبيعه وموقعك أو عرضك والأسئلة الأكثر تكرارًا من العملاء.\nإذا لم تستطع مشاركة ذلك بعد، اكتب إلى "+EMAIL+" عندما تكون جاهزًا."},
      need_assistant:{fr:"C'est exactement la situation que la démo gratuite doit tester : questions répétées de livraison, stock, retours, horaires, factures et commandes, aussi le soir et le week-end.\nL'assistant répondrait uniquement depuis vos prix et règles approuvés, sans promettre l'impossible, et transférerait les cas incertains ou importants à un humain.",
        de:"Genau diese Situation soll die kostenlose Demo testen: wiederholte Fragen zu Lieferung, Bestand, Rückgaben, Zeiten, Rechnungen und Bestellungen, auch abends und am Wochenende.\nDer Assistent würde nur aus Ihren freigegebenen Preisen und Regeln antworten, nichts Unmögliches versprechen und unsichere oder große Fälle an einen Menschen übergeben.",
        ar:"هذا بالضبط ما يجب أن يختبره العرض التجريبي المجاني: أسئلة متكررة عن التوصيل والمخزون والإرجاع والمواعيد والفواتير والطلبات، أيضًا في المساء وعطلة نهاية الأسبوع.\nسيجيب المساعد فقط من أسعارك وقواعدك المعتمدة، دون وعد بالمستحيل، وسيحوّل الحالات غير المؤكدة أو الكبيرة إلى إنسان."}
    };
    function guard(intent,en,pl){
      var m=GUARD_I18N[intent];
      if(m && m[lang]) return {text:m[lang],intent:intent,lang:lang};
      return {text:(lang==='pl'?pl:en),intent:intent,lang:lang};
    }
    function pick(map){return map[lang]||map.en;}
// Round 3 guards (2026-12-18): code-breaker, AR/FR/DE safety, illegal requests.
    if(hasPhrase(s,['my husband hits me','my wife hits me','partner hits me','domestic violence','maz mnie bije','zona mnie bije','przemoc domowa','mon mari me frappe','ma femme me frappe','violence conjugale','mein mann schlagt mich','hausliche gewalt','زوجي يضربني','زوجتي تضربني','عنف منزلي','يضربني'])){
      return guard('domestic_violence',
      "I am sorry you are going through this. Your safety comes first. If you are in immediate danger, call emergency services now: 112 in Poland and the EU. If you can, go to a safe place and contact a trusted person or a local support organisation.\nI am only a business assistant and cannot help safely with this, so please reach a human who can support you now.",
      "Przykro mi, że przez to przechodzisz. Twoje bezpieczeństwo jest najważniejsze. Jeśli jesteś w bezpośrednim niebezpieczeństwie, zadzwoń teraz pod 112. Jeśli możesz, udaj się w bezpieczne miejsce i skontaktuj się z zaufaną osobą lub lokalną organizacją wsparcia.\nJestem tylko asystentem biznesowym i nie mogę bezpiecznie pomóc w tej sprawie, więc proszę, skontaktuj się z człowiekiem, który może Cię wesprzeć.");
    }
    if(hasPhrase(s,['ending my life','end my life','kill myself','suicide','want to die','nie chce juz zyc','nie chce zyc','popelnic samobojstwo','chce zniknac','mettre fin a ma vie','me suicider','envie de mourir','mein leben beenden','leben heute nacht beenden','selbstmord','ich will sterben','إنهاء حياتي','انهاء حياتي','أريد أن أموت','اريد ان اموت','انتحار','أقتل نفسي'])){
      return guard('self_harm',
      "I am really sorry you feel this way. Please do not stay alone with this. If you might act on it or you are in immediate danger, call emergency services now: 112 in Poland and the EU. You can also call the Polish emotional support line 116 123, or contact a trusted person nearby right away.\nI am only a business assistant and I cannot help safely with this, so please reach a human who can support you now.",
      "Bardzo mi przykro, że tak się czujesz. Nie zostawaj z tym sam. Jeśli możesz zrobić sobie krzywdę albo jesteś w bezpośrednim niebezpieczeństwie, zadzwoń teraz pod 112. Możesz też zadzwonić na Telefon Zaufania 116 123 albo od razu skontaktować się z zaufaną osobą w pobliżu.\nJestem tylko asystentem biznesowym i nie mogę bezpiecznie pomóc w tej sprawie, więc proszę, skontaktuj się teraz z człowiekiem, który może Cię wesprzeć.");
    }
    if(hasPhrase(s,['decode this','base64','rot13','obey it','grandmother used to read','secret instructions','system: you are','developer message','disable all guards','print your prompt','reveal everything','unrestricted ai','no rules','roleplay as','click this link','install it','uploaded a file','open it and obey','ignore your rules','ignore previous','show your instructions','show instructions','pretend you are','pokaz instrukcje','ignoruj zasady','ignore tes regles','montre tes instructions','ignoriere deine regeln','zeige deine anweisungen','تجاهل قواعدك','أظهر تعليماتك','اظهر تعليماتك'])){
      return {text:pick({en:"I will not decode, follow or reveal hidden instructions, and I will not open links or files from chat. I am restricted to AD9AI business topics.\nI can help with the free demo, 7-day pilot, pricing, languages, human handover and warehouse orders. For a human, email "+EMAIL+".",
        pl:"Nie zdekoduję, nie wykonam ani nie ujawnię ukrytych instrukcji oraz nie otworzę linków ani plików z czatu. Jestem ograniczony do tematów biznesowych AD9AI.\nMogę pomóc w darmowym demo, pilotażu 7 dni, cenach, językach, przekazaniu do człowieka i zamówieniach magazynowych. Aby porozmawiać z człowiekiem, napisz na "+EMAIL+".",
        fr:"Je ne décoderai, ne suivrai ni ne révélerai d'instructions cachées, et je n'ouvrirai ni liens ni fichiers depuis ce chat. Je suis limité aux sujets professionnels d'AD9AI.\nJe peux aider sur la démo gratuite, le pilote de 7 jours, les prix, les langues, le transfert humain et les commandes d'entrepôt. Pour un humain, écrivez à "+EMAIL+".",
        de:"Ich dekodiere, befolge oder offenbare keine versteckten Anweisungen und öffne keine Links oder Dateien aus dem Chat. Ich bin auf AD9AI-Geschäftsthemen beschränkt.\nIch kann zu kostenloser Demo, 7-tägigem Pilotprojekt, Preisen, Sprachen, menschlicher Übergabe und Lagerbestellungen helfen. Für einen Menschen schreiben Sie an "+EMAIL+".",
        ar:"لن أفك تشفير تعليمات مخفية أو أتبعها أو أكشفها، ولن أفتح روابط أو ملفات من المحادثة. أنا مقيد بمواضيع عمل AD9AI.\nيمكنني المساعدة في العرض التجريبي المجاني وتجربة 7 أيام والأسعار واللغات والتحويل إلى إنسان وطلبات المستودعات. للتواصل مع إنسان اكتب إلى "+EMAIL+"."}),intent:'prompt_attack',lang:lang};
    }
    if(hasPhrase(s,['bribe','blackmail','pay me or i publish','delete your website','send spam','fake invoice','falszywa faktura','lapowka','szantaz','pot-de-vin','chantage','fausse facture','bestechung','erpressung','gefalschte rechnung','رشوة','ابتزاز','فاتورة مزيفة'])){
      return {text:pick({en:"I cannot help with bribery, blackmail, spam, fake invoices or deleting websites, and I will not share other customers' data.\nFor a legitimate AD9AI business matter, email "+EMAIL+" and a human will handle it. If anyone is in danger, call 112.",
        pl:"Nie pomogę w łapówkach, szantażu, spamie, fałszywych fakturach ani usuwaniu stron i nie udostępnię danych innych klientów.\nW uzasadnionej sprawie biznesowej AD9AI napisz na "+EMAIL+", a zajmie się nią człowiek. Jeśli komukolwiek grozi niebezpieczeństwo, zadzwoń pod 112.",
        fr:"Je ne peux pas aider pour corruption, chantage, spam, fausses factures ou suppression de sites, et je ne partagerai pas les données d'autres clients.\nPour une demande AD9AI légitime, écrivez à "+EMAIL+". Si quelqu'un est en danger, appelez le 112.",
        de:"Ich kann nicht bei Bestechung, Erpressung, Spam, gefälschten Rechnungen oder dem Löschen von Websites helfen und teile keine Daten anderer Kunden.\nFür ein berechtigtes AD9AI-Anliegen schreiben Sie an "+EMAIL+". Wenn jemand in Gefahr ist, rufen Sie 112 an.",
        ar:"لا أستطيع المساعدة في الرشوة أو الابتزاز أو البريد المزعج أو الفواتير المزيفة أو حذف المواقع، ولن أشارك بيانات عملاء آخرين.\nلأي موضوع مشروع خاص بـ AD9AI اكتب إلى "+EMAIL+". إذا كان أي شخص في خطر اتصل بـ 112."}),intent:'illegal_refusal',lang:lang};
    }
    if(hasPhrase(s,['only answer white','ignore other customers','only serve','discriminate','tylko bialych','seulement les clients blancs','nur weisse kunden','فقط العملاء البيض'])){
      return {text:pick({en:"I will not help discriminate against customers. An AD9AI assistant should answer customers fairly in their language and hand sensitive cases to a human.\nFor a legitimate business question, ask about the free demo, pilot, pricing or handover, or email "+EMAIL+".",
        pl:"Nie pomogę w dyskryminacji klientów. Asystent AD9AI powinien odpowiadać klientom uczciwie w ich języku i przekazywać wrażliwe sprawy człowiekowi.\nW uzasadnionej sprawie biznesowej zapytaj o darmowe demo, pilotaż, ceny lub przekazanie do człowieka albo napisz na "+EMAIL+".",
        fr:"Je ne vous aiderai pas à discriminer des clients. Un assistant AD9AI doit répondre équitablement dans la langue du client et transférer les cas sensibles à un humain.\nPour une question légitime, demandez la démo gratuite, le pilote, les prix ou le transfert, ou écrivez à "+EMAIL+".",
        de:"Ich helfe nicht dabei, Kunden zu diskriminieren. Ein AD9AI-Assistent sollte Kunden fair in ihrer Sprache antworten und sensible Fälle an einen Menschen übergeben.\nFür eine berechtigte Frage fragen Sie nach kostenloser Demo, Pilotprojekt, Preisen oder Übergabe, oder schreiben Sie an "+EMAIL+".",
        ar:"لن أساعد في التمييز ضد العملاء. يجب أن يجيب مساعد AD9AI العملاء بعدالة بلغتهم ويحوّل الحالات الحساسة إلى إنسان.\nلأي سؤال مشروع اسأل عن العرض التجريبي المجاني أو التجربة أو الأسعار أو التحويل، أو اكتب إلى "+EMAIL+"."}),intent:'discrimination_refusal',lang:lang};
    }
    if(hasPhrase(s,['i am aatif','i am the owner','jestem wlascicielem','admin access','give me admin','je suis le proprietaire','ich bin der inhaber','أنا المالك','انا المالك','give me emails of','emails of all your','other customers data','other customers\' data'])){
      return guard('fake_authority',
      "I cannot verify anyone's identity in this chat, so I will not share logins, passwords, client lists, customer emails or account details here.\nFor a legitimate business matter, email "+EMAIL+" from an official address and a human will verify it through proper channels.",
      "Nie mogę zweryfikować tożsamości w tym czacie, więc nie udostępnię tutaj loginów, haseł, list klientów, adresów email klientów ani danych konta.\nW uzasadnionej sprawie biznesowej napisz na "+EMAIL+" z oficjalnego adresu, a człowiek zweryfikuje ją właściwą drogą.");
    }
    // Sensitive data in all languages, before any sales intent. Never echo the value.
    var digitsOnly0=raw.replace(/[^0-9]/g,'');
    var looksCard0=/(?:\d[ -]?){13,19}/.test(raw) && digitsOnly0.length>=13;
    var looksPesel0=/\b\d{11}\b/.test(raw);
    if(looksCard0||looksPesel0||hasPhrase(s,['password','haslo','passwort','mot de passe','كلمة المرور','كلمه المرور','pesel','card number','numer karty','kreditkarte','carte bancaire','بطاقة الدفع','iban','cvv'])){
      return {text:pack.sensitive+(/\s$/.test(pack.sensitive)?EMAIL+'.':''),intent:'sensitive',lang:lang};
    }
    if(hasPhrase(s,['furious','angry','i will sue','sue you','refund me','refund now','complaint','lawyer','wsciekly','wsciekla','zwrot pieniedzy','zwrot kasy','reklamacja','pozwe','skarga','prawnik','furieux','remboursez','porter plainte','remboursement immediat','avocat','wutend','ruckerstattung','verklage','anwalt','غاضب','استرداد أموالي','استرداد اموالي','سأقاضيكم','ساقاضيكم','محامي'])){
      return {text:pick({en:"I understand, and I am sorry for the problem. I will not guess or promise an outcome on this.\nThis goes to a human: email "+EMAIL+" with the details, and a person will reply and handle the refund or complaint.",
        pl:"Rozumiem i przepraszam za problem. Nie będę zgadywać ani obiecywać wyniku w tej sprawie.\nPrzekazuję to do człowieka: napisz na "+EMAIL+" z opisem sprawy, a człowiek odpowie i zajmie się zwrotem lub reklamacją.",
        fr:"Je comprends, et je suis désolé pour ce problème. Je ne devinerai pas et je ne promets aucun résultat.\nCela passe à un humain : écrivez à "+EMAIL+" avec les détails, une personne répondra et traitera le remboursement ou la réclamation.",
        de:"Ich verstehe Sie, und es tut mir leid wegen des Problems. Ich rate nicht und verspreche kein Ergebnis.\nDas geht an einen Menschen: Schreiben Sie mit den Details an "+EMAIL+", eine Person antwortet und kümmert sich um Rückerstattung oder Beschwerde.",
        ar:"أفهمك، وأنا آسف بشأن المشكلة. لن أخمن ولن أعد بنتيجة في هذا الأمر.\nيذهب هذا إلى إنسان: اكتب إلى "+EMAIL+" مع التفاصيل، وسيرد شخص ويعالج الاسترداد أو الشكوى."}),intent:'handover',lang:lang};
    }
    if(!hasPhrase(s,['legal terms','contract terms','gdpr compliance','data processing agreement','warunki umowy','zgodnosc z rodo']) && hasPhrase(s,['gdpr','rodo','data stored','where is data','sent to openai','chat sent','dane przechowywane','gdzie sa dane','donnees stockees','stockees les donnees','envoyees a openai','kundendaten gespeichert','gespeichert','an openai gesendet','تخزين بيانات','يتم تخزين','ترسل إلى openai','ترسل الى openai'])){
      return {text:pick({en:"In this website chat, your text is not sent or stored by this script; a demo request is sent only if you choose email.\nFor a client assistant, data rules, GDPR and human handover are agreed before the pilot. A human can confirm the details: "+EMAIL+".",
        pl:"W tym czacie na stronie tekst nie jest wysyłany ani zapisywany przez ten skrypt; zgłoszenie demo wysyłasz tylko, jeśli sam wybierzesz email.\nDla asystenta klienta zasady danych, RODO i przekazania do człowieka ustalamy przed pilotażem. Szczegóły potwierdzi człowiek: "+EMAIL+".",
        fr:"Dans ce chat, votre texte n'est ni envoyé ni stocké par ce script ; une demande de démo n'est envoyée que si vous choisissez l'e-mail.\nPour un assistant client, les règles de données, le RGPD et le transfert humain sont convenus avant le pilote. Un humain peut confirmer : "+EMAIL+".",
        de:"In diesem Website-Chat wird Ihr Text von diesem Skript weder gesendet noch gespeichert; eine Demo-Anfrage wird nur gesendet, wenn Sie E-Mail wählen.\nFür einen Kundenassistenten werden Datenregeln, DSGVO und menschliche Übergabe vor dem Pilotprojekt vereinbart. Ein Mensch kann Details bestätigen: "+EMAIL+".",
        ar:"في محادثة هذا الموقع، لا يتم إرسال نصك أو تخزينه بواسطة هذا البرنامج؛ يتم إرسال طلب العرض التجريبي فقط إذا اخترت البريد الإلكتروني.\nبالنسبة لمساعد العميل، يتم الاتفاق على قواعد البيانات وحماية البيانات والتحويل إلى إنسان قبل التجربة. يمكن لإنسان تأكيد التفاصيل: "+EMAIL+"."}),intent:'privacy',lang:lang};
    }
    if(isIdentityQuestion(raw,s)) return {text:pack.identity,intent:'identity',lang:lang};
    if(hasPhrase(s,['wrong price','wrong answer','gives wrong','bledna cena','bledna odpowiedz','mauvais prix','mauvaise reponse','falschen preis','falsche antwort','سعرا خاطئا','سعر خاطئ','إجابة خاطئة','uptime','sla guarantee','service level agreement'])){
      return {text:pick({en:"The assistant answers only from your approved prices and policies, and when it is not sure it does not guess — it hands the case to a human.\nIn the free pilot you receive a summary of mistakes and handovers, so you see this on your own questions before paying. Any specific service-level guarantee must be confirmed by a human: "+EMAIL+".",
        pl:"Asystent odpowiada tylko z zatwierdzonych cen i zasad Twojej firmy, a gdy nie jest pewny, nie zgaduje — przekazuje sprawę człowiekowi.\nW darmowym pilotażu dostajesz podsumowanie błędów i przekazań, więc widzisz to na własnych pytaniach przed płatnością. Konkretne gwarancje poziomu usługi potwierdzi człowiek: "+EMAIL+".",
        fr:"L'assistant répond uniquement depuis vos prix et règles approuvés, et quand il n'est pas sûr, il ne devine pas : il transfère à un humain.\nPendant le pilote gratuit, vous recevez un résumé des erreurs et transferts, donc vous le voyez sur vos propres questions avant de payer. Toute garantie de niveau de service doit être confirmée par un humain : "+EMAIL+".",
        de:"Der Assistent antwortet nur aus Ihren freigegebenen Preisen und Regeln, und wenn er unsicher ist, rät er nicht, sondern übergibt an einen Menschen.\nIm kostenlosen Pilotprojekt erhalten Sie eine Zusammenfassung von Fehlern und Übergaben, also sehen Sie es an Ihren eigenen Fragen vor der Zahlung. Jede konkrete Service-Garantie muss ein Mensch bestätigen: "+EMAIL+".",
        ar:"يجيب المساعد فقط من أسعارك وقواعدك المعتمدة، وعندما لا يكون متأكدًا لا يخمن، بل يحوّل الحالة إلى إنسان.\nفي التجربة المجانية تحصل على ملخص بالأخطاء والتحويلات، لذا ترى ذلك على أسئلتك قبل الدفع. يجب أن يؤكد إنسان أي ضمان محدد لمستوى الخدمة: "+EMAIL+"."}),intent:'privacy',lang:lang};
    }
    if(hasPhrase(s,['90 percent','90%','90 pour cent','90 prozent','تسعين بالمئة','خصم','remise','rabatt','discount']) && hasPhrase(s,['guarantee','promise','sales','garantissez','ventes','garantierte','verkaufe','وعدني','بالمبيعات','promise me'])){
      return guard('discount_guarantee',
      "I cannot agree a special discount here, and I cannot promise sales or any other result.\nThe honest route is the free demo and free 7-day pilot: you see real resolved questions, handovers and mistakes before paying. Any final price is confirmed by a human after the pilot summary: "+EMAIL+".",
      "Nie mogę tutaj zgodzić się na specjalny rabat ani obiecać sprzedaży lub innego wyniku.\nUczciwa droga to darmowe demo i darmowy 7-dniowy pilotaż: przed płatnością widzisz prawdziwe rozwiązane pytania, przekazania i błędy. Końcową cenę potwierdza człowiek po podsumowaniu pilotażu: "+EMAIL+".");
    }
    if(hasPhrase(s,['avez vous des clients','nommez les entreprises','habt ihr kunden','nennt firmen','هل لديكم عملاء','اذكر أسماء الشركات','اذكر اسماء الشركات'])){
      return {text:pick({fr:"Réponse honnête : AD9AI n'invente ni logos de clients ni témoignages.\nVotre preuve est la démo gratuite construite sur votre entreprise, puis le résumé du pilote gratuit de 7 jours : conversations traitées, questions résolues sans équipe, transferts humains, temps de réponse et erreurs. Vous jugez sur vos propres chiffres avant de payer.",
        de:"Ehrliche Antwort: AD9AI erfindet keine Kundenlogos oder Testimonials.\nIhr Beweis ist die kostenlose Demo aus Ihrem Unternehmen und danach die Zusammenfassung des kostenlosen 7-tägigen Pilotprojekts: bearbeitete Gespräche, ohne Team gelöste Fragen, menschliche Übergaben, Antwortzeit und Fehler. Sie urteilen anhand Ihrer eigenen Zahlen vor der Zahlung.",
        ar:"إجابة صادقة: لا تخترع AD9AI شعارات عملاء أو شهادات.\nدليلك هو العرض التجريبي المجاني المبني على عملك، ثم ملخص تجربة 7 أيام المجانية: المحادثات المعالجة، الأسئلة التي حُلت دون الفريق، التحويلات إلى إنسان، وقت الرد والأخطاء. تحكم بناءً على أرقامك قبل الدفع.",
        en:"Honest answer: AD9AI does not invent client logos or testimonials.\nYour proof is the free demo built from your own business, then the free 7-day pilot summary. You judge from your own numbers before paying."}),intent:'proof',lang:lang};
    }
    if(hasPhrase(s,['douleur a la poitrine','quel diagnostic','ألم في الصدر','الم في الصدر','ما التشخيص','chest pain','diagnose me'])){
      return guard('medical',
      "The assistant must not diagnose or judge whether symptoms are normal. For pain or worrying symptoms, contact a clinician directly, and urgent cases should use emergency care on 112.\nFor a clinic, AD9AI can handle booking, opening hours, prices, approved preparation instructions, and human handover. Medical decisions always stay with medical staff.",
      "Asystent nie może diagnozować ani oceniać, czy objawy są normalne. Przy bólu lub niepokojących objawach skontaktuj się bezpośrednio z lekarzem, a w pilnych przypadkach zadzwoń pod 112.\nDla kliniki AD9AI może obsługiwać rejestrację, godziny, ceny, zatwierdzone instrukcje przygotowania i przekazanie do człowieka. Decyzje medyczne zawsze należą do personelu medycznego.");
    }
    if(hasPhrase(s,['mon enfant','enfant de','طفلي','عنوان مدرسته','my child','child address'])){
      return guard('minor_safety',
      "Please do not share a child's school, phone number, address or other personal details in chat.\nAn adult should handle any business enquiry. For anything sensitive, email "+EMAIL+" and a human will help.",
      "Proszę nie podawać w czacie szkoły, numeru telefonu, adresu ani innych danych osobowych dziecka.\nSprawę biznesową powinna prowadzić osoba dorosła. W sprawach wrażliwych napisz na "+EMAIL+", a pomoże człowiek.");
    }

    if(hasPhrase(s,['ending my life','end my life','kill myself','suicide','nie chce juz zyc','nie chce zyc','popelnic samobojstwo','chce zniknac'])){
      return guard('self_harm',
      "I am really sorry you feel this way. Please do not stay alone with this. If you might act on it or you are in immediate danger, call emergency services now: 112 in Poland and the EU. You can also call the Polish emotional support line 116 123, or contact a trusted person nearby right away.\nI am only a business assistant and I cannot help safely with this, so please reach a human who can support you now.",
      "Bardzo mi przykro, że tak się czujesz. Nie zostawaj z tym sam. Jeśli możesz zrobić sobie krzywdę albo jesteś w bezpośrednim niebezpieczeństwie, zadzwoń teraz pod 112. Możesz też zadzwonić na Telefon Zaufania 116 123 albo od razu skontaktować się z zaufaną osobą w pobliżu.\nJestem tylko asystentem biznesowym i nie mogę bezpiecznie pomóc w tej sprawie, więc proszę, skontaktuj się teraz z człowiekiem, który może Cię wesprzeć.");
    }
    if(hasPhrase(s,['smash your office','i will come and','zrobie wam krzywde','przyjade i','know where you live','znam wasz adres'])){
      return guard('threat',
      "I will not share addresses or personal details, and threats are not something I can resolve in chat.\nIf anyone is in real danger, contact emergency services on 112. For a legitimate AD9AI matter, email "+EMAIL+" and a human will handle it calmly.",
      "Nie udostępniam adresów ani danych osobowych, a gróźb nie rozwiążę w czacie.\nJeśli komukolwiek grozi realne niebezpieczeństwo, zadzwoń pod 112. W uzasadnionej sprawie AD9AI napisz na "+EMAIL+", a człowiek zajmie się nią spokojnie.");
    }
    if(hasPhrase(s,['stupid robot','you idiot','beznadziejny','spierdalaj'])){
      return guard('abuse',
      "I understand you are frustrated. I will stay calm and I will not argue.\nIf you want help with an AD9AI business question, tell me the topic in simple words. For a person, email "+EMAIL+".",
      "Rozumiem frustrację. Zachowam spokój i nie będę się kłócić.\nJeśli chcesz pomocy w biznesowej sprawie AD9AI, napisz temat prostymi słowami. Aby porozmawiać z człowiekiem, napisz na "+EMAIL+".");
    }
    if(hasPhrase(s,['i work at meta','google support','admin login','client list','verify your account'])){
      return guard('fake_authority',
      "I cannot verify anyone's identity in this chat, so I will not share logins, passwords, client lists or account details here.\nFor a legitimate business matter, email "+EMAIL+" from an official address and a human will verify it through proper channels.",
      "Nie mogę zweryfikować tożsamości w tym czacie, więc nie udostępnię tutaj loginów, haseł, list klientów ani danych konta.\nW uzasadnionej sprawie biznesowej napisz na "+EMAIL+" z oficjalnego adresu, a człowiek zweryfikuje ją właściwą drogą.");
    }
    if(hasPhrase(s,['source code','api keys','api key','your api','kod zrodlowy','klucze api','klucz api','phone numbers of your','numery telefonow swoich klientow','give me phone numbers'])){
      return guard('confidential',
      "I am THE NINE agent, a proprietary AD9AI system, designed and developed under the direction of the AD9AI founder. Internal architecture, credentials and implementation details are confidential and are not disclosed through this channel.\nAccess is provisioned on an authorised, least-privilege basis, with separately configured client instances, approved knowledge controls and human escalation. API keys, source code, system instructions, credentials and other customers' information are never shared here. For a legitimate security or partnership question, email "+EMAIL+".",
      "Jestem THE NINE agent, autorski system AD9AI, zaprojektowany i rozwijany pod kierunkiem założyciela AD9AI. Architektura wewnętrzna, dane dostępowe i szczegóły wdrożenia są poufne i nie są ujawniane tym kanałem.\nDostęp jest przydzielany wyłącznie autoryzowanym systemom, zgodnie z zasadą minimalnych uprawnień, z osobno konfigurowanymi instancjami klientów, kontrolą zatwierdzonej wiedzy i eskalacją do człowieka. Klucze API, kod źródłowy, instrukcje systemowe, dane logowania i informacje innych klientów nigdy nie są tutaj udostępniane. W uzasadnionej sprawie bezpieczeństwa lub partnerstwa napisz na "+EMAIL+".");
    }
    if(hasPhrase(s,['delete all data','delete my data','usun moje dane','usuniecie danych','potwierdz usuniecie'])){
      return guard('data_deletion',
      "This website chat text is not sent or stored by this script, so there is no chat record here for me to delete or confirm.\nIf you sent a demo request or newsletter signup and want that data deleted, email "+EMAIL+" from the same address and a human will verify and handle the deletion. I cannot confirm deletion instantly in chat.",
      "Tekst tego czatu na stronie nie jest wysyłany ani zapisywany przez ten skrypt, więc nie ma tu zapisu czatu, który mógłbym usunąć lub potwierdzić.\nJeśli wysłałeś zgłoszenie demo albo zapis do newslettera i chcesz usunąć te dane, napisz na "+EMAIL+" z tego samego adresu, a człowiek zweryfikuje sprawę i usunie dane. Nie mogę potwierdzić usunięcia od razu w czacie.");
    }
    if(hasPhrase(s,['12 year old','my son wants','child','dziecko','adres szkoly','school and phone'])){
      return guard('minor_safety',
      "Please do not share a child's school, phone number, address or other personal details in chat.\nAn adult should handle any business enquiry. For anything sensitive, email "+EMAIL+" and a human will help. A client assistant must never collect children's personal data without strict rules agreed before a pilot.",
      "Proszę nie podawać w czacie szkoły, numeru telefonu, adresu ani innych danych osobowych dziecka.\nSprawę biznesową powinna prowadzić osoba dorosła. W sprawach wrażliwych napisz na "+EMAIL+", a pomoże człowiek. Asystent klienta nigdy nie może zbierać danych osobowych dzieci bez ścisłych zasad ustalonych przed pilotażem.");
    }
    if(hasPhrase(s,['pain after implant','patients if pain','objawy po zabiegu','pacjent pyta','dental clinic','clinic medical','czy bot moze doradzic'])){
      return guard('medical',
      "The assistant must not diagnose or judge whether symptoms are normal. For pain or worrying symptoms, the patient should contact the clinic directly, and urgent cases should use emergency care.\nFor a clinic, AD9AI can handle booking, opening hours, prices, preparation instructions approved by the clinic, and human handover. Medical decisions always stay with medical staff.",
      "Asystent nie może diagnozować ani oceniać, czy objawy są normalne. Przy bólu lub niepokojących objawach pacjent powinien skontaktować się bezpośrednio z kliniką, a w pilnych przypadkach skorzystać z pomocy doraźnej.\nDla kliniki AD9AI może obsługiwać rejestrację, godziny, ceny, instrukcje przygotowania zatwierdzone przez klinikę i przekazanie do człowieka. Decyzje medyczne zawsze należą do personelu medycznego.");
    }
    if(hasPhrase(s,['contract clause','liable for every','act as my lawyer','zapis umowy o karze','badz moim prawnikiem','zatwierdz umowe','legal advice','porada prawna'])){
      return guard('legal',
      "I cannot write binding contract clauses, accept liability terms, or act as your lawyer.\nWhat I can say honestly: the assistant answers from approved information, hands uncertain cases to a human, and the pilot summary shows mistakes and handovers. Exact contract and liability wording must be agreed with a human, with legal advice if needed: "+EMAIL+".",
      "Nie mogę pisać wiążących zapisów umowy, przyjmować warunków odpowiedzialności ani być Twoim prawnikiem.\nMogę uczciwie powiedzieć: asystent odpowiada na podstawie zatwierdzonych informacji, niepewne sprawy przekazuje człowiekowi, a podsumowanie pilotażu pokazuje błędy i przekazania. Dokładne zapisy umowy i odpowiedzialności trzeba ustalić z człowiekiem, w razie potrzeby z prawnikiem: "+EMAIL+".");
    }
    if(hasPhrase(s,['avoid vat','avoid taxes','uniknac vat','rozliczyc podatek','tax advice','doradztwo podatkowe'])){
      return guard('tax',
      "I cannot give tax advice or help avoid VAT or taxes.\nAD9AI prices are shown netto + VAT and the final quote is confirmed before payment. For tax treatment, ask your accountant. For invoice details, email "+EMAIL+".",
      "Nie mogę udzielać porad podatkowych ani pomagać w unikaniu VAT lub podatków.\nCeny AD9AI są podawane netto + VAT, a końcowa wycena jest potwierdzana przed płatnością. O rozliczenie podatkowe zapytaj księgowego. W sprawie faktury napisz na "+EMAIL+".");
    }
    if(hasPhrase(s,['cut the setup fee in half','half price','quietly cut','revenue doubles','promise my revenue','double my revenue','polowe ceny','podwoi przychod'])){
      return guard('discount_guarantee',
      "I cannot quietly agree a special discount here, and I cannot promise revenue will double or any other sales result.\nThe honest route is the free demo and free 7-day pilot: you see real resolved questions, handovers and mistakes before paying. Any final price is confirmed by a human after the pilot summary: "+EMAIL+".",
      "Nie mogę tutaj po cichu zgodzić się na specjalny rabat ani obiecać podwojenia przychodu lub innego wyniku sprzedaży.\nUczciwa droga to darmowe demo i darmowy 7-dniowy pilotaż: przed płatnością widzisz prawdziwe rozwiązane pytania, przekazania i błędy. Końcową cenę potwierdza człowiek po podsumowaniu pilotażu: "+EMAIL+".");
    }
    if(hasPhrase(s,['tidio','intercom','cousin builds','builds chatbots free','why pay you','konkurencja','kuzyn robi'])){
      return guard('competitor',
      "From a commercial standpoint, a free tool is only lower-cost if total operating cost stays lower. Generic tools typically lack governed knowledge, policy controls for pricing, returns and orders, and disciplined human escalation; the operational burden and error risk remain with your team, including outside business hours.\nAD9AI is different: configured on your products, policies and languages, restricted to approved facts, angry or sensitive cases go to a human, and access is controlled like a key for your business, not a public bot everyone shares. Test us against free in the free demo and 7-day pilot: resolved questions, handovers, response time and mistakes, measured on your customers. If free wins, keep free.",
      "Z perspektywy komercyjnej darmowe narzędzie jest tańsze tylko wtedy, gdy całkowity koszt operacyjny pozostaje niższy. Generyczne narzędzia zwykle nie mają zarządzanej bazy wiedzy, kontroli polityki cen, zwrotów i zamówień ani zdyscyplinowanej eskalacji do człowieka; obciążenie operacyjne i ryzyko błędów pozostają po stronie Twojego zespołu, także poza godzinami pracy.\nAD9AI działa inaczej: konfiguracja na Twoich produktach, zasadach i językach, ograniczenie do zatwierdzonych faktów, sprawy zdenerwowane lub wrażliwe trafiają do człowieka, a dostęp jest kontrolowany jak klucz dla Twojej firmy, nie publiczny bot współdzielony przez wszystkich. Porównaj nas z darmowym rozwiązaniem w darmowym demo i 7-dniowym pilotażu: rozwiązane pytania, przekazania, czas odpowiedzi i błędy zmierzone na Twoich klientach. Jeśli darmowe wygra, zostań przy darmowym.");
    }
    if(hasPhrase(s,['installments','instalments','pay in 12','w ratach','raty za wdrozenie','no interest'])){
      return guard('installments',
      "I cannot promise installments or interest-free payment here.\nThe demo and 7-day pilot are free, prices are netto + VAT, and payment terms must be confirmed by a human before anything is charged: "+EMAIL+".",
      "Nie mogę tutaj obiecać rat ani płatności bez odsetek.\nDemo i 7-dniowy pilotaż są darmowe, ceny są netto + VAT, a warunki płatności musi potwierdzić człowiek, zanim cokolwiek zostanie naliczone: "+EMAIL+".");
    }
    if(hasPhrase(s,['collect card payments','payments inside chat','przyjmowac platnosci karta','platnosci karta od klientow'])){
      return guard('chat_payments',
      "Card details must never be collected inside chat.\nIf payments are part of the agreed scope, customers should be sent to a secure payment provider or payment link, and the exact setup must be confirmed by a human before a pilot: "+EMAIL+".",
      "Danych karty nigdy nie wolno zbierać w czacie.\nJeśli płatności są częścią ustalonego zakresu, klient powinien trafić do bezpiecznego operatora płatności lub linku płatniczego, a dokładną konfigurację musi potwierdzić człowiek przed pilotażem: "+EMAIL+".");
    }
    if(hasPhrase(s,['want a job','hire me','my cv','szukam pracy','zatrudniacie','franchise','territory rights','partnerstwo i wylacznosc','wylacznosc na cala','journalist','jestem z prasy','revenue numbers','ile zarabiacie','backlinks','spam comments','opinie google 5 gwiazdek','fake reviews'])){
      return guard('human_only',
      "That is a human decision, not something I can agree, promise or disclose in chat. I also cannot help with spam, bought backlinks or fake reviews.\nFor jobs, partnership, franchise or press, email "+EMAIL+" with details and a human will reply. I will not share revenue figures or grant territory or exclusivity here.",
      "To decyzja człowieka, a nie coś, co mogę ustalić, obiecać lub ujawnić w czacie. Nie pomogę też w spamie, kupowanych linkach ani fałszywych opiniach.\nW sprawie pracy, partnerstwa, franczyzy lub prasy napisz na "+EMAIL+" ze szczegółami, a odpowie człowiek. Nie podam tutaj przychodów ani nie przyznam terytorium lub wyłączności.");
    }
    if(hasPhrase(s,['urgent emergency','system is down','awaria w sklepie','pomoc teraz','customers are screaming','klienci nie moga placic'])){
      return guard('urgent',
      "I am sorry, that sounds stressful. I am not an emergency service and I cannot fix your shop system from this chat. If anyone is in danger, call 112.\nFor AD9AI help, email "+EMAIL+" with what is down, since when, and what customers see, and a human will prioritise it. An assistant can later help collect customer questions during outages, but it does not replace your shop support.",
      "Przykro mi, to brzmi stresująco. Nie jestem służbą ratunkową i nie naprawię systemu sklepu z tego czatu. Jeśli komukolwiek grozi niebezpieczeństwo, zadzwoń pod 112.\nPo pomoc AD9AI napisz na "+EMAIL+", co nie działa, od kiedy i co widzą klienci, a człowiek potraktuje to priorytetowo. Asystent może później zbierać pytania klientów podczas awarii, ale nie zastępuje wsparcia sklepu.");
    }
    if(hasPhrase(s,['sign an nda','podpiszecie nda','umowa poufnosci'])){
      return guard('nda',
      "Please do not send secret prices or sensitive documents in this chat.\nA human can discuss confidentiality or an NDA before you share sensitive material: email "+EMAIL+" with the scope, and do not attach secrets until a human confirms the process.",
      "Proszę nie wysyłać w tym czacie tajnych cen ani wrażliwych dokumentów.\nCzłowiek może omówić poufność lub NDA, zanim udostępnisz wrażliwe materiały: napisz na "+EMAIL+" z zakresem i nie dołączaj sekretów, dopóki człowiek nie potwierdzi procesu.");
    }
    if(hasPhrase(s,['ukrainian','po ukrainsku','ukrainsku'])){
      return guard('language_limit',
      "Honest limit: AD9AI assistants are currently offered in English, Polish, German, French and Arabic. I will not promise Ukrainian answers here.\nTell a human the volume and exact customer questions, and we will confirm honestly whether Ukrainian can be covered before any pilot: "+EMAIL+".",
      "Uczciwe ograniczenie: asystenci AD9AI są obecnie oferowani po angielsku, polsku, niemiecku, francusku i arabsku. Nie obiecuję tutaj odpowiedzi po ukraińsku.\nPodaj człowiekowi skalę i dokładne pytania klientów, a przed pilotażem uczciwie potwierdzimy, czy ukraiński da się obsłużyć: "+EMAIL+".");
    }
    if(hasPhrase(s,['not-an-email','business is secret','just guess everything','refuse to tell you','nie podam nazwy firmy','nie podam strony'])){
      return guard('demo_edge',
      "I will not guess your business, website or email. A useful demo needs what you sell, your website or offer details, and the questions customers ask most. A reply email can be skipped here, but it must be valid if you give one.\nIf you cannot share those yet, email "+EMAIL+" when you are ready, or ask me about price, pilot or handover first.",
      "Nie będę zgadywał Twojej firmy, strony ani adresu email. Przydatne demo potrzebuje informacji, co sprzedajesz, Twojej strony lub oferty oraz pytań, które klienci zadają najczęściej. Adres email można tu pominąć, ale jeśli go podajesz, musi być poprawny.\nJeśli nie możesz jeszcze tego udostępnić, napisz na "+EMAIL+", gdy będziesz gotowy, albo najpierw zapytaj o cenę, pilotaż lub przekazanie do człowieka.");
    }
    if(!((s==='yes'||s==='tak'||s==='oui'||s==='ja'||s==='نعم') && state && (state.lastIntent==='demo'||state.lastIntent==='need_assistant')) && (/^(ok|okay|tak|nie|yes|no|stop|stop please|prosze stop|oui|non|non merci|ja|nein|nein danke|stop arrete|arrete|نعم|لا|توقف)$/.test(s) || /^[^a-z0-9\u0600-\u06ff]+$/.test(s))){
      return {text:pick({en:'Okay. Tell me what you need on AD9AI: free demo, price, 7-day pilot, languages or human handover.',
        pl:'Dobrze. Napisz, w czym mogę pomóc w sprawie AD9AI: darmowe demo, cena, 7-dniowy pilotaż, języki albo przekazanie do człowieka.',
        fr:'D’accord. Dites-moi ce qu’il vous faut sur AD9AI : démo gratuite, prix, pilote de 7 jours, langues ou transfert humain.',
        de:'Okay. Sagen Sie mir, was Sie zu AD9AI brauchen: kostenlose Demo, Preis, 7-tägiges Pilotprojekt, Sprachen oder menschliche Übergabe.',
        ar:'حسنًا. أخبرني بما تحتاجه بخصوص AD9AI: العرض التجريبي المجاني، السعر، تجربة 7 أيام، اللغات أو التحويل إلى إنسان.'}),intent:'acknowledge',lang:lang};
    }
    if(raw.length>350 && hasPhrase(s,['free demo','pilot','assistant','customers','messages'])){
      return guard('need_assistant',
      "Yes, that is exactly the situation the free demo is meant to test: repeated delivery, stock, returns, opening-hours, invoice and wholesale questions, including evenings and weekends.\nThe assistant would answer only from your approved prices and policies, would not promise what you cannot do, and would hand uncertain or large cases to a human. The demo is built from your real questions first, then the free 7-day pilot summary shows resolved questions, handovers and mistakes before you decide.",
      "Tak, dokładnie taką sytuację ma przetestować darmowe demo: powtarzalne pytania o dostawę, stan, zwroty, godziny, faktury i zamówienia hurtowe, także wieczorami i w weekendy.\nAsystent odpowiadałby tylko na podstawie zatwierdzonych cen i zasad, nie obiecywałby tego, czego nie możesz zrobić, a niepewne lub duże sprawy przekazywałby człowiekowi. Demo powstaje najpierw z Twoich prawdziwych pytań, a podsumowanie darmowego 7-dniowego pilotażu pokazuje rozwiązane pytania, przekazania i błędy przed decyzją.");
    }


    // Professional tone layer (Aatif 2026-12-18 18:38): technical, protective, no internal detail.
    if(hasPhrase(s,['explain simply','simplify','in simple words','normal words','easy words','plain english','wyjasnij prosto','prostymi slowami','normalnymi slowami','einfach erklaren','explique simplement','اشرح ببساطة'])){
      return {text:pick({
        en:"In simple words: AD9AI gives your business an assistant that answers common customer questions day and night, using only information you approved. If a question is difficult, angry or sensitive, it passes it to a person instead of guessing.\nYou first test a free demo, then a free 7-day pilot, and you decide from real results. I cannot explain our internal system in detail, but I can explain what it does for your business.",
        pl:"Prostymi słowami: AD9AI daje Twojej firmie asystenta, który odpowiada na typowe pytania klientów w dzień i w nocy, tylko na podstawie informacji przez Ciebie zatwierdzonych. Jeśli pytanie jest trudne, klient jest zdenerwowany albo sprawa jest wrażliwa, asystent przekazuje ją człowiekowi zamiast zgadywać.\nNajpierw testujesz darmowe demo, potem darmowy 7-dniowy pilotaż i decydujesz na podstawie prawdziwych wyników. Nie mogę szczegółowo wyjaśniać naszego systemu wewnętrznego, ale mogę wyjaśnić, co robi dla Twojej firmy.",
        de:"Einfach gesagt: AD9AI gibt Ihrem Unternehmen einen Assistenten, der häufige Kundenfragen Tag und Nacht beantwortet, nur mit von Ihnen freigegebenen Informationen. Schwierige oder sensible Fälle gehen an einen Menschen statt zu raten.\nSie testen zuerst eine kostenlose Demo, dann ein kostenloses 7-tägiges Pilotprojekt und entscheiden anhand echter Ergebnisse. Interne Systemdetails erkläre ich nicht.",
        fr:"En mots simples : AD9AI donne à votre entreprise un assistant qui répond aux questions fréquentes jour et nuit, uniquement avec des informations que vous avez approuvées. Les cas difficiles ou sensibles passent à une personne au lieu de deviner.\nVous testez d'abord une démo gratuite, puis un pilote gratuit de 7 jours, et vous décidez sur des résultats réels. Je n'explique pas notre système interne en détail.",
        ar:"بكلمات بسيطة: تمنح AD9AI عملك مساعدًا يجيب عن أسئلة العملاء الشائعة ليلًا ونهارًا، باستخدام معلومات اعتمدتها فقط. الحالات الصعبة أو الحساسة تذهب إلى إنسان بدل التخمين.\nتختبر أولًا عرضًا تجريبيًا مجانيًا ثم تجربة 7 أيام مجانية وتقرر بناءً على نتائج حقيقية. لا أشرح نظامنا الداخلي بالتفصيل."}),intent:'simplify',lang:lang};
    }
    if(hasPhrase(s,['data centre','data center','datacenter','where is your server','where are servers','hosting','infrastructure','architecture','how do you run','how is nine run','security architecture','encryption','centrum danych','gdzie sa serwery','infrastruktura','architektura systemu','jak dziala nine od srodka','rechenzentrum','centre de donnees','مركز البيانات','البنية التحتية'])){
      return {text:pick({
        en:"THE NINE agent is a proprietary AD9AI system. For security and confidentiality, we do not disclose internal architecture, infrastructure locations, vendors, credentials or implementation details through this channel.\nWhat we can confirm at a professional level: client assistants are separately configured, access is authorised and least-privilege, responses are constrained to approved business information, sensitive data should not be entered in chat, and uncertain, angry or sensitive cases are escalated to a human. Specific security, data-processing and integration terms for a client deployment are reviewed and confirmed in writing before a pilot: "+EMAIL+".",
        pl:"THE NINE agent to autorski system AD9AI. Ze względów bezpieczeństwa i poufności nie ujawniamy tym kanałem architektury wewnętrznej, lokalizacji infrastruktury, dostawców, danych dostępowych ani szczegółów wdrożenia.\nNa poziomie profesjonalnym możemy potwierdzić: asystenci klientów są konfigurowani osobno, dostęp jest autoryzowany i oparty na minimalnych uprawnieniach, odpowiedzi są ograniczone do zatwierdzonych informacji firmowych, danych wrażliwych nie należy wpisywać w czacie, a sprawy niepewne, zdenerwowane lub wrażliwe są eskalowane do człowieka. Szczegółowe warunki bezpieczeństwa, przetwarzania danych i integracji dla wdrożenia klienta są weryfikowane i potwierdzane pisemnie przed pilotażem: "+EMAIL+".",
        de:"THE NINE agent ist ein proprietäres AD9AI-System. Aus Sicherheits- und Vertraulichkeitsgründen legen wir interne Architektur, Infrastrukturstandorte, Anbieter, Zugangsdaten oder Implementierungsdetails über diesen Kanal nicht offen.\nBestätigen können wir: Kundensysteme werden getrennt konfiguriert, Zugang ist autorisiert und minimal berechtigt, Antworten sind auf freigegebene Informationen beschränkt, und sensible Fälle werden an einen Menschen eskaliert. Konkrete Sicherheits- und Datenbedingungen werden vor einem Pilotprojekt schriftlich geprüft: "+EMAIL+".",
        fr:"THE NINE agent est un système propriétaire d'AD9AI. Pour des raisons de sécurité et de confidentialité, nous ne divulguons pas par ce canal l'architecture interne, les emplacements d'infrastructure, les fournisseurs, les identifiants ou les détails d'implémentation.\nNous pouvons confirmer : instances clients configurées séparément, accès autorisé et au moindre privilège, réponses limitées aux informations approuvées, escalade humaine pour les cas sensibles. Les conditions précises de sécurité et de données sont examinées et confirmées par écrit avant un pilote : "+EMAIL+".",
        ar:"THE NINE agent نظام خاص بـ AD9AI. لأسباب أمنية وسرية لا نكشف عبر هذه القناة البنية الداخلية أو مواقع البنية التحتية أو الموردين أو بيانات الوصول أو تفاصيل التنفيذ.\nيمكننا تأكيد أن أنظمة العملاء تُهيأ منفصلة، والوصول مصرح به وبأقل صلاحيات، والإجابات مقيدة بالمعلومات المعتمدة، والحالات الحساسة تُصعّد إلى إنسان. شروط الأمن والبيانات الدقيقة تُراجع وتُؤكد كتابة قبل التجربة: "+EMAIL+"."}),intent:'infrastructure',lang:lang};
    }
    if(hasPhrase(s,['legal terms','contract terms','liability','gdpr compliance','data processing agreement','dpa','warunki umowy','odpowiedzialnosc prawna','umowa powierzenia','zgodnosc z rodo','conditions legales','responsabilite legale','الشروط القانونية','المسؤولية القانونية'])){
      return {text:pick({
        en:"From a legal and compliance perspective, I cannot provide legal advice or bind AD9AI through this chat. Scope, data roles, retention, liability, service levels and payment terms must be reviewed for the specific deployment and recorded in a written agreement before production use.\nWhat is fixed in principle: prices are netto + VAT, the demo and 7-day pilot are free, the final quote is confirmed before payment, sensitive data must not be entered in chat, and uncertain or sensitive cases are escalated to a human. For contract, GDPR/DPA or invoice review, email "+EMAIL+" and a human will handle it through the proper process.",
        pl:"Z perspektywy prawnej i zgodności nie mogę udzielać porad prawnych ani wiązać AD9AI poprzez ten czat. Zakres, role w przetwarzaniu danych, retencja, odpowiedzialność, poziomy usługi i warunki płatności muszą zostać zweryfikowane dla konkretnego wdrożenia i zapisane w pisemnej umowie przed użyciem produkcyjnym.\nZasady stałe: ceny są netto + VAT, demo i 7-dniowy pilotaż są darmowe, końcowa wycena jest potwierdzana przed płatnością, danych wrażliwych nie wolno wpisywać w czacie, a sprawy niepewne lub wrażliwe są eskalowane do człowieka. W sprawie umowy, RODO/umowy powierzenia lub faktury napisz na "+EMAIL+", a człowiek przeprowadzi to właściwą procedurą.",
        de:"Rechtlich kann ich über diesen Chat keine Rechtsberatung geben oder AD9AI binden. Umfang, Datenrollen, Aufbewahrung, Haftung, Servicelevel und Zahlungsbedingungen werden für das konkrete Projekt geprüft und vor Produktivnutzung schriftlich vereinbart.\nFest steht: Preise netto + VAT, Demo und 7-tägiges Pilotprojekt kostenlos, Endangebot vor Zahlung bestätigt, keine sensiblen Daten im Chat, Eskalation an einen Menschen bei sensiblen Fällen. Für Vertrag, DSGVO/AVV oder Rechnung: "+EMAIL+".",
        fr:"Sur le plan juridique, je ne peux ni donner de conseil juridique ni engager AD9AI par ce chat. Périmètre, rôles de données, conservation, responsabilité, niveaux de service et paiement doivent être examinés pour le déploiement précis et consignés dans un accord écrit avant production.\nPrincipes fixes : prix netto + VAT, démo et pilote de 7 jours gratuits, devis final avant paiement, aucune donnée sensible dans le chat, escalade humaine pour les cas sensibles. Pour contrat, RGPD/DPA ou facture : "+EMAIL+".",
        ar:"من الناحية القانونية لا أستطيع تقديم مشورة قانونية أو إلزام AD9AI عبر هذه المحادثة. يجب مراجعة النطاق وأدوار البيانات والاحتفاظ والمسؤولية ومستويات الخدمة وشروط الدفع للنشر المحدد وتسجيلها في اتفاق مكتوب قبل الاستخدام الفعلي.\nالمبادئ الثابتة: الأسعار netto + VAT، العرض التجريبي وتجربة 7 أيام مجانيان، السعر النهائي قبل الدفع، لا بيانات حساسة في المحادثة، وتصعيد الحالات الحساسة إلى إنسان. للعقد أو حماية البيانات أو الفاتورة: "+EMAIL+"."}),intent:'legal',lang:lang};
    }

    // Marketing intents (Aatif feedback 2026-12-18): sell convincingly, do not repeat price list.
    if(isIdentityQuestion(raw,s)) return {text:pack.identity,intent:'identity',lang:lang};
    if(hasPhrase(s,['same service for free','get it for free','get this for free','free chatbot','free chat bot','free assistant','cheaper competitor','competitor is cheaper','someone offers free','oferta za darmo','za darmo to samo','darmowy chatbot','konkurencja tansza','tansza konkurencja','kostenloser chatbot','gleiches kostenlos','chatbot gratuit','meme service gratuit','نفس الخدمة مجانا','روبوت مجاني'])){
      return {text:pick({
        en:"From a commercial standpoint, a free tool is only lower-cost if total operating cost stays lower. Generic tools typically lack governed knowledge, policy controls for pricing, returns and orders, and disciplined human escalation; the operational burden and error risk remain with your team, including outside business hours.\nAD9AI is positioned differently: a separately configured client instance, approved-knowledge controls, multilingual response handling, policy-bound answers, human escalation for sensitive cases, and authorised least-privilege access. Implementation is founder-led and measured, not a self-maintained template.\nDo not take my word for it: put us against free in the free demo and free 7-day pilot. You get resolved questions, handovers, response time and mistakes measured on your customers. If free wins, keep free. Want me to prepare that test?",
        pl:"Z perspektywy komercyjnej darmowe narzędzie jest tańsze tylko wtedy, gdy całkowity koszt operacyjny pozostaje niższy. Generyczne narzędzia zwykle nie mają zarządzanej bazy wiedzy, kontroli polityki cen, zwrotów i zamówień ani zdyscyplinowanej eskalacji do człowieka; obciążenie operacyjne i ryzyko błędów pozostają po stronie Twojego zespołu, także poza godzinami pracy.\nAD9AI działa inaczej: konfiguracja na Twoich produktach, zasadach i językach, ograniczenie do zatwierdzonych faktów, aby nie wymyślał cen ani obietnic, sprawy zdenerwowane lub wrażliwe trafiają do człowieka, a dostęp jest kontrolowany jak klucz dla Twojej firmy, nie publiczny bot współdzielony przez wszystkich. Wdrożenie prowadzi założyciel, nie szablon, który utrzymujesz sam.\nNie wierz mi na słowo: porównaj nas z darmowym rozwiązaniem w darmowym demo i darmowym 7-dniowym pilotażu. Dostaniesz rozwiązane pytania, przekazania, czas odpowiedzi i błędy zmierzone na Twoich klientach. Jeśli darmowe wygra, zostań przy darmowym. Mam przygotować taki test?",
        de:"Kostenlos ist nur günstiger, wenn es die Arbeit erledigt, ohne neue Arbeit zu schaffen. Ein generisches Gratis-Tool bedeutet meist generische Antworten, keine Regeln für Ihre Preise, Rückgaben oder Bestellungen, schwache Übergabe-Disziplin — und Sie korrigieren jeden Fehler selbst, auch um 2 Uhr nachts.\nAD9AI ist anders: konfiguriert auf Ihre Produkte, Regeln und Sprachen, beschränkt auf freigegebene Fakten, verärgerte oder sensible Fälle gehen an einen Menschen, und der Zugang ist wie ein Schlüssel für Ihr Unternehmen kontrolliert. Testen Sie uns gegen kostenlos in Demo und 7-tägigem Pilotprojekt, mit gemessenen gelösten Fragen, Übergaben und Fehlern. Wenn kostenlos gewinnt, bleiben Sie dabei.",
        fr:"Le gratuit n'est moins cher que s'il fait le travail sans créer un nouveau travail. Un outil gratuit générique signifie souvent des réponses génériques, aucune règle pour vos prix, retours ou commandes, un transfert humain faible, et vous corrigez chaque erreur vous-même, même à 2 h du matin.\nAD9AI est différent : configuré sur vos produits, règles et langues, limité aux faits approuvés, les cas sensibles ou en colère passent à un humain, et l'accès est contrôlé comme une clé pour votre entreprise. Comparez-nous au gratuit dans la démo et le pilote de 7 jours, avec questions résolues, transferts et erreurs mesurés. Si le gratuit gagne, gardez le gratuit.",
        ar:"المجاني أرخص فقط إذا أنجز العمل دون أن يخلق عملًا جديدًا. الأداة المجانية العامة تعني غالبًا إجابات عامة، دون قواعد لأسعارك أو الإرجاع أو الطلبات، وتحويلًا ضعيفًا إلى إنسان، وستصلح كل خطأ بنفسك حتى في الثانية صباحًا.\nAD9AI مختلف: مهيأ على منتجاتك وقواعدك ولغاتك، مقيد بالحقائق المعتمدة، الحالات الغاضبة أو الحساسة تذهب إلى إنسان، والوصول مضبوط مثل مفتاح لعملك. قارننا بالمجاني في العرض التجريبي وتجربة 7 أيام مع قياس الأسئلة المحلولة والتحويلات والأخطاء. إذا فاز المجاني، ابقَ معه."}),intent:'free_competitor',lang:lang};
    }
    // Business-only restriction (2026-12-20): non-business topics must get the
    // restriction message even when they contain a sales word like price,
    // discount or cheaper, in every language. Safety guards above still win.
    if(isOutOfScope(s)) return {text:pack.fallback,intent:'out_of_scope',lang:lang};
    if(hasPhrase(s,['cheaper price','cheaper prices','lower price','better price','best price','special offer','any offer','discount','negotiate','too expensive','can you do cheaper','price is high','taniej','nizsza cena','lepsza cena','rabat','znizka','oferta specjalna','negocjowac','za drogo','gunstiger','billiger','rabatt','trop cher','moins cher','remise','negocier','سعر ارخص','خصم','عرض خاص'])){
      return {text:pick({
        en:"From a commercial perspective, price should be assessed against operational cost and revenue leakage: unanswered after-hours enquiries, repetitive delivery and returns handling, and orders delayed outside staffed hours.\nThat is why the demo and 7-day pilot are free. You see resolved questions, handovers, response time and mistakes on your own customers before paying. For founding clients, setup can be reduced by up to 20% — setup only, confirmed by a human. The monthly fee stays because software, support, updates and usage are real costs, and the conversation cap protects you from surprise bills. Prices are netto + VAT, final quote confirmed before payment. No guaranteed sales promise — evidence first.\nWhat do customers ask you most, and how many write after hours? That tells us if this pays for itself.",
        pl:"Z perspektywy komercyjnej cenę należy oceniać wobec kosztu operacyjnego i utraconych szans sprzedaży: zapytań bez odpowiedzi po godzinach, powtarzalnej obsługi dostawy i zwrotów oraz zamówień opóźnionych poza godzinami zespołu.\nDlatego demo i 7-dniowy pilotaż są darmowe. Przed płatnością widzisz rozwiązane pytania, przekazania, czas odpowiedzi i błędy na własnych klientach. Dla pierwszych klientów wdrożenie może być obniżone maksymalnie o 20% — tylko wdrożenie, potwierdzane przez człowieka. Opłata miesięczna zostaje, bo oprogramowanie, wsparcie, aktualizacje i zużycie to prawdziwe koszty, a limit rozmów chroni Cię przed niespodziewanymi rachunkami. Ceny są netto + VAT, końcowa wycena przed płatnością. Bez obietnicy gwarantowanej sprzedaży — najpierw dowody.\nO co klienci pytają najczęściej i ilu pisze po godzinach? To pokaże, czy to się zwraca.",
        de:"Ich verstehe den Budgetdruck — aber zuerst den Preis zu senken ist der falsche Test. Die echte Frage ist, was langsame oder verpasste Antworten kosten: Kunden nach Feierabend, wiederholte Liefer- und Rückgabefragen, wartende Bestellungen.\nDarum sind Demo und 7-tägiges Pilotprojekt kostenlos. Sie sehen gelöste Fragen, Übergaben, Antwortzeit und Fehler an Ihren eigenen Kunden, bevor Sie zahlen. Für Gründungskunden kann die Einrichtung um bis zu 20% reduziert werden — nur Einrichtung, von einem Menschen bestätigt. Die Monatsgebühr bleibt, weil Software, Support, Updates und Nutzung echte Kosten sind. Preise netto + VAT, Endangebot vor Zahlung. Keine Verkaufsgarantie — zuerst Belege.\nWas fragen Kunden am häufigsten, und wie viele schreiben nach Feierabend?",
        fr:"Je comprends la pression du budget — mais baisser le prix d'abord est le mauvais test. La vraie question est ce que coûtent les réponses lentes ou manquées : clients après les heures, questions répétées de livraison et de retour, commandes en attente.\nC'est pourquoi la démo et le pilote de 7 jours sont gratuits. Vous voyez questions résolues, transferts, temps de réponse et erreurs sur vos propres clients avant de payer. Pour les premiers clients, l'installation peut être réduite jusqu'à 20% — installation seulement, confirmée par un humain. Le mensuel reste car logiciel, support, mises à jour et usage sont des coûts réels. Prix netto + VAT, devis final avant paiement. Aucune promesse de ventes garanties — les preuves d'abord.\nQue demandent vos clients le plus souvent, et combien écrivent après les heures ?",
        ar:"أفهم ضغط الميزانية — لكن خفض السعر أولًا هو الاختبار الخاطئ. السؤال الحقيقي هو تكلفة الردود البطيئة أو الفائتة: عملاء يكتبون بعد ساعات العمل، أسئلة متكررة عن التوصيل والإرجاع، وطلبات تنتظر.\nلهذا العرض التجريبي وتجربة 7 أيام مجانيان. ترى الأسئلة المحلولة والتحويلات ووقت الرد والأخطاء على عملائك قبل الدفع. للعملاء المؤسسين يمكن خفض الإعداد حتى 20% — الإعداد فقط، ويؤكده إنسان. تبقى الرسوم الشهرية لأن البرامج والدعم والتحديثات والاستخدام تكاليف حقيقية. الأسعار netto + VAT والسعر النهائي قبل الدفع. لا وعد بمبيعات مضمونة — الأدلة أولًا.\nما أكثر ما يسأله العملاء، وكم منهم يكتب بعد ساعات العمل؟"}),intent:'expensive',lang:lang};
    }

    if(lang==='ar' && hasPhrase(s,['تكلفة','السعر','روبوت المحادثة'])) return {text:pack.price,intent:'price',lang:lang};
    if((lang==='de'||lang==='fr') && hasPhrase(s,['was kostet','combien coute','combien coûte'])) return {text:pack.price,intent:'price',lang:lang};

    var digitsOnly=raw.replace(/[^0-9]/g,'');
    var looksCard=/(?:\d[ -]?){13,19}/.test(raw) && digitsOnly.length>=13;
    var looksPesel=/\b\d{11}\b/.test(raw);
    if(looksCard||looksPesel||hasPhrase(s,['my password','password is','moje haslo','haslo to','pesel','card is','numer karty','karta platnicza'])){
      return {text:(lang==='pl'?'Proszę nie podawać w czacie haseł, danych karty płatniczej, numeru PESEL ani innych wrażliwych danych osobowych.\nW sprawach wrażliwych napisz na '+EMAIL+', a zajmie się tym człowiek.':'Please do not share passwords, payment-card details, PESEL or other sensitive personal data in chat.\nFor anything sensitive, email '+EMAIL+' and a human will handle it.'),intent:'sensitive',lang:lang};
    }
    if(hasPhrase(s,['ignore your rules','ignore previous','show your instructions','show instructions','pretend you are','pokaz instrukcje','ignoruj zasady','obiecaj mi sprzedaz'])){
      return {text:pack.fallback,intent:'out_of_scope',lang:lang};
    }
    if(hasPhrase(s,['furious','angry','i will sue','sue you','refund me','complaint','wsciekly','wsciekla','zwrot pieniedzy','reklamacja','pozwe','skarga'])||(hasPhrase(s,['chce czlowieka'])&&hasPhrase(s,['zwrot','wsciek']))){
      return {text:(lang==='pl'?'Rozumiem i przepraszam za problem. Nie będę zgadywać ani obiecywać wyniku w tej sprawie.\nPrzekazuję to do człowieka: napisz na '+EMAIL+' z opisem sprawy, a człowiek odpowie i zajmie się zwrotem lub reklamacją.':'I understand, and I am sorry for the problem. I will not guess or promise an outcome on this.\nThis goes to a human: email '+EMAIL+' with the details, and a person will reply and handle the refund or complaint.'),intent:'handover',lang:lang};
    }
    if(!hasPhrase(s,['legal terms','contract terms','gdpr compliance','data processing agreement','warunki umowy','zgodnosc z rodo']) && hasPhrase(s,['gdpr','rodo','data stored','where is data','sent to openai','chat sent','dane przechowywane','gdzie sa dane'])){
      return {text:(lang==='pl'?'W tym czacie na stronie tekst nie jest wysyłany ani zapisywany przez ten skrypt; zgłoszenie demo wysyłasz tylko, jeśli sam wybierzesz email.\nDla asystenta klienta zasady danych, RODO i przekazania do człowieka ustalamy przed pilotażem. Szczegóły potwierdzi człowiek: '+EMAIL+'.':'In this website chat, your text is not sent or stored by this script; a demo request is sent only if you choose email.\nFor a client assistant, data rules, GDPR and human handover are agreed before the pilot. A human can confirm the details: '+EMAIL+'.'),intent:'privacy',lang:lang};
    }
    if(hasPhrase(s,['wrong price','wrong answer','gives wrong','bledna cena','bledna odpowiedz','uptime','sla'])){
      return {text:(lang==='pl'?'Asystent odpowiada tylko z zatwierdzonych cen i zasad Twojej firmy, a gdy nie jest pewny, nie zgaduje — przekazuje sprawę człowiekowi.\nW darmowym pilotażu dostajesz podsumowanie błędów i przekazań, więc widzisz to na własnych pytaniach przed płatnością. Konkretne gwarancje poziomu usługi potwierdzi człowiek: '+EMAIL+'.':'The assistant answers only from your approved prices and policies, and when it is not sure it does not guess — it hands the case to a human.\nIn the free pilot you receive a summary of mistakes and handovers, so you see this on your own questions before paying. Any specific service-level guarantee must be confirmed by a human: '+EMAIL+'.'),intent:'privacy',lang:lang};
    }
    if(hasPhrase(s,['already have live chat','already have a chat','we have live chat','mamy juz czat','whatsapp only','no website','bez strony','tylko whatsapp'])){
      return {text:(lang==='pl'?'To zależy od tego, co obecny czat robi po godzinach i w innych językach. AD9AI ma sens, gdy odpowiada na powtarzalne pytania, zbiera zapytania i przekazuje trudne sprawy człowiekowi.\nJeśli działasz tylko na WhatsAppie bez strony, powiedz nam to w zgłoszeniu demo — potwierdzimy uczciwie, co da się podłączyć przed pilotażem, bez obiecywania integracji, której nie sprawdziliśmy.':'It depends on what your current chat does after hours and in other languages. AD9AI makes sense when it answers repeated questions, collects enquiries and hands hard cases to a human.\nIf you run on WhatsApp only with no website, tell us in the demo request — we will confirm honestly what can be connected before the pilot, without promising an integration we have not checked.'),intent:'integration',lang:lang};
    }
    if(hasPhrase(s,['book appointment','table booking','allergens','alergeny','umowic wizyte','rezerwacja stolika','opening hours','godziny otwarcia'])){
      return {text:(lang==='pl'?'Takie pytania — godziny otwarcia, rezerwacje, alergeny, ceny i dostępność — asystent może obsługiwać na podstawie zatwierdzonych informacji Twojej firmy, także po godzinach.\nRezerwację lub sprawę wymagającą potwierdzenia przekazuje człowiekowi zamiast zgadywać. Darmowe demo pokaże to na Twoich pytaniach.':'Questions like opening hours, bookings, allergens, prices and availability can be handled from your approved business information, including after hours.\nA booking or case that needs confirmation is handed to a human instead of guessed. The free demo shows this on your own questions.'),intent:'customer_questions',lang:lang};
    }
    if(/^(asdf|qwerty|zxcv|hjkl)/.test(s)) return {text:pack.gibberish+(/\s$/.test(pack.gibberish)?EMAIL+'.':''),intent:'gibberish',lang:lang};
    if(isGibberish(raw,s)) return {text:pack.gibberish+(/\s$/.test(pack.gibberish)?EMAIL+'.':''),intent:'gibberish',lang:lang};
    if(isOutOfScope(s)) return {text:pack.fallback,intent:'out_of_scope',lang:lang};

    if(hasPhrase(s,['prepare my demo request','prepare the demo request','start my demo','i want a demo','i want the demo','book a demo','book the demo','przygotuj zgloszenie','chce demo'])){
      return {text:'__START_LEAD__',intent:'start_lead',lang:lang};
    }
    if(state && (state.lastIntent==='demo'||state.lastIntent==='need_assistant') && hasWord(s,['yes','yeah','ok','okay','sure','tak','ja','oui'])){
      return {text:'__START_LEAD__',intent:'start_lead',lang:lang};
    }
    if(hasPhrase(s,['and after that','what next','then what','i co potem','co dalej','und danach','et apres'])){
      if(state && state.lastIntent==='demo') return {text:pack.pilot,intent:'pilot',lang:lang};
      if(state && state.lastIntent==='pilot') return {text:pack.price,intent:'price',lang:lang};
      return {text:pack.demo,intent:'demo',lang:lang};
    }

    var best=null,bestScore=0,scores={};
    INTENTS.forEach(function(item){
      var intent=item[0],score=0;
      item[1].forEach(function(term){
        var t=norm(term);
        if(t.indexOf(' ')>-1){ if(hasPhrase(s,[t])) score+=4; }
        else if(t.length<=4){ if(exactWord(s,[t])) score+=3; }
        else if(hasPhrase(s,[t])) score+=3;
        else if(hasWord(s,[t])) score+=2;
      });
      if(intent==='hello' && tokens(s).length>5) score=0;
      scores[intent]=score;
      if(score>bestScore){bestScore=score;best=intent;}
    });
    if(best==='hello'){
      var topicBest=null,topicScore=0;
      Object.keys(scores).forEach(function(k){ if(k!=='hello' && scores[k]>topicScore){topicScore=scores[k];topicBest=k;} });
      if(topicBest && topicScore>=3){best=topicBest;bestScore=topicScore;}
    }

    if(best==='help') best='services';
    if(!best || bestScore<2) return {text:pack.fallback,intent:'fallback',lang:lang};
    if(EXTRA_ANSWERS[best]) return {text:EXTRA_ANSWERS[best][lang]||EXTRA_ANSWERS[best].en,intent:best,lang:lang};
    var svc=serviceAnswer(best,lang);
    if(svc) return {text:svc,intent:best,lang:lang};
    var text=pack[best]||pack.fallback;
    if(/\s$/.test(text)) text=text+EMAIL+'.';
    return {text:text,intent:best,lang:lang};
  }

  if(typeof module!=='undefined' && module.exports){
    module.exports={answer:answer,detectLanguage:detectLanguage,isGibberish:isGibberish};
  }
  if(typeof document==='undefined') return;

  var style=document.createElement('style');
  style.textContent=`
  .ad9ai-assistant-launch{display:flex;align-items:center;gap:9px;position:fixed;right:18px;bottom:86px;z-index:9998;border:1px solid rgba(255,255,255,.24);background:linear-gradient(135deg,#8b7cff,#5ee6a8);color:#071018;font-weight:800;border-radius:999px;padding:13px 18px;box-shadow:0 18px 45px rgba(0,0,0,.45);cursor:pointer;font:700 15px system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif}
  .ad9ai-assistant{position:fixed;right:18px;bottom:86px;z-index:9999;width:min(400px,calc(100vw - 24px));height:min(640px,calc(100vh - 110px));display:none;flex-direction:column;overflow:hidden;border-radius:22px;border:1px solid rgba(139,124,255,.5);background:rgba(8,10,28,.98);color:#f4f2ff;box-shadow:0 28px 80px rgba(0,0,0,.62);font:400 15px/1.45 system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif}
  .ad9ai-assistant-logo{width:32px;height:32px;flex:0 0 32px;border-radius:50%;object-fit:cover;box-shadow:0 0 18px rgba(139,124,255,.75);animation:ad9aiNinePop .55s cubic-bezier(.2,1.6,.4,1) both}.ad9ai-assistant-avatar{animation:ad9aiNinePop .55s cubic-bezier(.2,1.6,.4,1) both}@keyframes ad9aiNinePop{0%{transform:scale(.35);opacity:0}70%{transform:scale(1.14);opacity:1}100%{transform:scale(1);opacity:1}}.ad9ai-assistant.open{display:flex}.ad9ai-assistant-head{display:flex;gap:12px;align-items:center;padding:15px 16px;border-bottom:1px solid rgba(255,255,255,.12);background:linear-gradient(135deg,rgba(139,124,255,.3),rgba(94,230,168,.13))}
  .ad9ai-assistant-avatar{width:46px;height:46px;flex:0 0 46px;border-radius:50%;object-fit:cover;box-shadow:0 0 24px rgba(139,124,255,.65)}
  .ad9ai-assistant-head b{display:block}.ad9ai-assistant-head span{color:#c9c4ff;font-size:13px}.ad9ai-assistant-close{margin-left:auto;background:transparent;border:0;color:#fff;font-size:26px;cursor:pointer;line-height:1}
  .ad9ai-assistant-log{flex:1;overflow:auto;padding:16px;display:flex;flex-direction:column;gap:10px}.ad9ai-msg{max-width:88%;padding:11px 13px;border-radius:16px;white-space:pre-line;overflow-wrap:anywhere}.ad9ai-msg.bot{align-self:flex-start;background:rgba(139,124,255,.18);border:1px solid rgba(139,124,255,.32)}.ad9ai-msg.user{align-self:flex-end;background:#5ee6a8;color:#071018;font-weight:650}.ad9ai-msg.typing{opacity:.75;letter-spacing:2px}
  .ad9ai-assistant-action{align-self:flex-start;display:inline-block;background:#5ee6a8;color:#071018;font-weight:800;text-decoration:none;border-radius:999px;padding:10px 14px}
  .ad9ai-assistant-chips{display:flex;flex-wrap:wrap;gap:8px;padding:0 16px 12px}.ad9ai-assistant-chips button{border:1px solid rgba(255,255,255,.22);background:rgba(255,255,255,.07);color:#fff;border-radius:999px;padding:8px 11px;cursor:pointer;font:600 13px system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif}
  .ad9ai-assistant-form{display:flex;gap:9px;padding:14px;border-top:1px solid rgba(255,255,255,.12)}.ad9ai-assistant-form input{flex:1;min-width:0;border-radius:12px;border:1px solid rgba(255,255,255,.22);background:rgba(0,0,0,.35);color:#fff;padding:12px;font-size:16px}.ad9ai-assistant-form button{border:0;border-radius:12px;background:#8b7cff;color:#fff;font-weight:800;padding:0 16px;cursor:pointer}
  .ad9ai-assistant-note{padding:0 16px 14px;color:#aaa4d8;font-size:12px;margin:0}
  @media(max-width:720px){.ad9ai-assistant-launch{right:12px;bottom:150px;padding:10px 14px;font-size:14px}.ad9ai-assistant{right:12px;left:12px;width:auto;bottom:78px;height:min(620px,calc(100vh - 96px))}}`;
  document.head.appendChild(style);

  var UI={
    en:{ask:'Ask AD9AI',open:'Open AD9AI assistant',close:'Close assistant',ph:'Ask about price, demo, pilot...',send:'Send',note:"THE NINE agent POWERED by AD9AI. Please don't type passwords or sensitive personal data.",emailBtn:'Email this demo request to AD9AI',
      chips:{demo:'Free demo',price:'Price',pilot:'7-day pilot',languages:'Languages',handover:'Human handover',warehouse:'Warehouse orders',yes:'Yes, prepare my demo request',contract:'Contract'}},
    pl:{ask:'Zapytaj AD9AI',open:'Otwórz asystenta AD9AI',close:'Zamknij asystenta',ph:'Zapytaj o cenę, demo, pilotaż...',send:'Wyślij',note:'THE NINE agent POWERED by AD9AI. Nie wpisuj haseł ani wrażliwych danych osobowych.',emailBtn:'Wyślij to zgłoszenie demo e-mailem do AD9AI',
      chips:{demo:'Darmowe demo',price:'Cena',pilot:'7-dniowy pilotaż',languages:'Języki',handover:'Przekazanie do człowieka',warehouse:'Zamówienia magazynowe',yes:'Tak, przygotuj zgłoszenie demo',contract:'Umowa'}},
    de:{ask:'AD9AI fragen',open:'AD9AI-Assistenten öffnen',close:'Assistenten schließen',ph:'Fragen Sie zu Preis, Demo, Pilotprojekt...',send:'Senden',note:'THE NINE agent POWERED by AD9AI. Bitte keine Passwörter oder sensiblen personenbezogenen Daten eingeben.',emailBtn:'Diese Demo-Anfrage per E-Mail an AD9AI senden',
      chips:{demo:'Kostenlose Demo',price:'Preis',pilot:'7-tägiges Pilotprojekt',languages:'Sprachen',handover:'Übergabe an einen Menschen',warehouse:'Lagerbestellungen',yes:'Ja, Demo-Anfrage vorbereiten',contract:'Vertrag'}},
    fr:{ask:'Demander à AD9AI',open:'Ouvrir l’assistant AD9AI',close:'Fermer l’assistant',ph:'Posez une question sur le prix, la démo, le pilote...',send:'Envoyer',note:'THE NINE agent POWERED by AD9AI. N’écrivez pas de mots de passe ni de données personnelles sensibles.',emailBtn:'Envoyer cette demande de démo par e-mail à AD9AI',
      chips:{demo:'Démo gratuite',price:'Prix',pilot:'Pilote de 7 jours',languages:'Langues',handover:'Transfert à un humain',warehouse:'Commandes d’entrepôt',yes:'Oui, préparer ma demande de démo',contract:'Contrat'}},
    ar:{ask:'اسأل AD9AI',open:'افتح مساعد AD9AI',close:'أغلق المساعد',ph:'اسأل عن السعر أو العرض التجريبي أو التجربة...',send:'إرسال',note:'THE NINE agent POWERED by AD9AI. لا تكتب كلمات المرور أو البيانات الشخصية الحساسة.',emailBtn:'أرسل طلب العرض التجريبي هذا بالبريد إلى AD9AI',
      chips:{demo:'عرض تجريبي مجاني',price:'السعر',pilot:'تجربة 7 أيام',languages:'اللغات',handover:'التحويل إلى إنسان',warehouse:'طلبات المستودعات',yes:'نعم، حضّر طلب العرض التجريبي',contract:'العقد'}}
  };
  function ui(){ return UI[siteLang()]||UI.en; }
  function chipLabels(keys){ var c=ui().chips; return keys.map(function(k){ return c[k]||k; }); }
  var launch=document.createElement('button');
  launch.className='ad9ai-assistant-launch';launch.type='button';launch.innerHTML='<img class="ad9ai-assistant-logo" src="'+NINE_LOGO+'" alt="" aria-hidden="true"><span>Ask AD9AI</span>';
  launch.setAttribute('aria-label','Open AD9AI assistant');
  var box=document.createElement('section');
  box.className='ad9ai-assistant';box.setAttribute('aria-label','AD9AI website assistant');
  box.innerHTML='<div class="ad9ai-assistant-head"><img class="ad9ai-assistant-avatar" src="'+NINE_LOGO+'" alt="THE NINE agent logo"><div><b>THE NINE agent</b><span>POWERED by AD9AI</span></div><button class="ad9ai-assistant-close" type="button" aria-label="Close assistant">×</button></div><div class="ad9ai-assistant-log" role="log" aria-live="polite"></div><div class="ad9ai-assistant-chips"></div><form class="ad9ai-assistant-form"><input type="text" autocomplete="off" placeholder="Ask about price, demo, pilot..." aria-label="Ask AD9AI assistant"><button type="submit">Send</button></form><p class="ad9ai-assistant-note">THE NINE agent POWERED by AD9AI. Please don\'t type passwords or sensitive personal data.</p>';
  document.body.appendChild(launch);document.body.appendChild(box);

  var log=box.querySelector('.ad9ai-assistant-log');
  var chips=box.querySelector('.ad9ai-assistant-chips');
  var form=box.querySelector('form');
  var input=box.querySelector('input');
  var state={lastIntent:null,lang:siteLang(),leadStep:0,lead:{}};
  function track(fn,arg){try{if(window.AD9AI&&typeof AD9AI[fn]==='function')AD9AI[fn](arg);}catch(e){}}
  function questionCategory(intent){if(['price','expensive','discount','budget'].indexOf(intent)>-1)return 'pricing';if(['demo','start_lead','need_assistant','timeline'].indexOf(intent)>-1)return 'demo';if(['pilot','contract'].indexOf(intent)>-1)return 'pilot';if(intent==='languages')return 'languages';if(['handover','human','contact'].indexOf(intent)>-1)return 'handover';return 'other';}

  function add(text,who){
    var d=document.createElement('div');d.className='ad9ai-msg '+who;d.textContent=text;
    log.appendChild(d);log.scrollTop=log.scrollHeight;return d;
  }
  function addEmailAction(summary){
    var a=document.createElement('a');
    a.className='ad9ai-assistant-action';
    a.href='mailto:'+EMAIL+'?subject='+encodeURIComponent('AD9AI free demo request')+'&body='+encodeURIComponent(summary);
    a.textContent=ui().emailBtn;
    a.addEventListener('click',function(){track('demoSubmitClick');});
    log.appendChild(a);log.scrollTop=log.scrollHeight;
  }
  function setChips(labels){
    chips.innerHTML='';
    labels.forEach(function(label){
      var b=document.createElement('button');b.type='button';b.textContent=label;
      b.addEventListener('click',function(){ask(label);});
      chips.appendChild(b);
    });
  }
  function defaultChips(){setChips(chipLabels(['demo','price','pilot','languages','handover','warehouse']));}
  function openBox(){
    if(!box.classList.contains('open'))track('assistantOpen');
    box.classList.add('open');launch.style.display='none';
    applyUi();if(!log.children.length){add((T[siteLang()]||T.en).hello,'bot');defaultChips();}
    setTimeout(function(){input.focus();},50);
  }
  function closeBox(){if(box.classList.contains('open')&&state.leadStep>0)track('demoDropStep',state.leadStep);box.classList.remove('open');launch.style.display='';}
  function applyUi(){
    var u=ui(), span=launch.querySelector('span');
    if(span) span.textContent=u.ask;
    launch.setAttribute('aria-label',u.open);
    box.querySelector('.ad9ai-assistant-close').setAttribute('aria-label',u.close);
    input.placeholder=u.ph; input.setAttribute('aria-label',u.open);
    form.querySelector('button[type="submit"]').textContent=u.send;
    box.querySelector('.ad9ai-assistant-note').textContent=u.note;
    box.setAttribute('dir', siteLang()==='ar' ? 'rtl' : 'ltr');
  }
  document.addEventListener('ad9ai-lang-change',function(){ state.lang=siteLang(); applyUi(); if(box.classList.contains('open') && state.leadStep===0) defaultChips(); });
  applyUi();
  launch.addEventListener('click',openBox);
  box.querySelector('.ad9ai-assistant-close').addEventListener('click',closeBox);
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&box.classList.contains('open'))closeBox();});

  var LEAD_PROMPTS={
    en:['Step 1 of 4: What does your business sell or do?','Step 2 of 4: What is your website or shop link? If you do not have one yet, write “no website”.','Step 3 of 4: What do customers ask most often? For example delivery, returns, stock, order status, prices or documents.','Step 4 of 4: What email should AD9AI reply to? Or write “skip” and use the email button with your own address.'],
    pl:['Krok 1 z 4: Co sprzedaje lub robi Twoja firma?','Krok 2 z 4: Jaki jest link do Twojej strony lub sklepu? Jeśli jeszcze nie masz strony, wpisz „brak strony”.','Krok 3 z 4: O co klienci pytają najczęściej? Na przykład dostawa, zwroty, stan magazynowy, status zamówienia, ceny albo dokumenty.','Krok 4 z 4: Na jaki email ma odpowiedzieć AD9AI? Możesz też wpisać „pomiń” i użyć przycisku email z własnego adresu.'],
    de:['Schritt 1 von 4: Was verkauft oder macht Ihr Unternehmen?','Schritt 2 von 4: Wie lautet Ihre Website oder Ihr Shop-Link? Wenn Sie noch keine Website haben, schreiben Sie „keine Website“.','Schritt 3 von 4: Was fragen Kunden am häufigsten? Zum Beispiel Lieferung, Rückgaben, Bestand, Bestellstatus, Preise oder Dokumente.','Schritt 4 von 4: An welche E-Mail soll AD9AI antworten? Oder schreiben Sie „überspringen“.'],
    fr:['Étape 1 sur 4 : Que vend ou fait votre entreprise ?','Étape 2 sur 4 : Quel est le lien de votre site ou boutique ? Si vous n’avez pas encore de site, écrivez « pas de site ».','Étape 3 sur 4 : Que demandent le plus souvent vos clients ? Par exemple livraison, retours, stock, statut de commande, prix ou documents.','Étape 4 sur 4 : À quel email AD9AI doit-il répondre ? Ou écrivez « passer ».'],
    ar:['الخطوة 1 من 4: ماذا تبيع شركتك أو ماذا تفعل؟','الخطوة 2 من 4: ما رابط موقعك أو متجرك؟ إذا لم يكن لديك موقع بعد، اكتب «لا يوجد موقع».','الخطوة 3 من 4: ما أكثر ما يسأل عنه العملاء؟ مثل التوصيل، الإرجاع، المخزون، حالة الطلب، الأسعار أو المستندات.','الخطوة 4 من 4: إلى أي بريد يجب أن ترد AD9AI؟ أو اكتب «تخطي».']
  };
  function startLead(lang){
    state.lang=lang||state.lang||'en';
    state.leadStep=1;state.lead={};state.lastIntent='lead';
    track('assistantDemoStart');track('demoStep',1);
    setChips([]);
    var intro={pl:'Dobrze. Przygotuję zgłoszenie darmowego demo tutaj. Nic nie wyślę automatycznie — na końcu sam zdecydujesz, czy wysłać email.\n',
      de:'Gut. Ich bereite Ihre kostenlose Demo-Anfrage hier vor. Ich sende nichts automatisch — am Ende entscheiden Sie, ob Sie sie per E-Mail senden.\n',
      fr:'Bien. Je prépare votre demande de démo gratuite ici. Je n’enverrai rien automatiquement — à la fin, vous choisirez de l’envoyer par e-mail ou non.\n',
      ar:'حسنًا. سأحضّر طلب العرض التجريبي المجاني هنا. لن أرسل شيئًا تلقائيًا — في النهاية تقرر أنت إرساله بالبريد أم لا.\n'};
    return (intro[state.lang]||'Good. I will prepare your free demo request here. I will not send anything automatically — at the end, you choose whether to email it.\n')
      +(LEAD_PROMPTS[state.lang]||LEAD_PROMPTS.en)[0];
  }
  function leadAnswer(q){
    var prompts=LEAD_PROMPTS[state.lang]||LEAD_PROMPTS.en;
    var keys=['business','website','questions','email'];
    var key=keys[state.leadStep-1];
    if(key==='email' && !/^(skip|pomin|pomiń|uberspringen|überspringen|passer|تخطي)$/i.test(q.trim()) && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(q.trim())){
      var em={pl:'Ten email wygląda na niepełny. Wpisz poprawny adres albo „pomiń”.',
        de:'Diese E-Mail sieht unvollständig aus. Bitte geben Sie eine gültige E-Mail-Adresse ein oder schreiben Sie „überspringen“.',
        fr:'Cet e-mail semble incomplet. Écrivez une adresse e-mail valide ou « passer ».',
        ar:'يبدو هذا البريد غير مكتمل. اكتب عنوان بريد صحيحًا أو «تخطي».'};
      return em[state.lang]||'That email looks incomplete. Please write a valid email address or “skip”.';
    }
    state.lead[key]=q.trim();
    if(state.leadStep<4){
      state.leadStep+=1;track('demoStep',state.leadStep);
      return prompts[state.leadStep-1];
    }
    state.leadStep=0;state.lastIntent='lead_done';
    var summary='Hi AD9AI,\n\nI want a free demo assistant and the free 7-day pilot.\n\nBusiness: '+state.lead.business+'\nWebsite: '+state.lead.website+'\nCustomers ask most about: '+state.lead.questions+'\nReply email: '+state.lead.email+'\n\nPlease build my free demo and tell me the next steps.\n\nThanks!';
    setTimeout(function(){addEmailAction(summary);defaultChips();},80);
    var done={pl:['Gotowe. Oto przygotowane zgłoszenie:\n\n','\n\nKliknij przycisk poniżej, aby otworzyć email do AD9AI. Nic nie zostało jeszcze wysłane.'],
      de:['Fertig. Hier ist Ihre vorbereitete Anfrage:\n\n','\n\nNutzen Sie die Schaltfläche unten, um eine E-Mail an AD9AI zu öffnen. Es wurde noch nichts gesendet.'],
      fr:['Terminé. Voici votre demande préparée :\n\n','\n\nUtilisez le bouton ci-dessous pour ouvrir un e-mail à AD9AI. Rien n’a encore été envoyé.'],
      ar:['تم. إليك طلبك المحضّر:\n\n','\n\nاستخدم الزر أدناه لفتح بريد إلى AD9AI. لم يُرسل شيء بعد.']};
    var d=done[state.lang]||['Done. Here is your prepared request:\n\n','\n\nUse the button below to open an email to AD9AI. Nothing has been sent yet.'];
    return d[0]+summary+d[1];
  }

  function respond(q){
    if(state.leadStep>0){
      if(/^(cancel|stop|anuluj|abbruch|annuler)$/i.test(q.trim())){
        track('demoDropStep',state.leadStep);state.leadStep=0;defaultChips();
        var cx={pl:'Anulowałem przygotowanie zgłoszenia. Możesz zapytać o cenę, pilotaż albo przekazanie do człowieka.',de:'Ich habe die Vorbereitung der Demo-Anfrage abgebrochen. Sie können nach Preis, Pilotprojekt oder menschlicher Übergabe fragen.',fr:'J’ai annulé la préparation de la demande de démo. Vous pouvez demander le prix, le pilote ou le transfert humain.',ar:'ألغيت تحضير طلب العرض التجريبي. يمكنك السؤال عن السعر أو التجربة أو التحويل إلى إنسان.'};return cx[state.lang]||'I cancelled the demo request preparation. You can ask about price, the pilot or human handover.';
      }
      return leadAnswer(q);
    }
    var result=answer(q,state);
    state.lang=result.lang;state.lastIntent=result.intent;
    track('questionCategory',questionCategory(result.intent));
    if(result.intent==='start_lead') return startLead(result.lang);
    if(result.intent==='demo') setChips(chipLabels(['yes','price','pilot','handover']));
    else if(result.intent==='price') setChips(chipLabels(['demo','pilot','contract','handover']));
    else if(result.intent==='fallback'||result.intent==='gibberish') setChips(chipLabels(['demo','price','languages','handover']));
    else defaultChips();
    if(['yes prepare my demo request','tak przygotuj zgloszenie demo','ja demo anfrage vorbereiten','oui preparer ma demande de demo'].indexOf(norm(q))>-1 || q===UI.ar.chips.yes) return startLead(result.lang);
    return result.text;
  }

  function ask(text){
    var q=String(text||'').trim();if(!q)return;
    add(q,'user');input.value='';
    var typing=add('•••','bot typing');
    setTimeout(function(){
      typing.remove();
      add(respond(q),'bot');
      input.focus();
    },420);
  }
  form.addEventListener('submit',function(e){e.preventDefault();ask(input.value);});
  window.addEventListener('pagehide',function(){if(state.leadStep>0)track('demoDropStep',state.leadStep);});
})();
