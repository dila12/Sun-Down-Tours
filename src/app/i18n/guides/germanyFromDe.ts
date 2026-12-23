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
};
