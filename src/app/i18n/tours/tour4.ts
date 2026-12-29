import type { TourContent } from './localize';
import { PACKAGE_EXCLUDES, PACKAGE_INCLUDES_TRAIN_HALI_ELA_ELLA } from './package-inclusions';

/**
 * 4 day Sri Lanka round tour (id: tour4).
 * English is the full BaseTour; locale overlays are authored separately.
 */
export const TOUR4: TourContent = {
  en: {
    title: '4 Day Sri Lanka Private Tour: Kandy, Ella, Yala and Galle',
    description:
      'Private 4 day Sri Lanka tour with driver: Kandy, Ella, a Yala National Park safari, Mirissa Beach and Galle Fort. Book direct, free quote.',
    duration: '4 Days',
    persons: '1 to 20 Persons',
    filecode: '4-day-sri-lanka-tour',
    overview:
      'Discover Sri Lanka’s perfect combination of culture, scenic beauty, wildlife and coastal charm in this 4 day private tour. Visit the sacred city of Kandy, experience the breathtaking hill country of Ella, enjoy a thrilling safari in Yala National Park and explore the historic Galle Fort before your airport drop.',
    tourType: 'Round Tour',
    itinerary: [
      {
        day: 1,
        title: 'Airport / Hotel, Kandy Cultural Experience',
        activities: [
          {
            type: 'Wildlife Experience',
            title: { title: 'Pinnawala Elephant Orphanage', icon: 'fa-paw', color: '#27ae60' },
            description:
              'Visit the famous Pinnawala Elephant Orphanage where rescued elephants are cared for and protected. Observe elephants bathing in the river and learn about conservation efforts.',
            image: 'assets/img/5daysTours/7.jpg',
          },
          {
            type: 'Cultural Visit',
            title: { title: 'Temple of the Sacred Tooth Relic', icon: 'fa-place-of-worship', color: '#2980b9' },
            description:
              'Explore Sri Dalada Maligawa, one of the most sacred Buddhist temples in the world, home to the sacred tooth relic of Lord Buddha.',
            image: 'assets/img/5daysTours/14.jpg',
          },
          {
            type: 'Cultural Experience',
            title: { title: 'Kandy Cultural Dance Show', icon: 'fa-theater-masks', color: '#e74c3c' },
            description:
              'Enjoy a traditional Kandyan dance performance featuring fire walking, drumming and vibrant cultural costumes.',
            image: 'assets/img/5daysTours/fifyrnqt5tvouhpgh6kk.jpg',
          },
          {
            type: 'Scenic View',
            title: { title: 'Kandy View Point', icon: 'fa-mountain', color: '#8e44ad' },
            description: 'Stop at Kandy View Point for panoramic views of Kandy city, the lake and surrounding hills.',
            image: 'assets/img/5daysTours/476465443_947365727374414_5703532547629723678_n.jpg',
          },
          {
            type: 'Accommodation',
            title: { title: 'Overnight Stay Thilanka Hotel in Kandy', icon: 'fa-hotel', color: '#16a085' },
            description: 'Stay overnight in a comfortable star class hotel in Kandy on a half board basis.',
            extra: ['Dinner Included', 'Private Room'],
          },
        ],
      },
      {
        day: 2,
        title: 'Kandy, Ella Hill Country Journey',
        activities: [
          {
            type: 'Nature',
            title: { title: 'Royal Botanic Gardens Peradeniya', icon: 'fa-tree', color: '#2ecc71' },
            description:
              'Walk through one of Asia’s most beautiful botanical gardens featuring orchids, palms, bamboo and tropical plants.',
            image: 'assets/img/5daysTours/himbgjcj6zckm6de1mhe.jpg',
          },
          {
            type: 'Tea Experience',
            title: { title: 'Glenloch Tea Factory Visit', icon: 'fa-mug-hot', color: '#8B4513' },
            description:
              'Discover how world famous Ceylon tea is produced and enjoy a fresh cup while overlooking scenic tea plantations.',
            image: 'assets/img/5daysTours/17.jpg',
          },
          {
            type: 'Scenic Visit',
            title: { title: 'Nine Arch Bridge', icon: 'fa-bridge', color: '#A9A9A9' },
            description: 'Visit the iconic colonial era Nine Arch Bridge surrounded by lush greenery and rolling hills.',
            image: 'assets/img/5daysTours/5.jpg',
          },
          {
            type: 'Hiking',
            title: { title: "Little Adam's Peak", icon: 'fa-mountain', color: '#f39c12' },
            description: 'Enjoy a gentle hike offering panoramic views over Ella Gap and the surrounding mountain range.',
            image: 'assets/img/5daysTours/9.jpg',
          },
          {
            type: 'Accommodation',
            title: {
              title: 'Overnight stay at Oak Ray Ella Gap Hotel or similar, half board, in Ella',
              icon: 'fa-hotel',
              color: '#16a085',
            },
            description: 'Overnight stay in a scenic hill country hotel on half board basis.',
            extra: ['Breakfast and Dinner Included', 'Private Room'],
          },
        ],
      },
      {
        day: 3,
        title: 'Ella, Yala Wildlife Safari',
        activities: [
          {
            type: 'Train Ride',
            title: { title: 'Scenic Train Ride, Hali Ela to Ella', icon: 'fa-train', color: '#33138b' },
            description:
              'Board the train at Hali Ela and ride past green valleys and through tunnels, over the Nine Arch Bridge, to Ella. Your driver meets you in Ella. The train ticket is included, subject to availability.',
            image: 'assets/img/5daysTours/6.jpg',
          },
          {
            type: 'Waterfall',
            title: { title: 'Ravana Falls', icon: 'fa-water', color: '#3498db' },
            description:
              'Stop at Ravana Falls, one of Sri Lanka’s most picturesque waterfalls located along the Ella to Wellawaya road.',
            image: 'assets/img/5daysTours/n0oxsxmicxgleixkq2rx.jpg',
          },
          {
            type: 'Safari',
            title: { title: 'Yala National Park Safari', icon: 'fa-paw', color: '#27ae60' },
            description:
              'Experience a thrilling jeep safari in Yala National Park, home to leopards, elephants, crocodiles and diverse wildlife.',
            image: 'assets/img/5daysTours/xj7qybc2bk5bwnxdkubp.jpg',
          },
          {
            type: 'Accommodation',
            title: { title: 'Overnight Stay in Yala', icon: 'fa-hotel', color: '#16a085' },
            description: 'Overnight stay in a comfortable safari area hotel with half board.',
            extra: ['Breakfast and Dinner Included'],
          },
        ],
      },
      {
        day: 4,
        title: 'Yala, Galle, Bentota, Airport',
        activities: [
          {
            type: 'Beach Visit',
            title: { title: 'Mirissa Beach', icon: 'fa-umbrella-beach', color: '#f39c12' },
            description: 'Relax at Mirissa Beach or enjoy optional whale watching and coastal views.',
            image: 'assets/img/5daysTours/21.jpg',
          },
          {
            type: 'Heritage',
            title: { title: 'Galle Dutch Fort', icon: 'fa-landmark', color: '#8e44ad' },
            description: 'Explore the UNESCO listed Galle Fort with colonial architecture, ramparts and ocean views.',
            image: 'assets/img/5daysTours/22.jpg',
          },
          {
            type: 'Boat Safari',
            title: { title: 'Madu River Safari', icon: 'fa-ship', color: '#3498db' },
            description:
              'Enjoy a peaceful boat ride through mangroves and small islands in one of Sri Lanka’s richest wetland ecosystems.',
            image: 'assets/img/5daysTours/23.jpg',
          },
        ],
      },
    ],
    includes: PACKAGE_INCLUDES_TRAIN_HALI_ELA_ELLA.en,
    excludes: PACKAGE_EXCLUDES.en,
    seoIntro:
      'Four days is the sweet spot when you want Sri Lanka\'s greatest hits without a full week commitment. This private round tour links the sacred lake city of Kandy, Ella\'s misty ridges and Nine Arch Bridge, a Yala National Park jeep safari for elephants and leopards, and the colonial charm of Galle Fort on the south coast, all with one English speaking chauffeur and unlimited mileage. Sundown Tours paces the driving so you enjoy Peradeniya Gardens and tea country viewpoints rather than rushing between checkpoints. Hotels are arranged on half board in star class properties; entrance fees and lunches stay flexible so you choose which temples, parks and restaurants matter most. Ideal as a standalone holiday or as a focused add on before a beach extension.',
    highlights: [
      'Kandy Sacred Tooth Relic Temple, cultural dance show and lake viewpoints',
      'Hali Ela to Ella train ride, Nine Arch Bridge and a tea factory visit',
      'Yala National Park 4x4 safari for wild elephants and leopard country',
      'Galle Fort UNESCO walk and Madu River mangrove boat safari',
      'Private air conditioned vehicle with professional driver guide throughout',
    ],
    whoIsFor:
      'Ideal for first time visitors, couples and families who want hill country, a safari and the south coast in four days without committing to a full week. Moderate fitness helps for Little Adam’s Peak and the stops around Ella; we adjust the pace for seniors on request.',
    bestTimeNote:
      'Year round, but December to April brings the driest weather to Yala and the south coast, and January to March gives the clearest views around Ella. We check park closures and swap Yala for Udawalawe if needed.',
    faq: [
      {
        q: 'Can this 4 day tour start from Colombo or only the airport?',
        a: 'Both work. We can pick you up at Bandaranaike International Airport or any Colombo/West Coast hotel and drop you at the airport or your preferred exit point on Day 4.',
      },
      {
        q: 'Is Yala National Park always open on the itinerary?',
        a: 'Yala closes briefly for maintenance each year, usually around September. If your dates coincide, we substitute Udawalawe or another park with strong elephant sightings with no change to the tour structure.',
      },
      {
        q: 'Does the price include hotels and safari jeep fees?',
        a: 'Half board hotel accommodation and your private vehicle with driver are included. National park entrance tickets, safari jeep hire and activity fees are paid locally so you can tailor optional extras.',
      },
      {
        q: 'How do I book this 4 day Sri Lanka private tour directly?',
        a: 'Send your travel dates, group size and preferred hotel level through the booking form, WhatsApp or email. Our local team replies with a clear price and a tailor made plan, and you book directly with us, with no middlemen.',
      },
],
  },
  de: {
    title: '4 Tage Sri Lanka Privatrundreise | Kandy, Ella, Yala und Südküste',
    description:
      'Erleben Sie Sri Lanka in 4 unvergesslichen Tagen mit dem Kulturerbe von Kandy, dem Hügelland von Ella, einem spannenden Safariabenteuer in Yala und der traumhaften Südküste.',
    duration: '4 Tage',
    persons: '1 bis 20 Personen',
    tourType: 'Privatrundreise',
    overview:
      'Entdecken Sie auf dieser Privatrundreise über 4 Tage die perfekte Mischung aus Kultur, Landschaft, Tierwelt und Küstenzauber Sri Lankas. Besuchen Sie die heilige Stadt Kandy, erleben Sie das atemberaubende Hügelland von Ella, genießen Sie eine spannende Safari im Yala Nationalpark und erkunden Sie das historische Galle Fort vor Ihrem Transfer zum Flughafen.',
    includes: PACKAGE_INCLUDES_TRAIN_HALI_ELA_ELLA.de,
    excludes: PACKAGE_EXCLUDES.de,
    seoIntro:
      'Vier Tage sind der ideale Zeitrahmen, um die Höhepunkte Sri Lankas zu erleben, ohne sich für eine ganze Woche zu binden. Diese private Rundreise verbindet die heilige Seestadt Kandy, die nebligen Hügel von Ella mit der Nine Arch Bridge, eine Jeepsafari im Yala Nationalpark auf der Suche nach Elefanten und Leoparden sowie den kolonialen Charme des Galle Forts an der Südküste, alles mit einem englischsprachigen Chauffeur und unbegrenzter Kilometerleistung. Sundown Tours plant die Fahrzeiten so, dass Sie die Botanischen Gärten von Peradeniya und die Aussichtspunkte im Teeland genießen können, statt zwischen den Stationen zu hetzen. Die Hotels werden auf Halbpension in Häusern gehobener Kategorie gebucht; Eintrittsgebühren und Mittagessen bleiben flexibel, sodass Sie selbst entscheiden, welche Tempel, Parks und Restaurants Ihnen am wichtigsten sind. Ideal als eigenständiger Urlaub oder als gezielte Ergänzung vor einer Strandverlängerung.',
    highlights: [
      'Zahntempel in Kandy, kulturelle Tanzshow und Aussichtspunkte am See',
      'Zugfahrt von Hali Ela nach Ella, Nine Arch Bridge und Besuch einer Teefabrik',
      '4x4 Safari im Yala Nationalpark auf der Suche nach wilden Elefanten und Leoparden',
      'Spaziergang durch das UNESCO Galle Fort und Bootssafari durch die Mangroven des Madu Flusses',
      'Privates klimatisiertes Fahrzeug mit professionellem Fahrerguide während der gesamten Reise',
    ],
    whoIsFor:
      'Ideal für Erstbesucher, Paare und Familien, die in vier Tagen Bergland, Safari und Südküste erleben möchten, ohne gleich eine ganze Woche zu planen. Eine moderate Fitness hilft beim Little Adam’s Peak und bei den Stopps rund um Ella; auf Wunsch passen wir das Tempo für Senioren an.',
    bestTimeNote:
      'Die Reise ist ganzjährig möglich. Von Dezember bis April ist das Wetter im Yala Nationalpark und an der Südküste am trockensten, von Januar bis März sind die Aussichten rund um Ella am klarsten. Wir prüfen Parkschließungen und tauschen Yala bei Bedarf gegen Udawalawe.',
    faq: [
      {
        q: 'Kann diese Tour über 4 Tage in Colombo starten oder nur am Flughafen?',
        a: 'Beides ist möglich. Wir holen Sie am Flughafen Bandaranaike oder in jedem Hotel in Colombo bzw. an der Westküste ab und bringen Sie am 4. Tag zum Flughafen oder an Ihren gewünschten Zielort zurück.',
      },
      {
        q: 'Ist der Yala Nationalpark im Reiseverlauf immer geöffnet?',
        a: 'Yala schließt jedes Jahr kurzzeitig für Wartungsarbeiten, meist im September. Fällt Ihre Reise in diesen Zeitraum, weichen wir ohne Änderung des Reiseablaufs auf Udawalawe oder einen anderen Park mit guten Elefantensichtungen aus.',
      },
      {
        q: 'Sind Hotels und Safarigebühren im Preis enthalten?',
        a: 'Die Unterkunft auf Halbpension und Ihr privates Fahrzeug mit Fahrer sind inklusive. Eintrittsgebühren für Nationalparks, die Jeepmiete und Aktivitätsgebühren werden vor Ort bezahlt, sodass Sie optionale Extras flexibel wählen können.',
      },
      {
        q: 'Wie buche ich diese Privatrundreise über 4 Tage direkt?',
        a: 'Senden Sie uns Reisedaten, Gruppengröße und gewünschte Hotelkategorie über das Buchungsformular, WhatsApp oder per Mail. Unser lokales Team antwortet mit einem klaren Preis und einem individuellen Plan. Sie buchen direkt bei uns, ohne Zwischenhändler.',
      },
],
    days: [
      {
        title: 'Flughafen / Hotel, Kulturerlebnis in Kandy',
        activities: [
          {
            type: 'Tiererlebnis',
            title: 'Pinnawala Elefantenwaisenhaus',
            description:
              'Besuchen Sie das berühmte Pinnawala Elefantenwaisenhaus, in dem gerettete Elefanten versorgt und geschützt werden. Beobachten Sie die Tiere beim Baden im Fluss und erfahren Sie mehr über die Schutzprojekte.',
          },
          {
            type: 'Kulturbesuch',
            title: 'Zahntempel (Sri Dalada Maligawa)',
            description:
              'Erkunden Sie den Zahntempel, einen der heiligsten buddhistischen Tempel der Welt, in dem die heilige Zahnreliquie Buddhas aufbewahrt wird.',
          },
          {
            type: 'Kulturerlebnis',
            title: 'Kandyanische Tanzshow',
            description:
              'Erleben Sie eine traditionelle kandyanische Tanzvorführung mit Feuerlauf, Trommelmusik und farbenprächtigen Kostümen.',
          },
          {
            type: 'Aussichtspunkt',
            title: 'Aussichtspunkt Kandy',
            description:
              'Halten Sie am Aussichtspunkt Kandy für einen Panoramablick auf die Stadt, den See und die umliegenden Hügel.',
          },
          {
            type: 'Unterkunft',
            title: 'Übernachtung im Thilanka Hotel in Kandy',
            description: 'Übernachtung in einem komfortablen 4 Sterne Hotel in Kandy auf Halbpension.',
            extra: ['Abendessen inklusive', 'Privatzimmer'],
          },
        ],
      },
      {
        title: 'Kandy, Reise ins Hügelland von Ella',
        activities: [
          {
            type: 'Natur',
            title: 'Royal Botanic Gardens Peradeniya',
            description:
              'Spazieren Sie durch einen der schönsten botanischen Gärten Asiens mit Orchideen, Palmen, Bambus und tropischen Pflanzen.',
          },
          {
            type: 'Tee Erlebnis',
            title: 'Besuch der Glenloch Teefabrik',
            description:
              'Erfahren Sie, wie der weltberühmte Ceylon Tee hergestellt wird, und genießen Sie eine frische Tasse mit Blick auf die Teeplantagen.',
          },
          {
            type: 'Aussichtspunkt',
            title: 'Nine Arch Bridge',
            description:
              'Besuchen Sie die berühmte Nine Arch Bridge aus der Kolonialzeit, umgeben von üppigem Grün und sanften Hügeln.',
          },
          {
            type: 'Wanderung',
            title: 'Little Adam’s Peak',
            description:
              'Genießen Sie eine leichte Wanderung mit Panoramablick auf den Ella Gap und die umliegende Berglandschaft.',
          },
          {
            type: 'Unterkunft',
            title: 'Übernachtung im Oak Ray Ella Gap Hotel oder ähnlich: Halbpension in Ella',
            description: 'Übernachtung in einem malerischen Hotel im Hügelland auf Halbpension.',
            extra: ['Frühstück und Abendessen inklusive', 'Privatzimmer'],
          },
        ],
      },
      {
        title: 'Ella, Wildlife Safari in Yala',
        activities: [
          {
            type: 'Zugfahrt',
            title: 'Zugfahrt von Hali Ela nach Ella',
            description:
              'Steigen Sie in Hali Ela in den Zug und fahren Sie durch grüne Täler und Tunnel und über die Nine Arch Bridge nach Ella. Ihr Fahrer erwartet Sie in Ella. Die Fahrkarte ist nach Verfügbarkeit inklusive.',
          },
          {
            type: 'Wasserfall',
            title: 'Ravana Wasserfälle',
            description:
              'Halten Sie an den Ravana Wasserfällen, einem der malerischsten Wasserfälle Sri Lankas an der Straße zwischen Ella und Wellawaya.',
          },
          {
            type: 'Safari',
            title: 'Safari im Yala Nationalpark',
            description:
              'Erleben Sie eine spannende Jeepsafari im Yala Nationalpark, Heimat von Leoparden, Elefanten, Krokodilen und einer vielfältigen Tierwelt.',
          },
          {
            type: 'Unterkunft',
            title: 'Übernachtung in Yala',
            description: 'Übernachtung in einem komfortablen Hotel im Safarigebiet mit Halbpension.',
            extra: ['Frühstück und Abendessen inklusive'],
          },
        ],
      },
      {
        title: 'Yala, Galle, Bentota, Flughafen',
        activities: [
          {
            type: 'Strandbesuch',
            title: 'Mirissa Beach',
            description: 'Entspannen Sie am Mirissa Beach oder genießen Sie optional Whale Watching und die Küstenlandschaft.',
          },
          {
            type: 'Kulturerbe',
            title: 'Galle Dutch Fort',
            description: 'Erkunden Sie das UNESCO gelistete Galle Fort mit kolonialer Architektur, Festungsmauern und Meerblick.',
          },
          {
            type: 'Bootssafari',
            title: 'Bootssafari auf dem Madu Fluss',
            description:
              'Genießen Sie eine entspannte Bootsfahrt durch Mangroven und kleine Inseln in einem der artenreichsten Feuchtgebiete Sri Lankas.',
          },
        ],
      },
    ],
  },
  fr: {
 title: 'Circuit privé de 4 jours au Sri Lanka | Kandy, Ella, Yala et côte sud',
 description:
 'Découvrez le Sri Lanka en 4 jours inoubliables : patrimoine culturel de Kandy, hauts plateaux d’Ella, safari palpitant à Yala et la magnifique côte sud.',
 duration: '4 jours',
 persons: '1 à 20 personnes',
 tourType: 'Circuit',
 overview:
 'Découvrez la combinaison parfaite entre culture, paysages, faune et charme côtier du Sri Lanka lors de ce circuit privé de 4 jours. Visitez la ville sacrée de Kandy, explorez les hauts plateaux d’Ella à couper le souffle, profitez d’un safari palpitant dans le parc national de Yala et découvrez le fort historique de Galle avant votre transfert à l’aéroport.',
 includes: PACKAGE_INCLUDES_TRAIN_HALI_ELA_ELLA.fr,
 excludes: PACKAGE_EXCLUDES.fr,
 seoIntro:
 'Quatre jours, c’est la durée idéale pour découvrir les incontournables du Sri Lanka sans s’engager sur une semaine entière. Ce circuit privé relie la ville sacrée au bord du lac de Kandy, les crêtes brumeuses d’Ella et le pont Nine Arch, un safari en jeep dans le parc national de Yala à la recherche d’éléphants et de léopards, ainsi que le charme colonial du fort de Galle sur la côte sud, le tout avec un chauffeur anglophone et un kilométrage illimité. Sundown Tours rythme les trajets pour que vous puissiez profiter des jardins de Peradeniya et des points de vue sur les plantations de thé plutôt que de vous précipiter d’un site à l’autre. Nous réservons des hôtels de standing, petit déjeuner et dîner inclus ; les frais d’entrée et les déjeuners restent flexibles afin que vous choisissiez librement les temples, parcs et restaurants qui vous tiennent le plus à cœur. Idéal comme séjour autonome ou comme complément avant une prolongation en bord de mer.',
 highlights: [
 'Temple de la Dent Sacrée à Kandy, spectacle de danse traditionnelle et points de vue sur le lac',
 'Train de Hali Ela à Ella, Nine Arch Bridge et visite d’une fabrique de thé',
 'Safari en 4x4 dans le parc national de Yala à la recherche d’éléphants sauvages et de léopards',
 'Balade dans le fort de Galle classé UNESCO et safari en bateau dans les mangroves de la rivière Madu',
 'Véhicule privé climatisé avec chauffeur guide professionnel pendant tout le circuit',
 ],
 whoIsFor:
 'Idéal pour les premiers voyageurs, les couples et les familles qui veulent des hauts plateaux, un safari et la côte sud en quatre jours, sans s’engager pour une semaine entière. Une forme physique modérée aide pour Little Adam’s Peak et les arrêts autour d’Ella ; nous adaptons le rythme pour les seniors sur demande.',
 bestTimeNote:
 'Toute l’année, mais de décembre à avril offre le temps le plus sec à Yala et sur la côte sud, et de janvier à mars les vues sont les plus dégagées autour d’Ella. Nous vérifions les fermetures de parcs et remplaçons Yala par Udawalawe si nécessaire.',
 faq: [
 {
 q: 'Ce circuit de 4 jours peut débuter à Colombo ou uniquement à l’aéroport ?',
 a: 'Les deux sont possibles. Nous pouvons vous prendre en charge à l’aéroport international de Bandaranaike ou dans tout hôtel de Colombo/côte ouest, et vous déposer à l’aéroport ou au point de sortie de votre choix le jour 4.',
 },
 {
 q: 'Le parc national de Yala est toujours ouvert sur cet itinéraire ?',
 a: 'Yala ferme brièvement chaque année pour entretien, généralement en septembre. Si vos dates coïncident, nous le remplaçons par Udawalawe ou un autre parc offrant de belles observations d’éléphants, sans modifier la structure du circuit.',
 },
 {
 q: 'Le prix inclut les hôtels et les frais de jeep pour le safari ?',
 a: 'L’hébergement avec petit déjeuner et dîner et votre véhicule privé avec chauffeur sont inclus. Les billets d’entrée des parcs nationaux, la location de la jeep et les frais d’activités sont payés sur place, ce qui vous permet de choisir vos extras optionnels.',
 },
      {
        q: 'Comment réserver directement ce circuit privé de 4 jours au Sri Lanka ?',
        a: 'Envoyez vos dates, la taille du groupe et la catégorie d’hôtel souhaitée via le formulaire de réservation, WhatsApp ou par email. Notre équipe locale répond avec un prix clair et un programme sur mesure. Vous réservez directement chez nous, sans intermédiaire.',
      },
],
 days: [
 {
 title: 'Aéroport / Hôtel : Découverte culturelle de Kandy',
 activities: [
 {
 type: 'Rencontre animalière',
 title: 'Orphelinat des éléphants de Pinnawala',
 description:
 'Visitez le célèbre orphelinat des éléphants de Pinnawala, où des éléphants secourus sont soignés et protégés. Observez les éléphants se baigner dans la rivière et découvrez les actions de préservation menées sur place.',
 },
 {
 type: 'Visite culturelle',
 title: 'Temple de la Dent Sacrée',
 description:
 'Explorez le Sri Dalada Maligawa, l’un des temples bouddhistes les plus sacrés au monde, qui abrite la relique de la dent sacrée du Bouddha.',
 },
 {
 type: 'Expérience culturelle',
 title: 'Spectacle de danse traditionnelle de Kandy',
 description:
 'Assistez à un spectacle de danse kandyenne traditionnelle mêlant marche sur le feu, percussions et costumes chatoyants.',
 },
 {
 type: 'Point de vue',
 title: 'Point de vue de Kandy',
 description: 'Arrêt au point de vue de Kandy pour une vue panoramique sur la ville, le lac et les collines environnantes.',
 },
 {
 type: 'Hébergement',
 title: 'Nuit au Thilanka Hotel à Kandy',
 description: 'Nuit dans un hôtel confortable de standing à Kandy, petit déjeuner et dîner inclus.',
 extra: ['Dîner inclus', 'Chambre privée'],
 },
 ],
 },
 {
 title: 'Kandy, Voyage vers les hauts plateaux d’Ella',
 activities: [
 {
 type: 'Nature',
 title: 'Jardins botaniques royaux de Peradeniya',
 description:
 'Flânez dans l’un des plus beaux jardins botaniques d’Asie, avec ses orchidées, palmiers, bambous et plantes tropicales.',
 },
 {
 type: 'Découverte du thé',
 title: 'Visite de la fabrique de thé de Glenloch',
 description:
 'Découvrez comment est produit le célèbre thé de Ceylan et dégustez une tasse fraîche avec vue sur les plantations.',
 },
 {
 type: 'Visite panoramique',
 title: 'Nine Arch Bridge',
 description:
 'Découvrez l’emblématique pont Nine Arch datant de l’époque coloniale, entouré d’une végétation luxuriante et de collines verdoyantes.',
 },
 {
 type: 'Randonnée',
 title: 'Little Adam’s Peak',
 description: 'Profitez d’une randonnée facile offrant une vue panoramique sur l’Ella Gap et les montagnes environnantes.',
 },
 {
 type: 'Hébergement',
 title: 'Nuit au Oak Ray Ella Gap Hotel ou similaire, petit déjeuner et dîner inclus',
 description: 'Nuit dans un hôtel pittoresque des hauts plateaux, petit déjeuner et dîner inclus.',
 extra: ['Petit déjeuner et dîner inclus', 'Chambre privée'],
 },
 ],
 },
 {
 title: 'Ella, Safari animalier à Yala',
 activities: [
 {
   type: 'Trajet en train',
   title: 'Train panoramique de Hali Ela à Ella',
   description:
     'Prenez le train à Hali Ela et traversez vallées verdoyantes et tunnels, puis le pont Nine Arch, jusqu’à Ella. Votre chauffeur vous retrouve à Ella. Le billet est inclus, sous réserve de disponibilité.',
 },
 {
 type: 'Cascade',
 title: 'Chutes de Ravana',
 description:
 'Arrêt aux chutes de Ravana, l’une des cascades les plus pittoresques du Sri Lanka, située sur la route entre Ella et Wellawaya.',
 },
 {
 type: 'Safari',
 title: 'Safari au parc national de Yala',
 description:
 'Vivez un safari en jeep palpitant dans le parc national de Yala, refuge des léopards, éléphants, crocodiles et d’une faune variée.',
 },
 {
 type: 'Hébergement',
 title: 'Nuit à Yala',
 description: 'Nuit dans un hôtel confortable proche de la zone de safari, petit déjeuner et dîner inclus.',
 extra: ['Petit déjeuner et dîner inclus'],
 },
 ],
 },
 {
 title: 'Yala, Galle, Bentota, Aéroport',
 activities: [
 {
 type: 'Détente à la plage',
 title: 'Plage de Mirissa',
 description: 'Place à la détente sur la plage de Mirissa, avec en option une sortie d’observation des baleines et le panorama côtier.',
 },
 {
 type: 'Patrimoine',
 title: 'Fort hollandais de Galle',
 description: 'Explorez le fort de Galle, classé au patrimoine mondial de l’UNESCO, avec son architecture coloniale, ses remparts et sa vue sur l’océan.',
 },
 {
 type: 'Safari fluvial',
 title: 'Safari sur la rivière Madu',
 description:
 'Profitez d’une paisible balade en bateau à travers les mangroves et petites îles de l’un des écosystèmes humides les plus riches du Sri Lanka.',
 },
 ],
 },
 ],
 },
  it: {
    title: 'Tour privato di 4 giorni in Sri Lanka | Kandy, Ella, Yala e costa sud',
    description:
      'Scoprite lo Sri Lanka in 4 giorni indimenticabili tra il patrimonio culturale di Kandy, le colline di Ella, un emozionante safari a Yala e il magnifico litorale meridionale.',
    duration: '4 giorni',
    persons: '1 a 20 persone',
    tourType: 'Tour',
    overview:
      'Scoprite la combinazione perfetta tra cultura, paesaggi, fauna selvatica e fascino costiero dello Sri Lanka in questo tour privato di 4 giorni. Visitate la città sacra di Kandy, vivete le splendide colline di Ella, godetevi un emozionante safari nel Parco Nazionale di Yala ed esplorate lo storico Forte di Galle prima del trasferimento in aeroporto.',
    includes: PACKAGE_INCLUDES_TRAIN_HALI_ELA_ELLA.it,
    excludes: PACKAGE_EXCLUDES.it,
    seoIntro:
      'Quattro giorni sono la durata ideale per vivere il meglio dello Sri Lanka senza impegnarsi per un’intera settimana. Questo tour privato collega la sacra città lacustre di Kandy, le colline avvolte nella nebbia di Ella con il ponte Nine Arch, un safari in jeep nel Parco Nazionale di Yala alla ricerca di elefanti e leopardi, e il fascino coloniale del Forte di Galle sulla costa meridionale, tutto con un autista di lingua inglese e chilometraggio illimitato. Sundown Tours scandisce i tempi di guida in modo da godersi i Giardini di Peradeniya e i punti panoramici delle piantagioni di tè invece di correre da una tappa all’altra. Gli hotel 4 stelle sono selezionati da noi, con colazione e cena incluse; i biglietti d’ingresso e i pranzi restano flessibili, così potete scegliere quali templi, parchi e ristoranti preferite. Ideale come vacanza autonoma o come tappa mirata prima di un’estensione al mare.',
    highlights: [
      'Tempio del Dente del Buddha a Kandy, spettacolo di danza tradizionale e punti panoramici sul lago',
      'Treno da Hali Ela a Ella, Nine Arch Bridge e visita a una fabbrica di tè',
      'Safari in 4x4 nel Parco Nazionale di Yala alla ricerca di elefanti selvatici e leopardi',
      'Passeggiata nel Forte di Galle, patrimonio UNESCO, e safari in barca tra le mangrovie del fiume Madu',
      'Veicolo privato climatizzato con autista professionale per tutta la durata del tour',
    ],
    whoIsFor:
      'Ideale per chi visita lo Sri Lanka per la prima volta, coppie e famiglie che vogliono altopiani, safari e costa meridionale in quattro giorni, senza impegnare un’intera settimana. Una forma fisica moderata aiuta per Little Adam’s Peak e le soste intorno a Ella; su richiesta adattiamo il ritmo per gli anziani.',
    bestTimeNote:
      'Tutto l’anno, ma da dicembre ad aprile il tempo è più asciutto a Yala e sulla costa meridionale, e da gennaio a marzo la vista intorno a Ella è più limpida. Controlliamo le chiusure dei parchi e sostituiamo Yala con Udawalawe se necessario.',
    faq: [
      {
        q: 'Questo tour di 4 giorni può partire da Colombo o solo dall’aeroporto?',
        a: 'Entrambe le opzioni sono possibili. Possiamo venire a prendervi all’aeroporto di Bandaranaike o in qualsiasi hotel di Colombo o della costa occidentale e riportarvi in aeroporto o nel luogo desiderato il quarto giorno.',
      },
      {
        q: 'Il Parco Nazionale di Yala è sempre aperto nell’itinerario?',
        a: 'Yala chiude brevemente ogni anno per manutenzione, di solito a settembre. Se le vostre date coincidono, lo sostituiamo con Udawalawe o un altro parco con buone probabilità di avvistare elefanti, senza modificare la struttura del tour.',
      },
      {
        q: 'Il prezzo include hotel e costi della jeep per il safari?',
        a: 'L’alloggio con colazione e cena e il veicolo privato con autista sono inclusi. I biglietti d’ingresso ai parchi nazionali, il noleggio della jeep e i costi delle attività si pagano in loco, così potete scegliere liberamente gli extra opzionali.',
      },
      {
        q: 'Come prenoto direttamente questo tour privato di 4 giorni in Sri Lanka?',
        a: 'Inviate date di viaggio, numero di persone e categoria di hotel desiderata tramite il modulo di prenotazione, WhatsApp o email. Il nostro team locale risponde con un prezzo chiaro e un programma su misura. Prenotate direttamente con noi, senza intermediari.',
      },
],
    days: [
      {
        title: 'Dall’aeroporto o dall’hotel: esperienza culturale a Kandy',
        activities: [
          {
            type: 'Esperienza con la fauna',
            title: 'Orfanotrofio degli elefanti di Pinnawala',
            description:
              'Visitate il famoso orfanotrofio degli elefanti di Pinnawala, dove gli elefanti salvati vengono curati e protetti. Osservateli mentre si bagnano nel fiume e scoprite i progetti di conservazione.',
          },
          {
            type: 'Visitate culturale',
            title: 'Tempio del Dente del Buddha',
            description:
              'Esplorate il Sri Dalada Maligawa, uno dei templi buddisti più sacri al mondo, custode della sacra reliquia del dente del Buddha.',
          },
          {
            type: 'Esperienza culturale',
            title: 'Spettacolo di danza tradizionale di Kandy',
            description: 'Assistete a uno spettacolo di danza kandyana con camminate sul fuoco, percussioni tradizionali e costumi variopinti.',
          },
          {
            type: 'Punto panoramico',
            title: 'Punto panoramico di Kandy',
            description: 'Sosta al punto panoramico di Kandy per una vista a 360° sulla città, il lago e le colline circostanti.',
          },
          {
            type: 'Alloggio',
            title: 'Pernottamento al Thilanka Hotel a Kandy',
            description: 'Pernottamento in un confortevole hotel 4 stelle a Kandy con colazione e cena.',
            extra: ['Cena inclusa', 'Camera privata'],
          },
        ],
      },
      {
        title: 'Kandy, Viaggio verso le Colline di Ella',
        activities: [
          {
            type: 'Natura',
            title: 'Royal Botanic Gardens di Peradeniya',
            description: 'Passeggiate in uno dei più bei giardini botanici dell’Asia, tra orchidee, palme, bambù e piante tropicali.',
          },
          {
            type: 'Esperienza del tè',
            title: 'Visita alla fabbrica di tè di Glenloch',
            description: 'Scoprite come viene prodotto il famoso tè di Ceylon e gustate una tazza fresca ammirando le piantagioni.',
          },
          {
            type: 'Visitate panoramica',
            title: 'Nine Arch Bridge',
            description: 'Visitate l’iconico ponte coloniale Nine Arch, circondato da una vegetazione lussureggiante e dolci colline.',
          },
          {
            type: 'Escursione',
            title: 'Little Adam’s Peak',
            description: 'Godetevi una piacevole escursione con vista panoramica sull’Ella Gap e sulle montagne circostanti.',
          },
          {
            type: 'Alloggio',
            title: 'Pernottamento all’Oak Ray Ella Gap Hotel o similare, colazione e cena a Ella',
            description: 'Pernottamento in un pittoresco hotel tra le colline con colazione e cena.',
            extra: ['Colazione e cena incluse', 'Camera privata'],
          },
        ],
      },
      {
        title: 'Ella, Safari nella Fauna di Yala',
        activities: [
          {
            type: 'Viaggio in treno',
            title: 'Treno panoramico da Hali Ela a Ella',
            description:
              'Salite sul treno a Hali Ela e viaggiate tra valli verdi e gallerie, passando sul Nine Arch Bridge, fino a Ella. Il vostro autista vi aspetta a Ella. Il biglietto è incluso, secondo disponibilità.',
          },
          {
            type: 'Cascata',
            title: 'Cascate di Ravana',
            description: 'Sosta alle cascate di Ravana, una delle più suggestive dello Sri Lanka, lungo la strada tra Ella e Wellawaya.',
          },
          {
            type: 'Safari',
            title: 'Safari nel Parco Nazionale di Yala',
            description:
              'Vivete un emozionante safari in jeep nel Parco Nazionale di Yala, rifugio di leopardi, elefanti, coccodrilli e numerose altre specie.',
          },
          {
            type: 'Alloggio',
            title: 'Pernottamento a Yala',
            description: 'Pernottamento in un confortevole hotel vicino all’area safari, con colazione e cena.',
            extra: ['Colazione e cena incluse'],
          },
        ],
      },
      {
        title: 'Yala, Galle, Bentota, Aeroporto',
        activities: [
          {
            type: 'Sosta in spiaggia',
            title: 'Spiaggia di Mirissa',
            description: 'Rilassatevi sulla spiaggia di Mirissa o, facoltativamente, godetevi un’uscita per l’osservazione delle balene e il panorama costiero.',
          },
          {
            type: 'Patrimonio storico',
            title: 'Forte Olandese di Galle',
            description: 'Esplorate il Forte di Galle, patrimonio UNESCO, con la sua architettura coloniale, i bastioni e la vista sull’oceano.',
          },
          {
            type: 'Safari in barca',
            title: 'Safari sul fiume Madu',
            description:
              'Godetevi una tranquilla gita in barca tra le mangrovie e le piccole isole di uno degli ecosistemi delle zone umide più ricchi dello Sri Lanka.',
          },
        ],
      },
    ],
  },
  es: {
    title: 'Tour privado de 4 días por Sri Lanka | Kandy, Ella, Yala y costa sur',
    description:
      'Descubra Sri Lanka en 4 días inolvidables: el patrimonio cultural de Kandy, las colinas de Ella, una emocionante aventura de safari en Yala y la impresionante costa sur.',
    duration: '4 días',
    persons: 'de 1 a 20 personas',
    tourType: 'Circuito',
    overview:
      'Descubra la combinación perfecta de cultura, paisajes, fauna y encanto costero de Sri Lanka en este circuito privado de 4 días. Visite la sagrada ciudad de Kandy, disfrute de las impresionantes colinas de Ella, viva un emocionante safari en el Parque Nacional de Yala y explore el histórico Fuerte de Galle antes de su traslado al aeropuerto.',
    includes: PACKAGE_INCLUDES_TRAIN_HALI_ELA_ELLA.es,
    excludes: PACKAGE_EXCLUDES.es,
    seoIntro:
      'Cuatro días son la duración perfecta para disfrutar de lo mejor de Sri Lanka sin comprometerse a una semana completa. Este circuito privado conecta la sagrada ciudad lacustre de Kandy, las colinas neblinosas de Ella con el puente Nine Arch, un safari en jeep por el Parque Nacional de Yala en busca de elefantes y leopardos, y el encanto colonial del Fuerte de Galle en la costa sur, todo ello con un chofer de habla inglesa y kilometraje ilimitado. Sundown Tours organiza los trayectos para que pueda disfrutar de los Jardines de Peradeniya y los miradores de las plantaciones de té sin tener que correr de un punto a otro. Los hoteles se reservan con desayuno y cena en establecimientos de categoría; las entradas y los almuerzos se mantienen flexibles para que usted decida qué templos, parques y restaurantes le interesan más. Ideal como escapada independiente o como complemento antes de una ampliación de playa.',
    highlights: [
      'Templo del Diente de Buda en Kandy, espectáculo de danza tradicional y miradores junto al lago',
      'Tren de Hali Ela a Ella, Nine Arch Bridge y visita a una fábrica de té',
      'Safari en 4x4 por el Parque Nacional de Yala en busca de elefantes salvajes y leopardos',
      'Paseo por el Fuerte de Galle, Patrimonio de la Humanidad, y safari en barco por los manglares del río Madu',
      'Vehículo privado con aire acondicionado y chofer profesional durante todo el circuito',
    ],
    whoIsFor:
      'Ideal para quienes visitan Sri Lanka por primera vez, parejas y familias que quieren tierras altas, safari y costa sur en cuatro días, sin comprometerse con una semana entera. Una forma física moderada ayuda en Little Adam’s Peak y las paradas alrededor de Ella; adaptamos el ritmo para personas mayores si lo solicita.',
    bestTimeNote:
      'Todo el año, pero de diciembre a abril hay más tiempo seco en Yala y la costa sur, y de enero a marzo las vistas alrededor de Ella son más despejadas. Revisamos los cierres de parques y sustituimos Yala por Udawalawe si hace falta.',
    faq: [
      {
        q: '¿Este circuito de 4 días puede comenzar en Colombo o solo en el aeropuerto?',
        a: 'Ambas opciones son posibles. Podemos recogerle en el aeropuerto internacional de Bandaranaike o en cualquier hotel de Colombo o de la costa oeste y dejarle en el aeropuerto o en el punto de salida que prefiera el cuarto día.',
      },
      {
        q: '¿El Parque Nacional de Yala está siempre abierto en el itinerario?',
        a: 'Yala cierra brevemente cada año por mantenimiento, normalmente en septiembre. Si sus fechas coinciden, lo sustituimos por Udawalawe u otro parque con buenas probabilidades de avistar elefantes, sin cambiar la estructura del circuito.',
      },
      {
        q: '¿El precio incluye los hoteles y las tarifas del jeep del safari?',
        a: 'El alojamiento con desayuno y cena y su vehículo privado con conductor están incluidos. Las entradas a los parques nacionales, el alquiler del jeep y las tarifas de actividades se pagan in situ, para que pueda elegir libremente sus extras opcionales.',
      },
      {
        q: '¿Cómo reservo directamente este tour privado de 4 días por Sri Lanka?',
        a: 'Envíenos sus fechas de viaje, el tamaño del grupo y la categoría de hotel que prefiere a través del formulario de reserva, WhatsApp o email. Nuestro equipo local responde con un precio claro y un plan a medida. Usted reserva directamente con nosotros, sin intermediarios.',
      },
],
    days: [
      {
        title: 'Del aeropuerto o el hotel a Kandy: experiencia cultural',
        activities: [
          {
            type: 'Experiencia con fauna',
            title: 'Orfanato de elefantes de Pinnawala',
            description:
              'Visite el famoso orfanato de elefantes de Pinnawala, donde se cuida y protege a elefantes rescatados. Observe a los elefantes bañándose en el río y conozca las labores de conservación.',
          },
          {
            type: 'Visite cultural',
            title: 'Templo del Diente de Buda',
            description:
              'Explore el Sri Dalada Maligawa, uno de los templos budistas más sagrados del mundo, hogar de la sagrada reliquia del diente de Buda.',
          },
          {
            type: 'Experiencia cultural',
            title: 'Espectáculo de danza tradicional de Kandy',
            description: 'Disfrute de una danza kandiana tradicional con caminata sobre fuego, percusión y vistosos trajes.',
          },
          {
            type: 'Mirador',
            title: 'Mirador de Kandy',
            description: 'Parada en el mirador de Kandy para disfrutar de vistas panorámicas de la ciudad, el lago y las colinas circundantes.',
          },
          {
            type: 'Alojamiento',
            title: 'Noche en el Hotel Thilanka en Kandy',
            description: 'Alojamiento en un cómodo hotel de 4 estrellas en Kandy, con desayuno y cena.',
            extra: ['Cena incluida', 'Habitación privada'],
          },
        ],
      },
      {
        title: 'De Kandy a las colinas de Ella',
        activities: [
          {
            type: 'Naturaleza',
            title: 'Jardines Botánicos Reales de Peradeniya',
            description: 'Paseo por uno de los jardines botánicos más bellos de Asia, con orquídeas, palmeras, bambú y plantas tropicales.',
          },
          {
            type: 'Experiencia del té',
            title: 'Visita a la fábrica de té de Glenloch',
            description: 'Descubra cómo se produce el famoso té de Ceilán y disfrute de una taza recién hecha con vistas a las plantaciones.',
          },
          {
            type: 'Visite panorámica',
            title: 'Nine Arch Bridge',
            description: 'Visite el icónico puente colonial Nine Arch, rodeado de exuberante vegetación y suaves colinas.',
          },
          {
            type: 'Senderismo',
            title: 'Little Adam’s Peak',
            description: 'Disfrute de una caminata suave con vistas panorámicas del Ella Gap y las montañas circundantes.',
          },
          {
            type: 'Alojamiento',
            title: 'Noche en el Oak Ray Ella Gap Hotel o similar, desayuno y cena en Ella',
            description: 'Alojamiento en un pintoresco hotel de montaña con desayuno y cena.',
            extra: ['Desayuno y cena incluidos', 'Habitación privada'],
          },
        ],
      },
      {
        title: 'De Ella al safari en Yala',
        activities: [
          {
            type: 'Viaje en tren',
            title: 'Tren panorámico de Hali Ela a Ella',
            description:
              'Suba al tren en Hali Ela y viaje entre valles verdes y túneles, cruzando el Nine Arch Bridge, hasta Ella. Su conductor le espera en Ella. El billete está incluido, según disponibilidad.',
          },
          {
            type: 'Cascada',
            title: 'Cataratas de Ravana',
            description: 'Parada en las cataratas de Ravana, una de las más pintorescas de Sri Lanka, en la carretera entre Ella y Wellawaya.',
          },
          {
            type: 'Safari',
            title: 'Safari en el Parque Nacional de Yala',
            description:
              'Viva un emocionante safari en jeep por el Parque Nacional de Yala, hogar de leopardos, elefantes, cocodrilos y una gran diversidad de fauna.',
          },
          {
            type: 'Alojamiento',
            title: 'Noche en Yala',
            description: 'Alojamiento en un cómodo hotel en la zona del safari, con desayuno y cena.',
            extra: ['Desayuno y cena incluidos'],
          },
        ],
      },
      {
        title: 'Yala, Galle, Bentota y aeropuerto',
        activities: [
          {
            type: 'Visita a la playa',
            title: 'Playa de Mirissa',
            description: 'Relájese en la playa de Mirissa o disfrute, de forma opcional, de un avistamiento de ballenas y las vistas costeras.',
          },
          {
            type: 'Patrimonio',
            title: 'Fuerte Holandés de Galle',
            description: 'Explore el Fuerte de Galle, declarado Patrimonio de la Humanidad por la UNESCO, con su arquitectura colonial, murallas y vistas al mar.',
          },
          {
            type: 'Safari en barco',
            title: 'Safari por el Río Madu',
            description:
              'Disfrute de un tranquilo paseo en barco por los manglares y pequeñas islas de uno de los ecosistemas de humedales más ricos de Sri Lanka.',
          },
        ],
      },
    ],
  },
  pl: {
 title: 'Prywatna wycieczka objazdowa po Sri Lance 4 dni | Kandy, Ella, Yala i południowe wybrzeże',
 description:
 'Odkryj Sri Lankę podczas 4 niezapomnianych dni: dziedzictwo kulturowe Kandy, wyżyny Elli, emocjonujące safari w Yali oraz wspaniałe południowe wybrzeże.',
 duration: '4 dni',
 persons: '1 do 20 osób',
 tourType: 'Wycieczka',
 overview:
 'Odkryj idealne połączenie kultury, malowniczych krajobrazów, dzikiej przyrody i nadmorskiego uroku Sri Lanki podczas tej czterodniowej prywatnej wycieczki. Odwiedź święte miasto Kandy, poznaj zapierające dech wyżyny Elli, przeżyj emocjonujące safari w Parku Narodowym Yala i zwiedź historyczny Fort Galle przed transferem na lotnisko.',
 includes: PACKAGE_INCLUDES_TRAIN_HALI_ELA_ELLA.pl,
 excludes: PACKAGE_EXCLUDES.pl,
 seoIntro:
 'Cztery dni to idealny czas, aby poznać najważniejsze atrakcje Sri Lanki bez konieczności poświęcania całego tygodnia. Ta prywatna wycieczka łączy święte miasto Kandy nad jeziorem, mgliste wzgórza Elli z mostem Nine Arch, safari jeepem w Parku Narodowym Yala w poszukiwaniu słoni i lampartów oraz kolonialny urok Fortu Galle na południowym wybrzeżu, wszystko z anglojęzycznym kierowcą i nielimitowanym przebiegiem. Sundown Tours rozkłada czas jazdy tak, aby móc cieszyć się Ogrodami Peradeniya i punktami widokowymi wśród plantacji herbaty, a nie pędzić między punktami programu. Hotele wyższej kategorii ze śniadaniem i kolacją są wliczone w cenę; opłaty za wstęp i lunch pozostają elastyczne, dzięki czemu sami wybierają Państwo, które świątynie, parki i restauracje są dla Państwa najważniejsze. Idealna jako samodzielny wyjazd lub jako uzupełnienie przed wydłużeniem pobytu na plaży.',
 highlights: [
 'Świątynia Zęba Buddy w Kandy, tradycyjny pokaz tańca i punkty widokowe nad jeziorem',
 'Pociąg z Hali Ela do Elli, most Nine Arch i wizyta w fabryce herbaty',
 'Safari 4x4 w Parku Narodowym Yala w poszukiwaniu dzikich słoni i lampartów',
 'Spacer po Forcie Galle wpisanym na listę UNESCO i safari łodzią przez namorzyny rzeki Madu',
 'Prywatny klimatyzowany pojazd z profesjonalnym kierowcą przewodnikiem przez całą podróż',
 ],
 whoIsFor:
 'Idealna dla osób odwiedzających Sri Lankę po raz pierwszy, par i rodzin, które chcą w cztery dni zobaczyć wyżyny, safari i południowe wybrzeże bez planowania pełnego tygodnia. Umiarkowana kondycja pomaga na Little Adam’s Peak i podczas postojów wokół Elli; na życzenie dostosowujemy tempo dla seniorów.',
 bestTimeNote:
 'Przez cały rok, ale od grudnia do kwietnia pogoda w Yali i na południowym wybrzeżu jest najsuchsza, a od stycznia do marca widoki wokół Elli są najczystsze. Sprawdzamy zamknięcia parków i w razie potrzeby zastępujemy Yalę parkiem Udawalawe.',
 faq: [
 {
 q: 'Czy ta czterodniowa wycieczka może zaczynać się w Colombo, czy tylko na lotnisku?',
 a: 'Obie opcje są możliwe. Możemy odebrać Państwa z lotniska Bandaranaike lub z dowolnego hotelu w Colombo albo na zachodnim wybrzeżu, a czwartego dnia odwieźć na lotnisko lub w wybrane miejsce.',
 },
 {
 q: 'Czy Park Narodowy Yala jest zawsze otwarty w trakcie tej trasy?',
 a: 'Yala zamyka się raz w roku na krótką konserwację, zwykle we wrześniu. Jeśli Państwa termin się z tym pokrywa, zastępujemy ją parkiem Udawalawe lub innym parkiem z dobrymi szansami na spotkanie słoni, bez zmiany struktury wycieczki.',
 },
 {
 q: 'Czy cena obejmuje hotele i opłaty za jeep na safari?',
 a: 'Nocleg ze śniadaniem i kolacją oraz prywatny pojazd z kierowcą są wliczone w cenę. Bilety wstępu do parków narodowych, wynajem jeepa i opłaty za atrakcje płaci się na miejscu, dzięki czemu mogą Państwo swobodnie wybierać opcjonalne dodatki.',
 },
      {
        q: 'Jak zarezerwować bezpośrednio tę prywatną wycieczkę objazdową po Sri Lance na 4 dni?',
        a: 'Prosimy przesłać daty podróży, liczbę osób i preferowaną kategorię hotelu przez formularz rezerwacji, WhatsApp lub mailem. Nasz lokalny zespół odpowie jasną ceną i planem na miarę. Rezerwują Państwo bezpośrednio u nas, bez pośredników.',
      },
],
 days: [
 {
 title: 'Z lotniska lub hotelu do Kandy: doświadczenie kulturowe',
 activities: [
 {
 type: 'Spotkanie z dziką przyrodą',
 title: 'Sierociniec słoni w Pinnawali',
 description:
 'Odwiedź słynny sierociniec słoni w Pinnawali, gdzie opiekują się uratowanymi słoniami. Zobacz słonie kąpiące się w rzece i poznaj działania na rzecz ich ochrony.',
 },
 {
 type: 'Wizyta kulturowa',
 title: 'Świątynia Zęba Buddy',
 description:
 'Zwiedź Sri Dalada Maligawa, jedną z najświętszych buddyjskich świątyń na świecie, w której przechowywana jest święta relikwia zęba Buddy.',
 },
 {
 type: 'Doświadczenie kulturowe',
 title: 'Pokaz tradycyjnych tańców kandyjskich',
 description: 'Zobacz tradycyjny pokaz tańca kandyjskiego z chodzeniem po ogniu, grą na bębnach i barwnymi kostiumami.',
 },
 {
 type: 'Punkt widokowy',
 title: 'Punkt Widokowy Kandy',
 description: 'Zatrzymaj się w punkcie widokowym Kandy, aby zobaczyć panoramę miasta, jeziora i otaczających wzgórz.',
 },
 {
 type: 'Nocleg',
 title: 'Nocleg w Thilanka Hotel w Kandy',
 description: 'Nocleg w komfortowym hotelu w Kandy ze śniadaniem i kolacją.',
 extra: ['Kolacja wliczona w cenę', 'Prywatny pokój'],
 },
 ],
 },
 {
 title: 'Z Kandy w wyżyny Elli',
 activities: [
 {
 type: 'Natura',
 title: 'Królewskie Ogrody Botaniczne w Peradeniya',
 description: 'Przejdź się po jednym z najpiękniejszych ogrodów botanicznych Azji, z orchideami, palmami, bambusem i tropikalnymi roślinami.',
 },
 {
 type: 'Doświadczenie z herbatą',
 title: 'Wizyta w fabryce herbaty Glenloch',
 description: 'Poznaj proces produkcji słynnej herbaty cejlońskiej i napij się świeżo parzonej herbaty z widokiem na plantacje.',
 },
 {
 type: 'Wizyta widokowa',
 title: 'Most Nine Arch',
 description: 'Zobacz słynny kolonialny most Nine Arch otoczony bujną zielenią i łagodnymi wzgórzami.',
 },
 {
 type: 'Piesza wędrówka',
 title: 'Little Adam’s Peak',
 description: 'Wybierz się na łagodną wędrówkę z panoramicznym widokiem na Ella Gap i otaczające góry.',
 },
 {
 type: 'Nocleg',
 title: 'Nocleg w Oak Ray Ella Gap Hotel lub podobnym, ze śniadaniem i kolacją w Elli',
 description: 'Nocleg w malowniczym hotelu w górach ze śniadaniem i kolacją.',
 extra: ['Śniadanie i kolacja wliczone', 'Prywatny pokój'],
 },
 ],
 },
 {
 title: 'Ella, Safari w Yali',
 activities: [
 {
   type: 'Przejazd pociągiem',
   title: 'Widokowy pociąg z Hali Ela do Elli',
   description:
     'Wsiądź do pociągu w Hali Ela i jedź wśród zielonych dolin i tuneli, przez most Nine Arch, do Elli. Kierowca czeka na Ciebie w Elli. Bilet jest w cenie, w zależności od dostępności.',
 },
 {
 type: 'Wodospad',
 title: 'Wodospad Ravana',
 description: 'Zatrzymaj się przy wodospadzie Ravana, jednym z najbardziej malowniczych wodospadów Sri Lanki, przy drodze między Ellą a Wellawayą.',
 },
 {
 type: 'Safari',
 title: 'Safari w Parku Narodowym Yala',
 description:
 'Przeżyj emocjonujące safari jeepem w Parku Narodowym Yala, domu lampartów, słoni, krokodyli i różnorodnej dzikiej przyrody.',
 },
 {
 type: 'Nocleg',
 title: 'Nocleg w Yali',
 description: 'Nocleg w komfortowym hotelu w okolicy safari ze śniadaniem i kolacją.',
 extra: ['Śniadanie i kolacja wliczone'],
 },
 ],
 },
 {
 title: 'Yala, Galle, Bentota i lotnisko',
 activities: [
 {
 type: 'Wizyta na plaży',
 title: 'Plaża Mirissa',
 description: 'Odpocznij na plaży Mirissa lub skorzystaj z opcjonalnej wycieczki na obserwację wielorybów, połączonej z widokami na wybrzeże.',
 },
 {
 type: 'Dziedzictwo',
 title: 'Holenderski Fort w Galle',
 description: 'Zwiedź wpisany na listę UNESCO Fort Galle z kolonialną architekturą, murami obronnymi i widokiem na ocean.',
 },
 {
 type: 'Safari łodzią',
 title: 'Safari na Rzece Madu',
 description:
 'Skorzystaj ze spokojnej przejażdżki łodzią przez namorzyny i małe wyspy jednego z najbogatszych ekosystemów terenów podmokłych Sri Lanki.',
 },
 ],
 },
 ],
 },
  ru: {
    title: 'Частный тур по Шри Ланке на 4 дня | Канди, Элла, Яла и южное побережье',
    description:
      'Откройте для себя Шри Ланку за 4 незабываемых дня: культурное наследие Канди, горную страну Эллы, увлекательное сафари в Яле и потрясающее южное побережье.',
    duration: '4 дня',
    persons: 'от 1 до 20 человек',
    tourType: 'Тур',
    overview:
      'Откройте идеальное сочетание культуры, живописной природы, дикой природы и очарования побережья Шри Ланки в этом частном туре на 4 дня. Посетите священный город Канди, познакомьтесь с захватывающей дух горной страной Эллы, насладитесь увлекательным сафари в национальном парке Яла и исследуйте исторический форт Галле перед трансфером в аэропорт.',
    includes: PACKAGE_INCLUDES_TRAIN_HALI_ELA_ELLA.ru,
    excludes: PACKAGE_EXCLUDES.ru,
    seoIntro:
      'Четыре дня составляют оптимальную продолжительность, чтобы увидеть главные достопримечательности Шри Ланки, не тратя на это целую неделю. Этот частный тур соединяет священный город у озера Канди, туманные гряды Эллы с мостом Девяти Арок, джип сафари в национальном парке Яла в поисках слонов и леопардов, а также колониальное очарование форта Галле на южном побережье, и всё это с англоговорящим шофёром и неограниченным пробегом. Sundown Tours распределяет время в пути так, чтобы вы успели насладиться садами Перадении и видовыми точками чайных плантаций, а не спешили между остановками. Отели категории 4 звезды подбираем мы, завтрак и ужин включены; входные билеты и обеды остаются гибкими, чтобы вы сами выбирали, какие храмы, парки и рестораны для вас важнее. Идеально подходит как самостоятельный отпуск или как дополнение перед продлением отдыха на побережье.',
    highlights: [
      'Храм Зуба Будды в Канди, культурное танцевальное шоу и смотровые площадки у озера',
      'Поезд из Хали Элы в Эллу, мост Девяти Арок и посещение чайной фабрики',
      'Джип сафари 4x4 в национальном парке Яла в поисках диких слонов и леопардов',
      'Прогулка по форту Галле, объекту ЮНЕСКО, и лодочное сафари по мангровым зарослям реки Маду',
      'Частный автомобиль с кондиционером и профессиональным водителем и гидом на протяжении всего тура',
    ],
    whoIsFor:
      'Подходит тем, кто впервые приезжает на Шри Ланку, парам и семьям, которые хотят увидеть горный край, сафари и южное побережье за четыре дня, не планируя целую неделю. Умеренная физическая форма пригодится для Малого пика Адама и остановок вокруг Эллы; по запросу мы подстроим темп для пожилых путешественников.',
    bestTimeNote:
      'Поездка возможна круглый год, но с декабря по апрель в Яле и на южном побережье самая сухая погода, а с января по март самые чистые виды вокруг Эллы. Мы проверяем закрытие парков и при необходимости заменяем Ялу на Удавалаве.',
    faq: [
      {
        q: 'Может ли этот четырёхдневный тур начинаться в Коломбо, а не только в аэропорту?',
        a: 'Возможны оба варианта. Мы можем встретить вас в аэропорту Бандаранаике или в любом отеле Коломбо или западного побережья и отвезти в аэропорт или в удобное для вас место в четвёртый день.',
      },
      {
        q: 'Всегда ли национальный парк Яла открыт по маршруту?',
        a: 'Яла ежегодно закрывается на короткое время для технического обслуживания, обычно в сентябре. Если ваши даты совпадают, мы без изменения структуры тура заменяем его на Удавалаве или другой парк с хорошими шансами увидеть слонов.',
      },
      {
        q: 'Включены ли в стоимость отели и сборы за джип для сафари?',
        a: 'Проживание с завтраком и ужином и частный автомобиль с водителем включены в стоимость. Входные билеты в национальные парки, аренда джипа и плата за активности оплачиваются на месте, что позволяет гибко выбирать дополнительные опции.',
      },
      {
        q: 'Как забронировать напрямую этот частный тур по Шри Ланке на 4 дня?',
        a: 'Отправьте даты поездки, число путешественников и желаемую категорию отелей через форму бронирования, WhatsApp или по электронной почте. Наша местная команда ответит с понятной ценой и маршрутом под вас. Вы бронируете напрямую у нас, без посредников.',
      },
],
    days: [
      {
        title: 'Из аэропорта или отеля в Канди: культурный опыт',
        activities: [
          {
            type: 'Знакомство с животными',
            title: 'Приют для слонов Пиннавела',
            description:
              'Посетите знаменитый приют для слонов Пиннавела, где заботятся о спасённых слонах. Понаблюдайте за купанием слонов в реке и узнайте о программах по их защите.',
          },
          {
            type: 'Культурный визит',
            title: 'Храм Зуба Будды',
            description:
              'Исследуйте Шри Далада Малигава, один из самых священных буддийских храмов в мире, где хранится священная реликвия зуба Будды.',
          },
          {
            type: 'Культурная программа',
            title: 'Танцевальное шоу Канди',
            description: 'Насладитесь традиционным кандийским танцевальным представлением с хождением по огню, барабанным боем и яркими костюмами.',
          },
          {
            type: 'Обзорная точка',
            title: 'Смотровая площадка Канди',
            description: 'Остановка на смотровой площадке Канди с панорамным видом на город, озеро и окружающие холмы.',
          },
          {
            type: 'Проживание',
            title: 'Ночь в отеле Thilanka в Канди',
            description: 'Ночь в комфортабельном отеле 4 звезды в Канди с завтраком и ужином.',
            extra: ['Ужин включён', 'Отдельный номер'],
          },
        ],
      },
      {
        title: 'Из Канди в горную страну Эллы',
        activities: [
          {
            type: 'Природа',
            title: 'Королевский ботанический сад Перадения',
            description: 'Прогуляйтесь по одному из самых красивых ботанических садов Азии с орхидеями, пальмами, бамбуком и тропическими растениями.',
          },
          {
            type: 'Чайный опыт',
            title: 'Посещение чайной фабрики Гленлок',
            description: 'Узнайте, как производится всемирно известный цейлонский чай, и насладитесь свежей чашкой с видом на чайные плантации.',
          },
          {
            type: 'Обзорная экскурсия',
            title: 'Мост Девяти Арок',
            description: 'Посетите знаменитый мост Девяти Арок колониальной эпохи, окружённый пышной зеленью и мягкими холмами.',
          },
          {
            type: 'Пеший поход',
            title: 'Малый пик Адама',
            description: 'Насладитесь лёгким походом с панорамным видом на ущелье Элла Гэп и окружающие горы.',
          },
          {
            type: 'Проживание',
            title: 'Ночь в отеле Oak Ray Элла Гэп или подобном, завтрак и ужин в Элле',
            description: 'Ночь в живописном отеле горной страны с завтраком и ужином.',
            extra: ['Завтрак и ужин включены', 'Отдельный номер'],
          },
        ],
      },
      {
        title: 'Из Эллы на сафари в Яле',
        activities: [
          {
            type: 'Поездка на поезде',
            title: 'Поезд из Хали Элы в Эллу',
            description:
              'Сядьте на поезд в Хали Эле и проедьте мимо зелёных долин, через тоннели и по мосту Девяти Арок до Эллы. Водитель встретит вас в Элле. Билет включён при наличии мест.',
          },
          {
            type: 'Водопад',
            title: 'Водопад Равана',
            description: 'Остановка у водопада Равана, одного из самых живописных водопадов Шри Ланки на дороге между Эллой и Веллавайей.',
          },
          {
            type: 'Сафари',
            title: 'Сафари в национальном парке Яла',
            description:
              'Отправьтесь в захватывающее джип сафари по национальному парку Яла, дому леопардов, слонов, крокодилов и разнообразной дикой природы.',
          },
          {
            type: 'Проживание',
            title: 'Ночь в Яле',
            description: 'Ночь в комфортабельном отеле рядом с зоной сафари с завтраком и ужином.',
            extra: ['Завтрак и ужин включены'],
          },
        ],
      },
      {
        title: 'Яла, Галле, Бентота и аэропорт',
        activities: [
          {
            type: 'Пляжный отдых',
            title: 'Пляж Мирисса',
            description: 'Отдохните на пляже Мирисса или, по желанию, отправьтесь на наблюдение за китами и полюбуйтесь побережьем.',
          },
          {
            type: 'Наследие',
            title: 'Голландский форт Галле',
            description: 'Исследуйте форт Галле, включённый в список ЮНЕСКО, с колониальной архитектурой, крепостными стенами и видом на океан.',
          },
          {
            type: 'Лодочное сафари',
            title: 'Сафари на реке Маду',
            description:
              'Насладитесь спокойной прогулкой на лодке через мангровые заросли и небольшие острова, одной из самых богатых заболоченных экосистем Шри Ланки.',
          },
        ],
      },
    ],
  },
  nl: {
    title: 'Privérondreis van 4 dagen door Sri Lanka | Kandy, Ella, Yala en de zuidkust',
    description:
      'Ontdek Sri Lanka in 4 onvergetelijke dagen, met het culturele erfgoed van Kandy, het heuvelland van Ella, een safariavontuur in Yala en de prachtige zuidkust.',
    duration: '4 dagen',
    persons: '1 tot 20 personen',
    tourType: 'Rondreis',
    overview:
      'Ontdek in deze privétour van 4 dagen hoe cultuur, landschap, wilde dieren en de sfeer van de kust in Sri Lanka samenkomen. Bezoek de heilige stad Kandy, beleef het indrukwekkende heuvelland van Ella, maak een spannende safari in Nationaal Park Yala en verken het historische fort van Galle voordat wij u afzetten op de luchthaven.',
    includes: PACKAGE_INCLUDES_TRAIN_HALI_ELA_ELLA.nl,
    excludes: PACKAGE_EXCLUDES.nl,
    seoIntro:
      'Vier dagen zijn een goede lengte als u de hoogtepunten van Sri Lanka wilt zien zonder u voor een volle week vast te leggen. Deze privérondreis verbindt de heilige stad aan het meer van Kandy, de nevelige bergkammen van Ella en de Nine Arch Bridge, een jeepsafari in Nationaal Park Yala op zoek naar olifanten en luipaarden, en de koloniale sfeer van het fort van Galle aan de zuidkust. Dat alles met één Engelssprekende chauffeur en een onbeperkt aantal kilometers. Sundown Tours plant de ritten zo dat u van de tuinen van Peradeniya en de uitzichtpunten in het theeland geniet, in plaats van gehaast van de ene stop naar de andere te rijden. De hotels met 4 sterren regelen wij inclusief ontbijt en avondeten. Entreegelden en lunches blijven flexibel, zodat u zelf kiest welke tempels, parken en restaurants voor u het belangrijkst zijn. Geschikt als zelfstandige vakantie of als gerichte aanvulling vóór extra dagen aan het strand.',
    highlights: [
      'Tempel van de Tand in Kandy, culturele dansshow en uitzicht op het meer',
      'Treinrit van Hali Ela naar Ella, Nine Arch Bridge en bezoek aan een theefabriek',
      'Jeepsafari met een 4x4 in Nationaal Park Yala, op zoek naar wilde olifanten en luipaarden',
      'Wandeling door het fort van Galle op de werelderfgoedlijst van UNESCO en boottocht door de mangroven van de Madurivier',
      'Privévoertuig met airconditioning en een professionele chauffeurgids tijdens de hele reis',
    ],
    whoIsFor:
      'Ideaal voor wie voor het eerst naar Sri Lanka komt, voor stellen en gezinnen die in vier dagen heuvelland, safari en zuidkust willen combineren zonder een volle week vrij te maken. Een redelijke conditie helpt bij Little Adam’s Peak en de stops rond Ella; op verzoek passen we het tempo aan voor senioren.',
    bestTimeNote:
      'Het hele jaar door, maar van december tot april is het weer in Yala en aan de zuidkust het droogst, en van januari tot maart is het uitzicht rond Ella het helderst. We controleren de sluitingen van parken en vervangen Yala indien nodig door Udawalawe.',
    faq: [
      {
        q: 'Kan deze tour van 4 dagen in Colombo beginnen, of alleen op de luchthaven?',
        a: 'Dat kan allebei. Wij halen u op bij de internationale luchthaven Bandaranaike of bij een hotel in Colombo of aan de westkust, en brengen u op dag 4 naar de luchthaven of naar het vertrekpunt dat u wenst.',
      },
      {
        q: 'Is Nationaal Park Yala in de route altijd open?',
        a: 'Yala sluit elk jaar kort voor onderhoud, meestal rond september. Valt uw reis in die periode, dan vervangen wij het park door Udawalawe of een ander park met goede kans op olifanten, zonder de opbouw van de reis te wijzigen.',
      },
      {
        q: 'Zijn de hotels en de kosten voor de safarijeep in de prijs inbegrepen?',
        a: 'Het verblijf inclusief ontbijt en avondeten en uw privévoertuig met chauffeur zijn inbegrepen. Toegangskaarten voor nationale parken, de huur van de safarijeep en de kosten voor activiteiten betaalt u ter plaatse, zodat u optionele extra activiteiten zelf kunt kiezen.',
      },
      {
        q: 'Hoe boek ik deze privérondreis van 4 dagen door Sri Lanka rechtstreeks?',
        a: 'Stuur uw reisdata, groepsgrootte en gewenste hotelcategorie via het boekingsformulier, WhatsApp of per mail. Ons lokale team antwoordt met een duidelijke prijs en een plan op maat. U boekt rechtstreeks bij ons, zonder tussenpersonen.',
      },
],
    days: [
      {
        title: 'Luchthaven of hotel: culturele ervaring in Kandy',
        activities: [
          {
            type: 'Dierenbeleving',
            title: 'Olifantenweeshuis van Pinnawala',
            description:
              'Bezoek het bekende olifantenweeshuis van Pinnawala, waar geredde olifanten worden verzorgd en beschermd. Kijk hoe de olifanten in de rivier baden en hoor meer over de beschermingsprojecten.',
          },
          {
            type: 'Cultureel bezoek',
            title: 'Tempel van de Tand',
            description:
              'Verken Sri Dalada Maligawa, een van de heiligste boeddhistische tempels ter wereld, waar de heilige tandrelikwie van Boeddha wordt bewaard.',
          },
          {
            type: 'Culturele ervaring',
            title: 'Kandyaanse culturele dansshow',
            description:
              'Geniet van een traditionele Kandyaanse dansvoorstelling, met vuurlopen, trommelspel en kleurrijke kostuums.',
          },
          {
            type: 'Uitzicht',
            title: 'Uitzichtpunt van Kandy',
            description:
              'Stop bij het uitzichtpunt van Kandy voor een panoramisch zicht op de stad, het meer en de omliggende heuvels.',
          },
          {
            type: 'Overnachting',
            title: 'Overnachting in Hotel Thilanka in Kandy',
            description: 'U overnacht in een comfortabel hotel met 4 sterren in Kandy, inclusief ontbijt en avondeten.',
            extra: ['Avondeten inbegrepen', 'Privékamer'],
          },
        ],
      },
      {
        title: 'Van Kandy naar het heuvelland van Ella',
        activities: [
          {
            type: 'Natuur',
            title: 'Koninklijke Botanische Tuinen van Peradeniya',
            description:
              'Wandel door een van de mooiste botanische tuinen van Azië, met orchideeën, palmen, bamboe en tropische planten.',
          },
          {
            type: 'Theebeleving',
            title: 'Bezoek aan theefabriek Glenloch',
            description:
              'Ontdek hoe de wereldberoemde Ceylonthee wordt gemaakt en drink een vers kopje thee met uitzicht op de groene theeplantages.',
          },
          {
            type: 'Uitzichtbezoek',
            title: 'Nine Arch Bridge',
            description:
              'Bezoek de beroemde Nine Arch Bridge uit de koloniale tijd, omgeven door weelderig groen en glooiende heuvels.',
          },
          {
            type: 'Wandeling',
            title: 'Little Adam’s Peak',
            description:
              'Maak een lichte wandeling met panoramisch uitzicht over Ella Gap en het omliggende gebergte.',
          },
          {
            type: 'Overnachting',
            title: 'Overnachting in het Oak Ray Ella Gap Hotel of vergelijkbaar, inclusief ontbijt en avondeten',
            description: 'Overnachting in een hotel in het groene heuvelland, inclusief ontbijt en avondeten.',
            extra: ['Ontbijt en avondeten inbegrepen', 'Privékamer'],
          },
        ],
      },
      {
        title: 'Van Ella naar de wildsafarie in Yala',
        activities: [
          {
            type: 'Treinrit',
            title: 'Treinrit van Hali Ela naar Ella',
            description:
              'U stapt in Hali Ela op de trein en reist langs groene dalen, door tunnels en over de Nine Arch Bridge naar Ella. Uw chauffeur wacht u op in Ella. Het treinkaartje is inbegrepen, afhankelijk van beschikbaarheid.',
          },
          {
            type: 'Waterval',
            title: 'Ravana Falls',
            description:
              'Stop bij Ravana Falls, een van de mooiste watervallen van Sri Lanka, langs de weg van Ella naar Wellawaya.',
          },
          {
            type: 'Safari',
            title: 'Safari in Nationaal Park Yala',
            description:
              'Maak een spannende jeepsafari in Nationaal Park Yala, waar luipaarden, olifanten, krokodillen en een gevarieerde dierenwereld leven.',
          },
          {
            type: 'Overnachting',
            title: 'Overnachting in Yala',
            description: 'Overnachting in een comfortabel hotel in het safarigebied, inclusief ontbijt en avondeten.',
            extra: ['Ontbijt en avondeten inbegrepen'],
          },
        ],
      },
      {
        title: 'Yala, Galle, Bentota en de luchthaven',
        activities: [
          {
            type: 'Strandbezoek',
            title: 'Strand van Mirissa',
            description:
              'Ontspan op het strand van Mirissa, of kies voor walvissen kijken en uitzicht over de kust.',
          },
          {
            type: 'Erfgoed',
            title: 'Het Nederlandse fort van Galle',
            description:
              'Verken het Nederlandse fort van Galle, op de werelderfgoedlijst van UNESCO, met koloniale architectuur, vestingmuren en uitzicht op zee.',
          },
          {
            type: 'Boottocht',
            title: 'Boottocht op de Madurivier',
            description:
              'Maak een rustige boottocht door mangroven en kleine eilanden, in een van de rijkste waterrijke gebieden van Sri Lanka.',
          },
        ],
      },
    ],
  },

  ja: {
    title: '4日間 スリランカ貸切ツアー | キャンディ、エッラ、ヤーラ、南海岸',
    description: 'キャンディの文化遺産、エッラの高原地帯、ヤーラのサファリ、南海岸の絶景を巡る、忘れられない4日間のスリランカ旅行です。',
    duration: '4日間',
    persons: '1名から20名',
    tourType: '周遊ツアー',
    overview:
      '文化、美しい景色、野生動物、海岸の魅力を、4日間の貸切ツアーで味わいます。聖地キャンディを訪ね、エッラの高原地帯の絶景を見て、ヤーラ国立公園でサファリを楽しみ、空港に向かう前に歴史あるゴール要塞を探検します。',
    includes: PACKAGE_INCLUDES_TRAIN_HALI_ELA_ELLA.ja,
    excludes: PACKAGE_EXCLUDES.ja,
    seoIntro:
      'スリランカの代表的な見どころを、1週間かけずに味わいたいなら、4日間が最適です。この貸切周遊は、聖なる湖の古都キャンディ、霧のエッラの尾根とナインアーチブリッジ、ゾウとヒョウを探すヤーラ国立公園のジープサファリ、南海岸の植民地時代の魅力、ゴール要塞を、英語を話す1人のドライバー（走行距離無制限）でつなぎます。Sundown Toursは、運転のペースを調整し、ペラデニヤの植物園と紅茶の産地の展望台を、急がずに楽しめるようにします。ホテルは星付きの2食付きで、入場料と昼食は含まれず、訪ねたい寺院、公園、レストランを自由に選べます。単独の休暇にも、ビーチの延長の前の、集中した旅にも向いています。',
    highlights: [
      'キャンディの仏歯寺、文化舞踊ショー、湖の展望台',
      'ハリエラからエッラへの列車の旅、ナインアーチブリッジ、紅茶工場の見学',
      'ヤーラ国立公園の4x4サファリ：野生のゾウとヒョウの生息地',
      'ユネスコ世界遺産のゴール要塞の散策と、マドゥ川のマングローブのボートサファリ',
      'プロのドライバーガイド付きの、エアコン付き専用車で終始移動',
    ],
    whoIsFor:
      '初めての方、カップル、ご家族で、1週間かけずに、高原地帯、サファリ、南海岸を4日間で楽しみたい方に最適です。リトル・アダムスピークとエッラ周辺にはほどよい体力が必要で、ご高齢の方には、ご希望に応じてペースを調整します。',
    bestTimeNote:
      '一年中可能ですが、12月から4月は、ヤーラと南海岸の天気が最も安定し、1月から3月は、エッラ周辺の眺めが最も澄みます。公園の閉鎖を確認し、必要ならヤーラをウダワラウェに変更します。',
    faq: [
      {
        q: 'この4日間のツアーは、コロンボから出発できますか？空港のみですか？',
        a: 'どちらも可能です。バンダラナイケ国際空港、またはコロンボや西海岸のホテルでお迎えし、4日目に、空港またはご希望の場所で解散します。',
      },
      {
        q: 'ヤーラ国立公園は、行程の期間中、常に開いていますか？',
        a: 'ヤーラは、毎年、主に9月ごろに、メンテナンスで一時閉鎖されます。日程が重なる場合は、ウダワラウェまたはゾウに会える別の公園に変更し、ツアーの構成は変わりません。',
      },
      {
        q: '料金には、ホテルとサファリジープの料金が含まれますか？',
        a: '2食付きのホテルの宿泊と、ドライバー付きの専用車が含まれます。国立公園の入場券、サファリジープの手配、アクティビティの料金は、現地でお支払いいただくため、オプションを自由に選べます。',
      },
      {
        q: 'この4日間のスリランカ貸切ツアーを、直接予約するにはどうすればよいですか？',
        a: '予約フォーム、WhatsApp、メールで、旅行日程、人数、ご希望のホテルのクラスをお送りください。現地チームが、明確な料金とオーダーメイドのプランをお返事します。仲介業者なしで、当社に直接ご予約いただけます。',
      },
    ],
    days: [
      {
        title: '空港またはホテルから、キャンディの文化体験',
        activities: [
          {
            type: '野生動物の体験',
            title: 'ピンナワラの象の孤児院',
            description:
              '保護されたゾウが世話を受けている、有名なピンナワラの象の孤児院を訪ねます。川で水浴びするゾウを観察し、保護の取り組みを学びます。',
          },
          {
            type: '文化的な訪問',
            title: '仏歯寺',
            description:
              '釈迦の聖なる歯の遺物がある、世界で最も神聖な仏教寺院の一つ、スリ・ダラダ・マーリガーワを見学します。',
          },
          {
            type: '文化体験',
            title: 'キャンディの文化舞踊ショー',
            description:
              '火渡り、太鼓、カラフルな衣装による、伝統的なキャンディ舞踊のショーを楽しみます。',
          },
          {
            type: '景色',
            title: 'キャンディの展望台',
            description:
              'キャンディの展望台に立ち寄り、街、湖、周囲の丘のパノラマを眺めます。',
          },
          {
            type: '宿泊',
            title: 'Thilanka Hotel Kandyに宿泊',
            description:
              'キャンディの快適な星付きホテルに、2食付きで宿泊します。',
            extra: ['夕食付き', '専用ルーム'],
          },
        ],
      },
      {
        title: 'キャンディからエッラへ、高原地帯の旅',
        activities: [
          {
            type: '自然',
            title: 'ペラデニヤの王立植物園',
            description:
              'ラン、ヤシ、竹、熱帯の植物が育つ、アジアで最も美しい植物園の一つを歩きます。',
          },
          {
            type: '紅茶の体験',
            title: 'グレンロック紅茶工場の見学',
            description:
              '世界的に有名なセイロンティーの作り方を学び、茶畑を眺めながら、淹れたての紅茶を楽しみます。',
          },
          {
            type: '景色のよい訪問',
            title: 'ナインアーチブリッジ',
            description:
              '緑と丘に囲まれた、植民地時代の有名なナインアーチブリッジを訪ねます。',
          },
          {
            type: 'ハイキング',
            title: 'リトル・アダムスピーク',
            description:
              'エッラ・ギャップと山並みのパノラマが広がる、緩やかなハイキングを楽しみます。',
          },
          {
            type: '宿泊',
            title: 'エッラのオーク・レイ・エッラ・ギャップ・ホテル（または同等のホテル）に宿泊。2食付き。',
            description:
              '景色のよい高原地帯のホテルに、2食付きで宿泊します。',
            extra: ['朝食と夕食付き', '専用ルーム'],
          },
        ],
      },
      {
        title: 'エッラとヤーラの野生動物のサファリ',
        activities: [
          {
            type: '列車の旅',
            title: 'ハリエラからエッラへの列車の旅',
            description:
              'ハリエラで列車に乗り、緑の谷とトンネルを抜け、ナインアーチブリッジを渡ってエッラへ向かいます。ドライバーはエッラでお待ちしています。切符は空席状況に応じて料金に含まれます。',
          },
          {
            type: '滝',
            title: 'ラーヴァナの滝',
            description:
              'エッラからウェラワヤへ向かう道沿いにある、スリランカで最も絵になる滝の一つ、ラーヴァナの滝に立ち寄ります。',
          },
          {
            type: 'サファリ',
            title: 'ヤーラ国立公園のサファリ',
            description:
              'ヒョウ、ゾウ、ワニ、多様な野生動物がすむ、ヤーラ国立公園で、スリル満点のジープサファリを体験します。',
          },
          {
            type: '宿泊',
            title: 'ヤーラに宿泊',
            description:
              'サファリ地域の快適なホテルに、2食付きで宿泊します。',
            extra: ['朝食と夕食付き'],
          },
        ],
      },
      {
        title: 'ヤーラ、ゴール、ベントタ、空港',
        activities: [
          {
            type: 'ビーチ',
            title: 'ミリッサ・ビーチ',
            description:
              'ミリッサ・ビーチでくつろぐか、オプションのホエールウォッチングと海岸の景色を楽しみます。',
          },
          {
            type: '遺産',
            title: 'ゴールのオランダ要塞',
            description:
              '植民地時代の建築、城壁、海の眺めがある、ユネスコ世界遺産のゴール要塞を探検します。',
          },
          {
            type: 'ボートサファリ',
            title: 'マドゥ川のサファリ',
            description:
              'スリランカで最も豊かな湿地の一つで、マングローブと小さな島々を巡る、穏やかなボートの旅です。',
          },
        ],
      },
    ],
  },
  zh: {
    title: '4天斯里蘭卡專屬包車之旅｜康提、艾拉、亞拉與南部海岸',
    description: '在4天難忘的旅程中探索斯里蘭卡，包括康提的文化遺產、艾拉高地、亞拉野生動物冒險，以及壯麗的南部海岸線。',
    duration: '4天',
    persons: '1至20位',
    tourType: '環島行程',
    overview:
      '在這趟4天專屬行程中，發現斯里蘭卡集文化、風景、野生動物與海岸魅力於一身的完美結合。造訪神聖的康提古城，體驗艾拉令人屏息的高地，在亞拉國家公園享受刺激的野生動物遊，並在送機前探索歷史悠久的加勒古堡。',
    includes: PACKAGE_INCLUDES_TRAIN_HALI_ELA_ELLA.zh,
    excludes: PACKAGE_EXCLUDES.zh,
    seoIntro:
      '如果您想體驗斯里蘭卡的精華，又不想花上整整一週，4天是最理想的長度。這趟專屬環島行程串連神聖的湖畔古城康提、艾拉雲霧繚繞的山脊與九孔橋、尋找大象與豹的亞拉國家公園吉普車野生動物遊，以及南部海岸充滿殖民風情的加勒古堡，全程由一位英語司機負責，里程不限。Sundown Tours會規劃車程節奏，讓您悠閒欣賞佩拉德尼亞植物園與茶鄉觀景點，而不是在各個停靠點之間趕行程。飯店安排在星級住宿，含早餐與晚餐，門票與午餐保持彈性，讓您自行選擇最重要的寺廟、公園與餐廳。可作為獨立的假期，也很適合作為海灘延伸行程之前的精簡行程。',
    highlights: [
      '康提佛牙寺、文化舞蹈表演與湖畔觀景點',
      '哈利艾拉至艾拉火車之旅、九孔橋與茶廠參觀',
      '亞拉國家公園4x4野生動物遊，尋找野生大象與豹的棲息地',
      '加勒古堡世界遺產漫步與馬杜河紅樹林野生動物遊船',
      '全程乘坐有空調的專屬車輛，並有專業司機兼導遊',
    ],
    whoIsFor: '適合初訪旅客、情侶與家庭，想在四天內體驗高地、野生動物遊與南部海岸，又不想安排整整一週。小亞當峰與艾拉周邊景點需要中等體能，長輩同行時，我們可依需求調整節奏。',
    bestTimeNote: '全年皆可成行，但12月至4月亞拉與南部海岸天氣最乾燥，1月至3月艾拉一帶的視野最清晰。我們會確認公園是否關閉，必要時把亞拉換成烏達瓦拉韋。',
    faq: [
      {
        q: '這個4天行程可以從可倫坡出發，還是只能從機場出發？',
        a: '兩種都可以。我們可以在班達拉奈克國際機場或可倫坡與西海岸任何飯店接您，並在第4天把您送到機場或偏好的終點。',
      },
      {
        q: '亞拉國家公園在行程期間一定開放嗎？',
        a: '亞拉每年會因維護而短暫關閉，通常在9月前後。若您的日期剛好碰上，我們會改去烏達瓦拉韋或其他有大象的園區，行程架構不變。',
      },
      {
        q: '價格包含飯店與野生動物遊吉普車費用嗎？',
        a: '包含含早餐與晚餐的飯店住宿，以及附司機的專屬車輛。國家公園門票、野生動物遊吉普車租用與活動費用在當地支付，讓您自行搭配選擇性項目。',
      },
      {
        q: '要如何直接預訂這個4天斯里蘭卡專屬包車行程？',
        a: '請透過預訂表單、WhatsApp或電子郵件，告訴我們您的旅行日期、人數與偏好的飯店等級。我們的當地團隊會回覆明確的價格與量身規劃的行程，您直接向我們預訂，沒有中間商。',
      },
    ],
    days: [
      {
        title: '機場或飯店，康提文化體驗',
        activities: [
          {
            type: '野生動物體驗',
            title: '品納瓦拉大象孤兒院',
            description: '參觀著名的品納瓦拉大象孤兒院，這裡照顧並保護獲救的大象。您可以觀察大象在河中洗澡，並認識保育工作。',
          },
          {
            type: '文化參訪',
            title: '康提佛牙寺',
            description: '探索斯里達拉達馬里加瓦，這是世界上最神聖的佛教寺廟之一，供奉著佛陀聖牙舍利。',
          },
          {
            type: '文化體驗',
            title: '康提文化舞蹈表演',
            description: '欣賞傳統康提舞蹈表演，有踩火、擊鼓與繽紛的文化服裝。',
          },
          {
            type: '風景景點',
            title: '康提觀景台',
            description: '停靠康提觀景台，欣賞康提市區、湖泊與周圍山丘的全景。',
          },
          {
            type: '住宿',
            title: '夜宿康提Thilanka Hotel',
            description: '夜宿康提舒適的星級飯店，含早餐與晚餐。',
            extra: ['含晚餐', '私人客房'],
          },
        ],
      },
      {
        title: '康提，艾拉高地之旅',
        activities: [
          {
            type: '自然',
            title: '佩拉德尼亞皇家植物園',
            description: '漫步亞洲最美麗的植物園之一，園內有蘭花、棕櫚、竹子與熱帶植物。',
          },
          {
            type: '茶葉體驗',
            title: 'Glenloch茶廠參觀',
            description: '認識舉世聞名的錫蘭茶如何製成，並在俯瞰風景茶園的同時享用一杯現泡茶。',
          },
          {
            type: '風景參訪',
            title: '九孔橋',
            description: '參觀被蒼翠綠意與起伏山丘環繞的殖民時期九孔橋。',
          },
          {
            type: '健行',
            title: '小亞當峰',
            description: '享受輕鬆的健行，欣賞艾拉隘口與周圍山脈的全景。',
          },
          {
            type: '住宿',
            title: '夜宿艾拉Oak Ray Ella Gap Hotel或同等級飯店，含早餐與晚餐',
            description: '夜宿風景優美的高地飯店，含早餐與晚餐。',
            extra: ['含早餐與晚餐', '私人客房'],
          },
        ],
      },
      {
        title: '艾拉，亞拉野生動物遊',
        activities: [
          {
            type: '火車之旅',
            title: '哈利艾拉至艾拉火車之旅',
            description:
              '在哈利艾拉（Hali Ela）搭上火車，穿越翠綠山谷與隧道，駛過九孔橋，抵達艾拉。司機會在艾拉等候您。火車票已包含在內，視座位情況而定。',
          },
          {
            type: '瀑布',
            title: '羅波那瀑布',
            description: '停靠羅波那瀑布，這是斯里蘭卡最如畫的瀑布之一，位於艾拉前往韋拉瓦亞的公路旁。',
          },
          {
            type: '野生動物遊',
            title: '亞拉國家公園野生動物遊',
            description: '在亞拉國家公園體驗刺激的吉普車野生動物遊，這裡有豹、大象、鱷魚與多樣的野生動物。',
          },
          {
            type: '住宿',
            title: '夜宿亞拉',
            description: '夜宿舒適的野生動物園區飯店，含早餐與晚餐。',
            extra: ['含早餐與晚餐'],
          },
        ],
      },
      {
        title: '亞拉、加勒、本托塔、機場',
        activities: [
          {
            type: '海灘參訪',
            title: '米瑞莎海灘',
            description: '在米瑞莎海灘放鬆，或體驗選擇性的賞鯨與海岸風光。',
          },
          {
            type: '文化遺產',
            title: '加勒荷蘭古堡',
            description: '探索聯合國教科文組織列為世界遺產的加勒古堡，欣賞殖民建築、城牆與海景。',
          },
          {
            type: '乘船遊覽',
            title: '馬杜河野生動物遊船',
            description: '搭船穿越紅樹林與小島，享受平靜的遊船時光，這裡是斯里蘭卡最豐富的濕地生態系之一。',
          },
        ],
      },
    ],
  },
};
