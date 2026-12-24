import type { ArticleContent } from '../articles/types';

/**
 * Sri Lanka budget travel guide (pageId: guideBudget).
 * English is the full BaseArticle; other locales overlay text by index.
 */
export const BUDGET_GUIDE: ArticleContent = {
  en: {
    h1: 'Sri Lanka Budget Travel Guide: Realistic Costs for a Private Trip',
    lead: 'Sri Lanka remains one of Asia’s better value destinations, but “cheap” depends entirely on how you travel: a private driver guided round tour sits in a different cost bracket from backpacker buses, and knowing where money actually goes helps you plan without unpleasant surprises.',
    heroImage: 'assets/img/mainpage/4.webp',
    heroAlt: 'Budget travel planning notes and map for a Sri Lanka trip',
    sections: [
      {
        id: 'dailyCosts',
        title: 'What a day in Sri Lanka really costs',
        body: 'A mid range private trip typically lands around USD 80 to 150 per person per day when accommodation, meals, a shared private driver and main entrance fees are averaged across a week. Budget travellers eating local and staying in simple guesthouses can keep food and lodging under USD 40 to 50 a day, but transport and park tickets still add up.\n\nLuxury lodge stays, spa hotels in the hill country and exclusive safari camps push daily totals well above USD 250. The useful figure is not a single “average” but the mix of transport style, hotel standard and how many ticketed sites you visit.',
      },
      {
        id: 'transportCosts',
        title: 'Transport: the line item that reshapes the budget',
        body: 'Public buses and trains are inexpensive, but they consume time and limit how much of the island you can see comfortably in a week. A private air conditioned car with an English speaking chauffeur guide costs more per day, yet often works out sensibly when split between two to four people and when you factor in door to door timing, flexible stops and no luggage hassle.\n\nFuel, driver meals and overnight driver lodging are usually built into a tour quotation; confirm what is included so you are not comparing a “car only” rate with a full guided package.',
      },
      {
        id: 'foodLodging',
        title: 'Food and accommodation ranges',
        body: 'A filling rice and curry lunch at a local place often costs a few dollars; tourist restaurants in Galle, Ella and beach towns charge more, especially for seafood and Western dishes. Breakfast is frequently included in guesthouse and hotel rates.\n\nClean double rooms start very affordably outside peak season; boutique villas and heritage hotels in Galle Fort or tea country estates sit at the other end. December to March on the south and west coasts is when prices rise fastest. Book early or shift dates if flexibility exists.',
      },
      {
        id: 'ticketsFees',
        title: 'Entrance fees and experiences that add up',
        body: 'Foreign visitor tickets at Sigiriya, the Temple of the Tooth, Dambulla’s caves and major national parks are priced separately from local rates and are among the more noticeable cash outlays on a cultural or wildlife itinerary. Yala and similar safari parks also involve jeep hire on top of the park fee.\n\nWhale watching, cookery classes, train seat reservations on the scenic hill country line and optional activities should be listed in your trip budget so the daily average stays honest.',
      },
      {
        id: 'moneyTips',
        title: 'Cash, cards and practical money tips',
        body: 'ATMs are widespread in towns and tourist areas; smaller villages and some rural hotels still prefer cash in Sri Lankan rupees. Major cards work at many hotels and larger restaurants, but smaller eateries and tip boxes often do not.\n\nExchange rates for pounds, euros and dollars against the rupee change daily, so check a live rate before you travel. We quote your private tour clearly in advance. Carry a mix of cash and card, keep a small float for tips and temple donations, and avoid exchanging large amounts at the worst airport rates if you can wait for a bank or reputable exchanger in Colombo or Negombo.',
      },
      {
        id: 'valueChoices',
        title: 'Where spending more (or less) actually helps',
        body: 'Spending on a reliable private driver and mid range hotels with good reviews usually improves the trip more than upgrading every meal. Cutting corners on safari jeep quality or rushing UNESCO sites to save a day often costs more in disappointment than it saves in cash.\n\nShoulder season travel, sharing a vehicle among three or four, and combining nearby sights in one day (Sigiriya with Dambulla, for example) are the cleanest ways to protect value without stripping the itinerary bare.',
      },
    ],
    faq: [
      {
        q: 'Is Sri Lanka expensive for tourists?',
        a: 'It is mid range by South Asian standards: local food and simple lodging are inexpensive, while foreign entrance fees, private transport and peak season beach hotels raise the total. A clear itinerary quotation avoids most sticker shock.',
      },
      {
        q: 'How much cash should I bring to Sri Lanka?',
        a: 'Many travellers withdraw rupees from ATMs as needed and keep a modest USD or card backup. Plan cash for tips, small restaurants, markets and some entrance counters; hotels often take cards.',
      },
      {
        q: 'Is a private driver worth the cost on a budget?',
        a: 'For couples or small groups covering several regions in one week, a shared private car often costs less per person than the time and taxi hops of public transport, while giving far more flexibility.',
      },
      {
        q: 'What is the biggest unexpected cost on a Sri Lanka trip?',
        a: 'Entrance fees for foreigners at major cultural sites and national parks, plus safari jeep hire, are the costs visitors most often underestimate when they only budget for hotels and meals.',
      },
      {
        q: 'When are hotels cheapest in Sri Lanka?',
        a: 'Outside December to March on the south and west coasts, and away from major holidays, rates soften. East coast peak timing differs, so match your beach region to the season for better value.',
      },
      {
        q: 'What currency do I pay in on a Sri Lanka tour?',
        a: 'Pay everyday costs in Sri Lankan rupees. Exchange rates move daily, so check a live rate before you travel. We quote your private tour clearly in advance with inclusions listed.',
      },
      {
        q: 'How can I get an exact price for a private Sri Lanka tour?',
        a: 'Send your dates, group size and hotel style and our local team replies with a free itemised quote. You book directly with us, so there are no middlemen and the inclusions are listed clearly before you pay.',
      },
    ],
    ctaTitle: 'Get a clear quote for your dates',
    ctaBody: 'Tell us your travel window, group size and pace and we will outline a private itinerary with transparent inclusions so you know what you are paying for before you book. Book direct with our local team: free quote, English speaking chauffeur guide, no middlemen.',
    ctaLabel: 'Get a free quote',
    relatedTours: [
      { pageId: 'tour5', label: '5 Day Sri Lanka Tour' },
      { pageId: 'tour7', label: '7 Day Sri Lanka Private Tour' },
      { pageId: 'tours', label: 'All Sri Lanka private tour packages' },
    ],
    relatedDestinations: [
      { pageId: 'destElla', label: 'Ella' },
      { pageId: 'destGalle', label: 'Galle' },
    ],
    relatedGuides: [
      { pageId: 'guidePrivateDriver', label: 'Private Driver Guide' },
      { pageId: 'guideFood', label: 'Sri Lanka Food Guide' },
    ],
  },

  de: {
    h1: 'Sri Lanka Reisekosten: Was eine private Rundreise wirklich kostet',
    lead: 'Sri Lanka gehört weiter zu den preiswerteren Reisezielen Asiens, aber „günstig“ hängt ganz davon ab, wie Sie reisen. Eine private Rundreise mit Fahrer liegt in einer anderen Preisklasse als Rucksackreisen mit dem Bus. Wer weiß, wohin das Geld wirklich fließt, plant ohne unangenehme Überraschungen. Hier finden Sie realistische Kosten für Unterkunft, Essen, Eintritte und Transport.',
    heroAlt: 'Landschaft in Sri Lanka für die Planung von Reisekosten und Budget',
    sections: [
      {
        title: 'Was ein Tag in Sri Lanka wirklich kostet',
        body: 'Eine private Reise der mittleren Preisklasse liegt über eine Woche gerechnet meist bei etwa 80 bis 150 USD pro Person und Tag, wenn Unterkunft, Essen, ein geteilter Privatfahrer und die wichtigsten Eintritte zusammenkommen. Wer einfach und lokal isst und in schlichten Gästehäusern schläft, kann Essen und Unterkunft bei 40 bis 50 USD pro Tag halten. Transport und Parktickets kommen aber noch dazu.\n\nLuxuslodges, Spa Hotels im Hochland und exklusive Safaricamps treiben die Tagessumme deutlich über 250 USD. Wichtig ist nicht ein einzelner Durchschnittswert, sondern die Mischung aus Transportart, Hotelstandard und der Zahl der Sehenswürdigkeiten mit Eintritt.',
      },
      {
        title: 'Transport: der Posten, der das Budget bestimmt',
        body: 'Öffentliche Busse und Züge sind günstig, kosten aber Zeit und begrenzen, wie viel von der Insel Sie in einer Woche entspannt sehen. Ein privates klimatisiertes Auto mit englischsprachigem Fahrer und Guide kostet pro Tag mehr. Es rechnet sich aber oft, wenn zwei bis vier Personen teilen und Sie die Fahrt von Tür zu Tür, flexible Stopps und das Wegfallen der Gepäckschlepperei einrechnen.\n\nKraftstoff, Mahlzeiten des Fahrers und seine Übernachtungen sind in der Regel im Angebot enthalten. Klären Sie, was dabei ist, damit Sie keinen reinen Fahrzeugpreis mit einem vollständigen Paket mit Guide vergleichen.',
      },
      {
        title: 'Essen und Unterkunft',
        body: 'Ein sättigendes Mittagessen mit Reis und Curry kostet in lokalen Lokalen oft nur wenige Dollar. Touristenrestaurants in Galle, Ella und den Strandorten verlangen mehr, besonders für Meeresfrüchte und westliche Gerichte. Das Frühstück ist in Gästehäusern und Hotels häufig im Preis enthalten.\n\nSaubere Doppelzimmer sind außerhalb der Hochsaison sehr günstig. Boutique Villen und Heritage Hotels im Galle Fort oder auf Teeplantagen liegen am anderen Ende. Von Dezember bis März steigen die Preise an der Süd und Westküste am schnellsten. Buchen Sie früh oder verschieben Sie Ihre Reisedaten, wenn Sie flexibel sind.',
      },
      {
        title: 'Eintritte und Erlebnisse, die sich summieren',
        body: 'Die Tickets für ausländische Besucher bei Sigiriya, im Zahntempel, in den Höhlen von Dambulla und in den großen Nationalparks sind getrennt von den Preisen für Einheimische kalkuliert und gehören auf einer Kultur oder Tierreise zu den spürbareren Ausgaben. In Yala und ähnlichen Safariparks kommt zur Parkgebühr noch die Miete des Jeeps dazu.\n\nWalbeobachtung, Kochkurse, Sitzplatzreservierungen im Panoramazug durchs Hochland und optionale Aktivitäten sollten in Ihrem Reisebudget stehen, damit der Tagesdurchschnitt ehrlich bleibt.',
      },
      {
        title: 'Bargeld, Karten und praktische Geldtipps',
        body: 'Geldautomaten gibt es in Städten und Touristengebieten reichlich. Kleinere Dörfer und manche Hotels auf dem Land bevorzugen weiter Bargeld in Sri Lanka Rupien. Gängige Karten funktionieren in vielen Hotels und größeren Restaurants, bei kleinen Lokalen und in Trinkgeldboxen oft nicht.\n\nDie Wechselkurse von Euro, Pfund und Dollar zur Rupie ändern sich täglich, prüfen Sie deshalb vor der Reise einen aktuellen Kurs. Wir nennen Ihnen den Preis Ihrer privaten Rundreise vorab klar. Nehmen Sie eine Mischung aus Bargeld und Karte mit, halten Sie etwas Kleingeld für Trinkgelder und Tempelspenden bereit und tauschen Sie nicht große Beträge zum schlechtesten Kurs am Flughafen, wenn Sie bis zu einer Bank oder einer seriösen Wechselstube in Colombo oder Negombo warten können.',
      },
      {
        title: 'Wo mehr (oder weniger) Geld wirklich hilft',
        body: 'Geld für einen zuverlässigen Privatfahrer und gut bewertete Hotels der mittleren Klasse verbessert die Reise meist mehr, als jede Mahlzeit aufzuwerten. An der Qualität des Safarijeeps zu sparen oder die UNESCO Stätten zu hetzen, um einen Tag zu sparen, kostet oft mehr Enttäuschung, als es Geld bringt.\n\nReisen in der Nebensaison, ein Fahrzeug für drei oder vier Personen und das Verbinden nahe beieinander liegender Ziele an einem Tag (Sigiriya mit Dambulla zum Beispiel) sind die sichersten Wege, den Wert zu schützen, ohne die Reise auszudünnen.',
      },
    ],
    faq: [
      {
        q: 'Ist Sri Lanka für Touristen teuer?',
        a: 'Gemessen an Südasien liegt es im mittleren Bereich. Lokales Essen und einfache Unterkünfte sind günstig, während Eintritte für Ausländer, privater Transport und Strandhotels in der Hochsaison die Summe erhöhen. Ein klares Angebot für die Rundreise vermeidet die meisten bösen Überraschungen.',
      },
      {
        q: 'Wie viel Bargeld sollte ich nach Sri Lanka mitnehmen?',
        a: 'Viele Reisende heben Rupien nach Bedarf am Geldautomaten ab und haben eine kleine Reserve in USD oder eine Karte als Absicherung. Planen Sie Bargeld für Trinkgelder, kleine Restaurants, Märkte und einige Kassen bei Sehenswürdigkeiten ein. Hotels nehmen oft Karten.',
      },
      {
        q: 'Lohnt sich ein privater Fahrer bei kleinem Budget?',
        a: 'Für Paare oder kleine Gruppen, die in einer Woche mehrere Regionen sehen wollen, kostet ein geteiltes Privatauto pro Person oft weniger als die Zeit und die Taxifahrten im öffentlichen Verkehr, und es bietet deutlich mehr Flexibilität.',
      },
      {
        q: 'Was ist der größte unerwartete Kostenpunkt auf einer Sri Lanka Reise?',
        a: 'Eintritte für Ausländer an den großen Kulturstätten und in den Nationalparks sowie die Miete des Safarijeeps. Besucher unterschätzen sie am häufigsten, wenn sie nur Hotels und Essen einplanen.',
      },
      {
        q: 'Wann sind die Hotels in Sri Lanka am günstigsten?',
        a: 'Außerhalb von Dezember bis März an der Süd und Westküste und abseits großer Feiertage sinken die Preise. Die Hochsaison der Ostküste liegt anders. Wählen Sie die Strandregion passend zur Jahreszeit, dann bekommen Sie mehr für Ihr Geld.',
      },
      {
        q: 'In welcher Währung zahle ich auf einer Sri Lanka Rundreise?',
        a: 'Alltägliche Ausgaben zahlen Sie in Sri Lanka Rupien. Die Wechselkurse schwanken täglich, prüfen Sie daher vor der Reise einen aktuellen Kurs. Wir nennen Ihnen den Preis Ihrer privaten Rundreise vorab klar, mit aufgelisteten Leistungen.',
      },
      {
        q: 'Wie bekomme ich einen genauen Preis für eine private Sri Lanka Rundreise?',
        a: 'Schicken Sie Reisedaten, Gruppengröße und gewünschten Hotelstandard, und unser lokales Team antwortet mit einem kostenlosen Angebot mit allen Posten. Sie buchen direkt bei uns, es gibt keine Zwischenhändler, und die Leistungen stehen vor der Zahlung klar fest.',
      },
    ],
    ctaTitle: 'Ein klares Angebot für Ihre Reisedaten',
    ctaBody: 'Nennen Sie uns Ihren Reisezeitraum, die Gruppengröße und das gewünschte Tempo, und wir entwerfen eine private Rundreise mit transparenten Leistungen, damit Sie vor der Buchung wissen, was Sie bezahlen. Buchen Sie direkt bei unserem lokalen Team: kostenloses Angebot, Fahrer und Guide in einem, keine Zwischenhändler.',
    ctaLabel: 'Kostenloses Angebot anfordern',
    relatedTours: [
      { pageId: 'tour5', label: '5 Tage Sri Lanka Rundreise' },
      { pageId: 'tour7', label: '7 Tage Sri Lanka Rundreise' },
      { pageId: 'tours', label: 'Alle privaten Sri Lanka Rundreisen' },
    ],
    relatedDestinations: [
      { pageId: 'destElla', label: 'Ella' },
      { pageId: 'destGalle', label: 'Galle' },
    ],
    relatedGuides: [
      { pageId: 'guidePrivateDriver', label: 'Privater Fahrer in Sri Lanka' },
      { pageId: 'guideFood', label: 'Sri Lanka Essen und Küche' },
    ],
  },

  fr: {
    h1: 'Budget voyage au Sri Lanka : coûts réalistes pour un séjour privé',
    lead: 'Le Sri Lanka reste l’une des destinations d’Asie au meilleur rapport qualité prix, mais « pas cher » dépend entièrement de votre façon de voyager. Un circuit privé avec chauffeur guide n’est pas dans la même catégorie qu’un voyage en bus de routard, et savoir où va l’argent aide à planifier sans mauvaise surprise.',
    heroAlt: 'Voyageurs en circuit privé au Sri Lanka pour un voyage au budget maîtrisé',
    sections: [
      {
        title: 'Ce que coûte vraiment une journée au Sri Lanka',
        body: 'Un voyage privé de gamme moyenne se situe en général autour de 80 à 150 dollars US par personne et par jour, une fois répartis sur une semaine l’hébergement, les repas, un chauffeur privé partagé et les principaux droits d’entrée. Les voyageurs à petit budget qui mangent local et dorment en maison d’hôtes simple peuvent garder repas et logement sous 40 à 50 dollars par jour, mais le transport et les billets de parcs s’additionnent quand même.\n\nLes lodges de luxe, les hôtels spa des hautes terres et les camps de safari exclusifs font monter le total quotidien bien au dessus de 250 dollars. Le bon repère n’est pas une moyenne unique, mais le mélange entre mode de transport, standing des hôtels et nombre de sites payants visités.',
      },
      {
        title: 'Le transport : le poste qui change tout le budget',
        body: 'Les bus et trains publics sont bon marché, mais ils prennent du temps et limitent ce que l’on peut voir confortablement en une semaine. Une voiture privée climatisée avec chauffeur guide anglophone coûte plus cher par jour, mais revient souvent à un prix raisonnable quand elle est partagée entre deux et quatre personnes, compte tenu du trajet de porte à porte, des arrêts flexibles et des bagages sans souci.\n\nLe carburant, les repas du chauffeur et son hébergement de nuit sont généralement inclus dans un devis de circuit. Vérifiez ce qui est compris pour ne pas comparer un tarif « voiture seule » avec un forfait guidé complet.',
      },
      {
        title: 'Repas et hébergement : les fourchettes',
        body: 'Un copieux déjeuner riz et curry dans un restaurant local coûte souvent quelques dollars. Les restaurants pour touristes de Galle, d’Ella et des stations balnéaires sont plus chers, surtout pour les fruits de mer et les plats occidentaux. Le petit déjeuner est souvent inclus dans les tarifs des maisons d’hôtes et des hôtels.\n\nLes chambres doubles propres démarrent à des prix très abordables hors haute saison. Les villas de charme et les hôtels de caractère à Galle Fort ou dans les domaines de thé se situent à l’autre bout de l’échelle. De décembre à mars sur les côtes sud et ouest, les prix montent le plus vite. Réservez tôt ou décalez vos dates si vous êtes flexible.',
      },
      {
        title: 'Droits d’entrée et expériences qui s’additionnent',
        body: 'Les billets pour étrangers à Sigiriya, au temple de la Dent, aux grottes de Dambulla et dans les grands parcs nationaux sont fixés séparément des tarifs locaux et comptent parmi les dépenses les plus visibles d’un itinéraire culturel ou animalier. À Yala et dans les parcs de safari similaires, la location de jeep s’ajoute au droit d’entrée du parc.\n\nL’observation des baleines, les cours de cuisine, la réservation de places dans le train panoramique des hautes terres et les activités optionnelles doivent figurer dans votre budget pour que la moyenne quotidienne reste honnête.',
      },
      {
        title: 'Argent liquide, cartes et conseils pratiques',
        body: 'Les distributeurs sont répandus dans les villes et les zones touristiques. Les petits villages et certains hôtels ruraux préfèrent encore l’argent liquide en roupies srilankaises. Les grandes cartes fonctionnent dans de nombreux hôtels et grands restaurants, mais pas dans les petites gargotes ni pour les pourboires.\n\nLes taux de change de l’euro et du dollar contre la roupie varient chaque jour : vérifiez un taux en direct avant le départ. Nous annonçons clairement votre circuit privé à l’avance. Emportez un mélange d’espèces et de carte, gardez un peu de monnaie pour les pourboires et les dons dans les temples, et évitez de changer de grosses sommes aux pires taux de l’aéroport si vous pouvez attendre une banque ou un bureau de change sérieux à Colombo ou Negombo.',
      },
      {
        title: 'Où dépenser plus (ou moins) fait vraiment la différence',
        body: 'Investir dans un chauffeur privé fiable et des hôtels de gamme moyenne bien notés améliore généralement plus le voyage que monter en gamme à chaque repas. Rogner sur la qualité de la jeep de safari ou bâcler les sites UNESCO pour gagner une journée coûte souvent plus en déception que ce que l’on économise.\n\nVoyager en intersaison, partager un véhicule à trois ou quatre, et regrouper des sites proches dans la même journée (Sigiriya avec Dambulla, par exemple) sont les moyens les plus propres de protéger la valeur sans dépouiller l’itinéraire.',
      },
    ],
    faq: [
      {
        q: 'Le Sri Lanka est cher pour les touristes ?',
        a: 'Il est de gamme moyenne pour l’Asie du Sud : la cuisine locale et l’hébergement simple sont bon marché, tandis que les droits d’entrée pour étrangers, le transport privé et les hôtels de plage en haute saison font monter le total. Un devis d’itinéraire clair évite la plupart des mauvaises surprises.',
      },
      {
        q: 'Combien d’argent liquide emporter au Sri Lanka ?',
        a: 'Beaucoup de voyageurs retirent des roupies aux distributeurs au fur et à mesure et gardent un peu de dollars ou une carte en secours. Prévoyez des espèces pour les pourboires, les petits restaurants, les marchés et certains guichets d’entrée. Les hôtels acceptent souvent les cartes.',
      },
      {
        q: 'Un chauffeur privé vaut il le coût avec un petit budget ?',
        a: 'Pour des couples ou de petits groupes qui couvrent plusieurs régions en une semaine, une voiture privée partagée revient souvent moins cher par personne que le temps perdu et les trajets en taxi avec les transports publics, tout en offrant bien plus de flexibilité.',
      },
      {
        q: 'Quelle est la plus grosse dépense imprévue lors d’un voyage au Sri Lanka ?',
        a: 'Les droits d’entrée pour étrangers sur les grands sites culturels et dans les parcs nationaux, ainsi que la location de jeep de safari, sont les coûts que les voyageurs sous estiment le plus souvent quand ils ne budgètent que les hôtels et les repas.',
      },
      {
        q: 'Quand les hôtels sont ils les moins chers au Sri Lanka ?',
        a: 'En dehors de la période de décembre à mars sur les côtes sud et ouest, et loin des grands jours fériés, les tarifs baissent. La haute saison de la côte est est différente : choisissez votre région de plage selon la saison pour un meilleur rapport qualité prix.',
      },
      {
        q: 'En quelle monnaie payer pendant un circuit au Sri Lanka ?',
        a: 'Payez les dépenses courantes en roupies srilankaises. Les taux de change varient chaque jour : vérifiez un taux en direct avant de partir. Nous annonçons clairement votre circuit privé à l’avance, avec la liste de ce qui est inclus.',
      },
      {
        q: 'Comment obtenir un prix exact pour un circuit privé au Sri Lanka ?',
        a: 'Envoyez vos dates, la taille du groupe et le standing d’hôtel souhaité : notre équipe locale répond par un devis détaillé gratuit. Vous réservez en direct avec nous, donc sans intermédiaire, et le contenu est indiqué clairement avant de payer.',
      },
    ],
    ctaTitle: 'Obtenez un devis clair pour vos dates',
    ctaBody: 'Indiquez votre période, la taille du groupe et votre rythme : nous établissons un itinéraire privé avec des prestations transparentes pour que vous sachiez ce que vous payez avant de réserver. Réservez en direct avec notre équipe locale : devis gratuit, chauffeur guide anglophone, sans intermédiaire.',
    ctaLabel: 'Demander un devis gratuit',
    relatedTours: [
      { pageId: 'tour5', label: 'Circuit de 5 jours au Sri Lanka' },
      { pageId: 'tour7', label: 'Circuit de 7 jours au Sri Lanka' },
      { pageId: 'tours', label: 'Tous nos circuits privés au Sri Lanka' },
    ],
    relatedDestinations: [
      { pageId: 'destElla', label: 'Ella' },
      { pageId: 'destGalle', label: 'Galle' },
    ],
    relatedGuides: [
      { pageId: 'guidePrivateDriver', label: 'Chauffeur privé au Sri Lanka' },
      { pageId: 'guideFood', label: 'Cuisine du Sri Lanka' },
    ],
  },

  it: {
    h1: 'Budget per un viaggio in Sri Lanka: costi realistici per un viaggio privato',
    lead: 'Lo Sri Lanka resta una delle destinazioni asiatiche con il miglior rapporto qualità prezzo, ma “economico” dipende interamente da come si viaggia. Un tour privato con autista guida non sta nella stessa fascia di un viaggio in autobus da zaino in spalla, e sapere dove vanno i soldi aiuta a pianificare senza brutte sorprese.',
    heroAlt: 'Viaggiatori in tour privato in Sri Lanka con un budget sotto controllo',
    sections: [
      {
        title: 'Quanto costa davvero una giornata in Sri Lanka',
        body: 'Un viaggio privato di fascia media si colloca di solito attorno a 80 o 150 dollari USA a persona al giorno, ripartendo su una settimana alloggio, pasti, autista privato condiviso e principali biglietti d’ingresso. I viaggiatori con budget ridotto che mangiano locale e dormono in semplici guesthouse possono tenere cibo e alloggio sotto 40 o 50 dollari al giorno, ma trasporti e biglietti dei parchi si sommano comunque.\n\nLodge di lusso, hotel con spa negli altopiani e campi safari esclusivi portano il totale giornaliero ben oltre 250 dollari. Il riferimento utile non è una media unica, ma la combinazione tra tipo di trasporto, livello degli hotel e numero di siti a pagamento visitati.',
      },
      {
        title: 'Il trasporto: la voce che cambia tutto il budget',
        body: 'Autobus e treni pubblici costano poco, ma richiedono tempo e limitano quanto dell’isola si riesce a vedere comodamente in una settimana. Un’auto privata con aria condizionata e autista guida che parla inglese costa di più al giorno, ma risulta spesso ragionevole se divisa tra due e quattro persone, considerando trasferimenti da porta a porta, soste flessibili e bagagli senza pensieri.\n\nCarburante, pasti dell’autista e il suo alloggio notturno sono di solito compresi nel preventivo del tour. Verificate cosa è incluso per non confrontare una tariffa “solo auto” con un pacchetto guidato completo.',
      },
      {
        title: 'Pasti e alloggio: le fasce di prezzo',
        body: 'Un abbondante pranzo riso e curry in un locale costa spesso pochi dollari. I ristoranti per turisti a Galle, Ella e nelle località di mare costano di più, soprattutto per pesce e piatti occidentali. La colazione è spesso inclusa nelle tariffe di guesthouse e hotel.\n\nLe camere doppie pulite partono da prezzi molto accessibili fuori stagione. Ville di charme e hotel storici a Galle Fort o nelle tenute del tè stanno all’altro estremo. Da dicembre a marzo sulle coste sud e ovest i prezzi salgono più in fretta. Prenotate presto o spostate le date se siete flessibili.',
      },
      {
        title: 'Biglietti d’ingresso ed esperienze che si sommano',
        body: 'I biglietti per stranieri a Sigiriya, al Tempio del Dente, alle grotte di Dambulla e nei grandi parchi nazionali hanno un prezzo separato rispetto alle tariffe locali e sono tra le spese più evidenti di un itinerario culturale o naturalistico. A Yala e nei parchi simili si aggiunge il noleggio della jeep al biglietto del parco.\n\nAvvistamento delle balene, corsi di cucina, prenotazione dei posti sul treno panoramico degli altopiani e attività facoltative vanno inseriti nel budget perché la media giornaliera resti onesta.',
      },
      {
        title: 'Contanti, carte e consigli pratici sul denaro',
        body: 'I bancomat sono diffusi nelle città e nelle zone turistiche. I villaggi più piccoli e alcuni hotel rurali preferiscono ancora i contanti in rupie singalesi. Le principali carte funzionano in molti hotel e grandi ristoranti, ma non nei piccoli locali né per le mance.\n\nI cambi di euro e dollaro contro la rupia variano ogni giorno: controllate un cambio in tempo reale prima di partire. Vi comunichiamo chiaramente in anticipo il prezzo del tour privato. Portate un mix di contanti e carta, tenete un po’ di spiccioli per mance e offerte nei templi, ed evitate di cambiare grosse somme ai cambi peggiori dell’aeroporto se potete aspettare una banca o un cambiavalute affidabile a Colombo o Negombo.',
      },
      {
        title: 'Dove spendere di più (o di meno) fa davvero la differenza',
        body: 'Investire in un autista privato affidabile e hotel di fascia media ben recensiti migliora di solito il viaggio più che alzare il livello di ogni pasto. Risparmiare sulla qualità della jeep da safari o correre nei siti UNESCO per guadagnare un giorno costa spesso più in delusione di quanto si risparmi.\n\nViaggiare in bassa stagione, condividere il veicolo in tre o quattro e abbinare siti vicini nello stesso giorno (Sigiriya con Dambulla, per esempio) sono i modi più puliti per proteggere il valore senza svuotare l’itinerario.',
      },
    ],
    faq: [
      {
        q: 'Lo Sri Lanka è caro per i turisti?',
        a: 'È di fascia media rispetto all’Asia meridionale: cucina locale e alloggi semplici costano poco, mentre biglietti d’ingresso per stranieri, trasporto privato e hotel di mare in alta stagione fanno salire il totale. Un preventivo chiaro dell’itinerario evita la maggior parte delle sorprese.',
      },
      {
        q: 'Quanti contanti devo portare in Sri Lanka?',
        a: 'Molti viaggiatori prelevano rupie ai bancomat man mano e tengono un po’ di dollari o una carta di riserva. Prevedete contanti per mance, piccoli locali, mercati e alcune biglietterie. Gli hotel accettano spesso le carte.',
      },
      {
        q: 'Vale la pena un autista privato con budget ridotto?',
        a: 'Per coppie o piccoli gruppi che coprono più regioni in una settimana, un’auto privata condivisa costa spesso meno a persona del tempo perso e dei tragitti in taxi con i mezzi pubblici, e offre molta più flessibilità.',
      },
      {
        q: 'Qual è la spesa imprevista più grande in un viaggio in Sri Lanka?',
        a: 'I biglietti d’ingresso per stranieri nei grandi siti culturali e nei parchi nazionali, più il noleggio della jeep da safari, sono i costi che i visitatori sottovalutano più spesso quando mettono a budget solo hotel e pasti.',
      },
      {
        q: 'Quando gli hotel costano meno in Sri Lanka?',
        a: 'Fuori dal periodo da dicembre a marzo sulle coste sud e ovest, e lontano dalle grandi festività, le tariffe scendono. L’alta stagione della costa est è diversa: scegliete la zona di mare in base alla stagione per un miglior rapporto qualità prezzo.',
      },
      {
        q: 'In quale valuta si paga durante un tour in Sri Lanka?',
        a: 'Pagate le spese quotidiane in rupie singalesi. I cambi variano ogni giorno: controllate un cambio in tempo reale prima di partire. Comunichiamo chiaramente in anticipo il prezzo del tour privato, con l’elenco di ciò che è incluso.',
      },
      {
        q: 'Come ottengo un prezzo esatto per un tour privato in Sri Lanka?',
        a: 'Inviateci date, dimensioni del gruppo e livello degli hotel: il nostro team locale risponde con un preventivo dettagliato gratuito. Prenotate direttamente con noi, quindi senza intermediari, e le prestazioni incluse sono chiare prima di pagare.',
      },
    ],
    ctaTitle: 'Ottenete un preventivo chiaro per le vostre date',
    ctaBody: 'Indicateci il periodo di viaggio, le dimensioni del gruppo e il ritmo: prepariamo un itinerario privato con prestazioni trasparenti, così sapete cosa pagate prima di prenotare. Prenotate direttamente con il nostro team locale: preventivo gratuito, autista guida che parla inglese, nessun intermediario.',
    ctaLabel: 'Richiedi un preventivo gratuito',
    relatedTours: [
      { pageId: 'tour5', label: 'Tour di 5 giorni in Sri Lanka' },
      { pageId: 'tour7', label: 'Tour di 7 giorni in Sri Lanka' },
      { pageId: 'tours', label: 'Tutti i tour privati in Sri Lanka' },
    ],
    relatedDestinations: [
      { pageId: 'destElla', label: 'Ella' },
      { pageId: 'destGalle', label: 'Galle' },
    ],
    relatedGuides: [
      { pageId: 'guidePrivateDriver', label: 'Autista privato in Sri Lanka' },
      { pageId: 'guideFood', label: 'Cucina dello Sri Lanka' },
    ],
  },

  es: {
    h1: 'Presupuesto para viajar a Sri Lanka: costes realistas de un viaje privado',
    lead: 'Sri Lanka sigue siendo uno de los destinos asiáticos con mejor relación calidad precio, pero «barato» depende por completo de cómo se viaje. Un tour privado con conductor guía no está en la misma franja que un viaje en autobús con mochila, y saber adónde va el dinero ayuda a planificar sin malas sorpresas.',
    heroAlt: 'Viajeros en un tour privado por Sri Lanka con el presupuesto bajo control',
    sections: [
      {
        title: 'Cuánto cuesta realmente un día en Sri Lanka',
        body: 'Un viaje privado de gama media se sitúa normalmente entre 80 y 150 dólares USD por persona y día, repartiendo a lo largo de una semana alojamiento, comidas, conductor privado compartido y las principales entradas. Los viajeros con presupuesto ajustado que comen en locales y duermen en guesthouses sencillas pueden mantener comida y alojamiento por debajo de 40 o 50 dólares al día, aunque el transporte y las entradas a los parques se suman igualmente.\n\nLos lodges de lujo, los hoteles con spa en las tierras altas y los campamentos de safari exclusivos llevan el total diario muy por encima de 250 dólares. La referencia útil no es una media única, sino la combinación de tipo de transporte, nivel de hoteles y número de sitios de pago que visites.',
      },
      {
        title: 'El transporte: la partida que cambia todo el presupuesto',
        body: 'Los autobuses y trenes públicos cuestan poco, pero requieren tiempo y limitan cuánto de la isla se puede ver con comodidad en una semana. Un coche privado con aire acondicionado y conductor guía que habla inglés cuesta más al día, pero suele resultar razonable si se divide entre dos y cuatro personas, teniendo en cuenta los traslados de puerta a puerta, las paradas flexibles y el equipaje sin preocupaciones.\n\nEl combustible, las comidas del conductor y su alojamiento por la noche suelen estar incluidos en el presupuesto del tour. Comprueba qué está incluido para no comparar una tarifa de «solo coche» con un paquete guiado completo.',
      },
      {
        title: 'Comidas y alojamiento: las franjas de precio',
        body: 'Un copioso almuerzo de arroz con curry en un local cuesta a menudo pocos dólares. Los restaurantes para turistas en Galle, Ella y los enclaves de playa cuestan más, sobre todo el pescado y los platos occidentales. El desayuno suele estar incluido en las tarifas de guesthouses y hoteles.\n\nLas habitaciones dobles limpias parten de precios muy asequibles fuera de temporada. Las villas con encanto y los hoteles históricos de Galle Fort o de las fincas de té están en el otro extremo. De diciembre a marzo los precios suben más rápido en las costas sur y oeste. Reserva pronto o cambia las fechas si eres flexible.',
      },
      {
        title: 'Entradas y experiencias que se van sumando',
        body: 'Las entradas para extranjeros en Sigiriya, el Templo del Diente, las cuevas de Dambulla y los grandes parques nacionales tienen un precio aparte respecto a las tarifas locales y están entre los gastos más visibles de un itinerario cultural o de naturaleza. En Yala y parques similares se añade el alquiler del jeep a la entrada del parque.\n\nEl avistamiento de ballenas, las clases de cocina, la reserva de asientos en el tren panorámico de las tierras altas y las actividades opcionales conviene incluirlos en el presupuesto para que la media diaria sea honesta.',
      },
      {
        title: 'Efectivo, tarjetas y consejos prácticos sobre el dinero',
        body: 'Los cajeros automáticos abundan en las ciudades y zonas turísticas. Los pueblos pequeños y algunos hoteles rurales todavía prefieren efectivo en rupias de Sri Lanka. Las principales tarjetas funcionan en muchos hoteles y grandes restaurantes, pero no en los locales pequeños ni para las propinas.\n\nLos cambios del euro y del dólar frente a la rupia varían cada día: consulta un cambio en tiempo real antes de viajar. Te comunicamos con claridad y por adelantado el precio del tour privado. Lleva una mezcla de efectivo y tarjeta, ten algo de cambio para propinas y ofrendas en los templos, y evita cambiar grandes sumas en las peores casas de cambio del aeropuerto si puedes esperar a un banco o a una casa de cambio fiable en Colombo o Negombo.',
      },
      {
        title: 'Dónde gastar más (o menos) marca de verdad la diferencia',
        body: 'Invertir en un conductor privado fiable y en hoteles de gama media con buenas reseñas suele mejorar el viaje más que subir el nivel de cada comida. Ahorrar en la calidad del jeep de safari o correr por los sitios UNESCO para ganar un día suele costar más en decepción de lo que se ahorra.\n\nViajar en temporada baja, compartir vehículo entre tres o cuatro y combinar sitios cercanos en el mismo día (Sigiriya con Dambulla, por ejemplo) son las formas más limpias de proteger el valor sin vaciar el itinerario.',
      },
    ],
    faq: [
      {
        q: '¿Es caro Sri Lanka para los turistas?',
        a: 'Está en la gama media del sur de Asia: la cocina local y los alojamientos sencillos cuestan poco, mientras que las entradas para extranjeros, el transporte privado y los hoteles de playa en temporada alta hacen subir el total. Un presupuesto claro del itinerario evita la mayoría de las sorpresas.',
      },
      {
        q: '¿Cuánto efectivo debo llevar a Sri Lanka?',
        a: 'Muchos viajeros sacan rupias en cajeros a medida que las necesitan y llevan algunos dólares o una tarjeta de reserva. Prevé efectivo para propinas, locales pequeños, mercados y algunas taquillas. Los hoteles suelen aceptar tarjetas.',
      },
      {
        q: '¿Merece la pena un conductor privado con presupuesto ajustado?',
        a: 'Para parejas o grupos pequeños que cubren varias regiones en una semana, un coche privado compartido suele costar menos por persona que el tiempo perdido y los trayectos en taxi con transporte público, y ofrece mucha más flexibilidad.',
      },
      {
        q: '¿Cuál es el mayor gasto imprevisto en un viaje a Sri Lanka?',
        a: 'Las entradas para extranjeros a los grandes sitios culturales y parques nacionales, más el alquiler del jeep de safari, son los costes que los visitantes subestiman con más frecuencia cuando presupuestan solo hoteles y comidas.',
      },
      {
        q: '¿Cuándo son más baratos los hoteles en Sri Lanka?',
        a: 'Fuera del periodo de diciembre a marzo en las costas sur y oeste, y lejos de las grandes fiestas, las tarifas bajan. La temporada alta de la costa este es distinta: elige la zona de playa según la temporada para una mejor relación calidad precio.',
      },
      {
        q: '¿En qué moneda se paga durante un tour por Sri Lanka?',
        a: 'Los gastos diarios se pagan en rupias de Sri Lanka. Los cambios varían cada día: consulta un cambio en tiempo real antes de viajar. Comunicamos con claridad y por adelantado el precio del tour privado, con la lista de lo que incluye.',
      },
      {
        q: '¿Cómo obtengo un precio exacto para un tour privado por Sri Lanka?',
        a: 'Envíanos fechas, tamaño del grupo y nivel de hoteles: nuestro equipo local responde con un presupuesto detallado gratuito. Reservas directamente con nosotros, es decir, sin intermediarios, y las prestaciones incluidas quedan claras antes de pagar.',
      },
    ],
    ctaTitle: 'Consigue un presupuesto claro para tus fechas',
    ctaBody: 'Indícanos el periodo de viaje, el tamaño del grupo y el ritmo: preparamos un itinerario privado con prestaciones transparentes, para que sepas lo que pagas antes de reservar. Reserva directamente con nuestro equipo local: presupuesto gratuito, conductor guía que habla inglés, sin intermediarios.',
    ctaLabel: 'Solicita un presupuesto gratuito',
    relatedTours: [
      { pageId: 'tour5', label: 'Tour de 5 días por Sri Lanka' },
      { pageId: 'tour7', label: 'Tour de 7 días por Sri Lanka' },
      { pageId: 'tours', label: 'Todos los tours privados por Sri Lanka' },
    ],
    relatedDestinations: [
      { pageId: 'destElla', label: 'Ella' },
      { pageId: 'destGalle', label: 'Galle' },
    ],
    relatedGuides: [
      { pageId: 'guidePrivateDriver', label: 'Conductor privado en Sri Lanka' },
      { pageId: 'guideFood', label: 'Gastronomía de Sri Lanka' },
    ],
  },

  pl: {
    h1: 'Budżet na podróż na Sri Lankę: realistyczne koszty prywatnej wycieczki',
    lead: 'Sri Lanka pozostaje jednym z azjatyckich kierunków o najlepszym stosunku ceny do jakości, ale słowo „tanio” zależy całkowicie od sposobu podróżowania. Prywatna wycieczka z kierowcą przewodnikiem nie mieści się w tej samej kategorii co podróż autobusem z plecakiem, a wiedza, dokąd idą pieniądze, pomaga planować bez przykrych niespodzianek.',
    heroAlt: 'Podróżni na prywatnej wycieczce po Sri Lance z kontrolowanym budżetem',
    sections: [
      {
        title: 'Ile naprawdę kosztuje dzień na Sri Lance',
        body: 'Prywatna podróż średniej klasy mieści się zwykle w przedziale od 80 do 150 dolarów USD na osobę dziennie, licząc w skali tygodnia nocleg, posiłki, wspólnego prywatnego kierowcę i główne bilety wstępu. Podróżni z ograniczonym budżetem, którzy jedzą lokalnie i śpią w prostych pensjonatach, mogą utrzymać jedzenie i nocleg poniżej 40 lub 50 dolarów dziennie, ale transport i bilety do parków i tak się sumują.\n\nLuksusowe lodże, hotele ze spa na wyżynach i ekskluzywne obozy safari podnoszą dzienną sumę daleko powyżej 250 dolarów. Przydatnym punktem odniesienia nie jest jedna średnia, lecz połączenie rodzaju transportu, poziomu hoteli i liczby płatnych miejsc, które odwiedzasz.',
      },
      {
        title: 'Transport: pozycja, która zmienia cały budżet',
        body: 'Publiczne autobusy i pociągi kosztują niewiele, ale wymagają czasu i ograniczają, ile z wyspy można wygodnie zobaczyć w tydzień. Prywatny samochód z klimatyzacją i kierowcą przewodnikiem mówiącym po angielsku kosztuje więcej dziennie, ale często wychodzi rozsądnie po podzieleniu na dwie do czterech osób, przy transferach od drzwi do drzwi, elastycznych przystankach i bagażu bez zmartwień.\n\nPaliwo, posiłki kierowcy i jego nocleg są zwykle wliczone w wycenę wycieczki. Sprawdź, co jest wliczone, żeby nie porównywać stawki „tylko samochód” z pełnym pakietem z przewodnikiem.',
      },
      {
        title: 'Posiłki i noclegi: przedziały cenowe',
        body: 'Obfity lunch z ryżem i curry w lokalnej knajpce kosztuje często kilka dolarów. Restauracje dla turystów w Galle, Elli i nadmorskich miejscowościach kosztują więcej, zwłaszcza ryby i dania zachodnie. Śniadanie bywa wliczone w ceny pensjonatów i hoteli.\n\nCzyste pokoje dwuosobowe zaczynają się od bardzo przystępnych cen poza sezonem. Klimatyczne wille i historyczne hotele w Forcie Galle lub w posiadłościach herbacianych są na drugim końcu skali. Od grudnia do marca ceny na południowym i zachodnim wybrzeżu rosną szybciej. Rezerwuj wcześnie lub przesuń daty, jeśli jesteś elastyczny.',
      },
      {
        title: 'Bilety wstępu i atrakcje, które się sumują',
        body: 'Bilety dla cudzoziemców do Sigiriyi, Świątyni Zęba, jaskiń w Dambulli i dużych parków narodowych mają osobną cenę w stosunku do stawek lokalnych i należą do najbardziej widocznych wydatków na trasie kulturowej lub przyrodniczej. W Yali i podobnych parkach do biletu wstępu dochodzi wynajem jeepa.\n\nObserwację wielorybów, kursy gotowania, rezerwację miejsc w widokowym pociągu przez wyżyny i dodatkowe atrakcje warto wliczyć w budżet, żeby średnia dzienna była uczciwa.',
      },
      {
        title: 'Gotówka, karty i praktyczne wskazówki finansowe',
        body: 'Bankomatów jest dużo w miastach i strefach turystycznych. Mniejsze wioski i niektóre hotele na wsi nadal wolą gotówkę w rupiach lankijskich. Główne karty działają w wielu hotelach i dużych restauracjach, ale nie w małych knajpkach ani przy napiwkach.\n\nKursy euro i dolara do rupii zmieniają się codziennie, a w przypadku złotego warto sprawdzić aktualny kurs przed wyjazdem. Cenę prywatnej wycieczki podajemy jasno z wyprzedzeniem. Weź mieszankę gotówki i karty, miej drobne na napiwki i ofiary w świątyniach i unikaj wymiany dużych kwot w najgorszych kantorach na lotnisku, jeśli możesz poczekać na bank lub rzetelny kantor w Kolombo albo Negombo.',
      },
      {
        title: 'Gdzie wydać więcej (lub mniej), żeby to naprawdę coś zmieniało',
        body: 'Inwestycja w rzetelnego prywatnego kierowcę i dobrze oceniane hotele średniej klasy zwykle poprawia podróż bardziej niż podniesienie poziomu każdego posiłku. Oszczędzanie na jakości jeepa safari lub bieg przez miejsca z listy UNESCO, żeby zyskać jeden dzień, często kosztuje więcej rozczarowania, niż się oszczędza.\n\nPodróż w niskim sezonie, dzielenie pojazdu przez trzy lub cztery osoby i łączenie pobliskich miejsc tego samego dnia (na przykład Sigiriya z Dambullą) to najczystsze sposoby ochrony wartości bez wydrążania trasy.',
      },
    ],
    faq: [
      {
        q: 'Czy Sri Lanka jest droga dla turystów?',
        a: 'To średnia półka jak na Azję Południową: lokalna kuchnia i proste noclegi kosztują niewiele, a bilety dla cudzoziemców, prywatny transport i hotele nad morzem w wysokim sezonie podnoszą sumę. Jasna wycena trasy eliminuje większość niespodzianek.',
      },
      {
        q: 'Ile gotówki zabrać na Sri Lankę?',
        a: 'Wielu podróżnych wypłaca rupie z bankomatów na bieżąco i trzyma trochę dolarów lub kartę zapasową. Przewidź gotówkę na napiwki, małe knajpki, targi i niektóre kasy biletowe. Hotele często akceptują karty.',
      },
      {
        q: 'Czy prywatny kierowca się opłaca przy ograniczonym budżecie?',
        a: 'Dla par lub małych grup, które w tydzień obejmują kilka regionów, wspólny prywatny samochód często kosztuje mniej na osobę niż stracony czas i taksówki dowożące do komunikacji publicznej, a daje znacznie więcej elastyczności.',
      },
      {
        q: 'Jaki jest największy nieplanowany wydatek w podróży na Sri Lankę?',
        a: 'Bilety wstępu dla cudzoziemców do dużych miejsc kulturowych i parków narodowych oraz wynajem jeepa safari to koszty, które odwiedzający najczęściej niedoszacowują, gdy budżetują tylko hotele i posiłki.',
      },
      {
        q: 'Kiedy hotele na Sri Lance są tańsze?',
        a: 'Poza okresem od grudnia do marca na południowym i zachodnim wybrzeżu oraz z dala od dużych świąt stawki spadają. Wysoki sezon wschodniego wybrzeża jest inny: wybieraj strefę plażową według pory roku, żeby uzyskać lepszy stosunek ceny do jakości.',
      },
      {
        q: 'Jaką walutą płaci się podczas wycieczki po Sri Lance?',
        a: 'Codzienne wydatki płaci się w rupiach lankijskich. Kursy zmieniają się codziennie: sprawdź aktualny kurs przed wyjazdem. Cenę prywatnej wycieczki podajemy jasno z wyprzedzeniem, z listą tego, co jest wliczone.',
      },
      {
        q: 'Jak otrzymać dokładną cenę prywatnej wycieczki po Sri Lance?',
        a: 'Wyślij nam terminy, wielkość grupy i poziom hoteli: nasz lokalny zespół odpowiada szczegółową bezpłatną wyceną. Rezerwujesz bezpośrednio u nas, czyli bez pośredników, a wliczone świadczenia są jasne przed zapłatą.',
      },
    ],
    ctaTitle: 'Otrzymaj jasną wycenę na swoje terminy',
    ctaBody: 'Podaj okres podróży, wielkość grupy i tempo: przygotowujemy prywatną trasę z przejrzystymi świadczeniami, żebyś wiedział, za co płacisz, zanim zarezerwujesz. Rezerwuj bezpośrednio u naszego lokalnego zespołu: bezpłatna wycena, kierowca przewodnik mówiący po angielsku, bez pośredników.',
    ctaLabel: 'Poproś o bezpłatną wycenę',
    relatedTours: [
      { pageId: 'tour5', label: 'Wycieczka 5 dni po Sri Lance' },
      { pageId: 'tour7', label: 'Wycieczka 7 dni po Sri Lance' },
      { pageId: 'tours', label: 'Wszystkie prywatne wycieczki po Sri Lance' },
    ],
    relatedDestinations: [
      { pageId: 'destElla', label: 'Ella' },
      { pageId: 'destGalle', label: 'Galle' },
    ],
    relatedGuides: [
      { pageId: 'guidePrivateDriver', label: 'Prywatny kierowca na Sri Lance' },
      { pageId: 'guideFood', label: 'Kuchnia Sri Lanki' },
    ],
  },

  ru: {
    h1: 'Бюджет поездки на Шри Ланку: реалистичные расходы на частный тур',
    lead: 'Шри Ланка остаётся одним из азиатских направлений с лучшим соотношением цены и качества, но слово «дёшево» целиком зависит от того, как вы путешествуете. Частный тур с водителем гидом не из той же категории, что поездка с рюкзаком на автобусе, а понимание того, куда уходят деньги, помогает планировать без неприятных сюрпризов.',
    heroAlt: 'Путешественники в частном туре по Шри Ланке с контролируемым бюджетом',
    sections: [
      {
        title: 'Сколько на самом деле стоит день на Шри Ланке',
        body: 'Частная поездка среднего уровня обычно укладывается в диапазон от 80 до 150 долларов США на человека в день, если считать за неделю проживание, питание, долю частного водителя и основные входные билеты. Путешественники с ограниченным бюджетом, которые едят в местных заведениях и ночуют в простых гостевых домах, могут держать еду и проживание ниже 40 или 50 долларов в день, но транспорт и билеты в парки всё равно складываются.\n\nРоскошные лоджи, спа отели в горах и эксклюзивные лагеря сафари поднимают дневную сумму намного выше 250 долларов. Полезный ориентир это не одно среднее число, а сочетание типа транспорта, уровня отелей и количества платных мест, которые вы посещаете.',
      },
      {
        title: 'Транспорт: статья, которая меняет весь бюджет',
        body: 'Общественные автобусы и поезда стоят недорого, но требуют времени и ограничивают то, сколько из острова можно удобно увидеть за неделю. Частный кондиционированный автомобиль с англоговорящим водителем гидом стоит дороже в день, но часто выходит разумно при делении на двух или четырёх человек, с трансферами от двери до двери, гибкими остановками и багажом без забот.\n\nТопливо, питание водителя и его проживание обычно включены в расчёт тура. Проверьте, что включено, чтобы не сравнивать ставку «только автомобиль» с полным пакетом с гидом.',
      },
      {
        title: 'Питание и проживание: ценовые диапазоны',
        body: 'Сытный обед с рисом и карри в местном заведении часто стоит несколько долларов. Туристические рестораны в Галле, Элле и приморских местах стоят дороже, особенно рыба и западные блюда. Завтрак нередко входит в цену гостевых домов и отелей.\n\nЧистые двухместные номера начинаются с очень доступных цен вне сезона. Атмосферные виллы и исторические отели в форте Галле или в чайных поместьях находятся на другом конце шкалы. С декабря по март цены на южном и западном побережье растут быстрее. Бронируйте заранее или сдвиньте даты, если вы гибки.',
      },
      {
        title: 'Входные билеты и достопримечательности, которые накапливаются',
        body: 'Билеты для иностранцев в Сигирию, храм Зуба, пещеры Дамбуллы и крупные национальные парки имеют отдельную цену по сравнению с местными тарифами и входят в самые заметные расходы на культурном или природном маршруте. В Яле и похожих парках к входному билету добавляется аренда джипа.\n\nНаблюдение за китами, кулинарные мастер классы, места в панорамном поезде через горы и дополнительные развлечения стоит заложить в бюджет, чтобы дневное среднее было честным.',
      },
      {
        title: 'Наличные, карты и практические финансовые советы',
        body: 'Банкоматов много в городах и туристических зонах. Небольшие деревни и некоторые отели в сельской местности по прежнему предпочитают наличные в шриланкийских рупиях. Основные карты работают во многих отелях и крупных ресторанах, но не в небольших заведениях и не при чаевых.\n\nКурсы евро и доллара к рупии меняются ежедневно, а для рубля стоит проверить актуальный курс перед поездкой. Цену частного тура мы называем заранее и понятно. Возьмите сочетание наличных и карты, держите мелкие деньги для чаевых и пожертвований в храмах и избегайте обмена крупных сумм в худших обменниках аэропорта, если можно подождать банк или надёжный обменный пункт в Коломбо или Негомбо.',
      },
      {
        title: 'Где потратить больше (или меньше), чтобы это действительно что то меняло',
        body: 'Вложение в надёжного частного водителя и хорошо оценённые отели среднего класса обычно улучшает поездку больше, чем повышение уровня каждого обеда. Экономия на качестве джипа для сафари или пробег по объектам ЮНЕСКО ради выигрыша одного дня часто стоит больше разочарования, чем сэкономлено.\n\nПоездка в низкий сезон, деление автомобиля на трёх или четырёх человек и объединение близких мест в один день (например, Сигирия вместе с Дамбуллой) это самые чистые способы сохранить ценность без выхолащивания маршрута.',
      },
    ],
    faq: [
      {
        q: 'Дорога ли Шри Ланка для туристов?',
        a: 'Это средний уровень для Южной Азии: местная кухня и простое проживание стоят недорого, а билеты для иностранцев, частный транспорт и отели у моря в высокий сезон поднимают сумму. Понятный расчёт маршрута убирает большинство сюрпризов.',
      },
      {
        q: 'Сколько наличных брать на Шри Ланку?',
        a: 'Многие путешественники снимают рупии в банкоматах по мере необходимости и держат немного долларов или запасную карту. Предусмотрите наличные для чаевых, небольших заведений, рынков и некоторых касс. Отели часто принимают карты.',
      },
      {
        q: 'Выгоден ли частный водитель при ограниченном бюджете?',
        a: 'Для пар или небольших групп, которые за неделю охватывают несколько регионов, общий частный автомобиль часто стоит дешевле на человека, чем потерянное время и такси до общественного транспорта, а гибкости даёт намного больше.',
      },
      {
        q: 'Какой самый большой незапланированный расход в поездке на Шри Ланку?',
        a: 'Билеты для иностранцев в крупные культурные места и национальные парки и аренда джипа для сафари это расходы, которые гости чаще всего недооценивают, когда закладывают в бюджет только отели и питание.',
      },
      {
        q: 'Когда отели на Шри Ланке дешевле?',
        a: 'Вне периода с декабря по март на южном и западном побережье и вдали от крупных праздников ставки падают. Высокий сезон на восточном побережье другой: выбирайте пляжную зону по времени года, чтобы получить лучшее соотношение цены и качества.',
      },
      {
        q: 'В какой валюте платят во время тура по Шри Ланке?',
        a: 'Повседневные расходы оплачиваются в шриланкийских рупиях. Курсы меняются ежедневно: проверьте актуальный курс перед поездкой. Цену частного тура мы называем заранее и ясно, с перечнем того, что включено.',
      },
      {
        q: 'Как получить точную цену частного тура по Шри Ланке?',
        a: 'Пришлите даты, размер группы и уровень отелей: наша местная команда ответит подробным бесплатным расчётом. Вы бронируете напрямую у нас, то есть без посредников, а включённые услуги понятны до оплаты.',
      },
    ],
    ctaTitle: 'Получите понятный расчёт на ваши даты',
    ctaBody: 'Укажите период поездки, размер группы и темп: мы подготовим частный маршрут с прозрачными включёнными услугами, чтобы вы знали, за что платите, до бронирования. Бронируйте напрямую у нашей местной команды: бесплатный расчёт, водитель гид говорит по английски, без посредников.',
    ctaLabel: 'Получить бесплатный расчёт',
    relatedTours: [
      { pageId: 'tour5', label: '5 дневный частный тур' },
      { pageId: 'tour7', label: '7 дневный частный тур' },
      { pageId: 'tours', label: 'Все частные туры по Шри Ланке' },
    ],
    relatedDestinations: [
      { pageId: 'destElla', label: 'Элла' },
      { pageId: 'destGalle', label: 'Галле' },
    ],
    relatedGuides: [
      { pageId: 'guidePrivateDriver', label: 'Частный водитель гид' },
      { pageId: 'guideFood', label: 'Кухня Шри Ланки' },
    ],
  },

  nl: {
    h1: 'Budget voor een reis naar Sri Lanka: realistische kosten van een privérondreis',
    lead: 'Sri Lanka blijft een van de Aziatische bestemmingen met de beste verhouding tussen prijs en kwaliteit, maar het woord goedkoop hangt volledig af van hoe u reist. Een privérondreis met chauffeur gids valt niet in dezelfde categorie als een rugzakreis met de bus, en weten waar het geld naartoe gaat helpt u plannen zonder vervelende verrassingen.',
    heroAlt: 'Reizigers op een privérondreis door Sri Lanka met een beheerst budget',
    sections: [
      {
        title: 'Wat een dag op Sri Lanka echt kost',
        body: 'Een privéreis in het middensegment past meestal in een bereik van 80 tot 150 Amerikaanse dollar per persoon per dag, gerekend over een week voor verblijf, maaltijden, het gedeelde privévervoer met chauffeur en de belangrijkste toegangskaarten. Budgetreizigers die lokaal eten en in eenvoudige gastenverblijven slapen, kunnen eten en verblijf onder de 40 of 50 dollar per dag houden, maar vervoer en parkkaarten tellen toch op.\n\nLuxe lodges, spahotels in het hoogland en exclusieve safarikampen tillen het dagbedrag ver boven de 250 dollar. Een nuttig referentiepunt is geen enkel gemiddelde, maar de combinatie van type vervoer, hotelniveau en het aantal betaalde plekken dat u bezoekt.',
      },
      {
        title: 'Vervoer: de post die het hele budget verandert',
        body: 'Openbare bussen en treinen kosten weinig, maar vragen tijd en beperken hoeveel van het eiland u in een week comfortabel kunt zien. Een privéauto met airconditioning en een Engels sprekende chauffeur gids kost per dag meer, maar blijkt vaak redelijk als u de kosten deelt met twee tot vier personen, met transfers van deur tot deur, flexibele stops en bagage zonder zorgen.\n\nBrandstof, maaltijden van de chauffeur en zijn overnachting zijn meestal in de offerte van de rondreis inbegrepen. Controleer wat erbij zit, zodat u niet een tarief alleen voor de auto vergelijkt met een volledig pakket met gids.',
      },
      {
        title: 'Maaltijden en verblijf: prijsbereiken',
        body: 'Een stevige lunch met rijst en curry in een lokaal eethuisje kost vaak maar een paar dollar. Toeristische restaurants in Galle, Ella en kustplaatsen zijn duurder, vooral vis en westerse gerechten. Ontbijt is vaak inbegrepen in de prijs van gastenverblijven en hotels.\n\nSchone tweepersoonskamers beginnen buiten het seizoen bij zeer betaalbare prijzen. Sfeervolle villa\'s en historische hotels in Galle Fort of op theeplantages staan aan het andere eind van de schaal. Van december tot maart stijgen de prijzen aan de zuid en westkust sneller. Boek vroeg of verschuif uw data als u flexibel bent.',
      },
      {
        title: 'Toegangskaarten en bezienswaardigheden die zich opstapelen',
        body: 'Kaartjes voor buitenlanders voor Sigiriya, de Tempel van de Tand, de grotten van Dambulla en de grote nationale parken hebben een aparte prijs ten opzichte van lokale tarieven en horen tot de meest zichtbare uitgaven op een culturele of natuurroute. In Yala en vergelijkbare parken komt bovenop het toegangsbewijs nog de huur van een jeep.\n\nWalvissen spotten, kookcursussen, reserveringen voor de panoramatrein door het hoogland en extra activiteiten zijn de moeite waard om in het budget op te nemen, zodat het dagelijkse gemiddelde eerlijk blijft.',
      },
      {
        title: 'Contant geld, kaarten en praktische geldtips',
        body: 'Pinautomaten zijn er genoeg in steden en toeristische zones. Kleinere dorpen en sommige hotels op het platteland geven nog steeds de voorkeur aan contant geld in Sri Lankaanse roepies. De belangrijkste kaarten werken in veel hotels en grote restaurants, maar niet in kleine eethuisjes of bij fooien.\n\nDe koersen van de euro en de dollar ten opzichte van de roepie veranderen dagelijks, dus controleer vóór de reis een actuele koers. De prijs van de privérondreis noemen wij vooraf duidelijk. Neem een mix van contant geld en pinpas mee, houd kleingeld voor fooien en offers in tempels, en vermijd het wisselen van grote bedragen bij de slechtste wisselkantoren op het vliegveld als u kunt wachten op een bank of een betrouwbaar wisselkantoor in Colombo of Negombo.',
      },
      {
        title: 'Waar u meer (of minder) uitgeeft zodat het echt iets uitmaakt',
        body: 'Investeren in een betrouwbare privéchauffeur en goed beoordeelde hotels in het middensegment verbetert de reis meestal meer dan elke maaltijd een niveau hoger te tillen. Bezuinigen op de kwaliteit van de safarijeep of door UNESCO locaties rennen om één dag te winnen, kost vaak meer teleurstelling dan het bespaart.\n\nReizen in het laagseizoen, de auto delen met drie of vier personen en nabijgelegen plekken op dezelfde dag combineren (bijvoorbeeld Sigiriya met Dambulla) zijn de zuiverste manieren om waarde te behouden zonder de route uit te hollen.',
      },
    ],
    faq: [
      {
        q: 'Is Sri Lanka duur voor toeristen?',
        a: 'Het is een middenklasse voor Zuid Azië: lokaal eten en eenvoudig verblijf kosten weinig, terwijl kaartjes voor buitenlanders, privévervoer en hotels aan zee in het hoogseizoen het totaal verhogen. Een duidelijke offerte voor de route neemt de meeste verrassingen weg.',
      },
      {
        q: 'Hoeveel contant geld neem ik mee naar Sri Lanka?',
        a: 'Veel reizigers nemen onderweg roepies op bij pinautomaten en houden wat dollars of een reservekaart achter de hand. Reken op contant geld voor fooien, kleine eethuisjes, markten en sommige kaartloketten. Hotels accepteren vaak kaarten.',
      },
      {
        q: 'Loont een privéchauffeur bij een beperkt budget?',
        a: 'Voor stellen of kleine groepen die in een week meerdere regio\'s bestrijken, kost een gedeelde privéauto per persoon vaak minder dan de verloren tijd en de taxi\'s naar het openbaar vervoer, en geeft hij veel meer flexibiliteit.',
      },
      {
        q: 'Wat is de grootste ongeplande uitgave bij een reis naar Sri Lanka?',
        a: 'Kaartjes voor buitenlanders voor grote culturele plekken en nationale parken en de huur van een safarijeep zijn de kosten die bezoekers het vaakst onderschatten als ze alleen hotels en maaltijden begroten.',
      },
      {
        q: 'Wanneer zijn hotels op Sri Lanka goedkoper?',
        a: 'Buiten december tot maart aan de zuid en westkust en weg van grote feestdagen dalen de tarieven. Het hoogseizoen aan de oostkust is anders: kies de strandzone op basis van het seizoen voor een betere verhouding tussen prijs en kwaliteit.',
      },
      {
        q: 'Met welke valuta betaalt u tijdens een rondreis door Sri Lanka?',
        a: 'Dagelijkse uitgaven betaalt u in Sri Lankaanse roepies. De koersen veranderen dagelijks: controleer vóór vertrek een actuele koers. De prijs van de privérondreis noemen wij vooraf duidelijk, met een lijst van wat erbij zit.',
      },
      {
        q: 'Hoe krijg ik een exacte prijs voor een privérondreis door Sri Lanka?',
        a: 'Stuur ons uw data, groepsgrootte en hotelniveau: ons lokale team antwoordt met een gedetailleerde gratis offerte. U boekt rechtstreeks bij ons, dus zonder tussenpersonen, en wat erbij zit is duidelijk vóór u betaalt.',
      },
    ],
    ctaTitle: 'Ontvang een duidelijke offerte voor uw data',
    ctaBody: 'Geef uw reisperiode, groepsgrootte en tempo door: wij maken een privéroute met transparante inbegrepen onderdelen, zodat u weet waarvoor u betaalt voordat u boekt. Boek rechtstreeks bij ons lokale team: gratis offerte, Engels sprekende chauffeur gids, geen tussenpersonen.',
    ctaLabel: 'Vraag een gratis offerte aan',
    relatedTours: [
      { pageId: 'tour5', label: '5 daagse privérondreis' },
      { pageId: 'tour7', label: '7 daagse privérondreis' },
      { pageId: 'tours', label: 'Alle privérondreizen Sri Lanka' },
    ],
    relatedDestinations: [
      { pageId: 'destElla', label: 'Ella' },
      { pageId: 'destGalle', label: 'Galle' },
    ],
    relatedGuides: [
      { pageId: 'guidePrivateDriver', label: 'Privéchauffeur' },
      { pageId: 'guideFood', label: 'Eten op Sri Lanka' },
    ],
  },
  ja: {
    h1: 'スリランカの低予算旅行ガイド：貸切旅行の現実的な費用',
    lead:
      'スリランカは、アジアの中でも割安な旅行先の一つですが、「安い」かどうかは旅行の仕方で決まります。ドライバーガイド付きの貸切周遊は、バックパッカー向けのバスとは別の費用帯で、お金が実際にどこにかかるかを知ると、思わぬ出費なく計画できます。',
    heroAlt: 'スリランカ旅行の、予算計画のメモと地図',
    sections: [
      {
        title: 'スリランカでの1日に、実際にかかる費用',
        body: '中級クラスの貸切旅行は、宿泊、食事、相乗りの専用車のドライバー、主な入場料を1週間で平均すると、1人1日およそ80米ドルから150米ドルです。地元の食事をとり、簡素なゲストハウスに泊まる低予算の旅行者は、食費と宿泊費を1日40米ドルから50米ドル以下に抑えられますが、交通費と公園のチケットは、やはりかさみます。\n\n高級ロッジ、高原地帯のスパホテル、専用のサファリキャンプでは、1日の合計が250米ドルをはるかに超えます。大切なのは、一つの「平均」ではなく、移動手段、ホテルのグレード、入場料のかかる遺跡をいくつ訪れるかの組み合わせです。',
      },
      {
        title: '交通費：予算を大きく左右する項目',
        body: '公共のバスと列車は安価ですが、時間がかかり、1週間で快適に回れる島の範囲が限られます。英語を話すドライバーガイド付きの専用のエアコン付きの車は、1日あたりの費用が高いものの、2人から4人で分ければ妥当なことが多く、ドアツードアの時間、柔軟な立ち寄り、荷物の手間なしを考えるとなおさらです。\n\n燃料、ドライバーの食事、ドライバーの宿泊は、通常、ツアーのお見積もりに含まれます。「車のみ」の料金と、完全なガイド付きパッケージを比べないよう、含まれるものを確認してください。',
      },
      {
        title: '食事と宿泊の価格帯',
        body: '地元の店での、満足できるライスアンドカリーの昼食は、数ドルのことが多く、ゴール、エッラ、ビーチの町の観光客向けのレストランは、特にシーフードと洋食で、高めです。朝食は、ゲストハウスやホテルの料金に含まれることが多いです。\n\n清潔なダブルルームは、ピークシーズン以外なら、とても手頃な価格で始まります。ゴール要塞のブティックヴィラや、紅茶の産地の歴史あるホテルは、その反対側です。南海岸と西海岸の12月から3月は、料金が最も早く上がる時期です。早めに予約するか、柔軟なら日程をずらしてください。',
      },
      {
        title: 'かさむ入場料と体験',
        body: 'シーギリヤ、仏歯寺、ダンブッラの石窟寺院、主な国立公園の外国人向けのチケットは、地元の料金とは別に設定され、文化や野生動物の旅程で、より目立つ現金の支出の一つです。ヤーラなどのサファリの公園では、公園の料金に加えて、ジープの手配料もかかります。\n\nホエールウォッチング、料理教室、景色のよい高原地帯の路線の列車の座席予約、任意のアクティビティは、1日の平均を正確に保つため、旅行の予算に入れてください。',
      },
      {
        title: '現金、カード、お金の実用的なヒント',
        body: 'ATMは、町と観光地に広く普及しています。小さな村や一部の地方のホテルは、スリランカルピーの現金を好みます。主なカードは、多くのホテルと大きなレストランで使えますが、小さな食堂とチップ用の箱では、使えないことが多いです。\n\nポンド、ユーロ、ドルのルピーに対する為替レートは、毎日変わるため、旅行の前に最新のレートを確認してください。貸切ツアーは、事前に明確にお見積もりします。現金とカードを組み合わせて持ち、チップと寺院への寄付のために少額を用意し、待てるなら、空港の最悪のレートで多額を両替せず、コロンボまたはニゴンボの銀行か信頼できる両替所をご利用ください。',
      },
      {
        title: 'お金をかける（かけない）のが、本当に役立つ場所',
        body: '信頼できる専用車のドライバーと、評判のよい中級のホテルへの支出は、通常、すべての食事のグレードを上げるより、旅を向上させます。サファリのジープの質を削ったり、1日を節約するためにユネスコの遺跡を急いだりすると、節約できる現金より、失望のほうが高くつくことがよくあります。\n\nシーズンの前後の旅行、3人または4人での車の相乗り、近くの見どころを1日にまとめること（たとえば、シーギリヤとダンブッラ）は、旅程を削ぎ落とさずに価値を守る、最も確実な方法です。',
      },
    ],
    faq: [
      {
        q: 'スリランカは、観光客にとって高いですか？',
        a: '南アジアの基準では中程度です。地元の食事と簡素な宿泊は安価ですが、外国人の入場料、専用車の移動、ピークシーズンのビーチのホテルが、合計を押し上げます。明確な旅程のお見積もりで、ほとんどの価格の驚きを避けられます。',
      },
      {
        q: 'スリランカには、現金をどのくらい持っていくべきですか？',
        a: '多くの旅行者は、必要に応じてATMでルピーを引き出し、控えめな米ドルまたはカードを予備に持ちます。チップ、小さなレストラン、市場、一部の入場券売り場のために、現金を計画してください。ホテルは、カードを受け付けることが多いです。',
      },
      {
        q: '低予算でも、専用車のドライバーは、費用に見合いますか？',
        a: '1週間でいくつかの地域を回るカップルや少人数のグループには、相乗りの専用車のほうが、公共交通機関の時間とタクシーの乗り継ぎより、1人あたりの費用が安いことが多く、はるかに高い柔軟性も得られます。',
      },
      {
        q: 'スリランカ旅行で、最大の思わぬ出費は何ですか？',
        a: '主な文化遺跡と国立公園の外国人向けの入場料と、サファリのジープの手配料は、ホテルと食事だけを予算に入れた場合に、訪問者が最もよく過小評価する費用です。',
      },
      {
        q: 'スリランカで、ホテルが最も安いのはいつですか？',
        a: '南海岸と西海岸の12月から3月以外で、主な祝日を避けると、料金が下がります。東海岸のピークの時期は異なるため、より高い価値を求めて、ビーチの地域を季節に合わせてください。',
      },
      {
        q: 'スリランカのツアーでは、どの通貨で支払いますか？',
        a: '日常の費用は、スリランカルピーで支払います。為替レートは毎日変わるため、旅行の前に最新のレートを確認してください。貸切ツアーは、含まれるものを記載して、事前に明確にお見積もりします。',
      },
      {
        q: 'スリランカの貸切ツアーの、正確な料金は、どう分かりますか？',
        a: '日程、人数、ホテルのグレードをお知らせいただければ、現地チームが、項目別の無料お見積もりをお返しします。直接ご予約いただくため、仲介はなく、お支払いの前に、含まれるものが明確に記載されます。',
      },
    ],
    ctaTitle: 'ご旅行の日程の、明確なお見積もり',
    ctaBody: '旅行の期間、人数、ペースをお知らせください。予約の前に、何にお支払いするか分かるよう、含まれるものを明示した貸切の旅程を作成します。現地チームに直接ご予約ください。無料でお見積もり、英語を話すドライバーガイド、仲介なしです。',
    ctaLabel: '無料でお見積もり',
    relatedTours: [
      { pageId: 'tour5', label: '5日間のスリランカツアー' },
      { pageId: 'tour7', label: '7日間のスリランカ貸切ツアー' },
      { pageId: 'tours', label: 'スリランカ貸切ツアーの全プラン' },
    ],
    relatedDestinations: [
      { pageId: 'destElla', label: 'エッラ' },
      { pageId: 'destGalle', label: 'ゴール' },
    ],
    relatedGuides: [
      { pageId: 'guidePrivateDriver', label: '専用車ドライバーガイド' },
      { pageId: 'guideFood', label: 'スリランカのグルメガイド' },
    ],
  },
  zh: {
    h1: '斯里蘭卡預算旅行指南：專屬行程的實際花費',
    lead:
      '斯里蘭卡仍是亞洲性價比較高的目的地之一，但「便宜」完全取決於您的旅行方式：附專屬司機導覽的環島行程，與背包客的巴士，落在不同的費用區間，了解錢實際花在哪裡，能幫助您規劃而不會遇到不愉快的意外。',
    heroAlt: '斯里蘭卡旅行的預算規劃筆記與地圖',
    sections: [
      {
        title: '在斯里蘭卡一天實際要花多少',
        body:
          '中檔的專屬行程，把一週內的住宿、餐食、共乘的專屬司機與主要門票平均下來，通常每人每天約80至150美元。吃當地食物、住簡單民宿的預算旅客，可以把餐飲與住宿控制在每天40至50美元以下，但交通與公園門票仍然會累積。\n\n豪華旅館、高地的水療飯店與高級野生動物營地，會把每日總額推到遠高於250美元。有用的數字不是單一的「平均值」，而是交通方式、飯店等級與您參觀多少收費景點的組合。',
      },
      {
        title: '交通：改變預算的項目',
        body:
          '公共巴士與火車很便宜，但耗費時間，也限制您一週內能舒適遊覽全島的範圍。有空調的專屬車輛加說英語的司機兼導遊，每天費用較高，但在兩到四人分攤、並考量門到門的時間、彈性的停靠點與免行李麻煩之後，往往算起來相當合理。\n\n油費、司機餐食與司機過夜住宿，通常已包含在行程報價中；請確認內含項目，避免把「純包車」費率，與完整導覽套裝相比。',
      },
      {
        title: '餐飲與住宿的價格範圍',
        body:
          '在當地小店吃一頓豐盛的飯咖哩午餐，往往只要幾美元；加勒、艾拉與海灘小鎮的觀光餐廳收費較高，尤其是海鮮與西式餐點。民宿與飯店的房價，經常已含早餐。\n\n在旺季之外，乾淨的雙人房起價非常實惠；加勒古堡內的精品別墅與遺產飯店，或茶園莊園，則位於另一端。南部與西部海岸在12月至3月，是價格上漲最快的時期。如果日期有彈性，請提早預訂或調整日期。',
      },
      {
        title: '會累積的門票與體驗費用',
        body:
          '錫吉里耶、佛牙寺、丹布勒石窟與主要國家公園的外國訪客門票，與本地價格分開計價，是文化或野生動物行程中較明顯的現金支出。亞拉與類似的野生動物園公園，在公園費用之外還需要租吉普車。\n\n賞鯨、烹飪課、高地風景火車的座位預訂，以及選擇性的活動，都應該列入您的旅行預算，讓每日平均數字保持真實。',
      },
      {
        title: '現金、信用卡與實用的金錢提醒',
        body:
          '城鎮與觀光區的提款機很普遍；較小的村莊與部分鄉間飯店仍偏好斯里蘭卡盧比現金。主要的信用卡在許多飯店與較大的餐廳可用，但較小的小吃店與小費箱往往不能刷卡。\n\n各種貨幣兌盧比的匯率每天變動，所以出發前請查詢即時匯率。我們會事先清楚報價您的專屬行程。請攜帶現金與信用卡的組合，準備一小筆零錢用於小費與寺廟捐獻，如果可以等待，請避免在機場以最差的匯率兌換大筆金額，而是在可倫坡或尼甘布的銀行或信譽良好的兌換商兌換。',
      },
      {
        title: '多花錢（或省錢）真正有幫助的地方',
        body:
          '把錢花在可靠的專屬司機與評價良好的中檔飯店，通常比升級每一餐更能改善旅行。在野生動物遊吉普車品質上省錢，或為了省一天而趕著參觀世界遺產景點，失望的代價往往高於省下的現金。\n\n在平季旅行、三四人共乘一輛車，以及把附近的景點合併在同一天（例如錫吉里耶與丹布勒），是在不削減行程的前提下，保護性價比最乾淨的方法。',
      },
    ],
    faq: [
      {
        q: '斯里蘭卡對觀光客來說貴嗎？',
        a: '以南亞的標準來看屬於中檔：當地食物與簡單住宿很便宜，而外國人門票、專屬交通與旺季海灘飯店，則會拉高總額。清楚的行程報價可以避免大多數的價格衝擊。',
      },
      {
        q: '應該帶多少現金到斯里蘭卡？',
        a: '許多旅客會視需要從提款機領取盧比，並保留少量美元或信用卡作為備用。請為小費、小餐館、市場與部分售票處準備現金；飯店通常可以刷卡。',
      },
      {
        q: '預算有限時，專屬司機值得嗎？',
        a: '對於一週內遊覽多個地區的情侶或小團體，共乘的專屬車輛，每人的費用往往低於公共交通所耗的時間與計程車轉乘，同時提供更多彈性。',
      },
      {
        q: '斯里蘭卡旅行中，最大的意外費用是什麼？',
        a: '主要文化景點與國家公園的外國人門票，加上野生動物遊吉普車租金，是旅客只編列飯店與餐食預算時，最常低估的費用。',
      },
      {
        q: '斯里蘭卡的飯店何時最便宜？',
        a: '在南部與西部海岸的12月至3月之外，且避開主要假期時，房價會下降。東海岸的旺季時間不同，所以請讓您的海灘地區配合季節，以獲得更好的價值。',
      },
      {
        q: '在斯里蘭卡的行程中用什麼貨幣付款？',
        a: '日常費用請以斯里蘭卡盧比支付。匯率每天變動，所以出發前請查詢即時匯率。我們會事先清楚報價您的專屬行程，並列出內含項目。',
      },
      {
        q: '如何取得斯里蘭卡專屬行程的確切價格？',
        a: '請寄上您的日期、人數與飯店等級，我們的當地團隊會回覆免費的逐項報價。您直接向我們預訂，沒有中間商，付款前也會清楚列出內含項目。',
      },
    ],
    ctaTitle: '取得符合您日期的清楚報價',
    ctaBody:
      '告訴我們您的旅行期間、人數與步調，我們會概述附透明內含項目的專屬行程，讓您在預訂前就清楚自己付的是什麼。直接向我們的當地團隊預訂：免費報價、說英語的司機兼導遊，沒有中間商。',
    ctaLabel: '取得免費報價',
    relatedTours: [
      { pageId: 'tour5', label: '5天斯里蘭卡行程' },
      { pageId: 'tour7', label: '7天斯里蘭卡專屬行程' },
      { pageId: 'tours', label: '所有斯里蘭卡專屬行程套裝' },
    ],
    relatedDestinations: [
      { pageId: 'destElla', label: '艾拉' },
      { pageId: 'destGalle', label: '加勒' },
    ],
    relatedGuides: [
      { pageId: 'guidePrivateDriver', label: '專屬司機兼導遊' },
      { pageId: 'guideFood', label: '斯里蘭卡美食指南' },
    ],
  },
};
