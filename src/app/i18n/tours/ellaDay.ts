import type { TourContent } from './localize';

/**
 * Ella one day tour (pageId: ellaDay).
 * English is the full BaseTour; other locales overlay text by index.
 */
export const ELLA_DAY: TourContent = {
  en: {
    title: 'Private One Day Tour to Ella, Sri Lanka',
    description:
      'Private one day tour to Ella with a driver: Nine Arch Bridge, Ravana Falls, Little Adam’s Peak and a scenic train ride. Book direct, free quote.',
    duration: 'one Day',
    persons: '20 Persons',
    filecode: 'ella-day-tour',
    overview: `Discover the beauty of Sri Lanka with our unforgettable tour, featuring the iconic Ella Nine Arch Bridge, where you can marvel at the scenic train crossing. Visit the Udawalawe Elephant Transit Home to observe rescued elephants up close. Experience the natural splendor of Ravana Falls, one of the island’s most impressive waterfalls. Hike up Little Adam’s Peak for stunning panoramic views, capturing the essence of Sri Lanka’s highlands. Complete your adventure with a mini train ride through Ella’s picturesque landscapes, creating lasting memories of this enchanting journey.`,
    tourType: 'Day Tour',

    itinerary: [
      {
        day: 1,
        title: 'Nine Arch Bridge',
        activities: [
          {
            type: 'Guided tour',
            title: {
              title: 'Nine Arch Bridge',
              icon: 'fa-hiking',
              color: '#f39c12',
            },
            description:
              'The majestic Nine Arch Bridge between Ella and Demodara station is one of the great engineering marvels of the early 20th century.',
            image: 'assets/img/onedayTour/ella/1.jpg',
          },
          {
            type: 'Guided tour',
            title: {
              title: 'Ella Train Trips',
              icon: 'fa-train',
              color: '#063764ff',
            },
            description:
              'Ella train ride is the most beautiful train ride in Sri Lanka, if not in the world! Board the train and experience breathtaking views of lush green tea plantations, mountains, viaducts and valleys.',
            image: 'assets/img/onedayTour/ella/3.jpg',
          },
          {
            type: 'Guided tour',
            title: {
              title: 'Little Adam’s Peak',
              icon: 'fa-leaf',
              color: '#0f6935ff',
            },
            description:
              'Little Adam’s Peak stands about 1,141 m high, and the hike from the entrance takes around 30 to 45 minutes. The views from the summit are incredible, with 360 degree panoramic views.',
            image: 'assets/img/onedayTour/ella/6.jpg',
          },
          {
            type: 'Guided tour',
            title: {
              title: 'Ravana Falls',
              icon: 'fa-water',
              color: '#8e44ad',
            },
            description:
              'Ravana Falls, one of the widest falls in the country. The falls are quite impressive, and you can climb over some of the rocks to get a closer look.',
            image: 'assets/img/onedayTour/ella/2.jpg',
          },
          {
            type: 'Guided tour',
            title: {
              title: 'Udawalawe Elephant Transit Home',
              icon: 'fa-elephant',
              color: '#8e44ad',
            },
            description:
              'Watch a lively group of around 20 to 30 young elephants being fed several times a day.',
            image: 'assets/img/onedayTour/ella/7.jpg',
          },
        ],
      },
    ],

    includes: [
      'Private air conditioned vehicle',
      'English Speaking Professional Driver',
      "Driver's Accommodation and Meals",
      'Pickup and Drop Off',
      'Fuel and Parking Fees',
      '24 Hours Service',
      'Unlimited mileage for the entire tour',
      'Your Accommodation',
    ],
    excludes: ['Food and Drinks', 'Entrance and Activities Fees'],
    seoIntro:
      'Ella packs more iconic highland scenery into one day than most destinations manage in a week. This private day tour from your hotel combines the Instagram famous Nine Arch Bridge timed for scenic train crossings with a short hike to Little Adam\'s Peak, the thunderous Ravana Falls, a slice of hill country train riding and a stop at Udawalawe Elephant Transit Home to see rescued elephants. Sundown Tours schedules the day to beat midday crowds at the bridge and match train timetables when possible. Your driver guide handles the narrow mountain roads while you focus on photography and fresh tea country air. Entrance fees and lunch remain at your discretion so you can extend or shorten stops on the go.',
    highlights: [
      'Nine Arch Bridge with viewpoints for the iconic blue train crossing',
      'Little Adam\'s Peak hike for 360 degree highland panoramas',
      'Ravana Falls, one of Sri Lanka\'s widest and most photogenic cascades',
      'Scenic Ella train sector experience through tea plantations',
      'Udawalawe Elephant Transit Home visit for ethical wildlife viewing',
    ],
    whoIsFor:
      'Ideal for travellers staying in or near Ella, Kandy or Nuwara Eliya who want the best of the hill country in one relaxed day. Moderate fitness helps for the walk to Little Adam’s Peak and the Nine Arch Bridge.',
    bestTimeNote:
      'Year round, though January to April usually brings the clearest mornings and driest paths. An early start gets you to the Nine Arch Bridge before the midday crowds and, when possible, in line with the train times.',
    faq: [
      {
        q: 'Can this Ella day tour pick up from Nuwara Eliya or only Ella town?',
        a: 'We can collect from Ella, Bandarawela, Haputale or Nuwara Eliya hotels. Pickup point affects departure time, so share your hotel when booking and we can plan driving and train connections.',
      },
      {
        q: 'Do we ride the full Kandy to Ella train or a shorter sector?',
        a: 'The day tour includes a scenic mini sector around Ella rather than the full multi hour journey. If you want the classic Kandy to Ella leg, ask us to embed it in a multi day round tour instead.',
      },
      {
        q: 'How much walking is involved at Nine Arch Bridge and Little Adam\'s Peak?',
        a: 'Nine Arch requires 15 to 20 minutes on uneven paths to the main viewpoint. Little Adam\'s Peak is a gentle 30 to 45 minute uphill walk. Comfortable shoes and a hat are recommended.',
      },
      {
        q: 'How do I book this private Ella day tour directly?',
        a: 'Send your travel dates, group size and preferred hotel level through the booking form, WhatsApp or email. Our local team replies with a clear price and a tailor made plan, and you book directly with us, with no middlemen.',
      },
],
  },

  de: {
    title: 'Private Tagestour nach Ella in Sri Lanka',
    description:
      'Private Tagestour nach Ella mit Fahrer: Nine Arch Bridge, Ravana Wasserfälle, Little Adam’s Peak und Zugfahrt. Direkt buchen, kostenloses Angebot.',
    duration: '1 Tag',
    persons: '1 bis 20 Reisende',
    tourType: 'Tagestour',
    overview:
      'Entdecken Sie die Schönheit Sri Lankas auf dieser unvergesslichen Tour zur berühmten Nine Arch Bridge in Ella, wo Sie die malerische Zugüberfahrt bestaunen können. Besuchen Sie das Udawalawe Elephant Transit Home, um gerettete Elefanten aus nächster Nähe zu beobachten. Erleben Sie die Naturschönheit der Ravana Wasserfälle, einen der beeindruckendsten Wasserfälle der Insel. Wandern Sie zum Little Adam’s Peak und genießen Sie einen atemberaubenden Panoramablick über das Bergland Sri Lankas. Krönen Sie Ihr Abenteuer mit einer Minizugfahrt durch die malerische Landschaft von Ella, für bleibende Erinnerungen an diese zauberhafte Reise.',
    includes: [
      'Klimatisiertes Privatfahrzeug',
      'Englischsprachiger professioneller Fahrer',
      'Unterkunft und Verpflegung des Fahrers',
      'Abholung und Rückbringung',
      'Kraftstoff und Parkgebühren',
      '24 Stunden Service',
      'Unbegrenzte Kilometer für die gesamte Tour',
      'Ihre Unterkunft',
    ],
    excludes: ['Speisen und Getränke', 'Eintritts- und Aktivitätsgebühren'],
    seoIntro:
      'Ella vereint an einem einzigen Tag mehr ikonische Hügellandschaft, als die meisten Reiseziele in einer ganzen Woche bieten. Diese private Tagestour ab Ihrem Hotel kombiniert die auf Instagram berühmte Nine Arch Bridge, zeitlich abgestimmt auf malerische Zugüberfahrten, mit einer kurzen Wanderung zum Little Adam\'s Peak, den donnernden Ravana Wasserfällen, einem Abschnitt der Zugfahrt durchs Hügelland und einem Stopp im Udawalawe Elephant Transit Home, um gerettete Elefanten zu sehen. Sundown Tours plant den Tag so, dass Sie den Mittagsandrang an der Brücke vermeiden und, wo möglich, die Zugfahrpläne einhalten. Ihr Fahrerguide übernimmt die engen Bergstraßen, während Sie sich auf Fotografie und die frische Luft im Teeland konzentrieren können. Eintrittsgebühren und Mittagessen bleiben Ihnen selbst überlassen, sodass Sie Stopps unterwegs verlängern oder verkürzen können.',
    highlights: [
      'Nine Arch Bridge mit Aussichtspunkten für die legendäre Zugüberfahrt',
      'Wanderung zum Little Adam\'s Peak für 360 Grad Panoramen im Hügelland',
      'Ravana Wasserfälle, einer der breitesten und fotogensten Wasserfälle Sri Lankas',
      'Malerische Zugfahrt durch die Teeplantagen von Ella',
      'Besuch des Udawalawe Elephant Transit Home für ethisches Tierbeobachten',
    ],
    whoIsFor:
      'Ideal für Reisende, die in oder nahe Ella, Kandy oder Nuwara Eliya wohnen und das Beste des Berglands an einem entspannten Tag erleben möchten. Eine moderate Fitness hilft beim Weg zum Little Adam’s Peak und zur Nine Arch Bridge.',
    bestTimeNote:
      'Ganzjährig möglich, wobei von Januar bis April meist die klarsten Morgen und die trockensten Wege warten. Ein früher Start bringt Sie vor dem Mittagsandrang zur Nine Arch Bridge und, wenn möglich, passend zu den Zugzeiten.',
    faq: [
      {
        q: 'Kann diese Ella Tagestour ab Nuwara Eliya oder nur ab Ella starten?',
        a: 'Wir können Sie von Hotels in Ella, Bandarawela, Haputale oder Nuwara Eliya abholen. Der Abholort beeinflusst die Abfahrtszeit. Teilen Sie uns Ihr Hotel bei der Buchung mit, damit wir Fahrzeit und Zuganschlüsse planen können.',
      },
      {
        q: 'Fahren wir die vollständige Zugstrecke von Kandy nach Ella oder nur einen kürzeren Abschnitt?',
        a: 'Die Tagestour beinhaltet einen malerischen Miniabschnitt rund um Ella statt der mehrstündigen Gesamtfahrt. Wenn Sie die klassische Strecke Kandy bis Ella wünschen, bitten wir Sie, dies stattdessen in eine mehrtägige Rundreise einzubauen.',
      },
      {
        q: 'Wie viel Gehen ist an der Nine Arch Bridge und beim Little Adam\'s Peak erforderlich?',
        a: 'Die Nine Arch Bridge erfordert 15 bis 20 Minuten auf unebenen Wegen zum Hauptaussichtspunkt. Little Adam\'s Peak ist ein sanfter Aufstieg von 30 bis 45 Minuten. Bequeme Schuhe und ein Hut werden empfohlen.',
      },
      {
        q: 'Wie buche ich diese private Tagestour nach Ella direkt?',
        a: 'Senden Sie uns Reisedaten, Gruppengröße und gewünschte Hotelkategorie über das Buchungsformular, WhatsApp oder per Mail. Unser lokales Team antwortet mit einem klaren Preis und einem individuellen Plan. Sie buchen direkt bei uns, ohne Zwischenhändler.',
      },
],
    days: [
      {
        title: 'Nine Arch Bridge',
        activities: [
          {
            type: 'Geführte Tour',
            title: 'Nine Arch Bridge',
            description:
              'Die majestätische Nine Arch Bridge zwischen Ella und Demodara zählt zu den technischen Meisterwerken des frühen 20. Jahrhunderts.',
          },
          {
            type: 'Geführte Tour',
            title: 'Zugfahrt durch Ella',
            description:
              'Die Zugfahrt durch Ella gilt als eine der schönsten Bahnstrecken Sri Lankas, wenn nicht der Welt! Genießen Sie atemberaubende Ausblicke auf üppige Teeplantagen, Berge, Viadukte und Täler.',
          },
          {
            type: 'Geführte Tour',
            title: 'Little Adam’s Peak',
            description:
              'Mit einer Höhe von 1.141 m dauert der Aufstieg vom Eingang aus etwa 30 bis 45 Minuten. Der Ausblick vom Gipfel ist grandios, ein 360 Grad Panorama.',
          },
          {
            type: 'Geführte Tour',
            title: 'Ravana Wasserfall',
            description:
              'Die Ravana Wasserfälle zählen zu den breitesten Wasserfällen des Landes. Sie sind beeindruckend, und Sie können über die Felsen klettern, um sie aus der Nähe zu erleben.',
          },
          {
            type: 'Geführte Tour',
            title: 'Udawalawe Elephant Transit Home',
            description:
              'Beobachten Sie eine lebhafte Gruppe von rund 20 bis 30 jungen Elefanten, die mehrmals täglich gefüttert werden.',
          },
        ],
      },
    ],
  },

  fr: {
 title: 'Excursion privée d’une journée à Ella au Sri Lanka',
 description:
 'Excursion privée d’une journée à Ella avec chauffeur : Nine Arch Bridge, chutes de Ravana, Little Adam’s Peak et train. Réservez en direct, devis gratuit.',
 duration: '1 jour',
 persons: '1 à 20 voyageurs',
 tourType: 'Excursion d’une journée',
 overview:
 'Découvrez la beauté du Sri Lanka avec cette excursion inoubliable au célèbre Nine Arch Bridge d’Ella, où vous admirerez le passage pittoresque du train. Visitez le centre de transit des éléphants d’Udawalawe pour observer de près des éléphants sauvés. Découvrez la splendeur naturelle des chutes de Ravana, l’une des plus impressionnantes cascades de l’île. Grimpez au Little Adam’s Peak pour des vues panoramiques à couper le souffle sur les hautes terres du Sri Lanka. Terminez votre aventure par un trajet en mini train à travers les paysages pittoresques d’Ella, pour des souvenirs inoubliables de ce voyage enchanteur.',
 includes: [
 'Véhicule privé climatisé',
 'Chauffeur professionnel anglophone',
 'Hébergement et repas du chauffeur',
 'Prise en charge et dépose',
 'Carburant et frais de parking',
 'Service 24h/24',
 'Kilométrage illimité pour toute l’excursion',
 'Votre hébergement',
 ],
 excludes: ['Repas et boissons', 'Entrées et frais d’activités'],
 seoIntro:
 'Ella concentre en une seule journée plus de paysages emblématiques des hauts plateaux que la plupart des destinations n’en offrent en une semaine. Ce circuit privé d’une journée depuis votre hôtel associe le célèbre pont Nine Arch chronométré pour les passages pittoresques du train à une courte randonnée jusqu’à Little Adam’s Peak, aux chutes tonitruantes de Ravana, à un tronçon de train dans les hauts plateaux et à un arrêt au centre de transit des éléphants d’Udawalawe pour observer des éléphants secourus. Sundown Tours planifie la journée pour éviter la foule de midi au pont et respecter les horaires du train lorsque cela est possible. Votre chauffeur guide gère les routes de montagne étroites tandis que vous vous concentrez sur la photographie et l’air frais du pays du thé. Les frais d’entrée et le déjeuner restent à votre discrétion afin que vous puissiez prolonger ou raccourcir les arrêts en cours de route.',
 highlights: [
 'Pont Nine Arch avec points de vue pour le passage emblématique du train bleu',
 'Randonnée à Little Adam’s Peak pour des panoramas à 360° sur les hauts plateaux',
 'Chutes de Ravana, l’une des cascades les plus larges et photogéniques du Sri Lanka',
 'Tronçon panoramique du train d’Ella à travers les plantations de thé',
 'Visite du centre de transit des éléphants d’Udawalawe pour une observation éthique de la faune',
 ],
 whoIsFor:
 'Idéal pour les voyageurs séjournant à Ella, Kandy ou Nuwara Eliya, ou près de ces villes, qui veulent le meilleur des hauts plateaux en une journée détendue. Une forme physique modérée aide pour la marche vers Little Adam’s Peak et le pont Nine Arch.',
 bestTimeNote:
 'Toute l’année, avec en général les matinées les plus claires et les sentiers les plus secs de janvier à avril. Un départ tôt vous amène au pont Nine Arch avant la foule de midi et, si possible, en phase avec les horaires des trains.',
 faq: [
 {
 q: 'On peut être pris en charge à Nuwara Eliya pour cette excursion à Ella, ou seulement à Ella ?',
 a: 'Nous pouvons vous prendre en charge dans les hôtels d’Ella, de Bandarawela, de Haputale ou de Nuwara Eliya. Le point de prise en charge influence l’heure de départ ; indiquez votre hôtel lors de la réservation afin que nous planifiions la conduite et les correspondances du train.',
 },
 {
 q: 'Nous prenons le train complet de Kandy à Ella ou un tronçon plus court ?',
 a: 'Le circuit d’une journée inclut un petit tronçon panoramique autour d’Ella plutôt que le trajet complet de plusieurs heures. Si vous souhaitez le tronçon classique Kandy à Ella, il est préférable de l’intégrer plutôt dans un circuit de plusieurs jours.',
 },
 {
 q: 'Combien de marche prévoir au pont Nine Arch et à Little Adam’s Peak ?',
 a: 'Le pont Nine Arch demande 15 à 20 minutes sur des chemins accidentés jusqu’au point de vue principal. Little Adam’s Peak est une montée douce de 30 à 45 minutes. Des chaussures confortables et un chapeau sont recommandés.',
 },
      {
        q: 'Comment réserver directement cette excursion privée à Ella ?',
        a: 'Envoyez vos dates, la taille du groupe et la catégorie d’hôtel souhaitée via le formulaire de réservation, WhatsApp ou par email. Notre équipe locale répond avec un prix clair et un programme sur mesure. Vous réservez directement chez nous, sans intermédiaire.',
      },
],
 days: [
 {
 title: 'Nine Arch Bridge',
 activities: [
 {
 type: 'Visite guidée',
 title: 'Nine Arch Bridge',
 description:
 'Le majestueux Nine Arch Bridge en est l’une des principales raisons. Ce pont impressionnant entre Ella et Demodara est l’une des prouesses d’ingénierie du début du XXe siècle.',
 },
 {
 type: 'Visite guidée',
 title: 'Trajet en train à Ella',
 description:
 'Le trajet en train à Ella est considéré comme l’un des plus beaux au monde ! Profitez de vues à couper le souffle sur les plantations de thé verdoyantes, les montagnes, les viaducs et les vallées.',
 },
 {
 type: 'Visite guidée',
 title: 'Little Adam’s Peak',
 description:
 'Culminant à 1141 m, l’ascension depuis l’entrée dure entre 30 et 45 minutes. La vue depuis le sommet est incroyable, avec un panorama à 360 degrés.',
 },
 {
 type: 'Visite guidée',
 title: 'Chutes de Ravana',
 description:
 'Les chutes de Ravana comptent parmi les plus larges du pays. Elles sont impressionnantes et vous pouvez grimper sur certains rochers pour les admirer de plus près.',
 },
 {
 type: 'Visite guidée',
 title: 'Centre de transit des éléphants d’Udawalawe',
 description:
 'Observez un groupe animé d’environ 20 à 30 jeunes éléphants, nourris plusieurs fois par jour.',
 },
 ],
 },
 ],
 },

  it: {
    title: 'Escursione privata di un giorno a Ella in Sri Lanka',
    description:
      'Escursione privata di un giorno a Ella con autista: Nine Arch Bridge, cascate di Ravana, Little Adam’s Peak e treno. Prenota direttamente, preventivo gratuito.',
    duration: '1 giorno',
    persons: '1 a 20 viaggiatori',
    tourType: 'Tour di un giorno',
    overview:
      'Scoprite la bellezza dello Sri Lanka con questo tour indimenticabile, che include l’iconico Nine Arch Bridge di Ella, dove potrete ammirare il pittoresco passaggio del treno. Visitate l’Udawalawe Elephant Transit Home per osservare da vicino gli elefanti salvati. Vivete la meraviglia naturale delle cascate di Ravana, una delle più imponenti dell’isola. Salite al Little Adam’s Peak per una vista panoramica spettacolare sull’altopiano dello Sri Lanka. Concludete la vostra avventura con un breve viaggio in treno tra i paesaggi pittoreschi di Ella, per un ricordo indelebile di questo viaggio incantevole.',
    includes: [
      'Veicolo privato climatizzato',
      'Autista professionista di lingua inglese',
      'Vitto e alloggio dell’autista',
      'Prelievo e riaccompagnamento',
      'Carburante e parcheggi',
      'Servizio 24 ore',
      'Chilometraggio illimitato per tutto il tour',
      'Il tuo alloggio',
    ],
    excludes: ['Cibo e bevande', 'Ingressi e costi delle attività'],
    seoIntro:
      'Ella racchiude in un solo giorno più paesaggi iconici dell’altopiano di quanti la maggior parte delle destinazioni ne offra in una settimana. Questo tour privato di un giorno dal vostro hotel combina il celebre ponte Nine Arch programmato per gli attraversamenti panoramici del treno con una breve escursione a Little Adam’s Peak, le tonanti cascate di Ravana, un tratto panoramico del treno tra le colline e una sosta all’Udawalawe Elephant Transit Home per vedere elefanti salvati. Sundown Tours pianifica la giornata per evitare la folla di mezzogiorno al ponte e rispettare gli orari del treno quando possibile. Il vostro autista gestisce le strette strade di montagna mentre voi vi concentrate sulla fotografia e sull’aria fresca della terra del tè. I biglietti d’ingresso e il pranzo restano a vostra discrezione, così potete prolungare o abbreviare le soste durante il percorso.',
    highlights: [
      'Ponte Nine Arch con punti panoramici per l’iconico passaggio del treno blu',
      'Escursione a Little Adam’s Peak per panorami a 360° sull’altopiano',
      'Cascate di Ravana, una delle cascate più larghe e fotogeniche dello Sri Lanka',
      'Tratto panoramico del treno di Ella tra le piantagioni di tè',
      'Visita all’Udawalawe Elephant Transit Home per un’osservazione etica della fauna',
    ],
    whoIsFor:
      'Ideale per chi soggiorna a Ella, Kandy o Nuwara Eliya, o nelle vicinanze, e vuole il meglio degli altopiani in una giornata rilassata. Una forma fisica moderata aiuta nella camminata verso Little Adam’s Peak e il ponte Nine Arch.',
    bestTimeNote:
      'Tutto l’anno, anche se da gennaio ad aprile di solito si trovano le mattine più limpide e i sentieri più asciutti. Una partenza presto permette di raggiungere il ponte Nine Arch prima della folla di mezzogiorno e, quando possibile, in linea con gli orari dei treni.',
    faq: [
      {
        q: 'Questo tour di un giorno a Ella può partire da Nuwara Eliya o solo dalla città di Ella?',
        a: 'Possiamo venire a prendervi dagli hotel di Ella, Bandarawela, Haputale o Nuwara Eliya. Il punto di partenza influisce sull’orario: comunicateci il vostro hotel al momento della prenotazione così pianifichiamo la guida e le coincidenze del treno.',
      },
      {
        q: 'Facciamo l’intero tratto ferroviario da Kandy a Ella o un tratto più breve?',
        a: 'Il tour di un giorno include un mini tratto panoramico intorno a Ella piuttosto che il viaggio completo di più ore. Se desiderate il tratto classico Kandy a Ella, chiedeteci di inserirlo invece in un tour di più giorni.',
      },
      {
        q: 'Quanto bisogna camminare al ponte Nine Arch e a Little Adam’s Peak?',
        a: 'Il ponte Nine Arch richiede da 15 a 20 minuti su sentieri irregolari fino al punto panoramico principale. Little Adam’s Peak è una salita leggera da 30 a 45 minuti. Si consigliano scarpe comode e un cappello.',
      },
      {
        q: 'Come prenoto direttamente questa escursione privata a Ella?',
        a: 'Inviate date di viaggio, numero di persone e categoria di hotel desiderata tramite il modulo di prenotazione, WhatsApp o email. Il nostro team locale risponde con un prezzo chiaro e un programma su misura. Prenotate direttamente con noi, senza intermediari.',
      },
],
    days: [
      {
        title: 'Nine Arch Bridge',
        activities: [
          {
            type: 'Tour guidato',
            title: 'Nine Arch Bridge',
            description:
              'Il maestoso Nine Arch Bridge è uno dei motivi principali. Il magnifico ponte tra Ella e Demodara è una delle meraviglie ingegneristiche dei primi anni del XX secolo.',
          },
          {
            type: 'Tour guidato',
            title: 'Viaggio in treno a Ella',
            description:
              'Il viaggio in treno attraverso Ella è considerato uno dei più belli dello Sri Lanka, se non del mondo! Salite a bordo e ammirate panorami straordinari tra piantagioni di tè, montagne, viadotti e valli.',
          },
          {
            type: 'Tour guidato',
            title: 'Little Adam’s Peak',
            description:
              'Alto 1.141 metri, richiede dai 30 ai 45 minuti di camminata dall’ingresso. La vista dalla cima è incredibile: un panorama a 360 gradi.',
          },
          {
            type: 'Tour guidato',
            title: 'Cascata di Ravana',
            description:
              'Le cascate di Ravana sono tra le più ampie del paese. Sono davvero suggestive e potete arrampicarvi su alcune rocce per osservarle più da vicino.',
          },
          {
            type: 'Tour guidato',
            title: 'Udawalawe Elephant Transit Home',
            description:
              'Quarta tappa: potrete osservare un vivace gruppo di da 20 a 30 elefanti giovani, nutriti quattro volte al giorno.',
          },
        ],
      },
    ],
  },

  es: {
    title: 'Excursión privada de un día a Ella, en Sri Lanka',
    description:
      'Excursión privada de un día a Ella con conductor: Nine Arch Bridge, cascadas Ravana, Little Adam’s Peak y tren. Reserve directo, presupuesto gratis.',
    duration: '1 día',
    persons: '1 a 20 viajeros',
    tourType: 'Excursión de un día',
    overview:
      'Descubra la belleza de Sri Lanka con este tour inolvidable, que incluye el icónico Nine Arch Bridge de Ella, donde podrá admirar el pintoresco paso del tren. Visite el orfanato de elefantes de Udawalawe para observar de cerca a elefantes rescatados. Viva el esplendor natural de las cascadas de Ravana, una de las más impresionantes de la isla. Suba al Little Adam’s Peak para disfrutar de vistas panorámicas espectaculares sobre las tierras altas de Sri Lanka. Completa su aventura con un breve viaje en tren por los pintorescos paisajes de Ella, creando recuerdos inolvidables de este viaje mágico.',
    includes: [
      'Vehículo privado con aire acondicionado',
      'Chofer profesional de habla inglesa',
      'Alojamiento y comidas del chofer',
      'Recogida y regreso',
      'Combustible y aparcamiento',
      'Servicio 24 horas',
      'Kilometraje ilimitado durante todo el tour',
      'Su alojamiento',
    ],
    excludes: ['Comidas y bebidas', 'Entradas y costes de actividades'],
    seoIntro:
      'Ella concentra en un solo día más paisajes emblemáticos de las tierras altas de los que la mayoría de los destinos ofrecen en una semana entera. Este circuito privado de un día desde su hotel combina el famoso puente Nine Arch, con la visita programada para los pasos panorámicos del tren, una breve caminata hasta Little Adam’s Peak, las atronadoras cataratas de Ravana, un tramo panorámico en tren por las tierras altas y una parada en el Udawalawe Elephant Transit Home para ver elefantes rescatados. Sundown Tours planifica el día para evitar las multitudes del mediodía en el puente y respetar los horarios del tren cuando es posible. Su chofer se encarga de las estrechas carreteras de montaña mientras usted se concentra en la fotografía y el aire fresco del país del té. Las entradas y el almuerzo quedan a su discreción para que pueda ampliar o acortar las paradas sobre la marcha.',
    highlights: [
      'Puente Nine Arch con miradores para el icónico paso del tren azul',
      'Caminata a Little Adam’s Peak para panorámicas de 360° de las tierras altas',
      'Cataratas de Ravana, una de las cascadas más anchas y fotogénicas de Sri Lanka',
      'Tramo panorámico del tren de Ella a través de las plantaciones de té',
      'Visita al Udawalawe Elephant Transit Home para una observación ética de la fauna',
    ],
    whoIsFor:
      'Ideal para viajeros alojados en Ella, Kandy o Nuwara Eliya, o cerca de ellas, que quieren lo mejor de las tierras altas en un día relajado. Una forma física moderada ayuda en la caminata a Little Adam’s Peak y al puente Nine Arch.',
    bestTimeNote:
      'Todo el año, aunque de enero a abril suele haber las mañanas más despejadas y los senderos más secos. Una salida temprana le permite llegar al puente Nine Arch antes de la multitud del mediodía y, cuando es posible, coincidir con los horarios del tren.',
    faq: [
      {
        q: '¿Este circuito de un día por Ella puede recoger desde Nuwara Eliya o solo desde la ciudad de Ella?',
        a: 'Podemos recogerle en hoteles de Ella, Bandarawela, Haputale o Nuwara Eliya. El punto de recogida afecta la hora de salida; indique su hotel al reservar para que planifiquemos la conducción y las conexiones del tren.',
      },
      {
        q: '¿Recorremos todo el trayecto en tren de Kandy a Ella o un tramo más corto?',
        a: 'El circuito de un día incluye un mini tramo panorámico alrededor de Ella en lugar del trayecto completo de varias horas. Si desea el tramo clásico Kandy a Ella, pídanos incluirlo en un circuito de varios días.',
      },
      {
        q: '¿Cuánto hay que caminar en el puente Nine Arch y en Little Adam’s Peak?',
        a: 'El puente Nine Arch requiere entre 15 y 20 minutos por senderos irregulares hasta el mirador principal. Little Adam’s Peak es una subida suave de 30 a 45 minutos. Se recomiendan calzado cómodo y sombrero.',
      },
      {
        q: '¿Cómo reservo directamente esta excursión privada a Ella?',
        a: 'Envíenos sus fechas de viaje, el tamaño del grupo y la categoría de hotel que prefiere a través del formulario de reserva, WhatsApp o email. Nuestro equipo local responde con un precio claro y un plan a medida. Usted reserva directamente con nosotros, sin intermediarios.',
      },
],
    days: [
      {
        title: 'Nine Arch Bridge',
        activities: [
          {
            type: 'Tour guiado',
            title: 'Nine Arch Bridge',
            description:
              'El majestuoso Nine Arch Bridge es una de las principales razones. Este imponente puente entre Ella y Demodara es una de las maravillas de la ingeniería de principios del siglo XX.',
          },
          {
            type: 'Tour guiado',
            title: 'Viaje en tren por Ella',
            description:
              'El viaje en tren por Ella está considerado uno de los más bonitos de Sri Lanka, ¡si no del mundo! Suba a bordo y disfrute de vistas espectaculares de plantaciones de té, montañas, viaductos y valles.',
          },
          {
            type: 'Tour guiado',
            title: 'Little Adam’s Peak',
            description:
              'Con 1141 m de altura, la subida desde la entrada dura entre 30 y 45 minutos. Las vistas desde la cima son increíbles, con un panorama de 360 grados.',
          },
          {
            type: 'Tour guiado',
            title: 'Cascada de Ravana',
            description:
              'Las cascadas de Ravana están entre las más anchas del país. Son bastante impresionantes y puede trepar por algunas rocas para verlas más de cerca.',
          },
          {
            type: 'Tour guiado',
            title: 'Udawalawe Elephant Transit Home',
            description:
              'Cuarta parada: observará un animado grupo de unos 20 a 30 elefantes jóvenes, alimentados cuatro veces al día.',
          },
        ],
      },
    ],
  },

  pl: {
 title: 'Prywatna jednodniowa wycieczka do Elli na Sri Lance',
 description:
 'Prywatna jednodniowa wycieczka do Elli z kierowcą: Nine Arch Bridge, wodospady Ravana, Little Adam’s Peak i pociąg. Rezerwacja bezpośrednia, bezpłatna wycena.',
 duration: '1 dzień',
 persons: 'Od 1 do 20 podróżnych',
 tourType: 'Wycieczka jednodniowa',
 overview:
 'Odkryj piękno Sri Lanki podczas tej niezapomnianej wycieczki do słynnego mostu Nine Arch w Elli, gdzie zobaczysz malowniczy przejazd pociągu. Odwiedź Udawalawe Elephant Transit Home, aby z bliska obserwować uratowane słonie. Poczuj naturalny majestat wodospadów Ravana, jednych z najbardziej efektownych na wyspie. Wejdź na Little Adam’s Peak, by zobaczyć zapierającą dech panoramę górskiej krainy Sri Lanki. Zakończ dzień krótkim przejazdem pociągiem przez malownicze krajobrazy Elli, który na długo zostanie w pamięci.',
 includes: [
 'Klimatyzowany prywatny pojazd',
 'Profesjonalny kierowca mówiący po angielsku',
 'Zakwaterowanie i wyżywienie kierowcy',
 'Odbiór i odwóz',
 'Paliwo i opłaty parkingowe',
 'Obsługa 24 godziny',
 'Nielimitowany kilometraż na całą wycieczkę',
 'Zakwaterowanie',
 ],
 excludes: ['Jedzenie i napoje', 'Bilety wstępu i opłaty za atrakcje'],
 seoIntro:
 'Ella oferuje w jeden dzień więcej ikonicznych krajobrazów wyżyn niż większość miejsc w cały tydzień. Ta prywatna jednodniowa wycieczka z Państwa hotelu łączy popularny na Instagramie most Nine Arch, o godzinie dopasowanej do przejazdów pociągu, z krótką wędrówką na Little Adam’s Peak, grzmiącymi wodospadami Ravana, odcinkiem jazdy pociągiem przez wyżyny i przystankiem w Udawalawe Elephant Transit Home, gdzie można zobaczyć uratowane słonie. Sundown Tours planuje dzień tak, by uniknąć tłumów w porze obiadowej przy moście i, gdy to możliwe, dopasować się do rozkładu pociągów. Kierowca przewodnik zajmuje się wąskimi górskimi drogami, a Państwo mogą skupić się na fotografii i świeżym powietrzu krainy herbaty. Opłaty za wstęp i lunch pozostają do Państwa decyzji, dzięki czemu można wydłużyć lub skrócić przystanki w trakcie podróży.',
 highlights: [
 'Most Nine Arch z punktami widokowymi na słynny przejazd niebieskiego pociągu',
 'Wędrówka na Little Adam’s Peak dla panoram 360° na wyżyny',
 'Wodospady Ravana, jedne z najszerszych i najbardziej fotogenicznych na Sri Lance',
 'Widokowy odcinek pociągu w Elli przez plantacje herbaty',
 'Wizyta w Udawalawe Elephant Transit Home w celu etycznej obserwacji dzikiej przyrody',
 ],
 whoIsFor:
 'Idealna dla podróżnych mieszkających w Elli, Kandy lub Nuwara Eliya albo w ich pobliżu, którzy chcą zobaczyć najlepsze miejsca wyżyn podczas jednego spokojnego dnia. Umiarkowana kondycja pomaga na trasie do Little Adam’s Peak i do mostu Nine Arch.',
 bestTimeNote:
 'Przez cały rok, choć od stycznia do kwietnia zwykle trafiają się najjaśniejsze poranki i najsuchsze ścieżki. Wczesny start pozwala dotrzeć do mostu Nine Arch przed południowym tłumem i, jeśli to możliwe, zgrać się z rozkładem pociągów.',
 faq: [
 {
 q: 'Czy odbiór do wycieczki po Elli jest możliwy z Nuwara Eliya, czy tylko z miasta Ella?',
 a: 'Możemy odebrać Państwa z hoteli w Elli, Bandarawela, Haputale lub Nuwara Eliya. Miejsce odbioru wpływa na godzinę wyjazdu; prosimy podać hotel przy rezerwacji, abyśmy zaplanowali jazdę i połączenia kolejowe.',
 },
 {
 q: 'Czy przejeżdżamy całą trasę kolejową z Kandy do Elli, czy krótszym odcinkiem?',
 a: 'Jednodniowa wycieczka obejmuje krótki widokowy odcinek wokół Elli, a nie pełną, wielogodzinną podróż. Jeśli chcą Państwo przejechać klasyczny odcinek z Kandy do Elli, wystarczy poprosić nas o włączenie go do wycieczki wielodniowej.',
 },
 {
 q: 'Ile trzeba chodzić przy moście Nine Arch i na Little Adam’s Peak?',
 a: 'Dojście do głównego punktu widokowego przy moście Nine Arch zajmuje 15 do 20 minut nierównymi ścieżkami. Little Adam’s Peak to łagodne podejście na 30 do 45 minut. Zalecamy wygodne buty i nakrycie głowy.',
 },
      {
        q: 'Jak zarezerwować bezpośrednio prywatną wycieczkę jednodniową do Elli?',
        a: 'Prosimy przesłać daty podróży, liczbę osób i preferowaną kategorię hotelu przez formularz rezerwacji, WhatsApp lub mailem. Nasz lokalny zespół odpowie jasną ceną i planem na miarę. Rezerwują Państwo bezpośrednio u nas, bez pośredników.',
      },
],
 days: [
 {
 title: 'Nine Arch Bridge',
 activities: [
 {
 type: 'Wycieczka z przewodnikiem',
 title: 'Nine Arch Bridge',
 description:
 'Majestatyczny most Nine Arch to jeden z głównych powodów odwiedzin Elli. Ten imponujący most między Ellą a Demodarą to jeden z inżynieryjnych cudów początku XX wieku.',
 },
 {
 type: 'Wycieczka z przewodnikiem',
 title: 'Przejazd pociągiem przez Ellę',
 description:
 'Przejazd pociągiem przez Ellę uznawany jest za jedną z najpiękniejszych tras kolejowych Sri Lanki, jeśli nie świata! Podziwiaj zapierające dech widoki na bujne plantacje herbaty, góry, wiadukty i doliny.',
 },
 {
 type: 'Wycieczka z przewodnikiem',
 title: 'Little Adam’s Peak',
 description:
 'Szczyt ma wysokość 1141 m, a wejście zajmuje 30 do 45 minut. Widoki ze szczytu są niesamowite, a panorama obejmuje 360 stopni.',
 },
 {
 type: 'Wycieczka z przewodnikiem',
 title: 'Wodospad Ravana',
 description:
 'Wodospady Ravana to jedne z najszerszych w kraju. Są bardzo efektowne, a po niektórych skałach można się wspiąć, by zobaczyć je z bliska.',
 },
 {
 type: 'Wycieczka z przewodnikiem',
 title: 'Udawalawe Elephant Transit Home',
 description:
 'Czwarty przystanek: zobaczysz żywą grupę około 20 do 30 młodych słoni, karmionych cztery razy dziennie.',
 },
 ],
 },
 ],
 },

  ru: {
    title: 'Частный однодневный тур в Эллу на Шри Ланке',
    description:
      'Частный однодневный тур в Эллу с водителем: Nine Arch Bridge, водопады Равана, Little Adam’s Peak и поезд. Бронь напрямую, расчёт бесплатно.',
    duration: '1 день',
    persons: 'От 1 до 20 путешественников',
    tourType: 'Однодневный тур',
    overview:
      'Откройте для себя красоту Шри Ланки в этом незабываемом туре к знаменитому мосту Девяти Арок в Элле, где вы полюбуетесь живописным проездом поезда. Посетите приют для слонов в Удавалаве, чтобы понаблюдать за спасёнными слонами вблизи. Насладитесь природным великолепием водопадов Равана, одних из самых впечатляющих на острове. Поднимитесь на Малый пик Адама ради потрясающих панорамных видов на горную местность Шри Ланки. Завершите приключение небольшой поездкой на поезде через живописные ландшафты Эллы на память об этом волшебном путешествии.',
    includes: [
      'Частный автомобиль с кондиционером',
      'Профессиональный англоговорящий водитель',
      'Проживание и питание водителя',
      'Встреча и проводы',
      'Топливо и парковка',
      'Обслуживание 24 часа',
      'Неограниченный пробег на весь тур',
      'Ваше проживание',
    ],
    excludes: ['Еда и напитки', 'Входные билеты и оплата активностей'],
    seoIntro:
      'В Элле за один день можно увидеть больше знаковых пейзажей горной страны, чем большинство направлений предлагает за целую неделю. Этот частный однодневный тур из вашего отеля сочетает знаменитый на весь мир мост Девяти Арок с расчётом времени на живописные проезды поезда с короткой прогулкой на Малый пик Адама, громогласными водопадами Равана, участком живописной железной дороги по горной стране и остановкой в Udawalawe Elephant Transit Home для наблюдения за спасёнными слонами. Sundown Tours планирует день так, чтобы избежать полуденных толп у моста и, если возможно, соответствовать расписанию поездов. Ваш водитель и гид берёт на себя узкие горные дороги, пока вы концентрируетесь на фотографии и свежем воздухе чайного края. Входные билеты и обед остаются на ваш выбор, что позволяет продлевать или сокращать остановки по ходу дня.',
    highlights: [
      'Мост Девяти Арок со смотровыми точками для знаменитого проезда синего поезда',
      'Поход на Малый пик Адама для панорам горной страны на 360°',
      'Водопады Равана это одни из самых широких и живописных на Шри Ланке',
      'Живописный участок поезда в Элле через чайные плантации',
      'Посещение Udawalawe Elephant Transit Home для этичного наблюдения за дикой природой',
    ],
    whoIsFor:
      'Подходит тем, кто остановился в Элле, Канди или Нувара Элии либо рядом с ними и хочет увидеть лучшее в горном крае за один спокойный день. Умеренная физическая форма пригодится на пути к Малому пику Адама и мосту Девяти Арок.',
    bestTimeNote:
      'Круглый год, но с января по апрель обычно самые ясные утра и самые сухие тропы. Ранний выезд поможет добраться до моста Девяти Арок до полуденной толпы и, по возможности, подстроиться под расписание поездов.',
    faq: [
      {
        q: 'Может ли этот однодневный тур по Элле забирать из Нувара Элии, а не только из города Элла?',
        a: 'Мы можем забрать вас из отелей в Элле, Бандаравеле, Хапутале или Нувара Элии. Место посадки влияет на время отправления: сообщите нам свой отель при бронировании, чтобы мы спланировали маршрут и стыковки с поездом.',
      },
      {
        q: 'Проезжаем ли мы весь маршрут поезда от Канди до Эллы или более короткий участок?',
        a: 'Однодневный тур включает живописный небольшой участок вокруг Эллы, а не полную многочасовую поездку. Если вы хотите классический участок от Канди до Эллы, попросите нас включить его в многодневный маршрут.',
      },
      {
        q: 'Сколько нужно идти пешком у моста Девяти Арок и на Малый пик Адама?',
        a: 'Мост Девяти Арок требует от 15 до 20 минут по неровным тропам до главной смотровой точки. Малый пик Адама это лёгкий подъём от 30 до 45 минут. Рекомендуются удобная обувь и головной убор.',
      },
      {
        q: 'Как напрямую забронировать частный однодневный тур в Эллу?',
        a: 'Отправьте даты поездки, число путешественников и желаемую категорию отелей через форму бронирования, WhatsApp или по электронной почте. Наша местная команда ответит с понятной ценой и маршрутом под вас. Вы бронируете напрямую у нас, без посредников.',
      },
],
    days: [
      {
        title: 'мост Девяти Арок',
        activities: [
          {
            type: 'Экскурсия с гидом',
            title: 'мост Девяти Арок',
            description:
              'Величественный мост Девяти Арок это одна из главных причин. Этот впечатляющий мост между Эллой и Демодарой это одно из инженерных чудес начала XX века.',
          },
          {
            type: 'Экскурсия с гидом',
            title: 'Поездка на поезде через Эллу',
            description:
              'Поездка на поезде через Эллу считается одной из самых красивых в Шри Ланке, если не в мире! Полюбуйтесь захватывающими видами на пышные чайные плантации, горы, виадуки и долины.',
          },
          {
            type: 'Экскурсия с гидом',
            title: 'Малый пик Адама',
            description:
              'Высота пика составляет 1141 м, подъём от входа занимает от 30 до 45 минут. Виды с вершины невероятны панорама на 360 градусов.',
          },
          {
            type: 'Экскурсия с гидом',
            title: 'Водопад Равана',
            description:
              'Водопады Равана это одни из самых широких в стране. Они впечатляют, и вы можете взобраться на камни, чтобы рассмотреть их вблизи.',
          },
          {
            type: 'Экскурсия с гидом',
            title: 'Приют для слонов в Удавалаве',
            description:
              'Четвёртая остановка: понаблюдайте за оживлённой группой из 20 или 30 молодых слонов, которых кормят четыре раза в день.',
          },
        ],
      },
    ],
  },
  nl: {
    title: 'Privédagtocht naar Ella in Sri Lanka',
    description:
      'Privédagtocht naar Ella met chauffeur: Nine Arch Bridge, Ravana watervallen, Little Adam’s Peak en treinrit. Boek rechtstreeks, gratis offerte.',
    duration: '1 dag',
    persons: '1 tot 20 reizigers',
    tourType: 'Dagtocht',
    overview:
      'Ontdek de schoonheid van Sri Lanka tijdens deze onvergetelijke tocht naar de beroemde Nine Arch Bridge in Ella, waar u de schilderachtige treinoversteek kunt bewonderen. Bezoek het Udawalawe Elephant Transit Home en bekijk geredde olifanten van dichtbij. Ervaar de natuurpracht van de Ravana Falls, een van de indrukwekkendste watervallen van het eiland. Wandel naar Little Adam’s Peak en geniet van een adembenemend panorama over het heuvelland van Sri Lanka. Sluit uw avontuur af met een korte treinrit door het schilderachtige landschap van Ella, voor blijvende herinneringen aan deze betoverende reis.',
    includes: [
      'Privévoertuig met airconditioning',
      'Professionele Engelssprekende chauffeur',
      'Accommodatie en maaltijden van de chauffeur',
      'Ophalen en terugbrengen',
      'Brandstof en parkeerkosten',
      '24 uur service',
      'Onbeperkt aantal kilometers voor de hele tocht',
      'Uw accommodatie',
    ],
    excludes: ['Eten en drinken', 'Entreegelden en kosten voor activiteiten'],
    seoIntro:
      'Ella laat op één dag meer kenmerkend heuvellandschap zien dan de meeste bestemmingen in een hele week. Deze dagtocht met privévoertuig vanaf uw hotel combineert de op Instagram beroemde Nine Arch Bridge, afgestemd op schilderachtige treinoversteken, met een korte wandeling naar Little Adam’s Peak, de donderende Ravana Falls, een stukje van de treinrit door het heuvelland en een stop bij het Udawalawe Elephant Transit Home om geredde olifanten te zien. Sundown Tours plant de dag zo dat u de drukte rond het middaguur bij de brug vermijdt en, waar mogelijk, de treintijden aanhoudt. Uw chauffeur gids neemt de smalle bergwegen voor zijn rekening, terwijl u zich richt op fotografie en de frisse lucht van het theeland. Entreegelden en de lunch blijven voor uw eigen rekening, zodat u onderweg een stop kunt verlengen of inkorten.',
    highlights: [
      'Nine Arch Bridge met uitzichtpunten voor de oversteek van de beroemde blauwe trein',
      'Wandeling naar Little Adam’s Peak, met een panorama van 360 graden over het heuvelland',
      'Ravana Falls, een van de breedste en meest fotogenieke watervallen van Sri Lanka',
      'Schilderachtige treinrit door de theeplantages van Ella',
      'Bezoek aan het Udawalawe Elephant Transit Home om dieren op een verantwoorde manier te bekijken',
    ],
    whoIsFor:
      'Ideaal voor reizigers die in of bij Ella, Kandy of Nuwara Eliya verblijven en het beste van het heuvelland in één ontspannen dag willen zien. Een redelijke conditie helpt bij de wandeling naar Little Adam’s Peak en de Nine Arch Bridge.',
    bestTimeNote:
      'Het hele jaar door, al zijn de ochtenden van januari tot april meestal het helderst en de paden het droogst. Met een vroege start bent u bij de Nine Arch Bridge voor de middagdrukte en, indien mogelijk, afgestemd op de treintijden.',
    faq: [
      {
        q: 'Kan deze dagtocht naar Ella u ophalen in Nuwara Eliya, of alleen in de stad Ella?',
        a: 'Wij kunnen u ophalen bij hotels in Ella, Bandarawela, Haputale of Nuwara Eliya. De ophaalplaats bepaalt het vertrektijdstip. Geef uw hotel door bij de boeking, zodat wij de rijtijd en de treinaansluitingen kunnen plannen.',
      },
      {
        q: 'Nemen wij de volledige treinroute van Kandy naar Ella, of alleen een korter traject?',
        a: 'De dagtocht omvat een schilderachtig kort traject rond Ella. De volledige rit duurt meerdere uren. Wilt u het klassieke traject van Kandy naar Ella, vraag ons dan om dat in een meerdaagse rondreis op te nemen.',
      },
      {
        q: 'Hoeveel loopt u bij de Nine Arch Bridge en bij Little Adam’s Peak?',
        a: 'Bij de Nine Arch Bridge loopt u 15 tot 20 minuten over oneffen paden naar het belangrijkste uitzichtpunt. Little Adam’s Peak is een lichte klim van 30 tot 45 minuten. Comfortabele schoenen en een hoed raden wij aan.',
      },
      {
        q: 'Hoe boek ik deze privédagtocht naar Ella rechtstreeks?',
        a: 'Stuur uw reisdata, groepsgrootte en gewenste hotelcategorie via het boekingsformulier, WhatsApp of per mail. Ons lokale team antwoordt met een duidelijke prijs en een plan op maat. U boekt rechtstreeks bij ons, zonder tussenpersonen.',
      },
],
    days: [
      {
        title: 'Nine Arch Bridge',
        activities: [
          {
            type: 'Rondleiding',
            title: 'Nine Arch Bridge',
            description:
              'De majestueuze Nine Arch Bridge is een van de vele redenen voor een bezoek aan Ella. Tussen Ella en station Demodara ziet u een imposante brug, een technisch hoogstandje uit het begin van de 20e eeuw.',
          },
          {
            type: 'Rondleiding',
            title: 'Treinrit door Ella',
            description:
              'De treinrit door Ella geldt als de mooiste van Sri Lanka, en misschien wel van de wereld. U stapt op de trein en geniet van adembenemende uitzichten op weelderige theeplantages, bergen, viaducten en dalen.',
          },
          {
            type: 'Rondleiding',
            title: 'Little Adam’s Peak',
            description:
              'Little Adam’s Peak is 1141 m hoog. Vanaf de ingang klimt u in ongeveer 30 tot 45 minuten naar boven. Vanaf de top hebt u een uitzicht van 360 graden rondom.',
          },
          {
            type: 'Rondleiding',
            title: 'Ravana Falls',
            description:
              'Ravana Falls is een van de breedste watervallen van het land. De waterval is indrukwekkend, en u kunt over een deel van de rotsen klimmen om hem van dichterbij te zien.',
          },
          {
            type: 'Rondleiding',
            title: 'Udawalawe Elephant Transit Home',
            description:
              'Vierde stop: u ziet een levendige groep van ongeveer 20 tot 30 jonge olifanten. Ze worden vier keer per dag gevoerd.',
          },
        ],
      },
    ],
  },

  ja: {
    title: 'スリランカ、エッラの日帰り貸切ツアー',
    description: 'ドライバー付きのエッラの日帰り貸切ツアー。ナインアーチブリッジ、ラーヴァナの滝、リトル・アダムスピーク、景色のよい列車の旅。直接予約で無料お見積もり。',
    duration: '日帰り',
    persons: '最大20名',
    tourType: '日帰りツアー',
    overview:
      'エッラのナインアーチブリッジで、列車が渡る景色を眺め、スリランカの美しさを体験する、忘れられないツアーです。ウダワラウェのエレファント・トランジット・ホームで、保護されたゾウを間近で観察し、島で最も見事な滝の一つ、ラーヴァナの滝の自然を楽しみます。リトル・アダムスピークに登って、高原の本質を捉えるパノラマを見て、最後は、エッラの景色のよい風景を走るミニ列車の旅で、旅を締めくくります。',
    includes: [
      'エアコン付きの専用車',
      '英語を話すプロのドライバー',
      'ドライバーの宿泊と食事',
      'お迎えと送り届け',
      '燃料費と駐車料金',
      '24時間対応',
      'ツアー全体で走行距離無制限',
      'ご自身の宿泊',
    ],
    excludes: ['お食事と飲み物', '入場料とアクティビティ料金'],
    seoIntro:
      'エッラは、1日で、他の観光地が1週間かけても足りないほどの、象徴的な高原の景色を味わえます。ホテルから出発するこの貸切の日帰りツアーは、列車の通過に合わせたナインアーチブリッジ、リトル・アダムスピークへの短いハイキング、迫力あるラーヴァナの滝、高原の列車の旅の一部、保護されたゾウに会えるウダワラウェのエレファント・トランジット・ホームへの立ち寄りを組み合わせます。Sundown Toursは、橋の正午の混雑を避け、可能な限り、列車の時刻に合わせて計画します。ドライバーガイドが狭い山道を担当するので、写真と、茶畑の新鮮な空気に集中できます。入場料と昼食は含まれず、立ち寄り先は、その場で延ばしたり短くしたりできます。',
    highlights: [
      'ナインアーチブリッジで、有名なブルートレインが渡る様子を撮影できる展望台',
      'リトル・アダムスピークのハイキングと、高原の360度のパノラマ',
      'スリランカで最も幅が広く、絵になる滝の一つ、ラーヴァナの滝',
      '茶畑を抜ける、エッラの景色のよい列車の区間の体験',
      'ウダワラウェのエレファント・トランジット・ホームで、動物に配慮した観察',
    ],
    whoIsFor:
      'エッラ、キャンディ、ヌワラエリヤ、またはその近くに滞在していて、高原地帯の最高の景色を1日でゆったり味わいたい方に最適です。リトル・アダムスピークとナインアーチブリッジへの歩きには、ほどよい体力が必要です。',
    bestTimeNote:
      '一年中可能ですが、1月から4月は、朝の景色が最も澄み、道も乾いています。早めに出発すると、正午の混雑の前にナインアーチブリッジに着き、可能なら列車の時刻にも合わせられます。',
    faq: [
      {
        q: 'このエッラの日帰りツアーは、ヌワラエリヤからも出発できますか？エッラの町のみですか？',
        a: 'エッラ、バンダーラウェラ、ハプタレ、ヌワラエリヤのホテルでお迎えできます。お迎えの場所によって出発時間が変わるため、ご予約の際にホテルをお知らせいただければ、運転と列車の接続を計画します。',
      },
      {
        q: 'キャンディからエッラまで全区間の列車に乗りますか？短い区間ですか？',
        a: '日帰りツアーには、数時間かかる全区間ではなく、エッラ周辺の景色のよい短い区間が含まれます。定番のキャンディからエッラの区間をご希望の場合は、複数日の周遊ツアーに組み込むよう、お申し付けください。',
      },
      {
        q: 'ナインアーチブリッジとリトル・アダムスピークでは、どのくらい歩きますか？',
        a: 'ナインアーチブリッジは、メインの展望台まで、凸凹の道を15分から20分歩きます。リトル・アダムスピークは、緩やかな登りで30分から45分です。歩きやすい靴と帽子をおすすめします。',
      },
      {
        q: 'このエッラの日帰り貸切ツアーを、直接予約するにはどうすればよいですか？',
        a: '予約フォーム、WhatsApp、メールで、旅行日程、人数、ご希望のホテルのクラスをお送りください。現地チームが、明確な料金とオーダーメイドのプランをお返事します。仲介業者なしで、当社に直接ご予約いただけます。',
      },
    ],
    days: [
      {
        title: 'ナインアーチブリッジ',
        activities: [
          {
            type: 'ガイド付きツアー',
            title: 'ナインアーチブリッジ',
            description:
              'エッラとデモダラ駅の間にある、堂々としたナインアーチブリッジは、20世紀初めの技術の傑作の一つです。',
          },
          {
            type: 'ガイド付きツアー',
            title: 'エッラの列車の旅',
            description:
              'エッラの列車は、世界でなくても、スリランカで最も美しい列車の旅です。列車に乗り、緑の茶畑、山々、高架橋、谷の絶景を楽しみます。',
          },
          {
            type: 'ガイド付きツアー',
            title: 'リトル・アダムスピーク',
            description:
              'リトル・アダムスピークは標高約1,141メートルで、入口から約30分から45分で登れます。頂上からは、360度のパノラマが広がります。',
          },
          {
            type: 'ガイド付きツアー',
            title: 'ラーヴァナの滝',
            description:
              'ラーヴァナの滝は、国内で最も幅の広い滝の一つです。迫力があり、岩を登って近くで見ることもできます。',
          },
          {
            type: 'ガイド付きツアー',
            title: 'ウダワラウェのエレファント・トランジット・ホーム',
            description:
              '1日に数回、食事を与えられる、20頭から30頭ほどの元気な子ゾウを観察します。',
          },
        ],
      },
    ],
  },
  zh: {
    title: '斯里蘭卡艾拉專屬一日遊',
    description: '艾拉專屬司機一日遊：九孔橋、羅波那瀑布、小亞當峰與風景火車之旅。直接預訂，免費報價。',
    duration: '1天',
    persons: '最多20位',
    tourType: '一日遊',
    overview:
      '透過這趟難忘的行程探索斯里蘭卡之美，包括代表性的艾拉九孔橋，您可以欣賞火車駛過的美景。參觀烏達瓦拉韋大象孤兒院，近距離觀察獲救的大象。體驗斯里蘭卡最壯觀瀑布之一羅波那瀑布的自然壯麗。健行登上小亞當峰，欣賞令人驚嘆的全景，感受斯里蘭卡高地的精髓。最後搭乘艾拉風景如畫的迷你火車，為這趟迷人的旅程留下持久的回憶。',
    includes: ['有空調的專屬車輛', '專業英語司機', '司機的住宿與餐食', '接送服務', '燃料與停車費', '24小時服務', '全程里程不限', '您自己的住宿'],
    excludes: ['餐飲', '門票與活動費用'],
    seoIntro:
      '艾拉在一天之內濃縮的高地風景，比多數目的地一週還多。這趟從您飯店出發的專屬一日遊，結合在社群媒體上大受歡迎的九孔橋（配合火車駛過的時間）、前往小亞當峰的短程健行、氣勢磅礴的羅波那瀑布、一段高地火車體驗，以及在烏達瓦拉韋大象孤兒院觀察獲救的大象。Sundown Tours會安排行程避開橋上的正午人潮，並盡可能配合火車時刻表。您的司機兼導遊負責狹窄的山路，您只需專心拍照並呼吸茶鄉的清新空氣。門票與午餐由您自行決定，讓您可以隨時延長或縮短停留時間。',
    highlights: [
      '九孔橋與藍色火車通過的觀景點',
      '健行小亞當峰，欣賞360度高地全景',
      '羅波那瀑布，斯里蘭卡最寬闊、最上相的瀑布之一',
      '穿越茶園的艾拉風景火車路段體驗',
      '參觀烏達瓦拉韋大象孤兒院，以友善的方式觀察野生動物',
    ],
    whoIsFor: '最適合住在艾拉、康提或努沃勒埃利耶或附近，想在一天內輕鬆體驗高地精華的旅客。前往小亞當峰與九孔橋的步行需要中等體能。',
    bestTimeNote: '全年皆可成行，但1月至4月通常早晨最晴朗，步道也最乾燥。早點出發，可以在正午人潮之前抵達九孔橋，並盡可能配合火車時間。',
    faq: [
      {
        q: '這個艾拉一日遊可以從努沃勒埃利耶接送，還是只能從艾拉鎮出發？',
        a: '我們可以從艾拉、班達拉韋拉、哈普特萊或努沃勒埃利耶的飯店接送。接送地點會影響出發時間，預訂時請告訴我們您的飯店，我們會據此規劃車程與火車銜接。',
      },
      {
        q: '我們會搭完整的康提至艾拉火車，還是較短的路段？',
        a: '一日遊包含艾拉周邊的風景小路段，而不是長達數小時的完整旅程。若您想體驗經典的康提至艾拉路段，請告訴我們，改為納入多日環島行程。',
      },
      {
        q: '九孔橋與小亞當峰需要走多少路？',
        a: '九孔橋需要在不平的小徑上步行15至20分鐘，才能到達主要觀景點。小亞當峰則是輕鬆的30至45分鐘上坡路。建議穿著舒適的鞋子並戴帽子。',
      },
      {
        q: '要如何直接預訂這個艾拉專屬一日遊？',
        a: '請透過預訂表單、WhatsApp或電子郵件，告訴我們您的旅行日期、人數與偏好的飯店等級。我們的當地團隊會回覆明確的價格與量身規劃的行程，您直接向我們預訂，沒有中間商。',
      },
    ],
    days: [
      {
        title: '九孔橋',
        activities: [
          {
            type: '導覽行程',
            title: '九孔橋',
            description: '艾拉與德莫達拉車站之間的雄偉九孔橋，是20世紀初最偉大的工程奇蹟之一。',
          },
          {
            type: '導覽行程',
            title: '艾拉火車之旅',
            description: '艾拉火車之旅即使不是世界第一，也是斯里蘭卡最美的火車旅程！登上火車，欣賞蒼翠茶園、群山、高架橋與山谷的壯麗景色。',
          },
          {
            type: '導覽行程',
            title: '小亞當峰',
            description: '小亞當峰海拔約1,141公尺，從入口健行約需30至45分鐘。山頂風景令人驚嘆，可360度環視全景。',
          },
          {
            type: '導覽行程',
            title: '羅波那瀑布',
            description: '羅波那瀑布是全國最寬闊的瀑布之一。瀑布相當壯觀，您可以爬上一些岩石，近距離觀賞。',
          },
          {
            type: '導覽行程',
            title: '烏達瓦拉韋大象孤兒院',
            description: '觀看約20至30頭活潑的小象，每天多次餵食。',
          },
        ],
      },
    ],
  },
};
