import type { TourContent } from './localize';

/**
 * Sigiriya one day tour (pageId: sigiriyaDay).
 * English is the full BaseTour; other locales overlay text by index.
 */
export const SIGIRIYA_DAY: TourContent = {
  en: {
    title: 'Private One Day Tour to Sigiriya, Sri Lanka',
    description:
      'Discover Sri Lanka’s cultural and natural heritage on a full day tour to Sigiriya, including temples, rock climbing, and wildlife.',
    duration: 'One Day',
    persons: '20 Persons',
    filecode: 'sigiriya-day-tour',
    overview: `
    This one day tour to Sigiriya offers a perfect blend of culture, adventure, and wildlife.
    Begin with a visit to the Golden Cave Temple in Dambulla, followed by climbing either
    Sigiriya Rock Fortress or Pidurangala Rock for breathtaking views.
    End the day with an exciting wild elephant safari, making this tour ideal for nature
    and history lovers.
      `,
    tourType: 'Day Tour',

    itinerary: [
      {
        day: 1,
        title: 'Sigiriya Day Tour Itinerary',
        activities: [
          {
            type: 'Guided tour',
            title: {
              title: 'Sigiriya Day Tour Itinerary',
              icon: 'fa-car',
              color: '#f39c12',
            },
            description:
              'Pickup from your hotel in a comfortable private air conditioned vehicle.',
            image: 'assets/img/onedayTour/Sigiriya/1.jpg',
          },
          {
            type: 'Guided tour',
            title: {
              title: 'Golden Cave Temple, Dambulla',
              icon: 'fa-gopuram',
              color: '#c0392b',
            },
            description:
              'Visit the UNESCO World Heritage Dambulla Cave Temple, famous for its ancient murals and Buddha statues.',
            image: 'assets/img/onedayTour/Sigiriya/6.jpg',
          },
          {
            type: 'Activity',
            title: {
              title: 'Temple of the Sacred Tooth Relic',
              icon: 'fa-gopuram',
              color: '#c0392b',
            },
            description:
              'Visit the most sacred Buddhist temple in Sri Lanka, located in the heart of Kandy.',
            image: 'assets/img/onedayTour/Sigiriya/7.jpg',
          },
          {
            type: 'Adventure',
            title: {
              title: 'Sigiriya or Pidurangala Rock Climbing',
              icon: 'fa-mountain',
              color: '#f39c12',
            },
            description:
              'Climb either the iconic Sigiriya Rock Fortress or Pidurangala Rock for stunning panoramic views.',
            image: 'assets/img/onedayTour/Sigiriya/8.jpg',
          },
          {
            type: 'Safari',
            title: {
              title: 'Wild Elephant Safari',
              icon: 'fa-paw',
              color: '#27ae60',
            },
            description:
              'Experience an exciting wild elephant safari in a national park (jeep and entrance tickets not included).',
            image: 'assets/img/onedayTour/Sigiriya/9.jpg',
          },
        ],
      },
    ],

    includes: [
      'All attraction entrance fees (excluding safari entrance and jeep)',
      'Highway tickets and parking fees',
      'English speaking professional driver',
      'Private air conditioned vehicle',
      'Lunch',
    ],
    excludes: ['Safari entrance tickets and jeep', 'Personal expenses'],
    seoIntro:
      'A Sigiriya day tour distils two thousand years of history and wild elephant country into a single unforgettable outing. Begin at the Dambulla Cave Temple\'s golden Buddha statues, continue with your choice of climbing Sigiriya Lion Rock or the sunset friendly Pidurangala viewpoint, and finish with an afternoon jeep safari where herds of elephants roam free. Sundown Tours handles early starts, ticket queues and the heat of the rock ascent so you travel in a private air conditioned vehicle with an English speaking driver guide. Lunch is included; safari jeep and park entrance fees are billed locally so you can opt in or out on the day. Perfect for culture lovers and wildlife photographers based in Colombo, Kandy or the Cultural Triangle.',
    highlights: [
      'UNESCO Dambulla Cave Temple with ancient murals and golden statues',
      'Sigiriya Lion Rock or Pidurangala Rock climb for fortress ruins and jungle views',
      'Afternoon wild elephant safari in Minneriya, Kaudulla or nearby park',
      'Private air conditioned transport with professional English speaking driver',
      'Included lunch at a local restaurant between cultural and safari stops',
    ],
    whoIsFor:
      'Ideal for culture lovers, photographers and families based in Colombo, Kandy or the Cultural Triangle who want Sigiriya and wildlife in one day. The Sigiriya climb is steep; Pidurangala is a lighter alternative on request.',
    bestTimeNote:
      'Year round. Mornings are cooler and quieter, and the dry months from May to September suit Sigiriya best. Elephant gatherings at Minneriya and Kaudulla are usually most impressive in the drier months; we choose the park to match your date.',
    faq: [
      {
        q: 'Should we climb Sigiriya Rock or Pidurangala on a one day tour?',
        a: 'Sigiriya offers the UNESCO fortress experience with frescoes and palace ruins but involves more steps and heat. Pidurangala is shorter, cheaper and famous for Lion Rock views, ideal if you prefer lighter climbing or travel with younger children.',
      },
      {
        q: 'Are safari jeep and national park fees included?',
        a: 'Your tour price covers the vehicle, driver, guide, temple entrances and lunch. Safari park tickets and jeep hire are paid locally (typically USD 30 to 50 per person) so you can skip the safari if you prefer more time at the rocks.',
      },
      {
        q: 'How early does the day start from Colombo or Kandy?',
        a: 'Plan a 5:00 to 6:00 am departure from Colombo or 7:00 to 8:00 am from Kandy to fit Dambulla, the rock climb and an afternoon safari before dusk. We confirm exact pickup when you book.',
      },
      {
        q: 'How do I book this private Sigiriya day tour directly?',
        a: 'Send your travel dates, group size and preferred hotel level through the booking form, WhatsApp or email. Our local team replies with a clear price and a tailor made plan, and you book directly with us, with no middlemen.',
      },
],
  },

  de: {
    title: 'Private Tagestour nach Sigiriya in Sri Lanka',
    description:
      'Entdecken Sie Sri Lankas kulturelles und natürliches Erbe auf einer Tagestour nach Sigiriya, inklusive Tempel, Felsklettern und Tierwelt.',
    duration: '1 Tag',
    persons: '1 bis 20 Reisende',
    tourType: 'Tagestour',
    overview:
      'Diese Tagestour nach Sigiriya bietet die perfekte Mischung aus Kultur, Abenteuer und Tierwelt. Beginnen Sie mit einem Besuch des Goldenen Höhlentempels in Dambulla, gefolgt von der Besteigung der Felsenfestung Sigiriya oder des Pidurangala Felsens für atemberaubende Ausblicke. Beenden Sie den Tag mit einer spannenden Wildelefantensafari, ideal für Natur- und Geschichtsliebhaber.',
    includes: [
      'Alle Eintrittsgebühren für Attraktionen (ohne Safarieintritt und Jeep)',
      'Autobahngebühren und Parkgebühren',
      'Englischsprachiger professioneller Fahrer',
      'Klimatisiertes Privatfahrzeug',
      'Mittagessen',
    ],
    excludes: ['Safarieintrittstickets und Jeep', 'Persönliche Ausgaben'],
    seoIntro:
      'Eine Sigiriya Tagestour verdichtet zweitausend Jahre Geschichte und wilde Elefantengebiete in einen einzigen unvergesslichen Ausflug. Beginnen Sie bei den goldenen Buddhastatuen des Höhlentempels von Dambulla, entscheiden Sie sich anschließend für den Aufstieg auf den Löwenfelsen Sigiriya oder den sonnenuntergangsfreundlichen Aussichtspunkt Pidurangala, und schließen Sie den Tag mit einer nachmittäglichen Jeepsafari ab, bei der Elefantenherden frei umherziehen. Sundown Tours übernimmt frühe Startzeiten, Ticketwarteschlangen und die Hitze beim Felsaufstieg, während Sie in einem privaten klimatisierten Fahrzeug mit einem englischsprachigen Fahrerguide reisen. Mittagessen ist inklusive; Safarijeep und Parkeintrittsgebühren werden vor Ort abgerechnet, sodass Sie am Tag selbst entscheiden können. Perfekt für Kulturliebhaber und Tierfotografen mit Standort in Colombo, Kandy oder dem Kulturdreieck.',
    highlights: [
      'UNESCO Höhlentempel von Dambulla mit antiken Wandmalereien und goldenen Statuen',
      'Aufstieg auf den Löwenfelsen Sigiriya oder den Pidurangala Felsen für Festungsruinen und Dschungelblicke',
      'Nachmittägliche Wildelefantensafari in Minneriya, Kaudulla oder einem nahegelegenen Park',
      'Privater klimatisierter Transport mit professionellem englischsprachigem Fahrer',
      'Inklusive Mittagessen in einem lokalen Restaurant zwischen Kultur- und Safaristopps',
    ],
    whoIsFor:
      'Ideal für Kulturinteressierte, Fotografen und Familien mit Standort in Colombo, Kandy oder im Kulturdreieck, die Sigiriya und Tierwelt an einem Tag verbinden möchten. Der Aufstieg zum Sigiriya ist steil; auf Wunsch ist Pidurangala eine leichtere Alternative.',
    bestTimeNote:
      'Ganzjährig möglich. Die Vormittage sind kühler und ruhiger, und die trockenen Monate von Mai bis September eignen sich besonders für Sigiriya. Die Elefantenansammlungen in Minneriya und Kaudulla sind meist in den trockeneren Monaten am eindrucksvollsten; den Park wählen wir passend zu Ihrem Datum.',
    faq: [
      {
        q: 'Sollten wir bei einer Tagestour den Sigiriya Felsen oder Pidurangala besteigen?',
        a: 'Sigiriya bietet das UNESCO Festungserlebnis mit Fresken und Palastruinen, erfordert aber mehr Stufen und Hitze. Pidurangala ist kürzer, günstiger und berühmt für die Aussicht auf den Löwenfelsen, ideal, wenn Sie einen leichteren Aufstieg bevorzugen oder mit jüngeren Kindern reisen.',
      },
      {
        q: 'Sind Safarijeep und Nationalparkgebühren enthalten?',
        a: 'Ihr Tourpreis umfasst Fahrzeug, Fahrer, Guide, Tempeleintritte und Mittagessen. Safariparktickets und Jeepmiete werden vor Ort bezahlt (in der Regel 30 bis 50 USD pro Person), sodass Sie die Safari auch auslassen können, um mehr Zeit an den Felsen zu haben.',
      },
      {
        q: 'Wie früh beginnt der Tag von Colombo oder Kandy aus?',
        a: 'Planen Sie eine Abfahrt um 5:00 bis 6:00 Uhr von Colombo oder 7:00 bis 8:00 Uhr von Kandy, um Dambulla, den Felsaufstieg und eine Nachmittagssafari vor Einbruch der Dunkelheit unterzubringen. Wir bestätigen die genaue Abholzeit bei der Buchung.',
      },
      {
        q: 'Wie buche ich diese private Tagestour nach Sigiriya direkt?',
        a: 'Senden Sie uns Reisedaten, Gruppengröße und gewünschte Hotelkategorie über das Buchungsformular, WhatsApp oder per Mail. Unser lokales Team antwortet mit einem klaren Preis und einem individuellen Plan. Sie buchen direkt bei uns, ohne Zwischenhändler.',
      },
],
    days: [
      {
        title: 'Sigiriya Tagestour Reiseroute',
        activities: [
          {
            type: 'Geführte Tour',
            title: 'Sigiriya Tagestour Reiseroute',
            description:
              'Abholung von Ihrem Hotel in einem komfortablen, klimatisierten Privatfahrzeug.',
          },
          {
            type: 'Geführte Tour',
            title: 'Goldener Höhlentempel, Dambulla',
            description:
              'Besuchen Sie den Höhlentempel von Dambulla, ein UNESCO Welterbe,, berühmt für seine antiken Wandmalereien und Buddhastatuen.',
          },
          {
            type: 'Aktivität',
            title: 'Zahntempel (Sri Dalada Maligawa)',
            description:
              'Besuchen Sie den heiligsten buddhistischen Tempel Sri Lankas im Herzen von Kandy.',
          },
          {
            type: 'Abenteuer',
            title: 'Besteigung von Sigiriya oder Pidurangala',
            description:
              'Besteigen Sie entweder die ikonische Felsenfestung Sigiriya oder den Pidurangala Felsen für atemberaubende Panoramablicke.',
          },
          {
            type: 'Safari',
            title: 'Wildelefantensafari',
            description:
              'Erleben Sie eine spannende Wildelefantensafari in einem Nationalpark (Jeep und Eintrittsgebühren nicht inklusive).',
          },
        ],
      },
    ],
  },

  fr: {
 title: 'Excursion privée d’une journée à Sigiriya au Sri Lanka',
 description:
 'Découvrez le patrimoine culturel et naturel du Sri Lanka lors d’une excursion d’une journée à Sigiriya, avec temples, ascension de rocher et faune sauvage.',
 duration: '1 jour',
 persons: '1 à 20 voyageurs',
 tourType: 'Excursion d’une journée',
 overview:
 'Cette excursion d’une journée à Sigiriya offre un mélange parfait de culture, d’aventure et de faune sauvage. Commencez par la visite du Temple d’or des grottes de Dambulla, puis grimpez soit à la forteresse rocheuse de Sigiriya, soit au rocher de Pidurangala pour des vues à couper le souffle. Terminez la journée par un safari passionnant à la recherche d’éléphants sauvages, un programme idéal pour les amoureux de nature et d’histoire.',
 includes: [
 'Tous les frais d’entrée aux sites (hors entrée safari et jeep)',
 'Péages d’autoroute et frais de parking',
 'Chauffeur professionnel anglophone',
 'Véhicule privé climatisé',
 'Déjeuner',
 ],
 excludes: ['Billets d’entrée safari et jeep', 'Dépenses personnelles'],
 seoIntro:
 'Une excursion d’une journée à Sigiriya condense deux mille ans d’histoire et un territoire d’éléphants sauvages en une seule sortie inoubliable. Commencez par les statues de Bouddha dorées du temple grotte de Dambulla, poursuivez au choix par l’ascension du Rocher du Lion de Sigiriya ou le point de vue de Pidurangala, idéal au coucher du soleil, et terminez par un safari en jeep l’après midi, où des troupeaux d’éléphants évoluent en liberté. Sundown Tours gère les départs matinaux, les files d’attente aux billets et la chaleur de l’ascension du rocher, tandis que vous voyagez dans un véhicule privé climatisé avec un chauffeur guide anglophone. Le déjeuner est inclus ; la jeep de safari et les frais d’entrée au parc sont facturés sur place, vous laissant le choix d’y participer ou non le jour même. Parfait pour les amateurs de culture et les photographes de faune basés à Colombo, Kandy ou dans le Triangle culturel.',
 highlights: [
 'Temple grotte de Dambulla classé UNESCO avec fresques anciennes et statues dorées',
 'Ascension du Rocher du Lion de Sigiriya ou du rocher de Pidurangala pour les ruines de la forteresse et les vues sur la jungle',
 'Safari aux éléphants sauvages l’après midi à Minneriya, Kaudulla ou dans un parc voisin',
 'Transport privé climatisé avec chauffeur professionnel anglophone',
 'Déjeuner inclus dans un restaurant local entre les arrêts culturels et le safari',
 ],
 whoIsFor:
 'Idéal pour les amateurs de culture, les photographes et les familles basés à Colombo, Kandy ou dans le Triangle culturel qui veulent voir Sigiriya et la faune en une journée. L’ascension de Sigiriya est raide ; Pidurangala est une alternative plus légère sur demande.',
 bestTimeNote:
 'Toute l’année. Les matinées sont plus fraîches et plus calmes, et les mois secs de mai à septembre conviennent le mieux à Sigiriya. Les rassemblements d’éléphants à Minneriya et Kaudulla sont généralement plus spectaculaires pendant les mois plus secs ; nous choisissons le parc selon votre date.',
 faq: [
 {
 q: 'Nous devons gravir le rocher de Sigiriya ou celui de Pidurangala lors d’un circuit d’une journée ?',
 a: 'Sigiriya offre l’expérience de la forteresse classée UNESCO avec fresques et ruines du palais, mais implique plus de marches et de chaleur. Pidurangala est plus court, moins cher et réputé pour ses vues sur le Rocher du Lion, idéal si vous préférez une ascension plus légère ou voyagez avec de jeunes enfants.',
 },
 {
 q: 'La jeep de safari et les frais du parc national sont inclus ?',
 a: 'Le prix de votre circuit couvre le véhicule, le chauffeur, le guide, les entrées des temples et le déjeuner. Les billets du parc safari et la location de la jeep sont payés sur place (généralement 30 à 50 USD par personne), ce qui vous permet de sauter le safari si vous préférez plus de temps aux rochers.',
 },
 {
 q: 'À quelle heure la journée commence depuis Colombo ou Kandy ?',
 a: 'Prévoyez un départ entre 5h00 et 6h00 depuis Colombo ou entre 7h00 et 8h00 depuis Kandy pour intégrer Dambulla, l’ascension du rocher et un safari l’après midi avant la tombée de la nuit. Nous confirmons l’heure exacte de prise en charge lors de la réservation.',
 },
      {
        q: 'Comment réserver directement cette excursion privée à Sigiriya ?',
        a: 'Envoyez vos dates, la taille du groupe et la catégorie d’hôtel souhaitée via le formulaire de réservation, WhatsApp ou par email. Notre équipe locale répond avec un prix clair et un programme sur mesure. Vous réservez directement chez nous, sans intermédiaire.',
      },
],
 days: [
 {
 title: 'Itinéraire de l’excursion à Sigiriya',
 activities: [
 {
 type: 'Visite guidée',
 title: 'Itinéraire de l’excursion à Sigiriya',
 description:
 'Prise en charge à votre hôtel dans un confortable véhicule privé climatisé.',
 },
 {
 type: 'Visite guidée',
 title: 'Temple d’or des grottes, Dambulla',
 description:
 'Visitez le temple des grottes de Dambulla, classé au patrimoine mondial de l’UNESCO, célèbre pour ses fresques anciennes et ses statues de Bouddha.',
 },
 {
 type: 'Activité',
 title: 'Temple de la Dent sacrée',
 description:
 'Visitez le temple bouddhiste le plus sacré du Sri Lanka, situé au cœur de Kandy.',
 },
 {
 type: 'Aventure',
 title: 'Ascension de Sigiriya ou du rocher de Pidurangala',
 description:
 'Grimpez à l’emblématique forteresse rocheuse de Sigiriya ou au rocher de Pidurangala pour des vues panoramiques à couper le souffle.',
 },
 {
 type: 'Safari',
 title: 'Safari aux éléphants sauvages',
 description:
 'Vivez un safari passionnant à la recherche d’éléphants sauvages dans un parc national (jeep et billets d’entrée non inclus).',
 },
 ],
 },
 ],
 },

  it: {
    title: 'Escursione privata di un giorno a Sigiriya in Sri Lanka',
    description:
      'Scoprite il patrimonio culturale e naturale dello Sri Lanka in un tour di un giorno a Sigiriya, tra templi, arrampicate sulla roccia e fauna selvatica.',
    duration: '1 giorno',
    persons: '1 a 20 viaggiatori',
    tourType: 'Tour di un giorno',
    overview:
      'Questo tour di un giorno a Sigiriya offre il perfetto mix di cultura, avventura e fauna selvatica. Iniziate con la visita al Tempio d’Oro delle grotte di Dambulla, poi salite alla fortezza rocciosa di Sigiriya oppure alla roccia di Pidurangala per vedute spettacolari. Concludete la giornata con un emozionante safari alla ricerca di elefanti selvatici, ideale per gli amanti della natura e della storia.',
    includes: [
      'Tutti gli ingressi alle attrazioni (esclusi ingresso al safari e jeep)',
      'Pedaggi autostradali e parcheggi',
      'Autista professionista di lingua inglese',
      'Veicolo privato climatizzato',
      'Pranzo',
    ],
    excludes: ['Biglietti d’ingresso safari e jeep', 'Spese personali'],
    seoIntro:
      'Un’escursione di un giorno a Sigiriya condensa duemila anni di storia e un territorio di elefanti selvatici in una sola indimenticabile uscita. Iniziate con le statue dorate del Buddha nel tempio rupestre di Dambulla, continuate scegliendo tra la scalata al Lion Rock di Sigiriya o il punto panoramico di Pidurangala, ideale al tramonto, e concludete con un safari in jeep nel pomeriggio dove mandrie di elefanti vivono libere. Sundown Tours gestisce le partenze anticipate, le code ai biglietti e il caldo della scalata alla roccia, mentre voi viaggiate in un veicolo privato climatizzato con un autista di lingua inglese. Il pranzo è incluso; la jeep per il safari e i biglietti d’ingresso al parco vengono fatturati in loco, così potete decidere il giorno stesso se partecipare o no. Perfetto per gli amanti della cultura e i fotografi naturalisti con base a Colombo, Kandy o nel Triangolo Culturale.',
    highlights: [
      'Tempio rupestre UNESCO di Dambulla con antichi murales e statue dorate',
      'Scalata al Lion Rock di Sigiriya o alla Rocca di Pidurangala per le rovine della fortezza e le viste sulla giungla',
      'Safari agli elefanti selvatici nel pomeriggio a Minneriya, Kaudulla o in un parco vicino',
      'Trasporto privato climatizzato con autista professionista di lingua inglese',
      'Pranzo incluso in un ristorante locale tra le soste culturali e il safari',
    ],
    whoIsFor:
      'Ideale per gli amanti della cultura, i fotografi e le famiglie con base a Colombo, Kandy o nel Triangolo culturale che vogliono unire Sigiriya e la fauna selvatica in un solo giorno. La salita a Sigiriya è ripida; su richiesta Pidurangala è un’alternativa più leggera.',
    bestTimeNote:
      'Tutto l’anno. Le mattine sono più fresche e tranquille, e i mesi asciutti da maggio a settembre sono i migliori per Sigiriya. I raduni di elefanti a Minneriya e Kaudulla sono di solito più spettacolari nei mesi più asciutti; scegliamo il parco in base alla vostra data.',
    faq: [
      {
        q: 'Dobbiamo scalare la Roccia di Sigiriya o quella di Pidurangala in un tour di un giorno?',
        a: 'Sigiriya offre l’esperienza della fortezza UNESCO con affreschi e rovine del palazzo, ma comporta più gradini e più caldo. Pidurangala è più breve, più economica ed è famosa per le vedute sul Lion Rock: ideale se preferite una salita più leggera o viaggiate con bambini piccoli.',
      },
      {
        q: 'La jeep per il safari e i biglietti del parco nazionale sono inclusi?',
        a: 'Il prezzo del tour comprende veicolo, autista, guida, ingressi ai templi e pranzo. I biglietti del parco safari e il noleggio della jeep si pagano in loco (generalmente da 30 a 50 USD a persona), così potete saltare il safari se preferite più tempo alle rocce.',
      },
      {
        q: 'A che ora inizia la giornata da Colombo o Kandy?',
        a: 'Prevedete una partenza tra le 5:00 e le 6:00 da Colombo o tra le 7:00 e le 8:00 da Kandy per inserire Dambulla, la scalata alla roccia e un safari pomeridiano prima del tramonto. Confermiamo l’orario esatto di ritiro al momento della prenotazione.',
      },
      {
        q: 'Come prenoto direttamente questa escursione privata a Sigiriya?',
        a: 'Inviate date di viaggio, numero di persone e categoria di hotel desiderata tramite il modulo di prenotazione, WhatsApp o email. Il nostro team locale risponde con un prezzo chiaro e un programma su misura. Prenotate direttamente con noi, senza intermediari.',
      },
],
    days: [
      {
        title: 'Itinerario dell’escursione a Sigiriya',
        activities: [
          {
            type: 'Tour guidato',
            title: 'Itinerario dell’escursione a Sigiriya',
            description:
              'Prelievo dal tuo hotel con un comodo veicolo privato climatizzato.',
          },
          {
            type: 'Tour guidato',
            title: 'Tempio d’Oro delle Grotte, Dambulla',
            description:
              'Visitate il Tempio delle Grotte di Dambulla, Patrimonio dell’Umanità UNESCO, famoso per i suoi antichi murales e le statue del Buddha.',
          },
          {
            type: 'Attività',
            title: 'Tempio del Dente del Buddha',
            description:
              'Visitate il tempio buddista più sacro dello Sri Lanka, nel cuore di Kandy.',
          },
          {
            type: 'Avventura',
            title: 'Salita a Sigiriya o alla roccia di Pidurangala',
            description:
              'Salite sull’iconica fortezza rocciosa di Sigiriya oppure sulla roccia di Pidurangala per vedute panoramiche spettacolari.',
          },
          {
            type: 'Safari',
            title: 'Safari degli elefanti selvatici',
            description:
              'Vivete un emozionante safari alla ricerca di elefanti selvatici in un parco nazionale (jeep e biglietti d’ingresso non inclusi).',
          },
        ],
      },
    ],
  },

  es: {
    title: 'Excursión privada de un día a Sigiriya, en Sri Lanka',
    description:
      'Descubra el patrimonio cultural y natural de Sri Lanka en un tour de un día a Sigiriya, con templos, escalada en roca y fauna salvaje.',
    duration: '1 día',
    persons: '1 a 20 viajeros',
    tourType: 'Excursión de un día',
    overview:
      'Este tour de un día a Sigiriya ofrece la combinación perfecta de cultura, aventura y fauna salvaje. Comience con una visita al Templo Dorado de las cuevas de Dambulla, seguido de la subida a la Fortaleza Rocosa de Sigiriya o a la Roca de Pidurangala para disfrutar de vistas impresionantes. Termine el día con un emocionante safari en busca de elefantes salvajes, ideal para los amantes de la naturaleza y la historia.',
    includes: [
      'Todas las entradas a las atracciones (sin incluir entrada al safari ni jeep)',
      'Peajes de autopista y aparcamiento',
      'Chofer profesional de habla inglesa',
      'Vehículo privado con aire acondicionado',
      'Almuerzo',
    ],
    excludes: ['Entradas del safari y jeep', 'Gastos personales'],
    seoIntro:
      'Una excursión de un día a Sigiriya condensa dos mil años de historia y un territorio de elefantes salvajes en una sola salida inolvidable. Comience con las estatuas doradas de Buda del templo rupestre de Dambulla, continúe eligiendo entre la ascensión al Lion Rock de Sigiriya o el mirador de Pidurangala, ideal para el atardecer, y termine con un safari en jeep por la tarde donde manadas de elefantes se mueven en libertad. Sundown Tours se encarga de las salidas tempranas, las colas de entradas y el calor de la subida a la roca, mientras usted viaja en un vehículo privado con aire acondicionado y un chofer de habla inglesa. El almuerzo está incluido; el jeep de safari y las entradas al parque se facturan in situ, para que pueda decidir participar o no el mismo día. Perfecto para los amantes de la cultura y los fotógrafos de naturaleza con base en Colombo, Kandy o el Triángulo Cultural.',
    highlights: [
      'Templo rupestre de Dambulla, Patrimonio UNESCO, con antiguos murales y estatuas doradas',
      'Ascenso al Lion Rock de Sigiriya o a la roca de Pidurangala para ver las ruinas de la fortaleza y vistas de la jungla',
      'Safari de elefantes salvajes por la tarde en Minneriya, Kaudulla o un parque cercano',
      'Transporte privado con aire acondicionado y conductor profesional de habla inglesa',
      'Almuerzo incluido en un restaurante local entre las paradas culturales y el safari',
    ],
    whoIsFor:
      'Ideal para amantes de la cultura, fotógrafos y familias con base en Colombo, Kandy o el Triángulo Cultural que quieren combinar Sigiriya y la vida salvaje en un solo día. La subida a Sigiriya es empinada; si lo solicita, Pidurangala es una alternativa más suave.',
    bestTimeNote:
      'Todo el año. Las mañanas son más frescas y tranquilas, y los meses secos de mayo a septiembre son los mejores para Sigiriya. Las concentraciones de elefantes en Minneriya y Kaudulla suelen ser más espectaculares en los meses más secos; elegimos el parque según su fecha.',
    faq: [
      {
        q: '¿Deberíamos subir a la roca de Sigiriya o a Pidurangala en un circuito de un día?',
        a: 'Sigiriya ofrece la experiencia de la fortaleza UNESCO con frescos y ruinas del palacio, pero implica más escalones y calor. Pidurangala es más corta, más económica y famosa por sus vistas del Lion Rock, ideal si prefiere una subida más ligera o viaja con niños pequeños.',
      },
      {
        q: '¿Están incluidos el jeep de safari y las tarifas del parque nacional?',
        a: 'El precio de su circuito cubre el vehículo, el conductor, el guía, las entradas a los templos y el almuerzo. Las entradas al parque de safari y el alquiler del jeep se pagan in situ (normalmente entre 30 y 50 USD por persona), por lo que puede omitir el safari si prefiere pasar más tiempo en las rocas.',
      },
      {
        q: '¿A qué hora empieza el día desde Colombo o Kandy?',
        a: 'Planifique una salida entre las 5:00 y las 6:00 desde Colombo o entre las 7:00 y las 8:00 desde Kandy para incluir Dambulla, la subida a la roca y un safari por la tarde antes del atardecer. Confirmamos la hora exacta de recogida al reservar.',
      },
      {
        q: '¿Cómo reservo directamente esta excursión privada a Sigiriya?',
        a: 'Envíenos sus fechas de viaje, el tamaño del grupo y la categoría de hotel que prefiere a través del formulario de reserva, WhatsApp o email. Nuestro equipo local responde con un precio claro y un plan a medida. Usted reserva directamente con nosotros, sin intermediarios.',
      },
],
    days: [
      {
        title: 'Itinerario de la excursión a Sigiriya',
        activities: [
          {
            type: 'Tour guiado',
            title: 'Itinerario de la excursión a Sigiriya',
            description:
              'Recogida en su hotel en un cómodo vehículo privado con aire acondicionado.',
          },
          {
            type: 'Tour guiado',
            title: 'Templo Dorado de las Cuevas, Dambulla',
            description:
              'Visite el Templo de las Cuevas de Dambulla, Patrimonio de la Humanidad, famoso por sus murales antiguos y estatuas de Buda.',
          },
          {
            type: 'Actividad',
            title: 'Templo del Diente de Buda',
            description:
              'Visite el templo budista más sagrado de Sri Lanka, en el corazón de Kandy.',
          },
          {
            type: 'Aventura',
            title: 'Subida a Sigiriya o a la Roca de Pidurangala',
            description:
              'Suba a la icónica Fortaleza Rocosa de Sigiriya o a la Roca de Pidurangala para disfrutar de vistas panorámicas espectaculares.',
          },
          {
            type: 'Safari',
            title: 'Safari de elefantes salvajes',
            description:
              'Viva un emocionante safari en busca de elefantes salvajes en un parque nacional (jeep y entradas no incluidas).',
          },
        ],
      },
    ],
  },

  pl: {
 title: 'Prywatna jednodniowa wycieczka do Sigiriyi na Sri Lance',
 description:
 'Odkryj dziedzictwo kulturowe i naturalne Sri Lanki podczas jednodniowej wycieczki do Sigiriyi, ze świątyniami, wspinaczką na skałę i dziką przyrodą.',
 duration: '1 dzień',
 persons: 'Od 1 do 20 podróżnych',
 tourType: 'Wycieczka jednodniowa',
 overview:
 'Ta jednodniowa wycieczka do Sigiriyi to idealne połączenie kultury, przygody i dzikiej przyrody. Zacznij od wizyty w Złotej Świątyni Jaskiniowej w Dambulli, a następnie wejdź na Skalną Fortecę Sigiriya lub na skałę Pidurangala, by zobaczyć zapierające dech widoki. Zakończ dzień emocjonującym safari w poszukiwaniu dzikich słoni. To idealna propozycja dla miłośników natury i historii.',
 includes: [
 'Wszystkie bilety wstępu do atrakcji (bez wstępu na safari i jeepa)',
 'Opłaty autostradowe i parkingowe',
 'Profesjonalny kierowca mówiący po angielsku',
 'Klimatyzowany prywatny pojazd',
 'Obiad',
 ],
 excludes: ['Bilety wstępu na safari i jeep', 'Wydatki osobiste'],
 seoIntro:
 'Jednodniowa wycieczka do Sigiriyi łączy dwa tysiące lat historii i teren dzikich słoni w jedną niezapomnianą wyprawę. Zacznij od złotych posągów Buddy w jaskiniowej świątyni Dambulla, następnie wybierz wspinaczkę na Lion Rock w Sigiriya lub punkt widokowy Pidurangala, idealny na zachód słońca, a na koniec weź udział w popołudniowym safari jeepem, gdzie stada słoni żyją na wolności. Sundown Tours zajmuje się wczesnymi wyjazdami, kolejkami po bilety i upałem podczas wspinaczki na skałę, podczas gdy Państwo podróżują prywatnym klimatyzowanym pojazdem z anglojęzycznym kierowcą przewodnikiem. Lunch jest wliczony; jeep na safari i opłaty za wstęp do parku są rozliczane na miejscu, dzięki czemu można zdecydować tego samego dnia. Idealna dla miłośników kultury i fotografów przyrody mieszkających w Colombo, Kandy lub Trójkącie Kulturowym.',
 highlights: [
 'Jaskiniowa świątynia Dambulla wpisana na listę UNESCO z antycznymi malowidłami i złotymi posągami',
 'Wspinaczka na Lion Rock w Sigiriya lub skałę Pidurangala dla widoku na ruiny fortecy i dżunglę',
 'Popołudniowe safari z dzikimi słoniami w Minneriya, Kaudulla lub pobliskim parku',
 'Prywatny klimatyzowany transport z profesjonalnym anglojęzycznym kierowcą',
 'Wliczony lunch w lokalnej restauracji między przystankami kulturowymi i safari',
 ],
 whoIsFor:
 'Idealna dla miłośników kultury, fotografów i rodzin mieszkających w Colombo, Kandy lub w Trójkącie Kulturowym, którzy chcą połączyć Sigiriya i dziką przyrodę w jeden dzień. Wejście na Sigiriyę jest strome; na życzenie Pidurangala to lżejsza alternatywa.',
 bestTimeNote:
 'Przez cały rok. Poranki są chłodniejsze i spokojniejsze, a suche miesiące od maja do września są najlepsze dla Sigiriyi. Zgromadzenia słoni w Minneriya i Kaudulla bywają najbardziej imponujące w suchszych miesiącach; park wybieramy zależnie od Państwa terminu.',
 faq: [
 {
 q: 'Czy w ramach jednodniowej wycieczki powinniśmy wspinać się na skałę Sigiriya czy Pidurangala?',
 a: 'Sigiriya oferuje doświadczenie fortecy UNESCO z freskami i ruinami pałacu, ale wymaga więcej stopni i wytrzymania upału. Pidurangala jest krótsza, tańsza i znana z widoków na Lion Rock, idealna, jeśli preferują Państwo łatwiejszą wspinaczkę lub podróżują Państwo z małymi dziećmi.',
 },
 {
 q: 'Czy jeep na safari i opłaty za park narodowy są wliczone?',
 a: 'Cena wycieczki obejmuje pojazd, kierowcę, przewodnika, wstępy do świątyń i lunch. Bilety do parku safari i wynajem jeepa płaci się na miejscu (zwykle 30 do 50 USD na osobę), dzięki czemu można pominąć safari, jeśli wolą Państwo więcej czasu przy skałach.',
 },
 {
 q: 'Jak wcześnie zaczyna się dzień z Colombo lub Kandy?',
 a: 'Prosimy planować wyjazd między 5:00 a 6:00 z Colombo lub między 7:00 a 8:00 z Kandy, aby zmieścić Dambullę, wspinaczkę na skałę i popołudniowe safari przed zmierzchem. Potwierdzamy dokładną godzinę odbioru przy rezerwacji.',
 },
      {
        q: 'Jak zarezerwować bezpośrednio prywatną wycieczkę jednodniową do Sigiriyi?',
        a: 'Prosimy przesłać daty podróży, liczbę osób i preferowaną kategorię hotelu przez formularz rezerwacji, WhatsApp lub mailem. Nasz lokalny zespół odpowie jasną ceną i planem na miarę. Rezerwują Państwo bezpośrednio u nas, bez pośredników.',
      },
],
 days: [
 {
 title: 'Plan wycieczki do Sigiriyi',
 activities: [
 {
 type: 'Wycieczka z przewodnikiem',
 title: 'Plan wycieczki do Sigiriyi',
 description:
 'Odbiór z hotelu w komfortowym, klimatyzowanym prywatnym pojeździe.',
 },
 {
 type: 'Wycieczka z przewodnikiem',
 title: 'Złota Świątynia Jaskiniowa, Dambulla',
 description:
 'Odwiedź Świątynię Jaskiniową w Dambulli, obiekt UNESCO, znany ze starożytnych fresków i posągów Buddy.',
 },
 {
 type: 'Aktywność',
 title: 'Świątynia Zęba Buddy',
 description:
 'Odwiedź najświętszą świątynię buddyjską Sri Lanki, położoną w samym centrum Kandy.',
 },
 {
 type: 'Przygoda',
 title: 'Wejście na Sigiriyę lub skałę Pidurangala',
 description:
 'Wejdź na ikoniczną Skalną Fortecę Sigiriya lub na skałę Pidurangala, by zobaczyć zapierające dech panoramy.',
 },
 {
 type: 'Safari',
 title: 'Safari z dzikimi słoniami',
 description:
 'Przeżyj emocjonujące safari w poszukiwaniu dzikich słoni w parku narodowym (jeep i bilety wstępu nie są wliczone).',
 },
 ],
 },
 ],
 },

  ru: {
    title: 'Частный однодневный тур в Сигирию на Шри Ланке',
    description:
      'Откройте для себя культурное и природное наследие Шри Ланки в однодневном туре в Сигирию, включающем храмы, восхождение на скалу и дикую природу.',
    duration: '1 день',
    persons: 'От 1 до 20 путешественников',
    tourType: 'Однодневный тур',
    overview:
      'Этот однодневный тур в Сигирию предлагает идеальное сочетание культуры, приключений и дикой природы. Начните с посещения Золотого пещерного храма в Дамбулле, затем взойдите на скальную крепость Сигирия или на скалу Пидурангала ради захватывающих видов. Завершите день увлекательным сафари в поисках диких слонов идеально для любителей природы и истории.',
    includes: [
      'Все входные билеты на достопримечательности (без входа на сафари и джипа)',
      'Дорожные сборы и парковка',
      'Профессиональный англоговорящий водитель',
      'Частный автомобиль с кондиционером',
      'Обед',
    ],
    excludes: ['Входные билеты на сафари и джип', 'Личные расходы'],
    seoIntro:
      'Однодневный тур в Сигирию объединяет две тысячи лет истории и территорию диких слонов в одну незабываемую поездку. Начните с золотых статуй Будды в пещерном храме Дамбулла, затем выберите восхождение на Львиную скалу в Сигирии или смотровую точку Пидурангала, идеальную для закатов, и завершите день послеобеденным джип сафари, где стада слонов свободно бродят по местности. Sundown Tours берёт на себя ранние выезды, очереди за билетами и жару при подъёме на скалу, пока вы путешествуете в частном кондиционированном автомобиле с англоговорящим водителем и гидом. Обед включён; сафари джип и входные билеты в парк оплачиваются на месте, что позволяет решить в день поездки, участвовать ли в сафари. Идеально для любителей культуры и фотографов дикой природы, проживающих в Коломбо, Канди или Культурном треугольнике.',
    highlights: [
      'Пещерный храм Дамбулла, объект ЮНЕСКО, с древними росписями и золотыми статуями',
      'Восхождение на Львиную скалу в Сигирии или скалу Пидурангала с видом на руины крепости и джунгли',
      'Послеобеденное сафари на диких слонов в Миннерии, Каудулла или соседнем парке',
      'Частный кондиционированный транспорт с профессиональным англоговорящим водителем',
      'Включённый обед в местном ресторане между культурными остановками и сафари',
    ],
    whoIsFor:
      'Подходит любителям культуры, фотографам и семьям, которые живут в Коломбо, Канди или Культурном треугольнике и хотят совместить Сигирию и дикую природу за один день. Подъём на Сигирию крутой; по запросу Пидурангала станет более лёгкой альтернативой.',
    bestTimeNote:
      'Круглый год. Утром прохладнее и спокойнее, а сухие месяцы с мая по сентябрь лучше всего подходят для Сигирии. Скопления слонов в Миннерии и Каудулле обычно эффектнее в более сухие месяцы; парк мы выбираем под вашу дату.',
    faq: [
      {
        q: 'Стоит ли подниматься на скалу Сигирия или Пидурангала в рамках однодневного тура?',
        a: 'Сигирия предлагает впечатления от крепости ЮНЕСКО с фресками и руинами дворца, но требует больше ступеней и жары. Пидурангала короче, дешевле и славится видами на Львиную скалу идеально, если вы предпочитаете более лёгкий подъём или путешествуете с маленькими детьми.',
      },
      {
        q: 'Включены ли сафари джип и сборы за национальный парк?',
        a: 'Стоимость тура включает автомобиль, водителя, гида, входные билеты в храмы и обед. Билеты в парк для сафари и аренда джипа оплачиваются на месте (обычно от 30 до 50 долларов США на человека), так что вы можете пропустить сафари, если предпочитаете больше времени у скал.',
      },
      {
        q: 'Как рано начинается день из Коломбо или Канди?',
        a: 'Планируйте выезд между 5:00 и 6:00 из Коломбо или между 7:00 и 8:00 из Канди, чтобы успеть в Дамбулле, подняться на скалу и провести послеобеденное сафари до наступления темноты. Мы подтверждаем точное время встречи при бронировании.',
      },
      {
        q: 'Как напрямую забронировать частный однодневный тур в Сигирию?',
        a: 'Отправьте даты поездки, число путешественников и желаемую категорию отелей через форму бронирования, WhatsApp или по электронной почте. Наша местная команда ответит с понятной ценой и маршрутом под вас. Вы бронируете напрямую у нас, без посредников.',
      },
],
    days: [
      {
        title: 'Маршрут тура в Сигирию',
        activities: [
          {
            type: 'Экскурсия с гидом',
            title: 'Маршрут тура в Сигирию',
            description:
              'Трансфер из отеля на комфортабельном частном автомобиле с кондиционером.',
          },
          {
            type: 'Экскурсия с гидом',
            title: 'Золотой пещерный храм, Дамбулла',
            description:
              'Посетите пещерный храм Дамбуллы, объект Всемирного наследия ЮНЕСКО, знаменитый своими древними фресками и статуями Будды.',
          },
          {
            type: 'Активность',
            title: 'Храм Зуба Будды',
            description:
              'Посетите самый священный буддийский храм Шри Ланки, расположенный в самом центре Канди.',
          },
          {
            type: 'Приключение',
            title: 'Восхождение на Сигирию или скалу Пидурангала',
            description:
              'Взойдите на легендарную скальную крепость Сигирия или на скалу Пидурангала ради захватывающих панорамных видов.',
          },
          {
            type: 'Сафари',
            title: 'Сафари с дикими слонами',
            description:
              'Отправьтесь в увлекательное сафари в поисках диких слонов в национальном парке (джип и входные билеты не включены).',
          },
        ],
      },
    ],
  },
  nl: {
    title: 'Privédagtocht naar Sigiriya in Sri Lanka',
    description:
      'Ontdek het culturele en natuurlijke erfgoed van Sri Lanka tijdens een dagtocht naar Sigiriya, met tempels, een beklimming van de rots en wilde dieren.',
    duration: '1 dag',
    persons: '1 tot 20 reizigers',
    tourType: 'Dagtocht',
    overview:
      'Deze dagtocht naar Sigiriya biedt de perfecte mix van cultuur, avontuur en wilde dieren. U begint met een bezoek aan de Gouden grottentempel in Dambulla en beklimt daarna het rotsfort Sigiriya of de rots Pidurangala voor adembenemende uitzichten. U sluit de dag af met een spannende safari naar wilde olifanten. De tocht is ideaal voor liefhebbers van natuur en geschiedenis.',
    includes: [
      'Alle entreegelden voor de bezienswaardigheden (zonder entree voor de safari en zonder de jeep)',
      'Snelwegtickets en parkeerkosten',
      'Professionele Engelssprekende chauffeur',
      'Privévoertuig met airconditioning',
      'Lunch',
    ],
    excludes: ['Entreegelden voor de safari en de jeep', 'Persoonlijke uitgaven'],
    seoIntro:
      'Een dagtocht naar Sigiriya vat tweeduizend jaar geschiedenis en gebieden met wilde olifanten samen in één onvergetelijke uitstap. U begint bij de gouden Boeddhabeelden van de grottentempel van Dambulla, kiest daarna voor de beklimming van de Leeuwenrots van Sigiriya of het uitzichtpunt op Pidurangala, dat zich goed leent voor de zonsondergang, en sluit af met een jeepsafari in de middag, waar kuddes olifanten vrij rondlopen. Sundown Tours regelt het vroege vertrek, de wachtrijen voor de kaartjes en de hitte tijdens de klim, terwijl u reist in een privévoertuig met airconditioning en een Engelssprekende chauffeur gids. De lunch is inbegrepen. De jeep voor de safari en de toegang tot het park rekent u ter plaatse af, zodat u op de dag zelf kunt kiezen of u meedoet. De dag past bij cultuurliefhebbers en natuurfotografen die in Colombo, Kandy of de Culturele Driehoek verblijven.',
    highlights: [
      'UNESCO grottentempel van Dambulla, met eeuwenoude muurschilderingen en gouden beelden',
      'Beklimming van de Leeuwenrots van Sigiriya of de rots Pidurangala, voor de ruïnes van het fort en uitzicht over de jungle',
      'Safari naar wilde olifanten in de middag, in Minneriya, Kaudulla of een nabijgelegen park',
      'Privévoertuig met airconditioning en een professionele Engelssprekende chauffeur',
      'Lunch inbegrepen in een lokaal restaurant, tussen de culturele stops en de safari',
    ],
    whoIsFor:
      'Ideaal voor cultuurliefhebbers, fotografen en gezinnen met een uitvalsbasis in Colombo, Kandy of de Culturele Driehoek die Sigiriya en wilde dieren in één dag willen combineren. De klim naar Sigiriya is steil; op verzoek is Pidurangala een lichter alternatief.',
    bestTimeNote:
      'Het hele jaar door. De ochtenden zijn koeler en rustiger, en de droge maanden van mei tot september zijn het best voor Sigiriya. De olifantenbijeenkomsten in Minneriya en Kaudulla zijn meestal indrukwekkender in de drogere maanden; we kiezen het park op basis van uw datum.',
    faq: [
      {
        q: 'Beklimmen wij tijdens een eendaagse tocht de rots van Sigiriya of Pidurangala?',
        a: 'Sigiriya biedt het fort op de werelderfgoedlijst van UNESCO, met fresco’s en paleisruïnes, en de klim vraagt meer treden en meer hitte. Pidurangala is korter, voordeliger en beroemd om het uitzicht op de Leeuwenrots. Dat past als u een lichtere klim wilt of met jongere kinderen reist.',
      },
      {
        q: 'Zijn de jeep voor de safari en de kosten van het nationaal park inbegrepen?',
        a: 'De prijs van uw tocht dekt het voertuig, de chauffeur, de gids, de toegang tot de tempels en de lunch. De kaartjes voor het safaripark en de huur van de jeep betaalt u ter plaatse, doorgaans 30 tot 50 USD per persoon. Zo kunt u de safari overslaan als u meer tijd bij de rotsen wilt.',
      },
      {
        q: 'Hoe vroeg begint de dag vanuit Colombo of Kandy?',
        a: 'Plan een vertrek tussen 5:00 en 6:00 uur vanuit Colombo, of tussen 7:00 en 8:00 uur vanuit Kandy, zodat u Dambulla, de beklimming van de rots en een safari in de middag nog voor het donker haalt. Wij bevestigen het exacte ophaaltijdstip bij de boeking.',
      },
      {
        q: 'Hoe boek ik deze privédagtocht naar Sigiriya rechtstreeks?',
        a: 'Stuur uw reisdata, groepsgrootte en gewenste hotelcategorie via het boekingsformulier, WhatsApp of per mail. Ons lokale team antwoordt met een duidelijke prijs en een plan op maat. U boekt rechtstreeks bij ons, zonder tussenpersonen.',
      },
],
    days: [
      {
        title: 'Route van de dagtocht naar Sigiriya',
        activities: [
          {
            type: 'Rondleiding',
            title: 'Route van de dagtocht naar Sigiriya',
            description:
              'Wij halen u op bij uw hotel in een comfortabel privévoertuig met airconditioning.',
          },
          {
            type: 'Rondleiding',
            title: 'Gouden grottentempel Dambulla',
            description:
              'Bezoek de grottentempel van Dambulla, UNESCO werelderfgoed, beroemd om de eeuwenoude muurschilderingen en Boeddhabeelden.',
          },
          {
            type: 'Activiteit',
            title: 'Tempel van de Tand (Sri Dalada Maligawa)',
            description:
              'U bezoekt de heiligste boeddhistische tempel van Sri Lanka, in het hart van Kandy.',
          },
          {
            type: 'Avontuur',
            title: 'Beklimming van Sigiriya of Pidurangala',
            description:
              'Beklim het beroemde rotsfort Sigiriya of de rots Pidurangala voor adembenemende panorama’s.',
          },
          {
            type: 'Safari',
            title: 'Safari naar wilde olifanten',
            description:
              'Beleef een spannende safari naar wilde olifanten in een nationaal park. De jeep en de entreegelden zijn niet inbegrepen.',
          },
        ],
      },
    ],
  },

  ja: {
    title: 'スリランカ、シーギリヤの日帰り貸切ツアー',
    description: '寺院、岩登り、野生動物を巡る、シーギリヤへの1日ツアーで、スリランカの文化と自然の遺産を発見します。',
    duration: '日帰り',
    persons: '最大20名',
    tourType: '日帰りツアー',
    overview:
      'シーギリヤへの1日ツアーは、文化、冒険、野生動物を組み合わせたツアーです。\n\nダンブッラの黄金寺院の訪問から始め、シーギリヤ・ロックの要塞またはピドゥランガラ・ロックに登って絶景を楽しみます。\n\n最後は、野生のゾウのサファリでわくわくしながら締めくくります。自然と歴史が好きな方に最適です。',
    includes: [
      'すべての見どころの入場料（サファリの入園料とジープを除く）',
      '高速道路料金と駐車料金',
      '英語を話すプロのドライバー',
      'エアコン付きの専用車',
      '昼食',
    ],
    excludes: ['サファリの入園券とジープ', '個人的な費用'],
    seoIntro:
      'シーギリヤの日帰りツアーは、2,000年の歴史と野生のゾウの地を、忘れられない1日に凝縮します。ダンブッラ石窟寺院の黄金の仏像から始め、シーギリヤ・ロックの登頂、または夕日に向くピドゥランガラの展望台のどちらかを選び、最後は午後のジープサファリで、自由に歩くゾウの群れを探します。Sundown Toursは、早朝の出発、チケットの行列、岩登りの暑さに対応し、英語を話すドライバーガイド付きのエアコン付き専用車で移動します。昼食は含まれ、サファリジープと公園の入園料は現地請求で、当日参加するかを選べます。コロンボ、キャンディ、文化三角地帯に滞在する、文化好きと野生動物の写真家に最適です。',
    highlights: [
      '古い壁画と黄金の仏像がある、ユネスコ世界遺産のダンブッラ石窟寺院',
      'シーギリヤ・ロックまたはピドゥランガラ・ロックに登り、要塞の跡とジャングルの眺め',
      'ミンネリヤ、カウドゥッラ、または近くの公園での、午後の野生のゾウのサファリ',
      '英語を話すプロのドライバー付きの、エアコン付き専用車',
      '文化とサファリの間に、地元レストランでの昼食が含まれます',
    ],
    whoIsFor:
      'コロンボ、キャンディ、文化三角地帯に滞在し、シーギリヤと野生動物を1日で楽しみたい、文化好き、写真家、ご家族に最適です。シーギリヤの登りは急で、ご希望により、軽めのピドゥランガラに変更できます。',
    bestTimeNote:
      '一年中可能です。午前は涼しく静かで、5月から9月の乾季は、シーギリヤに最適です。ミンネリヤとカウドゥッラのゾウの群れは、乾季に最も見事なことが多く、日程に合わせて公園を選びます。',
    faq: [
      {
        q: '1日のツアーでは、シーギリヤ・ロックとピドゥランガラのどちらに登るべきですか？',
        a: 'シーギリヤは、壁画と宮殿の跡がある、ユネスコ世界遺産の要塞を体験できますが、段数が多く、暑さもあります。ピドゥランガラは、短く、費用も抑えられ、シーギリヤ・ロックの眺めで有名で、軽めの登りがよい方や、小さなお子様連れに向いています。',
      },
      {
        q: 'サファリジープと国立公園の入園料は含まれますか？',
        a: '料金には、車両、ドライバー、ガイド、寺院の入場料、昼食が含まれます。サファリの公園の入園券とジープの手配は現地払い（通常、お1人様30米ドルから50米ドル）で、岩でより長く過ごしたい場合は、サファリを省けます。',
      },
      {
        q: 'コロンボまたはキャンディからは、何時に出発しますか？',
        a: 'ダンブッラ、岩登り、日没前の午後のサファリを回るために、コロンボからは午前5時から6時、キャンディからは午前7時から8時の出発をおすすめします。正確なお迎えの時間は、ご予約の際に確認します。',
      },
      {
        q: 'このシーギリヤの日帰り貸切ツアーを、直接予約するにはどうすればよいですか？',
        a: '予約フォーム、WhatsApp、メールで、旅行日程、人数、ご希望のホテルのクラスをお送りください。現地チームが、明確な料金とオーダーメイドのプランをお返事します。仲介業者なしで、当社に直接ご予約いただけます。',
      },
    ],
    days: [
      {
        title: 'シーギリヤ日帰りツアーの行程',
        activities: [
          {
            type: 'ガイド付きツアー',
            title: 'シーギリヤ日帰りツアーの行程',
            description:
              '快適なエアコン付きの専用車で、ホテルにお迎えにあがります。',
          },
          {
            type: 'ガイド付きツアー',
            title: 'ダンブッラの黄金寺院',
            description:
              '古い壁画と仏像で有名な、ユネスコ世界遺産のダンブッラ石窟寺院を訪ねます。',
          },
          {
            type: 'アクティビティ',
            title: '仏歯寺',
            description:
              'キャンディの中心にある、スリランカで最も神聖な仏教寺院を訪ねます。',
          },
          {
            type: 'アドベンチャー',
            title: 'シーギリヤまたはピドゥランガラの岩登り',
            description:
              '象徴的なシーギリヤ・ロックの要塞、またはピドゥランガラ・ロックに登り、パノラマを楽しみます。',
          },
          {
            type: 'サファリ',
            title: '野生のゾウのサファリ',
            description:
              '国立公園で、わくわくする野生のゾウのサファリを体験します（ジープと入園券は含まれません）。',
          },
        ],
      },
    ],
  },
  zh: {
    title: '斯里蘭卡錫吉里耶專屬一日遊',
    description: '透過整天的錫吉里耶行程，探索斯里蘭卡的文化與自然遺產，包括寺廟、攀岩與野生動物。',
    duration: '1天',
    persons: '最多20位',
    tourType: '一日遊',
    overview:
      '這趟錫吉里耶一日遊完美融合文化、冒險與野生動物。先參觀丹布勒黃金石窟寺，接著攀登錫吉里耶岩石堡壘或皮杜朗加拉岩欣賞壯麗景色，最後以刺激的野生大象野生動物遊作結，非常適合熱愛自然與歷史的旅客。',
    includes: ['所有景點門票（不含野生動物遊門票與吉普車）', '高速公路通行費與停車費', '專業英語司機', '有空調的專屬車輛', '午餐'],
    excludes: ['野生動物遊門票與吉普車', '個人花費'],
    seoIntro:
      '錫吉里耶一日遊把兩千年的歷史與野生大象的國度，濃縮成一次難忘的行程。從丹布勒石窟寺的金色佛像開始，接著選擇攀登錫吉里耶獅子岩，或適合看日落的皮杜朗加拉觀景點，最後以下午的吉普車野生動物遊作結，看象群自由漫步。Sundown Tours處理清晨出發、排隊買票與攀岩的炎熱，您乘坐有空調的專屬車輛，並有英語司機兼導遊。行程含午餐，野生動物遊吉普車與公園門票在當地計費，您可以當天決定是否參加。非常適合住在可倫坡、康提或文化三角區的文化愛好者與野生動物攝影師。',
    highlights: [
      '聯合國教科文組織世界遺產丹布勒石窟寺，有古老壁畫與金色雕像',
      '攀登錫吉里耶獅子岩或皮杜朗加拉岩，欣賞堡壘遺跡與叢林景色',
      '下午在明尼里亞、考杜拉或附近公園進行野生大象野生動物遊',
      '有空調的專屬交通，並有專業英語司機',
      '在文化與野生動物遊之間，於當地餐廳享用含在內的午餐',
    ],
    whoIsFor: '最適合住在可倫坡、康提或文化三角區，想在一天內體驗錫吉里耶與野生動物的文化愛好者、攝影師與家庭。錫吉里耶的攀登較陡，可依需求改為較輕鬆的皮杜朗加拉。',
    bestTimeNote: '全年皆可成行。早晨較涼爽也較安靜，5月至9月的乾季最適合錫吉里耶。明尼里亞與考杜拉的大象聚集通常在較乾燥的月份最為壯觀，我們會依您的日期選擇園區。',
    faq: [
      {
        q: '一日遊應該攀登錫吉里耶岩，還是皮杜朗加拉？',
        a: '錫吉里耶是聯合國教科文組織世界遺產堡壘，有壁畫與皇宮遺跡，但階梯較多、天氣較熱。皮杜朗加拉較短、門票較便宜，並以獅子岩景色聞名，適合偏好輕鬆攀登或帶幼童的旅客。',
      },
      {
        q: '包含野生動物遊吉普車與國家公園費用嗎？',
        a: '行程價格包含車輛、司機、導遊、寺廟門票與午餐。野生動物遊公園門票與吉普車租用在當地支付（通常每人約30至50美元），若您想把更多時間留給岩石，也可以不參加野生動物遊。',
      },
      {
        q: '從可倫坡或康提出發，一天要多早開始？',
        a: '請規劃從可倫坡清晨5點至6點出發，或從康提早上7點至8點出發，才能在天黑前完成丹布勒、攀岩與下午的野生動物遊。預訂時我們會確認確切的接送時間。',
      },
      {
        q: '要如何直接預訂這個錫吉里耶專屬一日遊？',
        a: '請透過預訂表單、WhatsApp或電子郵件，告訴我們您的旅行日期、人數與偏好的飯店等級。我們的當地團隊會回覆明確的價格與量身規劃的行程，您直接向我們預訂，沒有中間商。',
      },
    ],
    days: [
      {
        title: '錫吉里耶一日遊行程',
        activities: [
          {
            type: '導覽行程',
            title: '錫吉里耶一日遊行程',
            description: '乘坐舒適、有空調的專屬車輛，從您的飯店接送。',
          },
          {
            type: '導覽行程',
            title: '丹布勒黃金石窟寺',
            description: '參觀聯合國教科文組織世界遺產丹布勒石窟寺，以古老壁畫與佛像聞名。',
          },
          {
            type: '活動',
            title: '康提佛牙寺',
            description: '參觀斯里蘭卡最神聖的佛教寺廟，位於康提市中心。',
          },
          {
            type: '冒險',
            title: '攀登錫吉里耶岩或皮杜朗加拉岩',
            description: '攀登代表性的錫吉里耶岩石堡壘或皮杜朗加拉岩，欣賞壯麗全景。',
          },
          {
            type: '野生動物遊',
            title: '野生大象野生動物遊',
            description: '在國家公園體驗刺激的野生大象野生動物遊（不含吉普車與門票）。',
          },
        ],
      },
    ],
  },
};
