import type { ArticleContent } from '../articles/types';

/**
 * Germany market landing page (pageId: marketGermany).
 * Targets DE Google Trends without competing with airlines on ticket sales.
 */
export const GERMANY_FROM_DE_GUIDE: ArticleContent = {
  en: {
    h1: 'Sri Lanka Tours from Germany: Flights, Best Time and Private Round Trips',
    lead:
      'German travellers usually search first for flight time from Frankfurt, the best travel season, entry rules and how long a round trip should be. This page answers those questions, then explains how a private chauffeur guided Rundreise works after you land in Colombo.',
    heroImage: 'assets/img/package-1.webp',
    heroAlt: 'Private Sri Lanka round trip with chauffeur guide for travellers from Germany',
    sections: [
      {
        id: 'who',
        title: 'Sri Lanka holidays from Germany: private, not a coach tour',
        body: 'Sundown Tours is a Sri Lanka based operator. We do not sell airline tickets. We collect you at Colombo (CMB) with a licensed chauffeur guide and run a tailor made round trip: Cultural Triangle, hill country, safari and beach.\n\nCeylon is the historic name of Sri Lanka. Ceylon tea and true cinnamon still carry it; we run tours, not a grocery shop.\n\nSearches such as “günstige Flüge nach Sri Lanka” or “SriLankan Airlines” are shopping for seats. Searches such as “Sri Lanka Rundreise”, “Urlaub Sri Lanka” and “Rundreise 2 Wochen” are what we serve: independent travel with a local team since 1992.',
      },
      {
        id: 'flight',
        title: 'Flight time from Frankfurt and direct flights to Sri Lanka',
        body: 'A typical Frankfurt to Colombo (CMB) flight is about 9.5 to 11 hours in the air on a direct or one stop routing. Direct flights exist seasonally or on selected days. Always confirm the current timetable with the airline. Many guests connect via Dubai, Doha, Abu Dhabi, Istanbul or via SriLankan Airlines.\n\nMunich, Düsseldorf, Berlin and Hamburg usually involve a connection. We do not quote airfares. Once you have dates, we quote the ground tour and plan the first hotel night around your actual landing, including overnight arrivals.',
      },
      {
        id: 'airport',
        title: 'Colombo airport (CMB) after a long haul landing',
        body: 'Bandaranaike International Airport sits at Katunayake, not in downtown Colombo. Negombo beach hotels are 20 to 40 minutes from the terminal and suit late European arrivals. Colombo city is typically 45 to 90 minutes. West coast hotels around Kalutara/Waskaduwa are about 1.5 to 2 hours; Galle Fort 2.5 to 3.5 hours via the Southern Expressway.\n\nDo not drive to Sigiriya the same night after a Frankfurt red eye unless you insist. Most German guests sleep in Negombo or on the west coast and start the Cultural Triangle the next morning.',
      },
      {
        id: 'entry',
        title: 'Entry requirements for German passport holders',
        body: 'German nationals need an Electronic Travel Authorisation (ETA) before boarding. From 25 May 2026 the tourist ETA is free for 40 listed countries including Germany, for 30 days with double entry. You still apply in advance at eta.gov.lk. Free does not mean visa on arrival without paperwork.\n\nKeep about six months’ passport validity and proof of onward travel. Apply only on the official site. See our visa guide for extensions and unofficial lookalike websites.',
      },
      {
        id: 'when',
        title: 'Best time, weather and rainy season',
        body: 'There is no single best month. December to March is peak for west and south beaches (Bentota, Mirissa, Weligama, Galle). May to September often favours the east coast (Trincomalee, Arugam Bay) and is strong for Cultural Triangle sightseeing and dry season safari in Yala or Udawalawe.\n\nThe southwest monsoon (roughly May to September) is the “Regenzeit” people mean for Colombo, Galle and the southwest. The north east monsoon hits the east later in the year. A private itinerary routes you to the drier coast for your dates.\n\nSri Lanka is UTC+5:30, which is 4.5 hours ahead of Germany in winter and 3.5 hours during Central European Summer Time.',
      },
      {
        id: 'twoWeeks',
        title: 'One week vs a two week Sri Lanka round trip',
        body: 'Seven days on the ground covers Sigiriya Lion Rock, Kandy, Ella, a safari and a beach finish. Ten to fourteen days matches the popular German search “Rundreise Sri Lanka 2 Wochen”: slower tea country, a second wildlife morning (Yala or Udawalawe), Galle Fort, Mirissa or Weligama, and optionally the east coast in the right season.\n\nBeach only all inclusive (RIU style) is a different product. If you want culture and wildlife as well as swimming, a chauffeur circuit plus two or three beach nights beats a single resort week.',
      },
      {
        id: 'safetyKids',
        title: 'Safety and travelling with children',
        body: 'On typical holiday routes Sri Lanka is generally safe with ordinary precautions. Petty theft in crowds is more likely than violent crime. Unofficial “guides” at temples and tuk tuk shop detours are the usual nuisances. A booked ahead private driver removes most of that.\n\nFamily trips work well with shorter driving days, hotel pools, Udawalawe elephants and a beach finish. Check current Auswärtiges Amt advice before you fly.',
      },
      {
        id: 'maldives',
        title: 'Sri Lanka and the Maldives',
        body: 'A short Maldives add on is possible inside a double entry ETA window. It is a separate flight from CMB, not a road trip. We handle the Sri Lanka land portion; you book the island hop with an airline or Maldives operator.',
      },
      {
        id: 'currency',
        title: 'Euro, rupees and daily costs',
        body: 'The currency is the Sri Lankan rupee (LKR). “Sri Lanka euro” and “euro sri lanka rupees” searches want a rough idea, not a live bank rate. Carry a card plus a modest cash buffer; ATMs in towns are common. We quote private tours clearly so you are not guessing the euro to rupee split for driver, hotels and park tickets.\n\nAirport exchange is often worse than a bank or reputable changer in Colombo or Negombo. We do not sell forex.',
      },
      {
        id: 'language',
        title: 'Language in Sri Lanka',
        body: 'Sinhala and Tamil are official languages. English is widely used in tourism, hotels and with chauffeur guides. German speaking planning is available on WhatsApp before you fly; your driver guide on the road is typically English speaking unless booked otherwise.',
      },
    ],
    faq: [
      {
        q: 'How long is the flight from Frankfurt to Sri Lanka?',
        a: 'Typically about 9.5 to 11 hours in the air, plus layover if you connect. Confirm current direct options with the airline. We plan your first night around the real arrival time.',
      },
      {
        q: 'Are there direct flights from Germany to Sri Lanka?',
        a: 'Yes on some days/seasons, often involving SriLankan Airlines or partner routings. Many travellers still connect in the Gulf or Istanbul. Check the live timetable. We do not sell tickets.',
      },
      {
        q: 'What are Sri Lanka entry requirements for German passports?',
        a: 'Apply for an ETA at eta.gov.lk before travel. From 25 May 2026 the tourist ETA is free for Germany for 30 days with double entry, but approval is still required in advance.',
      },
      {
        q: 'How long should a Sri Lanka round trip from Germany be?',
        a: 'Seven days covers the highlights. Ten to fourteen days (a two week holiday including flights) is more comfortable for tea country, a second safari and a proper beach stay.',
      },
      {
        q: 'How do I book a private Sri Lanka tour from Germany directly?',
        a: 'Send your flight dates from Frankfurt, Munich or another German airport and your interests by WhatsApp or the website form. Our local team replies with a free quote. You book directly with us, with no middlemen.',
      },
    ],
    ctaTitle: 'Plan a private Sri Lanka round trip from Germany',
    ctaBody: 'Send your Frankfurt or other German airport dates and what you want to see. We reply with a tailor made chauffeur itinerary. Book direct with our local team: free quote, English speaking chauffeur guide, no middlemen.',
    ctaLabel: 'Get a free quote',
    relatedTours: [
      { pageId: 'tour7', label: '7 day private tour' },
      { pageId: 'tour10', label: '10 day Sri Lanka tour' },
      { pageId: 'tour8', label: '8 days private tour' },
      { pageId: 'tours', label: 'All Sri Lanka private tour packages' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: 'Sigiriya Lion Rock' },
      { pageId: 'destKandy', label: 'Kandy' },
      { pageId: 'destElla', label: 'Ella' },
      { pageId: 'destGalle', label: 'Galle' },
      { pageId: 'destMirissa', label: 'Mirissa' },
      { pageId: 'destWeligama', label: 'Weligama' },
      { pageId: 'destNegombo', label: 'Negombo' },
      { pageId: 'destBentota', label: 'Bentota' },
      { pageId: 'destTrincomalee', label: 'Trincomalee' },
      { pageId: 'destColombo', label: 'Colombo' },
      { pageId: 'destYala', label: 'Yala' },
    ],
    relatedGuides: [
      { pageId: 'guideVisa', label: 'Entry requirements and ETA' },
      { pageId: 'guideBestTime', label: 'Best time to visit' },
      { pageId: 'guideSafety', label: 'Safety' },
      { pageId: 'guideFamilyTours', label: 'Tours with children' },
      { pageId: 'guideAirportTransfers', label: 'Airport transfers' },
      { pageId: 'guideBeaches', label: 'Beaches' },
    ],
  },
  de: {
    h1: 'Sri Lanka Rundreise aus Deutschland: Flug, Einreise, Reisezeit und private Tour',
    lead: 'Deutsche Reisende suchen zuerst meist nach der Flugzeit ab Frankfurt, der besten Reisezeit, den Einreiseregeln und der passenden Dauer einer Rundreise. Diese Seite beantwortet diese Fragen und erklärt dann, wie eine private Rundreise mit Fahrer und Guide nach der Landung in Colombo abläuft. Sie buchen direkt bei unserem lokalen Team, ohne Zwischenhändler.',
    heroAlt: 'Private Sri Lanka Rundreise aus Deutschland mit Fahrer und Guide',
    sections: [
      {
        title: 'Sri Lanka Urlaub aus Deutschland: privat statt im Reisebus',
        body: 'Sundown Tours ist ein Reiseveranstalter mit Sitz in Sri Lanka. Wir verkaufen keine Flugtickets. Wir holen Sie am Flughafen Colombo (CMB) mit einem lizenzierten Fahrer ab, der auch Guide ist, und führen eine maßgeschneiderte Rundreise durch: Kulturdreieck, Hochland, Safari und Strand.\n\nCeylon ist der historische Name von Sri Lanka. Ceylon Tee und echter Ceylon Zimt tragen ihn bis heute. Wir fahren Touren und führen keinen Gewürzladen.\n\nSuchen wie „günstige Flüge nach Sri Lanka“ zielen auf Tickets. Suchen wie „Sri Lanka Rundreise“, „Urlaub Sri Lanka“ und „Rundreise 2 Wochen“ sind unser Feld: unabhängig reisen mit einem lokalen Team, seit 1992.',
      },
      {
        title: 'Flugzeit ab Frankfurt und Direktflüge nach Sri Lanka',
        body: 'Ein Flug von Frankfurt nach Colombo (CMB) dauert in der Luft typischerweise etwa 9,5 bis 11 Stunden, je nach Direktverbindung oder Zwischenstopp. Direktflüge gibt es saisonal oder an ausgewählten Tagen. Bestätigen Sie den aktuellen Flugplan immer bei der Airline. Viele Gäste fliegen über Dubai, Doha, Abu Dhabi oder Istanbul oder mit SriLankan Airlines.\n\nVon München, Düsseldorf, Berlin und Hamburg ist meist ein Umstieg nötig. Flugpreise nennen wir nicht. Sobald Ihre Reisedaten feststehen, kalkulieren wir die Rundreise am Boden und legen die erste Hotelnacht um Ihre tatsächliche Landung, auch bei Nachtankunft.',
      },
      {
        title: 'Flughafen Colombo (CMB) nach dem Langstreckenflug',
        body: 'Der Bandaranaike International Airport liegt in Katunayake und nicht in der Innenstadt von Colombo. Strandhotels in Negombo sind 20 bis 40 Minuten vom Terminal entfernt und passen zu späten Ankünften aus Europa. In die Stadt Colombo brauchen Sie meist 45 bis 90 Minuten. Hotels an der Westküste um Kalutara und Waskaduwa liegen etwa 1,5 bis 2 Stunden entfernt, das Galle Fort 2,5 bis 3,5 Stunden über den Southern Expressway.\n\nFahren Sie nach einem Nachtflug aus Frankfurt nicht in derselben Nacht nach Sigiriya, außer Sie bestehen darauf. Die meisten Gäste aus Deutschland übernachten in Negombo oder an der Westküste und starten am nächsten Morgen ins Kulturdreieck.',
      },
      {
        title: 'Einreise nach Sri Lanka mit deutschem Reisepass',
        body: 'Deutsche Staatsangehörige brauchen vor dem Boarding eine Electronic Travel Authorisation (ETA). Seit dem 25. Mai 2026 ist die touristische ETA für 40 aufgeführte Länder, darunter Deutschland, für 30 Tage mit doppelter Einreise kostenlos. Den Antrag stellen Sie trotzdem vorab auf eta.gov.lk. Kostenlos heißt nicht: Einreise ohne Antrag.\n\nDer Reisepass sollte noch etwa sechs Monate gültig sein, und Sie brauchen einen Nachweis für die Weiterreise oder Rückreise. Nutzen Sie nur die offizielle Seite. Alles zu Verlängerungen und gefälschten Visa Seiten lesen Sie in unserem Ratgeber zu Visum und ETA.',
      },
      {
        title: 'Beste Reisezeit, Wetter und Regenzeit in Sri Lanka',
        body: 'Den einen besten Monat gibt es nicht. Dezember bis März ist Hochsaison für die Strände an West und Südküste (Bentota, Mirissa, Weligama, Galle). Von Mai bis September ist oft die Ostküste (Trincomalee, Arugam Bay) im Vorteil, und es ist eine starke Zeit für das Kulturdreieck sowie für Safaris in der Trockenzeit in Yala oder Udawalawe.\n\nDer Südwestmonsun (etwa Mai bis September) ist die Regenzeit, die man meint, wenn von Colombo, Galle und dem Südwesten die Rede ist. Der Nordostmonsun trifft die Ostküste später im Jahr. Eine private Route führt Sie an die Küste, die an Ihren Reisedaten trockener ist.\n\nSri Lanka liegt in der Zeitzone UTC+5:30. Das sind im Winter 4,5 Stunden Zeitunterschied zu Deutschland und 3,5 Stunden in der mitteleuropäischen Sommerzeit.',
      },
      {
        title: 'Eine Woche oder zwei Wochen: Rundreise Sri Lanka nach Dauer',
        body: 'Sieben Tage vor Ort decken Sigiriya (Löwenfelsen), Kandy, Ella, eine Safari und ein Strandfinale ab. Zehn bis vierzehn Tage entsprechen der stark gesuchten „Rundreise Sri Lanka 2 Wochen“: ruhigeres Teeland, ein zweiter Tiermorgen (Yala oder Udawalawe), das Galle Fort, Mirissa oder Weligama und in der richtigen Saison die Ostküste.\n\nReiner Strandurlaub im All inclusive Resort ist ein anderes Produkt. Wer Kultur und Tiere und dazu Baden möchte, fährt mit einer Rundreise mit Chauffeur besser und hängt zwei oder drei Strandnächte an, statt eine Woche in einem einzigen Resort zu verbringen.',
      },
      {
        title: 'Sicherheit und Sri Lanka mit Kindern',
        body: 'Auf den üblichen Urlaubsrouten ist Sri Lanka bei normaler Vorsicht in der Regel sicher. Taschendiebstahl in Menschenmengen ist wahrscheinlicher als Gewaltkriminalität. Inoffizielle „Führer“ an Tempeln und Tuk Tuk Umwege zu Läden sind die häufigsten Ärgernisse. Ein vorab gebuchter Privatfahrer nimmt das meiste davon ab.\n\nFamilienreisen gelingen mit kürzeren Fahrtagen, Hotelpool, Elefanten in Udawalawe und einem Strandfinale. Prüfen Sie vor dem Flug die aktuellen Hinweise des Auswärtigen Amts.',
      },
      {
        title: 'Sri Lanka und die Malediven',
        body: 'Ein kurzer Abstecher auf die Malediven ist im Zeitfenster einer ETA mit doppelter Einreise möglich. Es ist ein eigener Flug ab CMB und keine Autofahrt. Wir organisieren den Teil in Sri Lanka, den Inselsprung buchen Sie bei einer Airline oder einem Veranstalter für die Malediven.',
      },
      {
        title: 'Euro, Rupien und Reisekosten',
        body: 'Die Währung ist die Sri Lanka Rupie (LKR). Suchen nach „Euro Sri Lanka“ oder „Euro in Rupien“ wollen eine grobe Vorstellung und keinen Live Kurs der Bank. Nehmen Sie eine Karte und etwas Bargeld als Puffer mit. Geldautomaten gibt es in den Städten reichlich. Wir nennen Preise für private Rundreisen klar, damit Sie nicht raten müssen, wie sich Euro und Rupie auf Fahrer, Hotels und Parktickets verteilen.\n\nAm Flughafen wechseln Sie oft schlechter als bei einer Bank oder einer seriösen Wechselstube in Colombo oder Negombo. Wir verkaufen keine Devisen.',
      },
      {
        title: 'Sprache in Sri Lanka',
        body: 'Singhalesisch und Tamilisch sind Amtssprachen. Englisch wird im Tourismus, in Hotels und von Fahrern mit Guide Kenntnissen weit genutzt. Die Planung auf Deutsch ist vor dem Flug per WhatsApp möglich. Ihr Fahrer unterwegs spricht in der Regel Englisch, andere Sprachen nach Absprache.',
      },
    ],
    faq: [
      {
        q: 'Wie lange dauert der Flug von Frankfurt nach Sri Lanka?',
        a: 'In der Luft typischerweise etwa 9,5 bis 11 Stunden, plus Umsteigezeit. Ob es an Ihren Reisedaten einen Direktflug gibt, zeigt der aktuelle Flugplan der Airline. Wir legen die erste Nacht um Ihre tatsächliche Ankunft.',
      },
      {
        q: 'Gibt es einen Direktflug von Deutschland nach Sri Lanka?',
        a: 'An manchen Tagen und in manchen Saisons ja, oft mit SriLankan Airlines oder Partnern. Viele fliegen weiter über den Golf oder Istanbul. Den aktuellen Flugplan prüft die Airline, wir verkaufen keine Tickets.',
      },
      {
        q: 'Was gilt bei der Einreise nach Sri Lanka mit deutschem Reisepass?',
        a: 'Beantragen Sie die ETA vorab auf eta.gov.lk. Seit dem 25. Mai 2026 ist die touristische ETA für Deutschland 30 Tage mit doppelter Einreise kostenlos. Die Genehmigung brauchen Sie trotzdem vor dem Flug.',
      },
      {
        q: 'Wie lange sollte eine Sri Lanka Rundreise aus Deutschland dauern?',
        a: 'Sieben Tage decken die Klassiker ab. Zehn bis vierzehn Tage (zwei Wochen Urlaub inklusive Flug) sind entspannter für das Teeland, eine zweite Safari und richtigen Strand.',
      },
      {
        q: 'Wann ist die beste Reisezeit für Sri Lanka?',
        a: 'Dezember bis März für die West und Südküste, Mai bis September oft für die Ostküste und das Kulturdreieck. Eine private Route führt Sie an die jeweils trockenere Seite der Insel.',
      },
      {
        q: 'Wie spät ist es in Sri Lanka, und wie groß ist die Zeitverschiebung?',
        a: 'Sri Lanka liegt in der Zeitzone UTC+5:30. Das sind 4,5 Stunden Vorsprung gegenüber Deutschland im Winter und 3,5 Stunden während der Sommerzeit.',
      },
      {
        q: 'Gibt es einen Sri Lanka Urlaub all inclusive?',
        a: 'Ein All inclusive Urlaub im Sinne des Katalogs ist ein Aufenthalt im Resort. Wir planen private Rundreisen mit Fahrer und Hotels, oft mit Halbpension, und hängen Strandnächte an. Wir sind kein Massenanbieter und keine Vergleichsplattform.',
      },
      {
        q: 'Ist Sri Lanka für Reisende aus Deutschland sicher?',
        a: 'Ja, auf den üblichen Routen mit seriösem Transport und normaler Vorsicht. Ein lizenzierter Fahrer mit Guide Kenntnissen ist für die meisten Gäste aus Deutschland, Österreich und der Schweiz die übliche Lösung. Die aktuelle Lage zeigt das Auswärtige Amt.',
      },
      {
        q: 'Wie ist der Euro Kurs in Sri Lanka, und kann ich Euro wechseln?',
        a: 'Der Kurs von Euro zu Sri Lanka Rupie ändert sich täglich. Wechseln Sie vor Ort in Rupien, am besten bei einer Bank oder einer seriösen Wechselstube in Colombo oder Negombo. Wir nennen die Preise für Rundreisen klar, sind aber keine Wechselstube.',
      },
      {
        q: 'Welche Sprache spricht man in Sri Lanka?',
        a: 'Singhalesisch und Tamilisch sind Amtssprachen, im Tourismus spricht man Englisch. Die Planung auf Deutsch läuft per WhatsApp vor der Reise.',
      },
      {
        q: 'Wie lautet der heutige Name von Ceylon?',
        a: 'Der heutige Name von Ceylon ist Sri Lanka. Ceylon und Sri Lanka bezeichnen dieselbe Insel. Ceylon Tee wächst im Hochland, und echten Ceylon Zimt sehen Sie im Gewürzgarten.',
      },
      {
        q: 'Kann ich Ceylon Tee und Zimt auf der Rundreise sehen?',
        a: 'Ja. Teeplantagen besuchen Sie im Hochland, Zimt im Gewürzgarten. Ihr Guide erklärt dort auch den Unterschied zwischen Ceylon Zimt und Cassia Zimt.',
      },
      {
        q: 'Wie buche ich eine private Sri Lanka Rundreise aus Deutschland direkt?',
        a: 'Schicken Sie uns per WhatsApp oder über das Formular auf der Website Ihre Flugdaten ab Frankfurt, München oder einem anderen Flughafen und Ihre Wünsche. Unser lokales Team antwortet mit einer maßgeschneiderten Route und einem kostenlosen Angebot. Sie buchen direkt bei uns, ohne Zwischenhändler.',
      },
    ],
    ctaTitle: 'Private Sri Lanka Rundreise aus Deutschland buchen',
    ctaBody: 'Schicken Sie uns Ihre Flugdaten ab Frankfurt, München oder einem anderen deutschen Flughafen und Ihre Wünsche. Wir antworten mit einer maßgeschneiderten Route mit Fahrer und keinem festen Busabfahrtstermin. Buchen Sie direkt bei unserem lokalen Team: kostenloses Angebot, Fahrer und Guide in einem, keine Zwischenhändler.',
    ctaLabel: 'Kostenloses Angebot anfordern',
    relatedTours: [
      { pageId: 'tour7', label: '7 Tage Sri Lanka Rundreise' },
      { pageId: 'tour10', label: '10 Tage Sri Lanka Rundreise' },
      { pageId: 'tour8', label: '8 Tage Sri Lanka Privatreise' },
      { pageId: 'tours', label: 'Alle privaten Sri Lanka Rundreisen' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: 'Sigiriya Löwenfelsen' },
      { pageId: 'destKandy', label: 'Kandy' },
      { pageId: 'destElla', label: 'Ella' },
      { pageId: 'destGalle', label: 'Galle' },
      { pageId: 'destMirissa', label: 'Mirissa' },
      { pageId: 'destWeligama', label: 'Weligama' },
      { pageId: 'destNegombo', label: 'Negombo' },
      { pageId: 'destBentota', label: 'Bentota' },
      { pageId: 'destTrincomalee', label: 'Trincomalee' },
      { pageId: 'destColombo', label: 'Colombo' },
      { pageId: 'destYala', label: 'Yala Nationalpark' },
    ],
    relatedGuides: [
      { pageId: 'guideVisa', label: 'Visum und ETA für Sri Lanka' },
      { pageId: 'guideBestTime', label: 'Beste Reisezeit für Sri Lanka' },
      { pageId: 'guideSafety', label: 'Ist Sri Lanka sicher?' },
      { pageId: 'guideFamilyTours', label: 'Sri Lanka mit Kindern' },
      { pageId: 'guideAirportTransfers', label: 'Flughafentransfer Colombo CMB' },
      { pageId: 'guideBeaches', label: 'Strände nach Jahreszeit' },
      { pageId: 'guideBudget', label: 'Sri Lanka Reisekosten und Budget' },
    ],
  },
  "fr": {
    "h1": "Circuit Sri Lanka depuis l’Allemagne : vol, entrée, meilleure période et circuit privé",
    "lead": "Les voyageurs allemands cherchent d’abord la durée du vol depuis Francfort, la meilleure période pour voyager, les règles d’entrée et la bonne durée pour un circuit. Cette page répond à ces questions, puis explique comment se déroule un circuit privé avec chauffeur guide après l’atterrissage à Colombo. Vous réservez directement auprès de notre équipe locale, sans intermédiaire.",
    "heroAlt": "Circuit privé au Sri Lanka avec chauffeur guide pour les voyageurs venant d’Allemagne",
    "sections": [
      {
        "title": "Vacances au Sri Lanka depuis l’Allemagne : en privé, pas en autocar",
        "body": "Sundown Tours est un voyagiste basé au Sri Lanka. Nous ne vendons pas de billets d’avion. Nous vous accueillons à l’aéroport de Colombo (CMB) avec un chauffeur agréé qui est aussi votre guide, et nous organisons un circuit sur mesure : Triangle culturel, hauts plateaux, safari et plage.\n\nCeylan est l’ancien nom du Sri Lanka. Le thé de Ceylan et la vraie cannelle de Ceylan le portent encore aujourd’hui. Nous organisons des circuits et nous ne tenons pas une boutique d’épices.\n\nLes recherches comme « vols pas chers pour le Sri Lanka » visent des billets. Les recherches comme « circuit Sri Lanka », « voyage Sri Lanka » et « circuit de 2 semaines » sont notre domaine : voyager en indépendant avec une équipe locale, depuis 1992."
      },
      {
        "title": "Durée du vol depuis Francfort et vols directs vers le Sri Lanka",
        "body": "Un vol de Francfort à Colombo (CMB) dure en général environ 9,5 à 11 heures dans les airs, selon qu’il est direct ou avec une escale. Des vols directs existent selon la saison ou certains jours. Confirmez toujours l’horaire actuel auprès de la compagnie aérienne. Beaucoup de voyageurs passent par Dubaï, Doha, Abou Dabi ou Istanbul, ou volent avec SriLankan Airlines.\n\nDepuis Munich, Düsseldorf, Berlin et Hambourg, une correspondance est le plus souvent nécessaire. Nous n’indiquons pas de prix de billets. Dès que vos dates sont fixées, nous chiffrons le circuit sur place et nous prévoyons la première nuit d’hôtel selon votre heure d’arrivée réelle, y compris pour une arrivée de nuit."
      },
      {
        "title": "Aéroport de Colombo (CMB) après un vol long courrier",
        "body": "L’aéroport international Bandaranaike se trouve à Katunayake et non dans le centre de Colombo. Les hôtels de plage de Negombo sont à 20 à 40 minutes du terminal et conviennent aux arrivées tardives depuis l’Europe. Il faut en général 45 à 90 minutes pour rejoindre la ville de Colombo. Les hôtels de la côte ouest autour de Kalutara et de Waskaduwa sont à environ 1 h 30 à 2 heures, et le fort de Galle à 2 h 30 à 3 h 30 par l’autoroute du Sud.\n\nÉvitez de partir pour Sigiriya la nuit même après un vol de nuit depuis Francfort, sauf si vous y tenez. La plupart des voyageurs allemands dorment à Negombo ou sur la côte ouest et partent pour le Triangle culturel le lendemain matin."
      },
      {
        "title": "Entrer au Sri Lanka avec un passeport allemand",
        "body": "Les ressortissants allemands doivent obtenir une autorisation de voyage électronique (ETA) avant l’embarquement. Depuis le 25 mai 2026, l’ETA touristique est gratuite pour 40 pays listés, dont l’Allemagne, pour 30 jours avec double entrée. Vous faites tout de même la demande à l’avance sur eta.gov.lk. Gratuit ne veut pas dire entrer sans demande.\n\nLe passeport doit rester valable environ six mois et vous avez besoin d’un justificatif de voyage de suite ou de retour. Utilisez uniquement le site officiel. Pour les prolongations et les faux sites de visa, lisez notre guide sur le visa et l’ETA."
      },
      {
        "title": "Meilleure période, météo et saison des pluies au Sri Lanka",
        "body": "Il n’y a pas un seul meilleur mois. De décembre à mars, c’est la haute saison pour les plages de la côte ouest et sud (Bentota, Mirissa, Weligama, Galle). De mai à septembre, la côte est (Trincomalee, Arugam Bay) est souvent avantagée, et c’est une très bonne période pour le Triangle culturel et pour les safaris de saison sèche à Yala ou Udawalawe.\n\nLa mousson du sud ouest (environ de mai à septembre) est la saison des pluies dont on parle pour Colombo, Galle et le sud ouest. La mousson du nord est touche la côte est plus tard dans l’année. Un itinéraire privé vous mène vers la côte la plus sèche à vos dates.\n\nLe Sri Lanka est à UTC+5:30. Le décalage avec l’Allemagne est de 4 h 30 en hiver et de 3 h 30 pendant l’heure d’été de l’Europe centrale."
      },
      {
        "title": "Une semaine ou deux semaines : la durée d’un circuit au Sri Lanka",
        "body": "Sept jours sur place couvrent Sigiriya (le rocher du Lion), Kandy, Ella, un safari et une fin de séjour à la plage. Dix à quatorze jours correspondent à la recherche très courante « circuit Sri Lanka 2 semaines » : un pays du thé plus tranquille, une seconde matinée d’observation des animaux (Yala ou Udawalawe), le fort de Galle, Mirissa ou Weligama et, à la bonne saison, la côte est.\n\nUn séjour balnéaire tout compris dans un seul resort est un autre produit. Si vous voulez de la culture, des animaux et aussi de la baignade, un circuit avec chauffeur auquel vous ajoutez deux ou trois nuits à la plage est préférable à une semaine dans un unique resort."
      },
      {
        "title": "Sécurité et voyage au Sri Lanka avec des enfants",
        "body": "Sur les itinéraires touristiques habituels, le Sri Lanka est en général sûr avec des précautions normales. Les vols à la tire dans la foule sont plus probables que la criminalité violente. Les faux « guides » près des temples et les détours en tuk tuk vers des boutiques sont les ennuis les plus fréquents. Un chauffeur privé réservé à l’avance en évite la plupart.\n\nLes voyages en famille se passent bien avec des journées de route plus courtes, des piscines d’hôtel, les éléphants d’Udawalawe et une fin de séjour à la plage. Consultez les conseils actuels du ministère des Affaires étrangères avant de partir."
      },
      {
        "title": "Le Sri Lanka et les Maldives",
        "body": "Une courte extension aux Maldives est possible dans la période de validité d’une ETA à double entrée. C’est un vol séparé depuis CMB et non un trajet en voiture. Nous organisons la partie au Sri Lanka, et vous réservez le saut d’île auprès d’une compagnie aérienne ou d’un voyagiste des Maldives."
      },
      {
        "title": "Euro, roupies et budget de voyage",
        "body": "La monnaie est la roupie srilankaise (LKR). Les recherches comme « euro Sri Lanka » ou « euro en roupies » veulent une idée approximative et non un cours bancaire en direct. Prenez une carte bancaire et un peu d’espèces en réserve. Les distributeurs sont nombreux dans les villes. Nous indiquons clairement les prix des circuits privés pour que vous n’ayez pas à deviner comment l’euro et la roupie se répartissent entre chauffeur, hôtels et billets d’entrée des parcs.\n\nÀ l’aéroport, le change est souvent moins bon que dans une banque ou un bureau de change sérieux à Colombo ou à Negombo. Nous ne vendons pas de devises."
      },
      {
        "title": "Les langues au Sri Lanka",
        "body": "Le cingalais et le tamoul sont les langues officielles. L’anglais est très utilisé dans le tourisme, dans les hôtels et par les chauffeurs guides. La préparation en allemand est possible par WhatsApp avant le vol. Votre chauffeur sur la route parle en général anglais, et d’autres langues sur demande."
      }
    ],
    "faq": [
      {
        "q": "Combien de temps dure le vol de Francfort au Sri Lanka ?",
        "a": "En général environ 9,5 à 11 heures dans les airs, plus le temps de correspondance. L’horaire actuel de la compagnie montre s’il existe un vol direct à vos dates. Nous planifions la première nuit selon votre arrivée réelle."
      },
      {
        "q": "Il y a un vol direct de l’Allemagne vers le Sri Lanka ?",
        "a": "Oui certains jours et selon la saison, souvent avec SriLankan Airlines ou ses partenaires. Beaucoup de voyageurs passent par le Golfe ou Istanbul. La compagnie vérifie l’horaire actuel, et nous ne vendons pas de billets."
      },
      {
        "q": "Quelles sont les règles d’entrée au Sri Lanka avec un passeport allemand ?",
        "a": "Demandez l’ETA à l’avance sur eta.gov.lk. Depuis le 25 mai 2026, l’ETA touristique est gratuite pour l’Allemagne pour 30 jours avec double entrée. Vous avez tout de même besoin de l’autorisation avant le vol."
      },
      {
        "q": "Quelle durée prévoir pour un circuit au Sri Lanka depuis l’Allemagne ?",
        "a": "Sept jours couvrent les grands classiques. Dix à quatorze jours (deux semaines de vacances vol compris) sont plus confortables pour le pays du thé, un second safari et une vraie plage."
      },
      {
        "q": "Quelle est la meilleure période pour voyager au Sri Lanka ?",
        "a": "De décembre à mars pour la côte ouest et sud, de mai à septembre souvent pour la côte est et le Triangle culturel. Un itinéraire privé vous conduit du côté le plus sec de l’île."
      },
      {
        "q": "Il est quelle heure au Sri Lanka, et quel est le décalage horaire ?",
        "a": "Le Sri Lanka est à UTC+5:30. L’avance sur l’Allemagne est de 4 h 30 en hiver et de 3 h 30 pendant l’heure d’été."
      },
      {
        "q": "On peut partir en vacances tout compris au Sri Lanka ?",
        "a": "Des vacances tout compris au sens du catalogue sont un séjour en resort. Nous organisons des circuits privés avec chauffeur et hôtels, souvent en demi pension, et nous ajoutons des nuits à la plage. Nous ne sommes ni un voyagiste de masse ni un comparateur."
      },
      {
        "q": "Le Sri Lanka est sûr pour les voyageurs venant d’Allemagne ?",
        "a": "Oui, sur les itinéraires habituels avec un transport sérieux et des précautions normales. Un chauffeur agréé qui est aussi guide est la solution habituelle pour la plupart des voyageurs d’Allemagne, d’Autriche et de Suisse. La situation actuelle est indiquée par le ministère des Affaires étrangères."
      },
      {
        "q": "Quel est le cours de l’euro au Sri Lanka et je peux changer des euros ?",
        "a": "Le cours de l’euro en roupie srilankaise change chaque jour. Changez sur place en roupies, de préférence dans une banque ou un bureau de change sérieux à Colombo ou à Negombo. Nous indiquons clairement les prix des circuits, mais nous ne sommes pas un bureau de change."
      },
      {
        "q": "On parle quelle langue au Sri Lanka ?",
        "a": "Le cingalais et le tamoul sont les langues officielles, et dans le tourisme on parle anglais. La préparation en allemand se fait par WhatsApp avant le voyage."
      },
      {
        "q": "Quel est le nom actuel de Ceylan ?",
        "a": "Le nom actuel de Ceylan est Sri Lanka. Ceylan et Sri Lanka désignent la même île. Le thé de Ceylan pousse dans les hauts plateaux, et vous voyez la vraie cannelle de Ceylan dans un jardin d’épices."
      },
      {
        "q": "Je peux voir le thé et la cannelle de Ceylan pendant le circuit ?",
        "a": "Oui. Vous visitez les plantations de thé dans les hauts plateaux et la cannelle dans un jardin d’épices. Votre guide y explique aussi la différence entre la cannelle de Ceylan et la cannelle cassia."
      },
      {
        "q": "Comment réserver directement un circuit privé au Sri Lanka depuis l’Allemagne ?",
        "a": "Envoyez nous par WhatsApp ou par le formulaire du site vos dates de vol depuis Francfort, Munich ou un autre aéroport et vos souhaits. Notre équipe locale répond avec un itinéraire sur mesure et un devis gratuit. Vous réservez directement chez nous, sans intermédiaire."
      }
    ],
    "ctaTitle": "Réserver un circuit privé au Sri Lanka depuis l’Allemagne",
    "ctaBody": "Envoyez nous vos dates de vol depuis Francfort, Munich ou un autre aéroport allemand et vos souhaits. Nous répondons avec un itinéraire sur mesure avec chauffeur, sans départ de car à date fixe. Réservez directement auprès de notre équipe locale : devis gratuit, chauffeur et guide en une seule personne, sans intermédiaire.",
    "ctaLabel": "Demander un devis gratuit",
    "relatedTours": [
      {
        "pageId": "tour7",
        "label": "Circuit de 7 jours au Sri Lanka"
      },
      {
        "pageId": "tour10",
        "label": "Circuit de 10 jours au Sri Lanka"
      },
      {
        "pageId": "tour8",
        "label": "Circuit privé de 8 jours au Sri Lanka"
      },
      {
        "pageId": "tours",
        "label": "Tous nos circuits privés au Sri Lanka"
      }
    ],
    "relatedDestinations": [
      {
        "pageId": "destSigiriya",
        "label": "Sigiriya, le rocher du Lion"
      },
      {
        "pageId": "destKandy",
        "label": "Kandy"
      },
      {
        "pageId": "destElla",
        "label": "Ella"
      },
      {
        "pageId": "destGalle",
        "label": "Galle"
      },
      {
        "pageId": "destMirissa",
        "label": "Mirissa"
      },
      {
        "pageId": "destWeligama",
        "label": "Weligama"
      },
      {
        "pageId": "destNegombo",
        "label": "Negombo"
      },
      {
        "pageId": "destBentota",
        "label": "Bentota"
      },
      {
        "pageId": "destTrincomalee",
        "label": "Trincomalee"
      },
      {
        "pageId": "destColombo",
        "label": "Colombo"
      },
      {
        "pageId": "destYala",
        "label": "Parc national de Yala"
      }
    ],
    "relatedGuides": [
      {
        "pageId": "guideVisa",
        "label": "Visa et ETA pour le Sri Lanka"
      },
      {
        "pageId": "guideBestTime",
        "label": "Quand partir au Sri Lanka"
      },
      {
        "pageId": "guideSafety",
        "label": "Sécurité au Sri Lanka"
      },
      {
        "pageId": "guideFamilyTours",
        "label": "Circuits en famille au Sri Lanka"
      },
      {
        "pageId": "guideAirportTransfers",
        "label": "Transfert aéroport Colombo CMB"
      },
      {
        "pageId": "guideBeaches",
        "label": "Plages du Sri Lanka selon la saison"
      },
      {
        "pageId": "guideBudget",
        "label": "Budget pour voyager au Sri Lanka"
      }
    ]
  },
  "it": {
    "h1": "Tour Sri Lanka dalla Germania: volo, ingresso, periodo migliore e viaggio privato",
    "lead": "I viaggiatori tedeschi cercano di solito per prima cosa la durata del volo da Francoforte, il periodo migliore per viaggiare, le regole di ingresso e la durata giusta per un tour. Questa pagina risponde a queste domande e poi spiega come funziona un tour privato con autista guida dopo l’atterraggio a Colombo. Prenotate direttamente con il nostro team locale, senza intermediari.",
    "heroAlt": "Tour privato in Sri Lanka con autista guida per viaggiatori provenienti dalla Germania",
    "sections": [
      {
        "title": "Vacanza in Sri Lanka dalla Germania: privata, non in pullman",
        "body": "Sundown Tours è un operatore con sede in Sri Lanka. Non vendiamo biglietti aerei. Vi accogliamo all’aeroporto di Colombo (CMB) con un autista autorizzato che è anche la vostra guida, e organizziamo un tour su misura: Triangolo culturale, altopiani, safari e spiaggia.\n\nCeylon è il nome storico dello Sri Lanka. Il tè di Ceylon e la vera cannella di Ceylon lo portano ancora oggi. Organizziamo tour e non gestiamo un negozio di spezie.\n\nRicerche come «voli economici per lo Sri Lanka» puntano ai biglietti. Ricerche come «tour Sri Lanka», «vacanza Sri Lanka» e «tour di 2 settimane» sono il nostro campo: viaggiare in modo indipendente con un team locale, dal 1992."
      },
      {
        "title": "Durata del volo da Francoforte e voli diretti per lo Sri Lanka",
        "body": "Un volo da Francoforte a Colombo (CMB) dura in genere circa 9,5 a 11 ore in aria, a seconda che sia diretto o con uno scalo. I voli diretti esistono in alcune stagioni o in giorni selezionati. Confermate sempre l’orario attuale con la compagnia aerea. Molti ospiti passano da Dubai, Doha, Abu Dhabi o Istanbul, oppure volano con SriLankan Airlines.\n\nDa Monaco, Düsseldorf, Berlino e Amburgo di solito serve una coincidenza. Non indichiamo il prezzo dei voli. Appena le date sono definite, calcoliamo il tour a terra e prevediamo la prima notte in hotel in base all’orario reale di atterraggio, anche per gli arrivi notturni."
      },
      {
        "title": "Aeroporto di Colombo (CMB) dopo un volo intercontinentale",
        "body": "L’aeroporto internazionale Bandaranaike si trova a Katunayake e non nel centro di Colombo. Gli hotel sulla spiaggia di Negombo distano da 20 a 40 minuti dal terminal e vanno bene per gli arrivi tardivi dall’Europa. Per la città di Colombo servono di solito da 45 a 90 minuti. Gli hotel della costa ovest intorno a Kalutara e Waskaduwa distano circa da 1,5 a 2 ore, il forte di Galle da 2,5 a 3,5 ore con l’autostrada del Sud.\n\nDopo un volo notturno da Francoforte non andate a Sigiriya la stessa notte, a meno che non ci teniate. La maggior parte degli ospiti tedeschi dorme a Negombo o sulla costa ovest e parte per il Triangolo culturale la mattina dopo."
      },
      {
        "title": "Ingresso in Sri Lanka con passaporto tedesco",
        "body": "I cittadini tedeschi hanno bisogno di un’autorizzazione di viaggio elettronica (ETA) prima dell’imbarco. Dal 25 maggio 2026 l’ETA turistica è gratuita per 40 paesi elencati, tra cui la Germania, per 30 giorni con doppio ingresso. La richiesta va comunque fatta in anticipo su eta.gov.lk. Gratuita non vuol dire ingresso senza richiesta.\n\nIl passaporto deve essere valido ancora per circa sei mesi e serve un documento che provi il proseguimento o il ritorno. Usate solo il sito ufficiale. Per le proroghe e per i falsi siti di visto leggete la nostra guida su visto ed ETA."
      },
      {
        "title": "Periodo migliore, meteo e stagione delle piogge in Sri Lanka",
        "body": "Non esiste un unico mese migliore. Da dicembre a marzo è l’alta stagione per le spiagge della costa ovest e sud (Bentota, Mirissa, Weligama, Galle). Da maggio a settembre spesso è favorita la costa est (Trincomalee, Arugam Bay), ed è un ottimo periodo per il Triangolo culturale e per i safari della stagione secca a Yala o Udawalawe.\n\nIl monsone di sud ovest (circa da maggio a settembre) è la stagione delle piogge di cui si parla per Colombo, Galle e il sud ovest. Il monsone di nord est colpisce la costa est più avanti nell’anno. Un itinerario privato vi porta sulla costa più asciutta nelle vostre date.\n\nLo Sri Lanka è a UTC+5:30. La differenza con la Germania è di 4 ore e 30 in inverno e di 3 ore e 30 durante l’ora legale dell’Europa centrale."
      },
      {
        "title": "Una settimana o due settimane: la durata di un tour in Sri Lanka",
        "body": "Sette giorni sul posto coprono Sigiriya (la Rocca del Leone), Kandy, Ella, un safari e un finale in spiaggia. Da dieci a quattordici giorni corrispondono alla ricerca molto diffusa «tour Sri Lanka 2 settimane»: una zona del tè più tranquilla, una seconda mattina con gli animali (Yala o Udawalawe), il forte di Galle, Mirissa o Weligama e, nella stagione giusta, la costa est.\n\nUna vacanza al mare all inclusive in un solo resort è un altro prodotto. Se volete cultura, animali e anche il bagno, un tour con autista a cui aggiungete due o tre notti al mare è meglio di una settimana in un unico resort."
      },
      {
        "title": "Sicurezza e Sri Lanka con i bambini",
        "body": "Sui consueti itinerari turistici lo Sri Lanka è in genere sicuro con le normali precauzioni. I borseggi tra la folla sono più probabili della criminalità violenta. Le false «guide» vicino ai templi e le deviazioni in tuk tuk verso i negozi sono i fastidi più comuni. Un autista privato prenotato in anticipo evita quasi tutto questo.\n\nI viaggi in famiglia funzionano bene con giornate di guida più brevi, piscina in hotel, gli elefanti di Udawalawe e un finale in spiaggia. Controllate le indicazioni aggiornate della Farnesina prima di partire."
      },
      {
        "title": "Sri Lanka e Maldive",
        "body": "Una breve estensione alle Maldive è possibile nel periodo di validità di un’ETA con doppio ingresso. È un volo separato da CMB e non un viaggio in auto. Organizziamo la parte in Sri Lanka, mentre il salto sull’isola lo prenotate con una compagnia aerea o con un operatore delle Maldive."
      },
      {
        "title": "Euro, rupie e costi di viaggio",
        "body": "La valuta è la rupia dello Sri Lanka (LKR). Le ricerche come «euro Sri Lanka» o «euro in rupie» vogliono un’idea approssimativa e non un cambio bancario in tempo reale. Portate una carta e un po’ di contanti di riserva. Gli sportelli bancomat sono numerosi nelle città. Indichiamo con chiarezza i prezzi dei tour privati, così non dovete indovinare come euro e rupia si dividono tra autista, hotel e biglietti dei parchi.\n\nIn aeroporto il cambio è spesso peggiore che in una banca o in un ufficio cambi affidabile a Colombo o a Negombo. Non vendiamo valuta."
      },
      {
        "title": "Le lingue in Sri Lanka",
        "body": "Il singalese e il tamil sono le lingue ufficiali. L’inglese è molto usato nel turismo, negli hotel e dagli autisti guida. La pianificazione in tedesco è possibile via WhatsApp prima del volo. Il vostro autista sul percorso parla di solito inglese, altre lingue su accordo."
      }
    ],
    "faq": [
      {
        "q": "Quanto dura il volo da Francoforte allo Sri Lanka?",
        "a": "In genere circa 9,5 a 11 ore in aria, più il tempo di scalo. L’orario attuale della compagnia mostra se nelle vostre date c’è un volo diretto. Pianifichiamo la prima notte in base al vostro arrivo reale."
      },
      {
        "q": "C’è un volo diretto dalla Germania allo Sri Lanka?",
        "a": "Sì in certi giorni e in certe stagioni, spesso con SriLankan Airlines o con i partner. Molti viaggiatori fanno scalo nel Golfo o a Istanbul. L’orario attuale lo verifica la compagnia aerea, noi non vendiamo biglietti."
      },
      {
        "q": "Cosa serve per entrare in Sri Lanka con un passaporto tedesco?",
        "a": "Richiedete l’ETA in anticipo su eta.gov.lk. Dal 25 maggio 2026 l’ETA turistica è gratuita per la Germania per 30 giorni con doppio ingresso. L’autorizzazione serve comunque prima del volo."
      },
      {
        "q": "Quanto dovrebbe durare un tour in Sri Lanka dalla Germania?",
        "a": "Sette giorni coprono i classici. Da dieci a quattordici giorni (due settimane di vacanza volo incluso) sono più comodi per la zona del tè, un secondo safari e una vera spiaggia."
      },
      {
        "q": "Qual è il periodo migliore per lo Sri Lanka?",
        "a": "Da dicembre a marzo per la costa ovest e sud, da maggio a settembre spesso per la costa est e il Triangolo culturale. Un itinerario privato vi porta sul lato più asciutto dell’isola."
      },
      {
        "q": "Che ora è in Sri Lanka e quanta differenza di fuso c’è?",
        "a": "Lo Sri Lanka è a UTC+5:30. Sono 4 ore e 30 in più rispetto alla Germania in inverno e 3 ore e 30 durante l’ora legale."
      },
      {
        "q": "C’è una vacanza all inclusive in Sri Lanka?",
        "a": "Una vacanza all inclusive in senso da catalogo è un soggiorno in resort. Noi organizziamo tour privati con autista e hotel, spesso con mezza pensione, e aggiungiamo notti al mare. Non siamo un operatore di massa né un sito di confronto."
      },
      {
        "q": "Lo Sri Lanka è sicuro per chi viaggia dalla Germania?",
        "a": "Sì, sugli itinerari abituali con trasporti affidabili e le normali precauzioni. Un autista autorizzato che è anche guida è la soluzione abituale per la maggior parte degli ospiti di Germania, Austria e Svizzera. La situazione attuale è indicata dal ministero degli Esteri."
      },
      {
        "q": "Qual è il cambio dell’euro in Sri Lanka e posso cambiare euro?",
        "a": "Il cambio tra euro e rupia cambia ogni giorno. Cambiate sul posto in rupie, meglio in una banca o in un ufficio cambi affidabile a Colombo o a Negombo. Indichiamo con chiarezza i prezzi dei tour, ma non siamo un ufficio cambi."
      },
      {
        "q": "Che lingua si parla in Sri Lanka?",
        "a": "Il singalese e il tamil sono le lingue ufficiali, nel turismo si parla inglese. La pianificazione in tedesco avviene via WhatsApp prima del viaggio."
      },
      {
        "q": "Qual è il nome attuale di Ceylon?",
        "a": "Il nome attuale di Ceylon è Sri Lanka. Ceylon e Sri Lanka indicano la stessa isola. Il tè di Ceylon cresce negli altopiani, e la vera cannella di Ceylon si vede in un giardino delle spezie."
      },
      {
        "q": "Posso vedere il tè e la cannella di Ceylon durante il tour?",
        "a": "Sì. Le piantagioni di tè si visitano negli altopiani, la cannella in un giardino delle spezie. La vostra guida spiega anche la differenza tra la cannella di Ceylon e la cannella cassia."
      },
      {
        "q": "Come prenoto direttamente un tour privato in Sri Lanka dalla Germania?",
        "a": "Inviateci via WhatsApp o con il modulo del sito le date del volo da Francoforte, Monaco o da un altro aeroporto e i vostri desideri. Il nostro team locale risponde con un itinerario su misura e un preventivo gratuito. Prenotate direttamente con noi, senza intermediari."
      }
    ],
    "ctaTitle": "Prenotare un tour privato in Sri Lanka dalla Germania",
    "ctaBody": "Inviateci le date del volo da Francoforte, Monaco o da un altro aeroporto tedesco e i vostri desideri. Rispondiamo con un itinerario su misura con autista, senza partenza fissa in pullman. Prenotate direttamente con il nostro team locale: preventivo gratuito, autista e guida in una sola persona, senza intermediari.",
    "ctaLabel": "Richiedi un preventivo gratuito",
    "relatedTours": [
      {
        "pageId": "tour7",
        "label": "Tour Sri Lanka 7 giorni"
      },
      {
        "pageId": "tour10",
        "label": "Tour Sri Lanka 10 giorni"
      },
      {
        "pageId": "tour8",
        "label": "Tour privato di 8 giorni in Sri Lanka"
      },
      {
        "pageId": "tours",
        "label": "Tutti i tour privati in Sri Lanka"
      }
    ],
    "relatedDestinations": [
      {
        "pageId": "destSigiriya",
        "label": "Sigiriya"
      },
      {
        "pageId": "destKandy",
        "label": "Kandy"
      },
      {
        "pageId": "destElla",
        "label": "Ella"
      },
      {
        "pageId": "destGalle",
        "label": "Galle"
      },
      {
        "pageId": "destMirissa",
        "label": "Mirissa"
      },
      {
        "pageId": "destWeligama",
        "label": "Weligama"
      },
      {
        "pageId": "destNegombo",
        "label": "Negombo"
      },
      {
        "pageId": "destBentota",
        "label": "Bentota"
      },
      {
        "pageId": "destTrincomalee",
        "label": "Trincomalee"
      },
      {
        "pageId": "destColombo",
        "label": "Colombo"
      },
      {
        "pageId": "destYala",
        "label": "Parco nazionale di Yala"
      }
    ],
    "relatedGuides": [
      {
        "pageId": "guideVisa",
        "label": "Visto e ingresso"
      },
      {
        "pageId": "guideBestTime",
        "label": "Periodo migliore per lo Sri Lanka"
      },
      {
        "pageId": "guideSafety",
        "label": "Sicurezza in Sri Lanka"
      },
      {
        "pageId": "guideFamilyTours",
        "label": "Tour in famiglia con bambini"
      },
      {
        "pageId": "guideAirportTransfers",
        "label": "Transfer aeroportuali"
      },
      {
        "pageId": "guideBeaches",
        "label": "Spiagge dello Sri Lanka per stagione"
      },
      {
        "pageId": "guideBudget",
        "label": "Budget per viaggiare in Sri Lanka"
      }
    ]
  },
  "es": {
    "h1": "Circuito por Sri Lanka desde Alemania: vuelo, entrada, mejor época y viaje privado",
    "lead": "Los viajeros alemanes suelen buscar primero la duración del vuelo desde Fráncfort, la mejor época para viajar, las normas de entrada y la duración adecuada de un circuito. Esta página responde a esas preguntas y después explica cómo funciona un circuito privado con conductor guía tras aterrizar en Colombo. Usted reserva directamente con nuestro equipo local, sin intermediarios.",
    "heroAlt": "Circuito privado por Sri Lanka con conductor guía para viajeros procedentes de Alemania",
    "sections": [
      {
        "title": "Vacaciones en Sri Lanka desde Alemania: en privado, no en autocar",
        "body": "Sundown Tours es un operador con sede en Sri Lanka. No vendemos billetes de avión. Le recibimos en el aeropuerto de Colombo (CMB) con un conductor autorizado que además es su guía, y organizamos un circuito a medida: Triángulo Cultural, tierras altas, safari y playa.\n\nCeilán es el nombre histórico de Sri Lanka. El té de Ceilán y la auténtica canela de Ceilán todavía lo llevan. Organizamos circuitos y no tenemos una tienda de especias.\n\nBúsquedas como «vuelos baratos a Sri Lanka» buscan billetes. Búsquedas como «circuito por Sri Lanka», «vacaciones en Sri Lanka» y «circuito de 2 semanas» son nuestro campo: viajar de forma independiente con un equipo local, desde 1992."
      },
      {
        "title": "Duración del vuelo desde Fráncfort y vuelos directos a Sri Lanka",
        "body": "Un vuelo de Fráncfort a Colombo (CMB) dura normalmente entre 9,5 y 11 horas en el aire, según sea directo o con una escala. Hay vuelos directos según la temporada o en días concretos. Confirme siempre el horario actual con la aerolínea. Muchos viajeros hacen escala en Dubái, Doha, Abu Dabi o Estambul, o vuelan con SriLankan Airlines.\n\nDesde Múnich, Düsseldorf, Berlín y Hamburgo suele hacer falta una conexión. No indicamos precios de vuelos. En cuanto tenga sus fechas, calculamos el circuito en tierra y planificamos la primera noche de hotel según su hora real de aterrizaje, también para llegadas nocturnas."
      },
      {
        "title": "Aeropuerto de Colombo (CMB) tras un vuelo de larga distancia",
        "body": "El aeropuerto internacional Bandaranaike está en Katunayake y no en el centro de Colombo. Los hoteles de playa de Negombo están a entre 20 y 40 minutos de la terminal y encajan con las llegadas tardías desde Europa. A la ciudad de Colombo se tarda normalmente entre 45 y 90 minutos. Los hoteles de la costa oeste alrededor de Kalutara y Waskaduwa están a entre 1,5 y 2 horas, y el fuerte de Galle a entre 2,5 y 3,5 horas por la autopista del Sur.\n\nTras un vuelo nocturno desde Fráncfort no viaje a Sigiriya esa misma noche, salvo que insista. La mayoría de los viajeros alemanes duerme en Negombo o en la costa oeste y sale hacia el Triángulo Cultural a la mañana siguiente."
      },
      {
        "title": "Entrada en Sri Lanka con pasaporte alemán",
        "body": "Los ciudadanos alemanes necesitan una autorización electrónica de viaje (ETA) antes de embarcar. Desde el 25 de mayo de 2026 la ETA turística es gratuita para 40 países de la lista, entre ellos Alemania, durante 30 días con doble entrada. La solicitud se hace igualmente por adelantado en eta.gov.lk. Gratuita no significa entrar sin solicitud.\n\nEl pasaporte debe tener unos seis meses de validez y hace falta un justificante de viaje de continuación o de regreso. Utilice solo el sitio oficial. Para las prórrogas y las webs de visado falsas, lea nuestra guía sobre visado y ETA."
      },
      {
        "title": "Mejor época, clima y temporada de lluvias en Sri Lanka",
        "body": "No existe un único mejor mes. De diciembre a marzo es temporada alta para las playas de la costa oeste y sur (Bentota, Mirissa, Weligama, Galle). De mayo a septiembre suele favorecer a la costa este (Trincomalee, Arugam Bay), y es una época muy buena para el Triángulo Cultural y para los safaris de la estación seca en Yala o Udawalawe.\n\nEl monzón del suroeste (aproximadamente de mayo a septiembre) es la temporada de lluvias a la que se refiere la gente al hablar de Colombo, Galle y el suroeste. El monzón del noreste golpea la costa este más tarde en el año. Un itinerario privado le lleva a la costa más seca en sus fechas.\n\nSri Lanka está en UTC+5:30. La diferencia con Alemania es de 4 horas y 30 minutos en invierno y de 3 horas y 30 minutos durante el horario de verano de Europa central."
      },
      {
        "title": "Una semana o dos semanas: la duración de un circuito por Sri Lanka",
        "body": "Siete días sobre el terreno cubren Sigiriya (la Roca del León), Kandy, Ella, un safari y un final en la playa. De diez a catorce días corresponden a la búsqueda muy frecuente «circuito por Sri Lanka 2 semanas»: una zona del té más tranquila, una segunda mañana de fauna (Yala o Udawalawe), el fuerte de Galle, Mirissa o Weligama y, en la temporada adecuada, la costa este.\n\nUnas vacaciones de playa todo incluido en un solo resort son otro producto. Si quiere cultura, fauna y también baño, un circuito con chófer al que añade dos o tres noches de playa es mejor que una semana en un único resort."
      },
      {
        "title": "Seguridad y Sri Lanka con niños",
        "body": "En las rutas turísticas habituales, Sri Lanka es en general seguro con las precauciones normales. Los hurtos entre la multitud son más probables que la delincuencia violenta. Los falsos «guías» junto a los templos y los desvíos en tuk tuk hacia tiendas son las molestias más frecuentes. Un conductor privado reservado con antelación evita casi todo eso.\n\nLos viajes en familia funcionan bien con jornadas de conducción más cortas, piscina en el hotel, los elefantes de Udawalawe y un final en la playa. Consulte las recomendaciones actuales del Ministerio de Asuntos Exteriores antes de volar."
      },
      {
        "title": "Sri Lanka y las Maldivas",
        "body": "Una breve ampliación a las Maldivas es posible dentro del periodo de una ETA de doble entrada. Es un vuelo aparte desde CMB y no un trayecto por carretera. Nosotros organizamos la parte de Sri Lanka, y usted reserva el salto a la isla con una aerolínea o con un operador de las Maldivas."
      },
      {
        "title": "Euros, rupias y presupuesto de viaje",
        "body": "La moneda es la rupia de Sri Lanka (LKR). Búsquedas como «euro Sri Lanka» o «euros a rupias» quieren una idea aproximada y no un tipo de cambio bancario en directo. Lleve una tarjeta y algo de efectivo de reserva. Los cajeros automáticos abundan en las ciudades. Indicamos con claridad los precios de los circuitos privados para que no tenga que adivinar cómo se reparten el euro y la rupia entre conductor, hoteles y entradas a los parques.\n\nEn el aeropuerto el cambio suele ser peor que en un banco o en una casa de cambio fiable de Colombo o Negombo. No vendemos divisas."
      },
      {
        "title": "Los idiomas en Sri Lanka",
        "body": "El cingalés y el tamil son lenguas oficiales. El inglés se usa mucho en el turismo, en los hoteles y por los conductores guía. La planificación en alemán es posible por WhatsApp antes del vuelo. Su conductor en ruta suele hablar inglés, y otros idiomas previo acuerdo."
      }
    ],
    "faq": [
      {
        "q": "¿Cuánto dura el vuelo de Fráncfort a Sri Lanka?",
        "a": "Normalmente entre 9,5 y 11 horas en el aire, más el tiempo de escala. El horario actual de la aerolínea muestra si hay un vuelo directo en sus fechas. Planificamos la primera noche según su llegada real."
      },
      {
        "q": "¿Hay vuelo directo de Alemania a Sri Lanka?",
        "a": "Sí en algunos días y en algunas temporadas, a menudo con SriLankan Airlines o con socios. Muchos viajeros hacen escala en el Golfo o en Estambul. El horario actual lo comprueba la aerolínea, nosotros no vendemos billetes."
      },
      {
        "q": "¿Qué se necesita para entrar en Sri Lanka con pasaporte alemán?",
        "a": "Solicite la ETA por adelantado en eta.gov.lk. Desde el 25 de mayo de 2026 la ETA turística es gratuita para Alemania durante 30 días con doble entrada. La autorización sigue siendo necesaria antes del vuelo."
      },
      {
        "q": "¿Cuánto debería durar un circuito por Sri Lanka desde Alemania?",
        "a": "Siete días cubren los clásicos. De diez a catorce días (dos semanas de vacaciones incluido el vuelo) son más cómodos para la zona del té, un segundo safari y una playa de verdad."
      },
      {
        "q": "¿Cuál es la mejor época para viajar a Sri Lanka?",
        "a": "De diciembre a marzo para la costa oeste y sur, de mayo a septiembre a menudo para la costa este y el Triángulo Cultural. Una ruta privada le lleva al lado más seco de la isla."
      },
      {
        "q": "¿Qué hora es en Sri Lanka y cuál es la diferencia horaria?",
        "a": "Sri Lanka está en UTC+5:30. Son 4 horas y 30 minutos más que en Alemania en invierno y 3 horas y 30 minutos durante el horario de verano."
      },
      {
        "q": "¿Existen vacaciones todo incluido en Sri Lanka?",
        "a": "Unas vacaciones todo incluido en el sentido del catálogo son una estancia en un resort. Nosotros planificamos circuitos privados con conductor y hoteles, a menudo con media pensión, y añadimos noches de playa. No somos un operador de masas ni un comparador."
      },
      {
        "q": "¿Es seguro Sri Lanka para viajeros procedentes de Alemania?",
        "a": "Sí, en las rutas habituales con transporte fiable y las precauciones normales. Un conductor autorizado que además es guía es la solución habitual para la mayoría de los viajeros de Alemania, Austria y Suiza. La situación actual la indica el Ministerio de Asuntos Exteriores."
      },
      {
        "q": "¿Cuál es el tipo de cambio del euro en Sri Lanka y puedo cambiar euros?",
        "a": "El cambio entre el euro y la rupia varía cada día. Cambie en destino a rupias, mejor en un banco o en una casa de cambio fiable de Colombo o Negombo. Indicamos con claridad los precios de los circuitos, pero no somos una casa de cambio."
      },
      {
        "q": "¿Qué idioma se habla en Sri Lanka?",
        "a": "El cingalés y el tamil son lenguas oficiales, y en el turismo se habla inglés. La planificación en alemán se hace por WhatsApp antes del viaje."
      },
      {
        "q": "¿Cuál es el nombre actual de Ceilán?",
        "a": "El nombre actual de Ceilán es Sri Lanka. Ceilán y Sri Lanka designan la misma isla. El té de Ceilán crece en las tierras altas, y la auténtica canela de Ceilán se ve en un jardín de especias."
      },
      {
        "q": "¿Puedo ver el té y la canela de Ceilán durante el circuito?",
        "a": "Sí. Las plantaciones de té se visitan en las tierras altas y la canela en un jardín de especias. Su guía explica allí también la diferencia entre la canela de Ceilán y la canela cassia."
      },
      {
        "q": "¿Cómo reservo directamente un circuito privado por Sri Lanka desde Alemania?",
        "a": "Envíenos por WhatsApp o con el formulario de la web las fechas de su vuelo desde Fráncfort, Múnich u otro aeropuerto y sus deseos. Nuestro equipo local responde con un itinerario a medida y un presupuesto gratuito. Usted reserva directamente con nosotros, sin intermediarios."
      }
    ],
    "ctaTitle": "Reserve un circuito privado por Sri Lanka desde Alemania",
    "ctaBody": "Envíenos las fechas de su vuelo desde Fráncfort, Múnich u otro aeropuerto alemán y sus deseos. Respondemos con un itinerario a medida con conductor, sin salida fija en autocar. Reserve directamente con nuestro equipo local: presupuesto gratuito, conductor y guía en una sola persona, sin intermediarios.",
    "ctaLabel": "Solicite un presupuesto gratuito",
    "relatedTours": [
      {
        "pageId": "tour7",
        "label": "Circuito Sri Lanka 7 días"
      },
      {
        "pageId": "tour10",
        "label": "Circuito Sri Lanka 10 días"
      },
      {
        "pageId": "tour8",
        "label": "Tour privado de 8 días por Sri Lanka"
      },
      {
        "pageId": "tours",
        "label": "Todos los tours privados por Sri Lanka"
      }
    ],
    "relatedDestinations": [
      {
        "pageId": "destSigiriya",
        "label": "Sigiriya"
      },
      {
        "pageId": "destKandy",
        "label": "Kandy"
      },
      {
        "pageId": "destElla",
        "label": "Ella"
      },
      {
        "pageId": "destGalle",
        "label": "Galle"
      },
      {
        "pageId": "destMirissa",
        "label": "Mirissa"
      },
      {
        "pageId": "destWeligama",
        "label": "Weligama"
      },
      {
        "pageId": "destNegombo",
        "label": "Negombo"
      },
      {
        "pageId": "destBentota",
        "label": "Bentota"
      },
      {
        "pageId": "destTrincomalee",
        "label": "Trincomalee"
      },
      {
        "pageId": "destColombo",
        "label": "Colombo"
      },
      {
        "pageId": "destYala",
        "label": "Parque nacional de Yala"
      }
    ],
    "relatedGuides": [
      {
        "pageId": "guideVisa",
        "label": "Visado y entrada"
      },
      {
        "pageId": "guideBestTime",
        "label": "Mejor época para Sri Lanka"
      },
      {
        "pageId": "guideSafety",
        "label": "Seguridad en Sri Lanka"
      },
      {
        "pageId": "guideFamilyTours",
        "label": "Sri Lanka con niños"
      },
      {
        "pageId": "guideAirportTransfers",
        "label": "Traslados al aeropuerto"
      },
      {
        "pageId": "guideBeaches",
        "label": "Playas de Sri Lanka por temporada"
      },
      {
        "pageId": "guideBudget",
        "label": "Presupuesto para viajar a Sri Lanka"
      }
    ]
  },
  "pl": {
    "h1": "Wycieczka na Sri Lankę z Niemiec: lot, wjazd, najlepszy czas i prywatna trasa",
    "lead": "Podróżni z Niemiec zwykle szukają najpierw czasu lotu z Frankfurtu, najlepszej pory na podróż, zasad wjazdu i odpowiedniej długości objazdówki. Ta strona odpowiada na te pytania, a potem wyjaśnia, jak wygląda prywatna wycieczka z kierowcą przewodnikiem po lądowaniu w Kolombo. Rezerwujesz bezpośrednio u naszego lokalnego zespołu, bez pośredników.",
    "heroAlt": "Prywatna wycieczka po Sri Lance z kierowcą przewodnikiem dla podróżnych z Niemiec",
    "sections": [
      {
        "title": "Wakacje na Sri Lance z Niemiec: prywatnie, a nie autokarem",
        "body": "Sundown Tours to organizator z siedzibą na Sri Lance. Nie sprzedajemy biletów lotniczych. Odbieramy Cię na lotnisku w Kolombo (CMB) z licencjonowanym kierowcą, który jest też przewodnikiem, i prowadzimy wycieczkę szytą na miarę: Trójkąt Kulturowy, wyżyny, safari i plaża.\n\nCejlon to historyczna nazwa Sri Lanki. Herbata cejlońska i prawdziwy cynamon cejloński noszą ją do dziś. Organizujemy wycieczki i nie prowadzimy sklepu z przyprawami.\n\nWyszukiwania takie jak „tanie loty na Sri Lankę” dotyczą biletów. Wyszukiwania takie jak „wycieczka po Sri Lance”, „wakacje na Sri Lance” i „objazdówka 2 tygodnie” to nasza dziedzina: podróżowanie na własną rękę z lokalnym zespołem, od 1992 roku."
      },
      {
        "title": "Czas lotu z Frankfurtu i loty bezpośrednie na Sri Lankę",
        "body": "Lot z Frankfurtu do Kolombo (CMB) trwa zwykle około 9,5 do 11 godzin w powietrzu, zależnie od tego, czy jest bezpośredni, czy z przesiadką. Loty bezpośrednie są sezonowo lub w wybrane dni. Zawsze potwierdź aktualny rozkład u linii lotniczej. Wielu gości lata przez Dubaj, Dohę, Abu Zabi lub Stambuł albo z SriLankan Airlines.\n\nZ Monachium, Düsseldorfu, Berlina i Hamburga zwykle potrzebna jest przesiadka. Nie podajemy cen biletów. Gdy znasz już daty, wyceniamy trasę na miejscu i planujemy pierwszą noc w hotelu według faktycznej godziny lądowania, także przy przylocie w nocy."
      },
      {
        "title": "Lotnisko w Kolombo (CMB) po długim locie",
        "body": "Międzynarodowy port lotniczy Bandaranaike leży w Katunayake, a nie w centrum Kolombo. Hotele plażowe w Negombo są oddalone o 20 do 40 minut od terminala i pasują do późnych przylotów z Europy. Do miasta Kolombo jedzie się zwykle 45 do 90 minut. Hotele na zachodnim wybrzeżu w okolicach Kalutary i Waskaduwy są oddalone o około 1,5 do 2 godzin, a fort Galle o 2,5 do 3,5 godziny autostradą Southern Expressway.\n\nPo nocnym locie z Frankfurtu nie jedź w tę samą noc do Sigiriyi, chyba że bardzo tego chcesz. Większość gości z Niemiec nocuje w Negombo lub na zachodnim wybrzeżu i rusza do Trójkąta Kulturowego następnego ranka."
      },
      {
        "title": "Wjazd na Sri Lankę z niemieckim paszportem",
        "body": "Obywatele Niemiec potrzebują przed wejściem na pokład elektronicznego zezwolenia na podróż (ETA). Od 25 maja 2026 turystyczna ETA jest bezpłatna dla 40 wymienionych krajów, w tym Niemiec, na 30 dni z podwójnym wjazdem. Wniosek i tak składasz z wyprzedzeniem na eta.gov.lk. Bezpłatna nie znaczy wjazd bez wniosku.\n\nPaszport powinien być ważny jeszcze około sześciu miesięcy, a potrzebny jest też dowód dalszej podróży lub powrotu. Korzystaj tylko z oficjalnej strony. O przedłużeniach i fałszywych stronach wizowych przeczytasz w naszym poradniku o wizie i ETA."
      },
      {
        "title": "Najlepszy czas, pogoda i pora deszczowa na Sri Lance",
        "body": "Nie ma jednego najlepszego miesiąca. Od grudnia do marca to szczyt sezonu dla plaż na zachodnim i południowym wybrzeżu (Bentota, Mirissa, Weligama, Galle). Od maja do września często lepsze jest wschodnie wybrzeże (Trincomalee, Arugam Bay), a to także mocny okres dla Trójkąta Kulturowego i safari w porze suchej w Yala lub Udawalawe.\n\nMonsun południowo zachodni (mniej więcej od maja do września) to pora deszczowa, o której mówi się w odniesieniu do Kolombo, Galle i południowego zachodu. Monsun północno wschodni uderza we wschodnie wybrzeże później w roku. Prywatna trasa prowadzi Cię na wybrzeże, które w Twoich terminach jest suchsze.\n\nSri Lanka leży w strefie czasowej UTC+5:30. Różnica w stosunku do Niemiec wynosi zimą 4,5 godziny, a podczas środkowoeuropejskiego czasu letniego 3,5 godziny."
      },
      {
        "title": "Tydzień czy dwa tygodnie: długość objazdówki po Sri Lance",
        "body": "Siedem dni na miejscu obejmuje Sigiriyę (Lwią Skałę), Kandy, Ellę, safari i plażowy finał. Dziesięć do czternastu dni odpowiada często wyszukiwanej „objazdówce po Sri Lance 2 tygodnie”: spokojniejszy kraj herbaty, drugi poranek ze zwierzętami (Yala lub Udawalawe), fort Galle, Mirissa lub Weligama, a w odpowiednim sezonie wschodnie wybrzeże.\n\nPlażowy urlop all inclusive w jednym resorcie to inny produkt. Jeśli chcesz kultury, zwierząt i do tego kąpieli, lepsza jest wycieczka z kierowcą, do której dodajesz dwie lub trzy noce na plaży, niż tydzień w jednym resorcie."
      },
      {
        "title": "Bezpieczeństwo i Sri Lanka z dziećmi",
        "body": "Na typowych trasach wakacyjnych Sri Lanka jest zwykle bezpieczna przy zwykłej ostrożności. Kradzieże kieszonkowe w tłumie są bardziej prawdopodobne niż przestępstwa z użyciem przemocy. Nieoficjalni „przewodnicy” przy świątyniach i objazdy tuk tukiem do sklepów to najczęstsze uciążliwości. Prywatny kierowca zarezerwowany z góry eliminuje większość z nich.\n\nPodróże z rodziną sprawdzają się przy krótszych dniach jazdy, basenie w hotelu, słoniach w Udawalawe i plażowym finale. Przed lotem sprawdź aktualne zalecenia polskiego ministerstwa spraw zagranicznych."
      },
      {
        "title": "Sri Lanka i Malediwy",
        "body": "Krótkie przedłużenie na Malediwy jest możliwe w okresie ważności ETA z podwójnym wjazdem. To osobny lot z CMB, a nie podróż samochodem. Organizujemy część na Sri Lance, a skok na wyspę rezerwujesz u linii lotniczej lub organizatora wyjazdów na Malediwy."
      },
      {
        "title": "Euro, rupie i koszty podróży",
        "body": "Walutą jest rupia lankijska (LKR). Wyszukiwania takie jak „euro Sri Lanka” lub „euro na rupie” chcą orientacyjnej informacji, a nie kursu bankowego na żywo. Weź kartę i niewielką rezerwę gotówki. Bankomatów w miastach jest dużo. Ceny prywatnych wycieczek podajemy jasno, żebyś nie musiał zgadywać, jak euro i rupia dzielą się na kierowcę, hotele i bilety do parków.\n\nNa lotnisku kurs wymiany jest często gorszy niż w banku lub w rzetelnym kantorze w Kolombo albo Negombo. Nie sprzedajemy walut."
      },
      {
        "title": "Języki na Sri Lance",
        "body": "Syngaleski i tamilski to języki urzędowe. Angielski jest szeroko używany w turystyce, w hotelach i przez kierowców przewodników. Planowanie po niemiecku jest możliwe przez WhatsApp przed lotem. Twój kierowca w trasie mówi zwykle po angielsku, inne języki po uzgodnieniu."
      }
    ],
    "faq": [
      {
        "q": "Ile trwa lot z Frankfurtu na Sri Lankę?",
        "a": "Zwykle około 9,5 do 11 godzin w powietrzu plus czas przesiadki. Aktualny rozkład linii lotniczej pokazuje, czy w Twoich terminach jest lot bezpośredni. Pierwszą noc planujemy według Twojego faktycznego przylotu."
      },
      {
        "q": "Czy są loty bezpośrednie z Niemiec na Sri Lankę?",
        "a": "Tak w niektóre dni i w niektórych sezonach, często z SriLankan Airlines lub partnerami. Wielu podróżnych przesiada się w rejonie Zatoki lub w Stambule. Aktualny rozkład sprawdza linia lotnicza, my nie sprzedajemy biletów."
      },
      {
        "q": "Jakie są zasady wjazdu na Sri Lankę z niemieckim paszportem?",
        "a": "Złóż wniosek o ETA z wyprzedzeniem na eta.gov.lk. Od 25 maja 2026 turystyczna ETA jest bezpłatna dla Niemiec na 30 dni z podwójnym wjazdem. Zezwolenie i tak jest potrzebne przed lotem."
      },
      {
        "q": "Jak długo powinna trwać wycieczka po Sri Lance z Niemiec?",
        "a": "Siedem dni obejmuje klasyki. Dziesięć do czternastu dni (dwa tygodnie urlopu razem z lotem) jest wygodniejsze dla kraju herbaty, drugiego safari i prawdziwej plaży."
      },
      {
        "q": "Kiedy jest najlepsza pora na Sri Lankę?",
        "a": "Od grudnia do marca na zachodnie i południowe wybrzeże, od maja do września często na wschodnie wybrzeże i Trójkąt Kulturowy. Prywatna trasa prowadzi Cię na suchszą stronę wyspy."
      },
      {
        "q": "Która godzina jest na Sri Lance i jaka jest różnica czasu?",
        "a": "Sri Lanka leży w strefie UTC+5:30. To 4,5 godziny więcej niż w Niemczech zimą i 3,5 godziny podczas czasu letniego."
      },
      {
        "q": "Czy na Sri Lance są wakacje all inclusive?",
        "a": "Wakacje all inclusive w rozumieniu katalogu to pobyt w resorcie. My planujemy prywatne wycieczki z kierowcą i hotelami, często z półpensjonem, i dodajemy noce na plaży. Nie jesteśmy masowym organizatorem ani porównywarką."
      },
      {
        "q": "Czy Sri Lanka jest bezpieczna dla podróżnych z Niemiec?",
        "a": "Tak, na typowych trasach z rzetelnym transportem i zwykłą ostrożnością. Licencjonowany kierowca, który jest też przewodnikiem, to zwykłe rozwiązanie dla większości gości z Niemiec, Austrii i Szwajcarii. Aktualną sytuację podaje ministerstwo spraw zagranicznych."
      },
      {
        "q": "Jaki jest kurs euro na Sri Lance i czy mogę wymienić euro?",
        "a": "Kurs euro do rupii zmienia się codziennie. Wymieniaj na miejscu na rupie, najlepiej w banku lub rzetelnym kantorze w Kolombo albo Negombo. Ceny wycieczek podajemy jasno, ale nie jesteśmy kantorem."
      },
      {
        "q": "Jakim językiem mówi się na Sri Lance?",
        "a": "Syngaleski i tamilski to języki urzędowe, a w turystyce mówi się po angielsku. Planowanie po niemiecku odbywa się przez WhatsApp przed podróżą."
      },
      {
        "q": "Jaka jest dzisiejsza nazwa Cejlonu?",
        "a": "Dzisiejsza nazwa Cejlonu to Sri Lanka. Cejlon i Sri Lanka oznaczają tę samą wyspę. Herbata cejlońska rośnie na wyżynach, a prawdziwy cynamon cejloński zobaczysz w ogrodzie przypraw."
      },
      {
        "q": "Czy podczas wycieczki zobaczę herbatę i cynamon cejloński?",
        "a": "Tak. Plantacje herbaty odwiedzasz na wyżynach, a cynamon w ogrodzie przypraw. Przewodnik wyjaśnia tam też różnicę między cynamonem cejlońskim a cynamonem cassia."
      },
      {
        "q": "Jak zarezerwować bezpośrednio prywatną wycieczkę po Sri Lance z Niemiec?",
        "a": "Wyślij nam przez WhatsApp lub formularz na stronie daty lotu z Frankfurtu, Monachium lub innego lotniska oraz swoje życzenia. Nasz lokalny zespół odpowiada trasą szytą na miarę i bezpłatną wyceną. Rezerwujesz bezpośrednio u nas, bez pośredników."
      }
    ],
    "ctaTitle": "Zarezerwuj prywatną wycieczkę po Sri Lance z Niemiec",
    "ctaBody": "Wyślij nam daty lotu z Frankfurtu, Monachium lub innego niemieckiego lotniska oraz swoje życzenia. Odpowiadamy trasą szytą na miarę z kierowcą, bez stałego terminu odjazdu autokaru. Rezerwuj bezpośrednio u naszego lokalnego zespołu: bezpłatna wycena, kierowca i przewodnik w jednej osobie, bez pośredników.",
    "ctaLabel": "Poproś o bezpłatną wycenę",
    "relatedTours": [
      {
        "pageId": "tour7",
        "label": "Sri Lanka 7 dni wycieczka"
      },
      {
        "pageId": "tour10",
        "label": "Sri Lanka 10 dni wycieczka"
      },
      {
        "pageId": "tour8",
        "label": "Prywatna wycieczka 8 dni po Sri Lance"
      },
      {
        "pageId": "tours",
        "label": "Wszystkie prywatne wycieczki po Sri Lance"
      }
    ],
    "relatedDestinations": [
      {
        "pageId": "destSigiriya",
        "label": "Sigiriya"
      },
      {
        "pageId": "destKandy",
        "label": "Kandy"
      },
      {
        "pageId": "destElla",
        "label": "Ella"
      },
      {
        "pageId": "destGalle",
        "label": "Galle"
      },
      {
        "pageId": "destMirissa",
        "label": "Mirissa"
      },
      {
        "pageId": "destWeligama",
        "label": "Weligama"
      },
      {
        "pageId": "destNegombo",
        "label": "Negombo"
      },
      {
        "pageId": "destBentota",
        "label": "Bentota"
      },
      {
        "pageId": "destTrincomalee",
        "label": "Trincomalee"
      },
      {
        "pageId": "destColombo",
        "label": "Kolombo"
      },
      {
        "pageId": "destYala",
        "label": "Park Narodowy Yala"
      }
    ],
    "relatedGuides": [
      {
        "pageId": "guideVisa",
        "label": "Wiza i wjazd"
      },
      {
        "pageId": "guideBestTime",
        "label": "Najlepszy czas na Sri Lankę"
      },
      {
        "pageId": "guideSafety",
        "label": "Bezpieczeństwo na Sri Lance"
      },
      {
        "pageId": "guideFamilyTours",
        "label": "Sri Lanka z dziećmi"
      },
      {
        "pageId": "guideAirportTransfers",
        "label": "Transfery z lotniska"
      },
      {
        "pageId": "guideBeaches",
        "label": "Plaże Sri Lanki według pory roku"
      },
      {
        "pageId": "guideBudget",
        "label": "Budżet na podróż na Sri Lankę"
      }
    ]
  },
  "ru": {
    "h1": "Тур на Шри Ланку из Германии: перелёт, въезд, лучшее время и частный маршрут",
    "lead": "Путешественники из Германии обычно в первую очередь ищут время перелёта из Франкфурта, лучшее время для поездки, правила въезда и подходящую длительность тура. Эта страница отвечает на эти вопросы, а затем объясняет, как проходит частный тур с водителем гидом после посадки в Коломбо. Вы бронируете напрямую у нашей местной команды, без посредников.",
    "heroAlt": "Частный тур по Шри Ланке с водителем гидом для путешественников из Германии",
    "sections": [
      {
        "title": "Отдых на Шри Ланке из Германии: в частном порядке, а не в автобусе",
        "body": "Sundown Tours это туроператор, работающий на Шри Ланке. Мы не продаём авиабилеты. Мы встречаем вас в аэропорту Коломбо (CMB) с лицензированным водителем, который также является гидом, и проводим тур по вашему плану: Культурный треугольник, горная часть острова, сафари и пляж.\n\nЦейлон это историческое название Шри Ланки. Цейлонский чай и настоящая цейлонская корица носят его до сих пор. Мы проводим туры и не держим магазин специй.\n\nЗапросы вроде «дешёвые авиабилеты на Шри Ланку» ищут билеты. Запросы вроде «тур на Шри Ланку», «отдых на Шри Ланке» и «тур на 2 недели» это наша область: самостоятельное путешествие с местной командой, с 1992 года."
      },
      {
        "title": "Время перелёта из Франкфурта и прямые рейсы на Шри Ланку",
        "body": "Перелёт из Франкфурта в Коломбо (CMB) обычно занимает примерно от 9,5 до 11 часов в воздухе, в зависимости от того, прямой это рейс или с пересадкой. Прямые рейсы бывают в отдельные сезоны или в определённые дни. Всегда уточняйте актуальное расписание у авиакомпании. Многие гости летят через Дубай, Доху, Абу Даби или Стамбул либо рейсами SriLankan Airlines.\n\nИз Мюнхена, Дюссельдорфа, Берлина и Гамбурга обычно нужна пересадка. Цены на билеты мы не называем. Как только даты определены, мы рассчитываем наземную часть тура и планируем первую ночь в отеле по реальному времени вашей посадки, в том числе при ночном прилёте."
      },
      {
        "title": "Аэропорт Коломбо (CMB) после дальнего перелёта",
        "body": "Международный аэропорт Бандаранаике находится в Катунаяке, а не в центре Коломбо. Пляжные отели Негомбо расположены в 20 или 40 минутах от терминала и подходят для поздних прилётов из Европы. До города Коломбо обычно нужно от 45 до 90 минут. Отели на западном побережье в районе Калутары и Васкадувы находятся примерно в 1,5 или 2 часах пути, а форт Галле в 2,5 или 3,5 часах по Южной скоростной автомагистрали.\n\nПосле ночного рейса из Франкфурта не ездите в Сигирию в ту же ночь, если только вы сами этого не хотите. Большинство гостей из Германии ночуют в Негомбо или на западном побережье и на следующее утро отправляются в Культурный треугольник."
      },
      {
        "title": "Въезд на Шри Ланку с немецким паспортом",
        "body": "Гражданам Германии перед посадкой нужно электронное разрешение на поездку (ETA). С 25 мая 2026 года туристическая ETA бесплатна для 40 стран из списка, включая Германию, на 30 дней с двукратным въездом. Заявку всё равно нужно подать заранее на eta.gov.lk. Бесплатно не значит въезд без заявки.\n\nПаспорт должен действовать ещё около шести месяцев, и нужно подтверждение дальнейшего или обратного билета. Пользуйтесь только официальным сайтом. О продлении и поддельных визовых сайтах читайте в нашем руководстве по визе и ETA."
      },
      {
        "title": "Лучшее время, погода и сезон дождей на Шри Ланке",
        "body": "Одного лучшего месяца нет. С декабря по март высокий сезон для пляжей западного и южного побережья (Бентота, Мирисса, Велигама, Галле). С мая по сентябрь часто выигрывает восточное побережье (Тринкомали, Аругам Бэй), и это сильное время для Культурного треугольника и сафари в сухой сезон в Яле или Удавалаве.\n\nЮго западный муссон (примерно с мая по сентябрь) это сезон дождей, о котором говорят применительно к Коломбо, Галле и юго западу. Северо восточный муссон приходит на восточное побережье позже в течение года. Частный маршрут ведёт вас на то побережье, где в ваши даты суше.\n\nШри Ланка находится в часовом поясе UTC+5:30. Разница с Германией зимой составляет 4,5 часа, а в период центральноевропейского летнего времени 3,5 часа."
      },
      {
        "title": "Неделя или две недели: длительность тура по Шри Ланке",
        "body": "Семь дней на месте охватывают Сигирию (Львиную скалу), Канди, Эллу, сафари и пляжный финал. От десяти до четырнадцати дней соответствуют популярному запросу «тур на Шри Ланку на 2 недели»: более неспешный чайный край, второе утро с животными (Яла или Удавалаве), форт Галле, Мирисса или Велигама, а в подходящий сезон восточное побережье.\n\nПляжный отдых по системе всё включено в одном отеле это другой продукт. Если вы хотите культуру, животных и ещё купание, лучше тур с водителем, к которому добавлены две или три ночи на пляже, чем неделя в одном отеле."
      },
      {
        "title": "Безопасность и Шри Ланка с детьми",
        "body": "На обычных туристических маршрутах Шри Ланка при нормальной осторожности в целом безопасна. Карманные кражи в толпе вероятнее, чем насильственные преступления. Самые частые неудобства это неофициальные «гиды» у храмов и поездки на тук туке с заездом в магазины. Частный водитель, забронированный заранее, избавляет от большей части этого.\n\nПоездки с семьёй удаются при коротких днях в дороге, бассейне в отеле, слонах в Удавалаве и пляжном финале. Перед вылетом проверьте актуальные рекомендации министерства иностранных дел."
      },
      {
        "title": "Шри Ланка и Мальдивы",
        "body": "Короткое продолжение поездки на Мальдивах возможно в период действия ETA с двукратным въездом. Это отдельный перелёт из CMB, а не поездка на машине. Мы организуем часть на Шри Ланке, а перелёт на остров вы бронируете у авиакомпании или у туроператора по Мальдивам."
      },
      {
        "title": "Евро, рупии и расходы на поездку",
        "body": "Валюта это шри ланкийская рупия (LKR). Запросы вроде «евро Шри Ланка» или «евро в рупии» хотят получить примерное представление, а не банковский курс в реальном времени. Возьмите карту и небольшой запас наличных. Банкоматов в городах много. Мы ясно называем цены на частные туры, чтобы вам не приходилось гадать, как евро и рупия делятся между водителем, отелями и билетами в парки.\n\nВ аэропорту курс обмена часто хуже, чем в банке или в надёжном обменном пункте в Коломбо или Негомбо. Валюту мы не продаём."
      },
      {
        "title": "Языки на Шри Ланке",
        "body": "Сингальский и тамильский это государственные языки. Английский широко используется в туризме, в отелях и среди водителей гидов. Планирование на немецком возможно через WhatsApp до вылета. Ваш водитель в дороге обычно говорит по английски, другие языки по договорённости."
      }
    ],
    "faq": [
      {
        "q": "Сколько длится перелёт из Франкфурта на Шри Ланку?",
        "a": "Обычно примерно от 9,5 до 11 часов в воздухе плюс время пересадки. Актуальное расписание авиакомпании покажет, есть ли в ваши даты прямой рейс. Первую ночь мы планируем по вашему реальному прилёту."
      },
      {
        "q": "Есть ли прямой рейс из Германии на Шри Ланку?",
        "a": "Да, в некоторые дни и в некоторые сезоны, часто рейсами SriLankan Airlines или партнёров. Многие летят с пересадкой в странах Залива или в Стамбуле. Актуальное расписание проверяет авиакомпания, билеты мы не продаём."
      },
      {
        "q": "Какие правила въезда на Шри Ланку с немецким паспортом?",
        "a": "Подайте заявку на ETA заранее на eta.gov.lk. С 25 мая 2026 года туристическая ETA для Германии бесплатна на 30 дней с двукратным въездом. Разрешение всё равно нужно получить до вылета."
      },
      {
        "q": "Сколько должен длиться тур по Шри Ланке из Германии?",
        "a": "Семь дней охватывают классику. От десяти до четырнадцати дней (две недели отпуска вместе с перелётом) удобнее для чайного края, второго сафари и настоящего пляжа."
      },
      {
        "q": "Когда лучшее время для поездки на Шри Ланку?",
        "a": "С декабря по март для западного и южного побережья, с мая по сентябрь часто для восточного побережья и Культурного треугольника. Частный маршрут ведёт вас на более сухую сторону острова."
      },
      {
        "q": "Который час на Шри Ланке и какая разница во времени?",
        "a": "Шри Ланка находится в часовом поясе UTC+5:30. Это на 4,5 часа больше, чем в Германии зимой, и на 3,5 часа больше в период летнего времени."
      },
      {
        "q": "Бывает ли на Шри Ланке отдых по системе всё включено?",
        "a": "Отдых по системе всё включено в каталожном смысле это проживание в отеле. Мы планируем частные туры с водителем и отелями, часто с полупансионом, и добавляем ночи на пляже. Мы не массовый оператор и не сайт сравнения."
      },
      {
        "q": "Безопасна ли Шри Ланка для путешественников из Германии?",
        "a": "Да, на обычных маршрутах при надёжном транспорте и нормальной осторожности. Лицензированный водитель, который также гид, это привычное решение для большинства гостей из Германии, Австрии и Швейцарии. Актуальную обстановку показывает министерство иностранных дел."
      },
      {
        "q": "Какой курс евро на Шри Ланке и можно ли поменять евро?",
        "a": "Курс евро к рупии меняется каждый день. Меняйте деньги на месте на рупии, лучше всего в банке или в надёжном обменном пункте в Коломбо или Негомбо. Цены на туры мы называем ясно, но мы не обменный пункт."
      },
      {
        "q": "На каком языке говорят на Шри Ланке?",
        "a": "Сингальский и тамильский это государственные языки, а в туризме говорят по английски. Планирование на немецком идёт через WhatsApp до поездки."
      },
      {
        "q": "Каково современное название Цейлона?",
        "a": "Современное название Цейлона Шри Ланка. Цейлон и Шри Ланка означают один и тот же остров. Цейлонский чай растёт в горах, а настоящую цейлонскую корицу можно увидеть в саду специй."
      },
      {
        "q": "Увижу ли я во время тура цейлонский чай и корицу?",
        "a": "Да. Чайные плантации вы посещаете в горной части острова, а корицу в саду специй. Гид там же объяснит разницу между цейлонской корицей и корицей кассия."
      },
      {
        "q": "Как напрямую забронировать частный тур по Шри Ланке из Германии?",
        "a": "Пришлите нам через WhatsApp или форму на сайте даты вылета из Франкфурта, Мюнхена или другого аэропорта и ваши пожелания. Наша местная команда ответит маршрутом по вашему плану и бесплатным расчётом. Вы бронируете напрямую у нас, без посредников."
      }
    ],
    "ctaTitle": "Забронируйте частный тур по Шри Ланке из Германии",
    "ctaBody": "Пришлите нам даты вылета из Франкфурта, Мюнхена или другого немецкого аэропорта и ваши пожелания. Мы ответим маршрутом по вашему плану с водителем, без фиксированной даты отправления автобуса. Бронируйте напрямую у нашей местной команды: бесплатный расчёт, водитель и гид в одном лице, без посредников.",
    "ctaLabel": "Получить бесплатный расчёт",
    "relatedTours": [
      {
        "pageId": "tour7",
        "label": "Тур по Шри Ланке на 7 дней"
      },
      {
        "pageId": "tour10",
        "label": "Тур по Шри Ланке на 10 дней"
      },
      {
        "pageId": "tour8",
        "label": "8 дневный частный тур"
      },
      {
        "pageId": "tours",
        "label": "Все частные туры по Шри Ланке"
      }
    ],
    "relatedDestinations": [
      {
        "pageId": "destSigiriya",
        "label": "Сигирия"
      },
      {
        "pageId": "destKandy",
        "label": "Канди"
      },
      {
        "pageId": "destElla",
        "label": "Элла"
      },
      {
        "pageId": "destGalle",
        "label": "Галле"
      },
      {
        "pageId": "destMirissa",
        "label": "Мирисса"
      },
      {
        "pageId": "destWeligama",
        "label": "Велигама"
      },
      {
        "pageId": "destNegombo",
        "label": "Негомбо"
      },
      {
        "pageId": "destBentota",
        "label": "Бентота"
      },
      {
        "pageId": "destTrincomalee",
        "label": "Тринкомали"
      },
      {
        "pageId": "destColombo",
        "label": "Коломбо"
      },
      {
        "pageId": "destYala",
        "label": "Национальный парк Яла"
      }
    ],
    "relatedGuides": [
      {
        "pageId": "guideVisa",
        "label": "Виза и въезд"
      },
      {
        "pageId": "guideBestTime",
        "label": "Лучшее время для поездки на Шри Ланку"
      },
      {
        "pageId": "guideSafety",
        "label": "Безопасность на Шри Ланке"
      },
      {
        "pageId": "guideFamilyTours",
        "label": "Шри Ланка с детьми"
      },
      {
        "pageId": "guideAirportTransfers",
        "label": "Трансферы из аэропорта"
      },
      {
        "pageId": "guideBeaches",
        "label": "Лучшие пляжи по сезонам"
      },
      {
        "pageId": "guideBudget",
        "label": "Бюджет поездки"
      }
    ]
  },
  "nl": {
    "h1": "Rondreis Sri Lanka vanuit Duitsland: vlucht, inreis, beste reistijd en privérondreis",
    "lead": "Duitse reizigers zoeken meestal eerst naar de vliegtijd vanaf Frankfurt, de beste reistijd, de inreisregels en de juiste duur van een rondreis. Deze pagina beantwoordt die vragen en legt daarna uit hoe een privérondreis met chauffeur gids verloopt na de landing in Colombo. U boekt rechtstreeks bij ons lokale team, zonder tussenpersonen.",
    "heroAlt": "Privérondreis door Sri Lanka met chauffeur gids voor reizigers uit Duitsland",
    "sections": [
      {
        "title": "Vakantie in Sri Lanka vanuit Duitsland: privé in plaats van in een touringcar",
        "body": "Sundown Tours is een reisorganisator met vestiging in Sri Lanka. Wij verkopen geen vliegtickets. Wij halen u op bij de luchthaven van Colombo (CMB) met een erkende chauffeur die ook uw gids is, en verzorgen een rondreis op maat: de Culturele Driehoek, het hoogland, safari en strand.\n\nCeylon is de historische naam van Sri Lanka. Ceylonthee en echte Ceylonkaneel dragen die naam nog steeds. Wij verzorgen rondreizen en hebben geen kruidenwinkel.\n\nZoekopdrachten als «goedkope vluchten naar Sri Lanka» gaan over tickets. Zoekopdrachten als «rondreis Sri Lanka», «vakantie Sri Lanka» en «rondreis van 2 weken» zijn ons vak: zelfstandig reizen met een lokaal team, sinds 1992."
      },
      {
        "title": "Vliegtijd vanaf Frankfurt en directe vluchten naar Sri Lanka",
        "body": "Een vlucht van Frankfurt naar Colombo (CMB) duurt meestal ongeveer 9,5 tot 11 uur in de lucht, afhankelijk van een directe verbinding of een tussenstop. Directe vluchten zijn er seizoensgebonden of op bepaalde dagen. Controleer het actuele vliegschema altijd bij de luchtvaartmaatschappij. Veel gasten vliegen via Dubai, Doha, Abu Dhabi of Istanbul, of met SriLankan Airlines.\n\nVanuit München, Düsseldorf, Berlijn en Hamburg is meestal een overstap nodig. Ticketprijzen noemen wij niet. Zodra uw data vaststaan, berekenen wij de rondreis ter plaatse en plannen wij de eerste hotelnacht rond uw werkelijke landingstijd, ook bij een aankomst in de nacht."
      },
      {
        "title": "Luchthaven Colombo (CMB) na een lange vlucht",
        "body": "De internationale luchthaven Bandaranaike ligt in Katunayake en niet in het centrum van Colombo. Strandhotels in Negombo liggen 20 tot 40 minuten van de terminal en passen bij late aankomsten uit Europa. Naar de stad Colombo rijdt u meestal 45 tot 90 minuten. Hotels aan de westkust rond Kalutara en Waskaduwa liggen op ongeveer 1,5 tot 2 uur, het fort van Galle op 2,5 tot 3,5 uur via de Southern Expressway.\n\nRijd na een nachtvlucht uit Frankfurt niet dezelfde nacht door naar Sigiriya, tenzij u dat echt wilt. De meeste gasten uit Duitsland slapen in Negombo of aan de westkust en vertrekken de volgende ochtend naar de Culturele Driehoek."
      },
      {
        "title": "Inreis naar Sri Lanka met een Duits paspoort",
        "body": "Duitse staatsburgers hebben vóór het instappen een elektronische reisautorisatie (ETA) nodig. Sinds 25 mei 2026 is de toeristische ETA gratis voor 40 genoemde landen, waaronder Duitsland, voor 30 dagen met dubbele inreis. De aanvraag doet u nog steeds vooraf op eta.gov.lk. Gratis betekent niet inreizen zonder aanvraag.\n\nUw paspoort moet nog ongeveer zes maanden geldig zijn en u hebt een bewijs van doorreis of terugreis nodig. Gebruik alleen de officiële website. Over verlengingen en valse visumsites leest u meer in onze gids over visum en ETA."
      },
      {
        "title": "Beste reistijd, weer en regentijd in Sri Lanka",
        "body": "Er is geen enkele beste maand. December tot en met maart is hoogseizoen voor de stranden aan de west en zuidkust (Bentota, Mirissa, Weligama, Galle). Van mei tot en met september heeft vaak de oostkust (Trincomalee, Arugam Bay) de voorkeur, en het is een sterke periode voor de Culturele Driehoek en voor safari in het droge seizoen in Yala of Udawalawe.\n\nDe zuidwestmoesson (ongeveer mei tot en met september) is de regentijd waar men het over heeft bij Colombo, Galle en het zuidwesten. De noordoostmoesson treft de oostkust later in het jaar. Een privéroute brengt u naar de kust die op uw reisdata droger is.\n\nSri Lanka ligt in de tijdzone UTC+5:30. Het tijdverschil met Duitsland is in de winter 4,5 uur en in de Midden Europese zomertijd 3,5 uur."
      },
      {
        "title": "Een week of twee weken: de duur van een rondreis door Sri Lanka",
        "body": "Zeven dagen ter plaatse omvatten Sigiriya (de Leeuwenrots), Kandy, Ella, een safari en een strandafsluiting. Tien tot veertien dagen passen bij de veelgezochte «rondreis Sri Lanka 2 weken»: rustiger theeland, een tweede ochtend met dieren (Yala of Udawalawe), het fort van Galle, Mirissa of Weligama en in het juiste seizoen de oostkust.\n\nEen strandvakantie all inclusive in één resort is een ander product. Wilt u cultuur, dieren en ook zwemmen, dan is een rondreis met chauffeur met twee of drie extra strandnachten beter dan een week in één resort."
      },
      {
        "title": "Veiligheid en Sri Lanka met kinderen",
        "body": "Op de gebruikelijke vakantieroutes is Sri Lanka met normale voorzichtigheid over het algemeen veilig. Zakkenrollerij in menigten komt vaker voor dan geweldscriminaliteit. Onofficiële «gidsen» bij tempels en omwegen met de tuktuk naar winkels zijn de meest voorkomende ergernissen. Een vooraf geboekte privéchauffeur voorkomt het meeste daarvan.\n\nFamiliereizen werken goed met kortere rijdagen, een hotelzwembad, de olifanten van Udawalawe en een strandafsluiting. Raadpleeg vóór vertrek het actuele reisadvies van de overheid."
      },
      {
        "title": "Sri Lanka en de Malediven",
        "body": "Een korte uitbreiding naar de Malediven is mogelijk binnen de geldigheid van een ETA met dubbele inreis. Het is een aparte vlucht vanaf CMB en geen autorit. Wij verzorgen het deel in Sri Lanka, en de eilandensprong boekt u bij een luchtvaartmaatschappij of een reisorganisator voor de Malediven."
      },
      {
        "title": "Euro, roepies en reiskosten",
        "body": "De munt is de Sri Lankaanse roepie (LKR). Zoekopdrachten als «euro Sri Lanka» of «euro in roepies» willen een grove indruk en geen actuele bankkoers. Neem een pinpas en een bescheiden buffer contant geld mee. Geldautomaten zijn in de steden ruim aanwezig. Wij noemen de prijzen van privérondreizen duidelijk, zodat u niet hoeft te raden hoe euro en roepie zich verdelen over chauffeur, hotels en parktickets.\n\nOp de luchthaven is de wisselkoers vaak slechter dan bij een bank of een betrouwbaar wisselkantoor in Colombo of Negombo. Wij verkopen geen valuta."
      },
      {
        "title": "Talen in Sri Lanka",
        "body": "Singalees en Tamil zijn officiële talen. Engels wordt veel gebruikt in het toerisme, in hotels en door chauffeur gidsen. Plannen in het Duits kan voor vertrek via WhatsApp. Uw chauffeur onderweg spreekt meestal Engels, andere talen in overleg."
      }
    ],
    "faq": [
      {
        "q": "Hoe lang duurt de vlucht van Frankfurt naar Sri Lanka?",
        "a": "Meestal ongeveer 9,5 tot 11 uur in de lucht, plus de overstaptijd. Het actuele vliegschema van de maatschappij laat zien of er op uw data een directe vlucht is. Wij plannen de eerste nacht rond uw werkelijke aankomst."
      },
      {
        "q": "Zijn er directe vluchten van Duitsland naar Sri Lanka?",
        "a": "Ja op sommige dagen en in sommige seizoenen, vaak met SriLankan Airlines of partners. Veel reizigers vliegen door via de Golf of Istanbul. Het actuele vliegschema controleert de maatschappij, wij verkopen geen tickets."
      },
      {
        "q": "Wat zijn de inreisregels voor Sri Lanka met een Duits paspoort?",
        "a": "Vraag de ETA vooraf aan op eta.gov.lk. Sinds 25 mei 2026 is de toeristische ETA voor Duitsland gratis voor 30 dagen met dubbele inreis. De goedkeuring hebt u nog steeds nodig vóór de vlucht."
      },
      {
        "q": "Hoe lang moet een rondreis door Sri Lanka vanuit Duitsland duren?",
        "a": "Zeven dagen omvatten de klassiekers. Tien tot veertien dagen (twee weken vakantie inclusief vlucht) zijn comfortabeler voor het theeland, een tweede safari en een echt strand."
      },
      {
        "q": "Wanneer is de beste reistijd voor Sri Lanka?",
        "a": "December tot en met maart voor de west en zuidkust, mei tot en met september vaak voor de oostkust en de Culturele Driehoek. Een privéroute brengt u naar de drogere kant van het eiland."
      },
      {
        "q": "Hoe laat is het in Sri Lanka en wat is het tijdverschil?",
        "a": "Sri Lanka ligt in de tijdzone UTC+5:30. Dat is in de winter 4,5 uur later dan in Duitsland en tijdens de zomertijd 3,5 uur later."
      },
      {
        "q": "Is er een all inclusive vakantie in Sri Lanka?",
        "a": "Een all inclusive vakantie in de zin van de catalogus is een verblijf in een resort. Wij plannen privérondreizen met chauffeur en hotels, vaak met halfpension, en voegen strandnachten toe. Wij zijn geen massa aanbieder en geen vergelijkingssite."
      },
      {
        "q": "Is Sri Lanka veilig voor reizigers uit Duitsland?",
        "a": "Ja, op de gebruikelijke routes met betrouwbaar vervoer en normale voorzichtigheid. Een erkende chauffeur die ook gids is, is voor de meeste gasten uit Duitsland, Oostenrijk en Zwitserland de gebruikelijke oplossing. De actuele situatie vindt u in het reisadvies van de overheid."
      },
      {
        "q": "Wat is de eurokoers in Sri Lanka en kan ik euro wisselen?",
        "a": "De koers van de euro tegen de roepie verandert dagelijks. Wissel ter plaatse in roepies, het liefst bij een bank of een betrouwbaar wisselkantoor in Colombo of Negombo. Wij noemen de prijzen van de rondreizen duidelijk, maar zijn geen wisselkantoor."
      },
      {
        "q": "Welke taal spreekt men in Sri Lanka?",
        "a": "Singalees en Tamil zijn officiële talen, in het toerisme spreekt men Engels. Plannen in het Duits gaat via WhatsApp vóór de reis."
      },
      {
        "q": "Wat is de huidige naam van Ceylon?",
        "a": "De huidige naam van Ceylon is Sri Lanka. Ceylon en Sri Lanka zijn hetzelfde eiland. Ceylonthee groeit in het hoogland, en echte Ceylonkaneel ziet u in een kruidentuin."
      },
      {
        "q": "Kan ik tijdens de rondreis Ceylonthee en kaneel zien?",
        "a": "Ja. Theeplantages bezoekt u in het hoogland en kaneel in een kruidentuin. Uw gids legt daar ook het verschil uit tussen Ceylonkaneel en cassiakaneel."
      },
      {
        "q": "Hoe boek ik rechtstreeks een privérondreis door Sri Lanka vanuit Duitsland?",
        "a": "Stuur ons via WhatsApp of het formulier op de website uw vluchtdata vanaf Frankfurt, München of een andere luchthaven en uw wensen. Ons lokale team antwoordt met een route op maat en een gratis offerte. U boekt rechtstreeks bij ons, zonder tussenpersonen."
      }
    ],
    "ctaTitle": "Boek een privérondreis door Sri Lanka vanuit Duitsland",
    "ctaBody": "Stuur ons uw vluchtdata vanaf Frankfurt, München of een andere Duitse luchthaven en uw wensen. Wij antwoorden met een route op maat met chauffeur, zonder vaste vertrekdatum van een touringcar. Boek rechtstreeks bij ons lokale team: gratis offerte, chauffeur en gids in één persoon, zonder tussenpersonen.",
    "ctaLabel": "Vraag een gratis offerte aan",
    "relatedTours": [
      {
        "pageId": "tour7",
        "label": "Sri Lanka rondreis 7 dagen"
      },
      {
        "pageId": "tour10",
        "label": "Sri Lanka rondreis 10 dagen"
      },
      {
        "pageId": "tour8",
        "label": "8 daagse privérondreis"
      },
      {
        "pageId": "tours",
        "label": "Alle privérondreizen Sri Lanka"
      }
    ],
    "relatedDestinations": [
      {
        "pageId": "destSigiriya",
        "label": "Sigiriya"
      },
      {
        "pageId": "destKandy",
        "label": "Kandy"
      },
      {
        "pageId": "destElla",
        "label": "Ella"
      },
      {
        "pageId": "destGalle",
        "label": "Galle"
      },
      {
        "pageId": "destMirissa",
        "label": "Mirissa"
      },
      {
        "pageId": "destWeligama",
        "label": "Weligama"
      },
      {
        "pageId": "destNegombo",
        "label": "Negombo"
      },
      {
        "pageId": "destBentota",
        "label": "Bentota"
      },
      {
        "pageId": "destTrincomalee",
        "label": "Trincomalee"
      },
      {
        "pageId": "destColombo",
        "label": "Colombo"
      },
      {
        "pageId": "destYala",
        "label": "Yala National Park"
      }
    ],
    "relatedGuides": [
      {
        "pageId": "guideVisa",
        "label": "Visum en inreis"
      },
      {
        "pageId": "guideBestTime",
        "label": "Beste reistijd voor Sri Lanka"
      },
      {
        "pageId": "guideSafety",
        "label": "Veiligheid op Sri Lanka"
      },
      {
        "pageId": "guideFamilyTours",
        "label": "Sri Lanka met kinderen"
      },
      {
        "pageId": "guideAirportTransfers",
        "label": "Luchthaventransfers"
      },
      {
        "pageId": "guideBeaches",
        "label": "Beste stranden per seizoen"
      },
      {
        "pageId": "guideBudget",
        "label": "Reisbudget"
      }
    ]
  },
};
