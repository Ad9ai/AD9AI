/* AD9AI website assistant — built by AD9AI.
   Zero API/model fees: approved AD9AI knowledge, intent matching and human handover run in the browser.
   Chat text is not sent or stored by this script. A lead summary is sent only if the visitor chooses email. */
(function(){
  'use strict';

  var EMAIL='aatif.ad9ai@gmail.com';
  var PRICES={
    chatbot:'2,490 PLN netto + VAT setup + 749 PLN/month',
    website:'5,490 PLN netto + VAT',
    branding:'2,990 PLN netto + VAT',
    software:'5,990 PLN netto + VAT + 599 PLN/month',
    outreach:'1,990 PLN netto + VAT + 2,990 PLN/month',
    bundle:'9,990 PLN netto + VAT + 999 PLN/month'
  };

  function norm(s){
    return String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')
      .replace(/[’']/g,"'").replace(/\s+/g,' ').trim();
  }
  function tokens(s){return norm(s).split(/[^a-z0-9]+/).filter(Boolean);}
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
    return phrases.some(function(p){return s.indexOf(norm(p))>-1;});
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
  function detectLanguage(raw,s){
    if(/[\u0600-\u06ff]/.test(raw)) return 'ar';
    if(/[ąćęłńóśźż]/i.test(raw) || exactWord(s,['ile','kosztuje','cena','darmowe','darmowy','pilotaz','magazyn','hurtownia','zamowienia','czlowiek','strona','sklep','dziekuje','czesc','jak','czy','mozna','potrzebuje','pogoda','jaka','jest'])) return 'pl';
    if(exactWord(s,['preis','kosten','kostenlos','pilotprojekt','lager','grosshandel','bestellungen','mensch','danke','hallo','wie','kann','brauche','sprachen','was','der','die','das'])) return 'de';
    if(exactWord(s,['prix','cout','combien','gratuit','gratuite','entrepot','commandes','humain','merci','bonjour','comment','pouvez','langues','pilote','quel','quelle'])) return 'fr';
    return 'en';
  }
  function isGibberish(raw,s){
    var letters=s.replace(/[^a-z]/g,'');
    if(letters.length<5) return false;
    var known=['price','demo','pilot','chatbot','assistant','warehouse','order','human','language','cost','free','hello','start','contact','website','branding','software','automation','delivery','return','product','store','business','ad9ai','nine','luna','cena','kosztuje','pilotaz','magazyn','zamowienie','czlowiek','preis','kosten','lager','bestellung','prix','entrepot','commande'];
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
      hello:'Hello, I am Nine, AD9AI’s own website assistant. I was built by AD9AI for ad9ai.com.\nAsk me about the free demo, free 7-day pilot, price, languages, human handover, warehouse orders, or how to start.',
      identity:'I am Nine, AD9AI’s own website assistant. AD9AI built me for ad9ai.com to answer questions about our services, demo, pilot and prices.\nI am not presented as a generic ChatGPT-style demo. I answer from AD9AI’s approved offer and hand over to a human when I am unsure.',
      price:'Chatbot: free demo, free 7-day pilot, then from '+PRICES.chatbot+', up to 1,000 conversations/month.\n3D Website from '+PRICES.website+'.\nBranding from '+PRICES.branding+'.\nControl Software from '+PRICES.software+'.\nAI Outreach from '+PRICES.outreach+'.\nBundle website + chatbot + branding from '+PRICES.bundle+'.\nThe final quote is confirmed after the pilot summary, before anything is charged.',
      demo:'The free demo is built from your business: products or services, prices, delivery and returns rules, order questions and policies.\nYou test real answers yourself first. If it makes sense, we continue with the free 7-day pilot.\nWant me to prepare your demo request here in 4 short steps?',
      pilot:'The free 7-day pilot starts after you approve the demo. The assistant answers real customer questions for 7 days.\nAt the end you receive a summary: conversations handled, questions resolved without staff, human handovers, response time, and unanswered or incorrect responses. Then you decide. No obligation to continue.',
      languages:'AD9AI assistants can answer in English, Polish, German, French and Arabic.\nCustomers ask in their own language and receive the answer in the same language. Complex or sensitive cases go to a human.',
      handover:'Human handover is built in. If the assistant does not know, or the order is large, urgent or sensitive, it does not guess.\nIt collects the question and contact details and passes the full context to a human. For AD9AI itself, email ',
      warehouse:'For warehouses, wholesalers, agriculture and large-order businesses, AD9AI builds order-control assistants and dashboards.\nThey can answer order status, delivery, stock and document questions, collect structured order intake, and hand large or complex orders to your team immediately.',
      contact:'To start, use the contact form on ad9ai.com or email '+EMAIL+'.\nSend your website, what you sell, and the questions customers ask most. We reply with the free demo plan.\nI can also prepare that request here now.',
      timeline:'The demo is built within 1 day after we receive your website and the main questions customers ask.\nThen you test it. If you approve it, the free pilot runs for 7 days and ends with a clear summary before you decide.',
      contract:'There is no long contract. The demo and 7-day pilot are free, and the final quote is confirmed after the pilot summary before anything is charged.\nIf the assistant does not earn its keep, you stop.',
      privacy:'Please do not type passwords, payment-card details or sensitive personal data here.\nThis website assistant runs in your browser and does not send or store chat text. For a client assistant, data handling, retention and handover rules are agreed before the pilot starts.',
      integration:'We build the assistant around your website and the channels agreed for the pilot, using your products, prices, policies and order routine.\nTell us your platform and channels in the demo request and we will confirm exactly what can be connected before the pilot. I will not promise an integration we have not checked.',
      guarantee:'We do not promise guaranteed sales or savings. That would not be honest.\nThe free pilot measures real conversations, questions resolved without staff, handovers, response time and mistakes. You decide from evidence, not from a promise.',
      fit:'AD9AI is built for businesses with repeated customer or order questions and enough volume for slow replies to cost time or sales.\nIf customers rarely write and one person handles everything easily, you may not need it yet. The free demo helps you judge before paying.',
      services:'AD9AI builds AI assistants, order-control systems, control software and dashboards, 3D websites, branding and automation.\nThe assistant is the easiest first step because the free demo and free 7-day pilot prove value before a bigger project.',
      luna:'Luna Skin is a fictional demo shop on this website. It shows how an assistant answers delivery, returns, product and order questions.\nI am different: I am AD9AI’s own assistant for this website. Your real assistant would be built from your products, prices, policies and order routine.',
      sensitive:'Please do not share passwords, payment-card details or sensitive personal data in chat.\nFor anything sensitive, email '+EMAIL+' and a human will handle it.',
      thanks:'You are welcome. If you want, I can prepare your free demo request here, or you can email ',
      bye:'Goodbye. When you are ready, ask for the free demo and test AD9AI on your own business questions.',
      gibberish:'I did not understand that message, so I will not guess.\nPlease write your question in simple words, for example: “What is the price?”, “How does the free demo work?”, or “Can it answer warehouse order questions?”\nFor a human, email ',
      fallback:'I\'m restricted to AD9AI business topics, so I don\'t have permission to discuss subjects outside your business needs.\nI can help with AD9AI services, the free demo, free 7-day pilot, pricing, languages, human handover, integrations, privacy, websites, branding, control software and warehouse orders.\nFor an AD9AI business question I cannot answer, email aatif.ad9ai@gmail.com and a human will reply.'
    },
    pl:{
      hello:'Dzień dobry, jestem Nine, własny asystent AD9AI na tej stronie. Zbudowało mnie AD9AI dla ad9ai.com.\nZapytaj o darmowe demo, darmowy 7-dniowy pilotaż, cenę, języki, przekazanie do człowieka albo zamówienia magazynowe.',
      identity:'Jestem Nine, własny asystent AD9AI. AD9AI zbudowało mnie dla ad9ai.com, abym odpowiadał o usługach, demo, pilotażu i cenach.\nNie jestem ogólnym demo w stylu ChatGPT. Odpowiadam na podstawie zatwierdzonej oferty AD9AI i przekazuję sprawę człowiekowi, gdy nie jestem pewien.',
      price:'Chatbot: darmowe demo, darmowy 7-dniowy pilotaż, potem od '+PRICES.chatbot+', do 1 000 rozmów miesięcznie.\nStrona 3D od '+PRICES.website+'.\nBranding od '+PRICES.branding+'.\nOprogramowanie kontrolne od '+PRICES.software+'.\nAI Outreach od '+PRICES.outreach+'.\nPakiet strona + chatbot + branding od '+PRICES.bundle+'.\nKońcowa wycena jest potwierdzana po podsumowaniu pilotażu, zanim cokolwiek zostanie naliczone.',
      demo:'Darmowe demo budujemy na podstawie Twojej firmy: produktów lub usług, cen, zasad dostawy i zwrotów, pytań o zamówienia i regulaminów.\nNajpierw sam testujesz prawdziwe odpowiedzi. Jeśli ma to sens, przechodzimy do darmowego 7-dniowego pilotażu.\nMam przygotować zgłoszenie demo tutaj w 4 krótkich krokach?',
      pilot:'Darmowy 7-dniowy pilotaż zaczyna się po akceptacji demo. Asystent przez 7 dni odpowiada na prawdziwe pytania klientów.\nNa końcu otrzymujesz podsumowanie: obsłużone rozmowy, pytania rozwiązane bez zespołu, przekazania do człowieka, czas odpowiedzi oraz brakujące lub błędne odpowiedzi. Potem decydujesz. Bez zobowiązania.',
      languages:'Asystenci AD9AI mogą odpowiadać po angielsku, polsku, niemiecku, francusku i arabsku.\nKlient pyta w swoim języku i dostaje odpowiedź w tym samym języku. Sprawy złożone lub wrażliwe trafiają do człowieka.',
      handover:'Przekazanie do człowieka jest wbudowane. Jeśli asystent nie zna odpowiedzi albo zamówienie jest duże, pilne lub wrażliwe, nie zgaduje.\nZbiera pytanie i dane kontaktowe oraz przekazuje pełny kontekst człowiekowi. Do AD9AI napisz na ',
      warehouse:'Dla magazynów, hurtowni, rolnictwa i firm z dużymi zamówieniami AD9AI buduje asystentów kontroli zamówień i panele.\nMogą odpowiadać o statusie zamówienia, dostawie, stanie magazynowym i dokumentach, zbierać uporządkowane zgłoszenia zamówień i od razu przekazywać duże sprawy zespołowi.',
      contact:'Aby zacząć, użyj formularza na ad9ai.com albo napisz na '+EMAIL+'.\nWyślij swoją stronę, co sprzedajesz i pytania, które klienci zadają najczęściej. Odpowiemy planem darmowego demo.\nMogę też przygotować zgłoszenie tutaj.',
      timeline:'Demo budujemy w ciągu 1 dnia po otrzymaniu Twojej strony i głównych pytań klientów.\nPotem je testujesz. Po akceptacji darmowy pilotaż trwa 7 dni i kończy się jasnym podsumowaniem.',
      contract:'Nie ma długiej umowy. Demo i 7-dniowy pilotaż są darmowe, a końcowa wycena jest potwierdzana po podsumowaniu pilotażu, zanim cokolwiek zostanie naliczone.\nJeśli asystent nie zarabia na siebie, kończysz współpracę.',
      privacy:'Nie wpisuj tutaj haseł, danych karty płatniczej ani wrażliwych danych osobowych.\nTen asystent działa w przeglądarce i nie wysyła ani nie zapisuje tekstu czatu. Dla asystenta klienta zasady danych, przechowywania i przekazywania ustalamy przed pilotażem.',
      integration:'Budujemy asystenta wokół Twojej strony i kanałów ustalonych do pilotażu, na podstawie produktów, cen, zasad i obsługi zamówień.\nPodaj platformę i kanały w zgłoszeniu demo, a przed pilotażem potwierdzimy dokładnie, co można podłączyć. Nie obiecuję integracji, której nie sprawdziliśmy.',
      guarantee:'Nie obiecujemy gwarantowanej sprzedaży ani oszczędności. To nie byłoby uczciwe.\nDarmowy pilotaż mierzy prawdziwe rozmowy, pytania rozwiązane bez zespołu, przekazania, czas odpowiedzi i błędy. Decydujesz na podstawie dowodów.',
      fit:'AD9AI jest dla firm z powtarzalnymi pytaniami klientów lub zamówień i taką liczbą zgłoszeń, że wolne odpowiedzi kosztują czas albo sprzedaż.\nJeśli klienci rzadko piszą i jedna osoba łatwo ogarnia wszystko, możesz jeszcze tego nie potrzebować. Darmowe demo pomoże ocenić przed płatnością.',
      services:'AD9AI buduje asystentów AI, systemy kontroli zamówień, oprogramowanie kontrolne i panele, strony 3D, branding i automatyzację.\nAsystent jest najłatwiejszym pierwszym krokiem, bo darmowe demo i darmowy 7-dniowy pilotaż pokazują wartość przed większym projektem.',
      luna:'Luna Skin to fikcyjny sklep demonstracyjny na tej stronie. Pokazuje odpowiedzi o dostawie, zwrotach, produktach i zamówieniach.\nJa jestem inny: jestem własnym asystentem AD9AI. Twój prawdziwy asystent powstałby na podstawie Twoich produktów, cen, zasad i obsługi zamówień.',
      sensitive:'Nie udostępniaj w czacie haseł, danych karty płatniczej ani wrażliwych danych osobowych.\nW sprawach wrażliwych napisz na '+EMAIL+', a zajmie się tym człowiek.',
      thanks:'Proszę bardzo. Mogę przygotować zgłoszenie darmowego demo tutaj albo napisz na ',
      bye:'Do zobaczenia. Gdy będziesz gotowy, poproś o darmowe demo i przetestuj AD9AI na pytaniach swojej firmy.',
      gibberish:'Nie zrozumiałem tej wiadomości, więc nie będę zgadywał.\nNapisz pytanie prostymi słowami, na przykład: „Ile to kosztuje?”, „Jak działa darmowe demo?” albo „Czy odpowiada na pytania o zamówienia magazynowe?”\nAby porozmawiać z człowiekiem, napisz na ',
      fallback:'Jestem ograniczony do tematów biznesowych AD9AI, więc nie mam pozwolenia na rozmowę o sprawach spoza potrzeb Twojej firmy.\nMogę pomóc w zakresie usług AD9AI, darmowego demo, darmowego 7-dniowego pilotażu, cen, języków, przekazania do człowieka, integracji, prywatności, stron, brandingu, oprogramowania i zamówień magazynowych.\nW sprawie biznesowej AD9AI, na którą nie potrafię odpowiedzieć, napisz na aatif.ad9ai@gmail.com, a odpowie człowiek.'
    },
    de:{
      hello:'Hallo, ich bin Nine, der eigene Website-Assistent von AD9AI. AD9AI hat mich für ad9ai.com gebaut.\nFragen Sie mich zur kostenlosen Demo, zum kostenlosen 7-tägigen Pilotprojekt, zu Preisen, Sprachen, menschlicher Übergabe oder Lagerbestellungen.',
      identity:'Ich bin Nine, der eigene Website-Assistent von AD9AI. AD9AI hat mich für ad9ai.com gebaut, damit ich Fragen zu Leistungen, Demo, Pilotprojekt und Preisen beantworte.\nIch bin keine allgemeine ChatGPT-Demo. Ich antworte aus dem freigegebenen AD9AI-Angebot und übergebe an einen Menschen, wenn ich unsicher bin.',
      price:'Chatbot: kostenlose Demo, kostenloses 7-tägiges Pilotprojekt, danach ab '+PRICES.chatbot+', bis zu 1.000 Gespräche pro Monat.\n3D-Website ab '+PRICES.website+'.\nBranding ab '+PRICES.branding+'.\nKontrollsoftware ab '+PRICES.software+'.\nAI Outreach ab '+PRICES.outreach+'.\nPaket Website + Chatbot + Branding ab '+PRICES.bundle+'.\nDas endgültige Angebot wird nach der Pilot-Zusammenfassung bestätigt, bevor etwas berechnet wird.',
      demo:'Die kostenlose Demo wird aus Ihrem Unternehmen gebaut: Produkte oder Leistungen, Preise, Liefer- und Rückgaberegeln, Bestellfragen und Richtlinien.\nSie testen zuerst echte Antworten selbst. Wenn es sinnvoll ist, folgt das kostenlose 7-tägige Pilotprojekt.\nSoll ich Ihre Demo-Anfrage hier in 4 kurzen Schritten vorbereiten?',
      pilot:'Das kostenlose 7-tägige Pilotprojekt beginnt nach Ihrer Freigabe der Demo. Der Assistent beantwortet 7 Tage lang echte Kundenfragen.\nAm Ende erhalten Sie eine Zusammenfassung: bearbeitete Gespräche, ohne Team gelöste Fragen, menschliche Übergaben, Antwortzeit sowie unbeantwortete oder falsche Antworten. Dann entscheiden Sie. Ohne Verpflichtung.',
      languages:'AD9AI-Assistenten können auf Englisch, Polnisch, Deutsch, Französisch und Arabisch antworten.\nKunden fragen in ihrer Sprache und erhalten die Antwort in derselben Sprache. Komplexe oder sensible Fälle gehen an einen Menschen.',
      handover:'Die Übergabe an einen Menschen ist eingebaut. Wenn der Assistent etwas nicht weiß oder eine Bestellung groß, dringend oder sensibel ist, rät er nicht.\nEr sammelt Frage und Kontaktdaten und übergibt den vollständigen Kontext. AD9AI erreichen Sie unter ',
      warehouse:'Für Lager, Großhändler, Landwirtschaft und Unternehmen mit großen Bestellungen baut AD9AI Assistenten zur Bestellkontrolle und Dashboards.\nSie beantworten Fragen zu Bestellstatus, Lieferung, Bestand und Dokumenten, erfassen strukturierte Bestellungen und übergeben große Fälle sofort an Ihr Team.',
      contact:'Nutzen Sie das Kontaktformular auf ad9ai.com oder schreiben Sie an '+EMAIL+'.\nSenden Sie Ihre Website, was Sie verkaufen und die häufigsten Kundenfragen. Wir antworten mit dem Plan für die kostenlose Demo.',
      timeline:'Die Demo wird innerhalb von 1 Tag gebaut, nachdem wir Ihre Website und die wichtigsten Kundenfragen erhalten haben.\nDann testen Sie sie. Nach Ihrer Freigabe läuft das kostenlose Pilotprojekt 7 Tage und endet mit einer klaren Zusammenfassung.',
      contract:'Es gibt keinen langen Vertrag. Demo und 7-tägiges Pilotprojekt sind kostenlos. Das endgültige Angebot wird nach der Pilot-Zusammenfassung bestätigt, bevor etwas berechnet wird.\nWenn sich der Assistent nicht lohnt, beenden Sie ihn.',
      privacy:'Bitte geben Sie hier keine Passwörter, Kartendaten oder sensiblen personenbezogenen Daten ein.\nDieser Website-Assistent läuft im Browser und sendet oder speichert keinen Chattext. Für einen Kundenassistenten werden Daten-, Speicher- und Übergaberegeln vor dem Pilotprojekt vereinbart.',
      integration:'Wir bauen den Assistenten um Ihre Website und die für das Pilotprojekt vereinbarten Kanäle, mit Ihren Produkten, Preisen, Regeln und Bestellabläufen.\nNennen Sie Plattform und Kanäle in der Demo-Anfrage. Vor dem Pilotprojekt bestätigen wir genau, was verbunden werden kann.',
      guarantee:'Wir versprechen keine garantierten Verkäufe oder Einsparungen. Das wäre nicht ehrlich.\nDas kostenlose Pilotprojekt misst echte Gespräche, ohne Team gelöste Fragen, Übergaben, Antwortzeit und Fehler. Sie entscheiden anhand von Belegen.',
      fit:'AD9AI ist für Unternehmen mit wiederkehrenden Kunden- oder Bestellfragen und genug Volumen, dass langsame Antworten Zeit oder Umsatz kosten.\nWenn Kunden selten schreiben und eine Person alles leicht schafft, brauchen Sie es vielleicht noch nicht. Die kostenlose Demo hilft bei der Entscheidung.',
      services:'AD9AI baut KI-Assistenten, Systeme zur Bestellkontrolle, Kontrollsoftware und Dashboards, 3D-Websites, Branding und Automatisierung.\nDer Assistent ist der einfachste erste Schritt, weil kostenlose Demo und kostenloses 7-tägiges Pilotprojekt den Wert vor einem größeren Projekt zeigen.',
      luna:'Luna Skin ist ein fiktiver Demo-Shop auf dieser Website. Er zeigt Antworten zu Lieferung, Rückgaben, Produkten und Bestellungen.\nIch bin anders: Ich bin der eigene Assistent von AD9AI. Ihr echter Assistent würde aus Ihren Produkten, Preisen, Regeln und Bestellabläufen gebaut.',
      sensitive:'Bitte teilen Sie keine Passwörter, Kartendaten oder sensiblen personenbezogenen Daten im Chat.\nFür sensible Themen schreiben Sie an ',
      thanks:'Gern geschehen. Ich kann Ihre kostenlose Demo-Anfrage hier vorbereiten, oder Sie schreiben an ',
      bye:'Auf Wiedersehen. Wenn Sie bereit sind, fordern Sie die kostenlose Demo an und testen Sie AD9AI mit Ihren eigenen Geschäftsfragen.',
      gibberish:'Ich habe diese Nachricht nicht verstanden und werde nicht raten.\nBitte formulieren Sie die Frage einfach, zum Beispiel: „Was kostet es?“, „Wie funktioniert die kostenlose Demo?“ oder „Kann er Lagerbestellungen beantworten?“\nFür einen Menschen schreiben Sie an ',
      fallback:'Ich bin auf AD9AI-Geschäftsthemen beschränkt und habe keine Erlaubnis, Themen außerhalb Ihrer geschäftlichen Bedürfnisse zu besprechen.\nIch kann zu AD9AI-Leistungen, kostenloser Demo, kostenlosem 7-tägigen Pilotprojekt, Preisen, Sprachen, menschlicher Übergabe, Integrationen, Datenschutz, Websites, Branding, Kontrollsoftware und Lagerbestellungen helfen.\nFür eine AD9AI-Geschäftsfrage, die ich nicht beantworten kann, schreiben Sie an aatif.ad9ai@gmail.com.'
    },
    fr:{
      hello:'Bonjour, je suis Nine, l’assistant propre à AD9AI sur ce site. AD9AI m’a construit pour ad9ai.com.\nPosez-moi une question sur la démo gratuite, le pilote gratuit de 7 jours, les prix, les langues, le transfert à un humain ou les commandes d’entrepôt.',
      identity:'Je suis Nine, l’assistant propre à AD9AI. AD9AI m’a construit pour ad9ai.com afin de répondre sur les services, la démo, le pilote et les prix.\nJe ne suis pas une démo générique de type ChatGPT. Je réponds à partir de l’offre approuvée d’AD9AI et je transfère à un humain en cas de doute.',
      price:'Chatbot : démo gratuite, pilote gratuit de 7 jours, puis à partir de '+PRICES.chatbot+', jusqu’à 1 000 conversations par mois.\nSite 3D à partir de '+PRICES.website+'.\nBranding à partir de '+PRICES.branding+'.\nLogiciel de contrôle à partir de '+PRICES.software+'.\nAI Outreach à partir de '+PRICES.outreach+'.\nPack site + chatbot + branding à partir de '+PRICES.bundle+'.\nLe devis final est confirmé après le résumé du pilote, avant toute facturation.',
      demo:'La démo gratuite est construite à partir de votre entreprise : produits ou services, prix, règles de livraison et de retour, questions de commande et politiques.\nVous testez d’abord de vraies réponses. Si cela a du sens, nous continuons avec le pilote gratuit de 7 jours.\nVoulez-vous que je prépare votre demande de démo ici en 4 étapes courtes ?',
      pilot:'Le pilote gratuit de 7 jours commence après votre validation de la démo. L’assistant répond pendant 7 jours à de vraies questions de clients.\nÀ la fin, vous recevez un résumé : conversations traitées, questions résolues sans équipe, transferts humains, temps de réponse et réponses absentes ou incorrectes. Puis vous décidez. Sans obligation.',
      languages:'Les assistants AD9AI peuvent répondre en anglais, polonais, allemand, français et arabe.\nLe client pose sa question dans sa langue et reçoit la réponse dans la même langue. Les cas complexes ou sensibles passent à un humain.',
      handover:'Le transfert à un humain est intégré. Si l’assistant ne sait pas, ou si la commande est importante, urgente ou sensible, il ne devine pas.\nIl collecte la question et les coordonnées, puis transmet tout le contexte. Pour AD9AI, écrivez à ',
      warehouse:'Pour les entrepôts, grossistes, l’agriculture et les entreprises avec de grosses commandes, AD9AI construit des assistants de contrôle des commandes et des tableaux de bord.\nIls répondent sur le statut, la livraison, le stock et les documents, collectent des demandes structurées et transfèrent immédiatement les cas importants à votre équipe.',
      contact:'Utilisez le formulaire sur ad9ai.com ou écrivez à '+EMAIL+'.\nEnvoyez votre site, ce que vous vendez et les questions les plus fréquentes de vos clients. Nous répondrons avec le plan de démo gratuite.',
      timeline:'La démo est construite en 1 jour après réception de votre site et des principales questions de vos clients.\nVous la testez ensuite. Après validation, le pilote gratuit dure 7 jours et se termine par un résumé clair.',
      contract:'Il n’y a pas de long contrat. La démo et le pilote de 7 jours sont gratuits, et le devis final est confirmé après le résumé du pilote, avant toute facturation.\nSi l’assistant ne rapporte pas assez, vous arrêtez.',
      privacy:'Ne saisissez pas ici de mots de passe, de données de carte bancaire ou de données personnelles sensibles.\nCet assistant fonctionne dans votre navigateur et n’envoie ni ne stocke le texte du chat. Pour un assistant client, les règles de données, de conservation et de transfert sont convenues avant le pilote.',
      integration:'Nous construisons l’assistant autour de votre site et des canaux convenus pour le pilote, avec vos produits, prix, règles et processus de commande.\nIndiquez votre plateforme et vos canaux dans la demande de démo. Avant le pilote, nous confirmerons exactement ce qui peut être connecté.',
      guarantee:'Nous ne promettons ni ventes ni économies garanties. Ce ne serait pas honnête.\nLe pilote gratuit mesure de vraies conversations, les questions résolues sans équipe, les transferts, le temps de réponse et les erreurs. Vous décidez sur preuves.',
      fit:'AD9AI convient aux entreprises avec des questions clients ou de commandes répétées et un volume suffisant pour que les réponses lentes coûtent du temps ou des ventes.\nSi les clients écrivent rarement et qu’une personne gère tout facilement, vous n’en avez peut-être pas encore besoin. La démo gratuite aide à décider.',
      services:'AD9AI construit des assistants IA, des systèmes de contrôle des commandes, des logiciels de contrôle et tableaux de bord, des sites 3D, du branding et de l’automatisation.\nL’assistant est la première étape la plus simple, car la démo gratuite et le pilote gratuit de 7 jours prouvent la valeur avant un projet plus grand.',
      luna:'Luna Skin est une boutique fictive de démonstration sur ce site. Elle montre les réponses sur la livraison, les retours, les produits et les commandes.\nJe suis différent : je suis l’assistant propre à AD9AI. Votre vrai assistant serait construit à partir de vos produits, prix, règles et processus de commande.',
      sensitive:'Ne partagez pas de mots de passe, de données de carte bancaire ou de données personnelles sensibles dans le chat.\nPour tout sujet sensible, écrivez à ',
      thanks:'Avec plaisir. Je peux préparer votre demande de démo gratuite ici, ou écrivez à ',
      bye:'Au revoir. Quand vous serez prêt, demandez la démo gratuite et testez AD9AI sur les questions de votre entreprise.',
      gibberish:'Je n’ai pas compris ce message, donc je ne vais pas deviner.\nÉcrivez votre question simplement, par exemple : « Quel est le prix ? », « Comment fonctionne la démo gratuite ? » ou « Peut-il répondre aux questions de commandes d’entrepôt ? »\nPour un humain, écrivez à ',
      fallback:'Je suis limité aux sujets professionnels d’AD9AI et je n’ai pas l’autorisation de discuter de sujets en dehors de vos besoins professionnels.\nJe peux aider sur les services AD9AI, la démo gratuite, le pilote gratuit de 7 jours, les prix, les langues, le transfert humain, les intégrations, la confidentialité, les sites, le branding, les logiciels de contrôle et les commandes d’entrepôt.\nPour une question professionnelle AD9AI à laquelle je ne peux pas répondre, écrivez à aatif.ad9ai@gmail.com.'
    },
    ar:{
      hello:'مرحبًا، أنا Nine، مساعد AD9AI الخاص بهذا الموقع. بنتني AD9AI لموقع ad9ai.com.\nاسألني عن العرض التجريبي المجاني، أو التجربة المجانية لمدة 7 أيام، أو السعر، أو اللغات، أو التحويل إلى إنسان، أو طلبات المستودعات.',
      identity:'أنا Nine، مساعد AD9AI الخاص بهذا الموقع. بنتني AD9AI للإجابة عن الخدمات والعرض التجريبي والتجربة والأسعار.\nلست عرضًا عامًا من نوع ChatGPT. أجيب من عرض AD9AI المعتمد وأحوّل إلى إنسان عندما لا أكون متأكدًا.',
      price:'روبوت المحادثة: عرض تجريبي مجاني، تجربة مجانية لمدة 7 أيام، ثم بدءًا من '+PRICES.chatbot+'، حتى 1000 محادثة شهريًا.\nموقع ثلاثي الأبعاد بدءًا من '+PRICES.website+'.\nالهوية البصرية بدءًا من '+PRICES.branding+'.\nبرنامج التحكم بدءًا من '+PRICES.software+'.\nالتواصل بالذكاء الاصطناعي بدءًا من '+PRICES.outreach+'.\nحزمة الموقع + روبوت المحادثة + الهوية بدءًا من '+PRICES.bundle+'.\nيتم تأكيد السعر النهائي بعد ملخص التجربة وقبل أي دفع.',
      demo:'يتم بناء العرض التجريبي المجاني من عملك: المنتجات أو الخدمات، الأسعار، قواعد التوصيل والإرجاع، أسئلة الطلبات والسياسات.\nتختبر إجابات حقيقية بنفسك أولًا. إذا كان الأمر منطقيًا، ننتقل إلى التجربة المجانية لمدة 7 أيام.',
      pilot:'تبدأ التجربة المجانية لمدة 7 أيام بعد موافقتك على العرض التجريبي. يجيب المساعد عن أسئلة عملاء حقيقية لمدة 7 أيام.\nفي النهاية تحصل على ملخص: المحادثات المعالجة، الأسئلة التي حُلت دون الفريق، التحويلات إلى إنسان، وقت الرد، والإجابات المفقودة أو الخاطئة. ثم تقرر دون التزام.',
      languages:'يمكن لمساعدي AD9AI الإجابة بالإنجليزية والبولندية والألمانية والفرنسية والعربية.\nيسأل العميل بلغته ويحصل على الإجابة باللغة نفسها. الحالات المعقدة أو الحساسة تذهب إلى إنسان.',
      handover:'التحويل إلى إنسان مدمج. إذا لم يعرف المساعد الإجابة، أو كان الطلب كبيرًا أو عاجلًا أو حساسًا، فهو لا يخمن.\nيجمع السؤال وبيانات الاتصال ويرسل السياق الكامل إلى إنسان. للتواصل مع AD9AI اكتب إلى ',
      warehouse:'للمستودعات وتجار الجملة والزراعة والشركات ذات الطلبات الكبيرة، تبني AD9AI مساعدين للتحكم في الطلبات ولوحات متابعة.\nيمكنهم الإجابة عن حالة الطلب والتوصيل والمخزون والمستندات، وجمع طلبات منظمة، وتحويل الحالات الكبيرة فورًا إلى فريقك.',
      contact:'استخدم نموذج الاتصال على ad9ai.com أو اكتب إلى '+EMAIL+'.\nأرسل موقعك وما تبيعه والأسئلة الأكثر تكرارًا من العملاء. سنرد بخطة العرض التجريبي المجاني.',
      timeline:'يتم بناء العرض التجريبي خلال يوم واحد بعد استلام موقعك وأهم أسئلة العملاء.\nثم تختبره. بعد الموافقة تعمل التجربة المجانية 7 أيام وتنتهي بملخص واضح.',
      contract:'لا يوجد عقد طويل. العرض التجريبي وتجربة 7 أيام مجانيان، ويتم تأكيد السعر النهائي بعد ملخص التجربة وقبل أي دفع.\nإذا لم يحقق المساعد قيمة كافية، يمكنك التوقف.',
      privacy:'لا تكتب هنا كلمات المرور أو بيانات بطاقة الدفع أو بيانات شخصية حساسة.\nيعمل مساعد هذا الموقع في متصفحك ولا يرسل نص المحادثة أو يخزنه. بالنسبة لمساعد العميل، يتم الاتفاق على قواعد البيانات والاحتفاظ والتحويل قبل التجربة.',
      integration:'نبني المساعد حول موقعك والقنوات المتفق عليها للتجربة، باستخدام منتجاتك وأسعارك وقواعدك وطريقة معالجة الطلبات.\nاذكر المنصة والقنوات في طلب العرض التجريبي، وسنؤكد قبل التجربة ما يمكن ربطه بالضبط.',
      guarantee:'لا نعد بمبيعات أو وفورات مضمونة. لن يكون ذلك صادقًا.\nتقيس التجربة المجانية محادثات حقيقية، وأسئلة حُلت دون الفريق، والتحويلات، ووقت الرد، والأخطاء. تقرر بناءً على الأدلة.',
      fit:'AD9AI مناسب للشركات التي لديها أسئلة متكررة من العملاء أو الطلبات وحجم يجعل الردود البطيئة تكلف وقتًا أو مبيعات.\nإذا كان العملاء نادرًا ما يكتبون وشخص واحد يدير كل شيء بسهولة، فقد لا تحتاجه بعد. العرض التجريبي المجاني يساعدك على القرار.',
      services:'تبني AD9AI مساعدين بالذكاء الاصطناعي، وأنظمة تحكم في الطلبات، وبرامج تحكم ولوحات متابعة، ومواقع ثلاثية الأبعاد، وهوية بصرية وأتمتة.\nالمساعد هو الخطوة الأولى الأسهل لأن العرض التجريبي المجاني وتجربة 7 أيام المجانية يثبتان القيمة قبل مشروع أكبر.',
      luna:'Luna Skin متجر تجريبي خيالي على هذا الموقع. يعرض الإجابات عن التوصيل والإرجاع والمنتجات والطلبات.\nأنا مختلف: أنا مساعد AD9AI الخاص. مساعدك الحقيقي سيبنى من منتجاتك وأسعارك وقواعدك وطريقة معالجة الطلبات.',
      sensitive:'لا تشارك كلمات المرور أو بيانات بطاقة الدفع أو البيانات الشخصية الحساسة في المحادثة.\nلأي موضوع حساس اكتب إلى ',
      thanks:'على الرحب والسعة. اكتب إلى '+EMAIL+' لطلب العرض التجريبي المجاني.',
      bye:'إلى اللقاء. عندما تكون جاهزًا، اطلب العرض التجريبي المجاني واختبر AD9AI على أسئلة عملك.',
      gibberish:'لم أفهم هذه الرسالة، لذلك لن أخمن.\nاكتب سؤالك بكلمات بسيطة، مثل: «ما السعر؟» أو «كيف يعمل العرض التجريبي المجاني؟» أو «هل يجيب عن أسئلة طلبات المستودعات؟»\nللتواصل مع إنسان اكتب إلى ',
      fallback:'أنا مقيد بمواضيع عمل AD9AI، لذلك ليس لدي إذن لمناقشة مواضيع خارج احتياجات عملك.\nيمكنني المساعدة في خدمات AD9AI والعرض التجريبي المجاني وتجربة 7 أيام المجانية والأسعار واللغات والتحويل إلى إنسان والتكاملات والخصوصية والمواقع والهوية وبرامج التحكم وطلبات المستودعات.\nلأي سؤال عمل خاص بـ AD9AI لا أستطيع الإجابة عنه، اكتب إلى aatif.ad9ai@gmail.com وسيرد إنسان.'
    }
  };

  var OUT_OF_SCOPE=['weather','football','soccer','recipe','cook for me','poem','write a story','tell me a joke','homework','math problem','translate this','write code','python code','javascript code','politics','election','president','religion','medical advice','diagnose me','legal advice','stock market','crypto','bitcoin','movie recommendation','song lyrics','video game','dating advice','personal advice','news today','who won','capital of','history question','pogoda','pilka nozna','przepis','wiersz','powiedz zart','zadanie domowe','polityka','wetter','fussball','rezept','gedicht','witz','hausaufgaben','politik','meteo','recette','poeme','blague','devoirs','politique','الطقس','كرة القدم','وصفة','قصيدة','نكتة','واجب منزلي','سياسة'];
  function isOutOfScope(s){
    return OUT_OF_SCOPE.some(function(term){return s.indexOf(norm(term))>-1;});
  }

  var INTENTS=[
    ['sensitive',['password','card number','credit card','cvv','iban','haslo','karta platnicza','passwort','kreditkarte','mot de passe','carte bancaire']],
    ['identity',['who are you','your name','are you ai','chatgpt','openai','gemini','claude','generic model','من أنت','هل أنت','kim jestes','jak masz na imie','wer bist du','qui etes vous','qui es tu']],
    ['luna',['luna','fictional demo','demo bot','demo chatbot','fikcyjny','لونا']],
    ['guarantee',['guarantee','guaranteed','will it increase sales','more sales','save money','roi','gwarancja','zwiekszy sprzedaz','garantie','garanti','ضمان','مبيعات مضمونة']],
    ['privacy',['privacy','gdpr','rodo','data protection','personal data','prywatnosc','dane osobowe','datenschutz','confidentialite','donnees personnelles','الخصوصية','البيانات الشخصية']],
    ['integration',['integrate','integration','shopify','woocommerce','wordpress','whatsapp','instagram','messenger','api','crm','integracja','podlaczyc','integration','integrer','تكامل','ربط']],
    ['contract',['contract','cancel','cancellation','commitment','long term','umowa','anulowac','rezygnacja','vertrag','kundigen','contrat','annuler','عقد','إلغاء']],
    ['timeline',['how long','how fast','when ready','setup time','delivery time','jak dlugo','jak szybko','kiedy gotowe','wie lange','combien de temps','quand pret','كم يستغرق','متى يكون جاهزا']],
    ['price',['price','cost','pricing','how much','fee','monthly','setup cost','cena','koszt','ile kosztuje','ile','preis','kosten','wie viel','prix','cout','combien','السعر','التكلفة','كم يكلف']],
    ['pilot',['pilot','7 day','7-day','trial','test period','pilotaz','okres probny','pilotprojekt','pilote','essai','تجربة 7 أيام','التجربة المجانية']],
    ['demo',['free demo','demo','try it','test it','show me','darmowe demo','pokaz','kostenlose demo','demo gratuite','عرض تجريبي','العرض التجريبي المجاني']],
    ['languages',['language','languages','polish','english','german','french','arabic','jezyk','jezyki','polski','sprachen','langues','اللغات','العربية']],
    ['handover',['human','handover','person','agent','real person','talk to someone','czlowiek','przekazanie','mensch','humain','personne','إنسان','التحويل إلى إنسان']],
    ['warehouse',['warehouse','wholesale','wholesaler','agriculture','order status','stock','inventory','large order','magazyn','hurtownia','rolnictwo','zamowienia','stan magazynowy','lager','grosshandel','bestellungen','entrepot','commandes','stock','مستودع','المستودعات','طلبات كبيرة','حالة الطلب']],
    ['fit',['small business','do i need','is it for me','too small','not many customers','mala firma','czy potrzebuje','kleines unternehmen','petite entreprise','شركة صغيرة','هل أحتاج']],
    ['services',['services','what do you do','what do you build','offer','uslugi','co robicie','leistungen','services','que faites vous','خدماتكم','ماذا تقدمون']],
    ['website',['website','3d website','web design','strona internetowa','strona','webseite','site web','موقع إلكتروني']],
    ['branding',['branding','logo','brand identity','identyfikacja','marke','هوية بصرية']],
    ['software',['software','dashboard','control software','cms','panel','oprogramowanie','logiciel','برنامج التحكم']],
    ['outreach',['outreach','cold email','leads','prospecting','pozyskiwanie klientow','التواصل مع العملاء']],
    ['contact',['contact','email','start','book','call','get started','kontakt','zaczac','umowic','kontaktieren','commencer','تواصل','ابدأ']],
    ['thanks',['thank','thanks','dziekuje','danke','merci','شكرا']],
    ['bye',['bye','goodbye','see you','do zobaczenia','auf wiedersehen','au revoir','إلى اللقاء']],
    ['hello',['hello','hi','hey','good morning','czesc','dzien dobry','hallo','bonjour','salut','مرحبا','السلام عليكم']]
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

  function answer(raw,state){
    raw=String(raw||'').trim();
    var s=norm(raw);
    var lang=detectLanguage(raw,s);
    var pack=T[lang]||T.en;
    if(!raw) return {text:pack.hello,intent:'hello',lang:lang};
    if(isGibberish(raw,s)) return {text:pack.gibberish,intent:'gibberish',lang:lang};
    if(isOutOfScope(s)) return {text:pack.fallback,intent:'out_of_scope',lang:lang};

    if(state && state.lastIntent==='demo' && hasWord(s,['yes','yeah','ok','okay','sure','tak','ja','oui'])){
      return {text:'__START_LEAD__',intent:'start_lead',lang:lang};
    }
    if(hasPhrase(s,['and after that','what next','then what','i co potem','co dalej','und danach','et apres'])){
      if(state && state.lastIntent==='demo') return {text:pack.pilot,intent:'pilot',lang:lang};
      if(state && state.lastIntent==='pilot') return {text:pack.price,intent:'price',lang:lang};
      return {text:pack.demo,intent:'demo',lang:lang};
    }

    var best=null,bestScore=0;
    INTENTS.forEach(function(item){
      var intent=item[0],score=0;
      item[1].forEach(function(term){
        var t=norm(term);
        if(s.indexOf(t)>-1) score+=t.indexOf(' ')>-1?4:3;
        else if(hasWord(s,[t])) score+=2;
      });
      if(intent==='hello' && tokens(s).length>3) score=0;
      if(score>bestScore){bestScore=score;best=intent;}
    });

    if(!best || bestScore<2) return {text:pack.fallback,intent:'fallback',lang:lang};
    var svc=serviceAnswer(best,lang);
    if(svc) return {text:svc,intent:best,lang:lang};
    return {text:pack[best]||pack.fallback,intent:best,lang:lang};
  }

  if(typeof module!=='undefined' && module.exports){
    module.exports={answer:answer,detectLanguage:detectLanguage,isGibberish:isGibberish};
  }
  if(typeof document==='undefined') return;

  var style=document.createElement('style');
  style.textContent=`
  .ad9ai-assistant-launch{position:fixed;right:18px;bottom:86px;z-index:9998;border:1px solid rgba(255,255,255,.24);background:linear-gradient(135deg,#8b7cff,#5ee6a8);color:#071018;font-weight:800;border-radius:999px;padding:13px 18px;box-shadow:0 18px 45px rgba(0,0,0,.45);cursor:pointer;font:700 15px system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif}
  .ad9ai-assistant{position:fixed;right:18px;bottom:86px;z-index:9999;width:min(400px,calc(100vw - 24px));height:min(640px,calc(100vh - 110px));display:none;flex-direction:column;overflow:hidden;border-radius:22px;border:1px solid rgba(139,124,255,.5);background:rgba(8,10,28,.98);color:#f4f2ff;box-shadow:0 28px 80px rgba(0,0,0,.62);font:400 15px/1.45 system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif}
  .ad9ai-assistant.open{display:flex}.ad9ai-assistant-head{display:flex;gap:12px;align-items:center;padding:15px 16px;border-bottom:1px solid rgba(255,255,255,.12);background:linear-gradient(135deg,rgba(139,124,255,.3),rgba(94,230,168,.13))}
  .ad9ai-assistant-avatar{width:42px;height:42px;flex:0 0 42px;border-radius:50%;display:grid;place-items:center;background:radial-gradient(circle at 35% 30%,#fff,#8b7cff 45%,#160b38);color:#fff;font-weight:900;box-shadow:0 0 24px rgba(139,124,255,.65)}
  .ad9ai-assistant-head b{display:block}.ad9ai-assistant-head span{color:#c9c4ff;font-size:13px}.ad9ai-assistant-close{margin-left:auto;background:transparent;border:0;color:#fff;font-size:26px;cursor:pointer;line-height:1}
  .ad9ai-assistant-log{flex:1;overflow:auto;padding:16px;display:flex;flex-direction:column;gap:10px}.ad9ai-msg{max-width:88%;padding:11px 13px;border-radius:16px;white-space:pre-line;overflow-wrap:anywhere}.ad9ai-msg.bot{align-self:flex-start;background:rgba(139,124,255,.18);border:1px solid rgba(139,124,255,.32)}.ad9ai-msg.user{align-self:flex-end;background:#5ee6a8;color:#071018;font-weight:650}.ad9ai-msg.typing{opacity:.75;letter-spacing:2px}
  .ad9ai-assistant-action{align-self:flex-start;display:inline-block;background:#5ee6a8;color:#071018;font-weight:800;text-decoration:none;border-radius:999px;padding:10px 14px}
  .ad9ai-assistant-chips{display:flex;flex-wrap:wrap;gap:8px;padding:0 16px 12px}.ad9ai-assistant-chips button{border:1px solid rgba(255,255,255,.22);background:rgba(255,255,255,.07);color:#fff;border-radius:999px;padding:8px 11px;cursor:pointer;font:600 13px system-ui,-apple-system,Segoe UI,Roboto,Arial,sans-serif}
  .ad9ai-assistant-form{display:flex;gap:9px;padding:14px;border-top:1px solid rgba(255,255,255,.12)}.ad9ai-assistant-form input{flex:1;min-width:0;border-radius:12px;border:1px solid rgba(255,255,255,.22);background:rgba(0,0,0,.35);color:#fff;padding:12px;font-size:16px}.ad9ai-assistant-form button{border:0;border-radius:12px;background:#8b7cff;color:#fff;font-weight:800;padding:0 16px;cursor:pointer}
  .ad9ai-assistant-note{padding:0 16px 14px;color:#aaa4d8;font-size:12px;margin:0}
  @media(max-width:720px){.ad9ai-assistant-launch{right:12px;bottom:78px}.ad9ai-assistant{right:12px;left:12px;width:auto;bottom:78px;height:min(620px,calc(100vh - 96px))}}`;
  document.head.appendChild(style);

  var launch=document.createElement('button');
  launch.className='ad9ai-assistant-launch';launch.type='button';launch.textContent='Ask AD9AI';
  launch.setAttribute('aria-label','Open AD9AI assistant');
  var box=document.createElement('section');
  box.className='ad9ai-assistant';box.setAttribute('aria-label','AD9AI website assistant');
  box.innerHTML='<div class="ad9ai-assistant-head"><div class="ad9ai-assistant-avatar">9</div><div><b>Nine, AD9AI assistant</b><span>Built by AD9AI · answers from our offer</span></div><button class="ad9ai-assistant-close" type="button" aria-label="Close assistant">×</button></div><div class="ad9ai-assistant-log" role="log" aria-live="polite"></div><div class="ad9ai-assistant-chips"></div><form class="ad9ai-assistant-form"><input type="text" autocomplete="off" placeholder="Ask about price, demo, pilot..." aria-label="Ask AD9AI assistant"><button type="submit">Send</button></form><p class="ad9ai-assistant-note">AD9AI’s own website assistant. It answers from our approved offer and hands over when unsure. Chat text stays in your browser unless you choose to email us. Please do not type passwords or sensitive personal data.</p>';
  document.body.appendChild(launch);document.body.appendChild(box);

  var log=box.querySelector('.ad9ai-assistant-log');
  var chips=box.querySelector('.ad9ai-assistant-chips');
  var form=box.querySelector('form');
  var input=box.querySelector('input');
  var state={lastIntent:null,lang:'en',leadStep:0,lead:{}};

  function add(text,who){
    var d=document.createElement('div');d.className='ad9ai-msg '+who;d.textContent=text;
    log.appendChild(d);log.scrollTop=log.scrollHeight;return d;
  }
  function addEmailAction(summary){
    var a=document.createElement('a');
    a.className='ad9ai-assistant-action';
    a.href='mailto:'+EMAIL+'?subject='+encodeURIComponent('AD9AI free demo request')+'&body='+encodeURIComponent(summary);
    a.textContent='Email this demo request to AD9AI';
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
  function defaultChips(){setChips(['Free demo','Price','7-day pilot','Languages','Human handover','Warehouse orders']);}
  function openBox(){
    box.classList.add('open');launch.style.display='none';
    if(!log.children.length){add(T.en.hello,'bot');defaultChips();}
    setTimeout(function(){input.focus();},50);
  }
  function closeBox(){box.classList.remove('open');launch.style.display='';}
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
    setChips([]);
    return (state.lang==='pl'
      ? 'Dobrze. Przygotuję zgłoszenie darmowego demo tutaj. Nic nie wyślę automatycznie — na końcu sam zdecydujesz, czy wysłać email.\n'
      : 'Good. I will prepare your free demo request here. I will not send anything automatically — at the end, you choose whether to email it.\n')
      +(LEAD_PROMPTS[state.lang]||LEAD_PROMPTS.en)[0];
  }
  function leadAnswer(q){
    var prompts=LEAD_PROMPTS[state.lang]||LEAD_PROMPTS.en;
    var keys=['business','website','questions','email'];
    var key=keys[state.leadStep-1];
    if(key==='email' && !/^(skip|pomin|pomiń|uberspringen|überspringen|passer|تخطي)$/i.test(q.trim()) && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(q.trim())){
      return state.lang==='pl'
        ? 'Ten email wygląda na niepełny. Wpisz poprawny adres albo „pomiń”.'
        : 'That email looks incomplete. Please write a valid email address or “skip”.';
    }
    state.lead[key]=q.trim();
    if(state.leadStep<4){
      state.leadStep+=1;
      return prompts[state.leadStep-1];
    }
    state.leadStep=0;state.lastIntent='lead_done';
    var summary='Hi AD9AI,\n\nI want a free demo assistant and the free 7-day pilot.\n\nBusiness: '+state.lead.business+'\nWebsite: '+state.lead.website+'\nCustomers ask most about: '+state.lead.questions+'\nReply email: '+state.lead.email+'\n\nPlease build my free demo and tell me the next steps.\n\nThanks!';
    setTimeout(function(){addEmailAction(summary);defaultChips();},80);
    return (state.lang==='pl'
      ? 'Gotowe. Oto przygotowane zgłoszenie:\n\n'
      : 'Done. Here is your prepared request:\n\n')+summary+
      (state.lang==='pl'
        ? '\n\nKliknij przycisk poniżej, aby otworzyć email do AD9AI. Nic nie zostało jeszcze wysłane.'
        : '\n\nUse the button below to open an email to AD9AI. Nothing has been sent yet.');
  }

  function respond(q){
    if(state.leadStep>0){
      if(/^(cancel|stop|anuluj|abbruch|annuler)$/i.test(q.trim())){
        state.leadStep=0;defaultChips();
        return state.lang==='pl'?'Anulowałem przygotowanie zgłoszenia. Możesz zapytać o cenę, pilotaż albo przekazanie do człowieka.':'I cancelled the demo request preparation. You can ask about price, the pilot or human handover.';
      }
      return leadAnswer(q);
    }
    var result=answer(q,state);
    state.lang=result.lang;state.lastIntent=result.intent;
    if(result.intent==='start_lead') return startLead(result.lang);
    if(result.intent==='demo') setChips(['Yes, prepare my demo request','Price','7-day pilot','Human handover']);
    else if(result.intent==='price') setChips(['Free demo','7-day pilot','Contract','Human handover']);
    else if(result.intent==='fallback'||result.intent==='gibberish') setChips(['Free demo','Price','Languages','Human handover']);
    else defaultChips();
    if(norm(q)==='yes prepare my demo request') return startLead(result.lang);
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
})();
