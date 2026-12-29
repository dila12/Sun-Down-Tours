import { fileURLToPath } from 'node:url';

/**
 * SEO CTR copy for Sundown Tours — private chauffeur Sri Lanka tours.
 * Titles <= 60 chars; descriptions 140-155 chars (JS string length / UTF-16 code units).
 * Native diacritics required for de/fr/it/es/pl/nl. EN tour prices = per-person from tour-prices.static.
 * @typedef {{ title: string, description: string, keywords: string }} SeoCtrPage
 * @typedef {Record<string, SeoCtrPage>} SeoCtrLocale
 * @type {Record<'en'|'de'|'fr'|'it'|'es'|'pl'|'ru'|'nl', SeoCtrLocale>}
 */
export const SEO_CTR_COPY = {
  en: {
    home: {
      title: "Sri Lanka Private Tours with Driver | 4 to 10 Days",
      description: "Private Sri Lanka tours with your own driver and a route made for you. Choose 4 to 10 days and book direct with a local team in Kalutara. Free quote.",
      keywords: "private Sri Lanka tours, Sri Lanka with driver, chauffeur tour Sri Lanka, 7 day Sri Lanka itinerary, private driver Sri Lanka",
    },
    tours: {
      title: "Sri Lanka Private Tour Packages with Prices | 2 to 10 Days",
      description: "Compare private Sri Lanka tour packages from 2 to 10 days, with clear prices and your own driver. Book direct with the local team. Get a free quote.",
      keywords: "Sri Lanka tour packages, private Sri Lanka tour, round tour with driver, 7 day Sri Lanka tour, 10 day itinerary",
    },
    services: {
      title: "Private Chauffeur & Tour Services | Sri Lanka",
      description: "Private chauffeur tours, tailor-made holidays and day trips across Sri Lanka. Local drivers, flexible pacing, airport meet. Since 1992. Get a free quote.",
      keywords: "Sri Lanka chauffeur service, private driver Sri Lanka, tailor made tours, day trips Sri Lanka",
    },
    about: {
      title: "About Sundown Tours | Private Sri Lanka Since 1992",
      description: "Sundown Tours has planned private chauffeur holidays in Sri Lanka since 1992. Local team, European travellers, tailor-made routes. Get a free quote.",
      keywords: "Sundown Tours, Sri Lanka tour operator, private tours since 1992, local chauffeur guide",
    },
    contact: {
      title: "Contact Sundown Tours | Free Quote for Sri Lanka",
      description: "Plan a private Sri Lanka tour with chauffeur. Tell us your dates and style; we reply with a free quote, usually within a day. Local team since 1992.",
      keywords: "contact Sri Lanka tour, free quote Sri Lanka tour, book private chauffeur Sri Lanka",
    },
    tour7: {
      title: "7 Day Sri Lanka Private Tour with Driver | From $788",
      description: "Private 7 day Sri Lanka tour with driver: Wilpattu safari, Sigiriya, Kandy, Ella train and Mirissa beach. 4 star hotels, from $788 per person.",
      keywords: "7 day Sri Lanka tour, Wilpattu Mirissa itinerary, private chauffeur tour",
    },
    tour10: {
      title: "10 Day Sri Lanka Private Tour with Driver | From $1,100",
      description: "Private 10 day Sri Lanka tour: Wilpattu safari, Anuradhapura, Sigiriya, Kandy, Ella and the south coast. From $1,100 per person. Get a free quote.",
      keywords: "10 day Sri Lanka tour, full island private circuit, Hikkaduwa beach itinerary",
    },
    tour8: {
      title: "8 Day Sri Lanka Private Tour with Driver | From $995",
      description: "Private 8 day Sri Lanka tour with driver: Sigiriya, Kandy, the Ella train, a Yala safari and 2 nights in Mirissa. 4 star hotels, from $995 per person.",
      keywords: "8 day Sri Lanka tour, Yala and Mirissa beach, private island itinerary",
    },
    tour6: {
      title: "6 Day Sri Lanka Private Tour with Driver | From $750",
      description: "Private 6 day Sri Lanka tour with driver: Sigiriya, Kandy, tea country, a Yala safari and Mirissa beach. 4 star hotels, from $750 per person.",
      keywords: "6 day Sri Lanka tour, Yala safari and beach, private tour with driver",
    },
    tour5: {
      title: "5 Day Sri Lanka Private Tour with Driver | From $700",
      description: "Private 5 day Sri Lanka tour with driver: Sigiriya, Kandy, tea country, the Ella train and an Udawalawe safari. 4 star hotels, from $700 per person.",
      keywords: "5 day Sri Lanka tour, Nuwara Eliya tea country, private chauffeur itinerary",
    },
    tour4: {
      title: "4 Day Sri Lanka Private Tour with Driver | From $650",
      description: "Private 4 day Sri Lanka tour with driver: Kandy, the Ella train ride, a Yala jeep safari and Galle Fort. Half board hotels, from $650 per person.",
      keywords: "4 day Sri Lanka tour, Kandy Ella Yala, private safari tour with driver",
    },
    tour2ek: {
      title: "2 Day Ella and Kandy Tour | Private Car, From $285",
      description: "Private 2 day Ella and Kandy tour with your own driver. See Udawalawe elephants, Nine Arch Bridge and the Temple of the Tooth. From $285 per person.",
      keywords: "2 day Ella Kandy tour, private hill country Sri Lanka, Temple of the Tooth tour",
    },
    tour2ey: {
      title: "2 Day Ella and Yala Safari Tour | Private, From $275",
      description: "Private 2 day Ella and Yala safari tour with your own driver. Nine Arch Bridge, Ravana Falls, a morning jeep safari and hotel night. From $275 per person.",
      keywords: "2 day Ella Yala safari, private Yala tour, Ella safari weekend Sri Lanka",
    },
    ellaDay: {
      title: "Ella Day Tour from Kalutara and Bentota | Private Car",
      description: "Private Ella day tour with hotel pickup in Kalutara or Bentota. See Nine Arch Bridge, Ravana Falls and ride the train. $290 for 2 people. Book direct.",
      keywords: "Ella day tour, Nine Arch Bridge private tour, Little Adams Peak chauffeur",
    },
    galleDay: {
      title: "Galle Day Tour from Bentota and Colombo | Private Car",
      description: "Private Galle day tour with hotel pickup. Visit Galle Fort, a turtle hatchery and the Bentota River with your own driver. $190 for 2 people. Book direct.",
      keywords: "Galle day tour, Galle Fort private tour, south coast Sri Lanka chauffeur",
    },
    kandyDay: {
      title: "Kandy Day Tour from Colombo | Private Car and Driver",
      description: "Private Kandy day tour from Colombo with hotel pickup. Visit the Temple of the Tooth, a tea factory and Kandy Lake. $250 for 2 people. Book direct.",
      keywords: "Kandy day tour, Temple of the Tooth private tour, Kandy chauffeur",
    },
    sigiriyaDay: {
      title: "Sigiriya Day Tour from Colombo or Kandy | Private Car",
      description: "Private Sigiriya day tour from Colombo or Kandy. Climb Sigiriya or Pidurangala, see Dambulla Cave Temple and the Temple of the Tooth. $266 for 2 people.",
      keywords: "Sigiriya day tour, Lion Rock private tour, Dambulla caves day trip",
    },
    destinations: {
      title: "Sri Lanka Destinations | Best Places to Visit",
      description: "Best places to visit in Sri Lanka: Sigiriya, Kandy, Ella, Yala, Galle and Mirissa. Choose your stops, then book a private driver tour direct. Free quote.",
      keywords: "best places to visit in Sri Lanka, Sri Lanka destinations, Sigiriya Kandy Ella Yala, private tour places",
    },
    guides: {
      title: "Sri Lanka Travel Guides | Private Tour Tips",
      description: "Practical Sri Lanka travel guides: best time to visit, private driver tips and visa basics for European travellers. Plan smarter. Get a free quote.",
      keywords: "Sri Lanka travel guide, best time Sri Lanka, private driver tips, Sri Lanka visa guide",
    },
    destElla: {
      title: "Ella Sri Lanka | Nine Arch Bridge and Train Guide",
      description: "Plan Ella with the Nine Arch Bridge, Little Adams Peak, Ella Rock and the Kandy to Ella train on a private driver tour. Book direct and get a free quote.",
      keywords: "Ella Sri Lanka, Nine Arch Bridge, Kandy to Ella train, Little Adams Peak, Ella private tour",
    },
    destSigiriya: {
      title: "Sigiriya Rock Sri Lanka | Climb Guide and Day Tours",
      description: "Climb Sigiriya Lion Rock with a private English speaking driver guide. Climb times, tickets, best season and Dambulla combined. Book direct, free quote.",
      keywords: "Sigiriya Sri Lanka, Sigiriya rock climb, Lion Rock, Sigiriya day tour, Dambulla Sigiriya tour",
    },
    destYala: {
      title: "Yala National Park Safari | Leopard Tips and Tours",
      description: "Book a private Yala National Park safari with a licensed tracker. Leopard odds, best season, jeep timing and Ella or beach combinations. Free quote.",
      keywords: "Yala National Park, Yala safari, leopard safari Sri Lanka, private Yala safari, Yala tour",
    },
    destKandy: {
      title: "Kandy Sri Lanka | Temple of the Tooth Guide",
      description: "Visit Kandy with a private driver guide: Temple of the Tooth, lake, botanical gardens and the road to Ella. Practical tips. Book direct, free quote.",
      keywords: "Kandy Sri Lanka, Temple of the Tooth, Kandy tour, Kandy day trip, things to do in Kandy",
    },
    destGalle: {
      title: "Galle Fort Sri Lanka | Things to Do and Day Tours",
      description: "Explore Galle Fort ramparts, the lighthouse and nearby beaches on a private day tour or south coast circuit with a driver. Book direct, free quote.",
      keywords: "Galle Fort, Galle Sri Lanka, things to do in Galle, Galle day trip, south coast private tour",
    },
    destMirissa: {
      title: "Mirissa Sri Lanka | Whale Watching and Beaches",
      description: "Plan Mirissa whale watching season, beach time and Galle Fort day trips on a private south coast tour with a driver. Book direct and get a free quote.",
      keywords: "Mirissa Sri Lanka, Mirissa whale watching, Mirissa beach, south coast private tour",
    },
    guideBestTime: {
      title: "Best Time to Visit Sri Lanka | Season Guide",
      description: "When to visit Sri Lanka by coast and hills: dry windows, monsoon notes and how private tours shift routes by month. Get a free quote for dates.",
      keywords: "best time to visit Sri Lanka, Sri Lanka weather, monsoon travel, dry season tours",
    },
    guidePrivateDriver: {
      title: "Private Driver Sri Lanka | Chauffeur Guide",
      description: "What a private chauffeur in Sri Lanka includes: vehicle, pacing, hotel drops and how European guests usually travel. Get a free quote. Private chauffeur.",
      keywords: "private driver Sri Lanka, chauffeur guide Sri Lanka, private tour with driver",
    },
    guideVisa: {
      title: "Sri Lanka Visa & ETA Guide for Travellers",
      description: "Sri Lanka ETA and entry basics for European travellers: what to prepare before a private tour. Practical notes, not legal advice. Get a free quote.",
      keywords: "Sri Lanka visa, Sri Lanka ETA, entry requirements Europe, travel documents",
    },
    testimonials: {
      title: "Guest Reviews | Sundown Tours Sri Lanka",
      description: "Read real guest reviews of our private Sri Lanka chauffeur tours from European travellers. Live feedback and TripAdvisor links. Plan with confidence.",
      keywords: "Sundown Tours reviews, Sri Lanka private tour reviews, chauffeur tour testimonials",
    },
    cancellation: {
      title: "Cancellation Policy | Sundown Tours Sri Lanka",
      description: "Cancellation terms for private Sri Lanka tours: free cancellation up to 1 day before your tour starts, plus deposits, refunds and date changes explained.",
      keywords: "Sri Lanka tour cancellation, free cancellation 1 day before, Sundown Tours policy",
    },
    restaurants: {
      title: "Where to Eat in Sri Lanka | Coast Dining Tips",
      description: "Where travellers eat on private Sri Lanka tours: coast seafood, rice and curry stops, plus Sundown Beach Restaurant in Waskaduwa. Get a free quote.",
      keywords: "Sri Lanka restaurants, Sundown Beach Restaurant, where to eat Sri Lanka tour",
    },
    marketNetherlands: {
      title: "Sri Lanka Tours from the Netherlands",
      description: "Private Sri Lanka tours for travellers from the Netherlands: chauffeur-driven, flexible days, airport meet. Since 1992. Get a free quote today.",
      keywords: "Sri Lanka vakantie Nederland, prive rondreis Sri Lanka, chauffeur Sri Lanka",
    },
    marketGermany: {
      title: "Sri Lanka Tours from Germany | Private Driver",
      description: "Private Sri Lanka tours for travellers from Germany: your own driver, flexible days and a local team since 1992. Book direct and get a free quote today.",
      keywords: "Sri Lanka Rundreise Deutschland, Privatreise mit Fahrer, Sri Lanka Tour Germany",
    },
    marketFrance: {
      title: "Sri Lanka Tours from France | Private Driver",
      description: "Private Sri Lanka tours for travellers from France: your own driver, flexible days and a local team since 1992. Book direct and get a free quote today.",
      keywords: "circuit Sri Lanka France, voyage prive chauffeur, Sri Lanka tour from France",
    },
    marketItaly: {
      title: "Sri Lanka Tours from Italy | Private Driver",
      description: "Private Sri Lanka tours for travellers from Italy: your own driver, flexible days and a local team since 1992. Book direct and get a free quote today.",
      keywords: "tour Sri Lanka Italia, viaggio privato con autista, Sri Lanka from Italy",
    },
    marketSpain: {
      title: "Sri Lanka Tours from Spain | Private Driver",
      description: "Private Sri Lanka tours for travellers from Spain: your own driver, flexible days and a local team since 1992. Book direct and get a free quote today.",
      keywords: "viaje Sri Lanka Espana, circuito privado chofer, Sri Lanka from Spain",
    },
    marketPoland: {
      title: "Sri Lanka Tours from Poland | Private Driver",
      description: "Private Sri Lanka tours for travellers from Poland: your own driver, flexible days and a local team since 1992. Book direct and get a free quote today.",
      keywords: "wycieczka Sri Lanka Polska, prywatna wycieczka z kierowca, Sri Lanka Poland",
    },
    marketRussia: {
      title: "Sri Lanka Tours from Russia | Private Driver",
      description: "Private Sri Lanka tours for travellers from Russia: with driver, flexible routes, local team since 1992. Get a free quote for your dates. Since 1992.",
      keywords: "tour Sri Lanka Russia, private driver Sri Lanka, Sri Lanka from Russia",
    },
    marketUK: {
      title: "Sri Lanka Tours from the UK | Private Driver",
      description: "Private Sri Lanka tours for UK travellers: chauffeur guided itineraries, flexible days, local team since 1992. Get a free quote for your trip.",
      keywords: "Sri Lanka holidays UK, private driver Sri Lanka, Sri Lanka tour from UK",
    },
    marketAustraliaNZ: {
      title: "Private Sri Lanka Tours from Australia and NZ",
      description: "Private Sri Lanka tours from Australia and New Zealand: chauffeur guide, free ETA, flights from Melbourne and Sydney. Book direct and get a free quote.",
      keywords: "Sri Lanka tours from Australia, Sri Lanka private tour Australia, Sri Lanka holiday packages Australia, Sri Lanka tours from New Zealand, private driver Sri Lanka",
    },
  },
  de: {
    home: {
      title: "Privatreise Sri Lanka mit Fahrer | 5-10 Tage",
      description: "Private Rundreise Sri Lanka mit Fahrer für Reisende aus Europa. Flexible 5–10-Tage-Routen, lokales Team seit 1992. Jetzt unverbindlich anfragen.",
      keywords: "Privatreise Sri Lanka, Rundreise mit Fahrer, Sri Lanka Urlaub privat",
    },
    tours: {
      title: "Sri Lanka Rundreisen privat mit Fahrer | 4 bis 10 Tage",
      description: "Sri Lanka Rundreisen privat mit Fahrer von 4 bis 10 Tagen, mit Kultur, Safari und Strand. Individuell statt Gruppenbus. Jetzt unverbindlich anfragen.",
      keywords: "Sri Lanka Rundreise, Sri Lanka Rundreise 7 Tage, Privatreise Sri Lanka mit Fahrer, Sri Lanka Reise 10 Tage",
    },
    services: {
      title: "Privater Chauffeur & Tour-Service | Sri Lanka",
      description: "Privatreisen mit Fahrer, maßgeschneiderte Rundreisen und Tagesausfluge auf Sri Lanka. Flexibles Tempo, Flughafentransfer. Jetzt anfragen. Flexibel planen.",
      keywords: "Chauffeur Sri Lanka, privater Fahrer, maßgeschneiderte Tour, Tagesausflug Sri Lanka",
    },
    about: {
      title: "Über Sundown Tours | Privatreisen seit 1992",
      description: "Sundown Tours plant seit 1992 private Rundreisen mit Fahrer auf Sri Lanka. Lokales Team für europäische Gäste. Jetzt anfragen für Ihr Angebot.",
      keywords: "Sundown Tours, Sri Lanka Reiseveranstalter, Privatreise seit 1992, lokaler Fahrer",
    },
    contact: {
      title: "Kontakt Sundown Tours | Angebot Sri Lanka",
      description: "Planen Sie eine Privatreise Sri Lanka mit Fahrer. Senden Sie Daten und Wünsche; wir antworten meist binnen eines Tages. Jetzt anfragen für ein Angebot.",
      keywords: "Kontakt Sri Lanka Reise, Angebot Privatreise, Fahrer buchen",
    },
    tour7: {
      title: "Sri Lanka Rundreise 7 Tage privat | Wilpattu & Mirissa",
      description: "Sri Lanka Rundreise 7 Tage privat mit Fahrer: Wilpattu Safari, Sigiriya, Kandy, Ella und Mirissa Strand. Jetzt Angebot anfragen. Team seit 1992.",
      keywords: "Sri Lanka Rundreise 7 Tage, Sri Lanka 7 Tage Privatreise, Rundreise mit Fahrer",
    },
    tour10: {
      title: "Sri Lanka Rundreise 10 Tage privat | Ganze Insel Highlights",
      description: "Sri Lanka Rundreise 10 Tage privat mit Fahrer: Wilpattu, Anuradhapura, Sigiriya, Kandy, Ella und Mirissa Strand. Jetzt Angebot anfragen. Team seit 1992.",
      keywords: "Sri Lanka Rundreise 10 Tage, Sri Lanka 10 Tage Privatreise, Rundreise mit Fahrer",
    },
    tour8: {
      title: "Sri Lanka Rundreise 8 Tage privat | Yala & Mirissa Strand",
      description: "Sri Lanka Rundreise 8 Tage privat mit Fahrer: Pidurangala, Sigiriya, Kandy, Teeland, Ella, Yala Safari und Mirissa. Jetzt Angebot anfragen. Team seit 1992.",
      keywords: "Sri Lanka Rundreise 8 Tage, Sri Lanka 8 Tage Privatreise, Rundreise mit Fahrer",
    },
    tour6: {
      title: "Sri Lanka Rundreise 6 Tage privat | Yala Safari & Strand",
      description: "Sri Lanka Rundreise 6 Tage privat mit Fahrer: Kulturerbe, Hügelland, Yala Safari und Strand. Privater Fahrer, 4 Sterne Hotels. Jetzt Angebot anfragen.",
      keywords: "Sri Lanka Rundreise 6 Tage, Sri Lanka 6 Tage Privatreise, Rundreise mit Fahrer",
    },
    tour5: {
      title: "Sri Lanka Rundreise 5 Tage privat | Teeland & Küste",
      description: "Sri Lanka Rundreise 5 Tage privat mit Fahrer: Sigiriya, Kandy, Teeland Nuwara Eliya, Ella und Südküste. Jetzt Angebot anfragen. Team seit 1992.",
      keywords: "Sri Lanka Rundreise 5 Tage, Sri Lanka 5 Tage Privatreise, Rundreise mit Fahrer",
    },
    tour4: {
      title: "Sri Lanka Rundreise 4 Tage privat | Kandy, Ella & Yala",
      description: "Sri Lanka Rundreise 4 Tage privat mit Fahrer: Kandy, Ella, Yala Safari und Südküste. Privater Fahrer, 4 Sterne Hotels. Jetzt Angebot anfragen.",
      keywords: "Sri Lanka Rundreise 4 Tage, Sri Lanka 4 Tage Privatreise, Rundreise mit Fahrer",
    },
    tour2ek: {
      title: "Sri Lanka Rundreise 2 Tage privat | Ella & Kandy",
      description: "Sri Lanka Rundreise 2 Tage privat mit Fahrer: Ella, Kandy und Elefanten in Udawalawe, Flughafentransfer. Privater Fahrer, 4 Sterne Hotels. Team seit 1992.",
      keywords: "Sri Lanka Rundreise 2 Tage, Sri Lanka 2 Tage Privatreise, Rundreise mit Fahrer",
    },
    tour2ey: {
      title: "Sri Lanka Rundreise 2 Tage privat | Ella & Yala Safari",
      description: "Sri Lanka Rundreise 2 Tage privat mit Fahrer: Ella Berglandschaft und Yala Jeepsafari, Flughafentransfer. Jetzt Angebot anfragen. Team seit 1992.",
      keywords: "Sri Lanka Rundreise 2 Tage, Sri Lanka 2 Tage Privatreise, Rundreise mit Fahrer",
    },
    ellaDay: {
      title: "Sri Lanka Tagesausflug Ella mit Fahrer | Nine Arch",
      description: "Sri Lanka Tagesausflug Ella mit Fahrer: Nine Arch Bridge, Teeplantagen und Zugfahrt. Flexibler Ablauf, nur Ihre Gruppe. Jetzt Angebot anfragen.",
      keywords: "Sri Lanka Tagesausflug Ella, Ella Tagestour mit Fahrer, Privattour Sri Lanka",
    },
    galleDay: {
      title: "Sri Lanka Tagesausflug Galle mit Fahrer | Fort",
      description: "Sri Lanka Tagesausflug Galle mit Fahrer: Galle Fort, Altstadt und Südküste. Flexibler Ablauf, nur Ihre Gruppe. Jetzt Angebot anfragen. Team seit 1992.",
      keywords: "Sri Lanka Tagesausflug Galle, Galle Tagestour mit Fahrer, Privattour Sri Lanka",
    },
    kandyDay: {
      title: "Sri Lanka Tagesausflug Kandy mit Fahrer | Zahntempel",
      description: "Sri Lanka Tagesausflug Kandy mit Fahrer: Zahntempel, Kandy See und Teefabrik mit Plantage. Flexibler Ablauf, nur Ihre Gruppe. Jetzt Angebot anfragen.",
      keywords: "Sri Lanka Tagesausflug Kandy, Kandy Tagestour mit Fahrer, Privattour Sri Lanka",
    },
    sigiriyaDay: {
      title: "Sri Lanka Tagesausflug Sigiriya mit Fahrer | Löwenfelsen",
      description: "Sri Lanka Tagesausflug Sigiriya mit Fahrer: Löwenfelsen, Dambulla Höhlentempel und Dörfer. Flexibler Ablauf, nur Ihre Gruppe. Jetzt Angebot anfragen.",
      keywords: "Sri Lanka Tagesausflug Sigiriya, Sigiriya Tagestour mit Fahrer, Privattour Sri Lanka",
    },
    destinations: {
      title: "Sri Lanka Ziele | Ella, Sigiriya, Yala, Galle",
      description: "Ziele für Ihre Privatreise: Ella, Sigiriya, Yala, Kandy, Galle und Mirissa. Tipps für Rundreisen mit Fahrer. Jetzt anfragen. Flexibel planen.",
      keywords: "Sri Lanka Ziele, Ella Sigiriya Yala, Privatreise Orte, Galle Mirissa",
    },
    guides: {
      title: "Sri Lanka Reiseführer | Tipps für Privatreisen",
      description: "Praktische Guides: beste Reisezeit, Tipps zum privaten Fahrer und Visa-Grundlagen für Europa. Besser planen. Jetzt anfragen. Lokales Team vor Ort.",
      keywords: "Sri Lanka Reiseführer, beste Reisezeit, privater Fahrer Tipps, Visa Sri Lanka",
    },
    destElla: {
      title: "Ella Sri Lanka | Nine Arch Bridge & Teeland",
      description: "Ella planen: Nine Arch Bridge, Little Adams Peak und Teeplantagen für Tagestour oder Mehrtagesstopp. Mit Fahrer. Jetzt anfragen. Flexibel planen.",
      keywords: "Ella Sri Lanka, Nine Arch Bridge, Little Adams Peak, Ella Privattour",
    },
    destSigiriya: {
      title: "Sigiriya Löwenfelsen | Guide mit privatem Fahrer",
      description: "Sigiriya Lion Rock und Dambulla privat mit Fahrer: Aufstieg, Timing und Tempo für Tages- oder Rundreise. Jetzt anfragen. Lokales Team vor Ort.",
      keywords: "Sigiriya Sri Lanka, Lion Rock, Dambulla Höhlen, Privattour Sigiriya",
    },
    destYala: {
      title: "Yala Nationalpark | Private Safari Tipps",
      description: "Yala-Jeepsafari auf Privatreise: Leoparden-Chancen, Gate-Zeiten und Kombination mit Ella oder Küste. Jetzt anfragen für Ihr Datum. Seit 1992.",
      keywords: "Yala Nationalpark, Yala Safari, Leopard Safari Sri Lanka, Privatsafari",
    },
    destKandy: {
      title: "Kandy Sri Lanka | Zahntempel & Hügelland",
      description: "Kandy entdecken: Zahntempel, See und Tor zum Hügelland auf privaten Rundreisen mit Fahrer. Praktische Tipps. Jetzt anfragen für Ihr Datum. Team seit 1992.",
      keywords: "Kandy Sri Lanka, Zahntempel, Hügelland Rundreise mit Fahrer",
    },
    destGalle: {
      title: "Galle Fort Sri Lanka | Südküste privat",
      description: "Galle Fort, Leuchtturm und Südküste auf Tagesausflug oder Mehrtages-Rundreise mit Fahrer. Ruhiges Tempo. Jetzt anfragen. Fuer Gäste aus Europa.",
      keywords: "Galle Fort, Galle Sri Lanka, Südküste Privattour, Galle Tagesausflug",
    },
    destMirissa: {
      title: "Mirissa Sri Lanka | Strand & Walzeit",
      description: "Mirissa: Strandzeit, Walbeobachtungs-Saison und Anbindung an Galle oder Südküste auf Privatreisen. Jetzt anfragen für Ihr Datum. Flexibel planen.",
      keywords: "Mirissa Sri Lanka, Mirissa Strand, Wale Mirissa, Südküste Tour",
    },
    guideBestTime: {
      title: "Beste Reisezeit Sri Lanka | Saison-Guide",
      description: "Wann Sri Lanka bereisen: Trockenfenster je Küste und Hügelland, Monsun-Hinweise und Routenwechsel. Jetzt anfragen für Ihre Daten. Fuer Gäste aus Europa.",
      keywords: "beste Reisezeit Sri Lanka, Wetter Sri Lanka, Monsun, Trockenzeit Tour",
    },
    guidePrivateDriver: {
      title: "Privater Fahrer Sri Lanka | Chauffeur-Guide",
      description: "Was ein privater Fahrer auf Sri Lanka umfasst: Fahrzeug, Tempo, Hotelstops und typische Abläufe für Europa-Gäste. Jetzt anfragen. Lokales Team vor Ort.",
      keywords: "privater Fahrer Sri Lanka, Chauffeur Guide, Privatreise mit Fahrer",
    },
    guideVisa: {
      title: "Sri Lanka Visum & ETA | Kurz-Guide Europa",
      description: "ETA und Einreise-Basics für Reisende aus Europa vor einer Privatreise. Praktische Hinweise, keine Rechtsberatung. Jetzt anfragen. Fuer Gäste aus Europa.",
      keywords: "Sri Lanka Visum, Sri Lanka ETA, Einreise Europa, Reisedokumente",
    },
    testimonials: {
      title: "Kundenbewertungen | Sundown Tours Sri Lanka",
      description: "Echte Bewertungen unserer privaten Rundreisen mit Fahrer von Gästen aus Europa. Live-Feedback und TripAdvisor. Sicher planen und jetzt anfragen.",
      keywords: "Kundenbewertungen Sri Lanka, Bewertungen Privatreise, Sundown Tours",
    },
    cancellation: {
      title: "Stornobedingungen | Sundown Tours Sri Lanka",
      description: "Stornoregeln für private Sri Lanka Touren: kostenlose Stornierung bis 1 Tag vor Reisebeginn. Anzahlung, Erstattung und Änderungen einfach und klar erklärt.",
      keywords: "Storno Sri Lanka Tour, kostenlos stornieren 1 Tag, Sundown Tours Policy",
    },
    restaurants: {
      title: "Essen auf Sri Lanka | Küste und Tour Tipps",
      description: "Wo Gäste auf Privatreisen essen: Meeresfrüchte an der Küste, Reis und Curry sowie das Sundown Beach Restaurant in Waskaduwa. Jetzt anfragen.",
      keywords: "Restaurants Sri Lanka, Sundown Beach Restaurant, Essen auf Rundreise",
    },
    marketNetherlands: {
      title: "Sri Lanka Reisen aus den Niederlanden",
      description: "Private Rundreisen für Gäste aus den Niederlanden: mit Fahrer, flexible Tage, Flughafenempfang. Seit 1992. Jetzt anfragen. Privater Chauffeur.",
      keywords: "Sri Lanka Niederlande, Privatreise mit Fahrer, Rundreise Holland",
    },
    marketGermany: {
      title: "Sri Lanka Rundreise aus Deutschland | Fahrer",
      description: "Private Rundreise Sri Lanka für Reisende aus Deutschland: mit Fahrer, flexible Tage, lokales Team seit 1992. Jetzt anfragen. Flexibles privates Tempo.",
      keywords: "Sri Lanka Rundreise Deutschland, Privatreise mit Fahrer, Sri Lanka Urlaub",
    },
    marketFrance: {
      title: "Sri Lanka Reisen aus Frankreich | mit Fahrer",
      description: "Private Rundreisen für Gäste aus Frankreich: mit Fahrer, flexibles Tempo, lokales Team seit 1992. Jetzt anfragen für Ihr Angebot. Lokales Team vor Ort.",
      keywords: "Sri Lanka Frankreich, Privatreise Chauffeur, Rundreise aus Frankreich",
    },
    marketItaly: {
      title: "Sri Lanka Reisen aus Italien | mit Fahrer",
      description: "Private Rundreisen für Gäste aus Italien: mit Fahrer, flexible Routen, lokales Team seit 1992. Jetzt anfragen für Ihren Termin. Sicher planen.",
      keywords: "Sri Lanka Italien, Privatreise mit Fahrer, Tour aus Italien",
    },
    marketSpain: {
      title: "Sri Lanka Reisen aus Spanien | mit Fahrer",
      description: "Private Rundreisen für Gäste aus Spanien: mit Fahrer, flexible Tage, Planung seit 1992. Jetzt anfragen und kostenloses Angebot holen. Sicher planen.",
      keywords: "Sri Lanka Spanien, Privatreise mit Fahrer, Tour aus Spanien",
    },
    marketPoland: {
      title: "Sri Lanka Reisen aus Polen | mit Fahrer",
      description: "Private Rundreisen für Gäste aus Polen: mit Fahrer, flexible Tage, lokales Team seit 1992. Jetzt anfragen für Ihre Route bitte. Massgeschneiderte Routen.",
      keywords: "Sri Lanka Polen, Privatreise mit Fahrer, Tour aus Polen",
    },
    marketRussia: {
      title: "Sri Lanka Reisen aus Russland | mit Fahrer",
      description: "Private Rundreisen für Gäste aus Russland: mit Fahrer, flexible Routen, lokales Team seit 1992. Jetzt anfragen für Ihre Daten. Fuer Gäste aus Europa.",
      keywords: "Sri Lanka Russland, Privatreise mit Fahrer, Tour aus Russland",
    },
    marketUK: {
      title: "Sri Lanka Reisen aus UK | privat mit Fahrer",
      description: "Private Rundreisen für Gäste aus dem UK: mit Fahrer, flexible Tage, lokales Team seit 1992. Jetzt anfragen für Ihre Reise. Privater Chauffeur.",
      keywords: "Sri Lanka UK, Privatreise mit Fahrer, Tour aus Grossbritannien",
    },
    marketAustraliaNZ: {
      title: "Sri Lanka Reise aus Australien und Neuseeland | Fahrer",
      description: "Private Sri Lanka Rundreise für Reisende aus Australien und Neuseeland: Fahrer und Guide, kostenlose ETA, Flüge ab Melbourne und Sydney. Jetzt anfragen.",
      keywords: "Sri Lanka Reise aus Australien, Sri Lanka Neuseeland Reise, privater Fahrer Sri Lanka",
    },
  },
  fr: {
    home: {
      title: "Circuits privés Sri Lanka avec chauffeur | 5-10 jours",
      description: "Circuits privés Sri Lanka avec chauffeur pour voyageurs d’Europe. Itinéraires 5-10 jours, rythme flexible. Équipe depuis 1992. Demandez un devis.",
      keywords: "circuits privés Sri Lanka, circuit avec chauffeur, voyage Sri Lanka",
    },
    tours: {
      title: "Circuits privés Sri Lanka avec chauffeur | 4 à 10 jours",
      description: "Circuits privés au Sri Lanka avec chauffeur de 4 à 10 jours : culture, safari et plage. Sur mesure, sans bus de groupe. Demandez un devis gratuit.",
      keywords: "circuit Sri Lanka, circuit Sri Lanka 7 jours, voyage privé Sri Lanka avec chauffeur, circuit 10 jours Sri Lanka",
    },
    services: {
      title: "Chauffeur privé & services circuits | Sri Lanka",
      description: "Circuits avec chauffeur, séjours sur mesure et excursions d une journée à Sri Lanka. Rythme flexible, accueil aéroport. Demandez un devis. Depuis 1992.",
      keywords: "chauffeur Sri Lanka, circuit sur mesure, excursion journée, service privé",
    },
    about: {
      title: "A propos de Sundown Tours | Depuis 1992",
      description: "Sundown Tours organise des circuits privés avec chauffeur à Sri Lanka depuis 1992. Équipe locale pour voyageurs européens. Demandez un devis.",
      keywords: "Sundown Tours, agence Sri Lanka, circuits privés depuis 1992, chauffeur local",
    },
    contact: {
      title: "Contact Sundown Tours | Devis Sri Lanka gratuit",
      description: "Préparez un circuit privé Sri Lanka avec chauffeur. Indiquez dates et style; réponse sous un jour en général. Équipe depuis 1992. Demandez un devis.",
      keywords: "contact circuit Sri Lanka, devis gratuit, réserver chauffeur Sri Lanka",
    },
    tour7: {
      title: "Circuit Sri Lanka 7 jours privé | Wilpattu & Mirissa",
      description: "Circuit Sri Lanka 7 jours privé avec chauffeur : safari à Wilpattu, Sigiriya, Kandy, Ella et plage de Mirissa. Demandez un devis. Équipe depuis 1992.",
      keywords: "circuit Sri Lanka 7 jours, voyage Sri Lanka 7 jours, circuit privé avec chauffeur",
    },
    tour10: {
      title: "Circuit Sri Lanka 10 jours privé | Tour de l’île",
      description: "Circuit Sri Lanka 10 jours privé avec chauffeur : Wilpattu, Anuradhapura, Sigiriya, Kandy, Ella et plage de Mirissa. Chauffeur privé, hôtels 4 étoiles.",
      keywords: "circuit Sri Lanka 10 jours, voyage Sri Lanka 10 jours, circuit privé avec chauffeur",
    },
    tour8: {
      title: "Circuit Sri Lanka 8 jours privé | Yala & plage Mirissa",
      description: "Circuit Sri Lanka 8 jours privé avec chauffeur : Pidurangala, Sigiriya, Kandy, pays du thé, Ella, safari à Yala et Mirissa. Demandez un devis.",
      keywords: "circuit Sri Lanka 8 jours, voyage Sri Lanka 8 jours, circuit privé avec chauffeur",
    },
    tour6: {
      title: "Circuit Sri Lanka 6 jours privé | Yala & plage",
      description: "Circuit Sri Lanka 6 jours privé avec chauffeur : patrimoine culturel, hauts plateaux, safari à Yala et plage. Demandez un devis. Équipe depuis 1992.",
      keywords: "circuit Sri Lanka 6 jours, voyage Sri Lanka 6 jours, circuit privé avec chauffeur",
    },
    tour5: {
      title: "Circuit Sri Lanka 5 jours privé | Thé & côte sud",
      description: "Circuit Sri Lanka 5 jours privé avec chauffeur : Sigiriya, Kandy, pays du thé de Nuwara Eliya, Ella et côte sud. Demandez un devis. Équipe depuis 1992.",
      keywords: "circuit Sri Lanka 5 jours, voyage Sri Lanka 5 jours, circuit privé avec chauffeur",
    },
    tour4: {
      title: "Circuit Sri Lanka 4 jours privé | Kandy, Ella & Yala",
      description: "Circuit Sri Lanka 4 jours privé avec chauffeur : Kandy, Ella, safari à Yala et côte sud. Chauffeur privé, hôtels 4 étoiles. Demandez un devis.",
      keywords: "circuit Sri Lanka 4 jours, voyage Sri Lanka 4 jours, circuit privé avec chauffeur",
    },
    tour2ek: {
      title: "Circuit Sri Lanka 2 jours privé | Ella & Kandy",
      description: "Circuit Sri Lanka 2 jours privé avec chauffeur : Ella, Kandy et éléphants à Udawalawe, transfert aéroport. Demandez un devis. Équipe depuis 1992.",
      keywords: "circuit Sri Lanka 2 jours, voyage Sri Lanka 2 jours, circuit privé avec chauffeur",
    },
    tour2ey: {
      title: "Circuit Sri Lanka 2 jours privé | Ella & safari Yala",
      description: "Circuit Sri Lanka 2 jours privé avec chauffeur : collines d’Ella et safari en jeep à Yala, transfert aéroport. Demandez un devis. Équipe depuis 1992.",
      keywords: "circuit Sri Lanka 2 jours, voyage Sri Lanka 2 jours, circuit privé avec chauffeur",
    },
    ellaDay: {
      title: "Excursion Ella Sri Lanka avec chauffeur | Nine Arch",
      description: "Excursion Ella Sri Lanka avec chauffeur : Nine Arch Bridge, plantations de thé et trajet en train. Rythme flexible, groupe privé. Demandez un devis.",
      keywords: "excursion Ella Sri Lanka, Ella journée avec chauffeur, excursion privée Sri Lanka",
    },
    galleDay: {
      title: "Excursion Galle Sri Lanka avec chauffeur | Fort hollandais",
      description: "Excursion Galle Sri Lanka avec chauffeur : fort hollandais de Galle, vieille ville et côte sud. Rythme flexible, groupe privé. Demandez un devis.",
      keywords: "excursion Galle Sri Lanka, Galle journée avec chauffeur, excursion privée Sri Lanka",
    },
    kandyDay: {
      title: "Excursion Kandy Sri Lanka avec chauffeur | Temple de la Dent",
      description: "Excursion Kandy Sri Lanka avec chauffeur : temple de la Dent, lac de Kandy et fabrique de thé. Rythme flexible, groupe privé. Demandez un devis.",
      keywords: "excursion Kandy Sri Lanka, Kandy journée avec chauffeur, excursion privée Sri Lanka",
    },
    sigiriyaDay: {
      title: "Excursion Sigiriya Sri Lanka avec chauffeur | Rocher du Lion",
      description: "Excursion Sigiriya Sri Lanka avec chauffeur : Rocher du Lion, temple de Dambulla et villages. Rythme flexible, groupe privé. Demandez un devis.",
      keywords: "excursion Sigiriya Sri Lanka, Sigiriya journée avec chauffeur, excursion privée Sri Lanka",
    },
    destinations: {
      title: "Destinations Sri Lanka | Ella, Sigiriya, Yala",
      description: "Destinations pour circuits privés: Ella, Sigiriya, Yala, Kandy, Galle et Mirissa. Conseils pour itinéraires avec chauffeur. Demandez un devis.",
      keywords: "destinations Sri Lanka, Ella Sigiriya Yala, lieux circuit privé, Galle Mirissa",
    },
    guides: {
      title: "Guides voyage Sri Lanka | Conseils circuit privé",
      description: "Guides pratiques: meilleure période, conseils chauffeur privé et bases visa pour l Europe. Mieux préparer. Demandez un devis. Voyageurs d’Europe bienvenus.",
      keywords: "guide voyage Sri Lanka, meilleure période, chauffeur privé, visa Sri Lanka",
    },
    destElla: {
      title: "Ella Sri Lanka | Nine Arch Bridge & collines",
      description: "Préparez Ella: Nine Arch Bridge, Little Adams Peak et the pour une journée ou un séjour. Avec chauffeur. Demandez un devis. Équipe locale sur place.",
      keywords: "Ella Sri Lanka, Nine Arch Bridge, Little Adams Peak, tour privé Ella",
    },
    destSigiriya: {
      title: "Rocher du Lion Sigiriya | Guide avec chauffeur",
      description: "Sigiriya Lion Rock et Dambulla en journée privée ou circuit avec chauffeur. Conseils montée, timing et rythme. Demandez un devis. Chauffeur privé.",
      keywords: "Sigiriya Sri Lanka, Lion Rock, grottes Dambulla, tour privé Sigiriya",
    },
    destYala: {
      title: "Parc national de Yala | Safari privé conseils",
      description: "Safari jeep à Yala en circuit privé: chances leopard, horaires et lien avec Ella ou la côte. Demandez un devis pour vos dates. Demandez un devis.",
      keywords: "Yala parc national, safari Yala, leopard Sri Lanka, safari privé",
    },
    destKandy: {
      title: "Kandy Sri Lanka | Temple de la Dent guide",
      description: "Découvrir Kandy: Temple de la Dent, lac et porte des collines en circuit privé avec chauffeur. Conseils pratiques. Demandez un devis. Chauffeur privé.",
      keywords: "Kandy Sri Lanka, Temple de la Dent, tour privé Kandy, collines",
    },
    destGalle: {
      title: "Fort de Galle Sri Lanka | Côte sud privée",
      description: "Fort de Galle, phare et plages du sud en excursion ou circuit multi-jours avec chauffeur. Rythme calme. Demandez un devis. Équipe locale sur place.",
      keywords: "Fort de Galle, Galle Sri Lanka, côte sud privé, excursion Galle",
    },
    destMirissa: {
      title: "Mirissa Sri Lanka | Plage & saison baleines",
      description: "Mirissa: plage, saison d observation des baleines et lien avec Galle ou un séjour sud en circuit privé. Demandez un devis. Équipe locale sur place.",
      keywords: "Mirissa Sri Lanka, plage Mirissa, baleines Mirissa, côte sud tour",
    },
    guideBestTime: {
      title: "Meilleure période Sri Lanka | Guide saisons",
      description: "Quand partir à Sri Lanka: fenêtres sèches par côte et collines, mousson et routes adaptées. Demandez un devis pour vos dates. Équipe locale sur place.",
      keywords: "meilleure période Sri Lanka, météo Sri Lanka, mousson, saison sèche",
    },
    guidePrivateDriver: {
      title: "Chauffeur privé Sri Lanka | Guide pratique",
      description: "Ce qu inclut un chauffeur privé à Sri Lanka: véhicule, rythme, hôtels et usages des voyageurs européens. Demandez un devis. Accueil aéroport sur demande.",
      keywords: "chauffeur privé Sri Lanka, guide chauffeur, circuit avec chauffeur",
    },
    guideVisa: {
      title: "Visa & ETA Sri Lanka | Guide voyageurs Europe",
      description: "ETA et bases d entrée pour voyageurs européens avant un circuit privé. Notes pratiques, pas un conseil juridique. Demandez un devis. Sur mesure.",
      keywords: "visa Sri Lanka, ETA Sri Lanka, entrée Europe, documents voyage",
    },
    testimonials: {
      title: "Avis clients | Sundown Tours Sri Lanka",
      description: "Lisez de vrais avis sur nos circuits privés avec chauffeur à Sri Lanka, de voyageurs européens. Feedback live et TripAdvisor. Demandez un devis.",
      keywords: "avis Sundown Tours, avis circuit privé Sri Lanka, témoignages chauffeur",
    },
    cancellation: {
      title: "Politique d annulation | Sundown Tours",
      description: "Conditions d’annulation des circuits privés au Sri Lanka : annulation gratuite jusqu’à 1 jour avant le départ. Acompte, remboursement et changements.",
      keywords: "annulation circuit Sri Lanka, gratuit 1 jour avant, politique Sundown Tours",
    },
    restaurants: {
      title: "Ou manger à Sri Lanka | Côte & conseils tour",
      description: "Ou mangent les voyageurs en circuit privé: fruits de mer côte, riz et curry et Sundown Beach Restaurant à Waskaduwa. Demandez un devis gratuit.",
      keywords: "restaurants Sri Lanka, Sundown Beach Restaurant, manger en circuit",
    },
    marketNetherlands: {
      title: "Circuits Sri Lanka depuis les Pays-Bas",
      description: "Circuits privés pour voyageurs des Pays-Bas: avec chauffeur, jours flexibles, accueil aéroport. Depuis 1992. Demandez un devis. Planifiez en confiance.",
      keywords: "Sri Lanka Pays-Bas, circuit privé chauffeur, voyage depuis Hollande",
    },
    marketGermany: {
      title: "Circuits Sri Lanka depuis l Allemagne | chauffeur",
      description: "Circuits privés pour voyageurs d Allemagne: avec chauffeur, jours flexibles, équipe locale depuis 1992. Demandez un devis. Demandez un devis.",
      keywords: "Sri Lanka Allemagne, circuit privé chauffeur, voyage depuis Allemagne",
    },
    marketFrance: {
      title: "Circuit privé Sri Lanka depuis la France",
      description: "Circuits privés au Sri Lanka pour voyageurs de France : chauffeur local, rythme flexible, équipe depuis 1992. Demandez un devis gratuit dès maintenant.",
      keywords: "circuit Sri Lanka France, voyage privé chauffeur, tour depuis France",
    },
    marketItaly: {
      title: "Circuits Sri Lanka depuis l Italie | chauffeur",
      description: "Circuits privés pour voyageurs d Italie: avec chauffeur, itinéraires souples, équipe locale depuis 1992. Demandez un devis. Voyageurs d’Europe bienvenus.",
      keywords: "Sri Lanka Italie, circuit privé chauffeur, voyage depuis Italie",
    },
    marketSpain: {
      title: "Circuits Sri Lanka depuis l Espagne | chauffeur",
      description: "Circuits privés pour voyageurs d Espagne: avec chauffeur, jours flexibles, planification depuis 1992. Demandez un devis. Itinéraires sur mesure.",
      keywords: "Sri Lanka Espagne, circuit privé chauffeur, voyage depuis Espagne",
    },
    marketPoland: {
      title: "Circuits Sri Lanka depuis la Pologne | chauffeur",
      description: "Circuits privés pour voyageurs de Pologne: avec chauffeur, jours flexibles, équipe locale depuis 1992. Demandez un devis. Équipe locale sur place.",
      keywords: "Sri Lanka Pologne, circuit privé chauffeur, voyage depuis Pologne",
    },
    marketRussia: {
      title: "Circuits Sri Lanka depuis la Russie | chauffeur",
      description: "Circuits privés pour voyageurs de Russie: avec chauffeur, routes flexibles, équipe locale depuis 1992. Demandez un devis. Accueil aéroport sur demande.",
      keywords: "Sri Lanka Russie, circuit privé chauffeur, voyage depuis Russie",
    },
    marketUK: {
      title: "Circuits Sri Lanka depuis le Royaume-Uni",
      description: "Circuits privés pour voyageurs du Royaume-Uni: avec chauffeur, jours flexibles, équipe locale depuis 1992. Demandez un devis. Demandez un devis.",
      keywords: "Sri Lanka UK, circuit privé chauffeur, voyage depuis Royaume-Uni",
    },
    marketAustraliaNZ: {
      title: "Circuit Sri Lanka depuis l'Australie et la Nouvelle Zélande",
      description: "Circuit privé au Sri Lanka depuis l'Australie et la Nouvelle Zélande : chauffeur guide, ETA gratuite, vols depuis Melbourne et Sydney. Devis gratuit.",
      keywords: "circuit Sri Lanka depuis Australie, Sri Lanka Nouvelle Zélande, chauffeur privé Sri Lanka",
    },
  },
  it: {
    home: {
      title: "Tour privato Sri Lanka con autista | 5-10 giorni",
      description: "Tour privati Sri Lanka con autista per viaggiatori europei. Itinerari da 5 a 10 giorni con autista locale. Team dal 1992. Richiedi un preventivo.",
      keywords: "tour privato Sri Lanka, autista privato, itinerario Sri Lanka",
    },
    tours: {
      title: "Tour Sri Lanka privati con autista | 4 a 10 giorni",
      description: "Tour privati in Sri Lanka con autista da 4 a 10 giorni: cultura, safari e mare. Su misura, senza pullman di gruppo. Richiedi un preventivo gratuito.",
      keywords: "tour Sri Lanka, tour Sri Lanka 7 giorni, viaggio privato Sri Lanka con autista, tour 10 giorni Sri Lanka",
    },
    services: {
      title: "Autista privato e servizi tour | Sri Lanka",
      description: "Tour con autista, vacanze su misura ed escursioni giornaliere in Sri Lanka. Ritmo flessibile, meet aeroporto. Dal 1992. Richiedi un preventivo.",
      keywords: "autista Sri Lanka, tour su misura, escursione giornaliera, servizio privato",
    },
    about: {
      title: "Chi siamo | Sundown Tours dal 1992",
      description: "Sundown Tours organizza tour privati con autista in Sri Lanka dal 1992. Team locale per ospiti europei. Richiedi un preventivo gratuito oggi.",
      keywords: "Sundown Tours, operatore Sri Lanka, tour privati dal 1992, autista locale",
    },
    contact: {
      title: "Contatti Sundown Tours | Preventivo Sri Lanka",
      description: "Pianifica un tour privato Sri Lanka con autista. Invia date e stile; rispondiamo di solito entro un giorno. Team dal 1992. Richiedi un preventivo.",
      keywords: "contatto tour Sri Lanka, preventivo gratuito, prenotare autista Sri Lanka",
    },
    tour7: {
      title: "Tour Sri Lanka 7 giorni privato | Wilpattu e Mirissa",
      description: "Tour Sri Lanka 7 giorni privato con autista: safari a Wilpattu, Sigiriya, Kandy, Ella e spiaggia di Mirissa. Richiedi un preventivo. Team dal 1992.",
      keywords: "tour Sri Lanka 7 giorni, viaggio Sri Lanka 7 giorni, tour privato con autista",
    },
    tour10: {
      title: "Tour Sri Lanka 10 giorni privato | Giro dell’isola",
      description: "Tour Sri Lanka 10 giorni privato con autista: Wilpattu, Anuradhapura, Sigiriya, Kandy, Ella e spiaggia di Mirissa. Richiedi un preventivo. Team dal 1992.",
      keywords: "tour Sri Lanka 10 giorni, viaggio Sri Lanka 10 giorni, tour privato con autista",
    },
    tour8: {
      title: "Tour Sri Lanka 8 giorni privato | Yala e spiaggia Mirissa",
      description: "Tour Sri Lanka 8 giorni privato con autista: Pidurangala, Sigiriya, Kandy, piantagioni di tè, Ella, safari a Yala e Mirissa. Richiedi un preventivo.",
      keywords: "tour Sri Lanka 8 giorni, viaggio Sri Lanka 8 giorni, tour privato con autista",
    },
    tour6: {
      title: "Tour Sri Lanka 6 giorni privato | Yala e spiaggia",
      description: "Tour Sri Lanka 6 giorni privato con autista: patrimonio culturale, altopiani, safari a Yala e spiaggia. Richiedi un preventivo. Team dal 1992.",
      keywords: "tour Sri Lanka 6 giorni, viaggio Sri Lanka 6 giorni, tour privato con autista",
    },
    tour5: {
      title: "Tour Sri Lanka 5 giorni privato | Tè e costa",
      description: "Tour Sri Lanka 5 giorni privato con autista: Sigiriya, Kandy, zona del tè di Nuwara Eliya, Ella e costa sud. Richiedi un preventivo. Team dal 1992.",
      keywords: "tour Sri Lanka 5 giorni, viaggio Sri Lanka 5 giorni, tour privato con autista",
    },
    tour4: {
      title: "Tour Sri Lanka 4 giorni privato | Kandy, Ella & Yala",
      description: "Tour Sri Lanka 4 giorni privato con autista: Kandy, Ella, safari a Yala e costa sud. Autista privato, hotel 4 stelle. Richiedi un preventivo.",
      keywords: "tour Sri Lanka 4 giorni, viaggio Sri Lanka 4 giorni, tour privato con autista",
    },
    tour2ek: {
      title: "Tour Sri Lanka 2 giorni privato | Ella & Kandy",
      description: "Tour Sri Lanka 2 giorni privato con autista: Ella, Kandy ed elefanti a Udawalawe, transfer aeroporto. Hotel 4 stelle incluso. Richiedi un preventivo.",
      keywords: "tour Sri Lanka 2 giorni, viaggio Sri Lanka 2 giorni, tour privato con autista",
    },
    tour2ey: {
      title: "Tour Sri Lanka 2 giorni privato | Ella & safari Yala",
      description: "Tour Sri Lanka 2 giorni privato con autista: colline di Ella e safari in jeep a Yala, transfer aeroporto. Richiedi un preventivo. Team dal 1992.",
      keywords: "tour Sri Lanka 2 giorni, viaggio Sri Lanka 2 giorni, tour privato con autista",
    },
    ellaDay: {
      title: "Escursione Ella Sri Lanka con autista | Nine Arch",
      description: "Escursione Ella Sri Lanka con autista: Nine Arch Bridge, piantagioni di tè e viaggio in treno. Ritmo flessibile, gruppo privato. Richiedi un preventivo.",
      keywords: "escursione Ella Sri Lanka, Ella in giornata con autista, tour privato Sri Lanka",
    },
    galleDay: {
      title: "Escursione Galle Sri Lanka con autista | Forte olandese",
      description: "Escursione Galle Sri Lanka con autista: forte di Galle, centro storico e costa sud. Ritmo flessibile, gruppo privato. Richiedi un preventivo.",
      keywords: "escursione Galle Sri Lanka, Galle in giornata con autista, tour privato Sri Lanka",
    },
    kandyDay: {
      title: "Escursione Kandy Sri Lanka con autista | Tempio del Dente",
      description: "Escursione Kandy Sri Lanka con autista: tempio del Dente, lago di Kandy e fabbrica di tè. Ritmo flessibile, gruppo privato. Richiedi un preventivo.",
      keywords: "escursione Kandy Sri Lanka, Kandy in giornata con autista, tour privato Sri Lanka",
    },
    sigiriyaDay: {
      title: "Escursione Sigiriya Sri Lanka con autista | Roccia del Leone",
      description: "Escursione Sigiriya Sri Lanka con autista: Roccia del Leone, tempio di Dambulla e villaggi. Ritmo flessibile, gruppo privato. Richiedi un preventivo.",
      keywords: "escursione Sigiriya Sri Lanka, Sigiriya in giornata con autista, tour privato Sri Lanka",
    },
    destinations: {
      title: "Destinazioni Sri Lanka | Ella, Sigiriya, Yala",
      description: "Destinazioni per tour privati: Ella, Sigiriya, Yala, Kandy, Galle e Mirissa. Consigli per itinerari con autista. Richiedi un preventivo. Dal 1992.",
      keywords: "destinazioni Sri Lanka, Ella Sigiriya Yala, luoghi tour privato, Galle Mirissa",
    },
    guides: {
      title: "Guide di viaggio Sri Lanka | Consigli tour privato",
      description: "Guide pratiche: periodo migliore, consigli sull autista privato e basi visto per l Europa. Pianifica meglio. Richiedi un preventivo. Itinerari su misura.",
      keywords: "guida viaggio Sri Lanka, periodo migliore, autista privato, visto Sri Lanka",
    },
    destElla: {
      title: "Ella Sri Lanka | Nine Arch Bridge e colline",
      description: "Pianifica Ella: Nine Arch Bridge, Little Adams Peak e piantagioni di tè per una giornata o un soggiorno con autista. Richiedi un preventivo gratis.",
      keywords: "Ella Sri Lanka, Nine Arch Bridge, Little Adams Peak, tour privato Ella",
    },
    destSigiriya: {
      title: "Sigiriya Sri Lanka | Lion Rock e Dambulla",
      description: "Sigiriya Lion Rock e Dambulla in giornata privata o tour con autista. Consigli salita, timing e ritmo. Richiedi un preventivo. Team locale sul posto.",
      keywords: "Sigiriya Sri Lanka, Lion Rock, grotte Dambulla, tour privato Sigiriya",
    },
    destYala: {
      title: "Parco nazionale di Yala | Safari privato tips",
      description: "Safari jeep a Yala in tour privato: chance leopardo, orari gate e abbinamento con Ella o costa. Richiedi un preventivo per le date. Pianifica con fiducia.",
      keywords: "Yala parco nazionale, safari Yala, leopardo Sri Lanka, safari privato",
    },
    destKandy: {
      title: "Kandy Sri Lanka | Tempio del Dente guida",
      description: "Scopri Kandy: Tempio del Dente, lago e porta alle colline in tour privati con autista. Consigli pratici. Richiedi un preventivo. Pianifica con fiducia.",
      keywords: "Kandy Sri Lanka, Tempio del Dente, tour privato Kandy, colline",
    },
    destGalle: {
      title: "Forte di Galle Sri Lanka | Costa sud privata",
      description: "Forte di Galle, faro e spiagge del sud in escursione o circuito multi-giorno con autista. Ritmo calmo. Richiedi un preventivo. Team locale sul posto.",
      keywords: "Forte di Galle, Galle Sri Lanka, costa sud privata, escursione Galle",
    },
    destMirissa: {
      title: "Mirissa Sri Lanka | Spiaggia e stagione balene",
      description: "Mirissa: spiaggia, stagione whale watching e collegamento con Galle o soggiorno sud in tour privato. Richiedi un preventivo. Viaggiatori europei benvenuti.",
      keywords: "Mirissa Sri Lanka, spiaggia Mirissa, balene Mirissa, costa sud tour",
    },
    guideBestTime: {
      title: "Periodo migliore Sri Lanka | Guida alle stagioni",
      description: "Quando visitare Sri Lanka: finestre secche per costa e colline, monsone e percorsi adattati. Richiedi un preventivo per le date. Ritmo privato flessibile.",
      keywords: "periodo migliore Sri Lanka, clima Sri Lanka, monsone, stagione secca",
    },
    guidePrivateDriver: {
      title: "Autista privato Sri Lanka | Guida pratica",
      description: "Cosa include un autista privato in Sri Lanka: veicolo, ritmo, hotel e abitudini degli ospiti europei. Richiedi un preventivo. Pianifica con fiducia.",
      keywords: "autista privato Sri Lanka, guida chauffeur, tour con autista",
    },
    guideVisa: {
      title: "Visto ed ETA Sri Lanka | Guida viaggiatori Europa",
      description: "ETA e basi di ingresso per viaggiatori europei prima di un tour privato. Note pratiche, non consulenza legale. Richiedi un preventivo. Team locale.",
      keywords: "visto Sri Lanka, ETA Sri Lanka, ingresso Europa, documenti viaggio",
    },
    testimonials: {
      title: "Recensioni ospiti | Sundown Tours Sri Lanka",
      description: "Leggi recensioni reali sui nostri tour privati con autista in Sri Lanka da viaggiatori europei. Feedback live e TripAdvisor. Richiedi un preventivo.",
      keywords: "recensioni Sundown Tours, recensioni tour privato Sri Lanka, testimonianze",
    },
    cancellation: {
      title: "Politica di cancellazione | Sundown Tours",
      description: "Termini di cancellazione per tour privati in Sri Lanka: cancellazione gratuita fino a 1 giorno prima della partenza. Acconto, rimborso e modifiche.",
      keywords: "cancellazione tour Sri Lanka, gratuita 1 giorno prima, policy Sundown Tours",
    },
    restaurants: {
      title: "Dove mangiare in Sri Lanka | Costa e tour tips",
      description: "Dove mangiano i viaggiatori in tour privato: frutti di mare in costa, riso e curry, più Sundown Beach Restaurant a Waskaduwa. Richiedi un preventivo.",
      keywords: "ristoranti Sri Lanka, Sundown Beach Restaurant, mangiare in tour",
    },
    marketNetherlands: {
      title: "Tour Sri Lanka dai Paesi Bassi | con autista",
      description: "Tour privati per viaggiatori dai Paesi Bassi: con autista, giorni flessibili, meet aeroporto. Dal 1992. Richiedi un preventivo. Richiedi un preventivo.",
      keywords: "Sri Lanka Paesi Bassi, tour privato autista, viaggio dall Olanda",
    },
    marketGermany: {
      title: "Tour Sri Lanka dalla Germania | con autista",
      description: "Tour privati per viaggiatori dalla Germania: con autista, giorni flessibili, team locale dal 1992. Richiedi un preventivo gratuito. Team locale sul posto.",
      keywords: "Sri Lanka Germania, tour privato autista, viaggio dalla Germania",
    },
    marketFrance: {
      title: "Tour Sri Lanka dalla Francia | con autista",
      description: "Tour privati per viaggiatori dalla Francia: con autista, ritmo flessibile, team locale dal 1992. Richiedi un preventivo gratuito. Team locale.",
      keywords: "Sri Lanka Francia, tour privato autista, viaggio dalla Francia",
    },
    marketItaly: {
      title: "Tour privato Sri Lanka dall’Italia | autista",
      description: "Tour privati Sri Lanka per viaggiatori dall’Italia: con autista, itinerari flessibili, team locale dal 1992. Richiedi un preventivo. Pianifica con fiducia.",
      keywords: "tour Sri Lanka dall’Italia, autista privato, viaggio Sri Lanka",
    },
    marketSpain: {
      title: "Tour Sri Lanka dalla Spagna | con autista",
      description: "Tour privati per viaggiatori dalla Spagna: con autista, giorni flessibili, pianificazione dal 1992. Richiedi un preventivo gratuito. Itinerari su misura.",
      keywords: "Sri Lanka Spagna, tour privato autista, viaggio dalla Spagna",
    },
    marketPoland: {
      title: "Tour Sri Lanka dalla Polonia | con autista",
      description: "Tour privati per viaggiatori dalla Polonia: con autista, giorni flessibili, team locale dal 1992. Richiedi un preventivo gratuito. Itinerari su misura.",
      keywords: "Sri Lanka Polonia, tour privato autista, viaggio dalla Polonia",
    },
    marketRussia: {
      title: "Tour Sri Lanka dalla Russia | con autista",
      description: "Tour privati per viaggiatori dalla Russia: con autista, percorsi flessibili, team locale dal 1992. Richiedi un preventivo gratuito. Itinerari su misura.",
      keywords: "Sri Lanka Russia, tour privato autista, viaggio dalla Russia",
    },
    marketUK: {
      title: "Tour Sri Lanka dal Regno Unito | con autista",
      description: "Tour privati per viaggiatori dal Regno Unito: con autista, giorni flessibili, team locale dal 1992. Richiedi un preventivo gratuito. Pianifica con fiducia.",
      keywords: "Sri Lanka UK, tour privato autista, viaggio dal Regno Unito",
    },
    marketAustraliaNZ: {
      title: "Tour Sri Lanka da Australia e Nuova Zelanda | Autista",
      description: "Tour privato in Sri Lanka da Australia e Nuova Zelanda: autista guida, ETA gratuita, voli da Melbourne e Sydney. Prenota direttamente, preventivo gratuito.",
      keywords: "tour Sri Lanka da Australia, Sri Lanka Nuova Zelanda, autista privato Sri Lanka",
    },
  },
  es: {
    home: {
      title: "Circuito privado Sri Lanka con chofer | 5-10 días",
      description: "Circuitos privados Sri Lanka con chofer para viajeros europeos. Rutas de 5 a 10 días con conductor local. Equipo desde 1992. Pide un presupuesto.",
      keywords: "circuito privado Sri Lanka, chofer privado, viaje Sri Lanka",
    },
    tours: {
      title: "Circuitos privados Sri Lanka con chofer | 4 a 10 días",
      description: "Circuitos privados por Sri Lanka con chofer de 4 a 10 días: cultura, safari y playa. A medida, sin autobús de grupo. Pide un presupuesto gratuito.",
      keywords: "circuito Sri Lanka, viaje a Sri Lanka 7 días, tour privado Sri Lanka con chofer, circuito 10 días Sri Lanka",
    },
    services: {
      title: "Chofer privado y servicios de tour | Sri Lanka",
      description: "Circuitos con chofer, vacaciones a medida y excursiones de un día en Sri Lanka. Ritmo flexible, meet aeropuerto. Desde 1992. Pide un presupuesto.",
      keywords: "chofer Sri Lanka, circuito a medida, excursión de un día, servicio privado",
    },
    about: {
      title: "Sobre Sundown Tours | Privados desde 1992",
      description: "Sundown Tours organiza circuitos privados con chofer en Sri Lanka desde 1992. Equipo local para viajeros europeos. Pide un presupuesto gratis hoy.",
      keywords: "Sundown Tours, circuitos privados Sri Lanka, chofer desde 1992",
    },
    contact: {
      title: "Contacto Sundown Tours | Presupuesto Sri Lanka",
      description: "Planifica un circuito privado Sri Lanka con chofer. Envía fechas y estilo; respondemos casi siempre en un día. Desde 1992. Pide un presupuesto.",
      keywords: "contacto Sri Lanka, presupuesto circuito privado, chofer",
    },
    tour7: {
      title: "Circuito Sri Lanka 7 días privado | Wilpattu y Mirissa",
      description: "Viaje Sri Lanka 7 días privado con chofer: safari en Wilpattu, Sigiriya, Kandy, Ella y playa de Mirissa. Pide un presupuesto. Equipo desde 1992.",
      keywords: "circuito Sri Lanka 7 días, viaje a Sri Lanka 7 días, tour privado con chofer",
    },
    tour10: {
      title: "Circuito Sri Lanka 10 días privado | Vuelta a la isla",
      description: "Viaje Sri Lanka 10 días privado con chofer: Wilpattu, Anuradhapura, Sigiriya, Kandy, Ella y playa de Mirissa. Pide un presupuesto. Equipo desde 1992.",
      keywords: "circuito Sri Lanka 10 días, viaje a Sri Lanka 10 días, tour privado con chofer",
    },
    tour8: {
      title: "Circuito Sri Lanka 8 días privado | Yala y playa Mirissa",
      description: "Viaje Sri Lanka 8 días privado con chofer: Pidurangala, Sigiriya, Kandy, plantaciones de té, Ella, safari en Yala y Mirissa. Pide un presupuesto.",
      keywords: "circuito Sri Lanka 8 días, viaje a Sri Lanka 8 días, tour privado con chofer",
    },
    tour6: {
      title: "Circuito Sri Lanka 6 días privado | Yala y playa",
      description: "Viaje Sri Lanka 6 días privado con chofer: patrimonio cultural, tierras altas, safari en Yala y playa. Pide un presupuesto. Equipo desde 1992.",
      keywords: "circuito Sri Lanka 6 días, viaje a Sri Lanka 6 días, tour privado con chofer",
    },
    tour5: {
      title: "Circuito Sri Lanka 5 días privado | Té y costa",
      description: "Viaje Sri Lanka 5 días privado con chofer: Sigiriya, Kandy, región del té de Nuwara Eliya, Ella y costa sur. Pide un presupuesto. Equipo desde 1992.",
      keywords: "circuito Sri Lanka 5 días, viaje a Sri Lanka 5 días, tour privado con chofer",
    },
    tour4: {
      title: "Circuito Sri Lanka 4 días privado | Kandy, Ella y Yala",
      description: "Viaje Sri Lanka 4 días privado con chofer: Kandy, Ella, safari en Yala y costa sur. Chofer privado, hoteles 4 estrellas. Pide un presupuesto.",
      keywords: "circuito Sri Lanka 4 días, viaje a Sri Lanka 4 días, tour privado con chofer",
    },
    tour2ek: {
      title: "Circuito Sri Lanka 2 días privado | Ella y Kandy",
      description: "Viaje Sri Lanka 2 días privado con chofer: Ella, Kandy y elefantes en Udawalawe, traslado al aeropuerto. Pide un presupuesto. Equipo desde 1992.",
      keywords: "circuito Sri Lanka 2 días, viaje a Sri Lanka 2 días, tour privado con chofer",
    },
    tour2ey: {
      title: "Circuito Sri Lanka 2 días privado | Ella y safari Yala",
      description: "Viaje Sri Lanka 2 días privado con chofer: colinas de Ella y safari en jeep en Yala, traslado al aeropuerto. Pide un presupuesto. Equipo desde 1992.",
      keywords: "circuito Sri Lanka 2 días, viaje a Sri Lanka 2 días, tour privado con chofer",
    },
    ellaDay: {
      title: "Excursión Ella Sri Lanka con chofer | Nine Arch",
      description: "Excursión Ella Sri Lanka con chofer: Nine Arch Bridge, plantaciones de té y viaje en tren. Ritmo flexible, grupo privado. Pide un presupuesto.",
      keywords: "excursión Ella Sri Lanka, Ella en un día con chofer, tour privado Sri Lanka",
    },
    galleDay: {
      title: "Excursión Galle Sri Lanka con chofer | Fuerte holandés",
      description: "Excursión Galle Sri Lanka con chofer: fuerte holandés de Galle, casco antiguo y costa sur. Ritmo flexible, grupo privado. Pide un presupuesto.",
      keywords: "excursión Galle Sri Lanka, Galle en un día con chofer, tour privado Sri Lanka",
    },
    kandyDay: {
      title: "Excursión Kandy Sri Lanka con chofer | Templo del Diente",
      description: "Excursión Kandy Sri Lanka con chofer: templo del Diente, lago de Kandy y plantación de té. Ritmo flexible, grupo privado. Pide un presupuesto.",
      keywords: "excursión Kandy Sri Lanka, Kandy en un día con chofer, tour privado Sri Lanka",
    },
    sigiriyaDay: {
      title: "Excursión Sigiriya Sri Lanka con chofer | Roca del León",
      description: "Excursión Sigiriya Sri Lanka con chofer: Roca del León, templo de Dambulla y aldeas. Ritmo flexible, grupo privado. Pide un presupuesto. Equipo desde 1992.",
      keywords: "excursión Sigiriya Sri Lanka, Sigiriya en un día con chofer, tour privado Sri Lanka",
    },
    destinations: {
      title: "Destinos Sri Lanka | Ella, Sigiriya, Yala, Galle",
      description: "Destinos para circuitos privados en Sri Lanka: Ella, Sigiriya, Yala, Kandy, Galle y Mirissa. Consejos para rutas con chofer. Pide un presupuesto.",
      keywords: "destinos Sri Lanka, Ella Sigiriya Yala, lugares circuito privado, Galle Mirissa",
    },
    guides: {
      title: "Guías de viaje Sri Lanka | Consejos tour privado",
      description: "Guías prácticas: mejor época, consejos de chofer privado y bases de visado para Europa. Planifica mejor. Pide un presupuesto. Rutas a medida.",
      keywords: "guías Sri Lanka, mejor época, chofer privado, visado ETA",
    },
    destElla: {
      title: "Ella Sri Lanka | Nine Arch Bridge y colinas",
      description: "Planifica Ella: Nine Arch Bridge, Little Adams Peak y te para un día o varios. Con chofer. Pide un presupuesto gratis hoy. Equipo local in situ.",
      keywords: "Ella Sri Lanka, Nine Arch Bridge, Little Adams Peak, tour privado Ella",
    },
    destSigiriya: {
      title: "Sigiriya Sri Lanka | Lion Rock y Dambulla",
      description: "Sigiriya Lion Rock y Dambulla en día privado o circuito con chofer. Consejos de subida, timing y ritmo. Pide un presupuesto. Meet aeropuerto bajo pedido.",
      keywords: "Sigiriya Sri Lanka, Lion Rock, cuevas Dambulla, tour privado Sigiriya",
    },
    destYala: {
      title: "Parque nacional Yala | Safari privado tips",
      description: "Safari jeep en Yala en circuito privado: chances de leopardo, horarios y enlace con Ella o costa. Pide un presupuesto para tus fechas. Chofer privado.",
      keywords: "Yala parque nacional, safari Yala, leopardo Sri Lanka, safari privado",
    },
    destKandy: {
      title: "Kandy Sri Lanka | Templo del Diente guía",
      description: "Descubre Kandy: Templo del Diente, lago y puerta a las colinas en circuitos privados con chofer. Consejos prácticos. Pide un presupuesto. A medida.",
      keywords: "Kandy Sri Lanka, Templo del Diente, tour privado Kandy, colinas",
    },
    destGalle: {
      title: "Fuerte de Galle Sri Lanka | Costa sur privada",
      description: "Fuerte de Galle, faro y playas del sur en excursión o circuito de varios días con chofer. Ritmo calmado. Pide un presupuesto. Planifica con confianza.",
      keywords: "Fuerte de Galle, Galle Sri Lanka, costa sur privada, excursión Galle",
    },
    destMirissa: {
      title: "Mirissa Sri Lanka | Playa y temporada de ballenas",
      description: "Mirissa: playa, temporada de ballenas y enlace con Galle o estancia sur en circuito privado. Pide un presupuesto gratis. Pide un presupuesto.",
      keywords: "Mirissa Sri Lanka, playa Mirissa, ballenas Mirissa, costa sur tour",
    },
    guideBestTime: {
      title: "Mejor época Sri Lanka | Guía de temporadas",
      description: "Cuando visitar Sri Lanka: ventanas secas por costa y colinas, monzón y rutas adaptadas. Pide un presupuesto para tus fechas. Pide un presupuesto.",
      keywords: "mejor época Sri Lanka, clima Sri Lanka, monzón, temporada seca",
    },
    guidePrivateDriver: {
      title: "Chofer privado Sri Lanka | Guía práctica",
      description: "Que incluye un chofer privado en Sri Lanka: vehículo, ritmo, hoteles y hábitos de viajeros europeos. Pide un presupuesto gratis. Chofer privado.",
      keywords: "chofer privado Sri Lanka, guía chauffeur, circuito con chofer",
    },
    guideVisa: {
      title: "Visado y ETA Sri Lanka | Guía viajeros Europa",
      description: "ETA y bases de entrada para viajeros europeos antes de un circuito privado. Notas prácticas, no asesoría legal. Pide un presupuesto. Chofer privado.",
      keywords: "visado Sri Lanka, ETA Sri Lanka, entrada Europa, documentos viaje",
    },
    testimonials: {
      title: "Opiniones de huéspedes | Sundown Tours",
      description: "Lee opiniones reales de nuestros circuitos privados con chofer en Sri Lanka de viajeros europeos. Feedback live y TripAdvisor. Pide un presupuesto.",
      keywords: "opiniones Sundown Tours, reviews circuito privado Sri Lanka, testimonios",
    },
    cancellation: {
      title: "Política de cancelación | Sundown Tours",
      description: "Condiciones de cancelación de tours privados en Sri Lanka: cancelación gratuita hasta 1 día antes del inicio. Depósito, reembolso y cambios explicados.",
      keywords: "cancelación tour Sri Lanka, gratis 1 día antes, política Sundown Tours",
    },
    restaurants: {
      title: "Dónde comer en Sri Lanka | Costa y tips de tour",
      description: "Dónde comen los viajeros en circuito privado: mariscos en costa, arroz con curry, más Sundown Beach Restaurant en Waskaduwa. Pide un presupuesto.",
      keywords: "restaurantes Sri Lanka, Sundown Beach Restaurant, comer en circuito",
    },
    marketNetherlands: {
      title: "Viajes Sri Lanka desde Países Bajos | chofer",
      description: "Circuitos privados para viajeros de Países Bajos: con chofer, días flexibles, meet aeropuerto. Desde 1992. Pide un presupuesto. Planifica con confianza.",
      keywords: "Sri Lanka Países Bajos, circuito privado chofer, viaje desde Holanda",
    },
    marketGermany: {
      title: "Viajes Sri Lanka desde Alemania | con chofer",
      description: "Circuitos privados para viajeros de Alemania: con chofer, días flexibles, equipo local desde 1992. Pide un presupuesto gratis. Chofer privado.",
      keywords: "Sri Lanka Alemania, circuito privado chofer, viaje desde Alemania",
    },
    marketFrance: {
      title: "Viajes Sri Lanka desde Francia | con chofer",
      description: "Circuitos privados para viajeros de Francia: con chofer, ritmo flexible, equipo local desde 1992. Pide un presupuesto gratis. Rutas a medida.",
      keywords: "Sri Lanka Francia, circuito privado chofer, viaje desde Francia",
    },
    marketItaly: {
      title: "Viajes Sri Lanka desde Italia | con chofer",
      description: "Circuitos privados para viajeros de Italia: con chofer, rutas flexibles, equipo local desde 1992. Pide un presupuesto gratis. Rutas a medida.",
      keywords: "Sri Lanka Italia, circuito privado chofer, viaje desde Italia",
    },
    marketSpain: {
      title: "Circuito privado Sri Lanka desde España",
      description: "Circuitos privados Sri Lanka para viajeros de España: con chofer, días flexibles, equipo local desde 1992. Pide un presupuesto. Ritmo privado flexible.",
      keywords: "viaje Sri Lanka España, circuito privado chofer, desde España",
    },
    marketPoland: {
      title: "Viajes Sri Lanka desde Polonia | con chofer",
      description: "Circuitos privados para viajeros de Polonia: con chofer, días flexibles, equipo local desde 1992. Pide un presupuesto gratis. Planifica con confianza.",
      keywords: "Sri Lanka Polonia, circuito privado chofer, viaje desde Polonia",
    },
    marketRussia: {
      title: "Viajes Sri Lanka desde Rusia | con chofer",
      description: "Circuitos privados para viajeros de Rusia: con chofer, rutas flexibles, equipo local desde 1992. Pide un presupuesto gratis. Chofer privado.",
      keywords: "Sri Lanka Rusia, circuito privado chofer, viaje desde Rusia",
    },
    marketUK: {
      title: "Viajes Sri Lanka desde el Reino Unido | chofer",
      description: "Circuitos privados para viajeros del Reino Unido: con chofer, días flexibles, equipo local desde 1992. Pide un presupuesto. Planifica con confianza.",
      keywords: "Sri Lanka UK, circuito privado chofer, viaje desde Reino Unido",
    },
    marketAustraliaNZ: {
      title: "Viaje a Sri Lanka desde Australia y Nueva Zelanda",
      description: "Circuito privado por Sri Lanka desde Australia y Nueva Zelanda: chofer guía, ETA gratuita, vuelos desde Melbourne y Sydney. Presupuesto gratis.",
      keywords: "viaje Sri Lanka desde Australia, Sri Lanka Nueva Zelanda, chofer privado Sri Lanka",
    },
  },
  pl: {
    home: {
      title: "Wycieczka prywatna Sri Lanka z kierowcą | 5-10 dni",
      description: "Prywatne wycieczki Sri Lanka z kierowcą dla podróżnych z Europy. Trasy 5-10 dni z lokalnym kierowcą. Zespół od 1992. Zapytaj o bezpłatną ofertę.",
      keywords: "wycieczka prywatna Sri Lanka, z kierowcą, objazd Sri Lanka",
    },
    tours: {
      title: "Sri Lanka wycieczki prywatne z kierowcą | 4 do 10 dni",
      description: "Prywatne wycieczki po Sri Lance z kierowcą od 4 do 10 dni: kultura, safari i plaża. Indywidualnie, bez autokaru grupowego. Zapytaj o bezpłatną wycenę.",
      keywords: "Sri Lanka wycieczka, Sri Lanka 7 dni, wycieczka objazdowa Sri Lanka, prywatna wycieczka Sri Lanka z kierowcą",
    },
    services: {
      title: "Prywatny kierowca i usługi tour | Sri Lanka",
      description: "Prywatne wycieczki z kierowcą, urlopy na miarę i jednodniowe trasy po Sri Lance. Elastyczne tempo, odbiór na lotnisku. Zapytaj o bezpłatną ofertę.",
      keywords: "kierowca Sri Lanka, wycieczka na miarę, jednodniowa wycieczka, usługa prywatna",
    },
    about: {
      title: "O Sundown Tours | Prywatne wycieczki od 1992",
      description: "Sundown Tours planuje prywatne wycieczki z kierowcą na Sri Lance od 1992. Lokalny zespół dla gości z Europy. Zapytaj o bezpłatna ofertę. Na miarę.",
      keywords: "Sundown Tours, operator Sri Lanka, wycieczki prywatne od 1992, lokalny kierowca",
    },
    contact: {
      title: "Kontakt Sundown Tours | Oferta Sri Lanka",
      description: "Zaplanuj prywatna wycieczkę Sri Lanka z kierowcą. Podaj daty i styl; odpowiadamy zwykle w ciągu dnia. Od 1992. Zapytaj o ofertę. Planuj ze spokojem.",
      keywords: "kontakt tour Sri Lanka, bezpłatna oferta, rezerwacja kierowcy Sri Lanka",
    },
    tour7: {
      title: "Wycieczka objazdowa Sri Lanka 7 dni | Wilpattu i Mirissa",
      description: "Sri Lanka 7 dni, wycieczka objazdowa z kierowcą: safari w Wilpattu, Sigiriya, Kandy, Ella i plaża Mirissa. Hotele 4 gwiazdki. Zapytaj o ofertę.",
      keywords: "Sri Lanka 7 dni, wycieczka Sri Lanka 7 dni, objazd Sri Lanki z kierowcą",
    },
    tour10: {
      title: "Wycieczka objazdowa Sri Lanka 10 dni | Cała wyspa",
      description: "Sri Lanka 10 dni, wycieczka objazdowa z kierowcą: Wilpattu, Anuradhapura, Sigiriya, Kandy, Ella i plaża Mirissa. Hotele 4 gwiazdki. Zapytaj o ofertę.",
      keywords: "Sri Lanka 10 dni, wycieczka Sri Lanka 10 dni, objazd Sri Lanki z kierowcą",
    },
    tour8: {
      title: "Wycieczka objazdowa Sri Lanka 8 dni | Yala i plaża Mirissa",
      description: "Sri Lanka 8 dni, wycieczka objazdowa z kierowcą: Pidurangala, Sigiriya, Kandy, plantacje herbaty, Ella, safari w Yala i Mirissa. Zapytaj o ofertę.",
      keywords: "Sri Lanka 8 dni, wycieczka Sri Lanka 8 dni, objazd Sri Lanki z kierowcą",
    },
    tour6: {
      title: "Wycieczka objazdowa Sri Lanka 6 dni | Safari Yala i plaża",
      description: "Sri Lanka 6 dni, wycieczka objazdowa z kierowcą: dziedzictwo kulturowe, góry, safari w Yala i plaża. Hotele 4 gwiazdki. Zapytaj o ofertę. Zespół od 1992.",
      keywords: "Sri Lanka 6 dni, wycieczka Sri Lanka 6 dni, objazd Sri Lanki z kierowcą",
    },
    tour5: {
      title: "Wycieczka objazdowa Sri Lanka 5 dni | Herbata i wybrzeże",
      description: "Sri Lanka 5 dni, wycieczka objazdowa z kierowcą: Sigiriya, Kandy, kraina herbaty Nuwara Eliya, Ella i południowe wybrzeże. Zapytaj o ofertę.",
      keywords: "Sri Lanka 5 dni, wycieczka Sri Lanka 5 dni, objazd Sri Lanki z kierowcą",
    },
    tour4: {
      title: "Wycieczka objazdowa Sri Lanka 4 dni | Kandy, Ella i Yala",
      description: "Sri Lanka 4 dni, wycieczka objazdowa z kierowcą: Kandy, Ella, safari w Yala i południowe wybrzeże. Hotele 4 gwiazdki. Zapytaj o ofertę. Zespół od 1992.",
      keywords: "Sri Lanka 4 dni, wycieczka Sri Lanka 4 dni, objazd Sri Lanki z kierowcą",
    },
    tour2ek: {
      title: "Sri Lanka 2 dni wycieczka prywatna | Ella i Kandy",
      description: "Sri Lanka 2 dni, prywatna wycieczka z kierowcą: Ella, Kandy i słonie w Udawalawe, transfer z lotniska. Hotele 4 gwiazdki. Zapytaj o ofertę. Zespół od 1992.",
      keywords: "Sri Lanka 2 dni, wycieczka Sri Lanka 2 dni, objazd Sri Lanki z kierowcą",
    },
    tour2ey: {
      title: "Sri Lanka 2 dni wycieczka prywatna | Ella i safari Yala",
      description: "Sri Lanka 2 dni, prywatna wycieczka z kierowcą: wzgórza Elli i safari jeepem w Yala, transfer z lotniska. Hotele 4 gwiazdki. Zapytaj o ofertę.",
      keywords: "Sri Lanka 2 dni, wycieczka Sri Lanka 2 dni, objazd Sri Lanki z kierowcą",
    },
    ellaDay: {
      title: "Wycieczka Ella Sri Lanka z kierowcą | Nine Arch",
      description: "Wycieczka Ella Sri Lanka z kierowcą: Nine Arch Bridge, plantacje herbaty i przejazd pociągiem. Elastyczny plan, tylko Twoja grupa. Zapytaj o ofertę.",
      keywords: "wycieczka Ella Sri Lanka, Ella jednodniowa z kierowcą, prywatna wycieczka Sri Lanka",
    },
    galleDay: {
      title: "Wycieczka Galle Sri Lanka z kierowcą | Fort holenderski",
      description: "Wycieczka Galle Sri Lanka z kierowcą: fort Galle, stare miasto i południowe wybrzeże. Elastyczny plan, tylko Twoja grupa. Zapytaj o ofertę. Zespół od 1992.",
      keywords: "wycieczka Galle Sri Lanka, Galle jednodniowa z kierowcą, prywatna wycieczka Sri Lanka",
    },
    kandyDay: {
      title: "Wycieczka Kandy Sri Lanka z kierowcą | Świątynia Zęba",
      description: "Wycieczka Kandy Sri Lanka z kierowcą: Świątynia Zęba, jezioro Kandy i fabryka herbaty. Elastyczny plan, tylko Twoja grupa. Zapytaj o ofertę.",
      keywords: "wycieczka Kandy Sri Lanka, Kandy jednodniowa z kierowcą, prywatna wycieczka Sri Lanka",
    },
    sigiriyaDay: {
      title: "Wycieczka Sigiriya Sri Lanka z kierowcą | Lwia Skała",
      description: "Wycieczka Sigiriya Sri Lanka z kierowcą: Lwia Skała, świątynia w Dambulli i wioski. Elastyczny plan, tylko Twoja grupa. Zapytaj o ofertę. Zespół od 1992.",
      keywords: "wycieczka Sigiriya Sri Lanka, Sigiriya jednodniowa z kierowcą, prywatna wycieczka Sri Lanka",
    },
    destinations: {
      title: "Destynacje Sri Lanka | Ella, Sigiriya, Yala",
      description: "Miejsca na prywatne wycieczki: Ella, Sigiriya, Yala, Kandy, Galle i Mirissa. Wskazówki do tras z kierowcą. Zapytaj o ofertę. Prywatny kierowca.",
      keywords: "destynacje Sri Lanka, Ella Sigiriya Yala, miejsca wycieczki prywatnej, Galle Mirissa",
    },
    guides: {
      title: "Przewodniki Sri Lanka | Wskazówki wycieczki prywatnej",
      description: "Praktyczne przewodniki: najlepszy czas, wskazówki o prywatnym kierowcy i podstawy wiz dla Europy. Zapytaj o bezpłatna ofertę. Zapytaj o ofertę.",
      keywords: "przewodnik Sri Lanka, najlepszy czas, prywatny kierowca, wiza Sri Lanka",
    },
    destElla: {
      title: "Ella Sri Lanka | Nine Arch Bridge i wzgórza",
      description: "Zaplanuj Elle: Nine Arch Bridge, Little Adams Peak i herbata na dzień lub kilka dni. z kierowcą. Zapytaj o bezpłatna ofertę. Zapytaj o ofertę.",
      keywords: "Ella Sri Lanka, Nine Arch Bridge, Little Adams Peak, wycieczka prywatna Ella",
    },
    destSigiriya: {
      title: "Sigiriya Sri Lanka | Lion Rock i Dambulla",
      description: "Sigiriya Lion Rock i Dambulla w prywatnym dniu lub objazdzie z kierowcą. Wskazówki wejścia, timing i tempo. Zapytaj o ofertę. Lokalny zespół na miejscu.",
      keywords: "Sigiriya Sri Lanka, Lion Rock, jaskinie Dambulla, wycieczka prywatna Sigiriya",
    },
    destYala: {
      title: "Park narodowy Yala | Wskazówki prywatnego safari",
      description: "Jeep safari w Yala na wycieczce prywatnej: szanse na lamparta, godziny bram i połączenie z Ella lub wybrzeżem. Zapytaj o ofertę. Planuj ze spokojem.",
      keywords: "Yala park narodowy, safari Yala, lampart Sri Lanka, prywatne safari",
    },
    destKandy: {
      title: "Kandy Sri Lanka | Świątynia Zebu przewodnik",
      description: "Odkryj Kandy: Świątynia Zęba, jezioro i wrota wzgórz na prywatnych objazdach Sri Lanki z kierowcą. Praktyczne wskazówki. Zapytaj o ofertę już dziś.",
      keywords: "Kandy Sri Lanka, Świątynia Zebu, wycieczka prywatna Kandy, wzgórza",
    },
    destGalle: {
      title: "Fort Galle Sri Lanka | Południowe wybrzeże",
      description: "Fort Galle, latarnia i plazze południa w jednodniowce lub wielodniowym objazdzie z kierowcą. Spokojne tempo. Zapytaj o ofertę. Trasy na miarę.",
      keywords: "Fort Galle, Galle Sri Lanka, południe prywatnie, wycieczka Galle",
    },
    destMirissa: {
      title: "Mirissa Sri Lanka | Plaża i sezon wielorybów",
      description: "Mirissa: plaża, sezon whale watching i połączenie z Galle lub pobytem na południu. z kierowcą. Zapytaj o bezpłatna ofertę. Elastyczne prywatne tempo.",
      keywords: "Mirissa Sri Lanka, plaża Mirissa, wieloryby Mirissa, południe tour",
    },
    guideBestTime: {
      title: "Najlepszy czas na Sri Lanke | Przewodnik sezonów",
      description: "Kiedy jechać na Sri Lanke: okna suche wg wybrzeża i wzgórz, monsun i trasy dopasowane. Zapytaj o ofertę na Twoje daty. Lokalny zespół na miejscu.",
      keywords: "najlepszy czas Sri Lanka, pogoda Sri Lanka, monsun, pora sucha",
    },
    guidePrivateDriver: {
      title: "Prywatny kierowca Sri Lanka | Praktyczny przewodnik",
      description: "Co obejmuje prywatny kierowca na Sri Lance: auto, tempo, hotele i typowe nawyki gości z Europy. Zapytaj o bezpłatna ofertę. Meet na lotnisku na życzenie.",
      keywords: "prywatny kierowca Sri Lanka, przewodnik chauffeur, wycieczka z kierowcą",
    },
    guideVisa: {
      title: "Wiza i ETA Sri Lanka | Przewodnik dla Europy",
      description: "ETA i podstawy wjazdu dla podróżnych z Europy przed wycieczka prywatna. Wskazówki praktyczne, nie porada prawna. Zapytaj o ofertę. Na miarę.",
      keywords: "wiza Sri Lanka, ETA Sri Lanka, wjazd Europa, dokumenty podróży",
    },
    testimonials: {
      title: "Opinie gości | Sundown Tours Sri Lanka",
      description: "Przeczytaj prawdziwe opinie o naszych prywatnych wycieczkach z kierowcą na Sri Lance od gości z Europy. Live feedback i TripAdvisor. Zapytaj o ofertę.",
      keywords: "opinie Sundown Tours, recenzje wycieczki prywatnej Sri Lanka, testimoniale",
    },
    cancellation: {
      title: "Polityka anulowania | Sundown Tours Sri Lanka",
      description: "Zasady anulowania prywatnych wycieczek po Sri Lance: bezpłatne odwołanie do 1 dnia przed rozpoczęciem. Zaliczka, zwrot i zmiany jasno wyjaśnione.",
      keywords: "anulowanie wycieczki Sri Lanka, darmowe 1 dzień przed, polityka Sundown Tours",
    },
    restaurants: {
      title: "Gdzie jeść na Sri Lance | Wybrzeże i tipy tour",
      description: "Gdzie jedzą podróżni na wycieczce prywatnej: owoce morza na wybrzeżu, ryż z curry oraz Sundown Beach Restaurant w Waskaduwa. Zapytaj o ofertę.",
      keywords: "restauracje Sri Lanka, Sundown Beach Restaurant, jedzenie na wycieczce",
    },
    marketNetherlands: {
      title: "Wycieczki Sri Lanka z Holandii | z kierowcą",
      description: "Prywatne wycieczki dla podróżnych z Holandii: z kierowcą, elastyczne dni, meet na lotnisku. Od 1992. Zapytaj o ofertę. Lokalny zespół na miejscu.",
      keywords: "Sri Lanka Holandia, wycieczka prywatna z kierowcą, podróż z Holandii",
    },
    marketGermany: {
      title: "Wycieczki Sri Lanka z Niemiec | z kierowcą",
      description: "Prywatne wycieczki dla podróżnych z Niemiec: z kierowcą, elastyczne dni, lokalny zespół od 1992. Zapytaj o bezpłatna ofertę. Zapytaj o ofertę.",
      keywords: "Sri Lanka Niemcy, wycieczka prywatna z kierowcą, podróż z Niemiec",
    },
    marketFrance: {
      title: "Wycieczki Sri Lanka z Francji | z kierowcą",
      description: "Prywatne wycieczki dla podróżnych z Francji: z kierowcą, elastyczne tempo, lokalny zespół od 1992. Zapytaj o bezpłatna ofertę. Elastyczne prywatne tempo.",
      keywords: "Sri Lanka Francja, wycieczka prywatna z kierowcą, podróż z Francji",
    },
    marketItaly: {
      title: "Wycieczki Sri Lanka z Włoch | z kierowcą",
      description: "Prywatne wycieczki dla podróżnych z Włoch: z kierowcą, elastyczne trasy, lokalny zespół od 1992. Zapytaj o bezpłatna ofertę. Meet na lotnisku na życzenie.",
      keywords: "Sri Lanka Włochy, wycieczka prywatna z kierowcą, podróż z Włoch",
    },
    marketSpain: {
      title: "Wycieczki Sri Lanka z Hiszpanii | z kierowcą",
      description: "Prywatne wycieczki dla podróżnych z Hiszpanii: z kierowcą, elastyczne dni, planowanie od 1992. Zapytaj o bezpłatna ofertę. Lokalny zespół na miejscu.",
      keywords: "Sri Lanka Hiszpania, wycieczka prywatna z kierowcą, podróż z Hiszpanii",
    },
    marketPoland: {
      title: "Prywatna wycieczka Sri Lanka z Polski | kierowca",
      description: "Prywatne wycieczki Sri Lanka dla podróżnych z Polski: z kierowcą, elastyczne dni, lokalny zespół od 1992. Zapytaj o ofertę. Goście z Europy mile widziani.",
      keywords: "wycieczka Sri Lanka Polska, prywatna wycieczka z kierowcą, z Polski",
    },
    marketRussia: {
      title: "Wycieczki Sri Lanka z Rosji | z kierowcą",
      description: "Prywatne wycieczki dla podróżnych z Rosji: z kierowcą, elastyczne trasy, lokalny zespół od 1992. Zapytaj o bezpłatna ofertę. Goście z Europy mile widziani.",
      keywords: "Sri Lanka Rosja, wycieczka prywatna z kierowcą, podróż z Rosji",
    },
    marketUK: {
      title: "Wycieczki Sri Lanka z UK | z kierowcą",
      description: "Prywatne wycieczki dla podróżnych z UK: z kierowcą, elastyczne dni, lokalny zespół od 1992. Zapytaj o bezpłatna ofertę dzisiaj. Zapytaj o ofertę.",
      keywords: "Sri Lanka UK, wycieczka prywatna z kierowcą, podróż z Wielkiej Brytanii",
    },
    marketAustraliaNZ: {
      title: "Wycieczka na Sri Lankę z Australii i Nowej Zelandii",
      description: "Prywatna wycieczka po Sri Lance z Australii i Nowej Zelandii: kierowca przewodnik, bezpłatna ETA, loty z Melbourne i Sydney. Bezpłatna wycena.",
      keywords: "wycieczka Sri Lanka z Australii, Sri Lanka Nowa Zelandia, prywatny kierowca Sri Lanka",
    },
  },
  ru: {
    home: {
      title: "Частный тур Шри Ланка с водителем | 5-10 дней",
      description: "Частные туры по Шри Ланке с водителем для путешественников из Европы. Маршруты на 5-10 дней. Команда с 1992 года. Запросите бесплатный расчет.",
      keywords: "частный тур Шри Ланка, с водителем, маршруты 5-10 дней, chauffeur Шри Ланка",
    },
    tours: {
      title: "Частные туры по Шри Ланке с водителем | 4 до 10 дней",
      description: "Частные туры по Шри Ланке с водителем на 4 до 10 дней: культура, сафари и пляж. Индивидуально, без групповых автобусов. Запросите бесплатный расчет.",
      keywords: "тур по Шри Ланке, тур Шри Ланка 7 дней, индивидуальный тур по Шри Ланке с водителем, тур 10 дней Шри Ланка",
    },
    services: {
      title: "Частный водитель и туруслуги | Шри Ланка",
      description: "Туры с водителем, индивидуальные поездки и однодневные экскурсии по Шри Ланке. Гибкий темп, встреча в аэропорту. Запросите расчет. Гости из Европы желанны.",
      keywords: "водитель Шри Ланка, индивидуальный тур, однодневная экскурсия, частный сервис",
    },
    about: {
      title: "О Sundown Tours | Частные туры с 1992",
      description: "Sundown Tours организует частные туры с водителем по Шри Ланке с 1992 года. Местная команда для гостей из Европы. Запросите расчет. Гибкий частный темп.",
      keywords: "Sundown Tours, туроператор Шри Ланка, частные туры с 1992, местный водитель",
    },
    contact: {
      title: "Контакты Sundown Tours | Расчет тура Шри Ланка",
      description: "Спланируйте частный тур по Шри-Ланке с водителем. Укажите даты и стиль отдыха — отвечаем обычно в течение дня. С 1992 года. Запросите расчёт.",
      keywords: "контакт тур Шри Ланка, бесплатный расчет, заказать водителя Шри Ланка",
    },
    tour7: {
      title: "Индивидуальный тур по Шри Ланке на 7 дней | Вилпатту и Яла",
      description: "Индивидуальный тур по Шри Ланке на 7 дней с водителем: сафари в Вилпатту, Сигирия, Канди, Элла и пляж Мирисса. Запросите расчет. Команда с 1992 года.",
      keywords: "тур по Шри Ланке 7 дней, Шри Ланка 7 дней с водителем, индивидуальный тур Шри Ланка",
    },
    tour10: {
      title: "Индивидуальный тур по Шри Ланке на 10 дней | Весь остров",
      description: "Индивидуальный тур по Шри Ланке на 10 дней с водителем: Вилпатту, Анурадхапура, Сигирия, Канди, Элла и пляж Мирисса. Отели 4 звезды. Запросите расчет.",
      keywords: "тур по Шри Ланке 10 дней, Шри Ланка 10 дней с водителем, индивидуальный тур Шри Ланка",
    },
    tour8: {
      title: "Индивидуальный тур по Шри Ланке на 8 дней | Яла и Мирисса",
      description: "Индивидуальный тур по Шри Ланке на 8 дней с водителем: Пидурангала, Сигирия, Канди, чайные плантации, Элла, сафари в Яле и Мирисса. Запросите расчет.",
      keywords: "тур по Шри Ланке 8 дней, Шри Ланка 8 дней с водителем, индивидуальный тур Шри Ланка",
    },
    tour6: {
      title: "Индивидуальный тур по Шри Ланке на 6 дней | Яла и пляж",
      description: "Индивидуальный тур по Шри Ланке на 6 дней с водителем: культурное наследие, горы, сафари в Яле и пляж. Отели 4 звезды. Запросите расчет. С 1992 года.",
      keywords: "тур по Шри Ланке 6 дней, Шри Ланка 6 дней с водителем, индивидуальный тур Шри Ланка",
    },
    tour5: {
      title: "Индивидуальный тур по Шри Ланке на 5 дней | Чай и побережье",
      description: "Индивидуальный тур по Шри Ланке на 5 дней с водителем: Сигирия, Канди, чайный край Нувара Элия, Элла и южное побережье. Отели 4 звезды. Запросите расчет.",
      keywords: "тур по Шри Ланке 5 дней, Шри Ланка 5 дней с водителем, индивидуальный тур Шри Ланка",
    },
    tour4: {
      title: "Индивидуальный тур по Шри Ланке на 4 дня | Канди, Элла, Яла",
      description: "Индивидуальный тур по Шри Ланке на 4 дня с водителем: Канди, Элла, сафари в Яле и южное побережье. Отели 4 звезды. Запросите расчет. Команда с 1992 года.",
      keywords: "тур по Шри Ланке 4 дней, Шри Ланка 4 дней с водителем, индивидуальный тур Шри Ланка",
    },
    tour2ek: {
      title: "Тур по Шри Ланке на 2 дня с водителем | Элла и Канди",
      description: "Тур по Шри Ланке на 2 дня с личным водителем: Элла, Канди и слоны в Удавалаве, трансфер из аэропорта. Запросите расчет. Команда с 1992 года.",
      keywords: "тур по Шри Ланке 2 дней, Шри Ланка 2 дней с водителем, индивидуальный тур Шри Ланка",
    },
    tour2ey: {
      title: "Тур по Шри Ланке на 2 дня с водителем | Элла и сафари Яла",
      description: "Тур по Шри Ланке на 2 дня с личным водителем: холмы Эллы и джип сафари в Яле, трансфер из аэропорта. Отели 4 звезды. Запросите расчет. Команда с 1992 года.",
      keywords: "тур по Шри Ланке 2 дней, Шри Ланка 2 дней с водителем, индивидуальный тур Шри Ланка",
    },
    ellaDay: {
      title: "Экскурсия Элла Шри Ланка с водителем | Nine Arch",
      description: "Экскурсия Элла Шри Ланка с водителем: мост Девять арок, чайные плантации и поездка на поезде. Гибкий план, только ваша группа. Запросите расчет.",
      keywords: "экскурсия Элла Шри Ланка, Элла за один день, индивидуальная экскурсия Шри Ланка",
    },
    galleDay: {
      title: "Экскурсия Галле Шри Ланка с водителем | Голландский форт",
      description: "Экскурсия Галле Шри Ланка с водителем: форт Галле, старый город и южное побережье. Гибкий план, только ваша группа. Запросите расчет. Команда с 1992 года.",
      keywords: "экскурсия Галле Шри Ланка, Галле за один день, индивидуальная экскурсия Шри Ланка",
    },
    kandyDay: {
      title: "Экскурсия Канди Шри Ланка с водителем | Храм Зуба",
      description: "Экскурсия Канди Шри Ланка с водителем: Храм Зуба, озеро Канди и чайная фабрика. Гибкий план, только ваша группа. Запросите расчет. Команда с 1992 года.",
      keywords: "экскурсия Канди Шри Ланка, Канди за один день, индивидуальная экскурсия Шри Ланка",
    },
    sigiriyaDay: {
      title: "Экскурсия Сигирия Шри Ланка с водителем | Львиная скала",
      description: "Экскурсия Сигирия Шри Ланка с водителем: Львиная скала, пещерный храм Дамбулла и деревни. Гибкий план, только ваша группа. Запросите расчет.",
      keywords: "экскурсия Сигирия Шри Ланка, Сигирия за один день, индивидуальная экскурсия Шри Ланка",
    },
    destinations: {
      title: "Направления Шри Ланка | Элла, Сигирия, Яла",
      description: "Места для частных туров: Элла, Сигирия, Яла, Канди, Галле и Мирисса. Советы для маршрутов с водителем. Запросите расчет. Местная команда на месте.",
      keywords: "направления Шри Ланка, Элла Сигирия Яла, места частного тура, Галле Мирисса",
    },
    guides: {
      title: "Гиды по Шри Ланке | Советы для частного тура",
      description: "Практические гиды: лучшее время, советы по частному водителю и основы визы для Европы. Планируйте лучше. Запросите расчет. Планируйте спокойно.",
      keywords: "гид Шри Ланка, лучшее время, частный водитель, виза Шри Ланка",
    },
    destElla: {
      title: "Элла Шри Ланка | Nine Arch Bridge и холмы",
      description: "Спланируйте Эллу: Nine Arch Bridge, Little Adams Peak и чай на день или несколько. С водителем. Запросите бесплатный расчет. Гости из Европы желанны.",
      keywords: "Элла Шри Ланка, Nine Arch Bridge, Little Adams Peak, частный тур Элла",
    },
    destSigiriya: {
      title: "Сигирия Шри Ланка | Lion Rock и Дамбулла",
      description: "Сигирия Lion Rock и Дамбулла в частный день или тур с водителем. Советы подъема, тайминг и темп. Запросите расчет. Местная команда на месте.",
      keywords: "Сигирия Шри Ланка, Lion Rock, пещеры Дамбулла, частный тур Сигирия",
    },
    destYala: {
      title: "Национальный парк Яла | Советы частного сафари",
      description: "Джип-сафари в Яла на частном туре: шансы увидеть леопарда, время ворот и связка с Эллой или побережьем. Запросите расчет. Гибкий частный темп.",
      keywords: "Яла национальный парк, сафари Яла, леопард Шри Ланка, частное сафари",
    },
    destKandy: {
      title: "Канди Шри Ланка | Храм Зуба гид",
      description: "Откройте Канди: Храм Зуба, озеро и вход в холмы на частных турах с водителем. Практические советы. Запросите расчет. Местная команда на месте.",
      keywords: "Канди Шри Ланка, Храм Зуба, частный тур Канди, холмы",
    },
    destGalle: {
      title: "Форт Галле Шри Ланка | Южное побережье",
      description: "Форт Галле, маяк и пляжи юга в однодневке или многодневном туре с водителем. Спокойный темп. Запросите расчет. Встреча в аэропорту по запросу.",
      keywords: "Форт Галле, Галле Шри Ланка, юг частно, экскурсия Галле",
    },
    destMirissa: {
      title: "Мирисса Шри Ланка | Пляж и сезон китов",
      description: "Мирисса: пляж, сезон наблюдения за китами и связь с Галле или отдыхом на юге. С водителем. Запросите бесплатный расчет. Гости из Европы желанны.",
      keywords: "Мирисса Шри Ланка, пляж Мирисса, киты Мирисса, юг тур",
    },
    guideBestTime: {
      title: "Лучшее время на Шри Ланке | Сезонный гид",
      description: "Когда ехать на Шри Ланку: сухие окна по побережью и холмам, муссон и смена маршрутов. Запросите расчет на ваши даты. Локальная команда с 1992 года.",
      keywords: "лучшее время Шри Ланка, погода Шри Ланка, муссон, сухой сезон",
    },
    guidePrivateDriver: {
      title: "Частный водитель Шри Ланка | Практический гид",
      description: "Что включает частный водитель на Шри Ланке: авто, темп, отели и привычки гостей из Европы. Запросите бесплатный расчет. Местная команда на месте.",
      keywords: "частный водитель Шри Ланка, гид chauffeur, тур с водителем",
    },
    guideVisa: {
      title: "Виза и ETA Шри Ланка | Гид для Европы",
      description: "ETA и основы въезда для путешественников из Европы перед частным туром. Практические заметки, не юрконсультация. Запросите расчет. Планируйте спокойно.",
      keywords: "виза Шри Ланка, ETA Шри Ланка, въезд Европа, документы поездки",
    },
    testimonials: {
      title: "Отзывы гостей | Sundown Tours Шри Ланка",
      description: "Читайте реальные отзывы о наших частных турах с водителем по Шри Ланке от гостей из Европы. Live feedback и TripAdvisor. Запросите расчет. Под вас.",
      keywords: "отзывы Sundown Tours, отзывы частный тур Шри Ланка, testimonials",
    },
    cancellation: {
      title: "Политика отмены | Sundown Tours Шри Ланка",
      description: "Условия отмены частных туров по Шри Ланке: бесплатная отмена не позднее чем за 1 день до начала. Депозит, возврат и изменения понятно объяснены.",
      keywords: "отмена тура Шри Ланка, бесплатно за 1 день, политика Sundown Tours",
    },
    restaurants: {
      title: "Где есть на Шри Ланке | Побережье и советы тура",
      description: "Где едят путешественники в частном туре: морепродукты на побережье, рис с карри и Sundown Beach Restaurant в Васкадуве. Запросите расчёт тура.",
      keywords: "рестораны Шри Ланка, Sundown Beach Restaurant, еда в туре",
    },
    marketNetherlands: {
      title: "Туры Шри Ланка из Нидерландов | с водителем",
      description: "Частные туры для путешественников из Нидерландов: с водителем, гибкие дни, встреча в аэропорту. С 1992. Запросите расчет. Гости из Европы желанны.",
      keywords: "Шри Ланка Нидерланды, частный тур с водителем, из Голландии",
    },
    marketGermany: {
      title: "Туры Шри Ланка из Германии | с водителем",
      description: "Частные туры для путешественников из Германии: с водителем, гибкие дни, местная команда с 1992. Запросите бесплатный расчет. Местная команда на месте.",
      keywords: "Шри Ланка Германия, частный тур с водителем, из Германии",
    },
    marketFrance: {
      title: "Туры Шри Ланка из Франции | с водителем",
      description: "Частные туры для путешественников из Франции: с водителем, гибкий темп, местная команда с 1992. Запросите бесплатный расчет. Гибкий частный темп.",
      keywords: "Шри Ланка Франция, частный тур с водителем, из Франции",
    },
    marketItaly: {
      title: "Туры Шри Ланка из Италии | с водителем",
      description: "Частные туры для путешественников из Италии: с водителем, гибкие маршруты, местная команда с 1992. Запросите бесплатный расчет. Гости из Европы желанны.",
      keywords: "Шри Ланка Италия, частный тур с водителем, из Италии",
    },
    marketSpain: {
      title: "Туры Шри Ланка из Испании | с водителем",
      description: "Частные туры для путешественников из Испании: с водителем, гибкие дни, планирование с 1992. Запросите бесплатный расчет. Гибкий частный темп.",
      keywords: "Шри Ланка Испания, частный тур с водителем, из Испании",
    },
    marketPoland: {
      title: "Туры Шри Ланка из Польши | с водителем",
      description: "Частные туры для путешественников из Польши: с водителем, гибкие дни, местная команда с 1992. Запросите бесплатный расчет. Гости из Европы желанны.",
      keywords: "Шри Ланка Польша, частный тур с водителем, из Польши",
    },
    marketRussia: {
      title: "Частный тур Шри Ланка из России | с водителем",
      description: "Частные туры по Шри Ланке для путешественников из России: с водителем, гибкие маршруты, команда с 1992. Запросите расчет. Планируйте спокойно.",
      keywords: "тур Шри Ланка Россия, частный тур с водителем, из России",
    },
    marketUK: {
      title: "Туры Шри Ланка из Великобритании | водитель",
      description: "Частные туры для путешественников из UK: с водителем, гибкие дни, местная команда с 1992. Запросите бесплатный расчет. Встреча в аэропорту по запросу.",
      keywords: "Шри Ланка UK, частный тур с водителем, из Великобритании",
    },
    marketAustraliaNZ: {
      title: "Тур на Шри Ланку из Австралии и Новой Зеландии",
      description: "Частный тур по Шри Ланке для путешественников из Австралии и Новой Зеландии: водитель гид, бесплатная ETA, рейсы из Мельбурна и Сиднея. Расчет бесплатно.",
      keywords: "тур Шри Ланка из Австралии, Шри Ланка Новая Зеландия, частный водитель Шри Ланка",
    },
  },
  nl: {
    home: {
      title: "Privé rondreis Sri Lanka met chauffeur | 5-10 dagen",
      description: "Privé rondreizen Sri Lanka met chauffeur voor Europese reizigers. Routes van 5 tot 10 dagen. Team sinds 1992. Vraag vandaag een gratis offerte.",
      keywords: "privé rondreis Sri Lanka, rondreis met chauffeur, Sri Lanka vakantie",
    },
    tours: {
      title: "Privé rondreizen Sri Lanka met chauffeur | 4 tot 10 dagen",
      description: "Privé rondreizen door Sri Lanka met chauffeur van 4 tot 10 dagen: cultuur, safari en strand. Op maat, geen groepsbus. Vraag een gratis offerte aan.",
      keywords: "rondreis Sri Lanka, rondreis Sri Lanka 7 dagen, privé rondreis Sri Lanka met chauffeur, Sri Lanka 10 dagen",
    },
    services: {
      title: "Privéchauffeur & tourservices | Sri Lanka",
      description: "Rondreizen met chauffeur, vakanties op maat en dagtrips op Sri Lanka. Flexibel tempo, meet op de luchthaven. Sinds 1992. Vraag een offerte..",
      keywords: "privéchauffeur Sri Lanka, rondreis met chauffeur, dagtrips",
    },
    about: {
      title: "Over Sundown Tours | Privé sinds 1992",
      description: "Sundown Tours plant privé rondreizen met chauffeur op Sri Lanka sinds 1992. Lokaal team voor Europese gasten. Vraag een gratis offerte. Routes op maat.",
      keywords: "Sundown Tours, Sri Lanka operator, privé tours sinds 1992, lokale chauffeur",
    },
    contact: {
      title: "Contact Sundown Tours | Offerte Sri Lanka",
      description: "Plan een privé rondreis Sri Lanka met chauffeur. Stuur data en stijl; we antwoorden meestal binnen een dag. Sinds 1992. Vraag een offerte. Privechauffeur.",
      keywords: "contact tour Sri Lanka, gratis offerte, chauffeur Sri Lanka boeken",
    },
    tour7: {
      title: "Rondreis Sri Lanka 7 dagen privé | Wilpattu & Mirissa",
      description: "Rondreis Sri Lanka 7 dagen privé met chauffeur: safari in Wilpattu, Sigiriya, Kandy, Ella en strand van Mirissa. Vraag een offerte aan. Team sinds 1992.",
      keywords: "rondreis Sri Lanka 7 dagen, Sri Lanka 7 dagen met chauffeur, privé rondreis",
    },
    tour10: {
      title: "Rondreis Sri Lanka 10 dagen privé | Rondje eiland",
      description: "Rondreis Sri Lanka 10 dagen privé met chauffeur: Wilpattu, Anuradhapura, Sigiriya, Kandy, Ella en strand van Mirissa. Vraag een offerte aan.",
      keywords: "rondreis Sri Lanka 10 dagen, Sri Lanka 10 dagen met chauffeur, privé rondreis",
    },
    tour8: {
      title: "Rondreis Sri Lanka 8 dagen privé | Yala & Mirissa strand",
      description: "Rondreis Sri Lanka 8 dagen privé met chauffeur: Pidurangala, Sigiriya, Kandy, theeland, Ella, safari in Yala en Mirissa. Vraag een offerte aan.",
      keywords: "rondreis Sri Lanka 8 dagen, Sri Lanka 8 dagen met chauffeur, privé rondreis",
    },
    tour6: {
      title: "Rondreis Sri Lanka 6 dagen privé | Yala safari & strand",
      description: "Rondreis Sri Lanka 6 dagen privé met chauffeur: cultureel erfgoed, hoogland, safari in Yala en strand. Vraag een offerte aan. Team sinds 1992.",
      keywords: "rondreis Sri Lanka 6 dagen, Sri Lanka 6 dagen met chauffeur, privé rondreis",
    },
    tour5: {
      title: "Rondreis Sri Lanka 5 dagen privé | Thee & kust",
      description: "Rondreis Sri Lanka 5 dagen privé met chauffeur: Sigiriya, Kandy, theeland Nuwara Eliya, Ella en zuidkust. Vraag een offerte aan. Team sinds 1992.",
      keywords: "rondreis Sri Lanka 5 dagen, Sri Lanka 5 dagen met chauffeur, privé rondreis",
    },
    tour4: {
      title: "Rondreis Sri Lanka 4 dagen privé | Kandy, Ella & Yala",
      description: "Rondreis Sri Lanka 4 dagen privé met chauffeur: Kandy, Ella, safari in Yala en zuidkust. Privéchauffeur, 4 sterrenhotels. Vraag een offerte aan.",
      keywords: "rondreis Sri Lanka 4 dagen, Sri Lanka 4 dagen met chauffeur, privé rondreis",
    },
    tour2ek: {
      title: "Rondreis Sri Lanka 2 dagen privé | Ella & Kandy",
      description: "Rondreis Sri Lanka 2 dagen privé met chauffeur: Ella, Kandy en olifanten in Udawalawe, vliegveldtransfer. Vraag een offerte aan. Team sinds 1992.",
      keywords: "rondreis Sri Lanka 2 dagen, Sri Lanka 2 dagen met chauffeur, privé rondreis",
    },
    tour2ey: {
      title: "Rondreis Sri Lanka 2 dagen privé | Ella & Yala safari",
      description: "Rondreis Sri Lanka 2 dagen privé met chauffeur: heuvels van Ella en jeepsafari in Yala, vliegveldtransfer. Vraag een offerte aan. Team sinds 1992.",
      keywords: "rondreis Sri Lanka 2 dagen, Sri Lanka 2 dagen met chauffeur, privé rondreis",
    },
    ellaDay: {
      title: "Dagtocht Ella Sri Lanka met chauffeur | Nine Arch",
      description: "Dagtocht Ella Sri Lanka met chauffeur: Nine Arch Bridge, theeplantages en een treinrit. Flexibel tempo, alleen uw groep. Vraag een offerte aan.",
      keywords: "dagtocht Ella Sri Lanka, Ella dagtour met chauffeur, privétour Sri Lanka",
    },
    galleDay: {
      title: "Dagtocht Galle Sri Lanka met chauffeur | Hollands fort",
      description: "Dagtocht Galle Sri Lanka met chauffeur: fort van Galle, oude stad en zuidkust. Flexibel tempo, alleen uw groep. Vraag een offerte aan. Team sinds 1992.",
      keywords: "dagtocht Galle Sri Lanka, Galle dagtour met chauffeur, privétour Sri Lanka",
    },
    kandyDay: {
      title: "Dagtocht Kandy Sri Lanka met chauffeur | Tandtempel",
      description: "Dagtocht Kandy Sri Lanka met chauffeur: Tandtempel, meer van Kandy en een theeplantage. Flexibel tempo, alleen uw groep. Vraag een offerte aan.",
      keywords: "dagtocht Kandy Sri Lanka, Kandy dagtour met chauffeur, privétour Sri Lanka",
    },
    sigiriyaDay: {
      title: "Dagtocht Sigiriya Sri Lanka met chauffeur | Leeuwenrots",
      description: "Dagtocht Sigiriya Sri Lanka met chauffeur: Leeuwenrots, grottempel van Dambulla en dorpen. Flexibel tempo, alleen uw groep. Vraag een offerte aan.",
      keywords: "dagtocht Sigiriya Sri Lanka, Sigiriya dagtour met chauffeur, privétour Sri Lanka",
    },
    destinations: {
      title: "Bestemmingen Sri Lanka | Ella, Sigiriya, Yala",
      description: "Bestemmingen voor privé tours: Ella, Sigiriya, Yala, Kandy, Galle en Mirissa. Tips voor routes met chauffeur. Vraag een offerte. Luchthavenmeet op verzoek.",
      keywords: "bestemmingen Sri Lanka, Ella Sigiriya Yala, privé tour plekken, Galle Mirissa",
    },
    guides: {
      title: "Reisgidsen Sri Lanka | Tips privé rondreis",
      description: "Praktische gidsen: beste reistijd, tips over privéchauffeur en visa-basics voor Europa. Beter plannen. Vraag een offerte. Lokaal team ter plaatse.",
      keywords: "reisgids Sri Lanka, beste reistijd, privéchauffeur tips, visa Sri Lanka",
    },
    destElla: {
      title: "Ella Sri Lanka | Nine Arch Bridge & heuvels",
      description: "Plan Ella: Nine Arch Bridge, Little Adams Peak en thee voor een dag of meerdaags. Met chauffeur. Vraag een gratis offerte. Lokaal team ter plaatse.",
      keywords: "Ella Sri Lanka, Nine Arch Bridge, Little Adams Peak, privé tour Ella",
    },
    destSigiriya: {
      title: "Sigiriya rotsfort | Gids met privé chauffeur",
      description: "Sigiriya Lion Rock en Dambulla op een privé dag of rondreis met chauffeur. Tips klim, timing en tempo. Vraag een offerte. Europese gasten welkom.",
      keywords: "Sigiriya Sri Lanka, Lion Rock, Dambulla grotten, privé tour Sigiriya",
    },
    destYala: {
      title: "Yala National Park | Tips privé safari",
      description: "Yala jeep safari op een privé rondreis: luipaardkansen, poorttijden en combinatie met Ella of kust. Vraag een offerte voor data. Privechauffeur.",
      keywords: "Yala National Park, Yala safari, luipaard Sri Lanka, privé safari",
    },
    destKandy: {
      title: "Kandy Sri Lanka | Tandtempel gids",
      description: "Ontdek Kandy: Tandtempel, meer en poort naar de heuvels op privé rondreizen met chauffeur. Praktische tips. Vraag een offerte. Routes op maat.",
      keywords: "Kandy Sri Lanka, Tandtempel, privé tour Kandy, heuvels",
    },
    destGalle: {
      title: "Galle Fort Sri Lanka | Zuidkust privé",
      description: "Galle Fort, vuurtoren en zuidelijke stranden op een dagtocht of meerdaagse privé rondreis met chauffeur. Rustig tempo. Vraag een gratis offerte.",
      keywords: "Galle Fort, Galle Sri Lanka, zuidkust privé, Galle dagtocht",
    },
    destMirissa: {
      title: "Mirissa Sri Lanka | Strand & walvisseizoen",
      description: "Mirissa: strandtijd, walvisseizoen en koppeling met Galle of een zuidverblijf op privé tours. Vraag een gratis offerte. Lokaal team ter plaatse.",
      keywords: "Mirissa Sri Lanka, Mirissa strand, walvissen Mirissa, zuidkust tour",
    },
    guideBestTime: {
      title: "Beste reistijd Sri Lanka | Seizoensgids",
      description: "Wanneer Sri Lanka bezoeken: droge vensters per kust en heuvels, moesson en aangepaste routes. Vraag een offerte voor je data. Europese gasten welkom.",
      keywords: "beste reistijd Sri Lanka, weer Sri Lanka, moesson, droog seizoen",
    },
    guidePrivateDriver: {
      title: "Privechauffeur Sri Lanka | Praktische gids",
      description: "Wat een privéchauffeur op Sri Lanka omvat: auto, tempo, hotels en gewoonten van Europese gasten. Vraag een gratis offerte. Lokaal team ter plaatse.",
      keywords: "privéchauffeur Sri Lanka, chauffeur gids, rondreis met chauffeur",
    },
    guideVisa: {
      title: "Visa & ETA Sri Lanka | Gids voor Europa",
      description: "ETA en inreisbasics voor Europese reizigers vóór een privé tour door Sri Lanka. Praktische notities, geen juridisch advies. Vraag een offerte.",
      keywords: "visa Sri Lanka, ETA Sri Lanka, inreis Europa, reisdocumenten",
    },
    testimonials: {
      title: "Gastreviews | Sundown Tours Sri Lanka",
      description: "Lees echte reviews over onze privé rondreizen met chauffeur op Sri Lanka van Europese gasten. Live feedback en TripAdvisor. Vraag een offerte.",
      keywords: "Sundown Tours reviews, Sri Lanka privé tour reviews, chauffeur testimonials",
    },
    cancellation: {
      title: "Annuleringsvoorwaarden | Sundown Tours",
      description: "Annuleringsregels voor privétours door Sri Lanka: gratis annuleren tot 1 dag voor aanvang. Aanbetaling, restitutie en wijzigingen duidelijk uitgelegd.",
      keywords: "annulering Sri Lanka tour, gratis 1 dag vooraf, Sundown Tours policy",
    },
    restaurants: {
      title: "Eten op Sri Lanka | Kust & tourtips",
      description: "Waar reizigers eten op privé rondreizen: zeevruchten aan de kust, rijst met curry, plus Sundown Beach Restaurant in Waskaduwa. Vraag een offerte.",
      keywords: "restaurants Sri Lanka, Sundown Beach Restaurant, eten op rondreis",
    },
    marketNetherlands: {
      title: "Sri Lanka rondreis vanuit Nederland | chauffeur",
      description: "Privé rondreizen voor reizigers uit Nederland: met chauffeur, flexibele dagen, meet op de luchthaven. Sinds 1992. Vraag een offerte. Sinds 1992.",
      keywords: "Sri Lanka vakantie Nederland, privé rondreis chauffeur, vanuit Nederland",
    },
    marketGermany: {
      title: "Sri Lanka rondreis vanuit Duitsland | chauffeur",
      description: "Privé rondreizen voor reizigers uit Duitsland: met chauffeur, flexibele dagen, lokaal team sinds 1992. Vraag een gratis offerte. Routes op maat.",
      keywords: "Sri Lanka Duitsland, privé rondreis chauffeur, vanuit Duitsland",
    },
    marketFrance: {
      title: "Sri Lanka rondreis vanuit Frankrijk | chauffeur",
      description: "Privé rondreizen voor reizigers uit Frankrijk: met chauffeur, flexibel tempo, lokaal team sinds 1992. Vraag een gratis offerte. Privechauffeur.",
      keywords: "Sri Lanka Frankrijk, privé rondreis chauffeur, vanuit Frankrijk",
    },
    marketItaly: {
      title: "Sri Lanka rondreis vanuit Italie | chauffeur",
      description: "Privé rondreizen voor reizigers uit Italie: met chauffeur, flexibele routes, lokaal team sinds 1992. Vraag een gratis offerte. Lokaal team ter plaatse.",
      keywords: "Sri Lanka Italie, privé rondreis chauffeur, vanuit Italie",
    },
    marketSpain: {
      title: "Sri Lanka rondreis vanuit Spanje | chauffeur",
      description: "Privé rondreizen voor reizigers uit Spanje: met chauffeur, flexibele dagen, planning sinds 1992. Vraag een gratis offerte. Vraag een offerte.",
      keywords: "Sri Lanka Spanje, privé rondreis chauffeur, vanuit Spanje",
    },
    marketPoland: {
      title: "Sri Lanka rondreis vanuit Polen | chauffeur",
      description: "Privé rondreizen voor reizigers uit Polen: met chauffeur, flexibele dagen, lokaal team sinds 1992. Vraag een gratis offerte. Lokaal team ter plaatse.",
      keywords: "Sri Lanka Polen, privé rondreis chauffeur, vanuit Polen",
    },
    marketRussia: {
      title: "Sri Lanka rondreis vanuit Rusland | chauffeur",
      description: "Privé rondreizen voor reizigers uit Rusland: met chauffeur, flexibele routes, lokaal team sinds 1992. Vraag een gratis offerte. Lokaal team ter plaatse.",
      keywords: "Sri Lanka Rusland, privé rondreis chauffeur, vanuit Rusland",
    },
    marketUK: {
      title: "Sri Lanka rondreis vanuit UK | met chauffeur",
      description: "Privé rondreizen voor reizigers uit het UK: met chauffeur, flexibele dagen, lokaal team sinds 1992. Vraag een gratis offerte. Plan met vertrouwen.",
      keywords: "Sri Lanka UK, privé rondreis chauffeur, vanuit Verenigd Koninkrijk",
    },
    marketAustraliaNZ: {
      title: "Sri Lanka rondreis vanuit Australië en Nieuw Zeeland",
      description: "Privé rondreis door Sri Lanka vanuit Australië en Nieuw Zeeland: chauffeur gids, gratis ETA, vluchten vanaf Melbourne en Sydney. Gratis offerte.",
      keywords: "Sri Lanka rondreis vanuit Australië, Sri Lanka Nieuw Zeeland, privé chauffeur Sri Lanka",
    },
  },
};
/** Throws if any title > 60 or description outside 140-155 (inclusive). */
export function assertSeoCtrCopy(copy = SEO_CTR_COPY) {
  const locales = Object.keys(copy);
  const DIACRITIC_LOCALES = new Set(['de', 'fr', 'it', 'es', 'pl', 'nl']);
  const hasNonAscii = (s) => /[^\u0000-\u007f]/.test(s);
  for (const locale of locales) {
    const pages = copy[locale];
    if (!pages || typeof pages !== 'object') {
      throw new Error(`SEO_CTR_COPY.${locale}: missing locale block`);
    }
    const titles = new Map();
    const descs = new Map();
    for (const [pageId, row] of Object.entries(pages)) {
      if (!row || typeof row !== 'object') {
        throw new Error(`SEO_CTR_COPY.${locale}.${pageId}: missing page`);
      }
      const title = row.title;
      const description = row.description;
      if (typeof title !== 'string') {
        throw new Error(`SEO_CTR_COPY.${locale}.${pageId}: title must be a string`);
      }
      if (typeof description !== 'string') {
        throw new Error(`SEO_CTR_COPY.${locale}.${pageId}: description must be a string`);
      }
      if (title.length > 60) {
        throw new Error(
          `SEO_CTR_COPY.${locale}.${pageId}: title length ${title.length} > 60 ("${title}")`,
        );
      }
      if (description.length < 140 || description.length > 155) {
        throw new Error(
          `SEO_CTR_COPY.${locale}.${pageId}: description length ${description.length} outside 140-155 ("${description}")`,
        );
      }
      if (titles.has(title)) {
        throw new Error(
          `SEO_CTR_COPY.${locale}: duplicate title for ${titles.get(title)} and ${pageId}`,
        );
      }
      titles.set(title, pageId);
      if (descs.has(description)) {
        throw new Error(
          `SEO_CTR_COPY.${locale}: duplicate description for ${descs.get(description)} and ${pageId}`,
        );
      }
      descs.set(description, pageId);
          const blob = `${title} ${description} ${row.keywords || ''}`;
      const bad =
        (locale === 'de' && /\bfur\b|\bFur\b|\bOsterreich\b|\bGaeste\b|\bHohlen\b|\bLowenfelsen\b|\bSudkuste\b/i.test(blob)) ||
        (locale === 'fr' && /\bprive\b|\bprives\b|\bprivee\b|\bjournee\b|\baeroport\b|\bmontee\b/i.test(blob)) ||
        (locale === 'nl' && /\bprive\b|\bPrive\b|\bprivechauffeur\b|\bBelgie\b/.test(blob)) ||
        (locale === 'es' && /\bdias\b|\bdia\b|\bExcursion\b|\bexcursion\b|\btambien\b|\bhuespedes\b/i.test(blob)) ||
        (locale === 'pl' && /z kierowca\b|\bpodroznych\b|\bgosci\b|\bzespol\b|\bbezplatn|\boferte\b/i.test(blob)) ||
        (locale === 'it' && /\bcitta\b|\bperche\b/i.test(blob));
      if (bad) {
        throw new Error(
          `SEO_CTR_COPY.${locale}.${pageId}: missing expected diacritics in SEO copy`,
        );
      }
      if (locale === 'ru' && !/[\u0400-\u04FF]/.test(`${title}${description}`)) {
        throw new Error(`SEO_CTR_COPY.ru.${pageId}: expected Cyrillic characters`);
      }
      if (locale !== 'en' && /Plan with confidence|Tailor-made pacing|Licensed since 1992\. Get a free quote/i.test(blob)) {
        throw new Error(`SEO_CTR_COPY.${locale}.${pageId}: English pad leaked into localized copy`);
      }
      if (locale !== 'en' && /\$\s?\d/.test(`${title}${description}`)) {
        throw new Error(`SEO_CTR_COPY.${locale}.${pageId}: $ price not allowed outside EN`);
      }
    }
  }
}

const isMain =
  process.argv[1] &&
  fileURLToPath(import.meta.url) === process.argv[1];

if (isMain) {
  const tourPages = [
    'tour2ey',
    'tour2ek',
    'tour4',
    'tour5',
    'tour6',
    'tour7',
    'tour8',
    'tour10',
    'ellaDay',
    'galleDay',
    'kandyDay',
    'sigiriyaDay',
  ];
  console.log('locale\tpageId\ttitleLen\tdescLen\ttitle');
  for (const locale of Object.keys(SEO_CTR_COPY)) {
    for (const pageId of tourPages) {
      const row = SEO_CTR_COPY[locale][pageId];
      console.log(
        `${locale}\t${pageId}\t${row.title.length}\t${row.description.length}\t${row.title}`,
      );
    }
  }
  assertSeoCtrCopy();
  console.log('\nassertSeoCtrCopy: OK');
}
