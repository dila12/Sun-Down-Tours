import type { ArticleContent } from '../articles/types';

/**
 * Sri Lanka safari guide (pageId: guideSafari).
 * English is the full BaseArticle; other locales overlay text by index.
 */
export const SAFARI_GUIDE: ArticleContent = {
  en: {
    h1: 'Sri Lanka Safari Tours: Jeeps, National Parks and Game Drives',
    lead: 'A Sri Lanka safari is a jeep game drive through national parks, not the open-bush format of East Africa. Understanding how bookings work, which park fits your dates and what a morning drive realistically delivers will save you from disappointment and from paying twice for the same muddy track.',
    heroImage: 'assets/img/5daysTours/33.webp',
    heroAlt: 'Open safari jeep on a game drive in a Sri Lankan national park',
    sections: [
      {
        id: 'howSafarisWork',
        title: 'How safaris actually work in Sri Lanka',
        body: 'Every visitor needs a park entrance ticket, a registered safari jeep and in most parks a tracker from the wildlife department who joins the vehicle at the gate. Your driver guide handles timing and driving; the tracker reads tracks and coordinates with other jeeps on sightings. Drives typically last three to four hours; full day options exist in some parks but are tiring and rarely better for leopards.\n\nYou cannot self drive inside major parks. The jeep, driver and tracker are booked as a package, either through your tour operator or directly with a licensed safari company near the park entrance.',
      },
      {
        id: 'jeepBooking',
        title: 'Booking jeeps: through your tour or at the gate',
        body: 'The cleanest approach on a private round tour is to let your chauffeur company reserve the jeep, entrance slots and preferred drive time when they build the itinerary especially for Yala, where morning entry queues can be long in peak season. Last minute jeeps at the gate are sometimes available but quality varies wildly.\n\nAsk whether the quoted rate includes park fees, tracker tips and VAT. Cheaper online rates often exclude the foreign visitor ticket, which is paid separately at the counter in US dollars or rupees. Shared jeeps (joining strangers) cut cost but remove flexibility on stops and time at sightings.',
      },
      {
        id: 'parkComparison',
        title: 'Yala vs Udawalawe vs Wilpattu vs Minneriya',
        body: 'Yala Block I: leopards, crocodiles, varied scenery the busiest park and the one most sensitive to crowds and annual closure (usually around September). Udawalawe: open grassland optimised for elephants; easier with young children and shorter transfers from the south coast. Wilpattu: forest lakes, leopards and sloth bears with fewer jeeps but longer, slower drives. Minneriya/Kaudulla: seasonal elephant gatherings near Sigiriya superb when water levels are right, quiet otherwise.\n\nOne park per region per trip is enough for most travellers. Stacking Yala and Udawalawe back to back only makes sense if wildlife is the main focus of the holiday.',
      },
      {
        id: 'driveTiming',
        title: 'Morning vs evening drives',
        body: 'Morning drives (entry from roughly 6:00 to 6:30) are cooler, better lit for photography and statistically stronger for leopard movement before midday heat. Evening drives catch elephants heading to water and dramatic light, but dust, lower contrast and tired animals after a hot day can make photography harder.\n\nMany visitors do one morning drive only; two drives on consecutive days beat one marathon session. Full day packages sound comprehensive but involve long idle periods leopards are rarely active at noon.',
      },
      {
        id: 'whatToBring',
        title: 'What to pack and wear on a game drive',
        body: 'Neutral colours (khaki, olive, grey) help; bright white and neon stand out and attract dust. Layer up open jeeps are cold at dawn and hot by 10:00. Binoculars matter more than a long zoom lens; a rain cover for gear helps in sudden showers.\n\nSunscreen, hat, insect repellent and a dust mask or buff are underrated. Toilets are scarce inside parks use facilities at the gate before entry. Plastic bags are restricted; carry water in reusable bottles.',
      },
      {
        id: 'expectations',
        title: 'Realistic expectations and etiquette',
        body: 'A safari is not a zoo guarantee. You may see elephants, deer, crocodiles and peacocks on every drive and still miss a leopard that is normal. Drivers who race between sightings or block animal paths create stress for wildlife and a worse experience for everyone; politely ask to hang back if your jeep is behaving badly.\n\nTip the tracker separately if they added real value. Review your photos and memories, not just checklist species Sri Lanka’s parks reward patience over a single Instagram moment.',
      },
    ],
    faq: [
      {
        q: 'Do I need to book Yala safari in advance?',
        a: 'Yes, during peak season (especially December to March and July to August weekends). Your tour operator or a licensed safari company should reserve jeep and entry slot; walk up availability exists off peak but is not reliable.',
      },
      {
        q: 'How much does a safari jeep cost in Sri Lanka?',
        a: 'A half day private jeep at Yala, Wilpattu or Udawalawe usually costs about USD 30 to 70 per jeep (up to 6 guests), plus the foreign visitor park ticket of roughly USD 35 to 45 per adult once taxes and service fees are added. Full day safaris and premium jeeps cost more. Shared jeeps are cheaper per seat; a private jeep gives you full control of timing and stops. On our private tours the jeep and park entry are booked for you as part of the itinerary.',
      },
      {
        q: 'Which is the best national park for a safari in Sri Lanka?',
        a: 'Yala is best for leopards and the classic safari experience, Wilpattu is quieter with fewer jeeps and good leopard and sloth bear odds, Udawalawe is the most reliable park for elephants, and Minneriya or Kaudulla are best for the large elephant gatherings from roughly July to September. Most first visits include one park, chosen to fit the route.',
      },
      {
        q: 'Is Yala or Udawalawe better?',
        a: 'Yala for leopards and habitat variety; Udawalawe for reliable elephant sightings and a gentler, more open landscape. Many itineraries include one, not both, unless wildlife is the primary focus.',
      },
      {
        q: 'Can children join a safari in Sri Lanka?',
        a: 'Yes Udawalawe and Minneriya are often easier than long, bumpy Yala drives. Bring snacks, sun protection and realistic expectations about early starts and toilet breaks.',
      },
      {
        q: 'What time should we start a morning safari?',
        a: 'Be at the park gate around 5:45 to 6:00 for the first entry wave. Later starts mean more jeeps ahead of you on popular leopard routes.',
      },
    ],
    ctaTitle: 'We handle jeep bookings on your route',
    ctaBody: 'Our private tours include coordinated park entries, reputable jeep partners and sensible drive timing so safari day fits smoothly between culture, hills and coast.',
    ctaLabel: 'Plan a safari day',
    relatedTours: [
      { pageId: 'tour5', label: '5 Day Sri Lanka Tour' },
      { pageId: 'tour7', label: '7 Day Sri Lanka Private Tour' },
      { pageId: 'tour8', label: '8 Day Sri Lanka Tour' },
    ],
    relatedDestinations: [
      { pageId: 'destYala', label: 'Yala National Park' },
      { pageId: 'destSigiriya', label: 'Sigiriya' },
    ],
    relatedGuides: [
      { pageId: 'guideWildlife', label: 'Sri Lanka Wildlife Guide' },
      { pageId: 'guideBestTime', label: 'Best Time to Visit Sri Lanka' },
      { pageId: 'guidePacking', label: 'Sri Lanka Packing Guide' },
    ],
  },

  de: {
    h1: 'Sri Lanka Safari Ratgeber: Jeeps, Parks und was Sie bei Game Drives erwartet',
    lead: 'Safaris in Sri Lanka sind Jeep Pirschfahrten durch Nationalparksicht das offene Busch Format Ostafrikas. Wer Buchung, passenden Park und realistische Morgenerlebnisse versteht, spart Enttäuschung und doppelte Kosten für dieselbe staubige Piste.',
    heroAlt: 'Offener Safari Jeep auf Pirschfahrt in einem srilankischen Nationalpark',
    sections: [
      {
        title: 'So funktionieren Safaris in Sri Lanka wirklich',
        body: 'Jeder Besucher braucht Parkticket, registrierten Safari Jeep und in den meisten Parks einen Tracker der Wildschutzbehörde am Tor. Ihr Fahrer Guide steuert Timing und Fahrt; der Tracker liest Spuren und koordiniert Sichtungen. Fahrten dauern typisch drei bis vier Stunden; Ganztagesoptionen gibt es, sind aber anstrengend und selten besser für Leoparden.\n\nSelbstfahren in grossen Parks ist nicht erlaubt. Jeep, Fahrer und Tracker werden als Paket gebucht über Ihren Reiseveranstalter oder lizenzierte Safari Firmen am Parkeingang.',
      },
      {
        title: 'Jeep buchen: über die Tour oder am Tor',
        body: 'Auf einer privaten Rundreise ist es am saubersten, wenn Ihre Chauffeur Firma Jeep, Einlass und Wunschzeit mitplant besonders in Yala, wo morgens in der Hochsaison Schlangen entstehen. Last Minute Jeeps am Tor gibt es manchmal, Qualität schwankt stark.\n\nFragen Sie, ob Parkgebuhr, Tracker Trinkgeld und MwSt. enthalten sind. Günstige Onlinepreise schliessen oft das Ausländerticket aus, das separat am Schalter gezahlt wird. Geteilte Jeeps sparen Geld, aber nicht Flexibilität.',
      },
      {
        title: 'Yala vs Udawalawe vs Wilpattu vs Minneriya',
        body: 'Yala Block I: Leoparden, Krokodile, abwechslungsreiche Landschaftelebtester Park, empfindlich gegenüber Andrang und jährlicher Schliessung (meist um September). Udawalawe: offenes Grasland für Elefanten; kinderfreundlicher, kürzere Anfahrt von der Südküste. Wilpattu: Waldseen, Leoparden und Lippenbären mit weniger Jeeps, aber langsameren Fahrten. Minneriya/Kaudulla: saisonale Elefantenversammlungen nahe Sigiriya grandios bei passendem Wasserstand.\n\nEin Park pro Region reicht den meisten Reisenden. Yala und Udawalawe direkt hintereinander lohnt nur, wenn Wildtiere im Mittelpunkt stehen.',
      },
      {
        title: 'Morgen- vs Abendfahrten',
        body: 'Morgenfahrten (Einlass ab ca. 6:00 bis 6:30) sind kühler, fotografisch besser beleuchtet und statistisch starker für Leoparden vor der Mittagshitze. Abendfahrten treffen Elefanten am Wasser und bieten dramatisches Licht aber Staub und Müdigkeit nach heissem Tag erschweren Fotos.\n\nViele Gäste fahren nur einmal morgens; zwei Fahrten an aufeinanderfolgenden Tagen schlagen eine Marathon Session. Ganztagespakete klingen umfassend, bringen aber lange Leerlaufphasen Leoparden sind mittags selten aktiv.',
      },
      {
        title: 'Was Sie zur Pirschfahrt mitnehmen sollten',
        body: 'Neutrale Farben (Khaki, Olive, Grau) helfen; knalliges Weiss zieht Staub an. Schichten kleiden offene Jeeps sind morgens kalt und gegen 10:00 heiss. Fernglas schlägt oft ein langes Tele; Regenschutz für die Kamera hilft bei Schauern.\n\nSonnencreme, Hut, Mückenschutz und Staubmaske sind unterschätzt. Toiletten im Park sind rar vor dem Tor nutzen. Plastiktüten sind eingeschränkt; Wasser in Mehrwegflaschen mitbringen.',
      },
      {
        title: 'Realistische Erwartungen und Etikette',
        body: 'Safari ist kein Zoo Garantie. Elefanten, Hirsche, Krokodile und Pfauen sind häufig ein Leopard kann trotzdem ausbleiben, das ist normal. Fahrer, die hetzen oder Tiere blockieren, stressen Wildtiere und andere Gäste; höflich bitten, Abstand zu halten.\n\nTracker separat trinkgelden, wenn sie echten Mehrwert boten. Erinnerungen zahlen mehr als eine Spezies Checkliste Sri Lankas Parks belohnen Geduld.',
      },
    ],
    faq: [
      {
        q: 'Muss ich Yala Safari im Voraus buchen?',
        a: 'Ja, in der Hochsaison (besonders Dezember bis März und Wochenenden im Juli/August). Ihr Veranstalter oder lizenzierte Safari Firma sollte Jeep und Einlass reservieren; spontan geht off season manchmal, ist aber unzuverlässig.',
      },
      {
        q: 'Was kostet ein Safari Jeep?',
        a: 'Preise variieren nach Park und Saison; Jeep Paket plus separates Ausländerticket. Geteilte Jeeps pro Sitz günstiger; private Jeeps volle Kontrolle über Zeit und Stopps.',
      },
      {
        q: 'Yala oder Udawalawe was ist besser?',
        a: 'Yala für Leoparden und Vielfalt; Udawalawe für verlässliche Elefanten und sanfteres Gelände. Die meisten Routen wahlen einen Park, nicht beide.',
      },
      {
        q: 'Können Kinder mit auf Safari?',
        a: 'Ja Udawalawe und Minneriya sind oft einfacher als lange, holprige Yala Fahrten. Snacks, Sonnenschutz und realistische Erwartungen an frühe Starts helfen.',
      },
      {
        q: 'Wann sollte die Morgensafari starten?',
        a: 'Am Parktor gegen 5:45 bis 6:00 für die erste Einlasswelle. Später heisst mehr Jeeps vor Ihnen auf beliebten Leopardrouten.',
      },
    ],
    ctaTitle: 'Wir übernehmen Jeep Buchungen auf Ihrer Route',
    ctaBody: 'Unsere privaten Touren koordinieren Parkeintritt, seriöse Jeep Partner und sinnvolle Fahrzeiten damit der Safari Tag zwischen Kultur, Bergen und Küste passt.',
    ctaLabel: 'Safari Tag planen',
    relatedTours: [
      { pageId: 'tour5', label: '5 tägige Sri Lanka Rundreise' },
      { pageId: 'tour7', label: '7 tägige private Sri Lanka Rundreise' },
      { pageId: 'tour8', label: '8 tägige Sri Lanka Rundreise' },
    ],
    relatedDestinations: [
      { pageId: 'destYala', label: 'Yala Nationalpark' },
      { pageId: 'destSigiriya', label: 'Sigiriya' },
    ],
    relatedGuides: [
      { pageId: 'guideWildlife', label: 'Sri Lanka Tierwelt Ratgeber' },
      { pageId: 'guideBestTime', label: 'Beste Reisezeit für Sri Lanka' },
      { pageId: 'guidePacking', label: 'Sri Lanka Packliste Ratgeber' },
    ],
  },

  fr: {
    h1: 'Guide safari au Sri Lanka : jeeps, parcs et attentes réalistes',
    lead: 'Les safaris au Sri Lanka sont des sorties en jeep dans les parcs nationauxas le format brousse ouverte d’Afrique de l’Est. Comprendre réservations, choix du parc et ce qu’apporte vraiment une sortie matinale évite déception et double paiement pour la même piste poussiéreuse.',
    heroAlt: 'Jeep safari ouvert en game drive dans un parc national du Sri Lanka',
    sections: [
      {
        title: 'Comment fonctionnent vraiment les safaris au Sri Lanka',
        body: 'Chaque visiteur a besoin d’un billet d’entrée, d’un jeep safari enregistre et dans la plupart des parcs d’un tracker du département faune qui monte à la porte. Votre chauffeur guide gère timing et conduite ; le tracker lit les pistes et coordonne les observations. Les sorties durent typiquement trois à quatre heures ; les journées complètes existent mais fatiguent et améliorent rarement les chances de leopard.\n\nPas de conduite personnelle dans les grands parcs. Jeep, chauffeur et tracker se réservent en forfait via votre opérateur ou une société safari agréée près de l’entrée.',
      },
      {
        title: 'Réserver le jeep : via le circuit ou à la porte',
        body: 'Sur un circuit privé, le plus propre est de laisser votre société de chauffeur réserver jeep, créneaux d’entrée et horaire surtout à Yala, où les files matinales peuvent être longues en haute saison. Des jeeps de dernière minute existent parfois à la porte, avec une qualité très variable.\n\nDemandez si les frais de parc, pourboires tracker et TVA sont inclus. Les tarifs bas en ligne excluent souvent le billet visiteur étranger, paye séparément au guichet. Jeeps partages moins chers, moins flexibles.',
      },
      {
        title: 'Yala vs Udawalawe vs Wilpattu vs Minneriya',
        body: 'Yala bloc I : léopards, crocodiles, paysages variés parc le plus fréquente, sensible à la foule et à la fermeture annuelle (souvent vers septembre). Udawalawe : savane ouverte pour éléphants ; plus facile avec enfants, transferts plus courts depuis le sud. Wilpattu : lacs forestiers, léopards et ours lippus, moins de jeeps, drives plus lents. Minneriya/Kaudulla : rassemblements d’éléphants saisonniers près de Sigiriya superbes si le niveau d’eau convient.\n\nUn parc par région suffit à la plupart des voyageurs. Enchainer Yala et Udawalawe n’a de sens que si la faune est la priorité absolue.',
      },
      {
        title: 'Sorties du matin vs du soir',
        body: 'Le matin (entrée vers 6h00 à 6h30) : plus frais, meilleure lumière photo, plus de mouvement de leopard avant la chaleur de midi. Le soir : éléphants vers l’eau et belle lumière mais poussière, contraste faible et animaux fatigues compliquent la photo.\n\nBeaucoup ne font qu’une sortie matinale ; deux drives sur jours consécutifs valent mieux qu’une marathon. Les forfaits journée entière sonnent complets mais impliquent de longues périodes d’attente les léopards sont rarement actifs a midi.',
      },
      {
        title: 'Quoi emporter et porter en game drive',
        body: 'Couleurs neutres (kaki, olive, gris) ; le blanc vif attire la poussière. Habillez vous en couches jeeps ouverts froids à l’aube, chauds vers 10h. Jumelles plus utiles qu’un long teleobjectif ; housse pluie pour le matériel.\n\nCreme solaire, chapeau, anti moustiques et masque poussière sous estimes. Toilettes rares dans les parcs utilisez celles de la porte avant l’entrée. Sacs plastique restreints ; eau en bouteille réutilisable.',
      },
      {
        title: 'Attentes réalistes et étiquette',
        body: 'Un safari n’est pas une garantie de zoo. Éléphants, cerfs, crocodiles et paons sont fréquents ; manquer un leopard est normal. Les chauffeurs qui courent ou bloquent les animaux stressent la faune demandez poliment de reculer si votre jeep dérape.\n\nPourboire au tracker séparément s’il a apporte une vraie valeur. Souvenirs et photos comptent plus qu’une liste d’espèces les parcs du Sri Lanka récompensent la patience.',
      },
    ],
    faq: [
      {
        q: 'Faut il réserver Yala à l’avance ?',
        a: 'Oui en haute saison (surtout décembre à mars et week ends juillet à août). Votre opérateur ou société safari agréée doit réserver jeep et créneau ; le walk in existe hors pic mais n’est pas fiable.',
      },
      {
        q: 'Combien coûte un jeep safari ?',
        a: 'Varie selon parc et saison ; forfait jeep plus billet étranger sépare. Jeeps partages moins chers par place ; jeep privé contrôle total du timing.',
      },
      {
        q: 'Yala ou Udawalawe lequel choisir ?',
        a: 'Yala pour léopards et variété ; Udawalawe pour éléphants fiables et paysage plus doux. La plupart des itinéraires n’en incluent qu’un.',
      },
      {
        q: 'Les enfants peuvent ils venir en safari ?',
        a: 'Oui Udawalawe et Minneriya sont souvent plus faciles que de longs drives cahoteux à Yala. Collations, protection solaire et attentes réalistes sur les départs matinaux.',
      },
      {
        q: 'A quelle heure commencer le matin ?',
        a: 'À la porte vers 5h45 à 6h00 pour la première vague d’entrée. Plus tard signifie plus de jeeps devant vous sur les routes leopard.',
      },
    ],
    ctaTitle: 'Nous gérons les réservations jeep sur votre route',
    ctaBody: 'Nos circuits privés coordonnent entrées parc, partenaires jeep fiables et horaires sensesour que le jour safari s’inséré entre culture, montagnes et côte.',
    ctaLabel: 'Planifier un jour safari',
    relatedTours: [
      { pageId: 'tour5', label: 'Circuit de 5 jours au Sri Lanka' },
      { pageId: 'tour7', label: 'Circuit privé de 7 jours au Sri Lanka' },
      { pageId: 'tour8', label: 'Circuit de 8 jours au Sri Lanka' },
    ],
    relatedDestinations: [
      { pageId: 'destYala', label: 'Parc national de Yala' },
      { pageId: 'destSigiriya', label: 'Sigiriya' },
    ],
    relatedGuides: [
      { pageId: 'guideWildlife', label: 'Guide faune du Sri Lanka' },
      { pageId: 'guideBestTime', label: 'Meilleure période pour le Sri Lanka' },
      { pageId: 'guidePacking', label: 'Guide des bagages pour le Sri Lanka' },
      { pageId: 'marketFrance', label: 'Voyage depuis la France' },
    ],
  },

  it: {
    h1: 'Guida safari nello Sri Lanka: jeep, parchi e cosa aspettarsi dai game drive',
    lead: 'I safari nello Sri Lanka sono uscite in jeep nei parchi nazionalion il formato savana aperta dell’Africa orientale. Capire prenotazioni, parco giusto e cosa offre davvero un mattino evita delusioni e doppi pagamenti sulla stessa pista polverosa.',
    heroAlt: 'Jeep safari aperta in game drive in un parco nazionale dello Sri Lanka',
    sections: [
      {
        title: 'Come funzionano davvero i safari nello Sri Lanka',
        body: 'Ogni visitatore ha bisogno di biglietto d’ingresso, jeep safari registrata e maggior parte dei parchidel dipartimento fauna che sale al cancello. L’autista guida gestisce tempi e guida; il tracker legge le tracce e coordina gli avvistamenti. Le uscite durano tipicamente tre a quattro ore; opzioni full day esistono ma stancano e raramente migliorano i leopardi.\n\nNon si guida da soli nei grandi parchi. Jeep, autista e tracker si prenotano in pacchettomite tour operator o società safari autorizzata vicino all’ingresso.',
      },
      {
        title: 'Prenotare la jeep: tramite il tour o al cancello',
        body: 'In un tour privato conviene far riservare jeep, ingressi e orario preferito alla società del chauffeuroprattutto a Yala, dove le code mattutine in alta stagione possono essere lunghe. Jeep last minute al cancello a volte ci sono, con qualità molto variabile.\n\nChiedete se fee del parco, mance al tracker e IVA sono incluse. Tariffe basse online spesso escludono il ticket straniero, pagato separatamente allo sportello. Jeep condivise costano meno, flex zero.',
      },
      {
        title: 'Yala vs Udawalawe vs Wilpattu vs Minneriya',
        body: 'Yala blocco I: leopardi, coccodrilli, scenari vari parco più affollato, sensibile a folla e chiusura annuale (di solito verso settembre). Udawalawe: prateria aperta per elefanti; più facile con bambini, trasferimenti più corti dal sud. Wilpattu: laghi forestali, leopardi e orsi labiati, meno jeep, drive più lenti. Minneriya/Kaudulla: raduni stagionali di elefanti vicino Sigiriyapettacolari con livello d’acqua giusto.\n\nUn parco per regione basta alla maggior parte dei viaggiatori. Yala e Udawalawe di fila ha senso solo se la fauna e il focus principale.',
      },
      {
        title: 'Drive mattutini vs serali',
        body: 'Il mattino (ingresso circa 6:00 a 6:30) e più fresco, meglio per foto e statisticamente più forte per leopardi prima del caldo di mezzogiorno. La sera: elefanti verso l’acqua e luce drammaticaa polvere, contrasto basso e animali stanchi complicano lo scatto.\n\nMolti fanno solo un mattino; due drive in giorni consecutivi battono una maratona. I pacchetti full day suonano completi ma hanno lunghe attese i leopardi a mezzogiorno sono rari.',
      },
      {
        title: 'Cosa portare e indossare in game drive',
        body: 'Colori neutri (khaki, oliva, grigio); il bianco accattivante attira polvere. Vestite a strati jeep aperte fredde all’alba, calde verso le 10. Binocolo spesso più utile di un tele lungo; copertura antipioggia per la gear.\n\nCrema solare, cappello, repellente e mascherina antipolvere sottovalutati. Servizi igienici rari dentro i parchi usate quelli al cancello prima dell’ingresso. Sacchetti di plastica limitati; acqua in borraccia riutilizzabile.',
      },
      {
        title: 'Aspettative realistiche ed etichetta',
        body: 'Il safari non e garanzia da zoo. Elefanti, cervi, coccodrilli e pavoni sono frequenti; mancare un leopardo e normale. Autisti che corrono o bloccano animali stressano la fauna chiedete educatamente di tenere distanza se la jeep eccede.\n\nMancia al tracker a parte se ha aggiunto valore reale. Ricordi e foto contano più di una checklist di specie i parchi dello Sri Lanka premiano la pazienza.',
      },
    ],
    faq: [
      {
        q: 'Bisogna prenotare Yala in anticipo?',
        a: 'Si in alta stagione (soprattutto dicembre a marzo e weekend luglio a agosto). Tour operator o società safari autorizzata dovrebbero riservare jeep e slot; walk in off season a volte possibile, non affidabile.',
      },
      {
        q: 'Quanto costa una jeep safari?',
        a: 'Varia per parco e stagione; pacchetto jeep plus ticket straniero separato. Jeep condivise meno per posto; jeep privata controllo totale su tempi e soste.',
      },
      {
        q: 'Yala o Udawalaweuale è meglio?',
        a: 'Yala per leopardi e varietà; Udawalawe per elefanti affidabili e paesaggio più dolce. La maggior parte degli itinerari ne include uno solo.',
      },
      {
        q: 'I bambini possono fare safari?',
        a: 'Sidawalawe e Minneriya sono spesso più facili dei lunghi drive sconnessi a Yala. Snack, protezione solare e aspettative realistiche su partenze mattutine.',
      },
      {
        q: 'A che ora iniziare la mattina?',
        a: 'Al cancello verso 5:45 a 6:00 per la prima ondata d’ingresso. Più tardi significa più jeep davanti sulle rotte leopardo.',
      },
    ],
    ctaTitle: 'Gestiamo le prenotazioni jeep sulla vostra route',
    ctaBody: 'I nostri tour privati coordinano ingressi parco, partner jeep affidabili e orari sensatii il giorno safari si inserisce tra cultura, colline e costa.',
    ctaLabel: 'Pianifica un giorno safari',
    relatedTours: [
      { pageId: 'tour5', label: 'Tour di 5 giorni in Sri Lanka' },
      { pageId: 'tour7', label: 'Tour privato di 7 giorni in Sri Lanka' },
      { pageId: 'tour8', label: 'Tour di 8 giorni in Sri Lanka' },
    ],
    relatedDestinations: [
      { pageId: 'destYala', label: 'Parco nazionale di Yala' },
      { pageId: 'destSigiriya', label: 'Sigiriya' },
    ],
    relatedGuides: [
      { pageId: 'guideWildlife', label: 'Guida alla fauna dello Sri Lanka' },
      { pageId: 'guideBestTime', label: 'Periodo migliore per lo Sri Lanka' },
      { pageId: 'guidePacking', label: 'Guida ai bagagli per lo Sri Lanka' },
      { pageId: 'marketItaly', label: 'Viaggio dall’Italia' },
    ],
  },

  es: {
    h1: 'Guía de safari en Sri Lanka: jeeps, parques y que esperar en los game drives',
    lead: 'Los safaris en Sri Lanka son salidas en jeep por parques nacionalesel formato de sabana abierta de Africa oriental. Entender reservas, parque adecuado y lo que aporta de verdad una mañana evita decepciones y pagar dos veces la misma pista polvorienta.',
    heroAlt: 'Jeep safari abierto en game drive en un parque nacional de Sri Lanka',
    sections: [
      {
        title: 'Como funcionan realmente los safaris en Sri Lanka',
        body: 'Cada visitante necesita entrada al parque, jeep safari registrado y mayoriar del departamento de fauna que sube en la puerta. Su chofer guía maneja tiempos y conducción; el tracker lee huellas y coordina avistamientos. Las salidas duran típicamente tres a cuatro horas; existen jornadas completas pero cansan y rara vez mejoran los leopardos.\n\nNo se puede conducir por cuenta propia en los grandes parques. Jeep, conductor y tracker se reservan en paquete operador o empresa safari autorizada junto a la entrada.',
      },
      {
        title: 'Reservar el jeep: con el tour o en la puerta',
        body: 'En un tour privado lo más limpio es que su empresa de chofer reserve jeep, horario de entrada y drive preferido especialmente en Yala, donde las colas matutinas pueden ser largas en temporada alta. Jeeps de última hora en la puerta a veces existen, con calidad muy variable.\n\nPregunten si incluyen tarifa del parque, propinas al tracker e IVA. Tarifas baratas online suelen excluir el ticket extranjero, pagado aparte en taquilla. Jeeps compartidos cuestan menos pero sin flexibilidad.',
      },
      {
        title: 'Yala vs Udawalawe vs Wilpattu vs Minneriya',
        body: 'Yala bloque I: leopardos, cocodrilos, paisaje variado parque más concurrido, sensible a multitudes y cierre anual (normalmente hacia septiembre). Udawalawe: pradera abierta para elefantes; más fácil con niños, traslados más cortos desde el sur. Wilpattu: lagos forestales, leopardos y osos labiados, menos jeeps, drives más lentos. Minneriya/Kaudulla: concentraciones estacionales de elefantes cerca de Sigiriya espectaculares con buen nivel de agua.\n\nUn parque por región basta a la mayoría. Encadenar Yala y Udawalawe solo tiene sentido si la fauna es el foco principal.',
      },
      {
        title: 'Drives matutinos vs vespertinos',
        body: 'Por la mañana (entrada ~6:00 a 6:30) hace más fresco, mejor luz fotográfica y más movimiento de leopardo antes del calor del mediodía. Por la tarde: elefantes hacia el agua y luz dramática pero polvo, bajo contraste y animales cansados complican la foto.\n\nMuchos hacen solo una mañana; dos drives en días consecutivos superan una maratón. Paquetes de día completo suenan integrales pero implican largas esperas los leopardos rara vez están activos al mediodía.',
      },
      {
        title: 'Que llevar y vestir en un game drive',
        body: 'Colores neutros (caqui, oliva, gris); el blanco llamativo atrae polvo. Vistan capas jeeps abiertos fríos al amanecer, calurosos hacia las 10. Prismáticos suelen importar más que un tele largo; funda antilluvia para el equipo.\n\nProtector solar, sombrero, repelente y mascarilla antipolvo infravalorados. Baños escasos dentro del parque usen los de la puerta antes de entrar. Bolsas plásticas restringidas; agua en botella reutilizable.',
      },
      {
        title: 'Expectativas realistas y etiqueta',
        body: 'Un safari no garantiza zoo. Elefantes, ciervos, cocodrilos y pavos reales son frecuentes; no ver un leopardo es normal. Conductores que corren o bloquean animales estresan la fauna pidan con cortesía que mantengan distancia si el jeep excede.\n\nPropina al tracker aparte si aportó valor real. Recuerdos y fotos cuentan más que una lista de especies los parques de Sri Lanka premian la paciencia.',
      },
    ],
    faq: [
      {
        q: 'Hay que reservar Yala con antelación?',
        a: 'Si en temporada alta (especialmente diciembre a marzo y fines de semana julio a agosto). Operador o empresa safari autorizada deben reservar jeep y horario; walk in fuera de pico a veces posible, no fiable.',
      },
      {
        q: 'Cuanto cuesta un jeep safari?',
        a: 'Varia por parque y temporada; paquete jeep más ticket extranjero aparte. Jeeps compartidos menos por asiento; jeep privado control total de tiempos y paradas.',
      },
      {
        q: 'Yala o Udawalawe cual es mejor?',
        a: 'Yala para leopardos y variedad; Udawalawe para elefantes fiables y paisaje más suave. La mayoría de itinerarios incluyen uno solo.',
      },
      {
        q: 'Pueden ir niños al safari?',
        a: 'Si Udawalawe y Minneriya suelen ser más fáciles que largos drives bacheados en Yala. Snacks, protección solar y expectativas realistas sobre salidas tempranas.',
      },
      {
        q: 'A que hora empezar por la mañana?',
        a: 'En la puerta hacia 5:45 a 6:00 para la primera oleada de entrada. Más tarde significa más jeeps delante en rutas de leopardo.',
      },
    ],
    ctaTitle: 'Gestionamos reservas de jeep en su ruta',
    ctaBody: 'Nuestros tours privados coordinan entradas al parque, socios jeep fiables y horarios sensatos para que el día safari encaje entre cultura, montañas y costa.',
    ctaLabel: 'Planificar un día safari',
    relatedTours: [
      { pageId: 'tour5', label: 'Tour de 5 días por Sri Lanka' },
      { pageId: 'tour7', label: 'Tour privado de 7 días por Sri Lanka' },
      { pageId: 'tour8', label: 'Tour de 8 días por Sri Lanka' },
    ],
    relatedDestinations: [
      { pageId: 'destYala', label: 'Parque Nacional de Yala' },
      { pageId: 'destSigiriya', label: 'Sigiriya' },
    ],
    relatedGuides: [
      { pageId: 'guideWildlife', label: 'Guía de fauna de Sri Lanka' },
      { pageId: 'guideBestTime', label: 'Mejor época para visitar Sri Lanka' },
      { pageId: 'guidePacking', label: 'Guía de equipaje para Sri Lanka' },
      { pageId: 'marketSpain', label: 'Viajar desde España' },
    ],
  },

  pl: {
    h1: 'Przewodnik safari po Sri Lance: jeepy, parki i czego oczekiwać na game drive',
    lead: 'Safari na Sri Lance to wyjazdy jeepami po parkach narodowychie format otwartej sawanny Afryki Wschodniej. Zrozumienie rezerwacji, właściwego parku i tego, co naprawdę daje poranek, oszczędza rozczarowanie i podwójnej opłaty za te sama pylista drogę.',
    heroAlt: 'Otwarty jeep safari na game drive w parku narodowym na Sri Lance',
    sections: [
      {
        title: 'Jak naprawdę działają safari na Sri Lance',
        body: 'Każdy gość potrzebuje biletu wstępu, zarejestrowanego jeepa safari i w większości parków trackera z departamentu przyrody, który wsiada przy bramce. Kierowca przewodnik zarządza czasem i jazda; tracker czyta tropy i koordynuje obserwacje. Wyjazdy trwają zwykle trzy to cztery godziny; opcje calodniowe istnieją, ale męczą i rzadko poprawiają szanse na lamparty.\n\nSamodzielna jazda w dużych parkach jest niedozwolona. Jeep, kierowca i tracker rezerwuje się w pakiecie przez touroperatora lub licencjonowana firmę safari przy wejściu.',
      },
      {
        title: 'Rezerwacja jeepa: przez tour czy przy bramce',
        body: 'W prywatnym tourze najczysciej, gdy firma chauffeur rezerwuje jeep, slot wejścia i preferowany drive zwłaszcza w Yali, gdzie poranne kolejki w szczycie sezonu bywają długie. Jeepy last minute przy bramce czasem są, jakość bardzo zróżnicowana.\n\nZapytajcie, czy w cenie są opłaty parkowe, napiwki dla trackera i VAT. Tanie stawki online często wykluczają bilet dla cudzoziemców, płatny osobno w kasie. Wspólne jeepy tańsze, mniej elastyczne.',
      },
      {
        title: 'Yala vs Udawalawe vs Wilpattu vs Minneriya',
        body: 'Yala blok I: lamparty, krokodyle, zróżnicowany krajobraz najbardziej ruchliwy park, wrażliwy na tłumy i roczne zamknięcie (zwykle wrzesień). Udawalawe: otwarta trawa pod słonie; łatwiej z dziećmi, krótsze transfery z południa. Wilpattu: leśne jeziora, lamparty i niedźwiedzie wargowate, mniej jeepow, wolniejsze trasy. Minneriya/Kaudulla: sezonowe zgromadzenia słoni koło Sigiriyi wspaniale przy dobrym poziomie wody.\n\nJeden park na region wystarczy większości. Yala i Udawalawe pod rząd ma sens tylko, gdy dzika przyroda jest głównym celem.',
      },
      {
        title: 'Poranne vs wieczorne wyjazdy',
        body: 'Rano (wejście ok. 6:00 do 6:30) jest chłodniej, lepiej do zdjęć i statystycznie lepiej dla lampartow przed południowym goracem. Wieczorem: słonie przy wodzie i dramatyczne światło ale kurz, niski kontrast i zmęczone zwierzęta utrudniają fotografie.\n\nWielu robi tylko jedno rano; dwa drive’y w kolejnych dniach biją maraton. Pakiety calodniowe brzmią kompleksowo, ale oznaczają długie przestojeamparty w południe rzadko aktywne.',
      },
      {
        title: 'Co spakować i nosić na game drive',
        body: 'Neutralne kolory (khaki, oliwka, szary); jaskrawa biel przyciąga kurz. Ubierajcie warstwowotwarte jeepy zimne o świcie, gorące ok. 10:00. Lornetka często ważniejsza niż długi tele; osłona przeciwdeszczowa na sprzęt.\n\nKrem SPF, kapelusz, repelent i maska przeciwkurzowa niedoceniane. Toalety w parku rzadkiekorzystajcie przy bramce przed wjazdem. Worki plastikowe ograniczone; woda w butelce wielorazowej.',
      },
      {
        title: 'Realistyczne oczekiwania i etykieta',
        body: 'Safari to nie gwarancja zoo. Słonie, jelenie, krokodyle i pawie bywają często; brak lamparta jest normalny. Kierowcy, którzy gonią lub blokują zwierzęta, stresują faunę grzecznie poproście o dystans, jeśli jeep przesadza.\n\nNapiwek dla trackera osobno, jeśli dał realna wartość. Wspomnienia i zdjęcia liczą się bardziej niż checklista gatunków parki Sri Lanki nagradzaja cierpliwość.',
      },
    ],
    faq: [
      {
        q: 'Czy trzeba rezerwować Yala z wyprzedzeniem?',
        a: 'Tak w szczycie sezonu (szczególnie grudzień–marzec i weekendy od lipca do sierpnia). Touroperator lub licencjonowana firma safari powinni zarezerwować jeep i slot; walk in poza szczytem czasem możliwy, niepewny.',
      },
      {
        q: 'Ile kosztuje jeep safari?',
        a: 'Zależy od parku i sezonu; pakiet jeep plus osobny bilet dla cudzoziemca. Wspólne jeepy taniej za miejsce; prywatny jeep pełna kontrola czasu i postojów.',
      },
      {
        q: 'Yala czy Udawalawe co lepsze?',
        a: 'Yala pod lamparty i różnorodność; Udawalawe pod pewne słonie i łagodniejszy krajobraz. Większość tras obejmuje jeden park.',
      },
      {
        q: 'Czy dzieci mogą jechać na safari?',
        a: 'Tak Udawalawe i Minneriya często łatwiejsze niż długie, wyboiste trasy w Yali. Przekąski, ochrona przeciwsloneczna i realistyczne oczekiwania co do wczesnych startów.',
      },
      {
        q: 'O której zacząć poranne safari?',
        a: 'Przy bramce ok. 5:45 do 6:00 na pierwsza fale wjazdu. Później oznacza więcej jeepow przed wami na trasach lampartow.',
      },
    ],
    ctaTitle: 'Załatwiamy rezerwacje jeepow na Waszej trasie',
    ctaBody: 'Nasze prywatne tury koordynuja wejścia do parków, rzetelnych partnerów jeep i sensowne godziny by dzień safari wpasowal się między kulturę, góry i wybrzeże.',
    ctaLabel: 'Zaplanuj dzień safari',
    relatedTours: [
      { pageId: 'tour5', label: '5 dniowa wycieczka po Sri Lance' },
      { pageId: 'tour7', label: '7 dniowa prywatna wycieczka po Sri Lance' },
      { pageId: 'tour8', label: '8 dniowa wycieczka po Sri Lance' },
    ],
    relatedDestinations: [
      { pageId: 'destYala', label: 'Park Narodowy Yala' },
      { pageId: 'destSigiriya', label: 'Sigiriya' },
    ],
    relatedGuides: [
      { pageId: 'guideWildlife', label: 'Przewodnik po dzikiej przyrodzie Sri Lanki' },
      { pageId: 'guideBestTime', label: 'Najlepszy czas na Sri Lanke' },
      { pageId: 'guidePacking', label: 'Przewodnik pakowania na Sri Lanke' },
      { pageId: 'marketPoland', label: 'Wakacje z Polski' },
    ],
  },

  ru: {
    h1: 'Гид по сафари на Шри Ланке: джипы, парки и чего ждать от выезда в парк',
    lead: 'Сафари на Шри Ланке это выезды на джипах по национальным паркам, а не формат открытой саванны Восточной Африки. Понимание бронирования, выбора парка и реалистичных утренних ожиданий избавит от разочарований и двойной оплаты за ту же пыльную дорогу.',
    heroAlt: 'Открытый сафари джип на маршруте наблюдения за дикой природой в национальном парке Шри Ланки',
    sections: [
      {
        title: 'Как на самом деле устроены сафари на Шри Ланке',
        body: 'Каждому нужен входной билет, зарегистрированный сафари джип и большинстве парковрекер из департамента дикой природы, который садится у ворот. Водитель гид управляет временем и вождением; трекер читает следы и координирует находки. Выезды длятся обычно три–четыре часа; целодневные варианты есть, но утомляют и редко улучшают шансы увидеть leopards.\n\nСамостоятельная езда в крупных парках запрещена. Джип, водитель и трекер бронируются пакетом через туроператора или лицензированную сафари компанию у входа.',
      },
      {
        title: 'Бронирование джипа: через тур или у ворот',
        body: 'В частном туре проще всего, когда компания с водителем резервирует джип, слот входа и желаемое время особенно в Яле, где утренние очереди в пик сезона длинные. Джипы в последний момент у ворот иногда есть, качество сильно различается.\n\nУточняйте, включены ли парковый сбор, чаевые трекеру и НДС. Дешёвые онлайн ставки часто без иностранного билета, который платят отдельно в кассе. Общие джипы дешевле, но без гибкости.',
      },
      {
        title: 'Яла vs Удавалаве vs Вилпатту vs Миннерия',
        body: 'Яла блок I: леопардов, крокодилы, разнообразные ландшафты самый загруженный парк, чувствителен к толпам и ежегодному закрытию (обычно сентябрь). Удавалаве: открытая трава под слонов; проще с детьми, короче трансферы с юга. Вилпатту: лесные озёра, леопардов и медведи губачи, меньше джипов, более медленные маршруты. Миннерия/Каудулла: сезонные скопления слонов у Сигирии впечатляюще при правильном уровне воды.\n\nОдного парка на регион достаточно большинству. Яла и Удавалаве подряд имеет смысл только если природа главный фокус.',
      },
      {
        title: 'Утренние vs вечерние выезды',
        body: 'Утро (вход около 6:00–6:30) прохладнее, лучше для фото и статистически сильнее для леопардов до полуденной жары. Вечер: слоны к воде и драматический свет но пыль, низкий контраст и уставшие животные усложняют съёмку.\n\nМногие делают только одно утро; два выезда подряд в соседние дни лучше марафона. Пакеты на весь день звучат полно, но означают долгие простои леопардов в полдень редко активны.',
      },
      {
        title: 'Что взять и надеть в парк',
        body: 'Нейтральные цвета (хаки, оливковый, серый); яркий белый притягивает пыль. Одевайтесь слоями открытые джипы холодны на рассвете и жарки к 10:00. Бинокль часто важнее длинного телеобъектива; чехол от дождя для техники.\n\nSPF, шляпа, репеллент и маска от пыли недооценены. Туалеты в парке редки воспользуйтесь у ворот до входа. Пластиковые пакеты ограничены; вода в многоразовой бутылке.',
      },
      {
        title: 'Реалистичные ожидания и этикет',
        body: 'Сафари не гарантия зоопарка. Слоны, олени, крокодилы и павлины часты; не увидеть леопардов нормально. Водители, которые гонятся или блокируют животных, стрессируют \u0444\u0430\u0443\u043d\u0443 вежливо попросите держать дистанцию.\n\nЧаевые трекеру отдельно, если он реально помог. Воспоминания и фото важнее чек листа видов парки Шри Ланки награждают терпение.',
      },
    ],
    faq: [
      {
        q: 'Нужно ли бронировать Ялу заранее?',
        a: 'Да в пик сезона (особенно декабрь–март и выходные июль–август). Туроператор или лицензированная сафари компания должны зарезервировать джип и слот; без брони вне пика иногда возможно, но ненадёжно.',
      },
      {
        q: 'Сколько стоит сафари джип?',
        a: 'Зависит от парка и сезона; пакет джипа плюс отдельный иностранный билет. Общие джипы дешевле за место; частный джип полный контроль времени и остановок.',
      },
      {
        q: 'Яла или Удавалаве что лучше?',
        a: 'Яла для леопардов и разнообразия; Удавалаве для надёжных слонов и более мягкого ландшафта. Большинство маршрутов включает один парк.',
      },
      {
        q: 'Можно ли с детьми на сафари?',
        a: 'Да Удавалаве и Миннерия часто проще длинных ухабистых маршрутов в Яле. Перекусы, защита от солнца и реалистичные ожидания от ранних стартов.',
      },
      {
        q: 'Во сколько начинать утреннее сафари?',
        a: 'У ворот около 5:45–6:00 на первую волну входа. Позже больше джипов впереди на маршрутах леопардов.',
      },
    ],
    ctaTitle: 'Мы оформим бронирование джипов на вашем маршруте',
    ctaBody: 'Наши частные туры координируют входы в парки, проверенных партнёров джипов и разумное время чтобы день сафари вписался между культурой, горами и побережьем.',
    ctaLabel: 'Спланировать день сафари',
    relatedTours: [
      { pageId: 'tour5', label: '5 дневный тур по Шри Ланке' },
      { pageId: 'tour7', label: '7 дневный частный тур по Шри Ланке' },
      { pageId: 'tour8', label: '8 дневный тур по Шри Ланке' },
    ],
    relatedDestinations: [
      { pageId: 'destYala', label: 'Национальный парк Яла' },
      { pageId: 'destSigiriya', label: 'Сигирия' },
    ],
    relatedGuides: [
      { pageId: 'guideWildlife', label: 'Гид по дикой природе Шри Ланки' },
      { pageId: 'guideBestTime', label: 'Лучшее время для Шри Ланки' },
      { pageId: 'guidePacking', label: 'Гид по упаковке вещей для Шри Ланки' },
      { pageId: 'marketRussia', label: 'Туры из России' },
    ],
  },
  nl: {
    h1: 'Safari’s in Sri Lanka: jeeps, nationale parken en wildritten',
    lead: 'Een safari in Sri Lanka is een wildrit per jeep door nationale parken, niet de open vlakte die u uit het oosten van Afrika kent. Als u begrijpt hoe boekingen werken, welk park bij uw data past en wat een ochtendrit realistisch oplevert, voorkomt u teleurstelling en betaalt u niet twee keer voor hetzelfde modderige pad.',
    heroAlt: 'Open safarijeep tijdens een wildrit in een nationaal park in Sri Lanka',
    sections: [
      {
        id: 'howSafarisWork',
        title: 'Hoe safari’s in Sri Lanka echt werken',
        body: 'Elke bezoeker heeft een toegangsbewijs voor het park nodig, een geregistreerde safarijeep en in de meeste parken een tracker van de natuurbeschermingsdienst die bij de poort instapt. Uw privéchauffeur regelt het tijdstip en het rijden. De tracker leest sporen en stemt waarnemingen af met andere jeeps. Ritten duren meestal drie tot vier uur. In sommige parken bestaan opties voor een hele dag, maar die zijn vermoeiend en zelden beter voor luipaarden.\n\nU mag in de grote parken niet zelf rijden. De jeep, de chauffeur en de tracker worden als pakket geboekt, via uw reisorganisatie of rechtstreeks bij een safaribedrijf met vergunning bij de ingang van het park.',
      },
      {
        id: 'jeepBooking',
        title: 'Jeeps boeken: via uw rondreis of bij de poort',
        body: 'De netste aanpak tijdens een privérondreis is dat uw chauffeursbedrijf de jeep, de toegangsmomenten en het gewenste tijdstip reserveert wanneer de route wordt opgebouwd. Dat geldt vooral voor Yala, waar de wachtrij bij de ochtendtoegang in het hoogseizoen lang kan zijn. Jeeps op het laatste moment bij de poort zijn soms beschikbaar, maar de kwaliteit loopt sterk uiteen.\n\nVraag of het genoemde tarief parkgeld, fooi voor de tracker en btw omvat. Goedkopere prijzen online laten het toegangsbewijs voor buitenlandse bezoekers vaak weg. Dat betaalt u apart aan de balie, in Amerikaanse dollars of roepies. Een gedeelde jeep, samen met onbekenden, verlaagt de prijs, maar u verliest de vrijheid om te stoppen en om te bepalen hoe lang u bij een waarneming blijft.',
      },
      {
        id: 'parkComparison',
        title: 'Yala, Udawalawe, Wilpattu en Minneriya vergeleken',
        body: 'Yala Block I: luipaarden, krokodillen en een gevarieerd landschap. Het is het drukste park en het meest gevoelig voor drukte en de jaarlijkse sluiting, meestal rond september. Udawalawe: open grasland dat geschikt is voor olifanten, makkelijker met jonge kinderen en met kortere transfers vanaf de zuidkust. Wilpattu: bosmeren, luipaarden en lippenberen, met minder jeeps maar langere en tragere ritten. Minneriya en Kaudulla: seizoensgebonden samenkomsten van olifanten bij Sigiriya, uitstekend wanneer het waterpeil klopt en anders rustig.\n\nEén park per regio per reis is voor de meeste reizigers genoeg. Yala en Udawalawe direct na elkaar doen heeft alleen zin als wilde dieren het hoofddoel van de vakantie zijn.',
      },
      {
        id: 'driveTiming',
        title: 'Ochtendritten en avondritten',
        body: 'Ochtendritten, met toegang vanaf ongeveer 6:00 tot 6:30, zijn koeler, beter verlicht voor fotografie en statistisch sterker voor bewegende luipaarden vóór de middaghitte. Avondritten vangen olifanten op weg naar water en dramatisch licht, maar stof, minder contrast en vermoeide dieren na een hete dag kunnen fotograferen lastiger maken.\n\nVeel bezoekers doen alleen één ochtendrit. Twee ritten op opeenvolgende dagen zijn beter dan één uitputtende sessie. Pakketten voor een hele dag klinken compleet, maar bevatten lange stille periodes. Luipaarden zijn rond het middaguur zelden actief.',
      },
      {
        id: 'whatToBring',
        title: 'Wat u meeneemt en aantrekt tijdens een wildrit',
        body: 'Neutrale kleuren (kaki, olijfgroen, grijs) helpen. Helder wit en neon vallen op en trekken stof aan. Kleed u in lagen. Open jeeps zijn koud bij zonsopkomst en heet tegen 10:00. Een verrekijker is belangrijker dan een lange zoomlens. Een regenhoes voor uw apparatuur helpt bij plotselinge buien.\n\nZonnebrand, een hoed, een insectenwerend middel en een stofmasker of neksjaal worden onderschat. Toiletten zijn schaars in de parken. Gebruik de voorzieningen bij de poort voor u naar binnen gaat. Plastic tassen zijn aan banden gelegd. Neem water mee in hervulbare flessen.',
      },
      {
        id: 'expectations',
        title: 'Realistische verwachtingen en etiquette',
        body: 'Een safari is geen garantie zoals in een dierentuin. U kunt bij elke rit olifanten, herten, krokodillen en pauwen zien en toch een luipaard missen. Dat is normaal. Chauffeurs die van waarneming naar waarneming racen of het pad van dieren blokkeren, veroorzaken stress voor de dieren en een slechtere ervaring voor iedereen. Vraag beleefd om afstand te houden als uw jeep zich slecht gedraagt.\n\nGeef de tracker apart een fooi als die echt iets heeft toegevoegd. Kijk naar uw foto’s en herinneringen, niet alleen naar een lijst met soorten. De parken van Sri Lanka belonen geduld meer dan één moment voor Instagram.',
      },
    ],
    faq: [
      {
        q: 'Moet ik een safari in Yala vooraf boeken?',
        a: 'Ja, in het hoogseizoen, vooral van december tot maart en in de weekenden van juli tot augustus. Uw reisorganisatie of een safaribedrijf met vergunning hoort de jeep en het toegangsmoment te reserveren. Buiten het hoogseizoen is er soms plaats zonder reservering, maar dat is niet betrouwbaar.',
      },
      {
        q: 'Wat kost een safarijeep in Sri Lanka?',
        a: 'Prijzen verschillen per park en seizoen. Reken op het jeeppakket plus een apart toegangsbewijs voor buitenlandse bezoekers. Een gedeelde jeep kost minder per zitplaats. Een privéjeep geeft volledige controle over tijd en stops.',
      },
      {
        q: 'Is Yala of Udawalawe beter?',
        a: 'Yala voor luipaarden en variatie in leefgebied. Udawalawe voor betrouwbare olifanten en een rustiger, opener landschap. Veel routes nemen er één op, niet allebei, tenzij wilde dieren het hoofddoel zijn.',
      },
      {
        q: 'Kunnen kinderen mee op safari in Sri Lanka?',
        a: 'Ja. Udawalawe en Minneriya zijn vaak makkelijker dan de lange, hobbelige ritten in Yala. Neem snacks en zonbescherming mee en houd realistische verwachtingen over vroege starts en toiletstops.',
      },
      {
        q: 'Hoe laat beginnen we een ochtendsafari?',
        a: 'Wees rond 5:45 tot 6:00 bij de poort van het park voor de eerste golf bij de ingang. Een latere start betekent meer jeeps voor u op populaire luipaardroutes.',
      },
    ],
    ctaTitle: 'We regelen de jeepboekingen op uw route',
    ctaBody: 'Onze privétours bevatten afgestemde toegang tot de parken, betrouwbare jeeppartners en een verstandig tijdstip, zodat de safaridag soepel past tussen cultuur, heuvels en kust.',
    ctaLabel: 'Plan een safaridag',
    relatedTours: [
      { pageId: 'tour5', label: 'Sri Lanka rondreis van 5 dagen' },
      { pageId: 'tour7', label: 'Privérondreis van 7 dagen door Sri Lanka' },
      { pageId: 'tour8', label: 'Sri Lanka rondreis van 8 dagen' },
    ],
    relatedDestinations: [
      { pageId: 'destYala', label: 'Nationaal park Yala' },
      { pageId: 'destSigiriya', label: 'Sigiriya' },
    ],
    relatedGuides: [
      { pageId: 'guideWildlife', label: 'Gids over wilde dieren in Sri Lanka' },
      { pageId: 'guideBestTime', label: 'Beste reistijd voor Sri Lanka' },
      { pageId: 'guidePacking', label: 'Paklijst voor Sri Lanka' },
    ],
  }
};
