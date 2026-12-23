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
        body: 'Sundown Tours is a licensed local operator based in Sri Lanka. We do not sell flights and we are not a Spanish wholesaler. We meet you at Colombo airport (CMB) with a licensed chauffeur guide and run a tailor made itinerary covering the Cultural Triangle, Kandy, Ella, safari and the beach.\n\nIf you are searching for viaje a Sri Lanka, viajar a Sri Lanka, qué ver en Sri Lanka or qué hacer en Sri Lanka, this is exactly what we plan. If you are only comparing seats on a flight (vuelos a Sri Lanka), book those with your airline, then send us your dates.',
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
        body: 'Sundown Tours es un operador local con licencia, con sede en Sri Lanka. No vendemos vuelos y no somos un mayorista español. Te recibimos en el aeropuerto de Colombo (CMB) con un conductor guía con licencia y organizamos un itinerario a medida por el Triángulo Cultural, Kandy, Ella, el safari y la playa.\n\nSi buscas viaje a Sri Lanka, viajar a Sri Lanka, qué ver en Sri Lanka o qué hacer en Sri Lanka, es exactamente lo que planificamos. Si solo estás comparando plazas en un vuelo (vuelos a Sri Lanka), resérvalas con tu aerolínea y después envíanos tus fechas.',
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
};
