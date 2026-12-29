import type { TourContent } from './localize';
import { PACKAGE_EXCLUDES, PACKAGE_INCLUDES_NO_TRAIN } from './package-inclusions';

/**
 * 2 day Ella + Yala Sri Lanka round tour (id: tour2ey).
 * English is the full BaseTour; locale overlays are authored separately.
 */
export const TOUR2EY: TourContent = {
  en: {
    title: '2 Day Ella and Yala Safari Private Tour',
    description:
      'Private 2 day tour to Ella and Yala with your own driver: Nine Arch Bridge, Little Adam’s Peak, Ravana Falls and a morning jeep safari. Ends at the airport or your hotel.',
    duration: '2 Days',
    persons: 'Private Tour (1 to 20 Persons)',
    filecode: '2-day-ella-yala-private-tour-sri-lanka',
    overview: `Experience a 2 day journey through Ella’s hill country and Yala’s wildlife.
  On day one, explore the Nine Arch Bridge, Little Adam’s Peak, Flying Ravana and Ravana Falls, and stay near Ella Gap.
  On day two, take a morning jeep safari in Yala National Park, then visit Ravana Falls again before your onward transfer.
  This private tour ends at the airport or your hotel.`,
    tourType: 'Round Tour',
    itinerary: [
      {
        day: 1,
        title: 'Ella Adventure',
        activities: [
          {
            type: 'Scenic Visit',
            title: { title: 'Nine Arch Bridge', icon: 'fa-train', color: '#8e44ad' },
            description:
              'Explore the iconic Nine Arch Bridge in Ella, surrounded by lush greenery and breathtaking hill country views.',
            image: 'assets/img/2daysTours/5.jpg',
          },
          {
            type: 'Hiking',
            title: { title: 'Little Adam’s Peak', icon: 'fa-hiking', color: '#f39c12' },
            description:
              'Enjoy a short scenic hike to Little Adam’s Peak for panoramic views of Ella Gap and the surrounding tea plantations.',
            image: 'assets/img/2daysTours/9.jpg',
          },
          {
            type: 'Adventure',
            title: { title: 'Flying Ravana Zip Line', icon: 'fa-bolt', color: '#e74c3c' },
            description:
              'Experience thrilling zip lining at Flying Ravana Adventure Park overlooking the stunning Ella landscape.',
            image: 'assets/img/2daysTours/10.jpg',
          },
          {
            type: 'Waterfall Visit',
            title: { title: 'Ravana Falls', icon: 'fa-water', color: '#2980b9' },
            description: 'Visit the beautiful Ravana Falls, one of Sri Lanka’s most famous waterfalls located near Ella.',
            image: 'assets/img/2daysTours/11.jpg',
          },
          {
            type: 'Accommodation',
            title: { title: 'Oak Ray Ella Gap Hotel', icon: 'fa-hotel', color: '#27ae60' },
            description: 'Accommodation at Oak Ray Ella Gap Hotel or similar, half board',
            image: 'assets/img/7dayschange/nhm6ktdm7nimqwwrgtbm.jpg',
            extra: ['Hotel 4 stars (Premium)', 'Private bathroom'],
          },
        ],
      },
      {
        day: 2,
        title: 'Yala Safari',
        activities: [
          {
            type: 'Guided tour',
            title: { title: 'Yala National Park', icon: 'fa-paw', color: '#2ecc71' },
            description:
              'Yala is home to 44 varieties of mammal and 215 bird species. Among its more famous residents are the world’s biggest concentration of leopards',
            image: 'assets/img/7dayschange/u1iadnsusjf2h8zdhma5.jpg',
          },
          {
            type: 'Guided tour',
            title: { title: 'Ravana Falls', icon: 'fa-water', color: '#3498db' },
            description:
              'Ravana Falls is entrenched in myth and folklore. It is believed that the demon King Ravana, from the epic Ramayan, hid Sita in the cave behind the waterfall after he kidnapped her and brought her back',
            image: 'assets/img/7dayschange/zauxzn86ulp9ddnrzlvw.jpg',
          },
        ],
      },
    ],
    includes: PACKAGE_INCLUDES_NO_TRAIN.en,
    excludes: PACKAGE_EXCLUDES.en,
    seoIntro:
      'Combine Ella\'s misty ridges with a Yala leopard safari in just two private days, the classic pairing of hill country and wildlife without a full week itinerary. Day one explores Nine Arch Bridge, Little Adam\'s Peak, optional Flying Ravana zip lining and Ravana Falls, with half board accommodation near Ella Gap. Day two descends to Yala National Park for a morning 4x4 jeep safari among elephants, crocodiles and, with luck, leopards, then revisits Ravana Falls from the low country side before your onward transfer. Sundown Tours aligns safari entry times and train viewpoints while your English speaking driver navigates the steep Ella to Yala road in a private air conditioned vehicle with unlimited mileage. Park jeep hire and entrance fees are paid locally so you can extend the safari or add a beach drop on the south coast.',
    highlights: [
      'Ella Nine Arch Bridge, Little Adam\'s Peak and Ravana Falls in one day',
      'Optional Flying Ravana zip line with panoramic hill country views',
      'Yala National Park morning jeep safari for elephants and leopard habitat',
      'Half board night at an Ella Gap hotel between highlands and wildlife country',
      'Private chauffeur with unlimited mileage and flexible drop off options',
    ],
    whoIsFor:
      'Ideal for wildlife enthusiasts and photographers who already plan Ella but want a leopard safari without adding four extra travel days. Moderate fitness helps for the Little Adam\'s Peak walk.',
    bestTimeNote:
      'Yala is best February to July when the park is fully open; it closes briefly around September, when we suggest Udawalawe instead. Dry season mornings improve leopard spotting and Nine Arch photography.',
    faq: [
      {
        q: 'Is the Yala safari jeep included in the tour price?',
        a: 'Your private vehicle and driver are included. Yala park entrance and the registered safari jeep are paid locally, typically arranged by your driver on the morning of Day 2.',
      },
      {
        q: 'Can we skip the Ella hotel and do both days from the south coast?',
        a: 'Possible but tiring, so expect very early starts from Mirissa or Galle. We recommend the included Ella overnight so you enjoy the highlands without a midnight departure.',
      },
      {
        q: 'What happens if Yala National Park is closed on our dates?',
        a: 'We substitute Udawalawe or Bundala for strong elephant and bird sightings with no change to the tour structure. Your driver confirms the best park when you book.',
      },
      {
        q: 'How do I book this 2 day Sri Lanka private tour directly?',
        a: 'Send your travel dates, group size and preferred hotel level through the booking form, WhatsApp or email. Our local team replies with a clear price and a tailor made plan, and you book directly with us, with no middlemen.',
      },
],
  },

  de: {
    title: '2 Tage Sri Lanka Privatrundreise: Ella und Yala Safari | Flughafentransfer',
    description:
      'Entdecken Sie Sri Lankas Tierwelt und malerisches Bergland auf dieser Privatrundreise über 2 Tage, die am Flughafen oder in Ihrem Hotel endet.',
    duration: '2 Tage',
    persons: 'Privatrundreise (1 bis 20 Personen)',
    tourType: 'Rundreise',
    overview:
      'Erleben Sie eine Reise über 2 Tage durch Ellas Bergland und die Tierwelt von Yala. Am ersten Tag entdecken Sie die Nine Arch Bridge, Little Adam’s Peak, Flying Ravana und die Ravana Wasserfälle und übernachten nahe dem Ella Gap. Am zweiten Tag folgt eine morgendliche Jeepsafari im Yala Nationalpark, danach noch einmal die Ravana Wasserfälle vor Ihrem Weitertransfer. Diese Privatrundreise endet am Flughafen oder in Ihrem Hotel.',
    includes: PACKAGE_INCLUDES_NO_TRAIN.de,
    excludes: PACKAGE_EXCLUDES.de,
    seoIntro:
      'Verbinden Sie die nebligen Hügel von Ella mit einer Leopardensafari in Yala an nur zwei privaten Tagen, die klassische Kombination aus Hügelland und Tierwelt, ohne eine ganze Woche Reisezeit. Tag eins erkundet die Nine Arch Bridge, Little Adam\'s Peak, das optionale Flying Ravana Zipline Abenteuer und die Ravana Wasserfälle, mit Übernachtung auf Halbpension nahe dem Ella Gap. Tag zwei führt hinab zum Yala Nationalpark für eine morgendliche 4x4 Jeepsafari zwischen Elefanten, Krokodilen und, mit etwas Glück, Leoparden. Danach besuchen Sie die Ravana Wasserfälle noch einmal von der Tieflandseite, bevor Ihr Weitertransfer beginnt. Sundown Tours stimmt die Safarizeiten und die Zugblicke aufeinander ab, während Ihr englischsprachiger Fahrer die steile Straße zwischen Ella und Yala in einem privaten klimatisierten Fahrzeug mit unbegrenzter Kilometerleistung sicher befährt. Die Jeepmiete im Park und die Eintrittsgebühren werden vor Ort bezahlt, sodass Sie die Safari verlängern oder einen Strandstopp an der Südküste hinzufügen können.',
    highlights: [
      'Nine Arch Bridge, Little Adam\'s Peak und Ravana Wasserfälle in Ella an einem Tag',
      'Optionales Flying Ravana Zipline Abenteuer mit Panoramablick auf das Hügelland',
      'Morgendliche Jeepsafari im Yala Nationalpark auf der Suche nach Elefanten und Leoparden',
      'Übernachtung auf Halbpension am Ella Gap zwischen Hügelland und Wildnis',
      'Privater Chauffeur mit unbegrenzter Kilometerleistung und flexiblen Transfermöglichkeiten',
    ],
    whoIsFor:
      'Ideal für Tierliebhaber und Fotografen, die Ella bereits einplanen, aber eine Leopardensafari ohne vier zusätzliche Reisetage hinzufügen möchten. Moderate Fitness ist für die Wanderung zum Little Adam\'s Peak hilfreich.',
    bestTimeNote:
      'Yala ist von Februar bis Juli am besten, wenn der Park vollständig geöffnet ist; er schließt kurzzeitig im September, dann empfehlen wir Udawalawe. Frühe Morgenstunden in der Trockenzeit verbessern die Chancen auf Leopardensichtungen und Fotos an der Nine Arch Bridge.',
    faq: [
      {
        q: 'Ist der Safarijeep für Yala im Tourpreis enthalten?',
        a: 'Ihr Privatfahrzeug und Fahrer sind inklusive. Der Parkeintritt für Yala und der registrierte Safarijeep werden vor Ort bezahlt, meist von Ihrem Fahrer am Morgen des 2. Tages organisiert.',
      },
      {
        q: 'Können wir das Hotel in Ella auslassen und beide Tage von der Südküste aus unternehmen?',
        a: 'Möglich, aber anstrengend: Rechnen Sie mit sehr frühen Starts von Mirissa oder Galle. Wir empfehlen die enthaltene Übernachtung in Ella, damit Sie das Hügelland ohne Mitternachtsabfahrt genießen können.',
      },
      {
        q: 'Was passiert, wenn der Yala Nationalpark an unseren Reisetagen geschlossen ist?',
        a: 'Wir weichen ohne Änderung des Reiseablaufs auf Udawalawe oder Bundala aus, die gute Elefanten und Vogelbeobachtungen bieten. Ihr Fahrer bestätigt bei der Buchung den besten Park.',
      },
      {
        q: 'Wie buche ich diese Privatrundreise über 2 Tage direkt?',
        a: 'Senden Sie uns Reisedaten, Gruppengröße und gewünschte Hotelkategorie über das Buchungsformular, WhatsApp oder per Mail. Unser lokales Team antwortet mit einem klaren Preis und einem individuellen Plan. Sie buchen direkt bei uns, ohne Zwischenhändler.',
      },
],
    days: [
      {
        title: 'Ella Abenteuer',
        activities: [
          {
            type: 'Aussichtsbesuch',
            title: 'Nine Arch Bridge',
            description:
              'Entdecken Sie die legendäre Nine Arch Bridge in Ella, umgeben von üppigem Grün und atemberaubenden Ausblicken auf das Bergland.',
          },
          {
            type: 'Wanderung',
            title: 'Little Adam’s Peak',
            description:
              'Genießen Sie eine kurze, malerische Wanderung zum Little Adam’s Peak mit Panoramablick auf den Ella Gap und die umliegenden Teeplantagen.',
          },
          {
            type: 'Abenteuer',
            title: 'Flying Ravana Zipline',
            description:
              'Erleben Sie spannendes Zip Lining im Flying Ravana Adventure Park mit Blick auf die atemberaubende Landschaft von Ella.',
          },
          {
            type: 'Wasserfallbesuch',
            title: 'Ravana Wasserfall',
            description:
              'Besuchen Sie den wunderschönen Ravana Wasserfall, einen der berühmtesten Wasserfälle Sri Lankas, in der Nähe von Ella.',
          },
          {
            type: 'Unterkunft',
            title: 'Oak Ray Ella Gap Hotel',
            description: 'Unterkunft im Oak Ray Ella Gap Hotel oder ähnlich, auf Halbpension.',
            extra: ['4 Sterne Hotel (Premium)', 'Eigenes Bad'],
          },
        ],
      },
      {
        title: 'Yala Safari',
        activities: [
          {
            type: 'Geführte Tour',
            title: 'Yala Nationalpark',
            description:
              'Yala ist die Heimat von 44 Säugetierarten und 215 Vogelarten. Berühmt ist der Park für eine der dichtesten Leopardenpopulationen der Welt.',
          },
          {
            type: 'Geführte Tour',
            title: 'Ravana Wasserfall',
            description:
              'Der Ravana Wasserfall ist von Mythen und Legenden umrankt. Der Sage nach versteckte der Dämonenkönig Ravana aus dem Epos Ramayana Sita in der Höhle hinter dem Wasserfall, nachdem er sie entführt hatte.',
          },
        ],
      },
    ],
  },

  fr: {
 title: 'Circuit privé de 2 jours au Sri Lanka : Ella et safari à Yala | Transfert aéroport',
 description:
 'Découvrez la faune et les paysages de montagne du Sri Lanka lors de ce circuit privé de 2 jours se terminant à l’aéroport ou à votre hôtel.',
 duration: '2 jours',
 persons: 'Circuit privé (1 à 20 personnes)',
 tourType: 'Circuit',
 overview:
 'Vivez un voyage de 2 jours entre les hautes terres d’Ella et la faune de Yala. Le premier jour, découvrez le Nine Arch Bridge, le Little Adam’s Peak, Flying Ravana et les chutes de Ravana, avec une nuit près d’Ella Gap. Le deuxième jour, partez en safari matinal dans le parc national de Yala, puis revoyez les chutes de Ravana avant votre transfert. Ce circuit privé se termine à l’aéroport ou à votre hôtel.',
 includes: PACKAGE_INCLUDES_NO_TRAIN.fr,
 excludes: PACKAGE_EXCLUDES.fr,
 seoIntro:
 'Associez les crêtes brumeuses d’Ella à un safari aux léopards à Yala en seulement deux jours privés : le duo classique hauts plateaux et faune, sans itinéraire d’une semaine complète. Le premier jour explore le pont Nine Arch, Little Adam’s Peak, la tyrolienne optionnelle Flying Ravana et les chutes de Ravana, avec une nuit près d’Ella Gap, petit déjeuner et dîner inclus. Le second jour descend vers le parc national de Yala pour un safari matinal en jeep 4x4 parmi les éléphants, les crocodiles et, avec un peu de chance, les léopards, avant de revisiter les chutes de Ravana depuis le côté des basses terres, puis de poursuivre vers votre transfert. Sundown Tours coordonne les horaires d’entrée au safari et les passages du train, tandis que votre chauffeur anglophone gère la route escarpée entre Ella et Yala dans un véhicule privé climatisé au kilométrage illimité. La location de la jeep du parc et les frais d’entrée sont payés sur place, ce qui vous permet de prolonger le safari ou d’ajouter une escale plage sur la côte sud.',
 highlights: [
 'Pont Nine Arch, Little Adam’s Peak et chutes de Ravana à Ella en une journée',
 'Tyrolienne optionnelle Flying Ravana avec vues panoramiques sur les hauts plateaux',
 'Safari matinal en jeep dans le parc national de Yala à la recherche d’éléphants et de léopards',
 'Nuit à Ella Gap entre hauts plateaux et territoire sauvage, petit déjeuner et dîner inclus',
 'Chauffeur privé avec kilométrage illimité et options de transfert flexibles',
 ],
 whoIsFor:
 'Idéal pour les passionnés de faune et les photographes qui prévoient déjà Ella mais souhaitent ajouter un safari aux léopards sans quatre jours de voyage supplémentaires. Une forme physique modérée aide pour la randonnée de Little Adam’s Peak.',
 bestTimeNote:
 'Yala est idéal de février à juillet lorsque le parc est entièrement ouvert ; il ferme brièvement autour de septembre et nous suggérons alors Udawalawe. Les matinées de saison sèche améliorent l’observation des léopards et les photos du pont Nine Arch.',
 faq: [
 {
 q: 'La jeep de safari à Yala est incluse dans le prix du circuit ?',
 a: 'Votre véhicule privé et votre chauffeur sont inclus. L’entrée au parc de Yala et la jeep de safari enregistrée sont payés sur place, généralement organisés par votre chauffeur le matin du jour 2.',
 },
 {
 q: 'Nous pouvons éviter l’hôtel à Ella et faire les deux jours depuis la côte sud ?',
 a: 'C’est possible, mais fatigant : prévoyez des départs très matinaux depuis Mirissa ou Galle. Nous recommandons la nuit incluse à Ella pour profiter des hauts plateaux sans départ à minuit.',
 },
 {
 q: 'Que faire si le parc national de Yala est fermé à nos dates ?',
 a: 'Nous le remplaçons par Udawalawe ou Bundala pour de belles observations d’éléphants et d’oiseaux, sans modifier la structure du circuit. Votre chauffeur confirme le meilleur parc lors de la réservation.',
 },
      {
        q: 'Comment réserver directement ce circuit privé de 2 jours au Sri Lanka ?',
        a: 'Envoyez vos dates, la taille du groupe et la catégorie d’hôtel souhaitée via le formulaire de réservation, WhatsApp ou par email. Notre équipe locale répond avec un prix clair et un programme sur mesure. Vous réservez directement chez nous, sans intermédiaire.',
      },
],
 days: [
 {
 title: 'Aventure à Ella',
 activities: [
 {
 type: 'Visite panoramique',
 title: 'Nine Arch Bridge',
 description:
 'Découvrez l’emblématique Nine Arch Bridge à Ella, entouré d’une végétation luxuriante et de vues à couper le souffle sur les hauts plateaux.',
 },
 {
 type: 'Randonnée',
 title: 'Little Adam’s Peak',
 description:
 'Profitez d’une courte randonnée panoramique jusqu’au Little Adam’s Peak pour des vues à 360° sur l’Ella Gap et les plantations de thé environnantes.',
 },
 {
 type: 'Aventure',
 title: 'Tyrolienne Flying Ravana',
 description:
 'Vivez des sensations fortes en tyrolienne au parc d’aventure Flying Ravana, surplombant le magnifique paysage d’Ella.',
 },
 {
 type: 'Cascade',
 title: 'Chutes de Ravana',
 description:
 'Visitez les magnifiques chutes de Ravana, l’une des cascades les plus célèbres du Sri Lanka, situées près d’Ella.',
 },
 {
 type: 'Hébergement',
 title: 'Oak Ray Ella Gap Hotel',
 description: 'Hébergement au Oak Ray Ella Gap Hotel ou similaire, petit déjeuner et dîner inclus.',
 extra: ['Hôtel 4 étoiles (premium)', 'Salle de bain privée'],
 },
 ],
 },
 {
 title: 'Safari à Yala',
 activities: [
 {
 type: 'Visite guidée',
 title: 'Parc national de Yala',
 description:
 'Yala abrite 44 espèces de mammifères et 215 espèces d’oiseaux. Parmi ses résidents les plus célèbres figure la plus grande concentration de léopards au monde.',
 },
 {
 type: 'Visite guidée',
 title: 'Chutes de Ravana',
 description:
 'Les chutes de Ravana sont ancrées dans les mythes et légendes. On raconte que le roi démon Ravana, du Ramayana, y aurait caché Sita dans la grotte derrière la cascade après l’avoir enlevée.',
 },
 ],
 },
 ],
 },

  it: {
    title: 'Tour privato di 2 giorni in Sri Lanka: Ella e safari a Yala | Transfer dall’aeroporto',
    description:
      'Scoprite la fauna selvatica e i paesaggi collinari dello Sri Lanka in questo tour privato di 2 giorni con trasferimento finale in aeroporto o in hotel.',
    duration: '2 giorni',
    persons: 'Tour privato (da 1 a 20 persone)',
    tourType: 'Tour completo',
    overview:
      'Vivete un viaggio di 2 giorni tra le colline di Ella e la fauna di Yala. Il primo giorno scoprite il Nine Arch Bridge, il Little Adam’s Peak, Flying Ravana e le cascate di Ravana, con pernottamento vicino a Ella Gap. Il secondo giorno fate un safari al mattino nel Parco Nazionale di Yala e rivedete le cascate di Ravana prima del trasferimento. Questo tour privato si conclude in aeroporto o nel vostro hotel.',
    includes: PACKAGE_INCLUDES_NO_TRAIN.it,
    excludes: PACKAGE_EXCLUDES.it,
    seoIntro:
      'Unite le colline avvolte nella nebbia di Ella a un safari ai leopardi a Yala in soli due giorni privati: l’abbinamento classico tra altopiano e fauna selvatica senza un itinerario di un’intera settimana. Il primo giorno esplorate il ponte Nine Arch, Little Adam’s Peak, la tirolesa opzionale Flying Ravana e le cascate di Ravana, con alloggio con colazione e cena vicino a Ella Gap. Il secondo giorno scende verso il Parco Nazionale di Yala per un safari mattutino in jeep 4x4 tra elefanti, coccodrilli e, con un po’ di fortuna, leopardi, per poi rivisitare le cascate di Ravana dal lato delle pianure prima del vostro trasferimento successivo. Sundown Tours coordina gli orari di ingresso al safari e i punti panoramici del treno, mentre il vostro autista di lingua inglese percorre la strada tortuosa tra Ella e Yala in un veicolo privato climatizzato con chilometraggio illimitato. Il noleggio della jeep del parco e i biglietti d’ingresso si pagano in loco, così potete prolungare il safari o aggiungere una sosta in spiaggia sulla costa meridionale.',
    highlights: [
      'Ponte Nine Arch, Little Adam’s Peak e cascate di Ravana a Ella in un giorno',
      'Tirolesa opzionale Flying Ravana con vista panoramica sull’altopiano',
      'Safari mattutino in jeep nel Parco Nazionale di Yala alla ricerca di elefanti e habitat dei leopardi',
      'Notte con colazione e cena a Ella Gap tra altopiano e natura selvaggia',
      'Autista privato con chilometraggio illimitato e opzioni di trasferimento flessibili',
    ],
    whoIsFor:
      'Ideale per gli appassionati di fauna selvatica e i fotografi che già prevedono di visitare Ella ma desiderano aggiungere un safari ai leopardi senza quattro giorni di viaggio extra. Una forma fisica moderata è utile per la camminata a Little Adam’s Peak.',
    bestTimeNote:
      'Yala è al suo meglio da febbraio a luglio, quando il parco è completamente aperto. Chiude brevemente intorno a settembre: in quel caso suggeriamo Udawalawe. Le mattine della stagione secca migliorano l’osservazione dei leopardi e le foto al ponte Nine Arch.',
    faq: [
      {
        q: 'La jeep per il safari a Yala è inclusa nel prezzo del tour?',
        a: 'Il vostro veicolo privato e l’autista sono inclusi. L’ingresso al parco di Yala e la jeep da safari registrata si pagano in loco; di solito li organizza il vostro autista la mattina del secondo giorno.',
      },
      {
        q: 'Possiamo evitare l’hotel a Ella e fare entrambi i giorni dalla costa meridionale?',
        a: 'È possibile ma faticoso: aspettatevi partenze molto anticipate da Mirissa o Galle. Raccomandiamo il pernottamento incluso a Ella per godervi l’altopiano senza una partenza a mezzanotte.',
      },
      {
        q: 'Cosa succede se il Parco Nazionale di Yala è chiuso nelle vostre date?',
        a: 'Lo sostituiamo con Udawalawe o Bundala per ottimi avvistamenti di elefanti e uccelli, senza modificare la struttura del tour. Il vostro autista confermerà il parco migliore al momento della prenotazione.',
      },
      {
        q: 'Come prenoto direttamente questo tour privato di 2 giorni in Sri Lanka?',
        a: 'Inviate date di viaggio, numero di persone e categoria di hotel desiderata tramite il modulo di prenotazione, WhatsApp o email. Il nostro team locale risponde con un prezzo chiaro e un programma su misura. Prenotate direttamente con noi, senza intermediari.',
      },
],
    days: [
      {
        title: 'Avventura a Ella',
        activities: [
          {
            type: 'Visitate panoramica',
            title: 'Nine Arch Bridge',
            description:
              'Esplorate l’iconico Nine Arch Bridge a Ella, circondato da una vegetazione lussureggiante e vedute mozzafiato sulle colline.',
          },
          {
            type: 'Escursione a piedi',
            title: 'Little Adam’s Peak',
            description:
              'Godetevi una breve escursione panoramica al Little Adam’s Peak per vedute a 360° sull’Ella Gap e le piantagioni di tè circostanti.',
          },
          {
            type: 'Avventura',
            title: 'Zip line Flying Ravana',
            description:
              'Vivete l’emozione della tirolesa al Flying Ravana Adventure Park, con vista sul magnifico paesaggio di Ella.',
          },
          {
            type: 'Cascata',
            title: 'Cascate di Ravana',
            description:
              'Visitate le splendide cascate di Ravana, una delle cascate più famose dello Sri Lanka, situata vicino a Ella.',
          },
          {
            type: 'Sistemazione',
            title: 'Oak Ray Ella Gap Hotel',
            description: 'Pernottamento all’Oak Ray Ella Gap Hotel o simile, con colazione e cena.',
            extra: ['Hotel 4 stelle (premium)', 'Bagno privato'],
          },
        ],
      },
      {
        title: 'Safari a Yala',
        activities: [
          {
            type: 'Tour guidato',
            title: 'Parco Nazionale di Yala',
            description:
              'Yala è la casa di 44 specie di mammiferi e 215 specie di uccelli. Tra i suoi abitanti più famosi c’è una delle più alte concentrazioni di leopardi al mondo.',
          },
          {
            type: 'Tour guidato',
            title: 'Cascate di Ravana',
            description:
              'Le cascate di Ravana sono legate a miti e leggende. Si narra che il re demone Ravana, dell’epica Ramayana, abbia nascosto Sita nella grotta dietro la cascata dopo averla rapita.',
          },
        ],
      },
    ],
  },

  es: {
    title: 'Tour privado de 2 días por Sri Lanka: Ella y safari en Yala | Traslado desde el aeropuerto',
    description:
      'Descubra la fauna y el paisaje montañoso de Sri Lanka en este tour privado de 2 días que termina en el aeropuerto o en su hotel.',
    duration: '2 días',
    persons: 'Tour privado (de 1 a 20 personas)',
    tourType: 'Circuito',
    overview:
      'Viva un viaje de 2 días entre las tierras altas de Ella y la fauna de Yala. El primer día explora el Nine Arch Bridge, el Little Adam’s Peak, Flying Ravana y las cascadas de Ravana, con noche cerca de Ella Gap. El segundo día haz un safari por la mañana en el Parque Nacional de Yala y vuelva a las cascadas de Ravana antes del traslado. Este tour privado termina en el aeropuerto o en su hotel.',
    includes: PACKAGE_INCLUDES_NO_TRAIN.es,
    excludes: PACKAGE_EXCLUDES.es,
    seoIntro:
      'Combine las colinas neblinosas de Ella con un safari de leopardos en Yala en solo dos días privados: la clásica combinación de tierras altas y fauna sin un itinerario de una semana completa. El primer día explora el puente Nine Arch, Little Adam’s Peak, la tirolina opcional Flying Ravana y las cataratas de Ravana, con alojamiento con desayuno y cena cerca de Ella Gap. El segundo día baja al Parque Nacional de Yala para un safari matutino en jeep 4x4 entre elefantes, cocodrilos y, con suerte, leopardos, para después volver a visitar las cataratas de Ravana desde el lado de las tierras bajas antes de su traslado posterior. Sundown Tours coordina los horarios de entrada al safari y los miradores del tren, mientras su conductor de habla inglesa recorre la empinada carretera entre Ella y Yala en un vehículo privado con aire acondicionado y kilometraje ilimitado. El alquiler del jeep del parque y las entradas se pagan in situ, de modo que puede ampliar el safari o añadir una parada de playa en la costa sur.',
    highlights: [
      'Puente Nine Arch, Little Adam’s Peak y cataratas de Ravana en Ella en un solo día',
      'Tirolina opcional Flying Ravana con vistas panorámicas de las tierras altas',
      'Safari matutino en jeep por el Parque Nacional de Yala en busca de elefantes y hábitat de leopardos',
      'Noche con desayuno y cena en Ella Gap entre las tierras altas y la naturaleza salvaje',
      'Chofer privado con kilometraje ilimitado y opciones de traslado flexibles',
    ],
    whoIsFor:
      'Ideal para los amantes de la fauna y los fotógrafos que ya tienen planeado Ella pero desean añadir un safari de leopardos sin cuatro días de viaje adicionales. Una forma física moderada ayuda en la caminata a Little Adam’s Peak.',
    bestTimeNote:
      'Yala está en su mejor momento de febrero a julio, cuando el parque está completamente abierto. Cierre brevemente alrededor de septiembre; en ese caso sugerimos Udawalawe. Las mañanas de temporada seca mejoran la observación de leopardos y las fotos del puente Nine Arch.',
    faq: [
      {
        q: '¿El jeep del safari en Yala está incluido en el precio del circuito?',
        a: 'Su vehículo privado y conductor están incluidos. La entrada al parque de Yala y el jeep de safari registrado se pagan in situ; normalmente los organiza su conductor la mañana del segundo día.',
      },
      {
        q: '¿Podemos evitar el hotel en Ella y hacer ambos días desde la costa sur?',
        a: 'Es posible, pero agotador: espere salidas muy tempranas desde Mirissa o Galle. Recomendamos la noche incluida en Ella para disfrutar de las tierras altas sin una salida a medianoche.',
      },
      {
        q: '¿Qué ocurre si el Parque Nacional de Yala está cerrado en nuestras fechas?',
        a: 'Lo sustituimos por Udawalawe o Bundala, con excelentes avistamientos de elefantes y aves, sin cambiar la estructura del circuito. Su conductor confirmará el mejor parque al reservar.',
      },
      {
        q: '¿Cómo reservo directamente este tour privado de 2 días por Sri Lanka?',
        a: 'Envíenos sus fechas de viaje, el tamaño del grupo y la categoría de hotel que prefiere a través del formulario de reserva, WhatsApp o email. Nuestro equipo local responde con un precio claro y un plan a medida. Usted reserva directamente con nosotros, sin intermediarios.',
      },
],
    days: [
      {
        title: 'Aventura en Ella',
        activities: [
          {
            type: 'Visite panorámica',
            title: 'Nine Arch Bridge',
            description:
              'Explore el icónico Nine Arch Bridge en Ella, rodeado de exuberante vegetación y vistas impresionantes de las tierras altas.',
          },
          {
            type: 'Senderismo',
            title: 'Little Adam’s Peak',
            description:
              'Disfrute de una breve caminata panorámica hasta el Little Adam’s Peak con vistas de 360° del Ella Gap y las plantaciones de té circundantes.',
          },
          {
            type: 'Aventura',
            title: 'Tirolina Flying Ravana',
            description:
              'Viva la emoción de la tirolina en el Flying Ravana Adventure Park con vistas al espectacular paisaje de Ella.',
          },
          {
            type: 'Cascada',
            title: 'Cascada de Ravana',
            description:
              'Visite la hermosa cascada de Ravana, una de las cascadas más famosas de Sri Lanka, cerca de Ella.',
          },
          {
            type: 'Alojamiento',
            title: 'Oak Ray Ella Gap Hotel',
            description: 'Alojamiento en el Oak Ray Ella Gap Hotel o similar, con desayuno y cena.',
            extra: ['Hotel 4 estrellas (premium)', 'Baño privado'],
          },
        ],
      },
      {
        title: 'Safari en Yala',
        activities: [
          {
            type: 'Tour guiado',
            title: 'Parque Nacional de Yala',
            description:
              'Yala alberga 44 especies de mamíferos y 215 especies de aves. Entre sus residentes más famosos se encuentra una de las mayores concentraciones de leopardos del mundo.',
          },
          {
            type: 'Tour guiado',
            title: 'Cascada de Ravana',
            description:
              'La cascada de Ravana está ligada a mitos y leyendas. Se dice que el rey demonio Ravana, del Ramayana, escondió a Sita en la cueva detrás de la cascada tras secuestrarla.',
          },
        ],
      },
    ],
  },

  pl: {
 title: 'Prywatna wycieczka po Sri Lance 2 dni: Ella i safari w Yali | Transfer z lotniska',
 description:
 'Odkryj dziką przyrodę i malownicze wzgórza Sri Lanki podczas tej dwudniowej prywatnej wycieczki zakończonej na lotnisku lub w hotelu.',
 duration: '2 dni',
 persons: 'Prywatna wycieczka (od 1 do 20 osób)',
 tourType: 'Wycieczka objazdowa',
 overview:
 'Przeżyj dwudniową podróż przez wzgórza Elli i dziką przyrodę Yali. Pierwszego dnia zobaczysz Nine Arch Bridge, Little Adam’s Peak, Flying Ravana i wodospady Ravana, z noclegiem przy Ella Gap. Drugiego dnia czeka poranne safari w Parku Narodowym Yala, a potem ponownie wodospady Ravana przed dalszym transferem. Ta prywatna wycieczka kończy się na lotnisku lub w hotelu.',
 includes: PACKAGE_INCLUDES_NO_TRAIN.pl,
 excludes: PACKAGE_EXCLUDES.pl,
 seoIntro:
 'Połącz mgliste wzgórza Elli z safari na lamparty w Yali w ciągu zaledwie dwóch prywatnych dni: to klasyczne połączenie wyżyn i dzikiej przyrody bez tygodniowego planu podróży. Pierwszy dzień obejmuje most Nine Arch, Little Adam’s Peak, opcjonalną tyrolkę Flying Ravana i wodospady Ravana, z noclegiem ze śniadaniem i kolacją blisko Ella Gap. Drugi dzień prowadzi do Parku Narodowego Yala na poranne safari jeepem 4x4 wśród słoni, krokodyli i, z odpowiednią dozą szczęścia, lampartów, a następnie ponowną wizytę przy wodospadach Ravana przed dalszym transferem. Sundown Tours koordynuje godziny wejścia na safari i punkty widokowe przy torach, podczas gdy anglojęzyczny kierowca prowadzi krętymi drogami między Ellą a Yalą prywatnym klimatyzowanym pojazdem z nielimitowanym przebiegiem. Wynajem jeepa w parku i opłaty za wstęp płaci się na miejscu, dzięki czemu można wydłużyć safari lub dodać przystanek na plaży południowego wybrzeża.',
 highlights: [
 'Most Nine Arch, Little Adam’s Peak i wodospady Ravana w Elli w jeden dzień',
 'Opcjonalna tyrolka Flying Ravana z panoramicznymi widokami na wyżyny',
 'Poranne safari jeepem w Parku Narodowym Yala w poszukiwaniu słoni i siedlisk lampartów',
 'Nocleg ze śniadaniem i kolacją w Ella Gap między wyżynami a dziką przyrodą',
 'Prywatny kierowca z nielimitowanym przebiegiem i elastycznymi opcjami transferu',
 ],
 whoIsFor:
 'Idealna dla miłośników dzikiej przyrody i fotografów, którzy już planują Ellę, ale chcą dodać safari na lamparty bez czterech dodatkowych dni podróży. Umiarkowana kondycja pomaga przy wędrówce na Little Adam’s Peak.',
 bestTimeNote:
 'Yala jest najlepsza od lutego do lipca, gdy park jest w pełni otwarty. Na krótko zamyka się około września, a wtedy proponujemy Udawalawe. Poranki w sezonie suchym zwiększają szanse na zobaczenie lampartów i zrobienie zdjęć mostu Nine Arch.',
 faq: [
 {
 q: 'Czy jeep na safari w Yali jest wliczony w cenę wycieczki?',
 a: 'Prywatny pojazd i kierowca są wliczeni w cenę. Wstęp do parku Yala i jeep na safari płaci się na miejscu; zwykle organizuje je kierowca rano drugiego dnia.',
 },
 {
 q: 'Czy można pominąć nocleg w Elli i zrobić obie części z południowego wybrzeża?',
 a: 'To możliwe, ale wyczerpujące: należy liczyć się z bardzo wczesnymi wyjazdami z Mirissy lub Galle. Zalecamy nocleg w Elli, aby cieszyć się wyżynami bez wyjazdu o północy.',
 },
 {
 q: 'Co się stanie, jeśli Park Narodowy Yala będzie zamknięty w Państwa terminie?',
 a: 'Zastępujemy go parkiem Udawalawe lub Bundala, gdzie można dobrze zobaczyć słonie i ptaki, bez zmiany struktury wycieczki. Najlepszy park potwierdzimy przy rezerwacji.',
 },
      {
        q: 'Jak zarezerwować bezpośrednio tę prywatną wycieczkę objazdową po Sri Lance na 2 dni?',
        a: 'Prosimy przesłać daty podróży, liczbę osób i preferowaną kategorię hotelu przez formularz rezerwacji, WhatsApp lub mailem. Nasz lokalny zespół odpowie jasną ceną i planem na miarę. Rezerwują Państwo bezpośrednio u nas, bez pośredników.',
      },
],
 days: [
 {
 title: 'Przygoda w Elli',
 activities: [
 {
 type: 'Wizyta widokowa',
 title: 'Nine Arch Bridge',
 description:
 'Odkryj słynny most Nine Arch w Elli, otoczony bujną zielenią, z zapierającymi dech widokami na wzgórza.',
 },
 {
 type: 'Wędrówka',
 title: 'Little Adam’s Peak',
 description:
 'Wybierz się na krótką, widokową wędrówkę na Little Adam’s Peak, skąd zobaczysz panoramę Ella Gap i okolicznych plantacji herbaty.',
 },
 {
 type: 'Przygoda',
 title: 'Zjazd na linie Flying Ravana',
 description:
 'Poczuj emocje zjazdu na linie w Flying Ravana Adventure Park z widokiem na piękny krajobraz Elli.',
 },
 {
 type: 'Wodospad',
 title: 'Wodospad Ravana',
 description:
 'Odwiedź piękny wodospad Ravana, jeden z najsłynniejszych wodospadów Sri Lanki, położony niedaleko Elli.',
 },
 {
 type: 'Nocleg',
 title: 'Oak Ray Ella Gap Hotel',
 description: 'Nocleg w Oak Ray Ella Gap Hotel lub podobnym, ze śniadaniem i kolacją.',
 extra: ['Hotel czterogwiazdkowy (premium)', 'Prywatna łazienka'],
 },
 ],
 },
 {
 title: 'Safari w Yali',
 activities: [
 {
 type: 'Wycieczka z przewodnikiem',
 title: 'Park Narodowy Yala',
 description:
 'Yala jest domem dla 44 gatunków ssaków i 215 gatunków ptaków. Wśród jej najsłynniejszych mieszkańców są lamparty, a park należy do miejsc z najwyższym zagęszczeniem tych drapieżników na świecie.',
 },
 {
 type: 'Wycieczka z przewodnikiem',
 title: 'Wodospad Ravana',
 description:
 'Wodospad Ravana jest owiany mitami i legendami. Według legendy demoniczny król Ravana z epopei Ramajana ukrył Sitę w jaskini za wodospadem po jej uprowadzeniu.',
 },
 ],
 },
 ],
 },

  ru: {
    title: 'Частный тур по Шри Ланке на 2 дня: Элла и сафари в Яле | Трансфер из аэропорта',
    description:
      'Откройте для себя дикую природу и живописную горную местность Шри Ланки в этом частном туре на 2 дня, завершающемся в аэропорту или в вашем отеле.',
    duration: '2 дня',
    persons: 'Частный тур (от 1 до 20 человек)',
    tourType: 'Обзорный тур',
    overview:
      'Совершите путешествие на 2 дня по холмам Эллы и дикой природе Ялы. В первый день вы увидите мост Девяти Арок, Малый пик Адама, Flying Ravana и водопады Равана и переночуете у Элла Гэп. На второй день вас ждёт утреннее сафари в национальном парке Яла, затем снова водопад Равана перед трансфером. Этот частный тур завершается в аэропорту или в вашем отеле.',
    includes: PACKAGE_INCLUDES_NO_TRAIN.ru,
    excludes: PACKAGE_EXCLUDES.ru,
    seoIntro:
      'Совместите туманные гряды Эллы с сафари на леопардов в Яле всего за два частных дня: это классическое сочетание горной страны и дикой природы без недельного маршрута. Первый день включает мост Девяти Арок, Малый пик Адама, опциональный зиплайн Flying Ravana и водопады Равана, с проживанием с завтраком и ужином рядом с Элла Гэп. Второй день ведёт в национальный парк Яла для утреннего джип сафари 4x4 среди слонов, крокодилов и, при удаче, леопардов, а затем повторное посещение водопадов Равана со стороны низменности перед вашим дальнейшим трансфером. Sundown Tours согласовывает время входа на сафари и смотровые точки поезда, пока ваш англоговорящий водитель ведёт машину по крутой дороге между Эллой и Ялой в частном кондиционированном автомобиле с неограниченным пробегом. Аренда джипа в парке и входные билеты оплачиваются на месте, что позволяет продлить сафари или добавить остановку на пляже южного побережья.',
    highlights: [
      'Мост Девяти Арок, Малый пик Адама и водопады Равана в Элле за один день',
      'Опциональный зиплайн Flying Ravana с панорамными видами горной страны',
      'Утреннее джип сафари в национальном парке Яла в поисках слонов и мест обитания леопардов',
      'Ночь с завтраком и ужином в Элла Гэп между горной страной и дикой природой',
      'Частный шофёр с неограниченным пробегом и гибкими вариантами трансфера',
    ],
    whoIsFor:
      'Идеально для любителей дикой природы и фотографов, которые уже планируют посетить Эллу, но хотят добавить сафари на леопардов без четырёх дополнительных дней путешествия. Умеренная физическая форма пригодится для прогулки на Малый пик Адама.',
    bestTimeNote:
      'Яла лучше всего с февраля по июль, когда парк полностью открыт; он закрывается на короткое время около сентября, и в этом случае мы предлагаем Удавалаве. Утра в сухой сезон улучшают шансы увидеть леопардов и сделать фото у моста Девяти Арок.',
    faq: [
      {
        q: 'Включён ли джип для сафари в Яле в стоимость тура?',
        a: 'Ваш частный автомобиль и водитель включены. Входной билет в парк Яла и зарегистрированный сафари джип оплачиваются на месте, обычно их организует ваш водитель утром второго дня.',
      },
      {
        q: 'Можем ли мы пропустить отель в Элле и провести оба дня с южного побережья?',
        a: 'Это возможно, но утомительно: ожидайте очень раннего выезда из Мириссы или Галле. Мы рекомендуем включённую ночёвку в Элле, чтобы вы наслаждались горной страной без выезда в полночь.',
      },
      {
        q: 'Что произойдёт, если национальный парк Яла закрыт на наши даты?',
        a: 'Мы заменяем его на Удавалаве или Бундала с хорошими шансами увидеть слонов и птиц, без изменения структуры тура. Ваш водитель подтвердит лучший парк при бронировании.',
      },
      {
        q: 'Как забронировать напрямую этот частный тур по Шри Ланке на 2 дня?',
        a: 'Отправьте даты поездки, число путешественников и желаемую категорию отелей через форму бронирования, WhatsApp или по электронной почте. Наша местная команда ответит с понятной ценой и маршрутом под вас. Вы бронируете напрямую у нас, без посредников.',
      },
],
    days: [
      {
        title: 'Приключение в Элле',
        activities: [
          {
            type: 'Живописная остановка',
            title: 'мост Девяти Арок',
            description:
              'Исследуйте знаменитый мост Девяти Арок в Элле, окружённый пышной зеленью и захватывающими видами на горную местность.',
          },
          {
            type: 'Пеший поход',
            title: 'Малый пик Адама',
            description:
              'Прогуляйтесь в короткий живописный поход к Малому пику Адама ради панорамных видов на Элла Гэп и окружающие чайные плантации.',
          },
          {
            type: 'Приключение',
            title: 'Зиплайн Flying Ravana',
            description:
              'Испытайте азарт зиплайна в парке приключений Flying Ravana с видом на потрясающий ландшафт Эллы.',
          },
          {
            type: 'Водопад',
            title: 'Водопад Равана',
            description:
              'Посетите прекрасный водопад Равана, один из самых знаменитых водопадов Шри Ланки, расположенный рядом с Эллой.',
          },
          {
            type: 'Проживание',
            title: 'Oak Ray Элла Гэп Hotel',
            description: 'Проживание в Oak Ray Элла Гэп Hotel или подобном отеле с завтраком и ужином.',
            extra: ['Отель 4 звезды (премиум)', 'Собственная ванная комната'],
          },
        ],
      },
      {
        title: 'Сафари в Яле',
        activities: [
          {
            type: 'Экскурсия с гидом',
            title: 'Национальный парк Яла',
            description:
              'В парке Яла обитают 44 вида млекопитающих и 215 видов птиц. Среди самых известных обитателей самая большая в мире концентрация леопардов.',
          },
          {
            type: 'Экскурсия с гидом',
            title: 'Водопад Равана',
            description:
              'Водопад Равана окружён мифами и легендами. Считается, что демонический царь Равана из эпоса «Рамаяна» прятал Ситу в пещере за водопадом после того, как похитил её.',
          },
        ],
      },
    ],
  },
  nl: {
    title: 'Privétour van 2 dagen door Sri Lanka: Ella en safari in Yala | Transfer naar de luchthaven',
    description:
      'Ontdek de wilde dieren en het heuvelland van Sri Lanka tijdens deze privétour van 2 dagen, die eindigt op de luchthaven of bij uw hotel.',
    duration: '2 dagen',
    persons: 'Privétour (1 tot 20 personen)',
    tourType: 'Rondreis',
    overview:
      'Beleef een reis van 2 dagen door het heuvelland van Ella en de wilde dieren van Yala. Op de eerste dag verkent u de Nine Arch Bridge, Little Adam’s Peak, Flying Ravana en Ravana Falls, en overnacht u bij Ella Gap. Op de tweede dag maakt u een ochtendsafari in Nationaal Park Yala en bezoekt u daarna opnieuw Ravana Falls, vóór de verdere transfer. Deze privétour eindigt op de luchthaven of bij uw hotel.',
    includes: PACKAGE_INCLUDES_NO_TRAIN.nl,
    excludes: PACKAGE_EXCLUDES.nl,
    seoIntro:
      'Combineer de nevelige bergkammen van Ella met een luipaardensafari in Yala in slechts twee privédagen: de klassieke combinatie van heuvelland en wilde dieren, zonder een programma van een volle week. Op de eerste dag verkent u de Nine Arch Bridge, Little Adam’s Peak, de optionele tokkelbaan van Flying Ravana en Ravana Falls, met een overnachting inclusief ontbijt en avondeten bij Ella Gap. Op de tweede dag daalt u af naar Nationaal Park Yala voor een ochtendlijke jeepsafari met een 4x4, tussen olifanten en krokodillen, en met wat geluk ook luipaarden. Daarna bezoekt u Ravana Falls opnieuw, vanaf de kant van het laagland, vóór uw verdere transfer. Sundown Tours stemt de toegangstijden van de safari en de uitzichtpunten bij de trein op elkaar af, terwijl uw Engelssprekende chauffeur de steile weg van Ella naar Yala rijdt in een privévoertuig met airconditioning en een onbeperkt aantal kilometers. De huur van de jeep in het park en de entreegelden betaalt u ter plaatse. U kunt de safari verlengen of na afloop nog een strandstop aan de zuidkust toevoegen.',
    highlights: [
      'Nine Arch Bridge, Little Adam’s Peak en Ravana Falls in Ella op één dag',
      'Optionele tokkelbaan van Flying Ravana met panoramisch uitzicht over het heuvelland',
      'Ochtendlijke jeepsafari in Nationaal Park Yala, op zoek naar olifanten en het leefgebied van luipaarden',
      'Overnachting inclusief ontbijt en avondeten bij Ella Gap, tussen het hoogland en het wildgebied',
      'Privéchauffeur met een onbeperkt aantal kilometers en een transfer naar de luchthaven of het hotel',
    ],
    whoIsFor:
      'Geschikt als u van wilde dieren houdt of graag fotografeert. U wilt Ella al bezoeken en een luipaardensafari toevoegen zonder vier extra reisdagen. Een redelijke conditie helpt bij de wandeling naar Little Adam’s Peak.',
    bestTimeNote:
      'Yala is op zijn best van februari tot juli, wanneer het park volledig open is. Rond september sluit het kort. Dan stellen wij Udawalawe voor. Ochtenden in het droge seizoen maken het gemakkelijker om luipaarden te zien en de Nine Arch Bridge te fotograferen.',
    faq: [
      {
        q: 'Is de safarijeep voor Yala inbegrepen in de prijs van de tour?',
        a: 'Uw privévoertuig en chauffeur zijn inbegrepen. De toegang tot Nationaal Park Yala en de geregistreerde safarijeep betaalt u ter plaatse. Meestal regelt uw chauffeur dit op de ochtend van dag 2.',
      },
      {
        q: 'Kunnen wij het hotel in Ella overslaan en beide dagen vanaf de zuidkust doen?',
        a: 'Dat kan, maar het is vermoeiend. Reken op een zeer vroege start vanuit Mirissa of Galle. Wij raden de inbegrepen overnachting in Ella aan, zodat u van het heuvelland geniet zonder om middernacht te vertrekken.',
      },
      {
        q: 'Wat gebeurt er als Nationaal Park Yala op onze data gesloten is?',
        a: 'Wij vervangen het park door Udawalawe of Bundala, met goede kans op olifanten en vogels, zonder de opbouw van de reis te wijzigen. Uw chauffeur bevestigt bij de boeking welk park het meest geschikt is.',
      },
      {
        q: 'Hoe boek ik deze privérondreis van 2 dagen door Sri Lanka rechtstreeks?',
        a: 'Stuur uw reisdata, groepsgrootte en gewenste hotelcategorie via het boekingsformulier, WhatsApp of per mail. Ons lokale team antwoordt met een duidelijke prijs en een plan op maat. U boekt rechtstreeks bij ons, zonder tussenpersonen.',
      },
],
    days: [
      {
        title: 'Avontuur in Ella',
        activities: [
          {
            type: 'Uitzichtbezoek',
            title: 'Nine Arch Bridge',
            description:
              'Ontdek de beroemde Nine Arch Bridge in Ella, omgeven door weelderig groen en indrukwekkende uitzichten over het heuvelland.',
          },
          {
            type: 'Wandeling',
            title: 'Little Adam’s Peak',
            description:
              'Maak een korte, mooie wandeling naar Little Adam’s Peak, met panoramisch uitzicht op Ella Gap en de omliggende theeplantages.',
          },
          {
            type: 'Avontuur',
            title: 'Tokkelbaan van Flying Ravana',
            description:
              'Probeer de spannende tokkelbaan in Flying Ravana Adventure Park, met uitzicht over het prachtige landschap van Ella.',
          },
          {
            type: 'Watervalbezoek',
            title: 'Ravana Falls',
            description:
              'Bezoek de mooie Ravana Falls, een van de bekendste watervallen van Sri Lanka, vlak bij Ella.',
          },
          {
            type: 'Overnachting',
            title: 'Oak Ray Ella Gap Hotel',
            description: 'Overnachting in het Oak Ray Ella Gap Hotel of vergelijkbaar, inclusief ontbijt en avondeten.',
            extra: ['Hotel met 4 sterren (premium)', 'Eigen badkamer'],
          },
        ],
      },
      {
        title: 'Safari in Yala',
        activities: [
          {
            type: 'Rondleiding',
            title: 'Nationaal Park Yala',
            description:
              'In Yala leven 44 soorten zoogdieren en 215 vogelsoorten. Het park heeft bovendien een van de hoogste luipaarddichtheden ter wereld.',
          },
          {
            type: 'Rondleiding',
            title: 'Ravana Falls',
            description:
              'Ravana Falls is verweven met mythen en volksverhalen. Volgens de overlevering verborg de demonkoning Ravana uit het epos Ramayana Sita in de grot achter de waterval, nadat hij haar had ontvoerd.',
          },
        ],
      },
    ],
  },

  ja: {
    title: '2日間 スリランカ貸切ツアー：エッラとヤーラのサファリ | 空港まで送迎',
    description: 'スリランカの野生動物と美しい高原地帯を巡り、空港またはホテルで終わる、2日間の貸切ツアーです。',
    duration: '2日間',
    persons: '貸切ツアー（1名から20名）',
    tourType: '周遊ツアー',
    overview:
      'エッラの高原地帯とヤーラの野生動物を巡る、2日間の旅です。\n\n1日目は、ナインアーチブリッジ、リトル・アダムスピーク、フライング・ラーヴァナ、ラーヴァナの滝を探検し、エッラ・ギャップの近くに宿泊します。\n\n2日目は、ヤーラ国立公園で朝のジープサファリを楽しみ、その後、再びラーヴァナの滝を訪ねてから、次の目的地へ移動します。\n\n貸切ツアーは、空港またはホテルで終わります。',
    includes: PACKAGE_INCLUDES_NO_TRAIN.ja,
    excludes: PACKAGE_EXCLUDES.ja,
    seoIntro:
      'エッラの霧の尾根と、ヤーラのヒョウのサファリを、2日間の貸切で組み合わせます。1週間かけずに、高原地帯と野生動物を楽しむ、定番の組み合わせです。1日目は、ナインアーチブリッジ、リトル・アダムスピーク、オプションのフライング・ラーヴァナのジップライン、ラーヴァナの滝を巡り、エッラ・ギャップ近くに2食付きで宿泊します。2日目は、ヤーラ国立公園へ下り、朝の4x4ジープサファリで、ゾウ、ワニ、運がよければヒョウを探し、低地側から再びラーヴァナの滝を訪ねてから、次の目的地へ向かいます。Sundown Toursは、サファリの入園時間と列車の撮影スポットを調整し、英語を話すドライバーが、エアコン付きで走行距離無制限の専用車で、エッラからヤーラへの急な道を走ります。ジープの手配と入園料は現地払いなので、サファリを延長したり、南海岸でビーチに降りたりもできます。',
    highlights: [
      'エッラのナインアーチブリッジ、リトル・アダムスピーク、ラーヴァナの滝を1日で',
      'オプションのフライング・ラーヴァナのジップラインで、高原のパノラマを楽しむ',
      'ヤーラ国立公園の朝のジープサファリで、ゾウとヒョウの生息地を巡る',
      '高原と野生動物の地域の間にある、エッラ・ギャップのホテルで、2食付きの1泊',
      '走行距離無制限の専用ドライバー付きで、降車場所も自由に選べます',
    ],
    whoIsFor:
      'すでにエッラを計画していて、移動日を4日増やさずにヒョウのサファリを加えたい、野生動物の愛好家や写真家に最適です。リトル・アダムスピークの歩きには、ほどよい体力が必要です。',
    bestTimeNote:
      'ヤーラは、公園が全面開放される2月から7月が最適です。9月ごろに一時閉鎖されるため、その場合はウダワラウェをご提案します。乾季の朝は、ヒョウが見つかりやすく、ナインアーチブリッジの撮影にも向いています。',
    faq: [
      {
        q: 'ヤーラのサファリジープは、ツアー料金に含まれますか？',
        a: '専用車とドライバーが含まれます。ヤーラの入園料と、登録されたサファリジープは現地でお支払いいただき、通常は、2日目の朝にドライバーが手配します。',
      },
      {
        q: 'エッラのホテルに泊まらず、南海岸から2日間とも回れますか？',
        a: '可能ですが、疲れます。ミリッサやゴールからは、非常に早い出発になります。真夜中の出発を避けて、高原を楽しむために、含まれているエッラの宿泊をおすすめします。',
      },
      {
        q: 'ヤーラ国立公園が、日程中に閉鎖されている場合はどうなりますか？',
        a: 'ウダワラウェまたはブンダラに変更し、ゾウと野鳥を楽しみます。ツアーの構成は変わりません。ご予約の際に、ドライバーが最適な公園を確認します。',
      },
      {
        q: 'この2日間のスリランカ貸切ツアーを、直接予約するにはどうすればよいですか？',
        a: '予約フォーム、WhatsApp、メールで、旅行日程、人数、ご希望のホテルのクラスをお送りください。現地チームが、明確な料金とオーダーメイドのプランをお返事します。仲介業者なしで、当社に直接ご予約いただけます。',
      },
    ],
    days: [
      {
        title: 'エッラの冒険',
        activities: [
          {
            type: '景色のよい訪問',
            title: 'ナインアーチブリッジ',
            description:
              'エッラの緑と高原の絶景に囲まれた、有名なナインアーチブリッジを探検します。',
          },
          {
            type: 'ハイキング',
            title: 'リトル・アダムスピーク',
            description:
              'リトル・アダムスピークへの短い景色のよいハイキングで、エッラ・ギャップと茶畑のパノラマを楽しみます。',
          },
          {
            type: 'アドベンチャー',
            title: 'フライング・ラーヴァナのジップライン',
            description:
              'エッラの絶景を見下ろす、フライング・ラーヴァナ・アドベンチャーパークで、スリル満点のジップラインを体験します。',
          },
          {
            type: '滝の訪問',
            title: 'ラーヴァナの滝',
            description:
              'エッラ近くにある、スリランカで最も有名な滝の一つ、美しいラーヴァナの滝を訪ねます。',
          },
          {
            type: '宿泊',
            title: 'オーク・レイ・エッラ・ギャップ・ホテル',
            description:
              'オーク・レイ・エッラ・ギャップ・ホテル（または同等のホテル）に宿泊。2食付き。',
            extra: ['4つ星ホテル（プレミアム）', '専用バスルーム'],
          },
        ],
      },
      {
        title: 'ヤーラのサファリ',
        activities: [
          {
            type: 'ガイド付きツアー',
            title: 'ヤーラ国立公園',
            description:
              'ヤーラには、44種の哺乳類と215種の鳥がすんでいます。有名な住民には、世界で最も密度の高いヒョウの生息数があります。',
          },
          {
            type: 'ガイド付きツアー',
            title: 'ラーヴァナの滝',
            description:
              'ラーヴァナの滝は、神話と民話に深く根づいています。ラーマーヤナの悪魔の王ラーヴァナが、シータをさらい、滝の裏の洞窟に隠したと信じられています。',
          },
        ],
      },
    ],
  },
  zh: {
    title: '2天斯里蘭卡專屬包車之旅：艾拉與亞拉野生動物遊｜終點機場',
    description: '在這趟2天專屬行程中，探索斯里蘭卡的野生動物與風景高地，終點為機場或您的飯店。',
    duration: '2天',
    persons: '專屬行程（1至20位）',
    tourType: '環島行程',
    overview:
      '體驗2天的艾拉高地與亞拉野生動物之旅。第一天探索九孔橋、小亞當峰、飛行羅波那與羅波那瀑布，並夜宿艾拉隘口附近。第二天在亞拉國家公園進行早晨吉普車野生動物遊，之後再次造訪羅波那瀑布，然後前往下一個接送地點。這趟專屬行程結束於機場或您的飯店。',
    includes: PACKAGE_INCLUDES_NO_TRAIN.zh,
    excludes: PACKAGE_EXCLUDES.zh,
    seoIntro:
      '只要兩天專屬行程，就能把艾拉雲霧繚繞的山脊與亞拉的豹野生動物遊結合，是高地與野生動物的經典組合，不必安排整整一週。第一天探索九孔橋、小亞當峰、選擇性的飛行羅波那高空滑索與羅波那瀑布，並住宿於艾拉隘口附近，含早餐與晚餐。第二天下山前往亞拉國家公園，進行早晨4x4吉普車野生動物遊，尋找大象、鱷魚，運氣好的話還能看到豹，然後從低地一側再次造訪羅波那瀑布，接著前往下一個接送地點。Sundown Tours會配合野生動物遊進場時間與火車觀景點，您的英語司機則在有空調的專屬車輛中，負責陡峭的艾拉至亞拉公路，里程不限。公園吉普車租用與門票在當地支付，讓您可以延長野生動物遊，或在南部海岸加入海灘落腳點。',
    highlights: [
      '一天內遊覽艾拉九孔橋、小亞當峰與羅波那瀑布',
      '選擇性的飛行羅波那高空滑索，欣賞高地全景',
      '亞拉國家公園早晨吉普車野生動物遊，尋找大象與豹的棲息地',
      '夜宿艾拉隘口飯店，介於高地與野生動物國度之間，含早餐與晚餐',
      '專屬司機，里程不限，並可彈性安排下車地點',
    ],
    whoIsFor: '最適合已經計畫前往艾拉、但想加入豹野生動物遊、又不想多花四天車程的野生動物愛好者與攝影師。小亞當峰步行需要中等體能。',
    bestTimeNote: '亞拉最佳季節為2月至7月，園區完全開放；9月前後會短暫關閉，屆時我們建議改去烏達瓦拉韋。乾季的早晨更容易發現豹，也更適合拍攝九孔橋。',
    faq: [
      {
        q: '價格包含亞拉野生動物遊吉普車嗎？',
        a: '包含專屬車輛與司機。亞拉公園門票與登記的野生動物遊吉普車在當地支付，通常由您的司機在第2天早上代為安排。',
      },
      {
        q: '可以不住艾拉的飯店，兩天都從南部海岸出發嗎？',
        a: '可以，但會很累，您需要很早從米瑞莎或加勒出發。我們建議選擇包含的艾拉過夜，讓您悠閒享受高地，不必半夜出發。',
      },
      {
        q: '如果亞拉國家公園在我們的日期關閉怎麼辦？',
        a: '我們會改去烏達瓦拉韋或本達拉，那裡有大量的大象與鳥類，行程架構不變。預訂時，您的司機會確認最佳園區。',
      },
      {
        q: '要如何直接預訂這個2天斯里蘭卡專屬包車行程？',
        a: '請透過預訂表單、WhatsApp或電子郵件，告訴我們您的旅行日期、人數與偏好的飯店等級。我們的當地團隊會回覆明確的價格與量身規劃的行程，您直接向我們預訂，沒有中間商。',
      },
    ],
    days: [
      {
        title: '艾拉冒險',
        activities: [
          {
            type: '風景參訪',
            title: '九孔橋',
            description: '探索艾拉的代表性九孔橋，四周是蒼翠綠意與令人屏息的高地景色。',
          },
          {
            type: '健行',
            title: '小亞當峰',
            description: '輕鬆健行前往小亞當峰，欣賞艾拉隘口與周圍茶園的全景。',
          },
          {
            type: '冒險',
            title: '飛行羅波那高空滑索',
            description: '在飛行羅波那冒險公園體驗刺激的高空滑索，俯瞰壯麗的艾拉風景。',
          },
          {
            type: '瀑布參觀',
            title: '羅波那瀑布',
            description: '參觀美麗的羅波那瀑布，這是斯里蘭卡最著名的瀑布之一，位於艾拉附近。',
          },
          {
            type: '住宿',
            title: 'Oak Ray Ella Gap Hotel',
            description: '入住Oak Ray Ella Gap Hotel或同等級飯店，含早餐與晚餐',
            extra: ['4星級飯店（高級）', '私人浴室'],
          },
        ],
      },
      {
        title: '亞拉野生動物遊',
        activities: [
          {
            type: '導覽行程',
            title: '亞拉國家公園',
            description: '亞拉棲息著44種哺乳動物與215種鳥類，較著名的居民包括世界上密度最高的豹群。',
          },
          {
            type: '導覽行程',
            title: '羅波那瀑布',
            description: '羅波那瀑布深植於神話與民間傳說。相傳魔王羅波那在史詩《羅摩衍那》中綁架悉多後，把她藏在瀑布後方的洞穴裡。',
          },
        ],
      },
    ],
  },
};
