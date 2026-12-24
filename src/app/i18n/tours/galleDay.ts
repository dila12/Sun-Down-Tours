import type { TourContent } from './localize';

/**
 * Galle one day tour (pageId: galleDay).
 * English is the full BaseTour; other locales overlay text by index.
 */
export const GALLE_DAY: TourContent = {
  en: {
    title: 'Private One Day Tour to Galle, Sri Lanka',
    description:
      'Enjoy a full day guided tour to Galle with scenic coastal attractions, cultural landmarks, and memorable experiences.',
    duration: 'one Day',
    persons: '20 Persons',
    filecode: 'galle-day-tour',
    overview: `This full day guided tour to Galle offers a perfect mix of nature, history, and culture.
You will visit the famous Sea Turtle Hatchery, explore the historic Galle Dutch Fort,
enjoy a relaxing Bentota River boat ride, and learn about Sri Lanka’s history at the
Tsunami Memorial and Moonstone Mine Centre.
Ideal for couples, families, and small groups looking for a comfortable and enriching day tour.`,
    tourType: 'Day Tour',

    itinerary: [
      {
        day: 1,
        title: 'Galle Day Tour Itinerary',
        activities: [
          {
            type: 'Guided tour',
            title: {
              title: 'Galle Day Tour Itinerary',
              icon: 'fa-hiking',
              color: '#f39c12',
            },
            description:
              'Visit a sea turtle hatchery and learn about conservation efforts while observing different turtle species.',
            image: 'assets/img/onedayTour/Galle/6.jpg',
          },
          {
            type: 'Guided tour',
            title: {
              title: 'Galle Dutch Fort',
              icon: 'fa-landmark',
              color: '#8e44ad',
            },
            description:
              'Explore the UNESCO World Heritage site of Galle Dutch Fort, rich in colonial history and stunning ocean views.',
            image: 'assets/img/onedayTour/Galle/5.jpg',
          },
          {
            type: 'Activity',
            title: {
              title: 'Bentota River Boat Ride',
              icon: 'fa-ship',
              color: '#2980b9',
            },
            description:
              'Enjoy a relaxing boat ride along the Bentota River surrounded by mangroves and wildlife.',
            image: 'assets/img/onedayTour/Galle/3.jpg',
          },
          {
            type: 'Guided tour',
            title: {
              title: 'Tsunami Memorial',
              icon: 'fa-monument',
              color: '#c0392b',
            },
            description:
              'Visit the Tsunami Memorial and learn about the 2004 tsunami and its impact on Sri Lanka.',
            image: 'assets/img/onedayTour/Galle/8.jpg',
          },
          {
            type: 'Guided tour',
            title: {
              title: 'Moonstone Mine Centre',
              icon: 'fa-gem',
              color: '#f39c12',
            },
            description:
              'Discover how Sri Lanka’s famous moonstones are mined and processed.',
            image: 'assets/img/onedayTour/Galle/9.jpg',
          },
        ],
      },
    ],

    includes: [
      'All attraction entrance fees',
      'Highway tickets and parking fees',
      'English speaking professional driver',
      'Private air conditioned vehicle',
    ],
    excludes: ['Food and Drinks', 'Entrance and Activities Fees'],
    seoIntro:
      'A Galle day tour packs UNESCO fort walls, river mangroves and coastal conservation into one relaxed private outing from Colombo or the south coast. Begin at a sea turtle hatchery to see rehabilitation work, wander the cobbled lanes and ramparts of Galle Dutch Fort with Indian Ocean views, then glide through Bentota River mangroves on a boat safari. Sundown Tours also includes the Peraliya Tsunami Memorial for sobering local history and a moonstone mine visit where Sri Lanka\'s famous blue sheen gems are cut and polished. Your English speaking driver handles highway tolls and parking in a private air conditioned vehicle while entrance fees for listed attractions are covered. Lunch stops are flexible at fort cafes or seafood restaurants. Perfect for cruise passengers, beach hotel guests and families who want culture and nature without an overnight away from the coast.',
    highlights: [
      'Sea turtle hatchery visit with conservation briefing',
      'UNESCO Galle Dutch Fort ramparts, lighthouse and colonial streets',
      'Scenic Bentota River boat ride through mangroves and cinnamon islands',
      'Peraliya Tsunami Memorial and moonstone mine demonstration',
      'Private air conditioned transport with highway tolls and attraction entrances included',
    ],
    whoIsFor:
      'Ideal for couples, families and cruise ship visitors based in Colombo, Bentota or Mirissa who want a guided coastal culture day without multi day driving.',
    bestTimeNote:
      'Year round, with November to April offering calmer seas for the river boat. Morning fort walks avoid midday heat on the ramparts.',
    faq: [
      {
        q: 'Can you pick up from Colombo hotels for the Galle day tour?',
        a: 'Yes, we collect from Colombo, Negombo, Bentota, Mirissa and Galle area hotels. Departure time depends on distance; expect an early start from Colombo to maximise fort and river time.',
      },
      {
        q: 'Are entrance fees really included?',
        a: 'The tour price covers listed attraction entrances, highway tickets and parking. Meals, optional shopping and personal expenses are yours to manage.',
      },
      {
        q: 'How much walking is involved at Galle Fort?',
        a: 'The fort is mostly flat cobblestones with optional rampart walks of 30 to 60 minutes. Comfortable shoes and sun protection are recommended; we can shorten walking for seniors.',
      },
      {
        q: 'How do I book this private Galle day tour directly?',
        a: 'Send your travel dates, group size and preferred hotel level through the booking form, WhatsApp or email. Our local team replies with a clear price and a tailor made plan, and you book directly with us, with no middlemen.',
      },
],
  },

  de: {
    title: 'Private Tagestour nach Galle in Sri Lanka',
    description:
      'Genießen Sie eine geführte Tagestour nach Galle mit malerischen Küstenattraktionen, kulturellen Sehenswürdigkeiten und unvergesslichen Erlebnissen.',
    duration: '1 Tag',
    persons: '1 bis 20 Reisende',
    tourType: 'Tagestour',
    overview:
      'Diese geführte Tagestour nach Galle bietet die perfekte Mischung aus Natur, Geschichte und Kultur. Sie besuchen die berühmte Meeresschildkrötenaufzuchtstation, erkunden das historische Galle Dutch Fort, genießen eine entspannte Bootsfahrt auf dem Bentota Fluss und erfahren mehr über die Geschichte Sri Lankas im Tsunamidenkmal und in der Mondsteinmine. Ideal für Paare, Familien und kleine Gruppen, die einen komfortablen und bereichernden Tagesausflug suchen.',
    includes: [
      'Alle Eintrittsgebühren für Attraktionen',
      'Autobahngebühren und Parkgebühren',
      'Englischsprachiger professioneller Fahrer',
      'Klimatisiertes Privatfahrzeug',
    ],
    excludes: ['Speisen und Getränke', 'Eintritts- und Aktivitätsgebühren'],
    seoIntro:
      'Eine Tagestour nach Galle vereint UNESCO Festungsmauern, Flussmangroven und Meeresschildkrötenschutz in einem entspannten privaten Ausflug ab Colombo oder der Südküste. Beginnen Sie an einer Meeresschildkrötenaufzuchtstation, um die Rehabilitationsarbeit zu sehen, schlendern Sie durch die gepflasterten Gassen und Wallanlagen des Galle Dutch Fort mit Blick auf den Indischen Ozean und gleiten Sie anschließend auf einer Bootssafari durch die Mangroven des Bentota Flusses. Sundown Tours besucht außerdem das Tsunamidenkmal in Peraliya für einen bewegenden Einblick in die lokale Geschichte sowie eine Mondsteinmine, in der die berühmten blau schimmernden Edelsteine Sri Lankas geschliffen und poliert werden. Ihr englischsprachiger Fahrer kümmert sich um Autobahngebühren und Parkplätze in einem klimatisierten Privatfahrzeug, während die Eintrittsgebühren der genannten Attraktionen bereits enthalten sind. Mittagspausen können flexibel in Fortcafés oder Fischrestaurants eingelegt werden. Perfekt für Kreuzfahrtgäste, Reisende in Strandhotels und Familien, die Kultur und Natur erleben möchten, ohne eine Übernachtung außerhalb der Küste einzuplanen.',
    highlights: [
      'Besuch der Meeresschildkrötenaufzuchtstation mit Informationen zum Artenschutz',
      'UNESCO Weltkulturerbe Galle Dutch Fort mit Wallanlagen, Leuchtturm und Kolonialstraßen',
      'Malerische Bootsfahrt auf dem Bentota Fluss durch Mangroven und Zimtinseln',
      'Tsunamidenkmal in Peraliya und Vorführung in einer Mondsteinmine',
      'Privater klimatisierter Transport inklusive Autobahngebühren und Eintrittsgeldern',
    ],
    whoIsFor:
      'Ideal für Paare, Familien und Kreuzfahrtgäste, die in Colombo, Bentota oder Mirissa übernachten und einen geführten Küsten- und Kulturtag ohne mehrtägige Fahrten wünschen.',
    bestTimeNote:
      'Ganzjährig möglich; von November bis April ist die See für die Bootsfahrt ruhiger. Frühe Spaziergänge durch das Fort vermeiden die Mittagshitze auf den Wallanlagen.',
    faq: [
      {
        q: 'Können Sie Gäste aus Hotels in Colombo für die Galle Tagestour abholen?',
        a: 'Ja, wir holen Sie in Colombo, Negombo, Bentota, Mirissa und in Hotels der Region Galle ab. Die Abfahrtszeit hängt von der Entfernung ab; aus Colombo ist ein früher Start sinnvoll, um möglichst viel Zeit im Fort und auf dem Fluss zu haben.',
      },
      {
        q: 'Sind die Eintrittsgebühren wirklich enthalten?',
        a: 'Der Tourpreis umfasst die aufgeführten Eintrittsgebühren, Autobahngebühren und Parkgebühren. Mahlzeiten, optionale Einkäufe und persönliche Ausgaben organisieren Sie selbst.',
      },
      {
        q: 'Wie viel muss man im Galle Fort zu Fuß gehen?',
        a: 'Das Fort besteht größtenteils aus flachem Kopfsteinpflaster mit optionalen Spaziergängen von 30 bis 60 Minuten auf den Wallanlagen. Bequeme Schuhe und Sonnenschutz werden empfohlen; für Senioren können wir die Gehstrecke verkürzen.',
      },
      {
        q: 'Wie buche ich diese private Tagestour nach Galle direkt?',
        a: 'Senden Sie uns Reisedaten, Gruppengröße und gewünschte Hotelkategorie über das Buchungsformular, WhatsApp oder per Mail. Unser lokales Team antwortet mit einem klaren Preis und einem individuellen Plan. Sie buchen direkt bei uns, ohne Zwischenhändler.',
      },
],
    days: [
      {
        title: 'Galle Tagestour Reiseroute',
        activities: [
          {
            type: 'Geführte Tour',
            title: 'Meeresschildkrötenaufzuchtstation',
            description:
              'Besuchen Sie eine Meeresschildkrötenaufzuchtstation und erfahren Sie mehr über Schutzprojekte, während Sie verschiedene Schildkrötenarten beobachten.',
          },
          {
            type: 'Geführte Tour',
            title: 'Galle Dutch Fort',
            description:
              'Erkunden Sie die UNESCO Welterbestätte Galle Dutch Fort, reich an Kolonialgeschichte und mit atemberaubenden Meerblicken.',
          },
          {
            type: 'Aktivität',
            title: 'Bootsfahrt auf dem Bentota Fluss',
            description:
              'Genießen Sie eine entspannte Bootsfahrt auf dem Bentota Fluss, umgeben von Mangroven und Tierwelt.',
          },
          {
            type: 'Geführte Tour',
            title: 'Tsunamidenkmal',
            description:
              'Besuchen Sie das Tsunamidenkmal und erfahren Sie mehr über den Tsunami von 2004 und seine Auswirkungen auf Sri Lanka.',
          },
          {
            type: 'Geführte Tour',
            title: 'Moonstone Mine Centre',
            description:
              'Entdecken Sie, wie Sri Lankas berühmte Mondsteine abgebaut und verarbeitet werden.',
          },
        ],
      },
    ],
  },

  fr: {
 title: 'Excursion privée d’une journée à Galle au Sri Lanka',
 description:
 'Profitez d’une excursion guidée d’une journée à Galle avec de superbes sites côtiers, des monuments culturels et des expériences mémorables.',
 duration: '1 jour',
 persons: '1 à 20 voyageurs',
 tourType: 'Excursion d’une journée',
 overview:
 'Cette excursion guidée d’une journée à Galle offre un mélange parfait de nature, d’histoire et de culture. Vous visiterez la célèbre écloserie de tortues marines, explorerez le fort historique de Galle (Dutch Fort), profiterez d’une balade en bateau reposante sur la rivière Bentota et découvrirez l’histoire du Sri Lanka au Mémorial du tsunami et à la mine de pierres de lune. Idéal pour les couples, les familles et les petits groupes en quête d’une journée confortable et enrichissante.',
 includes: [
 'Tous les frais d’entrée aux sites',
 'Péages d’autoroute et frais de parking',
 'Chauffeur professionnel anglophone',
 'Véhicule privé climatisé',
 ],
 excludes: ['Repas et boissons', 'Entrées et frais d’activités'],
 seoIntro:
 'Une excursion d’une journée à Galle réunit les remparts classés à l’UNESCO, les mangroves fluviales et la protection marine en une seule sortie privée relaxante depuis Colombo ou la côte sud. Commencez par une écloserie de tortues marines pour découvrir le travail de réhabilitation, puis flânez dans les ruelles pavées et sur les remparts du fort de Galle (Dutch Fort) avec vue sur l’océan Indien, avant de glisser à travers les mangroves de la rivière Bentota lors d’une balade en bateau. Sundown Tours inclut également le Mémorial du tsunami de Peraliya pour un moment d’histoire locale poignant et la visite d’une mine de pierres de lune, où sont taillées et polies les célèbres gemmes bleutées du Sri Lanka. Votre chauffeur anglophone se charge des péages et du stationnement à bord d’un véhicule privé climatisé, tandis que les droits d’entrée des sites mentionnés sont inclus. Les pauses repas sont flexibles, dans des cafés du fort ou des restaurants de fruits de mer. Idéal pour les passagers de croisière, les vacanciers en hôtel de plage et les familles souhaitant allier culture et nature sans nuitée hors de la côte.',
 highlights: [
 'Visite d’une écloserie de tortues marines avec explications sur la conservation',
 'Remparts, phare et rues coloniales du fort de Galle classé à l’UNESCO',
 'Balade en bateau pittoresque sur la rivière Bentota à travers mangroves et îles à cannelle',
 'Mémorial du tsunami de Peraliya et démonstration dans une mine de pierres de lune',
 'Transport privé climatisé avec péages et droits d’entrée inclus',
 ],
 whoIsFor:
 'Idéal pour les couples, les familles et les passagers de croisière basés à Colombo, Bentota ou Mirissa souhaitant une journée culturelle et côtière guidée sans road trip de plusieurs jours.',
 bestTimeNote:
 'Praticable toute l’année ; de novembre à avril, la mer est plus calme pour la balade en bateau. Une visite matinale du fort permet d’éviter la chaleur de midi sur les remparts.',
 faq: [
 {
 q: 'On peut être pris en charge depuis un hôtel de Colombo pour l’excursion à Galle ?',
 a: 'Oui, nous assurons la prise en charge depuis Colombo, Negombo, Bentota, Mirissa et les hôtels de la région de Galle. L’heure de départ dépend de la distance ; prévoyez un départ matinal depuis Colombo pour profiter au maximum du fort et de la rivière.',
 },
 {
 q: 'Les droits d’entrée sont vraiment inclus ?',
 a: 'Le prix de l’excursion couvre les droits d’entrée des sites listés, les péages et le stationnement. Les repas, les achats optionnels et les dépenses personnelles restent à votre charge.',
 },
 {
 q: 'Il faut marcher beaucoup dans le fort de Galle ?',
 a: 'Le fort est presque entièrement plat, sur des pavés, avec des promenades optionnelles sur les remparts de 30 à 60 minutes. Chaussures confortables et protection solaire recommandées ; nous pouvons réduire la marche pour les personnes âgées.',
 },
      {
        q: 'Comment réserver directement cette excursion privée à Galle ?',
        a: 'Envoyez vos dates, la taille du groupe et la catégorie d’hôtel souhaitée via le formulaire de réservation, WhatsApp ou par email. Notre équipe locale répond avec un prix clair et un programme sur mesure. Vous réservez directement chez nous, sans intermédiaire.',
      },
],
 days: [
 {
 title: 'Itinéraire de l’excursion à Galle',
 activities: [
 {
 type: 'Visite guidée',
 title: 'Écloserie de tortues marines',
 description:
 'Visitez une écloserie de tortues marines et découvrez les efforts de conservation en observant différentes espèces de tortues.',
 },
 {
 type: 'Visite guidée',
 title: 'Fort de Galle (Dutch Fort)',
 description:
 'Explorez le site classé au patrimoine mondial de l’UNESCO du fort de Galle, riche en histoire coloniale et offrant de superbes vues sur l’océan.',
 },
 {
 type: 'Activité',
 title: 'Balade en bateau sur la rivière Bentota',
 description:
 'Profitez d’une balade en bateau reposante le long de la rivière Bentota, entourée de mangroves et de faune sauvage.',
 },
 {
 type: 'Visite guidée',
 title: 'Mémorial du tsunami',
 description:
 'Visitez le Mémorial du tsunami et découvrez le tsunami de 2004 et son impact sur le Sri Lanka.',
 },
 {
 type: 'Visite guidée',
 title: 'Moonstone Mine Centre',
 description:
 'Découvrez comment les célèbres pierres de lune du Sri Lanka sont extraites et traitées.',
 },
 ],
 },
 ],
 },

  it: {
    title: 'Escursione privata di un giorno a Galle in Sri Lanka',
    description:
      'Vivete un’escursione guidata di un giorno a Galle tra affascinanti scorci costieri, siti culturali ed esperienze memorabili.',
    duration: '1 giorno',
    persons: '1 a 20 viaggiatori',
    tourType: 'Tour di un giorno',
    overview:
      'Questa escursione guidata di un giorno a Galle offre il mix perfetto di natura, storia e cultura. Visiterai il famoso centro di conservazione delle tartarughe marine, esplorerai il Forte Olandese di Galle, farai una rilassante gita in barca sul fiume Bentota e scoprirete la storia dello Sri Lanka al Memoriale dello tsunami e alla miniera di pietre di luna. Ideale per coppie, famiglie e piccoli gruppi in cerca di una giornata confortevole e ricca di scoperte.',
    includes: [
      'Tutti gli ingressi alle attrazioni',
      'Pedaggi autostradali e parcheggi',
      'Autista professionista di lingua inglese',
      'Veicolo privato climatizzato',
    ],
    excludes: ['Cibo e bevande', 'Ingressi e costi delle attività'],
    seoIntro:
      'Un’escursione di un giorno a Galle racchiude le mura del forte patrimonio UNESCO, le mangrovie fluviali e la tutela marina in un’unica rilassante gita privata da Colombo o dalla costa sud. Si inizia in un centro di conservazione delle tartarughe marine per scoprire il lavoro di riabilitazione, per poi passeggiare tra le stradine in pietra e i bastioni del Forte Olandese di Galle con vista sull’Oceano Indiano, e infine scivolare tra le mangrovie del fiume Bentota durante una gita in barca. Sundown Tours include anche il Memoriale dello tsunami di Peraliya, per un momento di storia locale toccante, e la visita a una miniera di pietre di luna, dove vengono tagliate e lucidate le famose gemme dai riflessi blu dello Sri Lanka. Il vostro autista di lingua inglese si occupa di pedaggi e parcheggi a bordo di un veicolo privato climatizzato, mentre gli ingressi alle attrazioni indicate sono già inclusi. Le soste per il pranzo sono flessibili, tra caffè del forte o ristoranti di pesce. Perfetta per i passeggeri delle crociere, gli ospiti degli hotel sulla spiaggia e le famiglie che desiderano vivere cultura e natura senza pernottare fuori dalla costa.',
    highlights: [
      'Visita al centro di conservazione delle tartarughe marine con spiegazione sulla conservazione',
      'Bastioni, faro e vie coloniali del Forte Olandese di Galle, patrimonio UNESCO',
      'Panoramica gita in barca sul fiume Bentota tra mangrovie e isole di cannella',
      'Memoriale dello tsunami di Peraliya e dimostrazione in una miniera di pietre di luna',
      'Trasporto privato climatizzato con pedaggi e ingressi alle attrazioni incluse',
    ],
    whoIsFor:
      'Ideale per coppie, famiglie e passeggeri di crociera con base a Colombo, Bentota o Mirissa che desiderano una giornata guidata di cultura costiera senza spostamenti di più giorni.',
    bestTimeNote:
      'Disponibile tutto l’anno; da novembre ad aprile il mare è più calmo per la gita in barca. Le passeggiate al forte al mattino evitano il caldo di mezzogiorno sui bastioni.',
    faq: [
      {
        q: 'È possibile il ritiro dagli hotel di Colombo per l’escursione a Galle?',
        a: 'Sì, effettuiamo il ritiro da Colombo, Negombo, Bentota, Mirissa e dagli hotel della zona di Galle. L’orario di partenza dipende dalla distanza; da Colombo conviene partire presto per avere più tempo al forte e sul fiume.',
      },
      {
        q: 'Gli ingressi alle attrazioni sono davvero inclusi?',
        a: 'Il prezzo del tour comprende gli ingressi alle attrazioni indicate, i pedaggi autostradali e il parcheggio. Pasti, shopping opzionale e spese personali restano a vostro carico.',
      },
      {
        q: 'Quanto si cammina al Forte di Galle?',
        a: 'Il forte è quasi tutto pianeggiante su ciottoli, con camminate opzionali sui bastioni da 30 a 60 minuti. Si consigliano scarpe comode e protezione solare; per gli anziani possiamo ridurre il tratto a piedi.',
      },
      {
        q: 'Come prenoto direttamente questa escursione privata a Galle?',
        a: 'Inviate date di viaggio, numero di persone e categoria di hotel desiderata tramite il modulo di prenotazione, WhatsApp o email. Il nostro team locale risponde con un prezzo chiaro e un programma su misura. Prenotate direttamente con noi, senza intermediari.',
      },
],
    days: [
      {
        title: 'Itinerario dell’escursione a Galle',
        activities: [
          {
            type: 'Tour guidato',
            title: 'Vivaio di tartarughe marine',
            description:
              'Visitate un centro di conservazione delle tartarughe marine e scoprite gli sforzi di conservazione osservando diverse specie di tartarughe.',
          },
          {
            type: 'Tour guidato',
            title: 'Forte Olandese di Galle',
            description:
              'Esplorate il sito Patrimonio dell’Umanità UNESCO del Forte Olandese di Galle, ricco di storia coloniale e con vedute spettacolari sull’oceano.',
          },
          {
            type: 'Attività',
            title: 'Gita in barca sul fiume Bentota',
            description:
              'Godetevi una rilassante gita in barca lungo il fiume Bentota, circondato da mangrovie e fauna selvatica.',
          },
          {
            type: 'Tour guidato',
            title: 'Memoriale dello tsunami',
            description:
              'Visitate il Memoriale dello tsunami e scoprite lo tsunami del 2004 e il suo impatto sullo Sri Lanka.',
          },
          {
            type: 'Tour guidato',
            title: 'miniera di pietre di luna',
            description:
              'Scoprite come vengono estratte e lavorate le famose pietre di luna dello Sri Lanka.',
          },
        ],
      },
    ],
  },

  es: {
    title: 'Excursión privada de un día a Galle, en Sri Lanka',
    description:
      'Disfrute de una excursión guiada de un día a Galle con atractivos parajes costeros, hitos culturales y experiencias memorables.',
    duration: '1 día',
    persons: '1 a 20 viajeros',
    tourType: 'Excursión de un día',
    overview:
      'Esta excursión guiada de un día a Galle ofrece una mezcla perfecta de naturaleza, historia y cultura. Visitará el famoso centro de conservación de tortugas marinas, explorará el histórico Fuerte Holandés de Galle, disfrutará de un relajante paseo en barco por el río Bentota y conocerá la historia de Sri Lanka en el Memorial del Tsunami y el Mina de piedra lunar. Ideal para parejas, familias y grupos pequeños que buscan un día cómodo y enriquecedor.',
    includes: [
      'Todas las entradas a las atracciones',
      'Peajes de autopista y aparcamiento',
      'Chofer profesional de habla inglesa',
      'Vehículo privado con aire acondicionado',
    ],
    excludes: ['Comidas y bebidas', 'Entradas y costes de actividades'],
    seoIntro:
      'Una excursión de un día a Galle reúne las murallas del fuerte declarado Patrimonio de la Humanidad, los manglares del río y la conservación marina en una única salida privada y relajada desde Colombo o la costa sur. Comience en un centro de conservación de tortugas marinas para conocer la labor de rehabilitación, pasee por las calles empedradas y las murallas del Fuerte Holandés de Galle con vistas al océano Índico, y navegue después por los manglares del río Bentota en un paseo en barco. Sundown Tours incluye también el Memorial del Tsunami de Peraliya, para un emotivo recorrido por la historia local, y la visita a una mina de piedra lunar, donde se tallan y pulen las famosas gemas de brillo azulado de Sri Lanka. Su chofer de habla inglesa se encarga de los peajes y el aparcamiento en un vehículo privado con aire acondicionado, mientras que las entradas a las atracciones indicadas ya están incluidas. Las paradas para comer son flexibles, en cafés del fuerte o restaurantes de marisco. Perfecta para pasajeros de crucero, huéspedes de hoteles de playa y familias que desean disfrutar de cultura y naturaleza sin pasar la noche fuera de la costa.',
    highlights: [
      'Visita a un centro de conservación de tortugas marinas con explicación sobre su conservación',
      'Murallas, faro y calles coloniales del Fuerte Holandés de Galle, Patrimonio de la Humanidad',
      'Pintoresco paseo en barco por el río Bentota entre manglares e islas de canela',
      'Memorial del Tsunami de Peraliya y demostración en una mina de piedra lunar',
      'Transporte privado con aire acondicionado, con peajes y entradas incluidos',
    ],
    whoIsFor:
      'Ideal para parejas, familias y pasajeros de crucero alojados en Colombo, Bentota o Mirissa que buscan un día costero y cultural guiado sin desplazamientos de varios días.',
    bestTimeNote:
      'Disponible todo el año; de noviembre a abril el mar está más calmado para el paseo en barco. Las visitas matutinas al fuerte evitan el calor del mediodía en las murallas.',
    faq: [
      {
        q: '¿Se puede recoger desde hoteles de Colombo para la excursión a Galle?',
        a: 'Sí, recogemos en Colombo, Negombo, Bentota, Mirissa y hoteles de la zona de Galle. La hora de salida depende de la distancia; conviene salir temprano desde Colombo para aprovechar más tiempo en el fuerte y el río.',
      },
      {
        q: '¿Las entradas están realmente incluidas?',
        a: 'El precio de la excursión incluye las entradas a las atracciones indicadas, los peajes y el aparcamiento. Las comidas, las compras opcionales y los gastos personales corren por su cuenta.',
      },
      {
        q: '¿Cuánto se camina en el Fuerte de Galle?',
        a: 'El fuerte es en su mayoría llano y empedrado, con paseos opcionales por las murallas de 30 a 60 minutos. Se recomienda calzado cómodo y protección solar; para personas mayores podemos reducir el recorrido a pie.',
      },
      {
        q: '¿Cómo reservo directamente esta excursión privada a Galle?',
        a: 'Envíenos sus fechas de viaje, el tamaño del grupo y la categoría de hotel que prefiere a través del formulario de reserva, WhatsApp o email. Nuestro equipo local responde con un precio claro y un plan a medida. Usted reserva directamente con nosotros, sin intermediarios.',
      },
],
    days: [
      {
        title: 'Itinerario de la excursión a Galle',
        activities: [
          {
            type: 'Tour guiado',
            title: 'Centro de conservación de tortugas marinas',
            description:
              'Visite un centro de conservación de tortugas marinas y conozca los esfuerzos de conservación mientras observa distintas especies de tortugas.',
          },
          {
            type: 'Tour guiado',
            title: 'Fuerte Holandés de Galle',
            description:
              'Explore el sitio Patrimonio de la Humanidad del Fuerte Holandés de Galle, rico en historia colonial y con vistas espectaculares al océano.',
          },
          {
            type: 'Actividad',
            title: 'Paseo en barco por el río Bentota',
            description:
              'Disfrute de un relajante paseo en barco por el río Bentota, rodeado de manglares y fauna salvaje.',
          },
          {
            type: 'Tour guiado',
            title: 'Memorial del Tsunami',
            description:
              'Visite el Memorial del Tsunami y conozca el tsunami de 2004 y su impacto en Sri Lanka.',
          },
          {
            type: 'Tour guiado',
            title: 'Mina de piedra lunar',
            description:
              'Descubra cómo se extraen y procesan las famosas piedras lunares de Sri Lanka.',
          },
        ],
      },
    ],
  },

  pl: {
 title: 'Prywatna jednodniowa wycieczka do Galle na Sri Lance',
 description:
 'Zafunduj sobie całodniową wycieczkę z przewodnikiem do Galle, pełną nadmorskich atrakcji, zabytków kultury i niezapomnianych wrażeń.',
 duration: '1 dzień',
 persons: 'Od 1 do 20 podróżnych',
 tourType: 'Wycieczka jednodniowa',
 overview:
 'Ta całodniowa wycieczka z przewodnikiem do Galle to idealne połączenie natury, historii i kultury. Odwiedzisz słynne wylęgarnie żółwi morskich, zwiedzisz historyczny Holenderski Fort w Galle, odbędziesz relaksujący rejs łodzią po rzece Bentota oraz poznasz historię Sri Lanki w Pomniku Tsunami i kopalni kamieni księżycowych. Idealna dla par, rodzin i małych grup szukających komfortowego i wartościowego dnia.',
 includes: [
 'Wszystkie bilety wstępu do atrakcji',
 'Opłaty autostradowe i parkingowe',
 'Profesjonalny kierowca mówiący po angielsku',
 'Klimatyzowany prywatny pojazd',
 ],
 excludes: ['Jedzenie i napoje', 'Bilety wstępu i opłaty za atrakcje'],
 seoIntro:
 'Jednodniowa wycieczka do Galle łączy mury fortu wpisanego na listę UNESCO, namorzynowe lasy nad rzeką i ochronę morskich żółwi w jednym relaksującym, prywatnym wypadzie z Colombo lub z południowego wybrzeża. Zaczynamy w wylęgarni żółwi morskich, aby zobaczyć prace na rzecz ich ochrony, następnie przechadzamy się brukowanymi uliczkami i walami Holenderskiego Fortu w Galle z widokiem na Ocean Indyjski, po czym płyniemy łodzią przez namorzyny rzeki Bentota. Sundown Tours obejmuje również Pomnik Tsunami w Peraliya, będący poruszającym świadectwem lokalnej historii, oraz wizytę w kopalni kamieni księżycowych, gdzie szlifuje się i poleruje słynne, niebiesko połyskujące klejnoty Sri Lanki. Nasz anglojęzyczny kierowca zajmuje się opłatami autostradowymi i parkingiem, prowadząc klimatyzowany prywatny pojazd, a bilety wstępu do wymienionych atrakcji są już wliczone w cenę. Przerwy na lunch są elastyczne, w kawiarniach na terenie fortu lub restauracjach z owocami morza. Idealna opcja dla pasażerów wycieczkowców, gości hoteli plażowych i rodzin, które chcą poznać kulturę i naturę bez noclegu poza wybrzeżem.',
 highlights: [
 'Wizyta w wylęgarni żółwi morskich z omówieniem działań ochronnych',
 'Wpisane na listę UNESCO wały, latarnia morska i kolonialne uliczki Holenderskiego Fortu w Galle',
 'Malowniczy rejs łodzią po rzece Bentota wśród namorzynów i wysp cynamonowych',
 'Pomnik Tsunami w Peraliya oraz prezentacja w kopalni kamieni księżycowych',
 'Prywatny klimatyzowany transport z wliczonymi opłatami autostradowymi i biletami wstępu',
 ],
 whoIsFor:
 'Idealna dla par, rodzin i pasażerów statków wycieczkowych zatrzymujących się w Colombo, Bentota lub Mirissie, którzy chcą spędzić dzień na wybrzeżu z przewodnikiem bez wielodniowej podróży samochodem.',
 bestTimeNote:
 'Dostępna przez cały rok; od listopada do kwietnia morze jest spokojniejsze podczas rejsu łodzią. Poranne zwiedzanie fortu pozwala uniknąć południowego upału na wałach.',
 faq: [
 {
 q: 'Czy odbierają Państwo gości z hoteli w Colombo na wycieczkę do Galle?',
 a: 'Tak, odbieramy Państwa z hoteli w Colombo, Negombo, Bentota, Mirissie oraz w okolicy Galle. Godzina wyjazdu zależy od odległości; z Colombo warto wyruszyć wcześnie, aby mieć więcej czasu na fort i rzekę.',
 },
 {
 q: 'Czy bilety wstępu są naprawdę wliczone w cenę?',
 a: 'Cena wycieczki obejmuje bilety wstępu do wymienionych atrakcji, opłaty autostradowe i parking. Posiłki, opcjonalne zakupy i wydatki osobiste pokrywają Państwo samodzielnie.',
 },
 {
 q: 'Jak dużo trzeba chodzić w Forcie Galle?',
 a: 'Fort jest w większości płaski i wybrukowany, z opcjonalnymi spacerami po wałach na 30 do 60 minut. Zalecamy wygodne buty i ochronę przed słońcem; dla seniorów możemy skrócić trasę pieszą.',
 },
      {
        q: 'Jak zarezerwować bezpośrednio prywatną wycieczkę jednodniową do Galle?',
        a: 'Prosimy przesłać daty podróży, liczbę osób i preferowaną kategorię hotelu przez formularz rezerwacji, WhatsApp lub mailem. Nasz lokalny zespół odpowie jasną ceną i planem na miarę. Rezerwują Państwo bezpośrednio u nas, bez pośredników.',
      },
],
 days: [
 {
 title: 'Plan wycieczki do Galle',
 activities: [
 {
 type: 'Wycieczka z przewodnikiem',
 title: 'Wylęgarnia żółwi morskich',
 description:
 'Odwiedź wylęgarnie żółwi morskich i poznaj działania na rzecz ich ochrony, obserwując różne gatunki żółwi.',
 },
 {
 type: 'Wycieczka z przewodnikiem',
 title: 'Holenderski Fort w Galle',
 description:
 'Zwiedź obiekt UNESCO: Holenderski Fort w Galle, bogaty w historię kolonialną i z zapierającymi dech widokami na ocean.',
 },
 {
 type: 'Aktywność',
 title: 'Rejs łodzią po rzece Bentota',
 description:
 'Zrelaksuj się podczas rejsu łodzią po rzece Bentota, otoczonej lasami namorzynowymi i dziką przyrodą.',
 },
 {
 type: 'Wycieczka z przewodnikiem',
 title: 'Pomnik Tsunami',
 description:
 'Odwiedź Pomnik Tsunami i poznaj historię tsunami z 2004 roku oraz jego wpływ na Sri Lankę.',
 },
 {
 type: 'Wycieczka z przewodnikiem',
 title: 'Kopalnia kamieni księżycowych',
 description:
 'Zobacz, jak wydobywa się i przetwarza słynne lankijskie kamienie księżycowe.',
 },
 ],
 },
 ],
 },

  ru: {
    title: 'Частный однодневный тур в Галле на Шри Ланке',
    description:
      'Насладитесь однодневным туром с гидом в Галле с живописными прибрежными достопримечательностями, культурными памятниками и незабываемыми впечатлениями.',
    duration: '1 день',
    persons: 'От 1 до 20 путешественников',
    tourType: 'Однодневный тур',
    overview:
      'Этот однодневный тур с гидом в Галле идеальное сочетание природы, истории и культуры. Вы посетите знаменитую станцию по спасению морских черепах, исследуете исторический Голландский форт Галле, насладитесь спокойной прогулкой на лодке по реке Бентота и узнаете об истории Шри Ланки у Мемориала цунами и в центре Шахта лунного камня. Идеально для пар, семей и небольших групп, которые ищут комфортный и познавательный день.',
    includes: [
      'Все входные билеты на достопримечательности',
      'Дорожные сборы и парковка',
      'Профессиональный англоговорящий водитель',
      'Частный автомобиль с кондиционером',
    ],
    excludes: ['Еда и напитки', 'Входные билеты и оплата активностей'],
    seoIntro:
      'Однодневный тур в Галле объединяет стены форта, включённого в список ЮНЕСКО, речные мангровые заросли и охрану морских черепах в одной спокойной частной поездке из Коломбо или с южного побережья. Начните со станции по спасению морских черепах, чтобы увидеть работу по их реабилитации, затем прогуляйтесь по мощёным улочкам и бастионам Голландского форта Галле с видом на Индийский океан, а после отправляйтесь на лодочную прогулку через мангровые заросли реки Бентота. Sundown Tours также включает Мемориал цунами в Пералии, трогательное напоминание о местной истории и посещение шахты лунного камня, где обрабатывают и полируют знаменитые голубоватые лунные камни Шри Ланки. Ваш англоговорящий водитель берёт на себя дорожные сборы и парковку на частном автомобиле с кондиционером, а входные билеты на указанные достопримечательности уже включены. Обеденные остановки гибкие в кафе форта или ресторанах морепродуктов. Идеально для пассажиров круизов, гостей пляжных отелей и семей, которые хотят познакомиться с культурой и природой без ночёвки вдали от побережья.',
    highlights: [
      'Посещение станции по спасению морских черепах с рассказом об охране видов',
      'Бастионы, маяк и колониальные улочки Голландского форта Галле, объекта ЮНЕСКО',
      'Живописная лодочная прогулка по реке Бентота среди мангровых зарослей и коричных островов',
      'Мемориал цунами в Пералии и демонстрация обработки лунного камня на шахте',
      'Частный транспорт с кондиционером, включающий дорожные сборы и входные билеты',
    ],
    whoIsFor:
      'Идеально для пар, семей и пассажиров круизов, проживающих в Коломбо, Бентота или Мирисса, которые хотят провести день у побережья с гидом без многодневных переездов.',
    bestTimeNote:
      'Доступен круглый год; с ноября по апрель море спокойнее для лодочной прогулки. Утренняя прогулка по форту помогает избежать полуденной жары на бастионах.',
    faq: [
      {
        q: 'Можно ли забрать нас из отелей Коломбо для тура в Галле?',
        a: 'Да, мы забираем гостей из Коломбо, Негомбо, Бентота, Мирисса и отелей в районе Галле. Время выезда зависит от расстояния; из Коломбо рекомендуется ранний старт, чтобы было больше времени на форт и реку.',
      },
      {
        q: 'Действительно ли входные билеты включены в стоимость?',
        a: 'Стоимость тура включает входные билеты на указанные достопримечательности, дорожные сборы и парковку. Питание, дополнительный шопинг и личные расходы вы оплачиваете самостоятельно.',
      },
      {
        q: 'Много ли нужно ходить пешком в форте Галле?',
        a: 'Форт в основном плоский и вымощен камнем, с необязательными от 30 до 60 минутными прогулками по бастионам. Рекомендуем удобную обувь и защиту от солнца; для пожилых гостей маршрут можно сократить.',
      },
      {
        q: 'Как напрямую забронировать частный однодневный тур в Галле?',
        a: 'Отправьте даты поездки, число путешественников и желаемую категорию отелей через форму бронирования, WhatsApp или по электронной почте. Наша местная команда ответит с понятной ценой и маршрутом под вас. Вы бронируете напрямую у нас, без посредников.',
      },
],
    days: [
      {
        title: 'Маршрут тура в Галле',
        activities: [
          {
            type: 'Экскурсия с гидом',
            title: 'Станция по спасению морских черепах',
            description:
              'Посетите станцию по спасению морских черепах и узнайте о работе по их охране, наблюдая за разными видами черепах.',
          },
          {
            type: 'Экскурсия с гидом',
            title: 'Голландский форт Галле',
            description:
              'Исследуйте объект Всемирного наследия ЮНЕСКО Голландский форт Галле, богатый колониальной историей и потрясающими видами на океан.',
          },
          {
            type: 'Активность',
            title: 'Прогулка на лодке по реке Бентота',
            description:
              'Насладитесь спокойной прогулкой на лодке по реке Бентота среди мангровых зарослей и дикой природы.',
          },
          {
            type: 'Экскурсия с гидом',
            title: 'Мемориал цунами',
            description:
              'Посетите Мемориал цунами и узнайте о цунами 2004 года и его последствиях для Шри Ланки.',
          },
          {
            type: 'Экскурсия с гидом',
            title: 'Шахта лунного камня',
            description:
              'Узнайте, как добывают и обрабатывают знаменитые ланкийские лунные камни.',
          },
        ],
      },
    ],
  },
  nl: {
    title: 'Privédagtocht naar Galle in Sri Lanka',
    description:
      'Geniet van een begeleide dagtocht naar Galle, met schilderachtige bezienswaardigheden aan de kust, culturele hoogtepunten en onvergetelijke ervaringen.',
    duration: '1 dag',
    persons: '1 tot 20 reizigers',
    tourType: 'Dagtocht',
    overview:
      'Deze begeleide dagtocht naar Galle biedt de perfecte mix van natuur, geschiedenis en cultuur. U bezoekt de bekende kwekerij voor zeeschildpadden, verkent het historische fort van Galle, geniet van een ontspannen boottocht op de Bentotarivier en leert meer over de geschiedenis van Sri Lanka bij het Tsunamimonument en de maansteenmijn. De tocht is ideaal voor stellen, gezinnen en kleine groepen die een comfortabele en verrijkende daguitstap zoeken.',
    includes: [
      'Alle entreegelden voor de bezienswaardigheden',
      'Snelwegtickets en parkeerkosten',
      'Professionele Engelssprekende chauffeur',
      'Privévoertuig met airconditioning',
    ],
    excludes: ['Eten en drinken', 'Entreegelden en kosten voor activiteiten'],
    seoIntro:
      'Een dagtocht naar Galle brengt UNESCO vestingmuren, mangroven langs de rivier en de bescherming van zeeschildpadden samen in één ontspannen uitstap met privévoertuig vanuit Colombo of de zuidkust. U begint bij een kwekerij voor zeeschildpadden om het herstelwerk te zien, wandelt door de geplaveide straatjes en de wallen van het fort van Galle met uitzicht op de Indische Oceaan, en vaart daarna met een boot door de mangroven van de Bentotarivier. Sundown Tours bezoekt ook het Tsunamimonument van Peraliya, voor een indringend beeld van de lokale geschiedenis, en een maansteengroeve waar de beroemde edelstenen van Sri Lanka met hun blauwe glans worden geslepen en gepolijst. Uw Engelssprekende chauffeur regelt de snelwegkosten en het parkeren in een privévoertuig met airconditioning. De entreegelden van de genoemde bezienswaardigheden zijn inbegrepen. Lunchpauzes plant u flexibel in bij cafés in het fort of bij visrestaurants. De dag past bij passagiers van een cruiseschip, gasten van een strandhotel en gezinnen die cultuur en natuur willen beleven, zonder een overnachting buiten de kust.',
    highlights: [
      'Bezoek aan een kwekerij voor zeeschildpadden, met uitleg over bescherming',
      'het fort van Galle op de werelderfgoedlijst van UNESCO, met vestingwallen, vuurtoren en koloniale straten',
      'Schilderachtige boottocht op de Bentotarivier door mangroven en kaneeleilanden',
      'Tsunamimonument van Peraliya en een demonstratie in een maansteengroeve',
      'Privévoertuig met airconditioning, inclusief snelwegkosten en entreegelden',
    ],
    whoIsFor:
      'Ideaal voor stellen, gezinnen en passagiers van een cruiseschip die in Colombo, Bentota of Mirissa verblijven en een begeleide dag met kust en cultuur willen, zonder meerdaagse ritten.',
    bestTimeNote:
      'Het hele jaar mogelijk. Van november tot april is de zee rustiger voor de boottocht. Een vroege wandeling door het fort vermijdt de middaghitte op de vestingwallen.',
    faq: [
      {
        q: 'Kunt u gasten ophalen bij hotels in Colombo voor de dagtocht naar Galle?',
        a: 'Ja. Wij halen u op in Colombo, Negombo, Bentota, Mirissa en bij hotels in de regio Galle. Het vertrektijdstip hangt af van de afstand. Vanuit Colombo is een vroege start verstandig, zodat u zo veel mogelijk tijd in het fort en op de rivier hebt.',
      },
      {
        q: 'Zijn de entreegelden echt inbegrepen?',
        a: 'De prijs dekt de genoemde entreegelden, de snelwegtickets en de parkeerkosten. Maaltijden, optionele aankopen en persoonlijke uitgaven regelt u zelf.',
      },
      {
        q: 'Hoeveel loopt u in het Galle Fort?',
        a: 'Het fort is grotendeels vlak, met kasseien, en biedt optionele wandelingen van 30 tot 60 minuten over de vestingwallen. Comfortabele schoenen en bescherming tegen de zon raden wij aan. Voor oudere reizigers kunnen wij de loopafstand inkorten.',
      },
      {
        q: 'Hoe boek ik deze privédagtocht naar Galle rechtstreeks?',
        a: 'Stuur uw reisdata, groepsgrootte en gewenste hotelcategorie via het boekingsformulier, WhatsApp of per mail. Ons lokale team antwoordt met een duidelijke prijs en een plan op maat. U boekt rechtstreeks bij ons, zonder tussenpersonen.',
      },
],
    days: [
      {
        title: 'Route van de dagtocht naar Galle',
        activities: [
          {
            type: 'Rondleiding',
            title: 'Kwekerij voor zeeschildpadden',
            description:
              'Bezoek een kwekerij voor zeeschildpadden en leer meer over beschermingsprojecten, terwijl u verschillende soorten schildpadden bekijkt.',
          },
          {
            type: 'Rondleiding',
            title: 'Fort van Galle',
            description:
              'Verken het fort van Galle op de werelderfgoedlijst van UNESCO, rijk aan koloniale geschiedenis, met een adembenemend uitzicht op zee.',
          },
          {
            type: 'Activiteit',
            title: 'Boottocht op de Bentotarivier',
            description:
              'Geniet van een ontspannen boottocht op de Bentotarivier, omringd door mangroven en dieren.',
          },
          {
            type: 'Rondleiding',
            title: 'Tsunamimonument van Peraliya',
            description:
              'Bezoek het Tsunamimonument en leer meer over de tsunami van 2004 en de gevolgen voor Sri Lanka.',
          },
          {
            type: 'Rondleiding',
            title: 'Maansteenmijn',
            description:
              'Ontdek hoe de beroemde maanstenen van Sri Lanka worden gewonnen en bewerkt.',
          },
        ],
      },
    ],
  },

  ja: {
    title: 'スリランカ、ゴールの日帰り貸切ツアー',
    description: '海岸の景色、文化的な名所、思い出に残る体験を巡る、ゴールへの1日ガイド付きツアーです。',
    duration: '日帰り',
    persons: '最大20名',
    tourType: '日帰りツアー',
    overview:
      '自然、歴史、文化をバランスよく組み合わせた、ゴールへの1日ガイド付きツアーです。\n\n有名なウミガメの孵化場を訪ね、歴史あるゴールのオランダ要塞を探検し、ベントタ川でゆったりしたボートクルーズを楽しみ、津波記念碑とムーンストーンの採掘センターで、スリランカの歴史を学びます。\n\nカップル、ご家族、少人数のグループで、快適で充実した日帰りツアーを求める方に最適です。',
    includes: [
      'すべての見どころの入場料',
      '高速道路料金と駐車料金',
      '英語を話すプロのドライバー',
      'エアコン付きの専用車',
    ],
    excludes: ['お食事と飲み物', '入場料とアクティビティ料金'],
    seoIntro:
      'ゴールの日帰りツアーは、ユネスコ世界遺産の要塞の城壁、川のマングローブ、海岸の保護活動を、コロンボまたは南海岸からのゆったりした貸切の1日に詰め込みます。ウミガメの孵化場で回復の活動を見て、インド洋を望む、ゴールのオランダ要塞の石畳の小道と城壁を散策し、ベントタ川のマングローブをボートで進みます。Sundown Toursは、地元の歴史を学ぶペラリヤの津波記念碑と、スリランカの有名な青い輝きの宝石がカットされ磨かれる、ムーンストーンの採掘場の訪問も含みます。英語を話すドライバーが、エアコン付きの専用車で、高速道路料金と駐車を担当し、記載の見どころの入場料も含まれます。昼食は、要塞のカフェやシーフードレストランなど、自由に選べます。クルーズ船の乗客、ビーチのホテルの宿泊客、海岸から離れて泊まらずに、文化と自然を楽しみたいご家族に最適です。',
    highlights: [
      'ウミガメの孵化場の見学と、保護活動の説明',
      'ユネスコ世界遺産のゴールのオランダ要塞の城壁、灯台、植民地時代の街並み',
      'マングローブとシナモンの島々を巡る、ベントタ川の景色のよいボートクルーズ',
      'ペラリヤの津波記念碑と、ムーンストーンの採掘の実演',
      '高速道路料金と見どころの入場料込みの、エアコン付き専用車',
    ],
    whoIsFor:
      'コロンボ、ベントタ、ミリッサに滞在していて、複数日の運転なしに、海岸の文化を1日のガイド付きで楽しみたい、カップル、ご家族、クルーズ船の訪問者に最適です。',
    bestTimeNote:
      '一年中可能で、11月から4月は、川のボートに向く穏やかな海です。午前中の要塞の散策なら、城壁の正午の暑さを避けられます。',
    faq: [
      {
        q: 'ゴールの日帰りツアーで、コロンボのホテルからお迎えできますか？',
        a: 'はい。コロンボ、ネゴンボ、ベントタ、ミリッサ、ゴール周辺のホテルでお迎えします。出発時間は距離によって変わり、コロンボからは、要塞と川の時間を最大限にするため、早めの出発になります。',
      },
      {
        q: '入場料は、本当に含まれていますか？',
        a: 'ツアー料金には、記載の見どころの入場料、高速道路料金、駐車料金が含まれます。食事、お土産、個人的な費用は、お客様のご負担です。',
      },
      {
        q: 'ゴール要塞では、どのくらい歩きますか？',
        a: '要塞は、ほとんどが平らな石畳で、30分から60分の城壁の散策はオプションです。歩きやすい靴と日よけをおすすめします。ご高齢の方には、歩く距離を短縮できます。',
      },
      {
        q: 'このゴールの日帰り貸切ツアーを、直接予約するにはどうすればよいですか？',
        a: '予約フォーム、WhatsApp、メールで、旅行日程、人数、ご希望のホテルのクラスをお送りください。現地チームが、明確な料金とオーダーメイドのプランをお返事します。仲介業者なしで、当社に直接ご予約いただけます。',
      },
    ],
    days: [
      {
        title: 'ゴール日帰りツアーの行程',
        activities: [
          {
            type: 'ガイド付きツアー',
            title: 'ゴール日帰りツアーの行程',
            description:
              'ウミガメの孵化場を訪ね、さまざまなウミガメを観察しながら、保護の取り組みを学びます。',
          },
          {
            type: 'ガイド付きツアー',
            title: 'ゴールのオランダ要塞',
            description:
              '植民地時代の歴史と、海の絶景がある、ユネスコ世界遺産のゴールのオランダ要塞を探検します。',
          },
          {
            type: 'アクティビティ',
            title: 'ベントタ川のボートクルーズ',
            description:
              'マングローブと野生動物に囲まれた、ベントタ川で、ゆったりしたボートクルーズを楽しみます。',
          },
          {
            type: 'ガイド付きツアー',
            title: '津波記念碑',
            description:
              '津波記念碑を訪ね、2004年の津波と、スリランカへの影響について学びます。',
          },
          {
            type: 'ガイド付きツアー',
            title: 'ムーンストーン採掘センター',
            description:
              'スリランカの有名なムーンストーンが、採掘され加工される様子を知ります。',
          },
        ],
      },
    ],
  },
  zh: {
    title: '斯里蘭卡加勒專屬一日遊',
    description: '享受整天的加勒導覽行程，有風景優美的海岸景點、文化地標與難忘的體驗。',
    duration: '1天',
    persons: '最多20位',
    tourType: '一日遊',
    overview:
      '這趟加勒全天導覽行程完美結合自然、歷史與文化。您將參觀著名的海龜孵化場、探索歷史悠久的加勒荷蘭古堡、享受輕鬆的本托塔河遊船，並在海嘯紀念館與月光石礦場中心認識斯里蘭卡的歷史。非常適合想要舒適又充實一日遊的情侶、家庭與小團體。',
    includes: ['所有景點門票', '高速公路通行費與停車費', '專業英語司機', '有空調的專屬車輛'],
    excludes: ['餐飲', '門票與活動費用'],
    seoIntro:
      '加勒一日遊把聯合國教科文組織世界遺產古堡城牆、河流紅樹林與海岸保育，濃縮在從可倫坡或南部海岸出發的一趟輕鬆專屬行程中。先到海龜孵化場了解復育工作，再漫步在加勒荷蘭古堡的鵝卵石巷弄與城牆上欣賞印度洋景色，接著搭船滑過本托塔河紅樹林。Sundown Tours還安排了佩拉利亞海嘯紀念館，讓您認識沉重的當地歷史，並參觀月光石礦場，看看斯里蘭卡著名的藍色光澤寶石如何切割與拋光。您的英語司機負責高速公路通行費與停車，乘坐有空調的專屬車輛，所列景點的門票已包含在內。午餐地點可彈性安排在古堡咖啡館或海鮮餐廳。非常適合郵輪旅客、海灘飯店住客，以及想體驗文化與自然、又不必在海岸以外過夜的家庭。',
    highlights: [
      '參觀海龜孵化場，並聽取保育簡介',
      '聯合國教科文組織世界遺產加勒荷蘭古堡城牆、燈塔與殖民街道',
      '搭乘本托塔河遊船，穿越紅樹林與肉桂島，欣賞沿途風光',
      '佩拉利亞海嘯紀念館與月光石礦場示範',
      '有空調的專屬交通，包含高速公路通行費與景點門票',
    ],
    whoIsFor: '最適合住在可倫坡、本托塔或米瑞莎的情侶、家庭與郵輪旅客，想要一整天的海岸文化導覽，又不必進行多日車程。',
    bestTimeNote: '全年皆可成行，11月至4月海面較平靜，適合搭乘河上遊船。早晨走古堡可以避開城牆上的正午炎熱。',
    faq: [
      {
        q: '加勒一日遊可以從可倫坡飯店接送嗎？',
        a: '可以，我們可以從可倫坡、尼甘布、本托塔、米瑞莎與加勒一帶的飯店接送。出發時間取決於距離，從可倫坡出發需要早起，才能充分利用古堡與河上的時間。',
      },
      {
        q: '門票真的包含在內嗎？',
        a: '行程價格包含所列景點的門票、高速公路費用與停車費。餐食、選擇性購物與個人花費由您自行負擔。',
      },
      {
        q: '加勒古堡需要走多少路？',
        a: '古堡大多是平坦的鵝卵石路，可選擇30至60分鐘的城牆步行。建議穿著舒適的鞋子並做好防曬，長輩同行時我們可以縮短步行距離。',
      },
      {
        q: '要如何直接預訂這個加勒專屬一日遊？',
        a: '請透過預訂表單、WhatsApp或電子郵件，告訴我們您的旅行日期、人數與偏好的飯店等級。我們的當地團隊會回覆明確的價格與量身規劃的行程，您直接向我們預訂，沒有中間商。',
      },
    ],
    days: [
      {
        title: '加勒一日遊行程',
        activities: [
          {
            type: '導覽行程',
            title: '加勒一日遊行程',
            description: '參觀海龜孵化場，了解保育工作，並觀察不同種類的海龜。',
          },
          {
            type: '導覽行程',
            title: '加勒荷蘭古堡',
            description: '探索聯合國教科文組織世界遺產加勒荷蘭古堡，這裡殖民歷史豐富，並有壯麗海景。',
          },
          {
            type: '活動',
            title: '本托塔河遊船',
            description: '搭乘輕鬆的遊船沿本托塔河而行，四周是紅樹林與野生動物。',
          },
          {
            type: '導覽行程',
            title: '海嘯紀念館',
            description: '參觀海嘯紀念館，認識2004年海嘯及其對斯里蘭卡的影響。',
          },
          {
            type: '導覽行程',
            title: '月光石礦場中心',
            description: '了解斯里蘭卡著名的月光石如何開採與加工。',
          },
        ],
      },
    ],
  },
};
