import type { TourContent } from './localize';
import { PACKAGE_EXCLUDES, PACKAGE_INCLUDES_TRAIN_NANU_OYA_HALI_ELA } from './package-inclusions';

/**
 * 5 day Sri Lanka round tour (id: tour5).
 * English is the full BaseTour; locale overlays are authored separately.
 */
export const TOUR5: TourContent = {
  en: {
    title: '5 Day Sri Lanka Private Tour: Sigiriya, Kandy, Tea Country and Ella',
    description:
      '5 day private Sri Lanka tour with driver: Sigiriya, Kandy, tea country, Ella, Udawalawe safari and the south west coast. Book direct, free quote.',
    duration: '5 Days',
    persons: '1 to 20 Persons',
    filecode: '5-day-sri-lanka-tour',
    overview: `Discover the highlights of Sri Lanka in this perfectly balanced 5 day private round tour. 
  Travel through the Cultural Triangle, explore Sigiriya Rock Fortress, experience Kandy’s sacred Temple of the Tooth Relic, journey through the misty tea plantations of Nuwara Eliya, enjoy an exciting Udawalawe National Park safari, and unwind along the beautiful South West Coast. 
  With private transportation, experienced English speaking driver guide, and comfortable accommodation options, this tour offers the ideal combination of culture, nature, wildlife and relaxation perfect for couples, families and small groups.`,
    tourType: 'Round Tour',
    itinerary: [
      {
        day: 1,
        title: 'Airport to Sigiriya: Elephants and Safari Adventure',
        activities: [
          {
            type: 'Arrival',
            title: { title: 'Airport Pickup', icon: 'fa-plane', color: '#2c3e50' },
            description:
              'Meet your professional driver guide at Bandaranaike International Airport and begin your private Sri Lanka journey heading towards the Cultural Triangle.',
          },
          {
            type: 'Wildlife Experience',
            title: { title: 'Pinnawala Elephant Orphanage', icon: 'fa-paw', color: '#27ae60' },
            description:
              'Visit Pinnawala Elephant Orphanage, a renowned sanctuary caring for rescued and orphaned elephants. Observe elephants up close and, depending on timing, witness their memorable river bathing session.',
            image: 'assets/img/5daysTours/7.jpg',
          },
          {
            type: 'Safari',
            title: { title: 'Minneriya National Park Safari', icon: 'fa-leaf', color: '#8e44ad' },
            description:
              'Enjoy a thrilling 4x4 jeep safari in Minneriya National Park, famous for “The Gathering,” one of Asia’s largest wild elephant congregations. Spot elephants, deer, buffalo and diverse bird species.',
            image: 'assets/img/5daysTours/24.jpg',
          },
          {
            type: 'Accommodation',
            title: { title: 'Kassapa Lions Rock, 4 star hotel', icon: 'fa-hotel', color: '#16a085' },
            description: 'Overnight stay at Kassapa Lions Rock, 4 star hotel (or similar).',
            image: 'assets/img/5daysTours/c.jpg',
            extra: ['Breakfast and Dinner Included'],
          },
        ],
      },
      {
        day: 2,
        title: 'Sigiriya to Kandy, Cultural Heritage',
        activities: [
          {
            type: 'Guided tour',
            title: { title: 'Sigiriya Rock Fortress', icon: 'fa-mountain', color: '#e74c3c' },
            description:
              'Climb the UNESCO listed Sigiriya Lion Rock Fortress, a 5th century royal palace rising dramatically above the jungle plains. Explore ancient frescoes, the Mirror Wall and panoramic summit views.',
            image: 'assets/img/5daysTours/c8dyxgodivrwf4hxzziq.jpg',
          },
          {
            type: 'Guided tour',
            title: { title: 'Temple of the Sacred Tooth Relic', icon: 'fa-place-of-worship', color: '#2980b9' },
            description:
              'Visit Sri Dalada Maligawa in Kandy, one of the most sacred Buddhist temples in the world. Witness traditional rituals and admire the temple’s beautiful Kandyan architecture.',
            image: 'assets/img/5daysTours/4.jpg',
          },
          {
            type: 'Cultural Experience',
            title: { title: 'Kandy Cultural Dance Show', icon: 'fa-theater-masks', color: '#e74c3c' },
            description:
              'Enjoy an evening cultural dance performance featuring traditional Kandyan drumming, fire walking and vibrant costumes that showcase Sri Lanka’s rich artistic heritage.',
            image: 'assets/img/5daysTours/fifyrnqt5tvouhpgh6kk.jpg',
          },
          {
            type: 'Accommodation',
            title: { title: 'Thilanka Hotel Kandy, 4 star hotel', icon: 'fa-hotel', color: '#16a085' },
            description: 'Overnight stay at Thilanka Hotel Kandy, 4 star hotel (or similar).',
            image: 'assets/img/5daysTours/25.jpg',
            extra: ['Breakfast and Dinner Included', '4 Star Hotel'],
          },
        ],
      },
      {
        day: 3,
        title: 'Kandy to Nuwara Eliya, Scenic Tea Country',
        activities: [
          {
            type: 'Nature',
            title: { title: 'Royal Botanical Gardens Peradeniya', icon: 'fa-tree', color: '#16a085' },
            description:
              'Explore one of Asia’s finest botanical gardens featuring exotic orchids, towering palm avenues, medicinal plants and beautifully landscaped grounds along the Mahaweli River.',
            image: 'assets/img/5daysTours/26.jpg',
          },
          {
            type: 'Nature',
            title: { title: 'Ramboda Waterfall', icon: 'fa-water', color: '#3498db' },
            description:
              'Stop at Ramboda Falls, one of Sri Lanka’s tallest waterfalls, surrounded by scenic tea estates and cool mountain air.',
            image: 'assets/img/5daysTours/27.jpg',
          },
          {
            type: 'Tea Experience',
            title: { title: 'Tea Factory and Plantation Visit', icon: 'fa-mug-hot', color: '#8B4513' },
            description:
              'Discover how world famous Ceylon tea is produced from leaf to cup. Walk through lush tea plantations and enjoy a fresh tea tasting session in Sri Lanka’s hill country.',
            image: 'assets/img/5daysTours/28.png',
          },
          {
            type: 'Accommodation',
            title: { title: 'Hotel Yara Nuwara Eliya', icon: 'fa-hotel', color: '#16a085' },
            description: 'Overnight stay at Yara Nuwara Eliya (or similar).',
            image: 'assets/img/5daysTours/29.jpg',
            extra: ['Breakfast and Dinner Included', '4 Star Hotel'],
          },
        ],
      },
      {
        day: 4,
        title: 'Nuwara Eliya to Ella, Mountain Scenery',
        activities: [
          {
            type: 'Train Ride',
            title: { title: 'Scenic Train Ride, Nanu Oya to Hali Ela', icon: 'fa-train', color: '#33138b' },
            description:
              'Board the train at Nanu Oya and ride past tea plantations, misty mountains and tunnels, through Ella and over the Nine Arch Bridge, to Hali Ela. Your driver meets you at Hali Ela. The train ticket is included, subject to availability.',
            image: 'assets/img/5daysTours/6.jpg',
          },
          {
            type: 'Guided tour',
            title: { title: 'Nine Arch Bridge', icon: 'fa-bridge', color: '#c0392b' },
            description:
              'The majestic Nine Arch Bridge between Ella and Demodara station is one of the great engineering marvels of the early 20th century.',
            image: 'assets/img/5daysTours/5.jpg',
          },
          {
            type: 'Guided tour',
            title: { title: "Little Adam's Peak", icon: 'fa-mountain', color: '#8e44ad' },
            description:
              'Little Adam’s Peak stands about 1,141 m high, and the hike from the entrance takes around 30 to 45 minutes. The views from the summit are incredible, and the 360 degree panorama with clouds rolling in is a treat to watch.',
            image: 'assets/img/5daysTours/9.jpg',
          },
          {
            type: 'Accommodation',
            title: { title: 'Oak Ray Ella Gap Hotel', icon: 'fa-hotel', color: '#27ae60' },
            description: 'Accommodation at Oak Ray Ella Gap Hotel or similar, half board',
            image: 'assets/img/5daysTours/30.jpg',
            extra: ['Hotel 4 stars (Premium)', 'Private bathroom'],
          },
        ],
      },
      {
        day: 5,
        title: 'Ella to Udawalawe Safari and South West Coast',
        activities: [
          {
            type: 'Waterfall',
            title: { title: 'Ravana Falls', icon: 'fa-water', color: '#3498db' },
            description:
              'Stop at Ravana Falls, one of Sri Lanka’s most picturesque waterfalls located along the Ella to Wellawaya road.',
            image: 'assets/img/5daysTours/n0oxsxmicxgleixkq2rx.jpg',
          },
          {
            type: 'Safari',
            title: { title: 'Udawalawe National Park Safari', icon: 'fa-paw', color: '#27ae60' },
            description:
              'Take a jeep safari in Udawalawe National Park, one of the best places in Sri Lanka to see wild elephants all year round, along with buffalo, crocodiles and many birds. Jeep hire and park entrance are paid on site.',
            image: 'assets/img/5daysTours/xj7qybc2bk5bwnxdkubp.jpg',
          },
          {
            type: 'Conservation',
            title: { title: 'Sea Turtle Conservation Project', icon: 'fa-water', color: '#2980b9' },
            description:
              'Visit a sea turtle conservation center along the south coast and learn about marine wildlife protection, hatchery programs and rehabilitation efforts.',
            image: 'assets/img/5daysTours/31.jpg',
          },
        ],
      },
    ],
    includes: PACKAGE_INCLUDES_TRAIN_NANU_OYA_HALI_ELA.en,
    excludes: PACKAGE_EXCLUDES.en,
    seoIntro:
      'Five days unlock Sri Lanka\'s cultural triangle, hill country and wildlife corridor in a single private journey. From Pinnawala elephants and Minneriya gatherings near Sigiriya to the Lion Rock ascent, Kandy\'s Tooth Relic ceremonies, Nuwara Eliya tea estates and an Udawalawe jeep safari, this Sundown Tours route balances UNESCO heritage with hands on experiences. Your chauffeur guide handles the winding mountain roads and early safari starts while you travel in an air conditioned vehicle with unlimited mileage. Accommodation is arranged in selected 4 star hotels on half board; we keep entrance fees separate so you control optional stops. Perfect for couples and families who want more depth than a four day sampler without committing to a full week.',
    highlights: [
      'Sigiriya Rock Fortress, Minneriya elephant safari and Cultural Triangle highlights',
      'Kandy Temple of the Tooth, spice gardens and traditional dance performance',
      'Nanu Oya to Hali Ela train ride, Nuwara Eliya tea country and Ramboda Falls',
      'Udawalawe National Park jeep safari and turtle conservation visit',
      'Flexible private transport with English speaking driver guide and unlimited mileage',
    ],
    whoIsFor:
      'Ideal for first time visitors, families and couples who want culture, hill country and wildlife in five days. Sigiriya involves a steep climb, so moderate fitness helps; Pidurangala or a lighter route can replace it on request.',
    bestTimeNote:
      'Year round. The Cultural Triangle suits May to September best, while the hill country and the southwest coast are driest from December to April. We choose safari parks by season and by where elephants are gathering.',
    faq: [
      {
        q: 'Is hotel accommodation included in the 5 day tour price?',
        a: 'Yes. Selected 4 Star hotels with daily breakfast and dinner (Half Board) are included in the package.',
      },
      {
        q: 'Which safari parks do we visit on this tour?',
        a: 'Two. Day 1 is Minneriya or Kaudulla, depending on where the elephants are gathering. Day 5 is Udawalawe National Park. Jeep hire and park entrance are paid on site.',
      },
      {
        q: 'How much driving is involved between Sigiriya, Kandy and the south coast?',
        a: 'Expect 3 to 5 hours on the longest transfer days. We break journeys with spice gardens, viewpoints and meal stops so the pace stays comfortable for families and seniors.',
      },
      {
        q: 'How do I book this 5 day Sri Lanka private tour directly?',
        a: 'Send your travel dates, group size and preferred hotel level through the booking form, WhatsApp or email. Our local team replies with a clear price and a tailor made plan, and you book directly with us, with no middlemen.',
      },
],
  },
  de: {
    title: '5 Tage Sri Lanka Privatrundreise | Kulturerbe, Hügelland und Wildlife Safari',
    description:
      '5 Tage Sri Lanka Privatrundreise mit Fahrer: Sigiriya, Kandy, Teeland, Ella, Udawalawe Safari und Südwestküste. Direkt buchen, kostenloses Angebot.',
    duration: '5 Tage',
    persons: '1 bis 20 Personen',
    tourType: 'Rundreise',
    overview:
      'Erleben Sie die Highlights Sri Lankas auf dieser ausgewogenen Privatrundreise über 5 Tage. Reisen Sie durch das Kulturdreieck, erkunden Sie die Felsenfestung Sigiriya, besuchen Sie den heiligen Zahntempel in Kandy, fahren Sie durch die nebligen Teeplantagen von Nuwara Eliya, erleben Sie eine spannende Safari im Udawalawe Nationalpark und entspannen Sie an der wunderschönen Südwestküste. Mit privatem Transport, einem erfahrenen englischsprachigen Fahrer und komfortablen Unterkünften bietet diese Reise die ideale Mischung aus Kultur, Natur, Tierwelt und Erholung, perfekt für Paare, Familien und kleine Gruppen.',
    includes: PACKAGE_INCLUDES_TRAIN_NANU_OYA_HALI_ELA.de,
    excludes: PACKAGE_EXCLUDES.de,
    seoIntro:
      'Fünf Tage erschließen Sri Lankas Kulturdreieck, das Hügelland und den Wildtierkorridor auf einer einzigen privaten Reise. Von den Elefanten in Pinnawala und den Ansammlungen in Minneriya bei Sigiriya über den Aufstieg zum Löwenfelsen, die Zahntempelzeremonien in Kandy, die Teeplantagen von Nuwara Eliya bis zu einer Jeepsafari in Udawalawe verbindet diese Route von Sundown Tours UNESCO Kulturerbe mit hautnahen Erlebnissen. Ihr Fahrerguide übernimmt die kurvigen Bergstraßen und die frühen Safaristarts, während Sie in einem klimatisierten Fahrzeug mit unbegrenzter Kilometerleistung reisen. Die Unterkunft erfolgt in ausgewählten 4 Sterne Hotels auf Halbpension; Eintrittsgebühren halten wir separat, damit Sie die optionalen Stopps selbst steuern. Perfekt für Paare und Familien, die mehr Tiefgang als bei einer Viertagestour wünschen, ohne sich für eine ganze Woche zu binden.',
    highlights: [
      'Sigiriya Felsenfestung, Elefantensafari in Minneriya und Höhepunkte des Kulturdreiecks',
      'Zahntempel in Kandy, Gewürzgarten und traditionelle Tanzvorführung',
      'Zugfahrt von Nanu Oya nach Hali Ela, Teeland Nuwara Eliya und Ramboda Wasserfälle',
      'Jeepsafari im Udawalawe Nationalpark und Besuch eines Schildkrötenschutzprojekts',
      'Flexibler Privattransport mit englischsprachigem Fahrerguide und unbegrenzter Kilometerleistung',
    ],
    whoIsFor:
      'Ideal für Erstbesucher, Familien und Paare, die in fünf Tagen Kultur, Hochland und Tierwelt verbinden möchten. Der Aufstieg zum Sigiriya ist steil, daher hilft eine moderate Fitness; auf Wunsch ersetzen wir ihn durch Pidurangala oder eine leichtere Route.',
    bestTimeNote:
      'Ganzjährig möglich. Das Kulturdreieck eignet sich besonders von Mai bis September, das Hochland und die Südwestküste sind von Dezember bis April am trockensten. Die Safariparks wählen wir passend zur Jahreszeit und zu den Elefantenansammlungen.',
    faq: [
      {
        q: 'Ist die Hotelunterkunft im Preis der Tour über 5 Tage enthalten?',
        a: 'Ja. Ausgewählte 4 Sterne Hotels mit täglichem Frühstück und Abendessen (Halbpension) sind im Paket enthalten.',
      },
      {
        q: 'Welche Safariparks besuchen wir auf dieser Tour?',
        a: 'Zwei. An Tag 1 geht es nach Minneriya oder Kaudulla, je nachdem, wo sich die Elefanten sammeln. An Tag 5 besuchen wir den Udawalawe Nationalpark. Jeep und Parkeintritt werden vor Ort bezahlt.',
      },
      {
        q: 'Wie viel Fahrzeit liegt zwischen Sigiriya, Kandy und der Südküste?',
        a: 'Rechnen Sie mit 3 bis 5 Stunden an den längsten Fahrtagen. Wir unterbrechen die Fahrten mit Gewürzgarten, Aussichtspunkten und Essenspausen, damit das Tempo für Familien und Senioren angenehm bleibt.',
      },
      {
        q: 'Wie buche ich diese Privatrundreise über 5 Tage direkt?',
        a: 'Senden Sie uns Reisedaten, Gruppengröße und gewünschte Hotelkategorie über das Buchungsformular, WhatsApp oder per Mail. Unser lokales Team antwortet mit einem klaren Preis und einem individuellen Plan. Sie buchen direkt bei uns, ohne Zwischenhändler.',
      },
],
    days: [
      {
        title: 'Flughafen nach Sigiriya: Elefanten und Safariabenteuer',
        activities: [
          {
            type: 'Ankunft',
            title: 'Flughafenabholung',
            description:
              'Treffen Sie Ihren professionellen Fahrer am Flughafen Bandaranaike und beginnen Sie Ihre private Sri Lanka Reise in Richtung Kulturdreieck.',
          },
          {
            type: 'Tiererlebnis',
            title: 'Pinnawala Elefantenwaisenhaus',
            description:
              'Besuchen Sie das Pinnawala Elefantenwaisenhaus, ein bekanntes Schutzzentrum für gerettete und verwaiste Elefanten. Beobachten Sie die Tiere aus der Nähe und, je nach Zeitpunkt, ihr unvergessliches Bad im Fluss.',
          },
          {
            type: 'Safari',
            title: 'Safari im Minneriya Nationalpark',
            description:
              'Erleben Sie eine spannende 4x4 Jeepsafari im Minneriya Nationalpark, bekannt für „The Gathering“, eine der größten Ansammlungen wilder Elefanten in Asien. Entdecken Sie Elefanten, Hirsche, Büffel und eine vielfältige Vogelwelt.',
          },
          {
            type: 'Unterkunft',
            title: 'Kassapa Lions Rock, 4 Sterne Hotel',
            description: 'Übernachtung im Kassapa Lions Rock, 4 Sterne Hotel (oder ähnlich).',
            extra: ['Frühstück und Abendessen inklusive'],
          },
        ],
      },
      {
        title: 'Sigiriya nach Kandy, Kulturerbe',
        activities: [
          {
            type: 'Geführte Tour',
            title: 'Sigiriya Felsenfestung',
            description:
              'Besteigen Sie die Löwenfelsenfestung Sigiriya, ein UNESCO Welterbe, einen im 5. Jahrhundert errichteten Königspalast, der dramatisch über den Dschungelebenen aufragt. Entdecken Sie antike Fresken, die Spiegelwand und den Panoramablick vom Gipfel.',
          },
          {
            type: 'Geführte Tour',
            title: 'Zahntempel (Sri Dalada Maligawa)',
            description:
              'Besuchen Sie den Zahntempel in Kandy, einen der heiligsten buddhistischen Tempel der Welt. Erleben Sie traditionelle Rituale und bewundern Sie die schöne kandyanische Architektur.',
          },
          {
            type: 'Kulturerlebnis',
            title: 'Kandyanische Tanzshow',
            description:
              'Genießen Sie am Abend eine Kulturshow mit traditioneller kandyanischer Trommelmusik, Feuerlauf und farbenprächtigen Kostümen, die Sri Lankas reiches künstlerisches Erbe zeigen.',
          },
          {
            type: 'Unterkunft',
            title: 'Thilanka Hotel Kandy, 4 Sterne Hotel',
            description: 'Übernachtung im Thilanka Hotel Kandy, 4 Sterne Hotel (oder ähnlich).',
            extra: ['Frühstück und Abendessen inklusive', '4 Sterne Hotel'],
          },
        ],
      },
      {
        title: 'Kandy nach Nuwara Eliya, malerisches Teeland',
        activities: [
          {
            type: 'Natur',
            title: 'Royal Botanical Gardens Peradeniya',
            description:
              'Erkunden Sie einen der schönsten botanischen Gärten Asiens mit exotischen Orchideen, hohen Palmenalleen, Heilpflanzen und wunderschön angelegten Anlagen am Mahaweli Fluss.',
          },
          {
            type: 'Natur',
            title: 'Ramboda Wasserfall',
            description:
              'Halten Sie an den Ramboda Wasserfällen, einem der höchsten Wasserfälle Sri Lankas, umgeben von malerischen Teeplantagen und kühler Bergluft.',
          },
          {
            type: 'Tee Erlebnis',
            title: 'Besuch einer Teefabrik und Plantage',
            description:
              'Erfahren Sie, wie der weltberühmte Ceylon Tee vom Blatt bis zur Tasse hergestellt wird. Spazieren Sie durch üppige Teeplantagen und genießen Sie eine frische Teeverkostung im Hochland Sri Lankas.',
          },
          {
            type: 'Unterkunft',
            title: 'Hotel Yara Nuwara Eliya',
            description: 'Übernachtung im Yara Nuwara Eliya (oder ähnlich).',
            extra: ['Frühstück und Abendessen inklusive', '4 Sterne Hotel'],
          },
        ],
      },
      {
        title: 'Nuwara Eliya nach Ella, Bergpanorama',
        activities: [
          {
            type: 'Zugfahrt',
            title: 'Zugfahrt von Nanu Oya nach Hali Ela',
            description:
              'Steigen Sie in Nanu Oya in den Zug und fahren Sie vorbei an Teeplantagen, Nebelbergen und Tunneln, durch Ella und über die Nine Arch Bridge bis Hali Ela. Ihr Fahrer erwartet Sie in Hali Ela. Die Fahrkarte ist nach Verfügbarkeit inklusive.',
          },
          {
            type: 'Geführte Tour',
            title: 'Nine Arch Bridge',
            description:
              'Die imposante Nine Arch Bridge zwischen Ella und der Station Demodara zählt zu den technischen Meisterleistungen des frühen 20. Jahrhunderts.',
          },
          {
            type: 'Geführte Tour',
            title: 'Little Adam’s Peak',
            description:
              'Mit einer Höhe von 1.141 m dauert der Aufstieg vom Eingang aus etwa 30 bis 45 Minuten. Der Blick vom Gipfel ist unglaublich, ein 360 Grad Panorama mit vorbeiziehenden Wolken ist ein wahres Erlebnis.',
          },
          {
            type: 'Unterkunft',
            title: 'Oak Ray Ella Gap Hotel',
            description: 'Unterkunft im Oak Ray Ella Gap Hotel oder ähnlich: Halbpension.',
            extra: ['4 Sterne Hotel (Premium)', 'Eigenes Bad'],
          },
        ],
      },
      {
        title: 'Ella, Safari in Udawalawe und Südwestküste',
        activities: [
          {
            type: 'Wasserfall',
            title: 'Ravana Wasserfälle',
            description:
              'Halten Sie an den Ravana Wasserfällen, einem der malerischsten Wasserfälle Sri Lankas an der Straße zwischen Ella und Wellawaya.',
          },
          {
            type: 'Safari',
            title: 'Safari im Udawalawe Nationalpark',
            description:
              'Jeepsafari im Udawalawe Nationalpark, einem der besten Orte Sri Lankas, um das ganze Jahr über wilde Elefanten zu sehen, dazu Büffel, Krokodile und viele Vögel. Jeep und Parkeintritt werden vor Ort bezahlt.',
          },
          {
            type: 'Naturschutz',
            title: 'Meeresschildkröten Schutzprojekt',
            description:
              'Besuchen Sie ein Meeresschildkrötenschutzzentrum an der Südküste und erfahren Sie mehr über den Schutz der Meeresfauna, Brutprogramme und Rehabilitationsmaßnahmen.',
          },
        ],
      },
    ],
  },
  fr: {
 title: 'Circuit privé de 5 jours au Sri Lanka | Patrimoine culturel, hauts plateaux et safari',
 description:
 'Circuit privé de 5 jours au Sri Lanka avec chauffeur : Sigiriya, Kandy, pays du thé, Ella, safari à Udawalawe et côte sud ouest. Réservez en direct.',
 duration: '5 jours',
 persons: '1 à 20 personnes',
 tourType: 'Circuit',
 overview:
 'Découvrez les incontournables du Sri Lanka lors de ce circuit privé de 5 jours parfaitement équilibre. Traversez le Triangle Culturel, explorez la forteresse rocheuse de Sigiriya, découvrez le sacré Temple de la Dent à Kandy, parcourez les plantations de thé brumeuses de Nuwara Eliya, profitez d’un safari palpitant dans le parc national d’Udawalawe et profitez de la détente le long de la magnifique côte sud ouest. Avec un transport privé, un chauffeur guide anglophone expérimenté et des hébergements confortables, ce circuit offre la combinaison idéale de culture, de nature, de faune et de détente, parfait pour les couples, les familles et les petits groupes.',
 includes: PACKAGE_INCLUDES_TRAIN_NANU_OYA_HALI_ELA.fr,
 excludes: PACKAGE_EXCLUDES.fr,
 seoIntro:
 'Cinq jours permettent de découvrir le triangle culturel, les hauts plateaux et le corridor faunique du Sri Lanka au cours d’un seul voyage privé. Des éléphants de Pinnawala et des rassemblements de Minneriya près de Sigiriya à l’ascension du Rocher du Lion, aux cérémonies du Temple de la Dent à Kandy, aux plantations de thé de Nuwara Eliya et à un safari en jeep à Udawalawe, cet itinéraire de Sundown Tours allie patrimoine UNESCO et expériences immersives. Votre chauffeur guide gère les routes de montagne sinueuses et les départs matinaux pour le safari, tandis que vous voyagez dans un véhicule climatisé au kilométrage illimité. L’hébergement se fait dans des hôtels 4 étoiles sélectionnés, petit déjeuner et dîner inclus ; nous conservons les frais d’entrée séparément afin que vous gardiez le contrôle des arrêts optionnels. Parfait pour les couples et les familles qui souhaitent plus de profondeur qu’un aperçu de quatre jours sans s’engager sur une semaine complète.',
 highlights: [
 'Forteresse rocheuse de Sigiriya, safari aux éléphants à Minneriya et points forts du Triangle culturel',
 'Temple de la Dent à Kandy, jardins d’épices et spectacle de danse traditionnelle',
 'Train de Nanu Oya à Hali Ela, pays du thé de Nuwara Eliya et chutes de Ramboda',
 'Safari en jeep au parc national d’Udawalawe et visite d’un centre de conservation des tortues',
 'Transport privé flexible avec chauffeur guide anglophone et kilométrage illimité',
 ],
 whoIsFor:
 'Idéal pour les premiers voyageurs, les familles et les couples qui veulent allier culture, hauts plateaux et faune en cinq jours. L’ascension de Sigiriya est raide, une forme physique modérée aide ; nous pouvons la remplacer par Pidurangala ou un parcours plus léger sur demande.',
 bestTimeNote:
 'Toute l’année. Le Triangle culturel convient surtout de mai à septembre, tandis que les hauts plateaux et la côte sud ouest sont les plus secs de décembre à avril. Nous choisissons les parcs de safari selon la saison et les rassemblements d’éléphants.',
 faq: [
 {
 q: 'L’hébergement hôtelier est inclus dans le prix du circuit de 5 jours ?',
 a: 'Oui. Des hôtels 4 étoiles sélectionnés avec petit déjeuner et dîner sont inclus dans le forfait.',
 },
 {
 q: 'Quels parcs de safari visitons nous pendant ce circuit ?',
 a: 'Deux. Le jour 1, Minneriya ou Kaudulla, selon l’endroit où les éléphants se rassemblent. Le jour 5, le parc national d’Udawalawe. La jeep et l’entrée des parcs se paient sur place.',
 },
 {
 q: 'Combien de temps de route entre Sigiriya, Kandy et la côte sud ?',
 a: 'Comptez 3 à 5 heures lors des plus longues journées de transfert. Nous ponctuons les trajets de jardins d’épices, de points de vue et de pauses repas pour garder un rythme confortable pour les familles et les seniors.',
 },
      {
        q: 'Comment réserver directement ce circuit privé de 5 jours au Sri Lanka ?',
        a: 'Envoyez vos dates, la taille du groupe et la catégorie d’hôtel souhaitée via le formulaire de réservation, WhatsApp ou par email. Notre équipe locale répond avec un prix clair et un programme sur mesure. Vous réservez directement chez nous, sans intermédiaire.',
      },
],
 days: [
 {
 title: 'De l’aéroport à Sigiriya : Éléphants et aventure safari',
 activities: [
 {
 type: 'Arrivée',
 title: 'Prise en charge à l’aéroport',
 description:
 'Rencontrez votre chauffeur guide professionnel à l’aéroport international de Bandaranaike et débutez votre voyage privé au Sri Lanka en direction du Triangle Culturel.',
 },
 {
 type: 'Rencontre animalière',
 title: 'Orphelinat des éléphants de Pinnawala',
 description:
 'Visitez l’orphelinat des éléphants de Pinnawala, un sanctuaire réputé qui prend soin des éléphants secourus et orphelins. Observez les éléphants de près et, selon l’horaire, assistez à leur mémorable baignade dans la rivière.',
 },
 {
 type: 'Safari',
 title: 'Safari au parc national de Minneriya',
 description:
 'Profitez d’un safari en 4x4 palpitant dans le parc national de Minneriya, célèbre pour « Le Rassemblement », l’un des plus grands regroupements d’éléphants sauvages d’Asie. Observez éléphants, cerfs, buffles et une avifaune variée.',
 },
 {
 type: 'Hébergement',
 title: 'Kassapa Lions Rock, hôtel 4 étoiles',
 description: 'Nuit au Kassapa Lions Rock, hôtel 4 étoiles (ou similaire).',
 extra: ['Petit déjeuner et dîner inclus'],
 },
 ],
 },
 {
 title: 'De Sigiriya à Kandy, Patrimoine culturel',
 activities: [
 {
 type: 'Visite guidée',
 title: 'Forteresse rocheuse de Sigiriya',
 description:
 'Gravissez la forteresse du Rocher du Lion de Sigiriya, classée à l’UNESCO, un palais royal du Ve siècle qui s’élève de façon spectaculaire au dessus de la jungle. Découvrez les fresques anciennes, le Mur des Miroirs et la vue panoramique du sommet.',
 },
 {
 type: 'Visite guidée',
 title: 'Temple de la Dent Sacrée',
 description:
 'Visitez le Sri Dalada Maligawa à Kandy, l’un des temples bouddhistes les plus sacrés au monde. Assistez aux rituels traditionnels et admirez la belle architecture kandyenne du temple.',
 },
 {
 type: 'Expérience culturelle',
 title: 'Spectacle de danse traditionnelle de Kandy',
 description:
 'Profitez d’un spectacle de danse en soirée mettant en valeur les percussions kandyennes traditionnelles, la marche sur le feu et des costumes chatoyants, reflet du riche héritage artistique du Sri Lanka.',
 },
 {
 type: 'Hébergement',
 title: 'Thilanka Hotel Kandy, hôtel 4 étoiles',
 description: 'Nuit au Thilanka Hotel Kandy, hôtel 4 étoiles (ou similaire).',
 extra: ['Petit déjeuner et dîner inclus', 'Hôtel 4 étoiles'],
 },
 ],
 },
 {
 title: 'De Kandy à Nuwara Eliya : Pays du thé pittoresque',
 activities: [
 {
 type: 'Nature',
 title: 'Jardins botaniques royaux de Peradeniya',
 description:
 'Explorez l’un des plus beaux jardins botaniques d’Asie, avec ses orchidées exotiques, ses allées de palmiers, ses plantes médicinales et ses jardins magnifiquement aménagés le long de la rivière Mahaweli.',
 },
 {
 type: 'Nature',
 title: 'Cascade de Ramboda',
 description:
 'Arrêt à la cascade de Ramboda, l’une des plus hautes cascades du Sri Lanka, entourée de plantations de thé et d’un air de montagne rafraîchissant.',
 },
 {
 type: 'Découverte du thé',
 title: 'Visite d’une fabrique et plantation de thé',
 description:
 'Découvrez comment le célèbre thé de Ceylan est produit, de la feuille à la tasse. Flânez dans de luxuriantes plantations de thé et savourez une dégustation fraîche dans les hauts plateaux du Sri Lanka.',
 },
 {
 type: 'Hébergement',
 title: 'Hôtel Yara Nuwara Eliya',
 description: 'Nuit au Yara Nuwara Eliya (ou similaire).',
 extra: ['Petit déjeuner et dîner inclus', 'Hôtel 4 étoiles'],
 },
 ],
 },
 {
 title: 'De Nuwara Eliya à Ella, Panoramas de montagne',
 activities: [
 {
   type: 'Trajet en train',
   title: 'Train panoramique de Nanu Oya à Hali Ela',
   description:
     'Prenez le train à Nanu Oya et traversez plantations de thé, montagnes brumeuses et tunnels, en passant par Ella et le pont Nine Arch, jusqu’à Hali Ela. Votre chauffeur vous retrouve à Hali Ela. Le billet est inclus, sous réserve de disponibilité.',
 },
 {
 type: 'Visite guidée',
 title: 'Nine Arch Bridge',
 description:
 'Le majestueux Nine Arch Bridge est l’une des nombreuses raisons de faire escale ici. Ce pont impressionnant entre Ella et la gare de Demodara est l’une des merveilles d’ingénierie du début du XXe siècle.',
 },
 {
 type: 'Visite guidée',
 title: 'Little Adam’s Peak',
 description:
 'D’une hauteur de 1141 m, l’ascension depuis l’entrée prend 30 à 45 minutes. La vue depuis le sommet est incroyable : un panorama à 360 degrés avec des nuages qui défilent, un vrai régal pour les yeux.',
 },
 {
 type: 'Hébergement',
 title: 'Oak Ray Ella Gap Hotel',
 description: 'Hébergement au Oak Ray Ella Gap Hotel ou similaire, petit déjeuner et dîner inclus.',
 extra: ['Hôtel 4 étoiles (Premium)', 'Salle de bain privée'],
 },
 ],
 },
 {
 title: 'D’Ella au safari d’Udawalawe et à la côte sud ouest',
 activities: [
 {
   type: 'Cascade',
   title: 'Chutes de Ravana',
   description:
     'Arrêt aux chutes de Ravana, l’une des cascades les plus pittoresques du Sri Lanka, située sur la route entre Ella et Wellawaya.',
 },
 {
   type: 'Safari',
   title: 'Safari au parc national d’Udawalawe',
   description:
     'Safari en jeep dans le parc national d’Udawalawe, l’un des meilleurs endroits du Sri Lanka pour voir des éléphants sauvages toute l’année, ainsi que des buffles, des crocodiles et de nombreux oiseaux. La jeep et l’entrée du parc se paient sur place.',
 },
 {
 type: 'Préservation',
 title: 'Projet de conservation des tortues marines',
 description:
 'Visitez un centre de conservation des tortues marines sur la côte sud et découvrez la protection de la faune marine, les programmes d’élevage et les efforts de réhabilitation.',
 },
 ],
 },
 ],
 },
  it: {
    title: 'Tour privato di 5 giorni in Sri Lanka | Patrimonio culturale, colline e safari',
    description:
      'Tour privato di 5 giorni in Sri Lanka con autista: Sigiriya, Kandy, terre del tè, Ella, safari a Udawalawe e costa sud occidentale. Prenota direttamente.',
    duration: '5 giorni',
    persons: '1 a 20 persone',
    tourType: 'Tour',
    overview:
      'Scoprite le meraviglie dello Sri Lanka in questo tour privato di 5 giorni perfettamente equilibrato. Attraversate il Triangolo Culturale, esplorate la Fortezza Rocciosa di Sigiriya, visitate il sacro Tempio del Dente del Buddha a Kandy, percorrete le nebbiose piantagioni di tè di Nuwara Eliya, godetevi un emozionante safari nel Parco Nazionale di Udawalawe e rilassatevi lungo la splendida costa sudoccidentale. Con trasporto privato, un autista di lingua inglese esperto e hotel 4 stelle selezionati con colazione e cena, questo tour offre la combinazione ideale di cultura, natura, fauna selvatica e relax, perfetto per coppie, famiglie e piccoli gruppi.',
    includes: PACKAGE_INCLUDES_TRAIN_NANU_OYA_HALI_ELA.it,
    excludes: PACKAGE_EXCLUDES.it,
    seoIntro:
      'Cinque giorni permettono di scoprire il triangolo culturale, l’altopiano centrale e il corridoio della fauna selvatica dello Sri Lanka in un unico viaggio privato. Dagli elefanti di Pinnawala e i raduni di Minneriya vicino a Sigiriya, alla salita al Lion Rock, alle cerimonie del Tempio del Dente a Kandy, alle piantagioni di tè di Nuwara Eliya, fino a un safari in jeep a Udawalawe, questo itinerario di Sundown Tours unisce patrimonio UNESCO ed esperienze pratiche. Il vostro autista gestisce le tortuose strade di montagna e le partenze mattutine per il safari, mentre viaggiate in un veicolo climatizzato con chilometraggio illimitato. L’alloggio è in hotel 4 stelle selezionati, con colazione e cena incluse; teniamo i biglietti d’ingresso separati così potete gestire le soste opzionali. Perfetto per coppie e famiglie che desiderano maggiore profondità rispetto a un tour di quattro giorni senza impegnarsi per un’intera settimana.',
    highlights: [
      'Fortezza rocciosa di Sigiriya, safari agli elefanti a Minneriya e punti salienti del Triangolo Culturale',
      'Tempio del Dente a Kandy, giardini di spezie e spettacolo di danza tradizionale',
      'Treno da Nanu Oya a Hali Ela, terra del tè di Nuwara Eliya e cascate di Ramboda',
      'Safari in jeep nel Parco Nazionale di Udawalawe e visita a un centro di conservazione delle tartarughe',
      'Trasporto privato flessibile con autista di lingua inglese e chilometraggio illimitato',
    ],
    whoIsFor:
      'Ideale per chi visita lo Sri Lanka per la prima volta, famiglie e coppie che vogliono unire cultura, altopiani e fauna selvatica in cinque giorni. La salita a Sigiriya è ripida, quindi una forma fisica moderata aiuta; su richiesta possiamo sostituirla con Pidurangala o un percorso più leggero.',
    bestTimeNote:
      'Tutto l’anno. Il Triangolo culturale è ideale soprattutto da maggio a settembre, mentre gli altopiani e la costa sudoccidentale sono più asciutti da dicembre ad aprile. Scegliamo i parchi safari in base alla stagione e ai raduni di elefanti.',
    faq: [
      {
        q: 'L’alloggio in hotel è incluso nel prezzo del tour di 5 giorni?',
        a: 'Sì. Hotel 4 stelle selezionati con colazione e cena sono inclusi nel pacchetto.',
      },
      {
        q: 'Quali parchi safari visitiamo in questo tour?',
        a: 'Due. Il giorno 1 Minneriya o Kaudulla, secondo dove si radunano gli elefanti. Il giorno 5 il Parco Nazionale di Udawalawe. Jeep e ingressi ai parchi si pagano sul posto.',
      },
      {
        q: 'Quanto tempo di guida c’è tra Sigiriya, Kandy e la costa meridionale?',
        a: 'Prevedete da 3 a 5 ore nei giorni di trasferimento più lunghi. Suddividiamo i tragitti con giardini di spezie, punti panoramici e soste per i pasti, così il ritmo resta comodo per famiglie e anziani.',
      },
      {
        q: 'Come prenoto direttamente questo tour privato di 5 giorni in Sri Lanka?',
        a: 'Inviate date di viaggio, numero di persone e categoria di hotel desiderata tramite il modulo di prenotazione, WhatsApp o email. Il nostro team locale risponde con un prezzo chiaro e un programma su misura. Prenotate direttamente con noi, senza intermediari.',
      },
],
    days: [
      {
        title: 'Dall’aeroporto a Sigiriya: elefanti e avventura safari',
        activities: [
          {
            type: 'Arrivo',
            title: 'Trasferimento dall’aeroporto',
            description:
              'Incontrate il vostro autista professionista all’Aeroporto Internazionale di Bandaranaike e iniziate il vostro viaggio privato in Sri Lanka verso il Triangolo Culturale.',
          },
          {
            type: 'Esperienza con la fauna',
            title: 'Orfanotrofio degli elefanti di Pinnawala',
            description:
              'Visitate l’orfanotrofio degli elefanti di Pinnawala, un rinomato santuario che si occupa di elefanti salvati e orfani. Osservateli da vicino e, a seconda dell’orario, assistete al loro memorabile bagno nel fiume.',
          },
          {
            type: 'Safari',
            title: 'Safari nel Parco Nazionale di Minneriya',
            description:
              'Godetevi un emozionante safari in 4x4 nel Parco Nazionale di Minneriya, famoso per «The Gathering», uno dei più grandi raduni di elefanti selvatici in Asia. Avvistate elefanti, cervi, bufali e una ricca avifauna.',
          },
          {
            type: 'Alloggio',
            title: 'Kassapa Lions Rock, hotel 4 stelle',
            description: 'Pernottamento al Kassapa Lions Rock, hotel 4 stelle (o similare).',
            extra: ['Colazione e cena incluse'],
          },
        ],
      },
      {
        title: 'Da Sigiriya a Kandy: patrimonio culturale',
        activities: [
          {
            type: 'Tour guidato',
            title: 'Fortezza Rocciosa di Sigiriya',
            description:
              'Scalate la Fortezza del Leone di Sigiriya, patrimonio UNESCO, un palazzo reale del V secolo che si innalza spettacolarmente sopra la giungla. Scoprite gli antichi affreschi, il Muro a specchio e la vista panoramica dalla cima.',
          },
          {
            type: 'Tour guidato',
            title: 'Tempio del Dente del Buddha',
            description:
              'Visitate il Sri Dalada Maligawa a Kandy, uno dei templi buddisti più sacri al mondo. Assistete ai rituali tradizionali e ammirate la splendida architettura kandyana del tempio.',
          },
          {
            type: 'Esperienza culturale',
            title: 'Spettacolo di danza tradizionale di Kandy',
            description:
              'Godetevi uno spettacolo serale con percussioni kandyane tradizionali, camminate sul fuoco e costumi variopinti, che mostrano il ricco patrimonio artistico dello Sri Lanka.',
          },
          {
            type: 'Alloggio',
            title: 'Thilanka Hotel Kandy, hotel 4 stelle',
            description: 'Pernottamento al Thilanka Hotel Kandy, hotel 4 stelle (o similare).',
            extra: ['Colazione e cena incluse', 'Hotel 4 stelle'],
          },
        ],
      },
      {
        title: 'Da Kandy a Nuwara Eliya: pittoresca regione del tè',
        activities: [
          {
            type: 'Natura',
            title: 'Royal Botanical Gardens di Peradeniya',
            description:
              'Esplorate uno dei più bei giardini botanici dell’Asia, con orchidee esotiche, alti viali di palme, piante medicinali e giardini splendidamente disposti lungo il fiume Mahaweli.',
          },
          {
            type: 'Natura',
            title: 'Cascata di Ramboda',
            description:
              'Sosta alla cascata di Ramboda, una delle più alte dello Sri Lanka, circondata da pittoresche piantagioni di tè e dall’aria fresca di montagna.',
          },
          {
            type: 'Esperienza del tè',
            title: 'Visita a una fabbrica e piantagione di tè',
            description:
              'Scoprite come viene prodotto il famoso tè di Ceylon, dalla foglia alla tazza. Passeggiate tra le rigogliose piantagioni di tè e gustate una degustazione fresca sulle colline dello Sri Lanka.',
          },
          {
            type: 'Alloggio',
            title: 'Hotel Yara Nuwara Eliya',
            description: 'Pernottamento allo Yara Nuwara Eliya (o similare).',
            extra: ['Colazione e cena incluse', 'Hotel 4 stelle'],
          },
        ],
      },
      {
        title: 'Da Nuwara Eliya a Ella, Panorami di Montagna',
        activities: [
          {
            type: 'Viaggio in treno',
            title: 'Treno panoramico da Nanu Oya a Hali Ela',
            description:
              'Salite sul treno a Nanu Oya e viaggiate tra piantagioni di tè, montagne nebbiose e gallerie, passando per Ella e sul Nine Arch Bridge, fino a Hali Ela. Il vostro autista vi aspetta a Hali Ela. Il biglietto è incluso, secondo disponibilità.',
          },
          {
            type: 'Tour guidato',
            title: 'Nine Arch Bridge',
            description:
              'Il maestoso Nine Arch Bridge è uno dei tanti motivi per visitare quest’area. Questo straordinario ponte tra Ella e la stazione di Demodara è una delle meraviglie ingegneristiche del primo Novecento.',
          },
          {
            type: 'Tour guidato',
            title: 'Little Adam’s Peak',
            description:
              'Alto 1.141 m, richiede dai 30 ai 45 minuti di camminata dall’ingresso. Le vedute dalla cima sono incredibili: un panorama a 360 gradi con nuvole che scorrono e uno spettacolo da non perdere.',
          },
          {
            type: 'Alloggio',
            title: 'Oak Ray Ella Gap Hotel',
            description: 'Alloggio all’Oak Ray Ella Gap Hotel o similare, con colazione e cena.',
            extra: ['Hotel 4 stelle (Premium)', 'Bagno privato'],
          },
        ],
      },
      {
        title: 'Da Ella al safari di Udawalawe e alla costa sudoccidentale',
        activities: [
          {
            type: 'Cascata',
            title: 'Cascate di Ravana',
            description:
              'Sosta alle cascate di Ravana, una delle più suggestive dello Sri Lanka, lungo la strada tra Ella e Wellawaya.',
          },
          {
            type: 'Safari',
            title: 'Safari nel Parco Nazionale di Udawalawe',
            description:
              'Safari in jeep nel Parco Nazionale di Udawalawe, uno dei luoghi migliori dello Sri Lanka per vedere elefanti selvatici tutto l’anno, oltre a bufali, coccodrilli e molti uccelli. Jeep e ingresso al parco si pagano sul posto.',
          },
          {
            type: 'Conservazione',
            title: 'Progetto di conservazione delle tartarughe marine',
            description:
              'Visitate un centro di conservazione delle tartarughe marine sulla costa meridionale e scoprite la protezione della fauna marina, i programmi di incubazione e gli interventi di riabilitazione.',
          },
        ],
      },
    ],
  },
  es: {
    title: 'Tour privado de 5 días por Sri Lanka | Patrimonio cultural, colinas y safari',
    description:
      'Tour privado de 5 días por Sri Lanka con conductor: Sigiriya, Kandy, tierras del té, Ella, safari en Udawalawe y costa suroeste. Reserve directo.',
    duration: '5 días',
    persons: 'de 1 a 20 personas',
    tourType: 'Circuito',
    overview:
      'Descubra lo más destacado de Sri Lanka en este circuito privado de 5 días perfectamente equilibrado. Recorra el Triángulo Cultural, explore la Fortaleza Rocosa de Sigiriya, visite el sagrado Templo de la Reliquia del Diente en Kandy, atraviese las neblinosas plantaciones de té de Nuwara Eliya, disfrute de un emocionante safari en el Parque Nacional de Udawalawe y relájese en la hermosa costa suroeste. Con transporte privado, un conductor de habla inglesa experimentado y hoteles de 4 estrellas seleccionados con desayuno y cena, este circuito ofrece la combinación ideal de cultura, naturaleza, fauna y relax, perfecto para parejas, familias y grupos pequeños.',
    includes: PACKAGE_INCLUDES_TRAIN_NANU_OYA_HALI_ELA.es,
    excludes: PACKAGE_EXCLUDES.es,
    seoIntro:
      'Cinco días permiten descubrir el triángulo cultural, las montañas del té y el corredor de fauna de Sri Lanka en un único viaje privado. Desde los elefantes de Pinnawala y las concentraciones de Minneriya cerca de Sigiriya, hasta la ascensión al Lion Rock, las ceremonias del Templo del Diente en Kandy, las plantaciones de té de Nuwara Eliya y un safari en jeep en Udawalawe, esta ruta de Sundown Tours combina patrimonio UNESCO con experiencias prácticas. Su chofer se encarga de las carreteras de montaña sinuosas y las salidas tempranas para el safari, mientras usted viaja en un vehículo con aire acondicionado y kilometraje ilimitado. El alojamiento puede organizarse en la categoría de estrellas que prefiera con desayuno y cena; mantenemos las entradas por separado para que usted controle las paradas opcionales. Perfecto para parejas y familias que buscan más profundidad que en un circuito de cuatro días, sin comprometerse a una semana completa.',
    highlights: [
      'Fortaleza rocosa de Sigiriya, safari de elefantes en Minneriya y lo más destacado del Triángulo Cultural',
      'Templo del Diente en Kandy, jardines de especias y espectáculo de danza tradicional',
      'Tren de Nanu Oya a Hali Ela, país del té de Nuwara Eliya y cataratas de Ramboda',
      'Safari en jeep en el Parque Nacional de Udawalawe y visita a un centro de conservación de tortugas',
      'Transporte privado flexible con chofer de habla inglesa y kilometraje ilimitado',
    ],
    whoIsFor:
      'Ideal para quienes visitan Sri Lanka por primera vez, familias y parejas que quieren combinar cultura, tierras altas y vida salvaje en cinco días. La subida a Sigiriya es empinada, así que una forma física moderada ayuda; si lo solicita, podemos sustituirla por Pidurangala o una ruta más suave.',
    bestTimeNote:
      'Todo el año. El Triángulo Cultural es ideal sobre todo de mayo a septiembre, mientras que las tierras altas y la costa suroeste están más secas de diciembre a abril. Elegimos los parques de safari según la temporada y las concentraciones de elefantes.',
    faq: [
      {
        q: '¿El alojamiento en hotel está incluido en el precio del circuito de 5 días?',
        a: 'Sí. Hoteles de 4 estrellas seleccionados con desayuno y cena están incluidos en el paquete.',
      },
      {
        q: '¿Qué parques de safari visitamos en este tour?',
        a: 'Dos. El día 1, Minneriya o Kaudulla, según dónde se concentren los elefantes. El día 5, el Parque Nacional de Udawalawe. El jeep y las entradas a los parques se pagan en el lugar.',
      },
      {
        q: '¿Cuánto tiempo de conducción hay entre Sigiriya, Kandy y la costa sur?',
        a: 'Calcule entre 3 y 5 horas en los días de traslado más largos. Dividimos los trayectos con jardines de especias, miradores y paradas para comer, de modo que el ritmo sea cómodo para familias y personas mayores.',
      },
      {
        q: '¿Cómo reservo directamente este tour privado de 5 días por Sri Lanka?',
        a: 'Envíenos sus fechas de viaje, el tamaño del grupo y la categoría de hotel que prefiere a través del formulario de reserva, WhatsApp o email. Nuestro equipo local responde con un precio claro y un plan a medida. Usted reserva directamente con nosotros, sin intermediarios.',
      },
],
    days: [
      {
        title: 'Del aeropuerto a Sigiriya: elefantes y aventura de safari',
        activities: [
          {
            type: 'Llegada',
            title: 'Recogida en el aeropuerto',
            description:
              'Reúnase con su conductor profesional en el Aeropuerto Internacional Bandaranaike e inicie su viaje privado por Sri Lanka rumbo al Triángulo Cultural.',
          },
          {
            type: 'Experiencia con fauna',
            title: 'Orfanato de elefantes de Pinnawala',
            description:
              'Visite el orfanato de elefantes de Pinnawala, un reconocido santuario que cuida de elefantes rescatados y huérfanos. Observe a los elefantes de cerca y, según el horario, presencie su memorable baño en el río.',
          },
          {
            type: 'Safari',
            title: 'Safari en el Parque Nacional de Minneriya',
            description:
              'Disfrute de un emocionante safari en 4x4 por el Parque Nacional de Minneriya, famoso por «The Gathering», una de las mayores congregaciones de elefantes salvajes de Asia. Observe elefantes, ciervos, búfalos y una gran variedad de aves.',
          },
          {
            type: 'Alojamiento',
            title: 'Kassapa Lions Rock, hotel de 4 estrellas',
            description: 'Noche en Kassapa Lions Rock, hotel de 4 estrellas (o similar).',
            extra: ['Desayuno y cena incluidos'],
          },
        ],
      },
      {
        title: 'De Sigiriya a Kandy: patrimonio cultural',
        activities: [
          {
            type: 'Visite guiada',
            title: 'Fortaleza Rocosa de Sigiriya',
            description:
              'Suba a la Fortaleza de la Roca del León de Sigiriya, declarada Patrimonio de la Humanidad, un palacio real del siglo V que se eleva de forma espectacular sobre la selva. Descubra los antiguos frescos, el Muro del Espejo y las vistas panorámicas de la cima.',
          },
          {
            type: 'Visite guiada',
            title: 'Templo del Diente de Buda',
            description:
              'Visite el Sri Dalada Maligawa en Kandy, uno de los templos budistas más sagrados del mundo. Sea testigo de rituales tradicionales y admire la hermosa arquitectura kandiana del templo.',
          },
          {
            type: 'Experiencia cultural',
            title: 'Espectáculo de danza tradicional de Kandy',
            description:
              'Disfrute de un espectáculo de danza nocturno con percusión kandiana tradicional, caminata sobre fuego y coloridos trajes que muestran el rico patrimonio artístico de Sri Lanka.',
          },
          {
            type: 'Alojamiento',
            title: 'Thilanka Hotel Kandy, hotel de 4 estrellas',
            description: 'Noche en Thilanka Hotel Kandy, hotel de 4 estrellas (o similar).',
            extra: ['Desayuno y cena incluidos', 'Hotel de 4 estrellas'],
          },
        ],
      },
      {
        title: 'De Kandy a Nuwara Eliya: el pintoresco país del té',
        activities: [
          {
            type: 'Naturaleza',
            title: 'Jardines Botánicos Reales de Peradeniya',
            description:
              'Explore uno de los jardines botánicos más bellos de Asia, con orquídeas exóticas, avenidas de palmeras, plantas medicinales y jardines maravillosamente diseñados junto al río Mahaweli.',
          },
          {
            type: 'Naturaleza',
            title: 'Cascada de Ramboda',
            description:
              'Parada en las cascadas de Ramboda, una de las más altas de Sri Lanka, rodeada de pintorescas plantaciones de té y aire fresco de montaña.',
          },
          {
            type: 'Experiencia del té',
            title: 'Visita a una fábrica y plantación de té',
            description:
              'Descubra cómo se produce el famoso té de Ceilán, de la hoja a la taza. Camine entre exuberantes plantaciones de té y disfrute de una cata fresca en las tierras altas de Sri Lanka.',
          },
          {
            type: 'Alojamiento',
            title: 'Hotel Yara Nuwara Eliya',
            description: 'Noche en el Yara Nuwara Eliya (o similar).',
            extra: ['Desayuno y cena incluidos', 'Hotel de 4 estrellas'],
          },
        ],
      },
      {
        title: 'De Nuwara Eliya a Ella: paisajes de montaña',
        activities: [
          {
            type: 'Viaje en tren',
            title: 'Tren panorámico de Nanu Oya a Hali Ela',
            description:
              'Suba al tren en Nanu Oya y viaje entre plantaciones de té, montañas neblinosas y túneles, pasando por Ella y el Nine Arch Bridge, hasta Hali Ela. Su conductor le espera en Hali Ela. El billete está incluido, según disponibilidad.',
          },
          {
            type: 'Visite guiada',
            title: 'Nine Arch Bridge',
            description:
              'El majestuoso Nine Arch Bridge es una de las muchas razones para hacer esta parada. Este impresionante puente entre Ella y la estación de Demodara es una de las maravillas de la ingeniería de principios del siglo XX.',
          },
          {
            type: 'Visite guiada',
            title: 'Little Adam’s Peak',
            description:
              'Con una altura de 1141 m, la caminata desde la entrada dura entre 30 y 45 minutos. Las vistas desde la cima son increíbles: un panorama de 360 grados con nubes en movimiento es todo un espectáculo.',
          },
          {
            type: 'Alojamiento',
            title: 'Oak Ray Ella Gap Hotel',
            description: 'Alojamiento en el Oak Ray Ella Gap Hotel o similar, con desayuno y cena.',
            extra: ['Hotel de 4 estrellas (Premium)', 'Baño privado'],
          },
        ],
      },
      {
        title: 'De Ella al safari en Udawalawe y la costa suroeste',
        activities: [
          {
            type: 'Cascada',
            title: 'Cataratas de Ravana',
            description:
              'Parada en las cataratas de Ravana, una de las más pintorescas de Sri Lanka, en la carretera entre Ella y Wellawaya.',
          },
          {
            type: 'Safari',
            title: 'Safari en el Parque Nacional de Udawalawe',
            description:
              'Safari en jeep por el Parque Nacional de Udawalawe, uno de los mejores lugares de Sri Lanka para ver elefantes salvajes todo el año, además de búfalos, cocodrilos y muchas aves. El jeep y la entrada al parque se pagan en el lugar.',
          },
          {
            type: 'Conservación',
            title: 'Proyecto de conservación de tortugas marinas',
            description:
              'Visite un centro de conservación de tortugas marinas en la costa sur y conozca la protección de la fauna marina, los programas de incubación y los esfuerzos de rehabilitación.',
          },
        ],
      },
    ],
  },
  pl: {
 title: 'Prywatna wycieczka objazdowa po Sri Lance 5 dni | Dziedzictwo kulturowe, wyżyny i safari',
 description:
 'Prywatna wycieczka po Sri Lance na 5 dni z kierowcą: Sigiriya, Kandy, kraina herbaty, Ella, safari w Udawalawe i południowy zachód. Rezerwacja bezpośrednia.',
 duration: '5 dni',
 persons: '1 do 20 osób',
 tourType: 'Wycieczka',
 overview:
 'Odkryj najważniejsze atrakcje Sri Lanki podczas tej idealnie zbalansowanej pięciodniowej prywatnej wycieczki. Przemierz Trójkąt Kulturowy, zwiedź Skalną Fortecę Sigiriya, odwiedź świętą Świątynię Zęba Buddy w Kandy, przejedź przez mgliste plantacje herbaty w Nuwara Eliya, przeżyj emocjonujące safari w Parku Narodowym Udawalawe i odpocznij na przepięknym południowo zachodnim wybrzeżu. Dzięki prywatnemu transportowi, doświadczonemu kierowcy przewodnikowi mówiącemu po angielsku oraz komfortowym opcjom noclegowym ta wycieczka oferuje idealne połączenie kultury, natury, dzikiej przyrody i relaksu. To doskonały wybór dla par, rodzin i małych grup.',
 includes: PACKAGE_INCLUDES_TRAIN_NANU_OYA_HALI_ELA.pl,
 excludes: PACKAGE_EXCLUDES.pl,
 seoIntro:
 'Pięć dni pozwala odkryć Trójkąt Kulturowy, wyżyny herbaciane i korytarz dzikiej przyrody Sri Lanki podczas jednej prywatnej podróży. Od słoni w Pinnawali i zgromadzeń w Minneriya blisko Sigiriya, przez wspinaczkę na Lion Rock, ceremonie w Świątyni Zęba w Kandy, plantacje herbaty w Nuwara Eliya, aż po safari jeepem w Udawalawe, ta trasa Sundown Tours łączy dziedzictwo UNESCO z praktycznymi doświadczeniami. Kierowca przewodnik zajmuje się krętymi górskimi drogami i wczesnymi wyjazdami na safari, a Państwo podróżują klimatyzowanym pojazdem z nielimitowanym przebiegiem. Nocleg w hotelach czterogwiazdkowych ze śniadaniem i kolacją jest wliczony w cenę pakietu; opłaty za wstęp trzymamy osobno, dzięki czemu sami decydują Państwo o opcjonalnych przystankach. Idealne dla par i rodzin, które chcą więcej niż w czterodniowym wyjeździe, ale nie chcą poświęcać całego tygodnia.',
 highlights: [
 'Skalna forteca Sigiriya, safari ze słoniami w Minneriya i najważniejsze punkty Trójkąta Kulturowego',
 'Świątynia Zęba w Kandy, ogrody przypraw i tradycyjny pokaz tańca',
 'Pociąg z Nanu Oya do Hali Ela, kraina herbaty Nuwara Eliya i wodospady Ramboda',
 'Safari jeepem w Parku Narodowym Udawalawe i wizyta w ośrodku ochrony żółwi',
 'Elastyczny prywatny transport z anglojęzycznym kierowcą przewodnikiem i nielimitowanym przebiegiem',
 ],
 whoIsFor:
 'Idealna dla osób odwiedzających Sri Lankę po raz pierwszy, rodzin i par, które chcą połączyć kulturę, wyżyny i dziką przyrodę w pięć dni. Wejście na Sigiriyę jest strome, więc umiarkowana kondycja pomaga; na życzenie możemy je zastąpić Pidurangalą lub łatwiejszą trasą.',
 bestTimeNote:
 'Przez cały rok. Trójkąt Kulturowy najlepiej odwiedzać od maja do września, a wyżyny i wybrzeże na południowym zachodzie są najsuchsze od grudnia do kwietnia. Parki safari dobieramy do pory roku i zgromadzeń słoni.',
 faq: [
 {
 q: 'Czy zakwaterowanie w hotelu jest wliczone w cenę pięciodniowej wycieczki?',
 a: 'Tak. Wybrane hotele czterogwiazdkowe ze śniadaniem i kolacją są wliczone w cenę pakietu.',
 },
 {
 q: 'Które parki safari odwiedzamy podczas tej wycieczki?',
 a: 'Dwa. Pierwszego dnia Minneriya lub Kaudulla, zależnie od tego, gdzie gromadzą się słonie. Piątego dnia Park Narodowy Udawalawe. Za jeepa i wstęp do parków płaci się na miejscu.',
 },
 {
 q: 'Ile czasu zajmuje jazda między Sigiriya, Kandy i południowym wybrzeżem?',
 a: 'W najdłuższych dniach przejazdu należy liczyć się z 3 do 5 godzinami jazdy. Trasy przerywamy ogrodami przypraw, punktami widokowymi i przystankami na posiłki, aby tempo było komfortowe dla rodzin i seniorów.',
 },
      {
        q: 'Jak zarezerwować bezpośrednio tę prywatną wycieczkę objazdową po Sri Lance na 5 dni?',
        a: 'Prosimy przesłać daty podróży, liczbę osób i preferowaną kategorię hotelu przez formularz rezerwacji, WhatsApp lub mailem. Nasz lokalny zespół odpowie jasną ceną i planem na miarę. Rezerwują Państwo bezpośrednio u nas, bez pośredników.',
      },
],
 days: [
 {
 title: 'Z lotniska do Sigiriyi: słonie i przygoda safari',
 activities: [
 {
 type: 'Przyjazd',
 title: 'Odbiór z lotniska',
 description:
 'Spotkaj się ze swoim profesjonalnym kierowcą przewodnikiem na Międzynarodowym Lotnisku Bandaranaike i zacznij swoją prywatną podróż po Sri Lance w kierunku Trójkąta Kulturowego.',
 },
 {
 type: 'Spotkanie z dziką przyrodą',
 title: 'Sierociniec słoni w Pinnawali',
 description:
 'Odwiedź sierociniec słoni w Pinnawali, znane sanktuarium opiekujące się uratowanymi i osieroconymi słoniami. Obserwuj słonie z bliska i, w zależności od godziny, zobacz ich niezapomnianą kąpiel w rzece.',
 },
 {
 type: 'Safari',
 title: 'Safari w Parku Narodowym Minneriya',
 description:
 'Przeżyj emocjonujące safari 4x4 w Parku Narodowym Minneriya, znanym z „Zgromadzenia”, jednego z największych skupisk dzikich słoni w Azji. Zobacz słonie, jelenie, bawoły i bogatą awifaunę.',
 },
 {
 type: 'Nocleg',
 title: 'Kassapa Lions Rock, hotel 4 gwiazdki',
 description: 'Nocleg w Kassapa Lions Rock, hotel 4 gwiazdki (lub podobnym).',
 extra: ['Śniadanie i kolacja wliczone'],
 },
 ],
 },
 {
 title: 'Z Sigiriyi do Kandy: dziedzictwo kulturowe',
 activities: [
 {
 type: 'Wycieczka z przewodnikiem',
 title: 'Skalna Forteca Sigiriya',
 description:
 'Wspinaj się na wpisaną na listę UNESCO Skalną Fortecę Lwa w Sigiriya, królewski pałac z V wieku wznoszący się dramatycznie nad dżunglą. Odkryj starożytne freski, Lustrzany Mur i panoramiczny widok ze szczytu.',
 },
 {
 type: 'Wycieczka z przewodnikiem',
 title: 'Świątynia Zęba Buddy',
 description:
 'Odwiedź Sri Dalada Maligawa w Kandy, jedną z najświętszych buddyjskich świątyń na świecie. Zobacz tradycyjne rytuały i podziwiaj piękną kandyjską architekturę świątyni.',
 },
 {
 type: 'Doświadczenie kulturowe',
 title: 'Pokaz tradycyjnych tańców kandyjskich',
 description:
 'Obejrzyj wieczorny pokaz tańca z tradycyjnymi kandyjskimi bębnami, chodzeniem po ogniu i barwnymi kostiumami, prezentującymi bogate artystyczne dziedzictwo Sri Lanki.',
 },
 {
 type: 'Nocleg',
 title: 'Thilanka Hotel Kandy, hotel 4 gwiazdki',
 description: 'Nocleg w Thilanka Hotel Kandy, hotel 4 gwiazdki (lub podobnym).',
 extra: ['Śniadanie i kolacja wliczone', 'Hotel czterogwiazdkowy'],
 },
 ],
 },
 {
 title: 'Z Kandy do Nuwara Eliya: malownicza kraina herbaty',
 activities: [
 {
 type: 'Natura',
 title: 'Królewskie Ogrody Botaniczne w Peradeniya',
 description:
 'Zwiedź jeden z najpiękniejszych ogrodów botanicznych Azji, z egzotycznymi orchideami, wysokimi alejami palm, roślinami leczniczymi i pięknie zaprojektowanymi terenami wzdłuż rzeki Mahaweli.',
 },
 {
 type: 'Natura',
 title: 'Wodospad Ramboda',
 description:
 'Zatrzymaj się przy wodospadzie Ramboda, jednym z najwyższych na Sri Lance, otoczonym malowniczymi plantacjami herbaty i chłodnym górskim powietrzem.',
 },
 {
 type: 'Doświadczenie z herbatą',
 title: 'Wizyta w fabryce i na plantacji herbaty',
 description:
 'Poznaj proces produkcji słynnej herbaty cejlońskiej, od liścia do filiżanki. Przejdź się przez bujne plantacje herbaty i skosztuj świeżej herbaty w górskiej krainie Sri Lanki.',
 },
 {
 type: 'Nocleg',
 title: 'Hotel Yara Nuwara Eliya',
 description: 'Nocleg w Yara Nuwara Eliya (lub podobnym).',
 extra: ['Śniadanie i kolacja wliczone', 'Hotel czterogwiazdkowy'],
 },
 ],
 },
 {
 title: 'Z Nuwara Eliya do Elli: górskie panoramy',
 activities: [
 {
   type: 'Przejazd pociągiem',
   title: 'Widokowy pociąg z Nanu Oya do Hali Ela',
   description:
     'Wsiądź do pociągu w Nanu Oya i jedź wśród plantacji herbaty, mglistych gór i tuneli, przez Ellę i most Nine Arch, do Hali Ela. Kierowca czeka na Ciebie w Hali Ela. Bilet jest w cenie, w zależności od dostępności.',
 },
 {
 type: 'Wycieczka z przewodnikiem',
 title: 'Most Nine Arch',
 description:
 'Majestatyczny most Nine Arch to jeden z wielu powodów, by się tu zatrzymać. Ten wspaniały most między Ellą a stacją Demodara to jeden z inżynieryjnych cudów początku XX wieku.',
 },
 {
 type: 'Wycieczka z przewodnikiem',
 title: 'Little Adam’s Peak',
 description:
 'Szczyt ma wysokość 1141 m, a wejście zajmuje 30 do 45 minut. Widoki ze szczytu są niesamowite, a panorama 360 stopni z przepływającymi obłokami to prawdziwa uczta dla oczu.',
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
 title: 'Z Elli na safari w Udawalawe i południowo zachodnie wybrzeże',
 activities: [
 {
   type: 'Wodospad',
   title: 'Wodospad Ravana',
   description:
     'Zatrzymaj się przy wodospadzie Ravana, jednym z najbardziej malowniczych wodospadów Sri Lanki, przy drodze między Ellą a Wellawayą.',
 },
 {
   type: 'Safari',
   title: 'Safari w Parku Narodowym Udawalawe',
   description:
     'Safari jeepem w Parku Narodowym Udawalawe, jednym z najlepszych miejsc na Sri Lance do oglądania dzikich słoni przez cały rok, a także bawołów, krokodyli i wielu ptaków. Za jeepa i wstęp do parku płaci się na miejscu.',
 },
 {
 type: 'Ochrona przyrody',
 title: 'Projekt Ochrony Żółwi Morskich',
 description:
 'Odwiedź centrum ochrony żółwi morskich na południowym wybrzeżu i poznaj programy ochrony fauny morskiej, wylęgarnie i działania rehabilitacyjne.',
 },
 ],
 },
 ],
 },
  ru: {
    title: 'Частный тур по Шри Ланке на 5 дней | Культурное наследие, горная страна и сафари',
    description:
      'Частный тур по Шри Ланке на 5 дней с водителем: Сигирия, Канди, чайный край, Элла, сафари в Удавалаве и юго западное побережье. Бронь напрямую.',
    duration: '5 дней',
    persons: 'от 1 до 20 человек',
    tourType: 'Тур',
    overview:
      'Откройте для себя главные достопримечательности Шри Ланки в этом идеально сбалансированном частном туре на 5 дней. Проедьте через Культурный треугольник, исследуйте скальную крепость Сигирия, посетите священный Храм Зуба Будды в Канди, пройдитесь по туманным чайным плантациям Нувара Элии, насладитесь увлекательным сафари в национальном парке Удавалаве и отдохните на прекрасном юго западном побережье. Благодаря частному транспорту, опытному англоговорящему водителю и гиду и отелям категории 4 звезды с завтраком и ужином этот тур предлагает идеальное сочетание культуры, природы, дикой природы и отдыха: идеально для пар, семей и небольших групп.',
    includes: PACKAGE_INCLUDES_TRAIN_NANU_OYA_HALI_ELA.ru,
    excludes: PACKAGE_EXCLUDES.ru,
    seoIntro:
      'Пять дней открывают Культурный треугольник, чайные горы и коридор дикой природы Шри Ланки в рамках одной частной поездки. От слонов Пиннавелы и скоплений в Миннерии рядом с Сигирией, через восхождение на Львиную скалу, церемонии в Храме Зуба в Канди, чайные плантации Нувара Элии и джип сафари в Удавалаве этот маршрут Sundown Tours сочетает наследие ЮНЕСКО с живыми впечатлениями. Ваш водитель и гид берёт на себя извилистые горные дороги и ранние выезды на сафари, пока вы путешествуете в кондиционированном автомобиле с неограниченным пробегом. Проживание в отелях категории 4 звезды с завтраком и ужином включено; входные билеты мы держим отдельно, чтобы вы сами управляли дополнительными остановками. Идеально для пар и семей, которым нужно больше глубины, чем в четырёхдневном туре, но без обязательств на целую неделю.',
    highlights: [
      'Скальная крепость Сигирия, слоновье сафари в Миннерии и главные достопримечательности Культурного треугольника',
      'Храм Зуба в Канди, сады специй и традиционное танцевальное представление',
      'Поезд из Нану Ойя в Хали Элу, чайный край Нувара Элия и водопады Рамбода',
      'Джип сафари в национальном парке Удавалаве и визит в центр по охране черепах',
      'Гибкий частный транспорт с англоговорящим водителем и гидом и неограниченным пробегом',
    ],
    whoIsFor:
      'Подходит тем, кто впервые приезжает на Шри Ланку, семьям и парам, которые хотят объединить культуру, горный край и дикую природу за пять дней. Подъём на Сигирию крутой, поэтому пригодится умеренная физическая форма; по запросу можно заменить его на Пидурангалу или более лёгкий маршрут.',
    bestTimeNote:
      'Круглый год. Культурный треугольник лучше всего посещать с мая по сентябрь, а в горном крае и на юго западном побережье суше всего с декабря по апрель. Парки для сафари мы подбираем по сезону и по скоплениям слонов.',
    faq: [
      {
        q: 'Включено ли проживание в отеле в стоимость пятидневного тура?',
        a: 'Да. Выбранные отели 4 звезды с завтраком и ужином включены в пакет.',
      },
      {
        q: 'Какие парки для сафари мы посещаем в этом туре?',
        a: 'Два. В день 1 это Миннерия или Каудулла, в зависимости от того, где собираются слоны. В день 5 это национальный парк Удавалаве. Джип и вход в парки оплачиваются на месте.',
      },
      {
        q: 'Сколько времени занимает дорога между Сигирией, Канди и южным побережьем?',
        a: 'В самые долгие дни переезда рассчитывайте на время в пути от 3 до 5 часов. Мы разбиваем поездки садами специй, смотровыми площадками и остановками на еду, чтобы темп был комфортным для семей и пожилых людей.',
      },
      {
        q: 'Как забронировать напрямую этот частный тур по Шри Ланке на 5 дней?',
        a: 'Отправьте даты поездки, число путешественников и желаемую категорию отелей через форму бронирования, WhatsApp или по электронной почте. Наша местная команда ответит с понятной ценой и маршрутом под вас. Вы бронируете напрямую у нас, без посредников.',
      },
],
    days: [
      {
        title: 'От аэропорта до Сигирии: слоны и сафари приключение',
        activities: [
          {
            type: 'Прибытие',
            title: 'Встреча в аэропорту',
            description:
              'Встретьтесь с профессиональным водителем и гидом в международном аэропорту Бандаранаике и начните частное путешествие по Шри Ланке в направлении Культурного треугольника.',
          },
          {
            type: 'Знакомство с животными',
            title: 'Приют для слонов Пиннавела',
            description:
              'Посетите приют для слонов Пиннавела известный центр, заботящийся о спасённых и осиротевших слонах. Понаблюдайте за слонами вблизи и, в зависимости от времени, за их незабываемым купанием в реке.',
          },
          {
            type: 'Сафари',
            title: 'Сафари в национальном парке Миннерия',
            description:
              'Отправьтесь в увлекательное джип сафари по национальному парку Миннерия, известному «Сбором слонов» одним из крупнейших скоплений диких слонов в Азии. Увидите слонов, оленей, буйволов и разнообразных птиц.',
          },
          {
            type: 'Проживание',
            title: 'Kassapa Lions Rock, отель 4 звезды',
            description: 'Ночь в Kassapa Lions Rock, отель 4 звезды (или подобном).',
            extra: ['Завтрак и ужин включены'],
          },
        ],
      },
      {
        title: 'От Сигирии до Канди: культурное наследие',
        activities: [
          {
            type: 'Экскурсия с гидом',
            title: 'Скальная крепость Сигирия',
            description:
              'Поднимитесь на крепость Львиной скалы Сигирия, объект ЮНЕСКО королевский дворец V века, возвышающийся над джунглями. Откройте для себя древние фрески, Зеркальную стену и панорамный вид с вершины.',
          },
          {
            type: 'Экскурсия с гидом',
            title: 'Храм Зуба Будды',
            description:
              'Посетите Шри Далада Малигава в Канди, один из самых священных буддийских храмов в мире. Понаблюдайте за традиционными ритуалами и полюбуйтесь красивой канди архитектурой храма.',
          },
          {
            type: 'Культурная программа',
            title: 'Танцевальное шоу Канди',
            description:
              'Насладитесь вечерним танцевальным представлением с традиционными кандийскими барабанами, хождением по огню и яркими костюмами, демонстрирующими богатое художественное наследие Шри Ланки.',
          },
          {
            type: 'Проживание',
            title: 'Thilanka Hotel Kandy, отель 4 звезды',
            description: 'Ночь в Thilanka Hotel Kandy, отель 4 звезды (или подобном).',
            extra: ['Завтрак и ужин включены', 'Отель 4 звезды'],
          },
        ],
      },
      {
        title: 'От Канди до Нувара Элии: живописный чайный край',
        activities: [
          {
            type: 'Природа',
            title: 'Королевский ботанический сад Перадения',
            description:
              'Исследуйте один из самых красивых ботанических садов Азии с экзотическими орхидеями, высокими пальмовыми аллеями, лекарственными растениями и прекрасно спланированными территориями вдоль реки Махавели.',
          },
          {
            type: 'Природа',
            title: 'Водопад Рамбода',
            description:
              'Остановка у водопада Рамбода, одного из самых высоких водопадов Шри Ланки, окружённого живописными чайными плантациями и прохладным горным воздухом.',
          },
          {
            type: 'Чайный опыт',
            title: 'Посещение чайной фабрики и плантации',
            description:
              'Узнайте, как производится всемирно известный цейлонский чай от листа до чашки. Пройдитесь по пышным чайным плантациям и попробуйте свежий чай в горной местности Шри Ланки.',
          },
          {
            type: 'Проживание',
            title: 'Hotel Yara Nuwara Eliya',
            description: 'Ночь в Yara Nuwara Eliya (или подобном).',
            extra: ['Завтрак и ужин включены', 'Отель 4 звезды'],
          },
        ],
      },
      {
        title: 'От Нувара Элии до Эллы: горные пейзажи',
        activities: [
          {
            type: 'Поездка на поезде',
            title: 'Поезд из Нану Ойя в Хали Элу',
            description:
              'Сядьте на поезд в Нану Ойя и проедьте мимо чайных плантаций, туманных гор и через тоннели, через Эллу и по мосту Девяти Арок до Хали Элы. Водитель встретит вас в Хали Эле. Билет включён при наличии мест.',
          },
          {
            type: 'Экскурсия с гидом',
            title: 'Мост Девяти Арок',
            description:
              'Величественный мост Девяти Арок, одна из многих причин остановиться здесь. Этот впечатляющий мост между Эллой и станцией Демодара это одно из инженерных чудес начала XX века.',
          },
          {
            type: 'Экскурсия с гидом',
            title: 'Малый пик Адама',
            description:
              'Высотой 1141 м, подъём от входа занимает от 30 до 45 минут. Виды с вершины невероятны панорама на 360 градусов с проплывающими облаками настоящее удовольствие для глаз.',
          },
          {
            type: 'Проживание',
            title: 'Oak Ray Элла Гэп Hotel',
            description: 'Проживание в Oak Ray Элла Гэп Hotel или подобном с завтраком и ужином.',
            extra: ['Отель 4 звезды (Премиум)', 'Отдельная ванная комната'],
          },
        ],
      },
      {
        title: 'Из Эллы на сафари в Удавалаве и юго западное побережье',
        activities: [
          {
            type: 'Водопад',
            title: 'Водопад Равана',
            description:
              'Остановка у водопада Равана, одного из самых живописных водопадов Шри Ланки на дороге между Эллой и Веллавайей.',
          },
          {
            type: 'Сафари',
            title: 'Сафари в национальном парке Удавалаве',
            description:
              'Джип сафари в национальном парке Удавалаве, одном из лучших мест Шри Ланки, где диких слонов можно увидеть круглый год, а также буйволов, крокодилов и множество птиц. Джип и вход в парк оплачиваются на месте.',
          },
          {
            type: 'Охрана природы',
            title: 'Проект по охране морских черепах',
            description:
              'Посетите центр по охране морских черепах на южном побережье и узнайте о защите морской фауны, программах инкубации и мерах по восстановлению популяции.',
          },
        ],
      },
    ],
  },
  nl: {
    title: 'Privérondreis van 5 dagen door Sri Lanka | Cultureel erfgoed, heuvelland en wildsafari',
    description:
      'Privérondreis van 5 dagen door Sri Lanka met chauffeur: Sigiriya, Kandy, theeland, Ella, safari in Udawalawe en zuidwestkust. Boek rechtstreeks.',
    duration: '5 dagen',
    persons: '1 tot 20 personen',
    tourType: 'Rondreis',
    overview:
      'Ontdek de hoogtepunten van Sri Lanka tijdens deze evenwichtige privérondreis van 5 dagen. Reis door de Culturele Driehoek, beklim de rotsvesting van Sigiriya, bezoek de heilige Tempel van de Tand in Kandy, rijd door de nevelige theeplantages van Nuwara Eliya, maak een spannende safari in Nationaal Park Udawalawe en kom tot rust aan de mooie zuidwestkust. Met privévervoer, een ervaren Engelssprekende chauffeurgids en comfortabele overnachtingen biedt deze reis de juiste mix van cultuur, natuur, wilde dieren en ontspanning. Geschikt voor stellen, gezinnen en kleine groepen.',
    includes: PACKAGE_INCLUDES_TRAIN_NANU_OYA_HALI_ELA.nl,
    excludes: PACKAGE_EXCLUDES.nl,
    seoIntro:
      'In vijf dagen ziet u de Culturele Driehoek, het heuvelland en het wildgebied van Sri Lanka in één privéreis. Van de olifanten in Pinnawala en de samenkomsten in Minneriya bij Sigiriya tot de beklimming van de Leeuwenrots, de ceremonies rond de tandrelikwie in Kandy, de theeplantages van Nuwara Eliya en een jeepsafari in Udawalawe: deze route van Sundown Tours verbindt werelderfgoed van UNESCO met ervaringen van dichtbij. Uw chauffeurgids neemt de bochtige bergwegen en het vroege vertrek voor de safari voor zijn rekening, terwijl u reist in een privévoertuig met airconditioning en een onbeperkt aantal kilometers. De overnachtingen zijn inclusief ontbijt en avondeten in hotels met 4 sterren. Entreegelden houden wij apart, zodat u zelf bepaalt welke stops u maakt. Geschikt voor stellen en gezinnen. U krijgt meer diepgang dan bij een kennismaking van vier dagen, zonder u voor een volle week vast te leggen.',
    highlights: [
      'Rotsvesting van Sigiriya, olifantensafari in Minneriya en hoogtepunten van de Culturele Driehoek',
      'Tempel van de Tand in Kandy, specerijentuinen en een traditionele dansvoorstelling',
      'Treinrit van Nanu Oya naar Hali Ela, theeland Nuwara Eliya en de Ramboda watervallen',
      'Jeepsafari in Nationaal Park Udawalawe en een bezoek aan een project voor zeeschildpadden',
      'Flexibel privévervoer met een Engelssprekende chauffeurgids en een onbeperkt aantal kilometers',
    ],
    whoIsFor:
      'Ideaal voor wie voor het eerst naar Sri Lanka komt, voor gezinnen en stellen die in vijf dagen cultuur, heuvelland en wilde dieren willen combineren. De klim naar Sigiriya is steil, dus een redelijke conditie helpt; op verzoek vervangen we die door Pidurangala of een lichtere route.',
    bestTimeNote:
      'Het hele jaar door. De Culturele Driehoek is vooral aan te raden van mei tot september, terwijl het heuvelland en de zuidwestkust van december tot april het droogst zijn. We kiezen de safariparken op basis van het seizoen en de olifantenbijeenkomsten.',
    faq: [
      {
        q: 'Is de hotelovernachting inbegrepen in de prijs van de tour van 5 dagen?',
        a: 'Ja. Geselecteerde hotels met 4 sterren, met dagelijks ontbijt en avondeten, zijn in het pakket inbegrepen.',
      },
      {
        q: 'Welke safariparken bezoeken wij tijdens deze reis?',
        a: 'Twee. Op dag 1 gaat u naar Minneriya of Kaudulla, afhankelijk van waar de olifanten samenkomen. Op dag 5 bezoekt u Nationaal Park Udawalawe. De jeep en de toegang tot de parken betaalt u ter plaatse.',
      },
      {
        q: 'Hoeveel rijtijd zit er tussen Sigiriya, Kandy en de zuidkust?',
        a: 'Reken op 3 tot 5 uur op de dagen met de langste ritten. Wij onderbreken de ritten met specerijentuinen, uitzichtpunten en pauzes om te eten, zodat het tempo prettig blijft voor gezinnen en senioren.',
      },
      {
        q: 'Hoe boek ik deze privérondreis van 5 dagen door Sri Lanka rechtstreeks?',
        a: 'Stuur uw reisdata, groepsgrootte en gewenste hotelcategorie via het boekingsformulier, WhatsApp of per mail. Ons lokale team antwoordt met een duidelijke prijs en een plan op maat. U boekt rechtstreeks bij ons, zonder tussenpersonen.',
      },
],
    days: [
      {
        title: 'Van de luchthaven naar Sigiriya: olifanten en safari',
        activities: [
          {
            type: 'Aankomst',
            title: 'Ophalen op de luchthaven',
            description:
              'U ontmoet uw professionele chauffeurgids op de internationale luchthaven Bandaranaike en begint uw privéreis door Sri Lanka richting de Culturele Driehoek.',
          },
          {
            type: 'Dierenbeleving',
            title: 'Olifantenweeshuis van Pinnawala',
            description:
              'Bezoek het olifantenweeshuis van Pinnawala, een bekend opvangcentrum voor geredde en verweesde olifanten. U ziet de olifanten van dichtbij en, als het tijdstip het toelaat, hoe ze in de rivier baden.',
          },
          {
            type: 'Safari',
            title: 'Safari in Nationaal Park Minneriya',
            description:
              'Maak een spannende jeepsafari met een 4x4 in Nationaal Park Minneriya, bekend om "The Gathering", een van de grootste samenkomsten van wilde olifanten in Azië. U ziet olifanten, herten, buffels en allerlei vogelsoorten.',
          },
          {
            type: 'Overnachting',
            title: 'Kassapa Lions Rock, 4 sterren hotel',
            description: 'Overnachting in Kassapa Lions Rock, 4 sterren hotel (of vergelijkbaar).',
            extra: ['Ontbijt en avondeten inbegrepen'],
          },
        ],
      },
      {
        title: 'Van Sigiriya naar Kandy: cultureel erfgoed',
        activities: [
          {
            type: 'Rondleiding',
            title: 'Rotsvesting van Sigiriya',
            description:
              'Beklim de Leeuwenrots van Sigiriya, een rotsvesting op de werelderfgoedlijst van UNESCO. Dit koninklijk paleis uit de 5e eeuw rijst indrukwekkend op boven de junglevlakte. Bekijk de oude fresco’s, de Spiegelmuur en het panorama vanaf de top.',
          },
          {
            type: 'Rondleiding',
            title: 'Tempel van de Tand',
            description:
              'Bezoek Sri Dalada Maligawa in Kandy, een van de heiligste boeddhistische tempels ter wereld. U ziet traditionele rituelen en de mooie Kandyaanse architectuur van de tempel.',
          },
          {
            type: 'Culturele ervaring',
            title: 'Kandyaanse culturele dansshow',
            description:
              'Geniet in de avond van een culturele dansvoorstelling, met traditioneel Kandyaans trommelspel, vuurlopen en kleurrijke kostuums die het rijke artistieke erfgoed van Sri Lanka laten zien.',
          },
          {
            type: 'Overnachting',
            title: 'Thilanka Hotel Kandy, 4 sterren hotel',
            description: 'Overnachting in Thilanka Hotel Kandy, 4 sterren hotel (of vergelijkbaar).',
            extra: ['Ontbijt en avondeten inbegrepen', 'Hotel met 4 sterren'],
          },
        ],
      },
      {
        title: 'Van Kandy naar Nuwara Eliya: groen theeland',
        activities: [
          {
            type: 'Natuur',
            title: 'Koninklijke Botanische Tuinen van Peradeniya',
            description:
              'Verken een van de mooiste botanische tuinen van Azië, met exotische orchideeën, hoge palmenlanen, geneeskrachtige planten en zorgvuldig aangelegde tuinen langs de rivier de Mahaweli.',
          },
          {
            type: 'Natuur',
            title: 'Ramboda Falls',
            description:
              'Stop bij Ramboda Falls, een van de hoogste watervallen van Sri Lanka, omgeven door theeplantages en koele berglucht.',
          },
          {
            type: 'Theebeleving',
            title: 'Bezoek aan theefabriek en plantage',
            description:
              'Ontdek hoe de wereldberoemde Ceylonthee wordt gemaakt, van blad tot kopje. Wandel door weelderige theeplantages en proef verse thee in het heuvelland van Sri Lanka.',
          },
          {
            type: 'Overnachting',
            title: 'Hotel Yara Nuwara Eliya',
            description: 'Overnachting in Yara Nuwara Eliya (of vergelijkbaar).',
            extra: ['Ontbijt en avondeten inbegrepen', 'Hotel met 4 sterren'],
          },
        ],
      },
      {
        title: 'Van Nuwara Eliya naar Ella: berglandschap',
        activities: [
          {
            type: 'Treinrit',
            title: 'Treinrit van Nanu Oya naar Hali Ela',
            description:
              'U stapt in Nanu Oya op de trein en reist langs theeplantages, nevelige bergen en door tunnels, via Ella en over de Nine Arch Bridge, naar Hali Ela. Uw chauffeur wacht u op in Hali Ela. Het treinkaartje is inbegrepen, afhankelijk van beschikbaarheid.',
          },
          {
            type: 'Rondleiding',
            title: 'Nine Arch Bridge',
            description:
              'De majestueuze Nine Arch Bridge is een belangrijke reden om Ella te bezoeken. De brug tussen Ella en station Demodara is een technisch hoogstandje uit het begin van de 20e eeuw.',
          },
          {
            type: 'Rondleiding',
            title: 'Little Adam’s Peak',
            description:
              'De top ligt op 1141 m. Vanaf de ingang duurt de wandeling 30 tot 45 minuten. Het uitzicht vanaf de top is bijzonder: een panorama van 360 graden, terwijl wolken over de berg trekken.',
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
        title: 'Van Ella naar de safari in Udawalawe en de zuidwestkust',
        activities: [
          {
            type: 'Waterval',
            title: 'Ravana Falls',
            description:
              'Stop bij Ravana Falls, een van de mooiste watervallen van Sri Lanka, langs de weg van Ella naar Wellawaya.',
          },
          {
            type: 'Safari',
            title: 'Safari in Nationaal Park Udawalawe',
            description:
              'Jeepsafari in Nationaal Park Udawalawe, een van de beste plekken in Sri Lanka om het hele jaar wilde olifanten te zien, en ook buffels, krokodillen en veel vogels. De jeep en de toegang tot het park betaalt u ter plaatse.',
          },
          {
            type: 'Natuurbehoud',
            title: 'Beschermingsproject voor zeeschildpadden',
            description:
              'Bezoek een centrum voor zeeschildpadden aan de zuidkust. U hoort meer over de bescherming van het zeeleven, het uitbroeden van eieren en de revalidatie van dieren.',
          },
        ],
      },
    ],
  },

  ja: {
    title: '5日間 スリランカ貸切ツアー | 文化遺産、高原地帯、野生動物のサファリ',
    description: 'ドライバー付き5日間のスリランカ貸切ツアー。シーギリヤ、キャンディ、紅茶の産地、エッラ、ウダワラウェのサファリ、南西海岸まで。直接予約で無料お見積もり。',
    duration: '5日間',
    persons: '1名から20名',
    tourType: '周遊ツアー',
    overview:
      'バランスのよい5日間の貸切周遊で、スリランカの見どころを巡ります。\n\n文化三角地帯を抜け、シーギリヤ・ロックを探検し、キャンディの仏歯寺を訪ね、ヌワラエリヤの霧の茶畑を旅し、ウダワラウェ国立公園のサファリを楽しみ、美しい南西海岸でくつろぎます。\n\n専用車、経験豊富な英語を話すドライバーガイド、快適な宿泊で、文化、自然、野生動物、くつろぎをバランスよく味わえ、カップル、ご家族、少人数のグループに最適です。',
    includes: PACKAGE_INCLUDES_TRAIN_NANU_OYA_HALI_ELA.ja,
    excludes: PACKAGE_EXCLUDES.ja,
    seoIntro:
      '5日間で、スリランカの文化三角地帯、高原地帯、野生動物の回廊を、1回の貸切の旅で巡れます。ピンナワラのゾウとシーギリヤ近くのミンネリヤの群れから、シーギリヤ・ロックの登頂、キャンディの仏歯寺の儀式、ヌワラエリヤの茶園、ウダワラウェのジープサファリまで、このSundown Toursのルートは、ユネスコ世界遺産と体験をバランスよく組み合わせます。ドライバーガイドが、曲がりくねった山道と早朝のサファリを担当し、エアコン付きの走行距離無制限の車で移動します。宿泊は、厳選した4つ星ホテルの2食付きで、入場料は別なので、立ち寄り先を自由に選べます。4日間の入門より深く、1週間まではかけたくないカップルとご家族に最適です。',
    highlights: [
      'シーギリヤ・ロックの要塞、ミンネリヤのゾウのサファリ、文化三角地帯の見どころ',
      'キャンディの仏歯寺、スパイスガーデン、伝統舞踊のショー',
      'ナヌオヤからハリエラへの列車の旅、ヌワラエリヤの紅茶の産地、ランボダの滝',
      'ウダワラウェ国立公園のジープサファリと、ウミガメの保護施設の見学',
      '英語を話すドライバーガイド付きの、自由な専用車（走行距離無制限）',
    ],
    whoIsFor:
      '初めての方、ご家族、5日間で文化、高原地帯、野生動物を楽しみたいカップルに最適です。シーギリヤは急な登りがあり、ほどよい体力が必要です。ご希望により、ピドゥランガラや軽めのルートに変更できます。',
    bestTimeNote:
      '一年中可能です。文化三角地帯は5月から9月、高原地帯と南西海岸は12月から4月が最も乾燥しています。サファリの公園は、季節とゾウの群れの動きに合わせて選びます。',
    faq: [
      {
        q: '5日間のツアーの料金に、ホテルの宿泊は含まれますか？',
        a: 'はい。厳選した4つ星ホテルの、毎日の朝食と夕食付き（2食付き）の宿泊が、パッケージに含まれます。',
      },
      {
        q: 'このツアーでは、どのサファリの公園に行きますか？',
        a: '2か所です。1日目は、ゾウの群れが集まる場所に応じて、ミンネリヤまたはカウドゥッラへ行きます。5日目はウダワラウェ国立公園です。ジープ代と入園料は現地払いです。',
      },
      {
        q: 'シーギリヤ、キャンディ、南海岸の間の運転は、どのくらいですか？',
        a: '最も長い移動の日で、3時間から5時間が目安です。スパイスガーデン、展望台、食事の休憩で区切り、ご家族やご高齢の方にも無理のないペースにします。',
      },
      {
        q: 'この5日間のスリランカ貸切ツアーを、直接予約するにはどうすればよいですか？',
        a: '予約フォーム、WhatsApp、メールで、旅行日程、人数、ご希望のホテルのクラスをお送りください。現地チームが、明確な料金とオーダーメイドのプランをお返事します。仲介業者なしで、当社に直接ご予約いただけます。',
      },
    ],
    days: [
      {
        title: '空港からシーギリヤへ：ゾウとサファリの冒険',
        activities: [
          {
            type: '到着',
            title: '空港でのお迎え',
            description:
              'バンダラナイケ国際空港で、プロのドライバーガイドとお会いし、文化三角地帯に向かって、貸切の旅を始めます。',
          },
          {
            type: '野生動物の体験',
            title: 'ピンナワラの象の孤児院',
            description:
              '保護された子ゾウや親を失ったゾウを世話する有名な保護施設、ピンナワラの象の孤児院を訪ねます。ゾウを間近で観察し、時間が合えば、川での水浴びも見られます。',
          },
          {
            type: 'サファリ',
            title: 'ミンネリヤ国立公園のサファリ',
            description:
              'アジア最大級の野生のゾウの集まり「ザ・ギャザリング」で有名な、ミンネリヤ国立公園で、4x4ジープのサファリを楽しみます。ゾウ、シカ、水牛、多彩な野鳥を探します。',
          },
          {
            type: '宿泊',
            title: 'Kassapa Lions Rock（4つ星ホテル）',
            description:
              'Kassapa Lions Rock（4つ星ホテル）または同等クラスのホテルに宿泊。',
            extra: ['朝食と夕食付き'],
          },
        ],
      },
      {
        title: 'シーギリヤからキャンディへ：文化遺産',
        activities: [
          {
            type: 'ガイド付きツアー',
            title: 'シーギリヤ・ロックの要塞',
            description:
              'ジャングルの平原にそびえる、5世紀の王宮、ユネスコ世界遺産のシーギリヤ・ロックに登ります。古い壁画、鏡の壁、頂上のパノラマを楽しみます。',
          },
          {
            type: 'ガイド付きツアー',
            title: '仏歯寺',
            description:
              '世界で最も神聖な仏教寺院の一つ、キャンディのスリ・ダラダ・マーリガーワを訪ねます。伝統的な儀式を見て、美しいキャンディ様式の建築を見学します。',
          },
          {
            type: '文化体験',
            title: 'キャンディの文化舞踊ショー',
            description:
              '夜は、伝統的なキャンディの太鼓、火渡り、カラフルな衣装による、文化舞踊のショーを楽しみます。スリランカの豊かな芸術の伝統に触れられます。',
          },
          {
            type: '宿泊',
            title: 'Thilanka Hotel Kandy（4つ星ホテル）',
            description:
              'Thilanka Hotel Kandy（4つ星ホテル）または同等クラスのホテルに宿泊。',
            extra: ['朝食と夕食付き', '4つ星ホテル'],
          },
        ],
      },
      {
        title: 'キャンディからヌワラエリヤへ：景色のよい紅茶の産地',
        activities: [
          {
            type: '自然',
            title: 'ペラデニヤの王立植物園',
            description:
              'マハウェリ川沿いにある、アジア屈指の植物園を探検します。珍しいラン、ヤシの並木、薬草、美しく整えられた庭があります。',
          },
          {
            type: '自然',
            title: 'ランボダの滝',
            description:
              'スリランカで最も高い滝の一つ、ランボダの滝に立ち寄ります。茶畑と涼しい山の空気に囲まれています。',
          },
          {
            type: '紅茶の体験',
            title: '紅茶工場と茶畑の訪問',
            description:
              '世界的に有名なセイロンティーが、葉からカップまでできる過程を学びます。緑の茶畑を歩き、高原地帯で、淹れたての紅茶を試飲します。',
          },
          {
            type: '宿泊',
            title: 'ホテル・ヤラ・ヌワラエリヤ',
            description:
              'ヤラ・ヌワラエリヤ（または同等のホテル）に宿泊。',
            extra: ['朝食と夕食付き', '4つ星ホテル'],
          },
        ],
      },
      {
        title: 'ヌワラエリヤからエッラへ：山の景色',
        activities: [
          {
            type: '列車の旅',
            title: 'ナヌオヤからハリエラへの列車の旅',
            description:
              'ナヌオヤで列車に乗り、茶畑、霧に包まれた山々、トンネルを抜け、エッラを通ってナインアーチブリッジを渡り、ハリエラへ向かいます。ドライバーはハリエラでお待ちしています。切符は空席状況に応じて料金に含まれます。',
          },
          {
            type: 'ガイド付きツアー',
            title: 'ナインアーチブリッジ',
            description:
              'エッラとデモダラ駅の間にある、堂々としたナインアーチブリッジは、20世紀初めの技術の傑作の一つです。',
          },
          {
            type: 'ガイド付きツアー',
            title: 'リトル・アダムスピーク',
            description:
              'リトル・アダムスピークは標高約1,141メートルで、入口から約30分から45分で登れます。頂上からは、雲が流れ込む360度のパノラマが楽しめます。',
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
        title: 'エッラからウダワラウェのサファリと南西海岸へ',
        activities: [
          {
            type: '滝',
            title: 'ラーヴァナの滝',
            description:
              'エッラからウェラワヤへ向かう道沿いにある、スリランカで最も絵になる滝の一つ、ラーヴァナの滝に立ち寄ります。',
          },
          {
            type: 'サファリ',
            title: 'ウダワラウェ国立公園のサファリ',
            description:
              '一年を通して野生のゾウが見られる、スリランカでも特におすすめのウダワラウェ国立公園で、ジープサファリを楽しみます。水牛、ワニ、多くの野鳥も見られます。ジープ代と入園料は現地払いです。',
          },
          {
            type: '保護活動',
            title: 'ウミガメ保護プロジェクト',
            description:
              '南海岸のウミガメの保護施設を訪ね、海の野生動物の保護、孵化の取り組み、回復の活動を学びます。',
          },
        ],
      },
    ],
  },
  zh: {
    title: '5天斯里蘭卡專屬包車之旅｜文化遺產、高地與野生動物遊',
    description: '5天斯里蘭卡專屬司機包車行程：錫吉里耶、康提、茶鄉、艾拉、烏達瓦拉韋野生動物遊與西南海岸。直接預訂，免費報價。',
    duration: '5天',
    persons: '1至20位',
    tourType: '環島行程',
    overview:
      '在這趟均衡規劃的5天專屬環島行程中，探索斯里蘭卡的精華。穿越文化三角區，探索錫吉里耶岩石堡壘，造訪康提神聖的佛牙寺，穿過努沃勒埃利耶雲霧繚繞的茶園，體驗刺激的烏達瓦拉韋國家公園野生動物遊，並在美麗的西南海岸放鬆身心。有專屬交通、經驗豐富的英語司機兼導遊與舒適的住宿選擇，這趟行程將文化、自然、野生動物與放鬆結合得恰到好處，非常適合情侶、家庭與小團體。',
    includes: PACKAGE_INCLUDES_TRAIN_NANU_OYA_HALI_ELA.zh,
    excludes: PACKAGE_EXCLUDES.zh,
    seoIntro:
      '五天的專屬旅程，就能解鎖斯里蘭卡的文化三角區、高地與野生動物走廊。從錫吉里耶附近的品納瓦拉大象與明尼里亞大象聚集，到攀登獅子岩、康提佛牙寺儀式、努沃勒埃利耶茶園，再到烏達瓦拉韋吉普車野生動物遊，Sundown Tours這條路線兼顧世界遺產與親身參與的體驗。您的司機兼導遊負責蜿蜒的山路與清晨出發的野生動物遊，您則乘坐有空調、里程不限的車輛。住宿安排在精選4星級飯店，含早餐與晚餐，門票另計，讓您自行決定選擇性景點。非常適合想要比4天行程更深入、但又不想安排整整一週的情侶與家庭。',
    highlights: [
      '錫吉里耶岩石堡壘、明尼里亞大象野生動物遊與文化三角區亮點',
      '康提佛牙寺、香料園與傳統舞蹈表演',
      '納努奧亞至哈利艾拉火車之旅、努沃勒埃利耶茶鄉與藍博達瀑布',
      '烏達瓦拉韋國家公園吉普車野生動物遊，以及海龜保育參觀',
      '彈性的專屬交通，配有英語司機兼導遊，里程不限',
    ],
    whoIsFor: '適合初訪旅客、想在五天內體驗文化、高地與野生動物的家庭與情侶。錫吉里耶需要陡峭攀登，中等體能會比較輕鬆，也可依需求改為皮杜朗加拉或較輕鬆的路線。',
    bestTimeNote: '全年皆可成行。文化三角區最適合5月至9月，高地與西南海岸則在12月至4月最乾燥。我們會依季節與大象聚集的地點選擇野生動物園區。',
    faq: [
      {
        q: '5天行程價格包含飯店住宿嗎？',
        a: '包含。行程價格含精選4星級飯店，每日提供早餐與晚餐（含早晚餐）。',
      },
      {
        q: '這個行程會去哪些野生動物園區？',
        a: '共兩個。第1天依大象聚集的地點，前往明尼里亞或考杜拉。第5天前往烏達瓦拉韋國家公園。吉普車與公園門票在現場支付。',
      },
      {
        q: '錫吉里耶、康提與南部海岸之間要開多久的車？',
        a: '最長的移動日約需3至5小時。我們會安排香料園、觀景點與用餐停留來分段，讓家庭與長輩都能保持舒適的步調。',
      },
      {
        q: '要如何直接預訂這個5天斯里蘭卡專屬包車行程？',
        a: '請透過預訂表單、WhatsApp或電子郵件，告訴我們您的旅行日期、人數與偏好的飯店等級。我們的當地團隊會回覆明確的價格與量身規劃的行程，您直接向我們預訂，沒有中間商。',
      },
    ],
    days: [
      {
        title: '機場前往錫吉里耶：大象與野生動物冒險',
        activities: [
          {
            type: '抵達',
            title: '機場接機',
            description: '在班達拉奈克國際機場與專業的司機兼導遊會合，展開前往文化三角區的斯里蘭卡專屬之旅。',
          },
          {
            type: '野生動物體驗',
            title: '品納瓦拉大象孤兒院',
            description: '參觀品納瓦拉大象孤兒院，這是照顧獲救與孤兒大象的知名保護區。您可以近距離觀察大象，視時間而定，還能看到令人難忘的河中洗澡時間。',
          },
          {
            type: '野生動物遊',
            title: '明尼里亞國家公園野生動物遊',
            description: '在明尼里亞國家公園體驗刺激的4x4吉普車野生動物遊，這裡以「大聚集」聞名，是亞洲規模最大的野生大象聚集之一。您可以觀察大象、鹿、水牛與多樣的鳥類。',
          },
          {
            type: '住宿',
            title: 'Kassapa Lions Rock，4星級飯店',
            description: '入住Kassapa Lions Rock，4星級飯店（或同等級飯店）。',
            extra: ['含早餐與晚餐'],
          },
        ],
      },
      {
        title: '錫吉里耶前往康提，文化遺產',
        activities: [
          {
            type: '導覽行程',
            title: '錫吉里耶岩石堡壘',
            description: '攀登聯合國教科文組織列為世界遺產的錫吉里耶獅子岩堡壘，這座5世紀的皇宮從叢林平原上拔地而起。您可以欣賞古老壁畫、鏡牆與山頂的全景。',
          },
          {
            type: '導覽行程',
            title: '康提佛牙寺',
            description: '參觀康提的斯里達拉達馬里加瓦，這是世界上最神聖的佛教寺廟之一。您可以觀看傳統儀式，並欣賞寺廟美麗的康提建築。',
          },
          {
            type: '文化體驗',
            title: '康提文化舞蹈表演',
            description: '欣賞夜間文化舞蹈表演，有傳統康提擊鼓、踩火與繽紛服裝，展現斯里蘭卡豐富的藝術傳承。',
          },
          {
            type: '住宿',
            title: 'Thilanka Hotel Kandy，4星級飯店',
            description: '入住Thilanka Hotel Kandy，4星級飯店（或同等級飯店）。',
            extra: ['含早餐與晚餐', '4星級飯店'],
          },
        ],
      },
      {
        title: '康提前往努沃勒埃利耶，風景茶鄉',
        activities: [
          {
            type: '自然',
            title: '佩拉德尼亞皇家植物園',
            description: '探索亞洲最優美的植物園之一，園內有異國蘭花、高聳的棕櫚大道、藥用植物，以及沿著馬哈威利河精心造景的園區。',
          },
          {
            type: '自然',
            title: '藍博達瀑布',
            description: '停靠藍博達瀑布，這是斯里蘭卡最高的瀑布之一，四周是風景優美的茶園與涼爽的山間空氣。',
          },
          {
            type: '茶葉體驗',
            title: '茶廠與茶園參觀',
            description: '了解舉世聞名的錫蘭茶如何從茶葉變成一杯茶。穿越蒼翠的茶園，並在斯里蘭卡高地享受新鮮的品茶體驗。',
          },
          {
            type: '住宿',
            title: 'Hotel Yara Nuwara Eliya',
            description: '入住努沃勒埃利耶Yara Nuwara Eliya（或同等級飯店）。',
            extra: ['含早餐與晚餐', '4星級飯店'],
          },
        ],
      },
      {
        title: '努沃勒埃利耶前往艾拉，山景風光',
        activities: [
          {
            type: '火車之旅',
            title: '納努奧亞至哈利艾拉火車之旅',
            description:
              '在納努奧亞搭上火車，穿越茶園、雲霧繚繞的山巒與隧道，途經艾拉並駛過九孔橋，抵達哈利艾拉（Hali Ela）。司機會在哈利艾拉等候您。火車票已包含在內，視座位情況而定。',
          },
          {
            type: '導覽行程',
            title: '九孔橋',
            description: '艾拉與德莫達拉車站之間的雄偉九孔橋，是20世紀初最偉大的工程奇蹟之一。',
          },
          {
            type: '導覽行程',
            title: '小亞當峰',
            description: '小亞當峰海拔約1,141公尺，從入口健行約需30至45分鐘。山頂風景令人驚嘆，雲霧飄來時的360度全景尤其值得欣賞。',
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
        title: '艾拉前往烏達瓦拉韋野生動物遊與西南海岸',
        activities: [
          {
            type: '瀑布',
            title: '羅波那瀑布',
            description:
              '停靠羅波那瀑布，這是斯里蘭卡最如畫的瀑布之一，位於艾拉前往韋拉瓦亞的公路旁。',
          },
          {
            type: '野生動物遊',
            title: '烏達瓦拉韋國家公園野生動物遊',
            description:
              '在烏達瓦拉韋國家公園搭乘吉普車遊覽，這裡是斯里蘭卡全年觀賞野生大象的最佳地點之一，還能看到水牛、鱷魚與許多鳥類。吉普車與公園門票在現場支付。',
          },
          {
            type: '保育',
            title: '海龜保育計畫',
            description: '參觀南部海岸的海龜保育中心，了解海洋野生動物保護、孵化計畫與復育工作。',
          },
        ],
      },
    ],
  },
};
