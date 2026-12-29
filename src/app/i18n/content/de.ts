import type { Dict } from './types';

/** German (Deutsch) - professionally localized, not literal machine translation. */
export const de: Dict = {
  common: {
    brand: { name: 'Sundown Tours Sri Lanka', short: 'Sundown Tours' },
    nav: {
      home: 'Startseite',
      tours: 'Reisepakete',
      services: 'Leistungen',
      about: 'Über uns',
      contact: 'Kontakt',
    },
    cta: {
      whatsapp: 'WhatsApp',
      exploreTours: 'Touren entdecken',
      viewMore: 'Mehr anzeigen',
      loading: 'Wird geladen...',
      planTour: 'Ihre Sri Lanka Reise planen',
      bookNow: 'Jetzt buchen',
      readMore: 'Mehr erfahren',
      signUp: 'Anmelden',
      sendMessage: 'Nachricht senden',
      viewTour: 'Tour ansehen',
    },
    footer: {
      tagline:
        'Ihr vertrauenswürdiger Reisepartner in Sri Lanka: geführte Touren, Rundreisen und massgeschneiderte Urlaubserlebnisse mit zuverlässigem Service.',
      followUs: 'Folgen Sie uns',
      servicesTitle: 'Unsere Leistungen',
      quickMenuTitle: 'Schnellmenü',
      contactTitle: 'Kontakt',
      newsletter: 'Newsletter',
      emailPlaceholder: 'Ihre Email',
      rights: 'Alle Rechte vorbehalten.',
      dayTours: 'Sri Lanka Tagestouren',
      multiDayTours: 'Mehrtägige Rundreisen',
      destination: 'Reiseziele',
      packages: 'Reisepakete',
      travelGuides: 'Reiseführer',
      cancellation: 'Stornierungsbedingungen',
      privacy: 'Datenschutz',
      designedBy: 'Gestaltet von',
    },
    a11y: {
      facebook: 'Unsere Facebook Seite besuchen',
      tripadvisor: 'Unsere TripAdvisor Bewertungen lesen',
      whatsapp: 'Per WhatsApp mit uns chatten',
      navToggle: 'Navigationsmenü umschalten',
      newsletterSubmit: 'Für den Newsletter anmelden',
      whatsappFloat: 'WhatsApp',
      language: 'Sprache',
    },
    schema: {
      alternateName: 'Private Sri Lanka Rundreisen',
      knowsAbout: [
        'Sri Lanka Rundreisen',
        'Sri Lanka Reisepakete',
        'Sri Lanka Urlaub',
        'private Fahrer Touren',
        'Yala Safari',
        'Sigiriya',
        'Ella Zugfahrt',
        'Zahntempel in Kandy',
        'Galle Fort',
      ],
      touristType: 'Private Rundreise mit Fahrer',
      jobOwner: 'Inhaber und Gründer',
      jobConsultant: 'Senior Berater',
    },
    consent: {
      title: 'Ihre Privatsphäre ist uns wichtig',
      subtitle: 'Analyse Einstellungen',
      message:
        'Wir verwenden optionale Analyse Cookies, um zu verstehen, wie Besucher unsere Website nutzen, und um unsere Touren und Leistungen zu verbessern. Sie können Analyse Cookies jederzeit akzeptieren oder ablehnen.',
      privacy: 'Datenschutz',
      accept: 'Akzeptieren',
      reject: 'Ablehnen',
    },
    loader: {
      title: 'Ihre Reise wird vorbereitet',
      detail: 'Fotos und Tourdetails werden geladen',
    },
    breadcrumb: { home: 'Startseite' },
    skipToContent: 'Zum Hauptinhalt springen',
    faqTitle: 'Häufig gestellte Fragen',
    language: 'Sprache',
    tourUi: {
      duration: 'Dauer',
      maxPeople: 'Max. Personen',
      price: 'Preis',
      priceBasis: '(auf Basis von 2 Personen)',
      tourType: 'Reiseart',
      overview: 'Tourüberblick',
      highlights: 'Tour Highlights',
      whoIsFor: 'Für wen diese Tour geeignet ist',
      bestTimeNote: 'Beste Reisezeit',
      plan: 'Reiseverlauf',
      day: 'Tag',
      included: 'Inklusive',
      excluded: 'Nicht inklusive',
      relatedEyebrow: 'Das konnte Ihnen auch gefallen ...',
      relatedTitle: 'Besonders beliebte Touren',
      exploreGraphTitle: 'Diese Reise planen',
      exploreGraphLead: 'Weiter mit Reisezielen, Reiseführern und Restaurants zu dieser Tour.',
      exploreDestinations: 'Reiseziele auf dieser Route',
      exploreGuides: 'Hilfreiche Reiseführer',
      exploreRestaurants: 'Wo essen',
      exploreSimilarTours: 'Ähnliche Touren',
      imageAlt: 'Sri Lanka Reise Foto',
      previewAlt: 'Vorschau des Tourfotos',
      bookNow: 'Diese Tour buchen',
      chatWhatsApp: 'Per WhatsApp chatten',
      trustFreeCancel: 'Kostenlose Stornierung bis 1 Tag vorher',
      trustPayLater: 'Später zahlen',
      trustLocal: 'Lokales Team seit 1992',
      directTitle: 'Warum direkt bei Sundown Tours buchen?',
      direct1: 'Sie planen Ihre Reise mit dem lokalen Team, das sie auch durchführt.',
      direct2: 'Route, Hotels und Tempo lassen sich an Ihre Wünsche anpassen.',
      direct3: 'Sie erhalten den Gesamtpreis schriftlich, bevor Sie zahlen.',
      direct4: 'Sie erreichen uns vor und während der Reise per WhatsApp.',
      reviewsTripAdvisor: 'TripAdvisor Bewertungen lesen',
      mobileBookBar: 'Bereit zu buchen?',
    },
    card: {
      perPerson: '/ Person',
      freeCancel: 'Kostenlose Stornierung bis 1 Tag vorher',
      instantConfirm: 'Bestätigung innerhalb von 24 Stunden',
      payLater: 'Später zahlen',
    },
    booking: {
      title: 'Diese Tour buchen',
      freeCancel: 'Kostenlose Stornierung bis 1 Tag vorher',
      payLater: 'Später zahlen',
      travelers: 'Reisende',
      travelersWord: 'Reisende',
      date: 'Datum',
      onlineUpToPre: 'Online Buchung für bis zu',
      onlineUpToPost: 'Reisende',
      travelersInvalid: 'Erforderlich (1 bis 20)',
      dateRequired: 'Datum erforderlich',
      groupTitle: 'Gruppenbuchung',
      groupText:
        'Für Gruppen ab 7 Reisenden ist keine Online Preisanzeige verfügbar. Unser Team erstellt Ihnen eine individuelle Reiseroute und bietet Ihnen den besten Gruppenpreis.',
      groupHintPre: 'Sofort buchen? Wahlen Sie oben',
      groupHintPost: 'Reisende oder weniger.',
      emailTeam: 'Team per Email',
      whatsappUs: 'WhatsApp',
      firstName: 'Vorname',
      firstNamePh: 'Max',
      lastName: 'Nachname',
      lastNamePh: 'Mustermann',
      required: 'Erforderlich',
      email: 'Email',
      emailInvalid: 'Gültige Email erforderlich',
      phone: 'Telefon',
      phoneInvalid: 'Gültige Telefonnummer erforderlich',
      country: 'Land',
      selectCountry: 'Land auswählen',
      countryRequired: 'Land erforderlich',
      total: 'Gesamt',
      perReservation: 'pro Reservierung',
      hotelCategory: 'Hotelkategorie',
      hotel3Star: '3 Sterne Hotels',
      hotel4Star: '4 Sterne Hotels',
      hotel3StarShort: '3 Sterne',
      hotel4StarShort: '4 Sterne',
      guideOption: 'Sprachguide',
      withGuide: 'Mit Guide',
      withoutGuide: 'Ohne Guide',
      driverAlwaysEnglish: 'Privater englischsprachiger Fahrer immer inklusive.',
      withoutGuideHintPre: 'Spart',
      withoutGuideHintPost: 'pro Tag (Sprachguide Gebühr). Fahrer bleibt inklusive.',
      guideLanguage: 'Guide Sprache',
      guideLang: {
        english: 'Englisch',
        german: 'Deutsch',
        russian: 'Russisch',
        polish: 'Polnisch',
      },
      packagePrice: 'Paket',
      guideSaving: 'Ersparnis ohne Guide',
      paymentMethod: 'Zahlungsmethode',
      payAtDestination: 'Später zahlen (Zahlung vor Ort)',
      agreeTerms: 'Ich akzeptiere die AGB',
      acceptTermsError: 'Sie müssen die AGB akzeptieren',
      complete: 'Reservierung bestätigen',
      bookAheadLead: 'Termine füllen sich schnell',
      bookAheadDetail: 'Private Touren sind begrenztsichern Sie sich jetzt Ihren Wunschtermin.',
      demandWarningLead: 'Hohe Nachfrage',
      demandWarningDetail: 'Dieser Tag ist schnell ausgebuchtsichern Sie sich bald Ihren Wunschtermin. Noch online buchbar.',
      oneBookingLeftLead: 'Nur noch 1 Buchung frei',
      oneBookingLeftDetail: 'Dieses Datum ist fast wegjetzt buchen und Ihren Platz sichern.',
      bookingsLeftLead1: 'Nur noch 1 Buchung frei',
      bookingsLeftLead2: 'Nur noch 2 Buchungen frei',
      bookingsLeftLead3: 'Nur noch 3 Buchungen frei',
      bookingsLeftDetail1: 'Dieses Datum ist fast wegjetzt buchen und Ihren Platz sichern.',
      bookingsLeftDetail2: 'Nur noch wenige Buchungen für dieses Datumbald reservieren.',
      bookingsLeftDetail3: 'Nur noch wenige Buchungen für dieses Datumbald reservieren.',
      fewSpotsLeft: 'Wenige Plätze frei',
      almostFullLead: 'Fast ausgebucht',
      almostFullDetail: 'Dieses Datum füllt sich schnelljetzt buchen und sichern. Noch online buchbar.',
      demandBookSoon: 'Noch online buchbarsichern Sie sich dieses Datum jetzt.',
      softUrgencyLead: 'Beliebte Termine sind schnell weg',
      softUrgencyDetail: 'Private Touren sind an stark nachgefragten Wochentagen früh ausgebucht.',
      popularDates: 'Beliebte Termine',
      blockedTitle: 'Ausgebucht',
      blockedText:
        'Dieses Abreisedatum ist ausgebucht. Kontaktieren Sie uns für eine Warteliste oder einen anderen Starttermin.',
      peakTitle: 'Hohe Nachfrage',
      peakText:
        'Samstage sind für private Mehrtagesreisen oft ausgebucht. Schreiben Sie uns für aktuelle Verfügbarkeit.',
      confirmLead: 'Vorbehaltlich Bestätigung',
      confirmDetail: 'Wir bestätigen Ihren privaten Fahrer innerhalb von 24 Stunden nach der Buchung.',
      tryAnotherDate: 'Oder wahlen Sie oben ein anderes Datum für die Online Buchung.',
      processing: 'Wird verarbeitet...',
      toastProcessing: 'Ihre Buchung wird verarbeitet...',
      toastPleaseWait: 'Bitte warten',
      toastSuccess: 'Ihre Buchung wurde erfolgreich abgeschlossen!',
      toastConfirmed: 'Buchung bestätigt',
      toastErrorMsg:
        'Bei der Verarbeitung Ihrer Buchung ist ein Fehler aufgetreten. Bitte versuchen Sie es später erneut.',
      toastFailed: 'Buchung fehlgeschlagen',
    },
  },

  home: {
    hero: {
      title: 'Sri Lanka Rundreise privat mit Fahrer und Reisepakete',
      subtitle:
        'Buchen Sie Ihre private Sri Lanka Rundreise mit eigenem Fahrer und Reiseführer: Sigiriya, Kandy, Ella, Yala, Mirissa und Galle. Individuelle Reisepakete seit 1992 für Gäste aus Deutschland, Österreich und der Schweiz.',
      slide2: 'Sri Lanka Reisepakete mit privatem Fahrer',
      slide3: 'Private Rundreisen durch ganz Sri Lanka',
      slide4: 'Sigiriya, Kandy, Ella und die Höhepunkte Sri Lankas',
      slide5: 'Yala Safari und Tierwelt Sri Lankas',
      slideGuestSigiriya: 'Echte Gäste mit Sundown Tours in Sri Lanka',
      slideGuestSigiriyaAlt:
        'Gäste von Sundown Tours feiern mit dem Team, halten ein Banner bei Sigiriya und posieren mit unserem Privatfahrzeug',
    },
    intro: {
      title: 'Sri Lanka Rundreisen und Urlaubspakete mit lokalen Experten',
      subtitle: 'Private Rundreisen mit Fahrerguide und individuelle Inselreisen für 7, 8 oder 10 Tage.',
      feature1: 'Private Touren',
      feature2: 'Private Fahrer',
      feature3: 'Maßgeschneiderte Pakete',
      feature4: 'Vertrauenswürdige lokale Guides',
    },
    aeo: {
      heading: 'Sri Lanka Rundreise: Orte, Reisezeit und Buchung',
      whoQ: 'Welche Orte gehören zu einer Sri Lanka Rundreise?',
      whoA:
        'Eine erste Sri Lanka Rundreise umfasst meist die Felsenfestung Sigiriya, den Höhlentempel Dambulla, den Zahntempel in Kandy, den Zug nach Ella und die Nine Arch Bridge, eine Safari in Yala oder Udawalawe und Strandtage in Galle, Mirissa oder Bentota. Sundown Tours in Waskaduwa plant diese Route seit 1992 als Privatreise mit eigenem Fahrerguide.',
      whereQ: 'Wo beginnt eine private Sri Lanka Rundreise?',
      whereA:
        'Die meisten Privatreisen beginnen mit der Abholung am Flughafen Bandaranaike (CMB) in Katunayake oder im Hotel in Colombo oder Negombo. Ihr Fahrerguide erwartet Sie dort. Sundown Tours sitzt in Waskaduwa, Kalutara, an der Westküste. Sie müssen nicht selbst fahren.',
      whenQ: 'Wann ist die beste Reisezeit für Sri Lanka?',
      whenA:
        'Dezember bis April ist die beste Zeit für den Süden und Westen, also Galle, Mirissa und Bentota. Mai bis September ist meist besser für die Ostküste, einschließlich Trincomalee. Kulturdreieck und Bergland sind ganzjährig machbar, und wir passen die Route an Ihren Reisemonat an.',
      bookQ: 'Wie buche ich eine private Sri Lanka Rundreise?',
      bookA:
        'Senden Sie Daten, Personenzahl und Interessen per WhatsApp. Sundown Tours antwortet innerhalb von 24 Stunden mit Route, Fahrzeiten und einem klaren Preis für die Privatreise mit Fahrerguide. Sie können auch das Kontaktformular auf dieser Seite nutzen.',
      howTitle: 'So buchen Sie eine private Sri Lanka Rundreise',
      how1: 'Nennen Sie uns Daten, Reisende und Interessen per WhatsApp oder Formular.',
      how2: 'Wir senden Route, Fahrzeiten und einen transparenten Preis innerhalb von 24 Stunden.',
      how3: 'Sie bestätigen die Daten. Wir stellen einen Fahrerguide und holen Sie am Flughafen Colombo oder im Hotel ab.',
    },
    destinations: {
      title: 'Die schönsten Reiseziele Sri Lankas',
      subtitle: 'Handverlesene Reiseziele in Sri Lanka, die Sie mit Ihrem eigenen Fahrer bequem erreichen.',
      explore: 'Touren entdecken',
      exploreAria: 'Touren entdecken für',
      sigiriya: 'Sigiriya',
      sigiriyaAlt: 'Felsenfestung Sigiriya Sri Lanka',
      ella: 'Ella',
      ellaAlt: 'Die Nine Arch Bridge bei Ella Sri Lanka',
      yala: 'Yala Safari',
      yalaAlt: 'Safari im Yala Nationalpark Sri Lanka',
      kandy: 'Kandy',
      kandyAlt: 'Kulturstadt Kandy Sri Lanka',
      dambulla: 'Dambulla',
      dambullaAlt: 'Höhlentempel Dambulla Sri Lanka',
      galle: 'Galle',
      galleAlt: 'Fort von Galle Sri Lanka',
    },

    popular: {
      title: 'Beliebte Sri Lanka Rundreisen',
      tour7: '7 Tage Sri Lanka Rundreise privat',
      tour8: '8 Tage Sri Lanka Privatreise',
      ellaDay: 'Ella Tagesausflug',
      sigiriyaDay: 'Sigiriya Tagesausflug',
    },
    packages: {
      tag: 'REISEPAKETE',
      title: 'Entdecken Sie unsere besten Touren',
      subtitle: 'Wählen Sie eine unserer beliebtesten Sri Lanka Rundreisen oder lassen Sie Ihre private Route nach Ihren Wünschen planen.',
      multiDay: 'Mehrtägige Touren',
      day: 'Tagestouren',
    },
    about: {
      tag: 'ÜBER UNS',
      title: 'Ihr vertrauenswürdiger Reiseveranstalter in Sri Lanka',
      p1: 'Sundown Tours Sri Lanka bietet seit 1992 verlässliche Reiseerlebnisse. Mit über drei Jahrzehnten Erfahrung sind wir auf private Touren, maßgeschneiderten Urlaub und Rundreisen mit Fahrer spezialisiert, die genau auf Ihre Wünsche zugeschnitten sind.',
      p2: 'Vom kulturellen Erbe von Sigiriya und Kandy über die Teeberge von Ella und Nuwara Eliya bis zu den Leoparden im Yala Nationalpark planen wir private Reisen durch die ganze Insel.',
      gallery1Alt: 'Private Sri Lanka Rundreise mit Sundown Tours',
      gallery2Alt: 'Sri Lanka Reisepakete mit Fahrerguide',
      gallery3Alt: 'Zwei Gäste mit einem Banner von Sundown Tours vor dem Löwenfelsen Sigiriya',
      gallery4Alt: 'Gäste zeigen auf das Schild von Sundown Tours an unserem Privatfahrzeug bei Sigiriya',
      gallery5Alt: 'Gäste und Gastgeber von Sundown Tours mit gerahmten Reisefotocollagen',
    },
    features: {
      f1Title: 'Günstige Sri Lanka Reisepakete',
      f1Desc: 'Günstige private Sri Lanka Rundreisen und maßgeschneiderte Urlaubspakete für jedes Budget.',
      f2Title: 'Professionelle Fahrerguides und persönlicher Service',
      f2Desc: 'Erfahrene Fahrerguides für Sigiriya, Kandy, Ella, Yala und Galle.',
      f3Title: 'Vertrauenswürdige Sri Lanka Reiseexperten',
      f3Desc: 'Kulturreisen, Safaris, Strandurlaub und private Luxusrundreisen.',
    },
    services: {
      eyebrow: 'Sri Lanka Reiseservices',
      title: 'Erstklassige Sri Lanka Touren, Reiseservice und Fahrerservice',
      lead: 'Komplette Sri Lanka Reiselösungen: private Touren, Rundreisen mit Fahrer, Hotelreservierungen, Zugtickets und maßgeschneiderte Urlaubspakete.',
      s1Title: 'Mehrsprachige private Fahrerguides in Sri Lanka',
      s1Desc: 'Professionelle mehrsprachige Fahrerguides für individuelle Privatreisen.',
      s2Title: 'Zugtickets und Eintrittskarten',
      s2Desc: 'Zugtickets für Ella, Safaribuchungen und Eintrittskarten organisieren wir für Sie.',
      s3Title: 'Hotelbuchung und passende Unterkünfte',
      s3Desc: 'Handverlesene Hotels vom Luxusresort bis zum günstigen Gästehaus.',
    },
    vehicles: {
      tag: 'UNSERE FLOTTE',
      title: 'Unsere Fahrzeuge',
      subtitle:
        'Reisen Sie in modernen klimatisierten SUVs und Vans mit Hochdach, nur für Ihre private Gruppe.',
      typeSuv: 'SUV',
      typeKdh: 'Hochdach KDH',
      suvGrey: 'Grauer Honda SUV',
      suvGreyAlt: 'Grauer Honda SUV für private Sri Lanka Chauffeur Touren',
      suvRed: 'Roter Honda SUV',
      suvRedAlt: 'Roter Honda SUV für private Sri Lanka Chauffeur Touren',
      kdhWhite: 'Weißer Van mit Hochdach',
      kdhWhiteAlt: 'Weißer Toyota Van mit Hochdach für Familienreisen in Sri Lanka',
      kdhSilver: 'Silberner Van mit Hochdach',
      kdhSilverAlt: 'Silberner Toyota Van mit Hochdach für Gruppenreisen in Sri Lanka',
      note: 'Klimaanlage · Erfahrener Fahrer · Kennzeichen aus Datenschutzgründen unkenntlich',
    },
    faqTitle: 'Häufig gestellte Fragen',
    faq: [
      {
        q: 'Wie buche ich eine private Sri Lanka Rundreise?',
        a: 'Sie können direkt über WhatsApp oder unser Kontaktformular buchen. Wir antworten innerhalb von 24 Stunden mit einer maßgeschneiderten Reiseroute und einem transparenten Angebot.',
      },
      {
        q: 'Sind Fahrer und Fahrzeug in den Reisepaketen enthalten?',
        a: 'Ja. Jedes private Urlaubspaket umfasst einen erfahrenen, englischsprachigen Fahrerguide, ein klimatisiertes Fahrzeug, Kraftstoff und alle Fahrerkosten. Sie teilen das Auto nicht mit anderen Gruppen.',
      },
      {
        q: 'Kann ich meinen Sri Lanka Urlaub individuell planen?',
        a: 'Ja. Alle Rundreisen sind maßgeschneidert. Nennen Sie uns Daten, Tempo und Interessen (Safari, Teeland, Strände, Familie). Wir bauen die Route darum herum.',
      },
      {
        q: 'Wann ist die beste Reisezeit für Sri Lanka aus Europa?',
        a: 'Sri Lanka ist ein Ganzjahresziel. Süd und Westküste sind von Dezember bis April am besten, die Ostküste meist von Mai bis September. Wir planen die Privatreise nach dem Monsun Ihres Reisemonats.',
      },
      {
        q: 'Welches Reisepaket eignet sich für Erstbesucher?',
        a: 'Die meisten Gäste aus Deutschland, Österreich und der Schweiz wählen 7, 8 oder 10 Tage: Kulturdreieck (Sigiriya, Kandy), Bergland (Ella, Nuwara Eliya), Safari und Strandabschluss.',
      },
      {
        q: 'Bieten Sie Sri Lanka Urlaub für Reisende aus Europa an?',
        a: 'Ja. Wir planen private Rundreisen mit Fahrer für Gäste aus Deutschland, der Schweiz, Österreich und ganz Europa, mit englischsprachigen Fahrerguides und WhatsApp Planung vor dem Flug.',
      },
      {
        q: 'Bieten Sie private Sri Lanka Rundreisen aus Deutschland an?',
        a: 'Ja. Sundown Tours plant vor Ort private Rundreisen mit Fahrer für Gäste aus Deutschland. Wir verkaufen keine Flugtickets und planen die Reise ab Ihrer Ankunft in Colombo.',
      },
      {
        q: 'Welche Uhrzeit hat Sri Lanka und welche Sprache spricht man?',
        a: 'Die Ortszeit in Sri Lanka ist UTC+5:30. Singhalesisch und Tamilisch sind Amtssprachen; im Tourismus wird Englisch gesprochen. Planung auf Deutsch machen wir per WhatsApp.',
      },
      {
        q: 'Welche Sprache spricht man in Sri Lanka?',
        a: 'Singhalesisch und Tamilisch sind Amtssprachen. Im Tourismus spricht man Englisch. Planung auf Deutsch vor der Reise per WhatsApp.',
      },
      {
        q: 'Wie spät ist es in Sri Lanka?',
        a: 'Die Ortszeit in Sri Lanka ist UTC+5:30. Gegenüber Deutschland sind das 4,5 Stunden im Winter und 3,5 Stunden in der Sommerzeit.',
      },
      {
        q: 'Wie lange fliegt man nach Sri Lanka?',
        a: 'Ab Frankfurt etwa 9,5 bis 11 Stunden in der Luft, plus Umsteigen. Wir verkaufen keine Flugtickets. Wir planen die Abholung am Flughafen nach Ihrer Landung.',
      },
      {
        q: 'Kann ich Euro in Sri Lanka Rupien wechseln?',
        a: 'Ja. Euro wechseln Sie an Banken, Wechselstuben oder am Automaten in Rupien. Der Tageskurs ändert sich. Unsere Rundreisepreise nennen wir Ihnen vorab klar.',
      },
      {
        q: 'Wie lautet der heutige Name von Ceylon?',
        a: 'Der heutige Name von Ceylon ist Sri Lanka. Ceylontee trinken Sie im Hochland, Ceylonzimt sehen Sie im Gewürzgarten auf der Rundreise.',
      },
      {
        q: 'Wie ist die aktuelle Lage in Sri Lanka?',
        a: 'Für übliche Urlaubsrouten ist Sri Lanka bei normaler Vorsicht und privatem Fahrer in der Regel gut bereisbar. Vor dem Flug die Hinweise des Auswärtigen Amts lesen.',
      },
      {
        q: 'Was kostet Urlaub Sri Lanka?',
        a: 'Die Kosten hängen von Personen, Hotels und Saison ab. Eine private Rundreise mit Fahrer und Mittelklassehotels liegt oft deutlich unter einer reinen Resortwoche mit All inclusive plus Inlandsflügen. Wir nennen ein klares Angebot.',
      },
      {
        q: 'Ist Sri Lanka Urlaub All Inclusive?',
        a: 'All inclusive im Sinne eines Resorts ist ein anderes Produkt. Wir planen private Rundreisen mit Fahrer und Auto, Hotels mit Frühstück und Abendessen sowie Strandnächten zum Baden. Wir sind kein Busreiseveranstalter und verkaufen keine Flüge.',
      },
      {
        q: 'Wie lange sollte eine Rundreise Sri Lanka 2 Wochen sein?',
        a: 'Eine Rundreise über zwei Wochen (10 bis 14 Tage vor Ort) verbindet Kultur, Teeland, Safari und Baden. Sieben Tage reichen für die Klassiker, wirken aber gedrängter.',
      },
      {
        q: 'Ist Sri Lanka Urlaub gefährlich?',
        a: 'Auf den Standardrouten mit privatem Fahrer ist Sri Lanka in der Regel nicht gefährlich. Vorsicht ist im Straßenverkehr und bei Tempelbetrug geboten. Lesen Sie vor dem Flug die Hinweise des Auswärtigen Amts.',
      },
      {
        q: 'Geht Sri Lanka mit Kindern?',
        a: 'Ja. Mit kurzen Etappen, Hotelpool, Safari am Vormittag und Strandtagen ist Sri Lanka für Kinder gut geeignet. Sie reisen privat und nicht im Reisebus.',
      },
      {
        q: 'Bieten Sie Gruppenreisen oder Privatreisen in Sri Lanka an?',
        a: 'Wir organisieren vor allem private Rundreisen für Ihre Familie oder Freunde. Das ist eine kleine private Gruppe mit eigenem Fahrzeug und eigenem Fahrer Guide, kein großer Reisebus mit fremden Gästen. Für große Gruppen, die einen Bus benötigen, kontaktieren Sie uns bitte persönlich per WhatsApp oder Mail, denn dafür erstellen wir ein individuelles Angebot.',
      },
],
  },

  about: {
    header: 'Über uns',
    breadcrumb: 'Über uns',
    eyebrow: 'Über uns',
    title: 'Ihr vertrauenswürdiger Reiseveranstalter in Sri Lanka',
    p1: 'Sundown Tours Sri Lanka ist ein vertrauenswürdiger lokaler Reiseveranstalter für private Sri Lanka Rundreisen, massgeschneiderte Urlaubspakete und Rundreisen mit Fahrer auf der ganzen Insel.',
    p2: 'Erkunden Sie die Höhepunkte Sri Lankas wie Sigiriya, Kandy, Ella, Nuwara Eliya, Galle und den Yala Nationalpark. Wir bieten komfortable Fahrzeuge, freundliche Fahrer Guides und individuelle Reiseerlebnisse für Familien, Paare und Flitterwochenreisende.',
    p3: 'Planen Sie Ihren perfekten Sri Lanka Urlaub mit einem verlässlichen lokalen Reiseveranstalter und geniessen Sie sichere, komfortable und unvergessliche Reiseerlebnisse.',
    features: {
      f1Title: 'Günstige Sri Lanka Reisepakete',
      f1Desc:
        'Wir bieten günstige private Sri Lanka Rundreisen, massgeschneiderte Urlaubspakete und Reisen mit Fahrer für jedes Budget  ohne Kompromisse bei Komfort, Sicherheit und Qualität.',
      f2Title: 'Professionelle Fahrer Guides und persönlicher Service',
      f2Desc:
        'Unsere erfahrenen Fahrer Guides und Reiseexperten sorgen für ein sicheres, komfortables und persönliches Sri Lanka Erlebnis und decken Top Ziele wie Sigiriya, Kandy, Ella, Yala und Galle ab.',
      f3Title: 'Vertrauenswürdige Sri Lanka Reiseexperten',
      f3Desc:
        'Als vertrauenswürdiger lokaler Reiseveranstalter begrüssen wir Reisende aus aller Welt und bieten unvergessliche Kulturreisen, Safaris, Strandurlaube und private Luxus Rundreisen in Sri Lanka.',
    },
    faqTitle: 'Häufig gestellte Fragen',
    faq: [
      {
        q: 'Wie lange ist Sundown Tours bereits in Sri Lanka tätig?',
        a: 'Wir gestalten seit 1992 private Rundreisen in Sri Lanka  mit über 30 Jahren lokaler Erfahrung und tausenden zufriedenen Reisenden aus ganz Europa.',
      },
      {
        q: 'Ist Sundown Tours ein registriertes lokales Unternehmen?',
        a: 'Ja. Sundown Tours ist ein in Sri Lanka registriertes Unternehmen mit Sitz in Waskaduwa, Kalutara. Sie planen Ihre Reise direkt mit unserem lokalen Team und reisen mit einem erfahrenen Fahrer Guide.',
      },
      {
        q: 'Welche Sprachen sprechen Ihre Guides?',
        a: 'Unsere Fahrer Guides sprechen fliessend Englisch, und auf Anfrage können wir Guides für weitere europäische Sprachen organisieren.',
      },
    ],
  },

  services: {
    header: 'Unsere Leistungen',
    breadcrumb: 'Leistungen',
    eyebrow: 'Was wir bieten',
    title: 'Sri Lanka Reise und Fahrerservice',
    lead: 'Von privaten Rundreisen und Tagesausflügen bis zu Hotelreservierungen und Zugtickets kümmern wir uns um jedes Detail Ihres Sri Lanka Urlaubs.',
    items: {
      s1Title: 'Private Sri Lanka Rundreisen',
      s1Desc:
        'Mehrtägige private Rundreisen mit persönlichem Fahrer Guide durch Kultur, Tierwelt, Bergland und Strande.',
      s2Title: 'Fahrerservice',
      s2Desc: 'Komfortable klimatisierte Fahrzeuge mit erfahrenem englischsprachigem Fahrer für die gesamte Reise.',
      s3Title: 'Massgeschneiderte Urlaubspakete',
      s3Desc: 'Vollständig individuelle Reiserouten nach Ihren Daten, Interessen, Ihrem Tempo und Budget.',
      s4Title: 'Safari Touren',
      s4Desc: 'Jeep Safaris in Yala, Udawalawe und Wilpattu, um Leoparden, Elefanten und exotische Vogel zu sehen.',
      s5Title: 'Hotel und Unterkunftsbuchung',
      s5Desc: 'Handverlesene Unterkünfte vom Luxusresort bis zum Boutique Gästehaus zu besten Preisen.',
      s6Title: 'Flughafentransfers und Tagestouren',
      s6Desc: 'Zuverlässiger Flughafentransfer sowie flexible private Tagestouren zu den Top Attraktionen.',
    },
    faqTitle: 'Häufig gestellte Fragen',
    faq: [
      {
        q: 'Was ist im Fahrerservice enthalten?',
        a: 'Unser Fahrerservice umfasst ein modernes klimatisiertes Fahrzeug, einen erfahrenen englischsprachigen Fahrer Guide, Kraftstoff, Parkgebühren sowie Unterkunft und Verpflegung des Fahrers.',
      },
      {
        q: 'Bieten Sie einen Flughafentransfer an?',
        a: 'Ja, wir bieten einen zuverlässigen Transfer zum und vom internationalen Flughafen Bandaranaike (CMB) als Teil jeder Reise.',
      },
    ],
  },

  tours: {
    guideT1: 'So wählen Sie die passende private Sri Lanka Rundreise',
    guideB1: 'Legen Sie zuerst die Dauer fest. Zwei bis vier Tage eignen sich für einen ersten Eindruck von Kulturdreieck, Kandy, Ella und einer Safari. Fünf bis sieben Tage ergänzen die Südküste und das Teeland in ruhigem Tempo. Acht bis zehn Tage lassen Zeit für Wilpattu oder die Ostküste, Walbeobachtung in der Saison und entspannte Strandtage. Jede Tour ist privat, mit lokalem Fahrer, und die Route wird an Ihre Reisedaten angepasst.',
    guideT2: 'Tagestouren von überall in Sri Lanka',
    guideB2: 'Wenig Zeit? Unsere privaten Tagestouren nach Sigiriya, Kandy, Ella und Galle starten an Ihrem Hotel und enden am selben Tag, mit Fahrer und flexiblen Stopps. Sie passen auch als Ergänzung zu einer längeren Reise.',
    guideT3: 'Alle Sri Lanka Touren',
    guideT4: 'Was jede Tour enthält',
    guideB4: 'Ein privater Fahrer mit Fahrzeug, Abholung am Hotel und ein Tagesplan, den wir an Wetter, Parkzeiten und Ihr Tempo anpassen. Mahlzeiten und Eintritte unterscheiden sich je Tour, deshalb die Liste der Leistungen auf jeder Tourseite prüfen.',
    header: 'Sri Lanka Reisepakete',
    breadcrumb: 'Reisepakete',
    eyebrow: 'Private Rundreisen',
    title: 'Sri Lanka Reisepakete und Privatreisen',
    lead: 'Vergleichen Sie 7, 8 und 10 Tage Reisepakete sowie kürzere Privatreisen. Jeder Urlaub ist privat, massgeschneidert und mit lokalem Fahrer Guide  keine Gruppenbusse.',
    faqTitle: 'Häufig gestellte Fragen',
    faq: [
      {
        q: 'Sind diese Sri Lanka Reisen privat?',
        a: 'Ja, jede Reise ist zu 100 % privat. Sie reisen nur mit Ihrer eigenen Gruppe, Ihrem eigenen Fahrer Guide und Ihrem eigenen Fahrzeug und können die Route frei anpassen.',
      },
      {
        q: 'Was kostet eine private Sri Lanka Rundreise?',
        a: 'Die Preise hängen von der Personenzahl, der Hotelkategorie und der Saison ab. Kontaktieren Sie uns für ein transparentes, massgeschneidertes Angebot ohne versteckte Kosten.',
      },
      {
        q: 'Welche Reise eignet sich am besten für Erstbesucher?',
        a: 'Unsere 7- bis 10 tägigen Rundreisen sind ideal für Erstbesucher, da sie Kultur, Tierwelt, Bergland und Strande in einer ausgewogenen Route verbinden.',
      },
      {
        q: 'Kann ich nur einen privaten Fahrer buchen, ohne Hotelpaket?',
        a: 'Ja. Wahlen Sie ein komplettes Reisepaket mit Hotels oder nur den Fahrer Guide, wenn Sie Unterkünfte selbst buchen. Beide Varianten beinhalten einen erfahrenen privaten Fahrer Guide.',
      },
      {
        q: 'Was bedeuten urlaub sri lanka kosten?',
        a: 'Sri lanka urlaub kosten: Fahrer, Auto, Kraftstoff, oft Hotels. Safari und Eintritte extra oder im Angebot. Schreiben Sie uns für eine Zahl statt eines Werbepreises.',
      },
      {
        q: 'Bieten Sie Rundreise Sri Lanka und Baden?',
        a: 'Ja. Rundreise sri lanka und baden heisst: Kultur und Safari zuerst, dann zwei oder drei Strandnächte an West oder Südküste. Das ist keine reine All Inclusive Woche.',
      },
      {
        q: 'Ist das eine sri lanka pauschalreise?',
        a: 'Eine private sri lanka pauschalreise: Route, Fahrer und Hotel nach Wahl. Kein Check24, kein TUI Katalog, kein Flug im Preis. Urlaub sri lanka buchen Sie direkt bei uns vor Ort.',
      },
    ],
  },

  contact: {
    header: 'Kontakt',
    breadcrumb: 'Kontakt',
    eyebrow: 'Kontaktieren Sie uns',
    title: 'Planen Sie Ihre Sri Lanka Reise',
    lead: 'Erzählen Sie uns von Ihrem Traumurlaub in Sri Lanka und unser lokales Team antwortet innerhalb von 24 Stunden mit einer massgeschneiderten Reiseroute.',
    form: {
      name: 'Ihr Name',
      email: 'Ihre Email',
      phone: 'Ihre Telefonnummer',
      phonePlaceholder: '712345678',
      countryCode: 'Ländervorwahl',
      message: 'Ihre Nachricht',
      submit: 'Nachricht senden',
      sending: 'Wird gesendet…',
      success: 'Ihre Nachricht wurde erfolgreich gesendet!',
      successToast: 'Nachricht erfolgreich gesendet!',
      error: 'Beim Senden Ihrer Nachricht ist ein Fehler aufgetreten. Bitte versuchen Sie es später erneut.',
      errorToast: 'Nachricht konnte nicht gesendet werden',
      nameRequired: 'Bitte geben Sie Ihren Namen ein',
      emailRequired: 'Bitte geben Sie eine gültige Emailadresse ein',
      phoneRequired: 'Bitte geben Sie eine gültige Telefonnummer ein (7 bis 15 Ziffern)',
      messageRequired: 'Bitte geben Sie Ihre Nachricht ein',
      trustReply: 'Antwort in 24 Std.',
      trustPrivate: 'Private Anfrage',
    },
    infoTitle: 'Kontaktinformationen',
    infoSubtitle: 'Sprechen Sie direkt mit unserem Planungsteam in Sri Lanka.',
    address: 'No 302, Mahawaskaduwa, Waskaduwa, Kalutara North, Sri Lanka',
    responseTime: 'Innerhalb von 24 Stunden über WhatsApp meist schneller',
    labels: {
      headquarters: 'Hauptsitz',
      phone: 'Telefon',
      whatsapp: 'WhatsApp',
      email: 'Email',
      hours: 'Geschäftszeiten',
      response: 'Antwortzeit',
    },
    cta: {
      whatsapp: 'Per WhatsApp chatten',
      tripadvisor: 'TripAdvisor Bewertungen lesen',
      maps: 'In Google Maps öffnen',
    },
    trustTitle: 'Warum Reisende uns wahlen',
    trust: {
      experts: 'Lokale Experten aus Sri Lanka',
      tailored: 'Massgeschneiderte Touren',
      response: 'Schnelle Antwort innerhalb von 24 Stunden',
      travelers: 'Zufriedene Reisende seit 1992',
    },
    faqTitle: 'Häufig gestellte Fragen',
    faq: [
      {
        q: 'Wie schnell antworten Sie auf meine Anfrage?',
        a: 'Wir beantworten alle Reiseanfragen innerhalb von 24 Stunden, über WhatsApp meist deutlich schneller.',
      },
      {
        q: 'Kann ich Sie über WhatsApp kontaktieren?',
        a: 'Ja, WhatsApp ist der schnellste Weg, uns zu erreichen. Schreiben Sie uns jederzeit und unser lokales Team hilft Ihnen bei der Reiseplanung.',
      },
    ],
  },

  tour7: {
    header: '7 tägige Sri Lanka Reise',
    breadcrumb: '7 tägige Sri Lanka Reise',
    title: '7 tägige private Sri Lanka Rundreise',
    lead: 'Erleben Sie in sieben Tagen die Höhepunkte Sri Lankas: die Felsenfestung Sigiriya, die heilige Stadt Kandy, das malerische Bergland von Ella und eine unvergessliche Yala Safari  alles mit Ihrem privaten Fahrer Guide.',
    faqTitle: 'Häufig gestellte Fragen',
    faq: [
      {
        q: 'Was ist in der 7 tägigen Sri Lanka Reise enthalten?',
        a: 'Die Reise umfasst einen privaten Fahrer Guide, ein klimatisiertes Fahrzeug, alle Transfers und eine flexible Route über Sigiriya, Kandy, Ella und den Yala Nationalpark. Hotels können in Ihrer bevorzugten Kategorie hinzugefügt werden.',
      },
      {
        q: 'Reichen 7 Tage, um Sri Lanka zu sehen?',
        a: 'Sieben Tage sind eine perfekte Einführung in Sri Lanka und verbinden Kultur, Berglandschaft und eine Safari, ohne dass es hektisch wird.',
      },
      {
        q: 'Kann ich die 7 tägige Reise um einen Strandaufenthält verlängern?',
        a: 'Ja. Wir können problemlos zusätzliche Nächte an der Süd- oder Westküste für einen entspannten Strandabschluss Ihres Sri Lanka Urlaubs hinzufügen.',
      },
    ],
  },


  notFound: {
    title: 'Seite nicht gefunden',
    breadcrumb: '404',
    heading: 'Diese Seite wurde nicht gefunden',
    body: 'Der Link ist veraltet, falsch geschrieben oder die Seite wurde verschoben. Nutzen Sie die Links unten, um Ihre private Sri Lanka Reise weiter zu planen.',
    ctaHome: 'Zur Startseite',
    ctaTours: 'Reisepakete ansehen',
    ctaContact: 'Kontakt aufnehmen',
    helpfulLinks: 'Hilfreiche Links',
    linkDriver: 'Privater Fahrer Guide',
  },
  cancellation: {
    eyebrow: 'Buchungen und Änderungen',
    h1: 'Stornierungsbedingungen',
    heroText:
      'Diese Seite erklärt, wie Sundown Tours Sri Lanka mit Buchungsänderungen, Anzahlungen und Stornierungen für Privatreisen und Fahrerservices umgeht.',
    lastUpdated: 'Zuletzt aktualisiert: 29. Dezember 2026',
    backLink: 'Zurück zur Startseite',
    summaryTitle: 'Auf einen Blick',
    s1: 'Anfragen sind kostenlos \u2014 keine Kosten vor der Bestätigung',
    s2: 'Eine Anzahlung kann erforderlich sein, um Ihre Termine zu sichern',
    s3: 'Kostenlose Stornierung bis 1 Tag vor Reisebeginn',
    s4: 'Kontaktieren Sie uns per WhatsApp oder Email, um Änderungen anzufragen',
    sec1Title: '1. Vor der Bestätigung Ihrer Buchung',
    sec1P1:
      'Eine Anfrage zu senden oder ein Angebot zu erhalten, verpflichtet Sie nicht zur Reise. Sie können jederzeit vor Zahlung einer Anzahlung kostenlos zurücktreten.',
    sec1P2:
      'Wir bestätigen Verfügbarkeit, Reiseroutendetails und den Gesamtpreis schriftlich, bevor wir eine Zahlung anfordern.',
    sec2Title: '2. Anzahlung und Bestätigung',
    sec2P1:
      'Um Ihre bevorzugten Termine, Fahrzeug und Fahrer zu sichern, bitten wir möglicherweise um eine Anzahlung. Betrag und Fälligkeitsdatum werden in Ihrer Buchungsbestätigung klar angegeben.',
    sec2P2:
      'Ihre Reise gilt als bestätigt, sobald wir die vereinbarte Anzahlung erhalten und eine schriftliche Bestätigung senden. Der Restbetrag ist in der Regel vor oder bei Reisebeginn fällig, wie in Ihrer Bestätigung angegeben.',
    sec3Title: '3. Stornierung durch Sie',
    sec3Intro:
      'Wenn Sie eine bestätigte Buchung stornieren müssen, kontaktieren Sie uns bitte so schnell wie möglich. Rückerstattungen richten sich danach, wie weit im Voraus Sie stornieren:',
    tier1Label: '1 Tag oder mehr vor Reisebeginn:',
    tier1Text: 'volle Rückerstattung der geleisteten Anzahlung',
    tier3Label: 'Weniger als 1 Tag vor Reisebeginn oder Nichterscheinen:',
    tier3Text: 'die Anzahlung ist nicht erstattungsfahig',
    sec3Note:
      'Bereits angefallene Bank- oder Zahlungsanbietergebühren können von jeder Rückerstattung abgezogen werden. Für Sie vorausbezahlte Kosten bei Dritten (Parktickets, Hotelanzahlungen, Safari Jeeps usw.) werden nur erstattet, wenn diese Anbieter eine Rückerstattung zulassen.',
    sec4Title: '4. Änderungen Ihrer Buchung',
    sec4P1:
      'Terminänderungen, Routenanpassungen und Änderungen der Gruppengrösse sind oft möglich, wenn wir genügend Vorlaufzeit und Verfügbarkeit haben. Kleinere Änderungen, die mehr als 7 Tage vor der Reise vorgenommen werden, sind in der Regel kostenfrei.',
    sec4P2:
      'Grössere Änderungen kurz vor Ihrem Reisebeginn oder Änderungen, die eine Umbuchung vorausbezahlter Leistungen erfordern, können zusätzliche Kosten verursachen. Wir erklären Ihnen immer alle Gebühren, bevor Sie die Änderung bestätigen.',
    sec5Title: '5. Stornierung oder Änderungen durch Sundown Tours',
    sec5P1:
      'Wir stornieren bestätigte Reisen nur sehr selten. Sollten wir dies aufgrund einer Fahrzeugpanne, Krankheit des Fahrers oder eines anderen von uns zu verantwortenden Problems tun müssen, bieten wir einen alternativen Fahrer oder Fahrzeug an, verschieben Ihre Termine oder erstatten die für nicht erbrachte Leistungen gezahlten Betrage vollständig.',
    sec6Title: '6. Höhere Gewalt',
    sec6P1:
      'Ereignisse ausserhalb unserer angemessenen Kontrolle \u2014 wie schwere Unwetter, Naturkatastrophen, Unruhen, Gesundheitsbeschränkungen oder staatliche Reiseverbote \u2014 können Ihre Reise oder unsere Fähigkeit, bestimmte Routen zu befahren, beeinträchtigen.',
    sec6P2:
      'In solchen Fallen arbeiten wir nach besten Kräften mit Ihnen an einer Umplanung, sofern möglich. Ist eine Reise nicht durchführbar, werden Rückerstattungen fair basierend auf bereits erbrachten Leistungen und nicht ruckholbären Kosten bei Anbietern gehandhabt.',
    sec7Title: '7. Reiseversicherung',
    sec7P1:
      'Wir empfehlen eine Reiseversicherung, die Stornierung, Heilbehandlungskosten und Reiseunterbrechung abdeckt. Versicherungsansprüche werden direkt zwischen Ihnen und Ihrem Versicherer geregelt; wir können bei Bedarf unterstützende Unterlagen bereitstellen.',
    sec8Title: '8. So beantragen Sie eine Änderung oder Stornierung',
    sec8P1:
      'Bitte kontaktieren Sie uns, sobald sich Ihre Plane ändern. Der schnellste Weg, uns zu erreichen, ist WhatsApp; für schriftliche Nachweise ist Email geeignet.',
    whatsappLabel: 'WhatsApp:',
    emailLabel: 'Email:',
    locationLabel: 'Standort:',
    sec8P2:
      'Geben Sie Ihren Namen, Ihre Reisedaten und Ihre Buchungsreferenz (falls vorhanden) an, damit wir schnell antworten können.',
  },

  testimonials: {
    header: 'Kundenbewertungen',
    breadcrumb: 'Bewertungen',
    eyebrow: 'Kundenstimmen',
    title: 'Was unsere Kunden sagen',
    intro:
      'Lesen Sie aktuelles Feedback von Reisenden, die private Chauffeur Rundreisen bei uns gebucht haben. Die Bewertungen stammen aus unserem Live Bewertungs Widget und unserem TripAdvisor Profil: wir erfinden keine Erfahrungsberichte oder Sternebewertungen auf dieser Seite.',
    attribution:
      'Jede Bewertung ist der Plattform zugeordnet, auf der sie veröffentlicht wurde. Wenn Bewertungsschema in Suchergebnissen erscheint, muss es sichtbaren Plattform Bewertungen entsprechen.',
    ctaTripadvisor: 'TripAdvisor Bewertungen oeffnen',
    ctaWhatsapp: 'Per WhatsApp fragen',
    ctaTours: 'Private Tourpakete ansehen',
    topicsHeading: 'Verwandte Touren und Guides',
    widgetHeading: 'Kundenbewertungen',
    widgetLoading: 'Bewertungen werden geladen…',
    topics: {
      toursTitle: 'Bewertungen zu Tourpaketen',
      toursBody: 'Mehrtaegige private Routen, die Gaeste nach dem Lesen von Bewertungen haeufig buchen.',
      toursLink: 'Tourpakete ansehen',
      safariTitle: 'Safari-Erlebnisse',
      safariBody: 'Planen Sie Yala- und Wildtiertage mit unserem Safariguide und klaeren Sie Details per WhatsApp.',
      safariLink: 'Safariguide lesen',
      familyTitle: 'Familienreisen',
      familyBody: 'Tempotipps fuer private Familientouren mit Kindern unterschiedlichen Alters.',
      familyLink: 'Familientouren Guide',
      honeymoonTitle: 'Flitterwochen und Paare',
      honeymoonBody: 'Private Routen mit Kultur, Teeland und Strandzeit fuer Paare.',
      honeymoonLink: 'Flitterwochen-Guide',
      driverTitle: 'Privater Chauffeur',
      driverBody: 'Was ein Fahrerguide Service umfasst und wie europaeische Gaeste ihn typischerweise nutzen.',
      driverLink: 'Privater Fahrerguide',
      destinationsTitle: 'Reiseziele',
      destinationsBody: 'Ausfuehrliche Zielseiten zu Sigiriya, Ella, Yala, Kandy, Dambulla und Galle.',
      destinationsLink: 'Reiseziele entdecken',
    },
    ariaCarousel: 'Kundenstimmen',
    ariaSlide: 'Kundenstimme',
  },

  destinationsHub: {
    s1t: 'So wählen Sie Ihre Reiseziele in Sri Lanka',
    s1b: 'Sri Lanka ist eine kleine Insel, aber die Fahrzeiten auf der Straße sind lang. Gruppieren Sie die Orte nach Region: Kulturdreieck (Sigiriya, Dambulla, Polonnaruwa, Anuradhapura), Bergland (Kandy, Nuwara Eliya, Ella), Südküste (Galle, Mirissa, Weligama, Hiriketiya), Safariparks (Yala, Kalpitiya) und Ostküste (Trincomalee, Arugam Bay). Die meisten Reisenden verbinden drei oder vier Regionen.',
    s2t: 'Reiseziele nach Jahreszeit',
    s2b: 'Von Dezember bis März sind West und Südküste am besten. Von Mai bis September sind Ostküste, Kulturdreieck und viele Safariparks stärker. Das Bergland ist von Januar bis März am angenehmsten. Prüfen Sie jede Zielseite und unseren Ratgeber zur besten Reisezeit, bevor Sie entscheiden.',
    s3t: 'Mit einem privaten Fahrer besuchen',
    s3b: 'Ein privater Fahrer verbindet diese Orte nach Ihrem Zeitplan, mit Stopps an Aussichtspunkten, Teeplantagen und lokalen Lokalen. Wählen Sie ein Reiseziel, schicken Sie uns Ihre Reisedaten und buchen Sie direkt bei unserem lokalen Team in Sri Lanka: Sie erhalten ein kostenloses Angebot für eine eigene Route oder eine unserer privaten Touren von 2 bis 10 Tagen, ohne Zwischenhändler.',
    faqT: 'Fragen zu Reisezielen in Sri Lanka',
    q1: 'Welche Orte in Sri Lanka sollte man gesehen haben?',
    a1: 'Am beliebtesten sind Sigiriya, Kandy, Ella, der Yala Nationalpark, das Fort von Galle und Mirissa, dazu kommen Nuwara Eliya, Polonnaruwa, Anuradhapura und Trincomalee. Wir planen sie als private Rundreise mit Fahrer, die Sie direkt bei uns buchen.',
    q2: 'Wie viele Reiseziele schafft man in 7 Tagen?',
    a2: 'Die meisten Reisenden besuchen bequem vier oder fünf, zum Beispiel Sigiriya, Kandy, Ella, Yala und die Südküste, mit einem längeren Fahrtag zwischen den Regionen.',
    h1: 'Beste Reiseziele in Sri Lanka',
    breadcrumb: 'Reiseziele',
    lead: 'Von der Felsenfestung Sigiriya über Yalas Leopardenland und die Teehügel von Ella bis zum Fort von Galle: Hier finden Sie die Orte, die jede Sri Lanka Rundreise prägen, mit Fahrzeiten, bester Reisezeit und Tipps für den privaten Fahrer.',
    relatedTitle: 'Verwandte Reiseziele',
  },
  guidesHub: {
    h1: 'Sri Lanka Reiseführer',
    breadcrumb: 'Reiseführer',
    lead: 'Praktische, lokal geschriebene Guides zu Visa, Reisezeiten, Wildtieren, Stranden und Reisen mit privatem Fahrer in Sri Lanka.',
    relatedTitle: 'Verwandte Guides',
    cardCta: 'Guide lesen',
    restaurantsTitle: 'Wo essen',
    restaurantLink: 'Sundown Beach Restaurant',
    foodGuideLink: 'Sri Lanka Kulinarik Ratgeber',
  },

  restaurantsExplore: {
    h1: 'Essen in Sri Lanka: Küste, Galle Fort und Sundown Beach Restaurant',
    breadcrumb: 'Restaurants',
    intro:
      'Gut essen in Sri Lanka heisst nicht eine einzige „Beste Restaurants“-Liste, sondern die Mahlzeit zur Küste, zur Uhrzeit und zur Reststrecke nach dem Abendessen passend zu wahlen. Reis und Curry ist das Alltagsgericht im Inland; gegrillter Fisch prägt Süd und Westküste; Galle Fort mischt koloniale Speisesäle mit gutem Kaffee. Diese Seite erklärt, wo Privatreisende wirklich essen, und listet danach die komplette Karte des Sundown Beach Restaurant in Waskaduwaunsere Küchenstation zwischen Colombo und Galle.',
    aroundTitle: 'Essen während einer Rundreise',
    aroundBody:
      'Auf einer Chauffeur Rundreise ist das Mittagessen meist ein Reis und Curry Haus, gewählt nach Sauberkeit und Tempo, kein langer Gourmetstopp. Das Abendessen ist die echte Wahl: Hotelrestaurant, Strandgrill oder die Stadt, in der Sie übernachten. Klaren Sie vor ganzer Fisch- oder Krabbenbestellung, ob der Preis pro Kilo oder pro Portion giltdie häufigste Rechnungsüberraschung an der Südküste.\n\nVegetarier kommen gut klar, wenn sie Gemüsecurries ohne Maledivenfisch verlangen; Veganer sollten das klar sagen. Trinken Sie versiegeltes Wasser. 5 bis 10 % Trinkgeld reichen, wenn Service nicht schon enthalten ist.',
    westTitle: 'Westküste: Negombo, Kalutara und Waskaduwa',
    westBody:
      'An der Westküste landen die meisten Europaflüge: erstes und letztes Essen einer Reise finden oft hier statt. Negombo hat Touristengrills am Strand; Colombo bietet Hotelrestaurants und einige starke lokale Reis und Curry Stuben. Zwischen Kalutara und Waskaduwa ist der Fang lokalThunfisch, Seer, Garnelen und Krabbeam selben Tag gekocht.\n\nDas Sundown Beach Restaurant liegt auf diesem Abschnitt (Nr. 302, Mahawaskaduwa, Waskaduwa). Gäste unserer Privattouren halten oft für ein Meeresfrüchte Mittagessen oder ein letztes Abendessen vor dem CMB Abflug. Täglich 8:00 bis 22:00 Uhr; Tisch unter +94 70 629 3585.',
    southTitle: 'Südküste und Galle Fort',
    southBody:
      'Unawatuna, Mirissa und Tangalle sind am stärksten bei schlicht gegrilltem Fisch mit Limette, Chili und Knoblauchbutter. Im Galle Fort servieren umgebaute holländische Häuser sri lankische Gewürze mit internationaler Technik; Preise steigen innerhalb der Mauern, die Qualität ist meist zuverlässig. Kombinieren Sie einen Vormittag auf den Wallen mit Mittagessen im Fortoder eine spätere Mahlzeit an der Küste Kalutara und Waskaduwa, wenn Sie nach Norden zurückfahren.\n\nFür eine breitere Einführung zu Hoppers, Kottu und Schärfegraden lesen Sie unseren Küchen Guide. Die Karte unten ist die des Sundown Beach Restaurant, keine generische Insel Liste.',
    title: 'Nahe Reiseziele und Touren entdecken',
    lead: 'Das Sundown Beach Restaurant in Waskaduwa lässt sich leicht mit Stopps an der Sudwestkuste und Tagestouren kombinierenGalle Fort, Strande und private Chauffeur Routen.',
    contactCta: 'Private Tour planen',
    faqTitle: 'FAQ Restaurants und Sundown Beach',
    faq: [
      {
        q: 'Ist das Sundown Beach Restaurant auch für Nicht Hotelgäste offen?',
        a: 'Ja. Es ist ein Küstenrestaurant in Waskaduwa, täglich 8:00 bis 22:00 Uhr. Sie müssen kein Sundown Tours Paket gebucht haben, um einen Tisch zu reservieren.',
      },
      {
        q: 'Wo am Ankunftsabend nach CMB essen?',
        a: 'Die meisten Gäste bleiben bei Negombo oder an der Westküste (Kalutara/Waskaduwa) und essen lokal, statt noch nach Galle zu fahren. Das Sundown Beach Restaurant ist ein unkomplizierter Meeresfrüchte Stopp auf diesem Abschnitt.',
      },
      {
        q: 'Sind Meeresfrüchte pro Portion oder pro Kilo?',
        a: 'Im Sundown Beach Restaurant gelten die Listenpreise pro Gericht. Anderswo an der Südküste immer Kilo versus Portion klaren, bevor Sie ganzen Fisch oder Krabbe bestellen.',
      },
      {
        q: 'Können Restaurantstopps in eine Privattour?',
        a: 'Ja. Nennen Sie Ernahrungsbedürfnisse bei der Buchung. Mittagessen folgt der Fahrzeit; Abendessen kann im Sundown Beach Restaurant sein, wenn Sie an der Westküste schlafen, oder in Galle Fort / einem Strandort an Sudkustennächten.',
      },
    ],
  },

  bookingSuccess: {
    heroTitle: 'Buchung bestätigt!',
    thankYouPrefix: 'Vielen Dank,',
    emailSentTo: 'Eine Bestätigungsemail wurde gesendet an',
    tagline: 'Private Sri Lanka Touren',
    confirmedBadge: 'BESTÄTIGT',
    issued: 'Ausgestellt am',
    travelerDetails: 'Reisendenangaben',
    tourDetails: 'Tourdetails',
    paymentSummary: 'Zahlungsübersicht',
    name: 'Name',
    email: 'Email',
    phone: 'Telefon',
    country: 'Land',
    travelDate: 'Reisedatum',
    travelers: 'Reisende',
    personSingular: 'Person',
    personPlural: 'Personen',
    tour: 'Tour',
    duration: 'Dauer',
    tourType: 'Tourtyp',
    hotelCategory: 'Hotelkategorie',
    guideOption: 'Guide',
    guideLanguage: 'Guide Sprache',
    payment: 'Zahlungsmethode',
    payAtDestination: 'Später zahlen (Zahlung vor Ort)',
    description: 'Beschreibung',
    qty: 'Anz.',
    amount: 'Betrag',
    tourPackageFallback: 'Reisepaket',
    subtotal: 'Zwischensumme',
    amountPaid: 'Bezahlter Betrag',
    amountDue: 'Offener Betrag',
    presentInvoice:
      'Bitte legen Sie diese Rechnung bei Ankunft vor. Unser Team kontaktiert Sie, falls noch Angaben benötigt werden.',
    thanks: 'Vielen Dank für Ihre Buchung geniessen Sie Ihr Sri Lanka Abenteuer!',
    printInvoice: 'Rechnung drucken',
    backHome: 'Zur Startseite',
    defaultTravelerName: 'Reisender',
    emptyValue: '—',
  },

  seo: {
    home: {
      title: 'Privatreise Sri Lanka mit Fahrer | 5 bis 10 Tage',
      description:
        'Private Rundreise Sri Lanka mit Fahrer für Reisende aus Europa. Flexible 5 bis 10 Tage Routen, lokales Team seit 1992. Jetzt unverbindlich anfragen.',
      keywords: 'Privatreise Sri Lanka, Rundreise mit Fahrer, Sri Lanka Urlaub privat',
    },
    tours: {
      title: 'Sri Lanka Rundreisen privat mit Fahrer | 4 bis 10 Tage',
      description:
        'Sri Lanka Rundreisen privat mit Fahrer von 4 bis 10 Tagen, mit Kultur, Safari und Strand. Individuell statt Gruppenbus. Jetzt unverbindlich anfragen.',
      keywords: 'Sri Lanka Rundreise, Sri Lanka Rundreise 7 Tage, Privatreise Sri Lanka mit Fahrer, Sri Lanka Reise 10 Tage',
    },
    services: {
      title: 'Privater Chauffeur und Tourservice | Sri Lanka',
      description:
        'Privatreisen mit Fahrer, maßgeschneiderte Rundreisen und Tagesausflüge auf Sri Lanka. Flexibles Tempo, Flughafentransfer. Jetzt anfragen. Flexibel planen.',
      keywords: 'Chauffeur Sri Lanka, privater Fahrer, maßgeschneiderte Tour, Tagesausflug Sri Lanka',
    },
    about: {
      title: 'Über Sundown Tours | Privatreisen seit 1992',
      description:
        'Sundown Tours plant seit 1992 private Rundreisen mit Fahrer auf Sri Lanka. Lokales Team für europäische Gäste. Jetzt anfragen für Ihr Angebot.',
      keywords: 'Sundown Tours, Sri Lanka Reiseveranstalter, Privatreise seit 1992, lokaler Fahrer',
    },
    contact: {
      title: 'Kontakt Sundown Tours | Angebot Sri Lanka',
      description:
        'Planen Sie eine Privatreise Sri Lanka mit Fahrer. Senden Sie Daten und Wünsche; wir antworten meist binnen eines Tages. Jetzt anfragen für ein Angebot.',
      keywords: 'Kontakt Sri Lanka Reise, Angebot Privatreise, Fahrer buchen',
    },
    tour7: {
      title: 'Sri Lanka Rundreise 7 Tage privat | Wilpattu und Mirissa',
      description:
        'Sri Lanka Rundreise 7 Tage privat mit Fahrer: Wilpattu Safari, Sigiriya, Kandy, Ella und Mirissa Strand. Jetzt Angebot anfragen. Team seit 1992.',
      keywords: 'Sri Lanka Rundreise 7 Tage, Sri Lanka 7 Tage Privatreise, Rundreise mit Fahrer',
    },
    tour10: {
      title: 'Sri Lanka Rundreise 10 Tage privat | Ganze Insel Highlights',
      description:
        'Sri Lanka Rundreise 10 Tage privat mit Fahrer: Wilpattu, Anuradhapura, Sigiriya, Kandy, Ella und Mirissa Strand. Jetzt Angebot anfragen. Team seit 1992.',
      keywords: 'Sri Lanka Rundreise 10 Tage, Sri Lanka 10 Tage Privatreise, Rundreise mit Fahrer',
    },
    tour8: {
      title: 'Sri Lanka Rundreise 8 Tage privat | Yala und Mirissa Strand',
      description:
        'Sri Lanka Rundreise 8 Tage privat mit Fahrer: Pidurangala, Sigiriya, Kandy, Teeland, Ella, Yala Safari und Mirissa. Jetzt Angebot anfragen. Team seit 1992.',
      keywords: 'Sri Lanka Rundreise 8 Tage, Sri Lanka 8 Tage Privatreise, Rundreise mit Fahrer',
    },
    tour6: {
      title: 'Sri Lanka Rundreise 6 Tage privat | Yala Safari und Strand',
      description:
        'Sri Lanka Rundreise 6 Tage privat mit Fahrer: Kulturerbe, Hügelland, Yala Safari und Strand. Privater Fahrer, 4 Sterne Hotels. Jetzt Angebot anfragen.',
      keywords: 'Sri Lanka Rundreise 6 Tage, Sri Lanka 6 Tage Privatreise, Rundreise mit Fahrer',
    },
    tour5: {
      title: 'Sri Lanka Rundreise 5 Tage privat | Teeland und Küste',
      description:
        'Sri Lanka Rundreise 5 Tage privat mit Fahrer: Sigiriya, Kandy, Teeland Nuwara Eliya, Ella und Südküste. Jetzt Angebot anfragen. Team seit 1992.',
      keywords: 'Sri Lanka Rundreise 5 Tage, Sri Lanka 5 Tage Privatreise, Rundreise mit Fahrer',
    },
    tour4: {
      title: 'Sri Lanka Rundreise 4 Tage privat | Kandy, Ella und Yala',
      description:
        'Sri Lanka Rundreise 4 Tage privat mit Fahrer: Kandy, Ella, Yala Safari und Südküste. Privater Fahrer, 4 Sterne Hotels. Jetzt Angebot anfragen.',
      keywords: 'Sri Lanka Rundreise 4 Tage, Sri Lanka 4 Tage Privatreise, Rundreise mit Fahrer',
    },
    tour2ek: {
      title: 'Sri Lanka Rundreise 2 Tage privat | Ella und Kandy',
      description:
        'Sri Lanka Rundreise 2 Tage privat mit Fahrer: Ella, Kandy und Elefanten in Udawalawe, Flughafentransfer. Privater Fahrer, 4 Sterne Hotels. Team seit 1992.',
      keywords: 'Sri Lanka Rundreise 2 Tage, Sri Lanka 2 Tage Privatreise, Rundreise mit Fahrer',
    },
    tour2ey: {
      title: 'Sri Lanka Rundreise 2 Tage privat | Ella und Yala Safari',
      description:
        'Sri Lanka Rundreise 2 Tage privat mit Fahrer: Ella Berglandschaft und Yala Jeepsafari, Flughafentransfer. Jetzt Angebot anfragen. Team seit 1992.',
      keywords: 'Sri Lanka Rundreise 2 Tage, Sri Lanka 2 Tage Privatreise, Rundreise mit Fahrer',
    },
    ellaDay: {
      title: 'Sri Lanka Tagesausflug Ella mit Fahrer | Nine Arch',
      description:
        'Sri Lanka Tagesausflug Ella mit Fahrer: Nine Arch Bridge, Teeplantagen und Zugfahrt. Flexibler Ablauf, nur Ihre Gruppe. Jetzt Angebot anfragen.',
      keywords: 'Sri Lanka Tagesausflug Ella, Ella Tagestour mit Fahrer, Privattour Sri Lanka',
    },
    galleDay: {
      title: 'Sri Lanka Tagesausflug Galle mit Fahrer | Fort',
      description:
        'Sri Lanka Tagesausflug Galle mit Fahrer: Galle Fort, Altstadt und Südküste. Flexibler Ablauf, nur Ihre Gruppe. Jetzt Angebot anfragen. Team seit 1992.',
      keywords: 'Sri Lanka Tagesausflug Galle, Galle Tagestour mit Fahrer, Privattour Sri Lanka',
    },
    kandyDay: {
      title: 'Sri Lanka Tagesausflug Kandy mit Fahrer | Zahntempel',
      description:
        'Sri Lanka Tagesausflug Kandy mit Fahrer: Zahntempel, Kandy See und Teefabrik mit Plantage. Flexibler Ablauf, nur Ihre Gruppe. Jetzt Angebot anfragen.',
      keywords: 'Sri Lanka Tagesausflug Kandy, Kandy Tagestour mit Fahrer, Privattour Sri Lanka',
    },
    sigiriyaDay: {
      title: 'Sri Lanka Tagesausflug Sigiriya mit Fahrer | Löwenfelsen',
      description:
        'Sri Lanka Tagesausflug Sigiriya mit Fahrer: Löwenfelsen, Dambulla Höhlentempel und Dörfer. Flexibler Ablauf, nur Ihre Gruppe. Jetzt Angebot anfragen.',
      keywords: 'Sri Lanka Tagesausflug Sigiriya, Sigiriya Tagestour mit Fahrer, Privattour Sri Lanka',
    },
    destinations: {
      title: 'Sri Lanka Reiseziele | Beste Orte und Rundreisen',
      description:
        'Die schönsten Reiseziele in Sri Lanka: Sigiriya, Ella, Yala, Kandy, Galle und Mirissa. Private Rundreise mit Fahrer, direkt buchen, kostenloses Angebot.',
      keywords: 'Sri Lanka Reiseziele, Sri Lanka Sehenswürdigkeiten, Sri Lanka Rundreise mit Fahrer, Sigiriya Ella Yala, Sri Lanka Orte',
    },
    guides: {
      title: 'Sri Lanka Reiseführer | Tipps für Privatreisen',
      description:
        'Praktische Guides: beste Reisezeit, Tipps zum privaten Fahrer und Visagrundlagen für Europa. Besser planen. Jetzt anfragen. Lokales Team vor Ort.',
      keywords: 'Sri Lanka Reiseführer, beste Reisezeit, privater Fahrer Tipps, Visa Sri Lanka',
    },
    destSigiriya: {
      title: 'Sigiriya Felsen besteigen | Tour mit Fahrer',
      description:
        'Sigiriya Löwenfelsen privat besuchen: Aufstieg, beste Uhrzeit und Kombination mit Dambulla. Direkt buchen beim lokalen Team, kostenloses Angebot.',
      keywords: 'Sigiriya Felsen besteigen, Sigiriya Löwenfelsen, Sigiriya Tagestour, Sigiriya Dambulla Tour, Sri Lanka Rundreise mit Fahrer',
    },
    destElla: {
      title: 'Ella Sri Lanka | Nine Arch Bridge und Teeland',
      description:
        'Ella planen: Nine Arch Bridge, Little Adams Peak, Ella Rock und Zugfahrt. Private Tour mit Fahrer direkt buchen, kostenloses Angebot vom lokalen Team.',
      keywords: 'Ella Sri Lanka, Nine Arch Bridge, Little Adams Peak, Ella Rock, Zugfahrt Kandy Ella, Ella Privattour',
    },
    destYala: {
      title: 'Yala Nationalpark Safari | Leoparden privat',
      description:
        'Yala Safari mit Fahrer und Tracker: Leopardenchancen, beste Zeit und Kombination mit Ella oder Südküste. Direkt buchen, kostenloses Angebot.',
      keywords: 'Yala Nationalpark, Yala Safari, Leoparden Safari Sri Lanka, Yala Jeepsafari, Yala Privatsafari',
    },
    destKandy: {
      title: 'Kandy Sri Lanka | Zahntempel und Tour mit Fahrer',
      description:
        'Kandy entdecken: Zahntempel, Kandy See, Botanischer Garten und Perahera Fest. Private Rundreise mit Fahrer direkt buchen, kostenloses Angebot.',
      keywords: 'Kandy Sri Lanka, Zahntempel Kandy, Kandy Sehenswürdigkeiten, Kandy Tagestour, Esala Perahera',
    },
    destDambulla: {
      title: 'Dambulla Höhlentempel | Goldener Tempel privat',
      description:
        'Dambulla Höhlentempel mit Fahrer besuchen: fünf Höhlen, Buddhastatuen, Aufstiegstipps und Kombination mit Sigiriya. Direkt buchen, Angebot gratis.',
      keywords: 'Dambulla Höhlentempel, Goldener Tempel Dambulla, Dambulla Sri Lanka, Dambulla Sigiriya Tour',
    },
    destGalle: {
      title: 'Galle Fort Sri Lanka | Südküste privat entdecken',
      description:
        'Galle Fort mit Fahrer: Festungsmauern, Leuchtturm und Südküste. Tagesausflug oder Teil der Rundreise, direkt beim lokalen Team buchen, Angebot gratis.',
      keywords: 'Galle Fort, Galle Sri Lanka, Galle Tagesausflug, Südküste Sri Lanka Rundreise, Galle Sehenswürdigkeiten',
    },
    guideBestTime: {
      title: 'Beste Reisezeit Sri Lanka | Saisonguide',
      description:
        'Wann Sri Lanka bereisen: Trockenfenster je Küste und Hügelland, Monsunhinweise und Routenwechsel. Jetzt anfragen für Ihre Daten. Fuer Gäste aus Europa.',
      keywords: 'beste Reisezeit Sri Lanka, Wetter Sri Lanka, Monsun, Trockenzeit Tour',
    },
    guideVisa: {
      title: 'Sri Lanka Visum und ETA | Kurzguide Europa',
      description:
        'ETA und Einreisebasics für Reisende aus Europa vor einer Privatreise. Praktische Hinweise, keine Rechtsberatung. Jetzt anfragen. Fuer Gäste aus Europa.',
      keywords: 'Sri Lanka Visum, Sri Lanka ETA, Einreise Europa, Reisedokumente',
    },
    guidePrivateDriver: {
      title: 'Privater Fahrer Sri Lanka | Rundreise mit Fahrer: Tipps',
      description:
        'Was ein privater Fahrer auf Sri Lanka umfasst: Fahrzeug, Tempo, Hotelstops und typische Abläufe für Europagäste. Jetzt anfragen. Lokales Team vor Ort.',
      keywords: 'privater Fahrer Sri Lanka, Chauffeur Guide, Privatreise mit Fahrer',
    },
    guideBudget: {
      title: 'Sri Lanka Budget Reiseführer | Kosten und Geld Tipps',
      description:
        'Tagesbudget, Bargeld und Geldautomaten, Trinkgeld und wofür Ihr Geld bei einer Privatreise anfällt praktische Tipps für Reisende.',
      keywords: 'Sri Lanka Budget, Sri Lanka Kosten, Geld Tipps Sri Lanka, Reisebudget',
    },
    guideWildlife: {
      title: 'Sri Lanka Wildlife Guide | Elefanten, Leoparden und Wale',
      description:
        'Wo Sie Elefanten, Leoparden, Wale und Vogel in Sri Lanka sehen Nationalparks, Jahreszeiten und die besten Beobachtungsorte.',
      keywords: 'Sri Lanka Wildlife, Elefanten Sri Lanka, Leoparden Safari, Walbeobachtung Sri Lanka',
    },
    guideSafari: {
      title: 'Sri Lanka Safari Guide | Yala, Udawalawe und Jeep Tipps',
      description:
        'Jeep Safari planen: Yala vs Udawalawe, Buchungstipps, Parkeintritt und was Sie bei einer morgendlichen oder nachmittäglichen Pirschfahrt erwartet.',
      keywords: 'Sri Lanka Safari, Yala Safari, Udawalawe Jeep Safari, Safari Buchung',
    },
    guideBeaches: {
      title: 'Sri Lanka Strande | Süd, West und Ostküste',
      description:
        'Sri Lanka Strande nach Saison: Bentota, Mirissa, Weligama, Ostküste Trincomalee. Welche Küste zu Ihren Reisedaten passt.',
      keywords: 'sri lanka strande, strande sri lanka, sri lanka strand, ostküste sri lanka, Mirissa, Bentota',
    },
    guideTeaCountry: {
      title: 'Sri Lanka Tee Land Guide | Hochland und Plantagen',
      description:
        'Nuwara Eliya, Ella und Teeplantagen im Hochlandagenbesuche, Panoramazuge und Wanderwege in den Bergen.',
      keywords: 'Sri Lanka Tee Land, Nuwara Eliya, Ella Hochland, Teeplantagen Sri Lanka',
    },
    guideFood: {
      title: 'Essens Guide Sri Lanka | Reis Curry und Streetfood',
      description:
        'Sri lankische Küche: Reis und Curry, Hoppers, Kottu, Gewürze und Streetfood, die Sie probieren sollten und wie Sie bestellen.',
      keywords: 'Sri Lanka Essen, Reis und Curry, Streetfood Sri Lanka, sri lankische Küche',
    },
    guidePacking: {
      title: 'Packliste Sri Lanka | Kleidung und Reise Utensilien',
      description:
        'Praktische Packliste für Sri Lankaleidung für Hitze und kühles Hochland, Tempelkleidung, Safari Ausrüstung und Essentials.',
      keywords: 'Packliste Sri Lanka, was einpacken Sri Lanka, Reiseutensilien Sri Lanka',
    },
    guideSafety: {
      title: 'Sri Lanka Sicherheit | Ist die Reise sicher?',
      description:
        'Sri Lanka Sicherheit für Reisende aus Deutschland: Strassen, Betrug, Wildtiere, Gesundheit und Reisen mit privatem Fahrer Guide.',
      keywords: 'sri lanka sicherheit, ist Sri Lanka sicher, Reisesicherheit Sri Lanka',
    },
    cancellation: {
      title: 'Stornobedingungen | Sundown Tours Sri Lanka',
      description:
        'Stornoregeln für private Sri Lanka Touren: kostenlose Stornierung bis 1 Tag vor Reisebeginn. Anzahlung, Erstattung und Änderungen einfach und klar erklärt.',
      keywords: 'Storno Sri Lanka Tour, kostenlos stornieren 1 Tag, Sundown Tours Policy',
    },
    restaurants: {
      title: 'Essen auf Sri Lanka | Küste und Tour Tipps',
      description:
        'Wo Gäste auf Privatreisen essen: Meeresfrüchte an der Küste, Reis und Curry sowie das Sundown Beach Restaurant in Waskaduwa. Jetzt anfragen.',
      keywords: 'Restaurants Sri Lanka, Sundown Beach Restaurant, Essen auf Rundreise',
    },
    testimonials: {
      title: 'Kundenbewertungen | Sundown Tours Sri Lanka',
      description:
        'Echte Bewertungen unserer privaten Rundreisen mit Fahrer von Gästen aus Europa. Live Feedback und TripAdvisor. Sicher planen und jetzt anfragen.',
      keywords: 'Kundenbewertungen Sri Lanka, Bewertungen Privatreise, Sundown Tours',
    },
    privacy: {
      title: 'Datenschutzerklärung | Sundown Tours Sri Lanka',
      description: 'Lesen Sie die Datenschutz und Analyse Cookie Richtlinie von Sundown Tours Sri Lanka.',
      keywords: 'Datenschutz',
    },
    destColombo: {
      title: 'Colombo Sri Lanka | Flughafen CMB und erste Nacht',
      description:
        'Colombo und Flughafen CMB: Stadt oder Negombo für die erste Nacht, Transferzeiten und Tipps. Privaten Transfer und Rundreise direkt buchen.',
      keywords: 'Colombo Sri Lanka, Flughafen Colombo, CMB Transfer, Colombo Sehenswürdigkeiten, Flughafentransfer Sri Lanka',
    },
    destNegombo: {
      title: 'Negombo Sri Lanka | Strand nahe Flughafen Colombo',
      description:
        'Negombo als erste Nacht nach der Landung: 20 bis 40 Minuten vom Flughafen. Privaten Transfer und Rundreise direkt buchen, kostenloses Angebot.',
      keywords: 'Negombo Sri Lanka, Negombo Flughafen, erste Nacht Sri Lanka, Negombo Strand, Flughafentransfer Negombo',
    },
    destBentota: {
      title: 'Bentota Sri Lanka | Strandurlaub an der Westküste',
      description:
        'Bentota Strandurlaub: beste Zeit, Fluss und Strand, Anreise ab Flughafen. Private Rundreise mit Fahrer direkt buchen, kostenloses Angebot.',
      keywords: 'Bentota Sri Lanka, Bentota Strand, Westküste Sri Lanka, Bentota Urlaub, Strandurlaub Sri Lanka',
    },
    destMirissa: {
      title: 'Mirissa Walbeobachtung | Strand und Südküste',
      description:
        'Mirissa Walbeobachtung von November bis April, Strand und Coconut Tree Hill. Private Südküstenroute mit Fahrer direkt buchen, Angebot gratis.',
      keywords: 'Mirissa Walbeobachtung, Mirissa Sri Lanka, Mirissa Strand, Wale Sri Lanka, Südküste Tour',
    },
    destWeligama: {
      title: 'Weligama Sri Lanka | Surfen für Anfänger',
      description:
        'Weligama Surfstrand zwischen Galle und Mirissa: Anfängerkurse, Saison und Stelzenfischer. Private Südküstenroute direkt buchen, Angebot gratis.',
      keywords: 'Weligama Sri Lanka, Weligama Surfen, Surfkurs Sri Lanka, Südküste Rundreise, Stelzenfischer',
    },
    destHiriketiya: {
      title: 'Hiriketiya Sri Lanka | Surfbucht an der Südküste',
      description:
        'Hiriketiya: kleine Surfbucht bei Dikwella mit Cafés, Wellen und Strand. Beste Zeit und Anreise. Private Südküstenroute direkt buchen, Angebot gratis.',
      keywords: 'Hiriketiya Sri Lanka, Hiriketiya Surfen, Hiri Beach, Südküste Sri Lanka, Surfen Sri Lanka',
    },
    destNuwaraEliya: {
      title: 'Nuwara Eliya Sri Lanka | Teeland und Horton Plains',
      description:
        'Nuwara Eliya im Teeland: Teeplantagen, Horton Plains und World’s End. Private Rundreise mit Fahrer direkt buchen, kostenloses Angebot.',
      keywords: 'Nuwara Eliya Sri Lanka, Teeland Sri Lanka, Horton Plains, World’s End, Rundreise Hochland',
    },
    destAnuradhapura: {
      title: 'Anuradhapura Sri Lanka | Heilige Stadt privat',
      description:
        'Anuradhapura mit Fahrer: Bodhi Baum, weiße Dagobas und Mihintale. Zeitplan und Kleidung. Private Kulturdreieck Tour direkt buchen, Angebot gratis.',
      keywords: 'Anuradhapura Sri Lanka, Anuradhapura Sehenswürdigkeiten, Kulturdreieck Rundreise, Mihintale, Sri Maha Bodhi',
    },
    destPolonnaruwa: {
      title: 'Polonnaruwa Sri Lanka | Ruinen mit Fahrer',
      description:
        'Polonnaruwa Ruinen mit Fahrer: Gal Vihara, Königspalast und Minneriya Elefanten. Private Kulturdreieck Tour direkt buchen, kostenloses Angebot.',
      keywords: 'Polonnaruwa Sri Lanka, Polonnaruwa Ruinen, Gal Vihara, Kulturdreieck Rundreise, Minneriya Safari',
    },
    destTrincomalee: {
      title: 'Trincomalee Sri Lanka | Strände der Ostküste',
      description:
        'Trincomalee, Nilaveli und Uppuveli: Strand, Pigeon Island und beste Zeit (Mai bis September). Private Rundreise mit Fahrer direkt buchen, Angebot gratis.',
      keywords: 'Trincomalee Sri Lanka, Nilaveli Strand, Uppuveli, Ostküste Sri Lanka, Pigeon Island',
    },
    destArugamBay: {
      title: 'Arugam Bay Sri Lanka | Surfen an der Ostküste',
      description:
        'Arugam Bay: Surfspots, Kumana Nationalpark und beste Zeit von Mai bis September. Private Tour mit Fahrer direkt buchen, kostenloses Angebot.',
      keywords: 'Arugam Bay Sri Lanka, Arugam Bay Surfen, Ostküste Sri Lanka, Kumana Nationalpark, Surfen Sri Lanka',
    },
    destKalpitiya: {
      title: 'Kalpitiya Sri Lanka | Kitesurfen und Delfine',
      description:
        'Kalpitiya: Kitesurfen in der Lagune, Delfintouren und Wilpattu Safari. Anreise ab Negombo. Private Tour mit Fahrer direkt buchen, Angebot gratis.',
      keywords: 'Kalpitiya Sri Lanka, Kitesurfen Sri Lanka, Delfine Kalpitiya, Wilpattu Safari, Westküste Sri Lanka',
    },
    guideWhaleWatching: {
      title: 'Walbeobachtung Sri Lanka | Mirissa und Ostküste',
      description: 'Saisonale Walbeobachtung ab Mirissa oder Trincomalee in einer privaten Rundreise. Die Saison bleibt ehrlich, ohne Sichtungsgarantie.',
      keywords: 'Walbeobachtung Sri Lanka, Wale Mirissa, private Südküstenreise',
    },
    guideTrainJourneys: {
      title: 'Zugreisen Sri Lanka | Von Kandy nach Ella',
      description: 'Panoramazug durchs Teehochland von Kandy nach Ella: reservierte Plätze und Transfer vom Bahnhof mit privatem Fahrer.',
      keywords: 'Zug Sri Lanka, Zug Kandy Ella, Eisenbahn Teehochland',
    },
    guideHoneymoon: {
      title: 'Flitterwochen Sri Lanka | Private Reise für Paare',
      description: 'Private Flitterwochen mit Sigiriya, Teehochland und Strandnächten. Das Tempo bleibt flexibel für Paare aus Europa.',
      keywords: 'Flitterwochen Sri Lanka, Reise für Paare, romantisches Sri Lanka',
    },
    guideFamilyTours: {
      title: "Sri Lanka Familienreisen | Private Touren mit Kindern",
      description: "Familienfreundliche private Sri Lanka Rundreisen mit angenehmem Tempo, Safari Vormittagen und Erholung am Strand.",
      keywords: "Sri Lanka Familienreise, private Reise mit Kindern, Familiensafari Sri Lanka",
    },
    guideLuxuryTours: {
      title: 'Luxusreisen Sri Lanka | Privater Chauffeur',
      description: 'Private Luxusrundreise mit Chauffeur, ausgewählten Boutiquehotels, ehrlichem Tempo und klaren Leistungen.',
      keywords: 'Luxusreise Sri Lanka, privater Chauffeur, Boutiquehotel Sri Lanka',
    },
    guideAirportTransfers: {
      title: 'Sri Lanka Flughafentransfer | Fahrzeiten ab CMB',
      description:
        'Privater Transfer vom Bandaranaike Airport (CMB): Fahrzeiten nach Negombo, Colombo, Waskaduwa, Kandy, Sigiriya und Galle, Nachtankunfte und Festpreise.',
      keywords: 'Colombo Flughafentransfer, CMB privat, Negombo Transfer, Kalutara Transfer',
    },
    marketGermany: {
      title: 'Sri Lanka Rundreise aus Deutschland | Fahrer',
      description:
        'Private Rundreise Sri Lanka für Reisende aus Deutschland: mit Fahrer, flexible Tage, lokales Team seit 1992. Jetzt anfragen. Flexibles privates Tempo.',
      keywords: 'Sri Lanka Rundreise Deutschland, Privatreise mit Fahrer, Sri Lanka Urlaub',
    },
    marketFrance: {
      title: 'Sri Lanka Reisen aus Frankreich | mit Fahrer',
      description:
        'Private Rundreisen für Gäste aus Frankreich: mit Fahrer, flexibles Tempo, lokales Team seit 1992. Jetzt anfragen für Ihr Angebot. Lokales Team vor Ort.',
      keywords: 'Sri Lanka Frankreich, Privatreise Chauffeur, Rundreise aus Frankreich',
    },
    marketItaly: {
      title: 'Sri Lanka Reisen aus Italien | mit Fahrer',
      description:
        'Private Rundreisen für Gäste aus Italien: mit Fahrer, flexible Routen, lokales Team seit 1992. Jetzt anfragen für Ihren Termin. Sicher planen.',
      keywords: 'Sri Lanka Italien, Privatreise mit Fahrer, Tour aus Italien',
    },
    marketSpain: {
      title: 'Sri Lanka Reisen aus Spanien | mit Fahrer',
      description:
        'Private Rundreisen für Gäste aus Spanien: mit Fahrer, flexible Tage, Planung seit 1992. Jetzt anfragen und kostenloses Angebot holen. Sicher planen.',
      keywords: 'Sri Lanka Spanien, Privatreise mit Fahrer, Tour aus Spanien',
    },
    marketPoland: {
      title: 'Sri Lanka Reisen aus Polen | mit Fahrer',
      description:
        'Private Rundreisen für Gäste aus Polen: mit Fahrer, flexible Tage, lokales Team seit 1992. Jetzt anfragen für Ihre Route bitte. Massgeschneiderte Routen.',
      keywords: 'Sri Lanka Polen, Privatreise mit Fahrer, Tour aus Polen',
    },
    marketRussia: {
      title: 'Sri Lanka Reisen aus Russland | mit Fahrer',
      description:
        'Private Rundreisen für Gäste aus Russland: mit Fahrer, flexible Routen, lokales Team seit 1992. Jetzt anfragen für Ihre Daten. Fuer Gäste aus Europa.',
      keywords: 'Sri Lanka Russland, Privatreise mit Fahrer, Tour aus Russland',
    },
    marketNetherlands: {
      title: 'Sri Lanka Reisen aus den Niederlanden',
      description:
        'Private Rundreisen für Gäste aus den Niederlanden: mit Fahrer, flexible Tage, Flughafenempfang. Seit 1992. Jetzt anfragen. Privater Chauffeur.',
      keywords: 'Sri Lanka Niederlande, Privatreise mit Fahrer, Rundreise Holland',
    },
    marketUK: {
      title: 'Sri Lanka Reisen aus UK | privat mit Fahrer',
      description:
        'Private Rundreisen für Gäste aus dem UK: mit Fahrer, flexible Tage, lokales Team seit 1992. Jetzt anfragen für Ihre Reise. Privater Chauffeur.',
      keywords: 'Sri Lanka UK, Privatreise mit Fahrer, Tour aus Grossbritannien',
    },
    marketAustraliaNZ: {
      title: "Sri Lanka Reise aus Australien und Neuseeland | Fahrer",
      description: "Private Sri Lanka Rundreise für Reisende aus Australien und Neuseeland: Fahrer und Guide, kostenlose ETA, Flüge ab Melbourne und Sydney. Jetzt anfragen.",
      keywords: "Sri Lanka Reise aus Australien, Sri Lanka Neuseeland Reise, privater Fahrer Sri Lanka",
    },
    marketJapan: {
      title: 'Sri Lanka Reisen aus Japan | Privatfahrer, kostenlose ETA',
      description: 'Private Sri Lanka Reisen für Gäste aus Japan: Nonstop Flug ab Narita, kostenlose ETA, Fahrer Guide. Direkt bei uns buchen und kostenloses Angebot erhalten.',
      keywords: 'Sri Lanka Reisen aus Japan, Japan Sri Lanka Flug, privater Fahrer Sri Lanka',
    },
    marketTaiwanHongKong: {
      title: 'Sri Lanka Reisen aus Taiwan und Hongkong | Privatfahrer',
      description: 'Private Sri Lanka Reisen für Gäste aus Taiwan und Hongkong: Flug, Zeitverschiebung, ETA prüfen, Fahrer Guide. Direkt bei uns buchen, kostenloses Angebot.',
      keywords: 'Sri Lanka Reisen aus Taiwan, Sri Lanka Reisen aus Hongkong, privater Fahrer Sri Lanka',
    },
    marketAustria: {
      title: 'Sri Lanka Rundreise aus Österreich | Privater Fahrer',
      description:
        'Private Sri Lanka Rundreise aus Österreich: Flug, Einreise, beste Reisezeit und Routenideen mit lokalem Fahrer. Flexible Planung, kostenloses Angebot.',
      keywords: 'Sri Lanka Rundreise aus Österreich, privater Fahrer Sri Lanka',
    },
    marketSwitzerland: {
      title: 'Sri Lanka Rundreise aus der Schweiz | Privater Fahrer',
      description:
        'Private Sri Lanka Rundreise aus der Schweiz: Flug, Einreise, beste Reisezeit und Routenideen mit lokalem Fahrer. Flexible Planung, kostenloses Angebot.',
      keywords: 'Sri Lanka Rundreise aus der Schweiz, privater Fahrer Sri Lanka',
    },
    monthJanuary: {
      title: 'Sri Lanka im Januar | Wetter und Reisetipps',
      description:
        'Sri Lanka im Januar: Wetter nach Region, Feste, Safari und Walsaison sowie Ideen für eine private Rundreise mit Fahrer. Jetzt unverbindlich anfragen.',
      keywords: 'Sri Lanka im Januar, Wetter Sri Lanka im Januar, Sri Lanka Reisezeit im Januar',
    },
    monthFebruary: {
      title: 'Sri Lanka im Februar | Wetter und Reisetipps',
      description:
        'Sri Lanka im Februar: Wetter nach Region, Feste, Safari und Walsaison sowie Ideen für eine private Rundreise mit Fahrer. Jetzt unverbindlich anfragen.',
      keywords: 'Sri Lanka im Februar, Wetter Sri Lanka im Februar, Sri Lanka Reisezeit im Februar',
    },
    monthMarch: {
      title: 'Sri Lanka im März | Wetter und Reisetipps',
      description:
        'Sri Lanka im März: Wetter nach Region, Feste, Safari und Walsaison sowie Ideen für eine private Rundreise mit Fahrer. Jetzt unverbindlich anfragen.',
      keywords: 'Sri Lanka im März, Wetter Sri Lanka im März, Sri Lanka Reisezeit im März',
    },
    monthApril: {
      title: 'Sri Lanka im April | Wetter und Reisetipps',
      description:
        'Sri Lanka im April: Wetter nach Region, Feste, Safari und Walsaison sowie Ideen für eine private Rundreise mit Fahrer. Jetzt unverbindlich anfragen.',
      keywords: 'Sri Lanka im April, Wetter Sri Lanka im April, Sri Lanka Reisezeit im April',
    },
    monthMay: {
      title: 'Sri Lanka im Mai | Wetter und Reisetipps',
      description:
        'Sri Lanka im Mai: Wetter nach Region, Feste, Safari und Walsaison sowie Ideen für eine private Rundreise mit Fahrer. Jetzt unverbindlich anfragen.',
      keywords: 'Sri Lanka im Mai, Wetter Sri Lanka im Mai, Sri Lanka Reisezeit im Mai',
    },
    monthJune: {
      title: 'Sri Lanka im Juni | Wetter und Reisetipps',
      description:
        'Sri Lanka im Juni: Wetter nach Region, Feste, Safari und Walsaison sowie Ideen für eine private Rundreise mit Fahrer. Jetzt unverbindlich anfragen.',
      keywords: 'Sri Lanka im Juni, Wetter Sri Lanka im Juni, Sri Lanka Reisezeit im Juni',
    },
    monthJuly: {
      title: 'Sri Lanka im Juli | Wetter und Reisetipps',
      description:
        'Sri Lanka im Juli: Wetter nach Region, Feste, Safari und Walsaison sowie Ideen für eine private Rundreise mit Fahrer. Jetzt unverbindlich anfragen.',
      keywords: 'Sri Lanka im Juli, Wetter Sri Lanka im Juli, Sri Lanka Reisezeit im Juli',
    },
    monthAugust: {
      title: 'Sri Lanka im August | Wetter, Ostküste und Kulturdreieck',
      description:
        'Sri Lanka im August: Südwestmonsun vs Ostküste, Sigiriya, Kandy Perahera, Yala und private Routen statt nassem Sudkusten Strandurlaub.',
      keywords: 'Sri Lanka August, Regenzeit August, Ostküste August, Reisezeit August',
    },
    monthSeptember: {
      title: 'Sri Lanka im September | Wetter und Reisetipps',
      description:
        'Sri Lanka im September: Wetter nach Region, Feste, Safari und Walsaison sowie Ideen für eine private Rundreise mit Fahrer. Jetzt unverbindlich anfragen.',
      keywords: 'Sri Lanka im September, Wetter Sri Lanka im September, Sri Lanka Reisezeit im September',
    },
    monthOctober: {
      title: 'Sri Lanka im Oktober | Wetter und Reisetipps',
      description:
        'Sri Lanka im Oktober: Wetter nach Region, Feste, Safari und Walsaison sowie Ideen für eine private Rundreise mit Fahrer. Jetzt unverbindlich anfragen.',
      keywords: 'Sri Lanka im Oktober, Wetter Sri Lanka im Oktober, Sri Lanka Reisezeit im Oktober',
    },
    monthNovember: {
      title: 'Sri Lanka im November | Wetter und Reisetipps',
      description:
        'Sri Lanka im November: Wetter nach Region, Feste, Safari und Walsaison sowie Ideen für eine private Rundreise mit Fahrer. Jetzt unverbindlich anfragen.',
      keywords: 'Sri Lanka im November, Wetter Sri Lanka im November, Sri Lanka Reisezeit im November',
    },
    monthDecember: {
      title: 'Sri Lanka im Dezember | Wetter und Reisetipps',
      description:
        'Sri Lanka im Dezember: Wetter nach Region, Feste, Safari und Walsaison sowie Ideen für eine private Rundreise mit Fahrer. Jetzt unverbindlich anfragen.',
      keywords: 'Sri Lanka im Dezember, Wetter Sri Lanka im Dezember, Sri Lanka Reisezeit im Dezember',
    },
    terms: {
      title: 'Nutzungsbedingungen | Sundown Tours Sri Lanka',
      description: 'Nutzungsbedingungen für private Touren und Fahrerbuchungen bei Sundown Tours Sri Lanka.',
      keywords: 'Nutzungsbedingungen, AGB Sundown Tours',
    },
    bookingPolicy: {
      title: 'Buchungsbedingungen | Sundown Tours Sri Lanka',
      description: 'Anzahlungen, Bestätigung und Änderungen bei privaten Rundreisen von Sundown Tours.',
      keywords: 'Buchungsbedingungen, Anzahlung Sri Lanka Tour',
    },
    bookingSuccess: {
      title: 'Buchung eingegangen | Sundown Tours Sri Lanka',
      description: 'Vielen Dank für Ihre Sri Lanka Reiseanfrage. Unser Team meldet sich in Kurze bei Ihnen.',
      keywords: '',
    },
  },
};
