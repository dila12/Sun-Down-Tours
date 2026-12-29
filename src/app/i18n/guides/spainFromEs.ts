import type { ArticleContent } from '../articles/types';

/**
 * Spain market landing page (pageId: marketSpain).
 * Targets ES Google Trends without competing with airlines or OTAs.
 */
export const SPAIN_FROM_ES_GUIDE: ArticleContent = {
  en: {
    h1: 'Sri Lanka Travel from Spain: When to Go, Flights from Madrid and Private Tours',
    lead:
      'Spanish speaking travellers planning a viaje a Sri Lanka usually want to know when to go, how long the flight from Madrid or Barcelona takes, what to see and how a private tour works, rather than joining a rigid coach package. This page covers CMB airport, the ETA, weather by coast, Lion Rock, safari, the Kandy to Ella train and chauffeur itineraries once you land.',
    heroImage: 'assets/img/package-8.webp',
    heroAlt: 'Private Sri Lanka tour with chauffeur guide for travellers from Spain',
    sections: [
      {
        id: 'who',
        title: 'A Sri Lanka trip from Spain: a private tour, not a brochure package',
        body: 'Sundown Tours is a registered local business based in Sri Lanka. We do not sell flights and we are not a Spanish wholesaler. We meet you at Colombo airport (CMB) with an experienced chauffeur guide and run a tailor made itinerary covering the Cultural Triangle, Kandy, Ella, safari and the beach.\n\nIf you are searching for viaje a Sri Lanka, viajar a Sri Lanka, qué ver en Sri Lanka or qué hacer en Sri Lanka, this is exactly what we plan. If you are only comparing seats on a flight (vuelos a Sri Lanka), book those with your airline, then send us your dates.',
      },
      {
        id: 'where',
        title: 'Where is Sri Lanka and what is the capital?',
        body: 'Sri Lanka is an island in the Indian Ocean, just south of India, and an independent country. A Maldives add on is a separate flight from CMB, not a driving day. The administrative capital is Sri Jayawardenepura Kotte, while Colombo is the commercial gateway where almost all flights land.',
      },
      {
        id: 'flight',
        title: 'Flights from Madrid and Barcelona to Sri Lanka',
        body: 'There is usually no useful nonstop flight from Madrid or Barcelona. Typical air time is about 11 to 14 hours plus a connection in the Gulf or Istanbul, with Doha, Abu Dhabi and Dubai being the usual change points. We do not sell airline tickets or quote airfares.\n\nOnce you have your dates, we quote the ground tour and plan the first hotel night around your real landing time at CMB, including overnight arrivals.',
      },
      {
        id: 'airport',
        title: 'Colombo airport (CMB) and your first night',
        body: 'Bandaranaike International Airport is at Katunayake, not downtown. Negombo is 20 to 40 minutes from the terminal and suits late arrivals from Spain. Colombo city is typically 45 to 90 minutes away.\n\nAvoid driving to Sigiriya the same night after a long haul landing unless you really want to.',
      },
      {
        id: 'entry',
        title: 'Visa and ETA for Spanish passports',
        body: 'Spanish nationals need an Electronic Travel Authorisation (ETA) before boarding. From 25 May 2026 the tourist ETA is free for the 40 listed countries including Spain, valid for 30 days with double entry, but you still apply in advance at eta.gov.lk.\n\nKeep about six months of passport validity and apply only on the official site. Travellers from Latin America should check the official list for their own passport.',
      },
      {
        id: 'when',
        title: 'Best time to go, weather and time difference',
        body: 'December to March is peak season for the west and south beaches (Negombo, Mirissa, Weligama, Galle). May to September often favours the east coast (Trincomalee, Pigeon Island) plus Cultural Triangle sightseeing and dry season safari in Yala, Wilpattu, Minneriya and Udawalawe. The two monsoons are the reason the best coast changes with the month.\n\nSri Lanka runs on UTC+5:30, which is 4.5 hours ahead of Spain in winter and 3.5 hours ahead during Spanish summer time. The currency is the Sri Lankan rupee (LKR). Exchange rates move daily, so check a live euro rate before you travel.',
      },
      {
        id: 'whatToDo',
        title: 'What to see: Lion Rock, Kandy, Ella train, safari and beaches',
        body: 'A first visit typically includes Sigiriya Lion Rock, Dambulla, the Temple of the Tooth in Kandy, the Kandy to Ella tea country train, a jeep safari at Yala (or Wilpattu or Minneriya depending on dates) and a beach finish at Mirissa, Weligama or Galle. Buddhism is the majority religion, so dress modestly at temples. Sinhala and Tamil are official languages and English is widely used in tourism.\n\nCheck the official travel advice of the Spanish Ministry of Foreign Affairs and our safety guide before you go. Seven days covers the highlights and ten days is calmer.',
      },
    ],
    faq: [
      {
        q: 'How long is the flight from Spain to Sri Lanka?',
        a: 'Typically about 11 to 14 hours in the air plus a connection. We do not sell tickets, but we plan your first night around your real arrival time at CMB.',
      },
      {
        q: 'What time is it in Sri Lanka compared with Spain?',
        a: 'Sri Lanka is UTC+5:30: 4 hours 30 minutes ahead of Spain in winter and 3 hours 30 minutes during Spanish summer time.',
      },
      {
        q: 'When is the best time to travel to Sri Lanka from Spain?',
        a: 'It depends on the coast. December to March suits the south and west, while May to September is often better for the east, the Cultural Triangle and dry season safari.',
      },
      {
        q: 'Where is Sri Lanka and what is the capital?',
        a: 'Sri Lanka is an island south of India and not part of India. The administrative capital is Kotte, while Colombo is where most travellers land.',
      },
      {
        q: 'Do I need a visa for Sri Lanka from Spain?',
        a: 'You need an ETA from eta.gov.lk before you fly. From 25 May 2026 the tourist ETA is free for Spanish passports for 30 days with double entry, but you still apply in advance on the official site.',
      },
      {
        q: 'What is the currency and exchange rate from the euro?',
        a: 'The currency is the Sri Lankan rupee (LKR). Rates change daily, so check a live euro rate before you travel. We quote the ground tour clearly in advance, not a live exchange rate.',
      },
      {
        q: 'How do I book a private Sri Lanka tour from Spain directly?',
        a: 'Send your Madrid or Barcelona flight dates, group size and what you want to see by WhatsApp or the website form. Our local team replies with a private chauffeur itinerary and a free quote, and planning is available in Spanish. You book directly with us, with no middlemen.',
      },
    ],
    ctaTitle: 'Plan a private Sri Lanka trip from Spain',
    ctaBody: 'Send your Madrid or Barcelona flight dates and what you want to see. We reply with a tailor made chauffeur itinerary and a clear price. Book direct with our local team: free quote, English speaking chauffeur guide, no middlemen.',
    ctaLabel: 'Get a free quote',
    relatedTours: [
      { pageId: 'tour7', label: '7 day private tour' },
      { pageId: 'tour10', label: '10 day private tour' },
      { pageId: 'tour8', label: '8 day private tour' },
      { pageId: 'tours', label: 'All Sri Lanka private tour packages' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: 'Sigiriya Lion Rock' },
      { pageId: 'destDambulla', label: 'Dambulla' },
      { pageId: 'destKandy', label: 'Kandy' },
      { pageId: 'destElla', label: 'Ella' },
      { pageId: 'destYala', label: 'Yala National Park' },
      { pageId: 'destMirissa', label: 'Mirissa' },
      { pageId: 'destWeligama', label: 'Weligama' },
      { pageId: 'destGalle', label: 'Galle' },
      { pageId: 'destNegombo', label: 'Negombo' },
      { pageId: 'destColombo', label: 'Colombo' },
      { pageId: 'destTrincomalee', label: 'Trincomalee' },
    ],
    relatedGuides: [
      { pageId: 'guideVisa', label: 'Visa and ETA' },
      { pageId: 'guideBestTime', label: 'When to go' },
      { pageId: 'guideSafari', label: 'Safari guide' },
      { pageId: 'guideTrainJourneys', label: 'Train journeys' },
      { pageId: 'guideBeaches', label: 'Beaches by season' },
      { pageId: 'guideAirportTransfers', label: 'Airport transfer' },
      { pageId: 'guideSafety', label: 'Is Sri Lanka safe' },
      { pageId: 'guidePrivateDriver', label: 'Private driver' },
      { pageId: 'guideBudget', label: 'Trip budget' },
    ],
  },
  es: {
    h1: 'Viajar a Sri Lanka desde España: cuándo ir, vuelos desde Madrid y tour privado',
    lead:
      'Quien planea un viaje a Sri Lanka desde España suele querer saber cuándo ir, cuánto dura el vuelo desde Madrid o Barcelona, qué ver y cómo funciona un tour privado, en lugar de unirse a un paquete rígido de autocar. Esta página cubre el aeropuerto CMB, el ETA, el clima por costa, la Roca del León, el safari, el tren de Kandy a Ella y los itinerarios con conductor una vez que aterrizas.',
    heroAlt: 'Tour privado por Sri Lanka con conductor guía para viajeros desde España',
    sections: [
      {
        title: 'Un viaje a Sri Lanka desde España: un tour privado, no un paquete de folleto',
        body: 'Sundown Tours es un operador local registrado, con sede en Sri Lanka. No vendemos vuelos y no somos un mayorista español. Te recibimos en el aeropuerto de Colombo (CMB) con un conductor guía con experiencia y organizamos un itinerario a medida por el Triángulo Cultural, Kandy, Ella, el safari y la playa.\n\nSi buscas viaje a Sri Lanka, viajar a Sri Lanka, qué ver en Sri Lanka o qué hacer en Sri Lanka, es exactamente lo que planificamos. Si solo estás comparando plazas en un vuelo (vuelos a Sri Lanka), resérvalas con tu aerolínea y después envíanos tus fechas.',
      },
      {
        title: '¿Dónde está Sri Lanka y cuál es la capital?',
        body: 'Sri Lanka es una isla del océano Índico, justo al sur de la India, y un país independiente. Una ampliación a Maldivas es un vuelo aparte desde CMB, no un día de carretera. La capital administrativa es Sri Jayawardenepura Kotte, mientras que Colombo es la puerta comercial donde aterrizan casi todos los vuelos.',
      },
      {
        title: 'Vuelos de Madrid y Barcelona a Sri Lanka',
        body: 'Normalmente no hay un vuelo directo útil desde Madrid o Barcelona. El tiempo en el aire típico es de unas 11 a 14 horas más una conexión en el Golfo o en Estambul, con Doha, Abu Dabi y Dubái como escalas habituales. No vendemos billetes de avión ni indicamos tarifas.\n\nCuando tengas tus fechas, presupuestamos el tour terrestre y planificamos la primera noche de hotel según tu hora real de aterrizaje en CMB, incluidas las llegadas nocturnas.',
      },
      {
        title: 'El aeropuerto de Colombo (CMB) y la primera noche',
        body: 'El aeropuerto internacional Bandaranaike está en Katunayake, no en el centro. Negombo queda a 20 o 40 minutos de la terminal y encaja con las llegadas tardías desde España. El centro de Colombo está normalmente a 45 o 90 minutos.\n\nEvita ir a Sigiriya la misma noche de un vuelo largo, a menos que de verdad lo quieras.',
      },
      {
        title: 'Visado y ETA para pasaporte español',
        body: 'Los ciudadanos españoles necesitan una autorización de viaje electrónica (ETA) antes de embarcar. Desde el 25 de mayo de 2026 el ETA turístico es gratuito para los 40 países de la lista, entre ellos España, con validez de 30 días y doble entrada, pero la solicitud se hace igualmente con antelación en eta.gov.lk.\n\nMantén un pasaporte con unos seis meses de validez y solicítalo solo en el sitio oficial. Los viajeros de Latinoamérica deben comprobar la lista oficial para su propio pasaporte.',
      },
      {
        title: 'Mejor época para ir, clima y diferencia horaria',
        body: 'De diciembre a marzo es la temporada alta de las playas del oeste y del sur (Negombo, Mirissa, Weligama, Galle). De mayo a septiembre suele favorecer a la costa este (Trincomalee, Pigeon Island), además de las visitas al Triángulo Cultural y el safari de estación seca en Yala, Wilpattu, Minneriya y Udawalawe. Los dos monzones son la razón por la que la mejor costa cambia según el mes.\n\nSri Lanka está en UTC+5:30, es decir, 4 horas y media por delante de España en invierno y 3 horas y media durante el horario de verano español. La moneda es la rupia de Sri Lanka (LKR). Los cambios varían cada día: consulta un cambio del euro en tiempo real antes de viajar.',
      },
      {
        title: 'Qué ver: Roca del León, Kandy, tren a Ella, safari y playas',
        body: 'Una primera visita incluye normalmente la Roca del León de Sigiriya, Dambulla, el Templo del Diente en Kandy, el tren de la tierra del té de Kandy a Ella, un safari en jeep en Yala (o en Wilpattu o Minneriya según las fechas) y un final de playa en Mirissa, Weligama o Galle. El budismo es la religión mayoritaria, así que viste con decoro en los templos. El cingalés y el tamil son lenguas oficiales y el inglés se usa mucho en el turismo.\n\nConsulta las recomendaciones de viaje del Ministerio de Asuntos Exteriores de España y nuestra guía de seguridad antes de salir. Siete días cubren lo esencial y diez días van más relajados.',
      },
    ],
    faq: [
      {
        q: '¿Cuánto dura el vuelo de España a Sri Lanka?',
        a: 'Normalmente de 11 a 14 horas de vuelo más una conexión. No vendemos billetes, pero planificamos la primera noche según tu hora real de llegada a CMB.',
      },
      {
        q: '¿Qué hora es en Sri Lanka comparada con España?',
        a: 'Sri Lanka está en UTC+5:30: 4 horas y 30 minutos por delante de España en invierno y 3 horas y 30 minutos durante el horario de verano español.',
      },
      {
        q: '¿Cuál es la mejor época para viajar a Sri Lanka desde España?',
        a: 'Depende de la costa. De diciembre a marzo va bien para el sur y el oeste, mientras que de mayo a septiembre suele ser mejor para el este, el Triángulo Cultural y el safari de estación seca.',
      },
      {
        q: '¿Dónde está Sri Lanka y cuál es la capital?',
        a: 'Sri Lanka es una isla al sur de la India y no forma parte de la India. La capital administrativa es Kotte, mientras que Colombo es donde aterrizan la mayoría de los viajeros.',
      },
      {
        q: '¿Hace falta visado para Sri Lanka desde España?',
        a: 'Necesitas un ETA de eta.gov.lk antes de volar. Desde el 25 de mayo de 2026 el ETA turístico es gratuito para los pasaportes españoles durante 30 días con doble entrada, pero la solicitud se hace igualmente con antelación en el sitio oficial.',
      },
      {
        q: '¿Cuál es la moneda y el cambio desde el euro?',
        a: 'La moneda es la rupia de Sri Lanka (LKR). Los cambios varían cada día: consulta un cambio del euro en tiempo real antes de viajar. Presupuestamos el tour terrestre con claridad y por adelantado, no un tipo de cambio en vivo.',
      },
      {
        q: '¿Cómo reservo directamente un tour privado por Sri Lanka desde España?',
        a: 'Envía las fechas de tu vuelo desde Madrid o Barcelona, el tamaño del grupo y lo que quieres ver por WhatsApp o con el formulario de la web. Nuestro equipo local responde con un itinerario privado con conductor y un presupuesto gratuito, y la planificación está disponible en español. Reservas directamente con nosotros, sin intermediarios.',
      },
    ],
    ctaTitle: 'Planifica un viaje privado a Sri Lanka desde España',
    ctaBody: 'Envíanos las fechas de tu vuelo desde Madrid o Barcelona y lo que quieres ver. Respondemos con un itinerario a medida con conductor y un precio claro. Reserva directamente con nuestro equipo local: presupuesto gratuito, conductor guía que habla inglés, sin intermediarios.',
    ctaLabel: 'Solicita un presupuesto gratuito',
    relatedTours: [
      { pageId: 'tour7', label: 'Tour de 7 días por Sri Lanka' },
      { pageId: 'tour10', label: 'Tour de 10 días por Sri Lanka' },
      { pageId: 'tour8', label: 'Tour privado de 8 días por Sri Lanka' },
      { pageId: 'tours', label: 'Todos los tours privados por Sri Lanka' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: 'Sigiriya, la Roca del León' },
      { pageId: 'destDambulla', label: 'Dambulla' },
      { pageId: 'destKandy', label: 'Kandy' },
      { pageId: 'destElla', label: 'Ella' },
      { pageId: 'destYala', label: 'Parque nacional de Yala' },
      { pageId: 'destMirissa', label: 'Mirissa' },
      { pageId: 'destWeligama', label: 'Weligama' },
      { pageId: 'destGalle', label: 'Galle' },
      { pageId: 'destNegombo', label: 'Negombo' },
      { pageId: 'destColombo', label: 'Colombo' },
      { pageId: 'destTrincomalee', label: 'Trincomalee' },
    ],
    relatedGuides: [
      { pageId: 'guideVisa', label: 'Visado y ETA para Sri Lanka' },
      { pageId: 'guideBestTime', label: 'Cuándo viajar a Sri Lanka' },
      { pageId: 'guideSafari', label: 'Guía de safari en Sri Lanka' },
      { pageId: 'guideTrainJourneys', label: 'Viajes en tren por Sri Lanka' },
      { pageId: 'guideBeaches', label: 'Playas de Sri Lanka por temporada' },
      { pageId: 'guideAirportTransfers', label: 'Traslado al aeropuerto de Colombo CMB' },
      { pageId: 'guideSafety', label: 'Seguridad en Sri Lanka' },
      { pageId: 'guidePrivateDriver', label: 'Conductor privado en Sri Lanka' },
      { pageId: 'guideBudget', label: 'Presupuesto para viajar a Sri Lanka' },
    ],
  },
  "de": {
    "h1": "Sri Lanka Reise aus Spanien: beste Reisezeit, Flüge ab Madrid und private Rundreise",
    "lead": "Wer von Spanien aus eine Reise nach Sri Lanka plant, möchte meist wissen, wann man am besten fährt, wie lange der Flug ab Madrid oder Barcelona dauert, was man sehen sollte und wie eine private Rundreise funktioniert, statt sich einem starren Busprogramm anzuschließen. Diese Seite behandelt den Flughafen CMB, die ETA, das Wetter nach Küste, den Löwenfelsen, Safari, die Zugfahrt von Kandy nach Ella und Routen mit Fahrer nach der Landung.",
    "heroAlt": "Private Rundreise durch Sri Lanka mit Fahrer und Guide für Reisende aus Spanien",
    "sections": [
      {
        "title": "Eine Sri Lanka Reise aus Spanien: private Rundreise statt Katalogpaket",
        "body": "Sundown Tours ist ein registrierter lokaler Veranstalter mit Sitz in Sri Lanka. Wir verkaufen keine Flüge und sind kein spanischer Großhändler. Wir holen Sie am Flughafen Colombo (CMB) mit einem erfahrenen Fahrer und Guide ab und organisieren eine maßgeschneiderte Route durch das Kulturdreieck, Kandy, Ella, Safari und Strand.\n\nWenn Sie nach „Reise nach Sri Lanka“, „Sri Lanka Urlaub“, „Sri Lanka Sehenswürdigkeiten“ oder „was kann man in Sri Lanka machen“ suchen, plant genau das unser Team. Wenn Sie nur Flugplätze vergleichen, buchen Sie diese bei Ihrer Airline und schicken uns danach Ihre Reisedaten."
      },
      {
        "title": "Wo liegt Sri Lanka und wie heißt die Hauptstadt?",
        "body": "Sri Lanka ist eine Insel im Indischen Ozean, direkt südlich von Indien, und ein unabhängiger Staat. Ein Abstecher auf die Malediven ist ein eigener Flug ab CMB und kein Fahrtag auf der Straße. Die Verwaltungshauptstadt ist Sri Jayawardenepura Kotte, während Colombo das wirtschaftliche Tor ist, an dem fast alle Flüge landen."
      },
      {
        "title": "Flüge von Madrid und Barcelona nach Sri Lanka",
        "body": "Von Madrid oder Barcelona gibt es in der Regel keinen brauchbaren Direktflug. Die übliche Flugzeit beträgt etwa 11 bis 14 Stunden plus Umstieg am Golf oder in Istanbul, wobei Doha, Abu Dhabi und Dubai die üblichen Umsteigeorte sind. Wir verkaufen keine Flugtickets und nennen keine Flugpreise.\n\nSobald Ihre Reisedaten feststehen, kalkulieren wir die Rundreise am Boden und legen die erste Hotelnacht um Ihre tatsächliche Landezeit in CMB, auch bei Ankünften in der Nacht."
      },
      {
        "title": "Flughafen Colombo (CMB) und die erste Nacht",
        "body": "Der Bandaranaike International Airport liegt in Katunayake und nicht im Stadtzentrum. Negombo ist 20 bis 40 Minuten vom Terminal entfernt und passt zu späten Ankünften aus Spanien. In die Innenstadt von Colombo brauchen Sie meist 45 bis 90 Minuten.\n\nFahren Sie nach einem langen Flug nicht in derselben Nacht nach Sigiriya, außer Sie möchten es wirklich."
      },
      {
        "title": "Visum und ETA mit spanischem Reisepass",
        "body": "Spanische Staatsangehörige brauchen vor dem Boarding eine Electronic Travel Authorisation (ETA). Seit dem 25. Mai 2026 ist die touristische ETA für die 40 aufgeführten Länder, darunter Spanien, kostenlos, gültig für 30 Tage mit doppelter Einreise. Den Antrag stellen Sie trotzdem vorab auf eta.gov.lk.\n\nDer Reisepass sollte noch etwa sechs Monate gültig sein. Beantragen Sie die ETA nur auf der offiziellen Seite. Reisende aus Lateinamerika prüfen die offizielle Liste für ihren eigenen Reisepass."
      },
      {
        "title": "Beste Reisezeit, Wetter und Zeitunterschied",
        "body": "Dezember bis März ist Hochsaison für die Strände an West und Südküste (Negombo, Mirissa, Weligama, Galle). Von Mai bis September ist oft die Ostküste (Trincomalee, Pigeon Island) im Vorteil, dazu das Kulturdreieck und Safaris in der Trockenzeit in Yala, Wilpattu, Minneriya und Udawalawe. Die beiden Monsune sind der Grund, warum sich die beste Küste mit dem Monat ändert.\n\nSri Lanka liegt in der Zeitzone UTC+5:30, also 4,5 Stunden vor Spanien im Winter und 3,5 Stunden vor Spanien in der Sommerzeit. Die Währung ist die Sri Lanka Rupie (LKR). Die Kurse ändern sich täglich, prüfen Sie vor der Reise den aktuellen Eurokurs."
      },
      {
        "title": "Was sehen: Löwenfelsen, Kandy, Zug nach Ella, Safari und Strände",
        "body": "Eine erste Reise umfasst meist den Löwenfelsen von Sigiriya, Dambulla, den Zahntempel in Kandy, die Zugfahrt durch das Teeland von Kandy nach Ella, eine Jeep Safari in Yala (oder Wilpattu oder Minneriya je nach Reisedaten) und ein Strandfinale in Mirissa, Weligama oder Galle. Der Buddhismus ist die Mehrheitsreligion, kleiden Sie sich in Tempeln deshalb angemessen. Singhalesisch und Tamilisch sind Amtssprachen, und Englisch wird im Tourismus weit genutzt.\n\nPrüfen Sie vor der Abreise die Reisehinweise des spanischen Außenministeriums und unseren Sicherheitsratgeber. Sieben Tage decken das Wichtigste ab, zehn Tage sind entspannter."
      }
    ],
    "faq": [
      {
        "q": "Wie lange dauert der Flug von Spanien nach Sri Lanka?",
        "a": "Meist etwa 11 bis 14 Stunden in der Luft plus Umstieg. Wir verkaufen keine Tickets, legen aber die erste Nacht um Ihre tatsächliche Ankunft in CMB."
      },
      {
        "q": "Wie spät ist es in Sri Lanka im Vergleich zu Spanien?",
        "a": "Sri Lanka liegt in der Zeitzone UTC+5:30: 4 Stunden 30 Minuten vor Spanien im Winter und 3 Stunden 30 Minuten während der spanischen Sommerzeit."
      },
      {
        "q": "Wann ist die beste Reisezeit für Sri Lanka ab Spanien?",
        "a": "Das hängt von der Küste ab. Dezember bis März passt für Süden und Westen, von Mai bis September ist es oft besser für den Osten, das Kulturdreieck und Safaris in der Trockenzeit."
      },
      {
        "q": "Wo liegt Sri Lanka und wie heißt die Hauptstadt?",
        "a": "Sri Lanka ist eine Insel südlich von Indien und gehört nicht zu Indien. Die Verwaltungshauptstadt ist Kotte, während die meisten Reisenden in Colombo landen."
      },
      {
        "q": "Brauche ich ein Visum für Sri Lanka mit spanischem Reisepass?",
        "a": "Sie brauchen vor dem Flug eine ETA von eta.gov.lk. Seit dem 25. Mai 2026 ist die touristische ETA für spanische Reisepässe 30 Tage mit doppelter Einreise kostenlos, der Antrag wird aber trotzdem vorab auf der offiziellen Seite gestellt."
      },
      {
        "q": "Welche Währung gilt in Sri Lanka und wie ist der Kurs zum Euro?",
        "a": "Die Währung ist die Sri Lanka Rupie (LKR). Die Kurse ändern sich täglich, prüfen Sie vor der Reise den aktuellen Eurokurs. Wir nennen den Preis der Rundreise klar und im Voraus, keinen Live Wechselkurs."
      },
      {
        "q": "Wie buche ich eine private Sri Lanka Rundreise aus Spanien direkt?",
        "a": "Schicken Sie Ihre Flugdaten ab Madrid oder Barcelona, die Gruppengröße und Ihre Wünsche per WhatsApp oder über das Formular auf der Website. Unser lokales Team antwortet mit einer privaten Route mit Fahrer und einem kostenlosen Angebot, die Planung ist auf Spanisch möglich. Sie buchen direkt bei uns, ohne Zwischenhändler."
      }
    ],
    "ctaTitle": "Eine private Sri Lanka Reise aus Spanien planen",
    "ctaBody": "Schicken Sie uns Ihre Flugdaten ab Madrid oder Barcelona und was Sie sehen möchten. Wir antworten mit einer maßgeschneiderten Route mit Fahrer und einem klaren Preis. Buchen Sie direkt bei unserem lokalen Team: kostenloses Angebot, Fahrer und Guide in einem, keine Zwischenhändler.",
    "ctaLabel": "Kostenloses Angebot anfordern",
    "relatedTours": [
      {
        "pageId": "tour7",
        "label": "7 Tage Sri Lanka Rundreise"
      },
      {
        "pageId": "tour10",
        "label": "10 Tage Sri Lanka Rundreise"
      },
      {
        "pageId": "tour8",
        "label": "8 Tage Sri Lanka Privatreise"
      },
      {
        "pageId": "tours",
        "label": "Alle privaten Sri Lanka Rundreisen"
      }
    ],
    "relatedDestinations": [
      {
        "pageId": "destSigiriya",
        "label": "Sigiriya"
      },
      {
        "pageId": "destDambulla",
        "label": "Dambulla"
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
        "pageId": "destYala",
        "label": "Yala Nationalpark"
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
        "pageId": "destGalle",
        "label": "Galle"
      },
      {
        "pageId": "destNegombo",
        "label": "Negombo"
      },
      {
        "pageId": "destColombo",
        "label": "Colombo"
      },
      {
        "pageId": "destTrincomalee",
        "label": "Trincomalee"
      }
    ],
    "relatedGuides": [
      {
        "pageId": "guideVisa",
        "label": "Visum und Einreise"
      },
      {
        "pageId": "guideBestTime",
        "label": "Beste Reisezeit für Sri Lanka"
      },
      {
        "pageId": "guideSafari",
        "label": "Safari Ratgeber für Sri Lanka"
      },
      {
        "pageId": "guideTrainJourneys",
        "label": "Zugfahrten in Sri Lanka"
      },
      {
        "pageId": "guideBeaches",
        "label": "Strände nach Jahreszeit"
      },
      {
        "pageId": "guideAirportTransfers",
        "label": "Flughafentransfer"
      },
      {
        "pageId": "guideSafety",
        "label": "Ist Sri Lanka sicher?"
      },
      {
        "pageId": "guidePrivateDriver",
        "label": "Ratgeber Privatfahrer"
      },
      {
        "pageId": "guideBudget",
        "label": "Sri Lanka Reisekosten und Budget"
      }
    ]
  },
  "fr": {
    "h1": "Voyage au Sri Lanka depuis l’Espagne : quand partir, vols depuis Madrid et circuit privé",
    "lead": "Les voyageurs qui préparent un voyage au Sri Lanka depuis l’Espagne veulent en général savoir quand partir, combien de temps dure le vol depuis Madrid ou Barcelone, ce qu’il faut voir et comment fonctionne un circuit privé, plutôt que de rejoindre un forfait rigide en autocar. Cette page couvre l’aéroport CMB, l’ETA, la météo selon la côte, le rocher du Lion, le safari, le train de Kandy à Ella et les itinéraires avec chauffeur une fois que vous avez atterri.",
    "heroAlt": "Circuit privé au Sri Lanka avec chauffeur guide pour les voyageurs venant d’Espagne",
    "sections": [
      {
        "title": "Un voyage au Sri Lanka depuis l’Espagne : un circuit privé, pas un forfait de brochure",
        "body": "Sundown Tours est un opérateur local enregistré, basé au Sri Lanka. Nous ne vendons pas de vols et nous ne sommes pas un grossiste espagnol. Nous vous accueillons à l’aéroport de Colombo (CMB) avec un chauffeur guide expérimenté et nous organisons un itinéraire sur mesure à travers le Triangle culturel, Kandy, Ella, le safari et la plage.\n\nSi vous cherchez « voyage au Sri Lanka », « partir au Sri Lanka », « que voir au Sri Lanka » ou « que faire au Sri Lanka », c’est exactement ce que nous planifions. Si vous comparez seulement des places d’avion, réservez les avec votre compagnie aérienne, puis envoyez nous vos dates."
      },
      {
        "title": "Où se trouve le Sri Lanka et quelle est sa capitale ?",
        "body": "Le Sri Lanka est une île de l’océan Indien, juste au sud de l’Inde, et un pays indépendant. Une extension aux Maldives est un vol séparé depuis CMB, pas une journée de route. La capitale administrative est Sri Jayawardenepura Kotte, tandis que Colombo est la porte commerciale où atterrissent presque tous les vols."
      },
      {
        "title": "Vols de Madrid et de Barcelone vers le Sri Lanka",
        "body": "Il n’existe en général pas de vol direct utile depuis Madrid ou Barcelone. Le temps de vol habituel est d’environ 11 à 14 heures plus une correspondance dans le Golfe ou à Istanbul, avec Doha, Abou Dabi et Dubaï comme escales habituelles. Nous ne vendons pas de billets d’avion et nous n’indiquons pas de tarifs.\n\nDès que vous avez vos dates, nous chiffrons le circuit sur place et nous planifions la première nuit d’hôtel selon votre heure réelle d’atterrissage à CMB, y compris pour les arrivées de nuit."
      },
      {
        "title": "L’aéroport de Colombo (CMB) et la première nuit",
        "body": "L’aéroport international Bandaranaike se trouve à Katunayake, pas dans le centre. Negombo est à 20 à 40 minutes du terminal et convient aux arrivées tardives depuis l’Espagne. Le centre de Colombo est en général à 45 à 90 minutes.\n\nÉvitez de partir pour Sigiriya la nuit même après un long vol, sauf si vous y tenez vraiment."
      },
      {
        "title": "Visa et ETA pour un passeport espagnol",
        "body": "Les ressortissants espagnols doivent obtenir une autorisation de voyage électronique (ETA) avant l’embarquement. Depuis le 25 mai 2026, l’ETA touristique est gratuite pour les 40 pays de la liste, dont l’Espagne, avec une validité de 30 jours et une double entrée, mais la demande se fait tout de même à l’avance sur eta.gov.lk.\n\nGardez un passeport valable environ six mois et faites la demande uniquement sur le site officiel. Les voyageurs d’Amérique latine doivent vérifier la liste officielle pour leur propre passeport."
      },
      {
        "title": "Meilleure période, météo et décalage horaire",
        "body": "De décembre à mars, c’est la haute saison pour les plages de l’ouest et du sud (Negombo, Mirissa, Weligama, Galle). De mai à septembre, la côte est (Trincomalee, Pigeon Island) est souvent favorisée, avec le Triangle culturel et le safari de saison sèche à Yala, Wilpattu, Minneriya et Udawalawe. Les deux moussons expliquent pourquoi la meilleure côte change selon le mois.\n\nLe Sri Lanka est à UTC+5:30, soit 4 h 30 d’avance sur l’Espagne en hiver et 3 h 30 pendant l’heure d’été espagnole. La monnaie est la roupie srilankaise (LKR). Les cours changent chaque jour : consultez le cours de l’euro en temps réel avant de partir."
      },
      {
        "title": "Que voir : rocher du Lion, Kandy, train pour Ella, safari et plages",
        "body": "Une première visite comprend en général le rocher du Lion de Sigiriya, Dambulla, le temple de la Dent à Kandy, le train du pays du thé de Kandy à Ella, un safari en jeep à Yala (ou à Wilpattu ou Minneriya selon les dates) et une fin de séjour à la plage à Mirissa, Weligama ou Galle. Le bouddhisme est la religion majoritaire, alors habillez vous avec modestie dans les temples. Le cingalais et le tamoul sont les langues officielles et l’anglais est très utilisé dans le tourisme.\n\nConsultez les conseils aux voyageurs du ministère espagnol des Affaires étrangères et notre guide de sécurité avant de partir. Sept jours couvrent l’essentiel et dix jours sont plus tranquilles."
      }
    ],
    "faq": [
      {
        "q": "Combien de temps dure le vol de l’Espagne au Sri Lanka ?",
        "a": "En général de 11 à 14 heures de vol plus une correspondance. Nous ne vendons pas de billets, mais nous planifions la première nuit selon votre heure réelle d’arrivée à CMB."
      },
      {
        "q": "Il est quelle heure au Sri Lanka par rapport à l’Espagne ?",
        "a": "Le Sri Lanka est à UTC+5:30 : 4 heures 30 d’avance sur l’Espagne en hiver et 3 heures 30 pendant l’heure d’été espagnole."
      },
      {
        "q": "Quelle est la meilleure période pour voyager au Sri Lanka depuis l’Espagne ?",
        "a": "Cela dépend de la côte. De décembre à mars convient au sud et à l’ouest, tandis que de mai à septembre est souvent meilleur pour l’est, le Triangle culturel et le safari de saison sèche."
      },
      {
        "q": "Où se trouve le Sri Lanka et quelle est sa capitale ?",
        "a": "Le Sri Lanka est une île au sud de l’Inde et ne fait pas partie de l’Inde. La capitale administrative est Kotte, alors que la plupart des voyageurs atterrissent à Colombo."
      },
      {
        "q": "Un visa est nécessaire pour le Sri Lanka depuis l’Espagne ?",
        "a": "Vous avez besoin d’une ETA obtenue sur eta.gov.lk avant de voler. Depuis le 25 mai 2026, l’ETA touristique est gratuite pour les passeports espagnols pour 30 jours avec double entrée, mais la demande se fait tout de même à l’avance sur le site officiel."
      },
      {
        "q": "Quelle est la monnaie et quel est le taux de change depuis l’euro ?",
        "a": "La monnaie est la roupie srilankaise (LKR). Les cours changent chaque jour : consultez le cours de l’euro en temps réel avant de partir. Nous chiffrons le circuit clairement et à l’avance, sans taux de change en direct."
      },
      {
        "q": "Comment réserver directement un circuit privé au Sri Lanka depuis l’Espagne ?",
        "a": "Envoyez vos dates de vol depuis Madrid ou Barcelone, la taille du groupe et ce que vous voulez voir par WhatsApp ou par le formulaire du site. Notre équipe locale répond avec un itinéraire privé avec chauffeur et un devis gratuit, et la préparation est possible en espagnol. Vous réservez directement chez nous, sans intermédiaire."
      }
    ],
    "ctaTitle": "Préparer un voyage privé au Sri Lanka depuis l’Espagne",
    "ctaBody": "Envoyez nous vos dates de vol depuis Madrid ou Barcelone et ce que vous voulez voir. Nous répondons avec un itinéraire sur mesure avec chauffeur et un prix clair. Réservez directement auprès de notre équipe locale : devis gratuit, chauffeur et guide en une seule personne, sans intermédiaire.",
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
        "pageId": "destDambulla",
        "label": "Dambulla"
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
        "pageId": "destYala",
        "label": "Parc national de Yala"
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
        "pageId": "destGalle",
        "label": "Galle"
      },
      {
        "pageId": "destNegombo",
        "label": "Negombo"
      },
      {
        "pageId": "destColombo",
        "label": "Colombo"
      },
      {
        "pageId": "destTrincomalee",
        "label": "Trincomalee"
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
        "pageId": "guideSafari",
        "label": "Guide du safari au Sri Lanka"
      },
      {
        "pageId": "guideTrainJourneys",
        "label": "Voyages en train au Sri Lanka"
      },
      {
        "pageId": "guideBeaches",
        "label": "Plages du Sri Lanka selon la saison"
      },
      {
        "pageId": "guideAirportTransfers",
        "label": "Transfert aéroport Colombo CMB"
      },
      {
        "pageId": "guideSafety",
        "label": "Sécurité au Sri Lanka"
      },
      {
        "pageId": "guidePrivateDriver",
        "label": "Guide du chauffeur privé"
      },
      {
        "pageId": "guideBudget",
        "label": "Budget pour voyager au Sri Lanka"
      }
    ]
  },
  "it": {
    "h1": "Viaggio in Sri Lanka dalla Spagna: quando andare, voli da Madrid e tour privato",
    "lead": "Chi pianifica un viaggio in Sri Lanka dalla Spagna di solito vuole sapere quando andare, quanto dura il volo da Madrid o Barcellona, cosa vedere e come funziona un tour privato, invece di unirsi a un pacchetto rigido in pullman. Questa pagina copre l’aeroporto CMB, l’ETA, il meteo per costa, la Rocca del Leone, il safari, il treno da Kandy a Ella e gli itinerari con autista una volta atterrati.",
    "heroAlt": "Tour privato in Sri Lanka con autista guida per viaggiatori provenienti dalla Spagna",
    "sections": [
      {
        "title": "Un viaggio in Sri Lanka dalla Spagna: un tour privato, non un pacchetto da catalogo",
        "body": "Sundown Tours è un operatore locale registrato con sede in Sri Lanka. Non vendiamo voli e non siamo un grossista spagnolo. Vi accogliamo all’aeroporto di Colombo (CMB) con un autista guida esperto e organizziamo un itinerario su misura tra Triangolo culturale, Kandy, Ella, safari e spiaggia.\n\nSe cercate «viaggio in Sri Lanka», «viaggiare in Sri Lanka», «cosa vedere in Sri Lanka» o «cosa fare in Sri Lanka», è esattamente ciò che pianifichiamo. Se state solo confrontando i posti in aereo, prenotateli con la vostra compagnia aerea e poi inviateci le date."
      },
      {
        "title": "Dov’è lo Sri Lanka e qual è la capitale?",
        "body": "Lo Sri Lanka è un’isola dell’oceano Indiano, appena a sud dell’India, ed è un paese indipendente. Un’estensione alle Maldive è un volo separato da CMB, non una giornata di strada. La capitale amministrativa è Sri Jayawardenepura Kotte, mentre Colombo è la porta commerciale dove atterrano quasi tutti i voli."
      },
      {
        "title": "Voli da Madrid e Barcellona per lo Sri Lanka",
        "body": "Di solito non c’è un volo diretto utile da Madrid o Barcellona. Il tempo di volo tipico è di circa 11 a 14 ore più una coincidenza nel Golfo o a Istanbul, con Doha, Abu Dhabi e Dubai come scali abituali. Non vendiamo biglietti aerei e non indichiamo tariffe.\n\nAppena avete le date, calcoliamo il tour a terra e pianifichiamo la prima notte in hotel in base all’orario reale di atterraggio a CMB, anche per gli arrivi notturni."
      },
      {
        "title": "L’aeroporto di Colombo (CMB) e la prima notte",
        "body": "L’aeroporto internazionale Bandaranaike si trova a Katunayake, non in centro. Negombo dista da 20 a 40 minuti dal terminal e va bene per gli arrivi tardivi dalla Spagna. Il centro di Colombo è di solito a 45 o 90 minuti.\n\nEvitate di andare a Sigiriya la stessa notte dopo un lungo volo, a meno che non lo vogliate davvero."
      },
      {
        "title": "Visto ed ETA per il passaporto spagnolo",
        "body": "I cittadini spagnoli hanno bisogno di un’autorizzazione di viaggio elettronica (ETA) prima dell’imbarco. Dal 25 maggio 2026 l’ETA turistica è gratuita per i 40 paesi dell’elenco, tra cui la Spagna, con validità di 30 giorni e doppio ingresso, ma la richiesta va comunque fatta in anticipo su eta.gov.lk.\n\nTenete un passaporto con circa sei mesi di validità e fate la richiesta solo sul sito ufficiale. I viaggiatori dall’America Latina devono controllare l’elenco ufficiale per il proprio passaporto."
      },
      {
        "title": "Periodo migliore, meteo e fuso orario",
        "body": "Da dicembre a marzo è l’alta stagione per le spiagge dell’ovest e del sud (Negombo, Mirissa, Weligama, Galle). Da maggio a settembre spesso è favorita la costa est (Trincomalee, Pigeon Island), insieme al Triangolo culturale e al safari della stagione secca a Yala, Wilpattu, Minneriya e Udawalawe. I due monsoni sono il motivo per cui la costa migliore cambia con il mese.\n\nLo Sri Lanka è a UTC+5:30, cioè 4 ore e mezza avanti rispetto alla Spagna in inverno e 3 ore e mezza durante l’ora legale spagnola. La valuta è la rupia dello Sri Lanka (LKR). I cambi variano ogni giorno: controllate il cambio dell’euro in tempo reale prima di partire."
      },
      {
        "title": "Cosa vedere: Rocca del Leone, Kandy, treno per Ella, safari e spiagge",
        "body": "Una prima visita comprende di solito la Rocca del Leone di Sigiriya, Dambulla, il Tempio del Dente a Kandy, il treno della zona del tè da Kandy a Ella, un safari in jeep a Yala (o a Wilpattu o Minneriya secondo le date) e un finale in spiaggia a Mirissa, Weligama o Galle. Il buddismo è la religione maggioritaria, quindi vestitevi in modo adeguato nei templi. Il singalese e il tamil sono lingue ufficiali e l’inglese è molto usato nel turismo.\n\nConsultate le indicazioni di viaggio del ministero degli Esteri spagnolo e la nostra guida alla sicurezza prima di partire. Sette giorni coprono l’essenziale e dieci giorni sono più rilassati."
      }
    ],
    "faq": [
      {
        "q": "Quanto dura il volo dalla Spagna allo Sri Lanka?",
        "a": "Di solito da 11 a 14 ore di volo più una coincidenza. Non vendiamo biglietti, ma pianifichiamo la prima notte in base al vostro orario reale di arrivo a CMB."
      },
      {
        "q": "Che ora è in Sri Lanka rispetto alla Spagna?",
        "a": "Lo Sri Lanka è a UTC+5:30: 4 ore e 30 minuti avanti rispetto alla Spagna in inverno e 3 ore e 30 minuti durante l’ora legale spagnola."
      },
      {
        "q": "Qual è il periodo migliore per viaggiare in Sri Lanka dalla Spagna?",
        "a": "Dipende dalla costa. Da dicembre a marzo va bene per il sud e l’ovest, mentre da maggio a settembre spesso è meglio per l’est, il Triangolo culturale e il safari della stagione secca."
      },
      {
        "q": "Dov’è lo Sri Lanka e qual è la capitale?",
        "a": "Lo Sri Lanka è un’isola a sud dell’India e non fa parte dell’India. La capitale amministrativa è Kotte, mentre Colombo è dove atterra la maggior parte dei viaggiatori."
      },
      {
        "q": "Serve il visto per lo Sri Lanka dalla Spagna?",
        "a": "Serve un’ETA ottenuta su eta.gov.lk prima di volare. Dal 25 maggio 2026 l’ETA turistica è gratuita per i passaporti spagnoli per 30 giorni con doppio ingresso, ma la richiesta va comunque fatta in anticipo sul sito ufficiale."
      },
      {
        "q": "Qual è la valuta e il cambio rispetto all’euro?",
        "a": "La valuta è la rupia dello Sri Lanka (LKR). I cambi variano ogni giorno: controllate il cambio dell’euro in tempo reale prima di partire. Indichiamo il prezzo del tour a terra con chiarezza e in anticipo, non un cambio in tempo reale."
      },
      {
        "q": "Come prenoto direttamente un tour privato in Sri Lanka dalla Spagna?",
        "a": "Inviate le date del volo da Madrid o Barcellona, la dimensione del gruppo e ciò che volete vedere via WhatsApp o con il modulo del sito. Il nostro team locale risponde con un itinerario privato con autista e un preventivo gratuito, e la pianificazione è possibile in spagnolo. Prenotate direttamente con noi, senza intermediari."
      }
    ],
    "ctaTitle": "Pianificare un viaggio privato in Sri Lanka dalla Spagna",
    "ctaBody": "Inviateci le date del volo da Madrid o Barcellona e ciò che volete vedere. Rispondiamo con un itinerario su misura con autista e un prezzo chiaro. Prenotate direttamente con il nostro team locale: preventivo gratuito, autista e guida in una sola persona, senza intermediari.",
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
        "pageId": "destDambulla",
        "label": "Dambulla"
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
        "pageId": "destYala",
        "label": "Parco nazionale di Yala"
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
        "pageId": "destGalle",
        "label": "Galle"
      },
      {
        "pageId": "destNegombo",
        "label": "Negombo"
      },
      {
        "pageId": "destColombo",
        "label": "Colombo"
      },
      {
        "pageId": "destTrincomalee",
        "label": "Trincomalee"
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
        "pageId": "guideSafari",
        "label": "Guida al safari in Sri Lanka"
      },
      {
        "pageId": "guideTrainJourneys",
        "label": "Viaggi in treno in Sri Lanka"
      },
      {
        "pageId": "guideBeaches",
        "label": "Spiagge dello Sri Lanka per stagione"
      },
      {
        "pageId": "guideAirportTransfers",
        "label": "Transfer aeroportuali"
      },
      {
        "pageId": "guideSafety",
        "label": "Sicurezza in Sri Lanka"
      },
      {
        "pageId": "guidePrivateDriver",
        "label": "Guida all’autista privato"
      },
      {
        "pageId": "guideBudget",
        "label": "Budget per viaggiare in Sri Lanka"
      }
    ]
  },
  "pl": {
    "h1": "Podróż na Sri Lankę z Hiszpanii: kiedy jechać, loty z Madrytu i prywatna wycieczka",
    "lead": "Osoby planujące podróż na Sri Lankę z Hiszpanii zwykle chcą wiedzieć, kiedy jechać, ile trwa lot z Madrytu lub Barcelony, co zobaczyć i jak działa prywatna wycieczka, zamiast dołączać do sztywnego pakietu autokarowego. Ta strona omawia lotnisko CMB, ETA, pogodę według wybrzeża, Lwią Skałę, safari, pociąg z Kandy do Elli i trasy z kierowcą po wylądowaniu.",
    "heroAlt": "Prywatna wycieczka po Sri Lance z kierowcą przewodnikiem dla podróżnych z Hiszpanii",
    "sections": [
      {
        "title": "Podróż na Sri Lankę z Hiszpanii: prywatna wycieczka, a nie pakiet z katalogu",
        "body": "Sundown Tours to zarejestrowany lokalny organizator z siedzibą na Sri Lance. Nie sprzedajemy lotów i nie jesteśmy hiszpańskim hurtownikiem. Odbieramy Cię na lotnisku w Kolombo (CMB) z doświadczonym kierowcą przewodnikiem i organizujemy trasę szytą na miarę przez Trójkąt Kulturowy, Kandy, Ellę, safari i plażę.\n\nJeśli szukasz „podróż na Sri Lankę”, „co zobaczyć na Sri Lance” lub „co robić na Sri Lance”, dokładnie to planujemy. Jeśli tylko porównujesz miejsca w samolocie, zarezerwuj je u linii lotniczej, a potem wyślij nam swoje daty."
      },
      {
        "title": "Gdzie leży Sri Lanka i jaka jest stolica?",
        "body": "Sri Lanka to wyspa na Oceanie Indyjskim, tuż na południe od Indii, i niepodległe państwo. Przedłużenie na Malediwy to osobny lot z CMB, a nie dzień jazdy. Stolicą administracyjną jest Sri Jayawardenepura Kotte, a Kolombo to handlowa brama, w której lądują prawie wszystkie loty."
      },
      {
        "title": "Loty z Madrytu i Barcelony na Sri Lankę",
        "body": "Z Madrytu lub Barcelony zwykle nie ma przydatnego lotu bezpośredniego. Typowy czas w powietrzu to około 11 do 14 godzin plus przesiadka w rejonie Zatoki lub w Stambule, a zwykłe miejsca przesiadki to Doha, Abu Zabi i Dubaj. Nie sprzedajemy biletów lotniczych i nie podajemy cen.\n\nGdy znasz już daty, wyceniamy trasę na miejscu i planujemy pierwszą noc w hotelu według faktycznej godziny lądowania w CMB, także przy przylocie w nocy."
      },
      {
        "title": "Lotnisko w Kolombo (CMB) i pierwsza noc",
        "body": "Międzynarodowy port lotniczy Bandaranaike leży w Katunayake, a nie w centrum. Negombo jest oddalone o 20 do 40 minut od terminala i pasuje do późnych przylotów z Hiszpanii. Do centrum Kolombo jedzie się zwykle 45 do 90 minut.\n\nNie jedź do Sigiriyi w tę samą noc po długim locie, chyba że naprawdę tego chcesz."
      },
      {
        "title": "Wiza i ETA dla hiszpańskiego paszportu",
        "body": "Obywatele Hiszpanii potrzebują przed wejściem na pokład elektronicznego zezwolenia na podróż (ETA). Od 25 maja 2026 turystyczna ETA jest bezpłatna dla 40 krajów z listy, w tym Hiszpanii, ważna 30 dni z podwójnym wjazdem, ale wniosek i tak składasz z wyprzedzeniem na eta.gov.lk.\n\nPaszport powinien być ważny jeszcze około sześciu miesięcy, a wniosek składaj tylko na oficjalnej stronie. Podróżni z Ameryki Łacińskiej powinni sprawdzić oficjalną listę dla własnego paszportu."
      },
      {
        "title": "Najlepszy czas, pogoda i różnica czasu",
        "body": "Od grudnia do marca to szczyt sezonu dla plaż na zachodzie i południu (Negombo, Mirissa, Weligama, Galle). Od maja do września często lepsze jest wschodnie wybrzeże (Trincomalee, Pigeon Island) oraz Trójkąt Kulturowy i safari w porze suchej w Yala, Wilpattu, Minneriya i Udawalawe. Dwa monsuny sprawiają, że najlepsze wybrzeże zmienia się z miesiąca na miesiąc.\n\nSri Lanka leży w strefie UTC+5:30, czyli 4,5 godziny przed Hiszpanią zimą i 3,5 godziny przed Hiszpanią w czasie letnim. Walutą jest rupia lankijska (LKR). Kursy zmieniają się codziennie, dlatego przed podróżą sprawdź aktualny kurs euro."
      },
      {
        "title": "Co zobaczyć: Lwia Skała, Kandy, pociąg do Elli, safari i plaże",
        "body": "Pierwsza wizyta obejmuje zwykle Lwią Skałę w Sigiriyi, Dambullę, Świątynię Zęba w Kandy, pociąg przez kraj herbaty z Kandy do Elli, safari jeepem w Yala (lub w Wilpattu albo Minneriya zależnie od terminu) i plażowy finał w Mirissie, Weligamie lub Galle. Buddyzm jest religią większości, więc w świątyniach ubieraj się skromnie. Syngaleski i tamilski to języki urzędowe, a angielski jest szeroko używany w turystyce.\n\nPrzed wyjazdem sprawdź zalecenia dla podróżnych hiszpańskiego ministerstwa spraw zagranicznych i nasz poradnik o bezpieczeństwie. Siedem dni obejmuje najważniejsze, a dziesięć dni jest spokojniejsze."
      }
    ],
    "faq": [
      {
        "q": "Ile trwa lot z Hiszpanii na Sri Lankę?",
        "a": "Zwykle od 11 do 14 godzin w powietrzu plus przesiadka. Nie sprzedajemy biletów, ale pierwszą noc planujemy według Twojej faktycznej godziny przylotu do CMB."
      },
      {
        "q": "Która godzina jest na Sri Lance w porównaniu z Hiszpanią?",
        "a": "Sri Lanka leży w strefie UTC+5:30: 4 godziny 30 minut przed Hiszpanią zimą i 3 godziny 30 minut w hiszpańskim czasie letnim."
      },
      {
        "q": "Kiedy jest najlepsza pora na podróż na Sri Lankę z Hiszpanii?",
        "a": "To zależy od wybrzeża. Od grudnia do marca nadaje się południe i zachód, a od maja do września często lepszy jest wschód, Trójkąt Kulturowy i safari w porze suchej."
      },
      {
        "q": "Gdzie leży Sri Lanka i jaka jest stolica?",
        "a": "Sri Lanka to wyspa na południe od Indii i nie jest częścią Indii. Stolicą administracyjną jest Kotte, a większość podróżnych ląduje w Kolombo."
      },
      {
        "q": "Czy potrzebna jest wiza na Sri Lankę z Hiszpanii?",
        "a": "Przed lotem potrzebujesz ETA ze strony eta.gov.lk. Od 25 maja 2026 turystyczna ETA jest bezpłatna dla hiszpańskich paszportów na 30 dni z podwójnym wjazdem, ale wniosek i tak składasz z wyprzedzeniem na oficjalnej stronie."
      },
      {
        "q": "Jaka jest waluta i kurs w stosunku do euro?",
        "a": "Walutą jest rupia lankijska (LKR). Kursy zmieniają się codziennie, dlatego przed podróżą sprawdź aktualny kurs euro. Cenę wycieczki na miejscu podajemy jasno i z góry, a nie kurs na żywo."
      },
      {
        "q": "Jak zarezerwować bezpośrednio prywatną wycieczkę po Sri Lance z Hiszpanii?",
        "a": "Wyślij daty lotu z Madrytu lub Barcelony, wielkość grupy i to, co chcesz zobaczyć, przez WhatsApp lub formularz na stronie. Nasz lokalny zespół odpowiada prywatną trasą z kierowcą i bezpłatną wyceną, a planowanie jest możliwe po hiszpańsku. Rezerwujesz bezpośrednio u nas, bez pośredników."
      }
    ],
    "ctaTitle": "Zaplanuj prywatną podróż na Sri Lankę z Hiszpanii",
    "ctaBody": "Wyślij nam daty lotu z Madrytu lub Barcelony i to, co chcesz zobaczyć. Odpowiadamy trasą szytą na miarę z kierowcą i jasną ceną. Rezerwuj bezpośrednio u naszego lokalnego zespołu: bezpłatna wycena, kierowca i przewodnik w jednej osobie, bez pośredników.",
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
        "pageId": "destDambulla",
        "label": "Dambulla"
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
        "pageId": "destYala",
        "label": "Park Narodowy Yala"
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
        "pageId": "destGalle",
        "label": "Galle"
      },
      {
        "pageId": "destNegombo",
        "label": "Negombo"
      },
      {
        "pageId": "destColombo",
        "label": "Kolombo"
      },
      {
        "pageId": "destTrincomalee",
        "label": "Trincomalee"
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
        "pageId": "guideSafari",
        "label": "Przewodnik po safari na Sri Lance"
      },
      {
        "pageId": "guideTrainJourneys",
        "label": "Podróże pociągiem po Sri Lance"
      },
      {
        "pageId": "guideBeaches",
        "label": "Plaże Sri Lanki według pory roku"
      },
      {
        "pageId": "guideAirportTransfers",
        "label": "Transfery z lotniska"
      },
      {
        "pageId": "guideSafety",
        "label": "Bezpieczeństwo na Sri Lance"
      },
      {
        "pageId": "guidePrivateDriver",
        "label": "Przewodnik o prywatnym kierowcy"
      },
      {
        "pageId": "guideBudget",
        "label": "Budżet na podróż na Sri Lankę"
      }
    ]
  },
  "ru": {
    "h1": "Поездка на Шри Ланку из Испании: когда ехать, рейсы из Мадрида и частный тур",
    "lead": "Тем, кто планирует поездку на Шри Ланку из Испании, обычно важно знать, когда ехать, сколько длится перелёт из Мадрида или Барселоны, что посмотреть и как работает частный тур вместо жёсткого автобусного пакета. Эта страница охватывает аэропорт CMB, ETA, погоду по побережьям, Львиную скалу, сафари, поезд из Канди в Эллу и маршруты с водителем после посадки.",
    "heroAlt": "Частный тур по Шри Ланке с водителем гидом для путешественников из Испании",
    "sections": [
      {
        "title": "Поездка на Шри Ланку из Испании: частный тур, а не пакет из буклета",
        "body": "Sundown Tours это зарегистрированный местный оператор, работающий на Шри Ланке. Мы не продаём авиабилеты и не являемся испанским оптовиком. Мы встречаем вас в аэропорту Коломбо (CMB) с опытным водителем гидом и проводим маршрут по вашему плану через Культурный треугольник, Канди, Эллу, сафари и пляж.\n\nЕсли вы ищете «поездка на Шри Ланку», «что посмотреть на Шри Ланке» или «чем заняться на Шри Ланке», мы планируем именно это. Если вы только сравниваете места в самолёте, забронируйте их у авиакомпании, а потом пришлите нам свои даты."
      },
      {
        "title": "Где находится Шри Ланка и какая у неё столица?",
        "body": "Шри Ланка это остров в Индийском океане, чуть южнее Индии, и независимое государство. Продолжение поездки на Мальдивах это отдельный перелёт из CMB, а не день в дороге. Административная столица это Шри Джаяварденепура Котте, а Коломбо это торговые ворота, где садятся почти все рейсы."
      },
      {
        "title": "Рейсы из Мадрида и Барселоны на Шри Ланку",
        "body": "Полезного прямого рейса из Мадрида или Барселоны обычно нет. Типичное время в воздухе составляет примерно от 11 до 14 часов плюс пересадка в странах Залива или в Стамбуле, обычные пункты пересадки это Доха, Абу Даби и Дубай. Мы не продаём авиабилеты и не называем тарифы.\n\nКак только у вас есть даты, мы рассчитываем наземную часть тура и планируем первую ночь в отеле по реальному времени вашей посадки в CMB, в том числе при ночном прилёте."
      },
      {
        "title": "Аэропорт Коломбо (CMB) и первая ночь",
        "body": "Международный аэропорт Бандаранаике находится в Катунаяке, а не в центре. Негомбо расположен в 20 или 40 минутах от терминала и подходит для поздних прилётов из Испании. До центра Коломбо обычно от 45 до 90 минут.\n\nНе ездите в Сигирию в ту же ночь после долгого перелёта, если только вы сами этого не хотите."
      },
      {
        "title": "Виза и ETA для испанского паспорта",
        "body": "Гражданам Испании перед посадкой нужно электронное разрешение на поездку (ETA). С 25 мая 2026 года туристическая ETA бесплатна для 40 стран из списка, включая Испанию, действует 30 дней с двукратным въездом, но заявку всё равно нужно подать заранее на eta.gov.lk.\n\nПаспорт должен действовать ещё около шести месяцев, а заявку подавайте только на официальном сайте. Путешественникам из Латинской Америки нужно проверить официальный список для своего паспорта."
      },
      {
        "title": "Лучшее время, погода и разница во времени",
        "body": "С декабря по март высокий сезон для пляжей запада и юга (Негомбо, Мирисса, Велигама, Галле). С мая по сентябрь часто выигрывает восточное побережье (Тринкомали, остров Пиджн), а также Культурный треугольник и сафари в сухой сезон в Яле, Вилпатту, Миннерие и Удавалаве. Два муссона это причина, по которой лучшее побережье меняется от месяца к месяцу.\n\nШри Ланка находится в часовом поясе UTC+5:30, то есть на 4,5 часа впереди Испании зимой и на 3,5 часа впереди в испанское летнее время. Валюта это шри ланкийская рупия (LKR). Курсы меняются каждый день, поэтому перед поездкой проверьте актуальный курс евро."
      },
      {
        "title": "Что посмотреть: Львиная скала, Канди, поезд в Эллу, сафари и пляжи",
        "body": "Первая поездка обычно включает Львиную скалу в Сигирии, Дамбуллу, Храм Зуба в Канди, поезд через чайный край из Канди в Эллу, джип сафари в Яле (или в Вилпатту либо Миннерие в зависимости от дат) и пляжный финал в Мириссе, Велигаме или Галле. Буддизм это религия большинства, поэтому в храмах одевайтесь скромно. Сингальский и тамильский государственные языки, а английский широко используется в туризме.\n\nПеред поездкой проверьте рекомендации для путешественников министерства иностранных дел Испании и наше руководство по безопасности. Семь дней охватывают главное, а десять дней дают более спокойный ритм."
      }
    ],
    "faq": [
      {
        "q": "Сколько длится перелёт из Испании на Шри Ланку?",
        "a": "Обычно от 11 до 14 часов в воздухе плюс пересадка. Мы не продаём билеты, но первую ночь планируем по вашему реальному времени прилёта в CMB."
      },
      {
        "q": "Какая разница во времени между Шри Ланкой и Испанией?",
        "a": "Шри Ланка находится в часовом поясе UTC+5:30: на 4 часа 30 минут впереди Испании зимой и на 3 часа 30 минут впереди в испанское летнее время."
      },
      {
        "q": "Когда лучшее время для поездки на Шри Ланку из Испании?",
        "a": "Это зависит от побережья. С декабря по март подходят юг и запад, а с мая по сентябрь часто лучше восток, Культурный треугольник и сафари в сухой сезон."
      },
      {
        "q": "Где находится Шри Ланка и какая у неё столица?",
        "a": "Шри Ланка это остров к югу от Индии, и она не входит в состав Индии. Административная столица Котте, а большинство путешественников прилетает в Коломбо."
      },
      {
        "q": "Нужна ли виза на Шри Ланку из Испании?",
        "a": "Перед вылетом нужна ETA с сайта eta.gov.lk. С 25 мая 2026 года туристическая ETA для испанских паспортов бесплатна на 30 дней с двукратным въездом, но заявку всё равно нужно подать заранее на официальном сайте."
      },
      {
        "q": "Какая валюта и какой курс к евро?",
        "a": "Валюта это шри ланкийская рупия (LKR). Курсы меняются каждый день, поэтому перед поездкой проверьте актуальный курс евро. Стоимость наземного тура мы называем ясно и заранее, а не по курсу в реальном времени."
      },
      {
        "q": "Как напрямую забронировать частный тур по Шри Ланке из Испании?",
        "a": "Пришлите даты вылета из Мадрида или Барселоны, размер группы и то, что вы хотите увидеть, через WhatsApp или форму на сайте. Наша местная команда ответит частным маршрутом с водителем и бесплатным расчётом, а планирование возможно на испанском. Вы бронируете напрямую у нас, без посредников."
      }
    ],
    "ctaTitle": "Спланируйте частную поездку на Шри Ланку из Испании",
    "ctaBody": "Пришлите нам даты вылета из Мадрида или Барселоны и то, что вы хотите увидеть. Мы ответим маршрутом по вашему плану с водителем и ясной ценой. Бронируйте напрямую у нашей местной команды: бесплатный расчёт, водитель и гид в одном лице, без посредников.",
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
        "pageId": "destDambulla",
        "label": "Дамбулла"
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
        "pageId": "destYala",
        "label": "Национальный парк Яла"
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
        "pageId": "destGalle",
        "label": "Галле"
      },
      {
        "pageId": "destNegombo",
        "label": "Негомбо"
      },
      {
        "pageId": "destColombo",
        "label": "Коломбо"
      },
      {
        "pageId": "destTrincomalee",
        "label": "Тринкомали"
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
        "pageId": "guideSafari",
        "label": "Сафари на Шри Ланке"
      },
      {
        "pageId": "guideTrainJourneys",
        "label": "Поездки на поезде по Шри Ланке"
      },
      {
        "pageId": "guideBeaches",
        "label": "Лучшие пляжи по сезонам"
      },
      {
        "pageId": "guideAirportTransfers",
        "label": "Трансферы из аэропорта"
      },
      {
        "pageId": "guideSafety",
        "label": "Безопасность на Шри Ланке"
      },
      {
        "pageId": "guidePrivateDriver",
        "label": "Гид по личному водителю"
      },
      {
        "pageId": "guideBudget",
        "label": "Бюджет поездки"
      }
    ]
  },
  "nl": {
    "h1": "Reizen naar Sri Lanka vanuit Spanje: wanneer gaan, vluchten vanaf Madrid en privérondreis",
    "lead": "Wie vanuit Spanje een reis naar Sri Lanka plant, wil meestal weten wanneer te gaan, hoe lang de vlucht vanaf Madrid of Barcelona duurt, wat te zien is en hoe een privérondreis werkt, in plaats van aan te sluiten bij een star pakket met touringcar. Deze pagina behandelt de luchthaven CMB, de ETA, het weer per kust, de Leeuwenrots, safari, de trein van Kandy naar Ella en routes met chauffeur nadat u geland bent.",
    "heroAlt": "Privérondreis door Sri Lanka met chauffeur gids voor reizigers uit Spanje",
    "sections": [
      {
        "title": "Een reis naar Sri Lanka vanuit Spanje: een privérondreis, geen foldervakantie",
        "body": "Sundown Tours is een geregistreerde lokale organisator met vestiging in Sri Lanka. Wij verkopen geen vluchten en zijn geen Spaanse groothandelaar. Wij halen u op bij de luchthaven van Colombo (CMB) met een ervaren chauffeur gids en verzorgen een route op maat langs de Culturele Driehoek, Kandy, Ella, safari en strand.\n\nZoekt u «reis naar Sri Lanka», «wat te zien in Sri Lanka» of «wat te doen in Sri Lanka», dan plannen wij precies dat. Vergelijkt u alleen plaatsen in het vliegtuig, boek die dan bij uw luchtvaartmaatschappij en stuur ons daarna uw data."
      },
      {
        "title": "Waar ligt Sri Lanka en wat is de hoofdstad?",
        "body": "Sri Lanka is een eiland in de Indische Oceaan, net ten zuiden van India, en een onafhankelijk land. Een uitbreiding naar de Malediven is een aparte vlucht vanaf CMB en geen rijdag. De administratieve hoofdstad is Sri Jayawardenepura Kotte, terwijl Colombo de handelspoort is waar bijna alle vluchten landen."
      },
      {
        "title": "Vluchten van Madrid en Barcelona naar Sri Lanka",
        "body": "Vanaf Madrid of Barcelona is er meestal geen bruikbare directe vlucht. De gebruikelijke vliegtijd is ongeveer 11 tot 14 uur plus een overstap aan de Golf of in Istanbul, met Doha, Abu Dhabi en Dubai als gebruikelijke overstappunten. Wij verkopen geen vliegtickets en noemen geen tarieven.\n\nZodra u uw data hebt, berekenen wij de rondreis ter plaatse en plannen wij de eerste hotelnacht rond uw werkelijke landingstijd in CMB, ook bij aankomst in de nacht."
      },
      {
        "title": "Luchthaven Colombo (CMB) en de eerste nacht",
        "body": "De internationale luchthaven Bandaranaike ligt in Katunayake en niet in het centrum. Negombo ligt 20 tot 40 minuten van de terminal en past bij late aankomsten uit Spanje. Het centrum van Colombo ligt meestal op 45 tot 90 minuten.\n\nRijd na een lange vlucht niet dezelfde nacht naar Sigiriya, tenzij u dat echt wilt."
      },
      {
        "title": "Visum en ETA voor een Spaans paspoort",
        "body": "Spaanse staatsburgers hebben vóór het instappen een elektronische reisautorisatie (ETA) nodig. Sinds 25 mei 2026 is de toeristische ETA gratis voor de 40 landen op de lijst, waaronder Spanje, geldig voor 30 dagen met dubbele inreis, maar de aanvraag doet u nog steeds vooraf op eta.gov.lk.\n\nZorg voor een paspoort dat nog ongeveer zes maanden geldig is en vraag de ETA alleen aan op de officiële website. Reizigers uit Latijns Amerika controleren de officiële lijst voor hun eigen paspoort."
      },
      {
        "title": "Beste reistijd, weer en tijdsverschil",
        "body": "December tot en met maart is hoogseizoen voor de stranden in het westen en zuiden (Negombo, Mirissa, Weligama, Galle). Van mei tot en met september heeft vaak de oostkust de voorkeur (Trincomalee, Pigeon Island), plus de Culturele Driehoek en safari in het droge seizoen in Yala, Wilpattu, Minneriya en Udawalawe. De twee moessons zijn de reden dat de beste kust per maand verandert.\n\nSri Lanka ligt in de tijdzone UTC+5:30, dus 4,5 uur voor op Spanje in de winter en 3,5 uur voor in de Spaanse zomertijd. De munt is de Sri Lankaanse roepie (LKR). De koersen veranderen dagelijks, dus controleer vóór de reis de actuele eurokoers."
      },
      {
        "title": "Wat te zien: Leeuwenrots, Kandy, trein naar Ella, safari en stranden",
        "body": "Een eerste bezoek omvat meestal de Leeuwenrots van Sigiriya, Dambulla, de Tandtempel in Kandy, de trein door het theeland van Kandy naar Ella, een jeepsafari in Yala (of in Wilpattu of Minneriya afhankelijk van de data) en een strandafsluiting in Mirissa, Weligama of Galle. Het boeddhisme is de grootste religie, dus kleed u in tempels met respect. Singalees en Tamil zijn officiële talen en Engels wordt veel gebruikt in het toerisme.\n\nRaadpleeg vóór vertrek het reisadvies van het Spaanse ministerie van Buitenlandse Zaken en onze veiligheidsgids. Zeven dagen omvatten de hoogtepunten en tien dagen zijn rustiger."
      }
    ],
    "faq": [
      {
        "q": "Hoe lang duurt de vlucht van Spanje naar Sri Lanka?",
        "a": "Meestal 11 tot 14 uur in de lucht plus een overstap. Wij verkopen geen tickets, maar plannen de eerste nacht rond uw werkelijke aankomsttijd in CMB."
      },
      {
        "q": "Hoe laat is het in Sri Lanka vergeleken met Spanje?",
        "a": "Sri Lanka ligt in de tijdzone UTC+5:30: 4 uur en 30 minuten voor op Spanje in de winter en 3 uur en 30 minuten voor in de Spaanse zomertijd."
      },
      {
        "q": "Wat is de beste reistijd voor Sri Lanka vanuit Spanje?",
        "a": "Dat hangt af van de kust. December tot en met maart past bij het zuiden en westen, terwijl mei tot en met september vaak beter is voor het oosten, de Culturele Driehoek en safari in het droge seizoen."
      },
      {
        "q": "Waar ligt Sri Lanka en wat is de hoofdstad?",
        "a": "Sri Lanka is een eiland ten zuiden van India en maakt geen deel uit van India. De administratieve hoofdstad is Kotte, terwijl de meeste reizigers in Colombo landen."
      },
      {
        "q": "Heb ik een visum nodig voor Sri Lanka vanuit Spanje?",
        "a": "U hebt vóór de vlucht een ETA van eta.gov.lk nodig. Sinds 25 mei 2026 is de toeristische ETA voor Spaanse paspoorten gratis voor 30 dagen met dubbele inreis, maar de aanvraag doet u nog steeds vooraf op de officiële website."
      },
      {
        "q": "Wat is de munt en de koers ten opzichte van de euro?",
        "a": "De munt is de Sri Lankaanse roepie (LKR). De koersen veranderen dagelijks, dus controleer vóór de reis de actuele eurokoers. Wij noemen de prijs van de rondreis duidelijk en vooraf, geen koers in realtime."
      },
      {
        "q": "Hoe boek ik rechtstreeks een privérondreis door Sri Lanka vanuit Spanje?",
        "a": "Stuur uw vluchtdata vanaf Madrid of Barcelona, de groepsgrootte en wat u wilt zien via WhatsApp of het formulier op de website. Ons lokale team antwoordt met een privéroute met chauffeur en een gratis offerte, en plannen is mogelijk in het Spaans. U boekt rechtstreeks bij ons, zonder tussenpersonen."
      }
    ],
    "ctaTitle": "Plan een privéreis naar Sri Lanka vanuit Spanje",
    "ctaBody": "Stuur ons uw vluchtdata vanaf Madrid of Barcelona en wat u wilt zien. Wij antwoorden met een route op maat met chauffeur en een duidelijke prijs. Boek rechtstreeks bij ons lokale team: gratis offerte, chauffeur en gids in één persoon, zonder tussenpersonen.",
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
        "pageId": "destDambulla",
        "label": "Dambulla"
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
        "pageId": "destYala",
        "label": "Yala National Park"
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
        "pageId": "destGalle",
        "label": "Galle"
      },
      {
        "pageId": "destNegombo",
        "label": "Negombo"
      },
      {
        "pageId": "destColombo",
        "label": "Colombo"
      },
      {
        "pageId": "destTrincomalee",
        "label": "Trincomalee"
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
        "pageId": "guideSafari",
        "label": "Safarigids"
      },
      {
        "pageId": "guideTrainJourneys",
        "label": "Treinreizen in Sri Lanka"
      },
      {
        "pageId": "guideBeaches",
        "label": "Beste stranden per seizoen"
      },
      {
        "pageId": "guideAirportTransfers",
        "label": "Luchthaventransfers"
      },
      {
        "pageId": "guideSafety",
        "label": "Veiligheid op Sri Lanka"
      },
      {
        "pageId": "guidePrivateDriver",
        "label": "Gids privéchauffeur"
      },
      {
        "pageId": "guideBudget",
        "label": "Reisbudget"
      }
    ]
  },
};
