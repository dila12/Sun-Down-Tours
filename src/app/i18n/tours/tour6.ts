import type { TourContent } from './localize';
import { PACKAGE_EXCLUDES, PACKAGE_INCLUDES_NO_TRAIN } from './package-inclusions';

/**
 * 6 day Sri Lanka round tour (id: tour6).
 * English is the full BaseTour; locale overlays are authored separately.
 */
export const TOUR6: TourContent = {
  en: {
    title: '6 Day Sri Lanka Private Tour: Sigiriya, Kandy, Yala and Mirissa',
    description:
      '6 day private Sri Lanka tour with driver: Sigiriya, Kandy, tea country, Yala safari and the south west coast. Book direct and get a free quote.',
    duration: '6 Days',
    persons: '2 to 20 Persons',
    filecode: '6-day-sri-lanka-private-tour',
    overview: `Discover the highlights of Sri Lanka in this perfectly balanced 6 day private round tour. 
  Travel through the Cultural Triangle, explore Sigiriya Rock Fortress, experience Kandy’s sacred Temple of the Tooth Relic, journey through the misty tea plantations of Nuwara Eliya, enjoy an exciting Yala National Park safari, and unwind along the beautiful South West Coast. 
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
            image: 'assets/img/5daysTours/33.jpg',
          },
          {
            type: 'Safari',
            title: { title: 'Minneriya National Park Safari', icon: 'fa-leaf', color: '#8e44ad' },
            description:
              'Enjoy a thrilling 4x4 jeep safari in Minneriya National Park, famous for “The Gathering,” one of Asia’s largest wild elephant congregations. Spot elephants, deer, buffalo and diverse bird species.',
            image: 'assets/img/5daysTours/24.jpg',
          },
          {
            type: 'Village Experience',
            title: { title: 'Hiriwadunna Village Tour', icon: 'fa-leaf', color: '#27ae60' },
            description: 'Experience authentic rural Sri Lankan village life.',
            image: 'assets/img/5daysTours/34.jpg',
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
            image: 'assets/img/5daysTours/imbkh8kscrihzyrtdllf.jpg',
          },
          {
            type: 'Guided tour',
            title: { title: 'Temple of the Sacred Tooth Relic', icon: 'fa-place-of-worship', color: '#2980b9' },
            description:
              'Visit Sri Dalada Maligawa in Kandy, one of the most sacred Buddhist temples in the world. Witness traditional rituals and admire the temple’s beautiful Kandyan architecture.',
            image: 'assets/img/5daysTours/14.jpg',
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
            title: { title: 'Ramboda Falls Hotel', icon: 'fa-hotel', color: '#16a085' },
            description: 'Overnight stay at Ramboda Falls Hotel (or similar).',
            image: 'assets/img/5daysTours/gn4ipm14don7nlmrz52v.jpg',
            extra: ['Breakfast and Dinner Included', '4 Star Hotel'],
          },
        ],
      },
      {
        day: 4,
        title: 'Nuwara Eliya to Yala, Wildlife Encounter',
        activities: [
          {
            type: 'Safari',
            title: { title: 'Yala National Park Safari', icon: 'fa-paw', color: '#27ae60' },
            description:
              'Embark on an exciting safari in Yala National Park, one of the best places in Sri Lanka to see wild elephants in their natural habitat. Spot elephants, crocodiles, deer and birdlife across open grasslands.',
            image: 'assets/img/5daysTours/xj7qybc2bk5bwnxdkubp.jpg',
          },
          {
            type: 'Accommodation',
            title: { title: 'Grand Tamarind Lake (or similar), half board', icon: 'fa-hotel', color: '#2c3e50' },
            description: 'Accommodation at Grand Tamarind Lake or similar, half board',
            image: 'assets/img/7daystour/lrqee4ssqh6w9efbewzi.jpg',
            extra: ['Hotel 4 stars (Premium)', 'Private bathroom', 'Dinner'],
          },
        ],
      },
      {
        day: 5,
        title: 'Yala to South West Coast: River and Conservation',
        activities: [
          {
            type: 'Guided tour',
            title: { title: 'Coconut Tree Hill (Mirissa)', icon: 'fa-mountain', color: '#228B22' },
            description: 'A picturesque spot in Mirissa with stunning views of lush coconut palms and the Indian Ocean.',
            image: 'assets/img/7daystour/kolleldbe5pt7keqqls3.jpg',
          },
          {
            type: 'Guided tour',
            title: { title: 'Dondra Head Lighthouse', icon: 'fa-landmark', color: '#A9A9A9' },
            description: 'Located at Sri Lanka’s southern tip, offering panoramic ocean views and historic charm.',
            image: 'assets/img/7daystour/gf3kppt2kpvcfd5bgmgh.jpg',
          },
          {
            type: 'Guided tour',
            title: { title: 'Mirissa Beach', icon: 'fa-solid fa-umbrella-beach', color: '#00BFFF' },
            description: 'A tropical paradise known for golden sands, clear waters, and vibrant sunsets.',
            image: 'assets/img/7daystour/goayffj226ceow8zxhey.jpg',
          },
          {
            type: 'Accommodation',
            title: { title: 'Somerset Mirissa Hotel', icon: 'fa-hotel', color: '#2c3e50' },
            description: 'Accommodation at Somerset Mirissa Hotel or similar, half board',
            image: 'assets/img/5daystour/35.jpg',
            extra: ['Hotel 4 stars (Premium)', 'Breakfast', 'Private bathroom', 'Dinner'],
          },
        ],
      },
      {
        day: 6,
        title: 'Departure from South West Coast: Conservation and Safari',
        activities: [
          {
            type: 'Conservation',
            title: { title: 'Sea Turtle Conservation Project', icon: 'fa-water', color: '#2980b9' },
            description:
              'Visit a sea turtle conservation center along the south coast and learn about marine wildlife protection, hatchery programs and rehabilitation efforts.',
            image: 'assets/img/5daysTours/31.jpg',
          },
          {
            type: 'Boat Safari',
            title: { title: 'Madu River Safari', icon: 'fa-ship', color: '#3498db' },
            description:
              'Enjoy a scenic boat safari through the mangrove forests and small islands of the Madu River. Discover local cinnamon cultivation and diverse wetland wildlife.',
            image: 'assets/img/5daysTours/32.jpg',
          },
        ],
      },
    ],
    includes: PACKAGE_INCLUDES_NO_TRAIN.en,
    excludes: PACKAGE_EXCLUDES.en,
    seoIntro:
      'Six days gives you Sri Lanka\'s cultural triangle, misty tea country, leopard territory and the palm fringed south coast without the pace of a marathon week. This private round tour opens with Pinnawala elephants and a Minneriya jeep safari near Sigiriya, then climbs the Lion Rock fortress and Kandy\'s Sacred Tooth Relic before winding through Peradeniya Gardens, Ramboda Falls and working tea estates in Nuwara Eliya. Day four delivers a Yala National Park 4x4 safari; the final stretch swaps wildlife for Mirissa viewpoints, Dondra Head lighthouse, sea turtle conservation and a Madu River mangrove boat ride. Sundown Tours schedules driving to protect your energy at rock climbs and early safari starts. Your English speaking chauffeur handles navigation in a private air conditioned vehicle with unlimited mileage. Hotels are arranged on half board in selected 4 star properties; entrance fees and lunches stay flexible so you choose which temples, parks and restaurants matter most.',
    highlights: [
      'Minneriya elephant gathering safari and Sigiriya Lion Rock UNESCO ascent',
      'Kandy Temple of the Tooth, cultural dance show and Peradeniya Botanical Gardens',
      'Nuwara Eliya tea factory visit, Ramboda Falls and scenic hill country drives',
      'Yala National Park jeep safari for elephants, leopards and coastal wetlands',
      'Mirissa coast, Dondra lighthouse, turtle hatchery and Madu River boat safari',
    ],
    whoIsFor:
      'Ideal for couples, families and small groups who want culture, wildlife and beaches in under a week without self driving. Moderate fitness helps for Sigiriya; we can suggest lighter viewpoints for seniors.',
    bestTimeNote:
      'Year round, but December to April offers the driest weather on the south coast and reliable Yala access. May to September suits the Cultural Triangle; we substitute Udawalawe if Yala closes for maintenance.',
    faq: [
      {
        q: 'Is hotel accommodation included in the 6 day tour price?',
        a: 'Yes. Selected 4 Star hotels with daily breakfast and dinner (Half Board) are included in the package.',
      },
      {
        q: 'Which elephant safari do we visit, Minneriya or Kaudulla?',
        a: 'We use Minneriya or nearby Kaudulla depending on the seasonal elephant gathering. Your driver confirms the best park for your travel dates to maximise wild elephant sightings.',
      },
      {
        q: 'Can this tour start from Colombo instead of the airport?',
        a: 'Yes. We can pick up at Bandaranaike International Airport, any Colombo hotel or the south coast and drop you at your preferred exit point on Day 6.',
      },
      {
        q: 'How do I book this 6 day Sri Lanka private tour directly?',
        a: 'Send your travel dates, group size and preferred hotel level through the booking form, WhatsApp or email. Our local team replies with a clear price and a tailor made plan, and you book directly with us, with no middlemen.',
      },
],
  },
  de: {
    title: '6 Tage Sri Lanka Privatrundreise | Kulturdreieck, Teeland, Yala Safari und Südküste',
    description:
      '6 Tage Sri Lanka Privatrundreise mit Fahrer: Sigiriya, Kandy, Teeland, Yala Safari und Südwestküste. Direkt buchen, kostenloses Angebot.',
    duration: '6 Tage',
    persons: '2 bis 20 Personen',
    tourType: 'Rundreise',
    overview:
      'Erleben Sie die Highlights Sri Lankas auf dieser ausgewogenen Privatrundreise über 6 Tage. Reisen Sie durch das Kulturdreieck, erkunden Sie die Felsenfestung Sigiriya, besuchen Sie den heiligen Zahntempel in Kandy, fahren Sie durch die nebligen Teeplantagen von Nuwara Eliya, erleben Sie eine spannende Safari im Yala Nationalpark und entspannen Sie an der wunderschönen Südwestküste. Mit privatem Transport, einem erfahrenen englischsprachigen Fahrer und komfortablen Unterkünften bietet diese Reise die ideale Mischung aus Kultur, Natur, Tierwelt und Erholung, perfekt für Paare, Familien und kleine Gruppen.',
    includes: PACKAGE_INCLUDES_NO_TRAIN.de,
    excludes: PACKAGE_EXCLUDES.de,
    seoIntro:
      'Sechs Tage bieten Ihnen Sri Lankas Kulturdreieck, das nebelige Teeland, Leopardengebiete und die von Palmen gesäumte Südküste, ohne das Tempo einer Marathonwoche. Diese private Rundreise beginnt mit den Elefanten von Pinnawala und einer Jeepsafari in Minneriya bei Sigiriya, führt dann zum Aufstieg auf den Löwenfelsen und zur heiligen Zahnreliquie in Kandy, bevor es weiter durch die Botanischen Gärten von Peradeniya, die Ramboda Wasserfälle und aktive Teeplantagen in Nuwara Eliya geht. Am vierten Tag folgt eine 4x4 Safari im Yala Nationalpark; auf der letzten Etappe stehen statt Tierwelt die Aussichtspunkte von Mirissa, der Leuchtturm Dondra Head, der Schutz von Meeresschildkröten und eine Bootstour durch die Mangroven des Madu Flusses auf dem Programm. Sundown Tours plant die Fahrzeiten so, dass Ihre Energie für die Felsbesteigung und die frühen Safaristarts erhalten bleibt. Ihr englischsprachiger Chauffeur übernimmt die Navigation in einem privaten klimatisierten Fahrzeug mit unbegrenzter Kilometerleistung. Die Hotels werden auf Halbpension in ausgewählten 4 Sterne Häusern gebucht; Eintrittsgebühren und Mittagessen bleiben flexibel, sodass Sie entscheiden, welche Tempel, Parks und Restaurants Ihnen am wichtigsten sind.',
    highlights: [
      'Elefantensafari in Minneriya und Aufstieg zum UNESCO Löwenfelsen Sigiriya',
      'Zahntempel in Kandy, kulturelle Tanzshow und Peradeniya Botanical Gardens',
      'Besuch einer Teefabrik in Nuwara Eliya, Ramboda Wasserfälle und malerische Fahrten durchs Hügelland',
      'Jeepsafari im Yala Nationalpark auf der Suche nach Elefanten, Leoparden und Küstenfeuchtgebieten',
      'Küste von Mirissa, Leuchtturm Dondra, Schildkrötenaufzuchtstation und Bootssafari auf dem Madu Fluss',
    ],
    whoIsFor:
      'Ideal für Paare, Familien und kleine Gruppen, die Kultur, Tierwelt und Strände in weniger als einer Woche ohne Selbstfahren erleben möchten. Moderate Fitness ist für Sigiriya hilfreich; für Senioren schlagen wir gerne leichtere Aussichtspunkte vor.',
    bestTimeNote:
      'Ganzjährig möglich, doch Dezember bis April bietet das trockenste Wetter an der Südküste und zuverlässigen Zugang zu Yala. Mai bis September eignet sich für das Kulturdreieck; bei Schließung von Yala wegen Wartungsarbeiten weichen wir auf Udawalawe aus.',
    faq: [
      {
        q: 'Ist die Hotelunterkunft im Preis der Tour über 6 Tage enthalten?',
        a: 'Ja. Ausgewählte 4 Sterne Hotels mit täglichem Frühstück und Abendessen (Halbpension) sind im Paket enthalten.'
      },
      {
        q: 'Welche Elefantensafari besuchen wir: Minneriya oder Kaudulla?',
        a: 'Wir nutzen Minneriya oder das nahegelegene Kaudulla, je nach saisonaler Elefantenansammlung. Ihr Fahrer bestätigt den besten Park für Ihre Reisedaten, um die Sichtungschancen wilder Elefanten zu maximieren.',
      },
      {
        q: 'Kann diese Tour in Colombo statt am Flughafen beginnen?',
        a: 'Ja. Wir holen Sie am Flughafen Bandaranaike, in jedem Hotel in Colombo oder an der Südküste ab und bringen Sie am 6. Tag zu Ihrem gewünschten Zielort.',
      },
      {
        q: 'Wie buche ich diese Privatrundreise über 6 Tage direkt?',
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
            type: 'Dörferlebnis',
            title: 'Dorftour Hiriwadunna',
            description: 'Erleben Sie das authentische ländliche Leben Sri Lankas.',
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
            title: 'Ramboda Falls Hotel',
            description: 'Übernachtung im Ramboda Falls Hotel (oder ähnlich).',
            extra: ['Frühstück und Abendessen inklusive', '4 Sterne Hotel'],
          },
        ],
      },
      {
        title: 'Nuwara Eliya nach Yala: Begegnung mit der Tierwelt',
        activities: [
          {
            type: 'Safari',
            title: 'Safari im Yala Nationalpark',
            description:
              'Erleben Sie eine aufregende Safari im Yala Nationalpark, einem der besten Orte Sri Lankas, um wilde Elefanten in ihrem natürlichen Lebensraum zu beobachten. Entdecken Sie Elefanten, Krokodile, Hirsche und Vogelwelt in den weiten Graslandschaften.',
          },
          {
            type: 'Unterkunft',
            title: 'Grand Tamarind Lake (oder ähnlich): Halbpension',
            description: 'Unterkunft im Grand Tamarind Lake oder ähnlichem Hotel: Halbpension.',
            extra: ['4 Sterne Hotel (Premium)', 'Eigenes Bad', 'Abendessen'],
          },
        ],
      },
      {
        title: 'Yala zur Südwestküste, Fluss und Naturschutz',
        activities: [
          {
            type: 'Geführte Tour',
            title: 'Coconut Tree Hill (Mirissa)',
            description: 'Ein malerischer Ort in Mirissa mit atemberaubendem Blick auf hohe Kokospalmen und den Indischen Ozean.',
          },
          {
            type: 'Geführte Tour',
            title: 'Leuchtturm Dondra Head',
            description:
              'Am südlichsten Punkt Sri Lankas gelegen, bietet dieser Leuchtturm einen Panoramablick auf den Ozean und historischen Charme.',
          },
          {
            type: 'Geführte Tour',
            title: 'Mirissa Beach',
            description: 'Ein tropisches Paradies, bekannt für goldenen Sand, klares Wasser und lebendige Sonnenuntergänge.',
          },
          {
            type: 'Unterkunft',
            title: 'Somerset Mirissa Hotel',
            description: 'Unterkunft im Somerset Mirissa Hotel oder ähnlichem Hotel: Halbpension.',
            extra: ['4 Sterne Hotel (Premium)', 'Frühstück', 'Eigenes Bad', 'Abendessen'],
          },
        ],
      },
      {
        title: 'Abreise von der Südwestküste: Naturschutz und Safari',
        activities: [
          {
            type: 'Naturschutz',
            title: 'Meeresschildkröten Schutzprojekt',
            description:
              'Besuchen Sie ein Meeresschildkrötenschutzzentrum an der Südküste und erfahren Sie mehr über den Schutz der Meeresfauna, Brutprogramme und Rehabilitationsmaßnahmen.',
          },
          {
            type: 'Bootssafari',
            title: 'Bootssafari auf dem Madu Fluss',
            description:
              'Genießen Sie eine malerische Bootssafari durch die Mangrovenwälder und kleinen Inseln des Madu Flusses. Entdecken Sie den lokalen Zimtanbau und die vielfältige Feuchtgebietswelt.',
          },
        ],
      },
    ],
  },
  fr: {
 title: 'Circuit privé de 6 jours au Sri Lanka | Triangle culturel, pays du thé, safari à Yala et côte sud',
 description:
 'Circuit privé de 6 jours au Sri Lanka avec chauffeur : Sigiriya, Kandy, pays du thé, safari à Yala et côte sud ouest. Réservez en direct, devis gratuit.',
 duration: '6 jours',
 persons: '2 à 20 personnes',
 tourType: 'Circuit',
 overview:
 'Découvrez les incontournables du Sri Lanka lors de ce circuit privé de 6 jours parfaitement équilibre. Traversez le Triangle Culturel, explorez la forteresse rocheuse de Sigiriya, découvrez le sacré Temple de la Dent à Kandy, parcourez les plantations de thé brumeuses de Nuwara Eliya, profitez d’un safari palpitant dans le parc national de Yala et profitez de la détente le long de la magnifique côte sud ouest. Avec un transport privé, un chauffeur guide anglophone expérimenté et des hébergements confortables, ce circuit offre la combinaison idéale de culture, de nature, de faune et de détente, parfait pour les couples, les familles et les petits groupes.',
 includes: PACKAGE_INCLUDES_NO_TRAIN.fr,
 excludes: PACKAGE_EXCLUDES.fr,
 seoIntro:
 'Six jours permettent de découvrir le triangle culturel du Sri Lanka, le pays du thé embrumé, le territoire des léopards et la côte sud bordée de palmiers, sans le rythme d’une semaine marathon. Ce circuit privé débute avec les éléphants de Pinnawala et un safari en jeep à Minneriya près de Sigiriya, puis l’ascension de la forteresse du Rocher du Lion et la Relique de la Dent Sacrée à Kandy, avant de traverser les jardins de Peradeniya, les chutes de Ramboda et des plantations de thé en activité à Nuwara Eliya. Le quatrième jour propose un safari en 4x4 dans le parc national de Yala ; la dernière étape remplace la faune par les points de vue de Mirissa, le phare de Dondra Head, la conservation des tortues marines et une balade en bateau dans les mangroves de la rivière Madu. Sundown Tours planifie les trajets pour préserver votre énergie lors des ascensions et des départs matinaux en safari. Votre chauffeur anglophone gère la navigation dans un véhicule privé climatisé au kilométrage illimité. Nous réservons des hôtels 4 étoiles sélectionnés, petit déjeuner et dîner inclus ; les frais d’entrée et les déjeuners restent flexibles afin que vous choisissiez les temples, parcs et restaurants qui vous tiennent le plus à cœur.',
 highlights: [
 'Safari aux éléphants à Minneriya et ascension du Rocher du Lion classé UNESCO à Sigiriya',
 'Temple de la Dent à Kandy, spectacle de danse traditionnelle et jardins botaniques de Peradeniya',
 'Visite d’une fabrique de thé à Nuwara Eliya, chutes de Ramboda et routes panoramiques dans les hauts plateaux',
 'Safari en jeep dans le parc national de Yala à la recherche d’éléphants, de léopards et de zones humides côtières',
 'Côte de Mirissa, phare de Dondra, écloserie de tortues et safari en bateau sur la rivière Madu',
 ],
 whoIsFor:
 'Idéal pour les couples, familles et petits groupes qui souhaitent culture, faune et plages en moins d’une semaine sans conduire. Une forme physique modérée aide pour Sigiriya ; nous pouvons proposer des points de vue plus légers pour les seniors.',
 bestTimeNote:
 'Toute l’année, mais décembre à avril offre le temps le plus sec sur la côte sud et un accès fiable à Yala. Mai à septembre convient au Triangle culturel ; nous remplaçons par Udawalawe si Yala ferme pour entretien.',
 faq: [
 {
 q: 'L’hébergement hôtelier est inclus dans le prix du circuit de 6 jours ?',
 a: 'Oui. Des hôtels 4 étoiles sélectionnés avec petit déjeuner et dîner sont inclus dans le forfait.',
 },
 {
 q: 'Quel safari aux éléphants est au programme : Minneriya ou Kaudulla ?',
 a: 'Nous utilisons Minneriya ou le proche parc de Kaudulla selon le rassemblement saisonnier des éléphants. Votre chauffeur confirme le meilleur parc pour vos dates de voyage afin de maximiser les observations d’éléphants sauvages.',
 },
 {
 q: 'Ce circuit peut débuter à Colombo plutôt qu’à l’aéroport ?',
 a: 'Oui. Nous pouvons vous prendre en charge à l’aéroport international de Bandaranaike, dans tout hôtel de Colombo ou sur la côte sud, et vous déposer au point de sortie de votre choix le jour 6.',
 },
      {
        q: 'Comment réserver directement ce circuit privé de 6 jours au Sri Lanka ?',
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
 type: 'Expérience villageoise',
 title: 'Visite du village de Hiriwadunna',
 description: 'Découvrez la vie rurale authentique du Sri Lanka.',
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
 title: 'Ramboda Falls Hotel',
 description: 'Nuit au Ramboda Falls Hotel (ou similaire).',
 extra: ['Petit déjeuner et dîner inclus', 'Hôtel 4 étoiles'],
 },
 ],
 },
 {
 title: 'De Nuwara Eliya à Yala : Rencontre avec la faune',
 activities: [
 {
 type: 'Safari',
 title: 'Safari au parc national de Yala',
 description:
 'Partez pour un safari palpitant dans le parc national de Yala, l’un des meilleurs endroits du Sri Lanka pour observer les éléphants sauvages dans leur habitat naturel. Repérez éléphants, crocodiles, cerfs et oiseaux dans les vastes plaines herbeuses.',
 },
 {
 type: 'Hébergement',
 title: 'Grand Tamarind Lake (ou similaire), petit déjeuner et dîner inclus',
 description: 'Hébergement au Grand Tamarind Lake ou hôtel similaire, petit déjeuner et dîner inclus.',
 extra: ['Hôtel 4 étoiles (Premium)', 'Salle de bain privée', 'Dîner'],
 },
 ],
 },
 {
 title: 'De Yala à la côte sud ouest : Rivière et préservation',
 activities: [
 {
 type: 'Visite guidée',
 title: 'Coconut Tree Hill (Mirissa)',
 description: 'Un site pittoresque à Mirissa offrant une vue imprenable sur des cocotiers luxuriants et l’océan Indien.',
 },
 {
 type: 'Visite guidée',
 title: 'Phare de Dondra Head',
 description: 'Situé à la pointe sud du Sri Lanka, il offre une vue panoramique sur l’océan et un charme historique.',
 },
 {
 type: 'Visite guidée',
 title: 'Plage de Mirissa',
 description: 'Un paradis tropical réputé pour son sable doré, ses eaux cristallines et ses couchers de soleil éclatants.',
 },
 {
 type: 'Hébergement',
 title: 'Somerset Mirissa Hotel',
 description: 'Hébergement au Somerset Mirissa Hotel ou hôtel similaire, petit déjeuner et dîner inclus.',
 extra: ['Hôtel 4 étoiles (Premium)', 'Petit déjeuner', 'Salle de bain privée', 'Dîner'],
 },
 ],
 },
 {
 title: 'Départ de la côte sud ouest : Préservation et safari',
 activities: [
 {
 type: 'Préservation',
 title: 'Projet de conservation des tortues marines',
 description:
 'Visitez un centre de conservation des tortues marines sur la côte sud et découvrez la protection de la faune marine, les programmes d’élevage et les efforts de réhabilitation.',
 },
 {
 type: 'Safari fluvial',
 title: 'Safari sur la rivière Madu',
 description:
 'Profitez d’un safari en bateau pittoresque à travers les mangroves et petites îles de la rivière Madu. Découvrez la culture locale de la cannelle et la faune variée des zones humides.',
 },
 ],
 },
 ],
 },
  it: {
    title: 'Tour privato di 6 giorni in Sri Lanka | Triangolo culturale, terre del tè, safari a Yala e costa sud',
    description:
      'Tour privato di 6 giorni in Sri Lanka con autista: Sigiriya, Kandy, terre del tè, safari a Yala e costa sud occidentale. Prenota direttamente, preventivo gratuito.',
    duration: '6 giorni',
    persons: '2 a 20 persone',
    tourType: 'Tour',
    overview:
      'Scoprite le meraviglie dello Sri Lanka in questo tour privato di 6 giorni perfettamente equilibrato. Attraversate il Triangolo Culturale, esplorate la Fortezza Rocciosa di Sigiriya, visitate il sacro Tempio del Dente del Buddha a Kandy, percorrete le nebbiose piantagioni di tè di Nuwara Eliya, godetevi un emozionante safari nel Parco Nazionale di Yala e rilassatevi lungo la splendida costa sudoccidentale. Con trasporto privato, un autista di lingua inglese esperto e hotel 4 stelle selezionati con colazione e cena, questo tour offre la combinazione ideale di cultura, natura, fauna selvatica e relax, perfetto per coppie, famiglie e piccoli gruppi.',
    includes: PACKAGE_INCLUDES_NO_TRAIN.it,
    excludes: PACKAGE_EXCLUDES.it,
    seoIntro:
      'Sei giorni vi regalano il triangolo culturale dello Sri Lanka, le nebbiose piantagioni di tè, il territorio dei leopardi e la costa meridionale orlata di palme, senza il ritmo di una settimana maratona. Questo tour privato inizia con gli elefanti di Pinnawala e un safari in jeep a Minneriya vicino a Sigiriya, poi sale alla fortezza del Lion Rock e al Tempio del Dente del Buddha a Kandy, prima di attraversare i Giardini di Peradeniya, le cascate di Ramboda e le piantagioni di tè attive di Nuwara Eliya. Il quarto giorno offre un safari in 4x4 nel Parco Nazionale di Yala; l’ultima tappa sostituisce la fauna con i punti panoramici di Mirissa, il faro di Dondra Head, la conservazione delle tartarughe marine e una gita in barca tra le mangrovie del fiume Madu. Sundown Tours pianifica i trasferimenti per preservare le vostre energie durante le scalate e le partenze anticipate per il safari. Il vostro autista di lingua inglese gestisce la navigazione in un veicolo privato climatizzato con chilometraggio illimitato. Gli hotel 4 stelle sono selezionati da noi, con colazione e cena incluse; i biglietti d’ingresso e i pranzi restano flessibili, così potete scegliere quali templi, parchi e ristoranti preferite.',
    highlights: [
      'Safari agli elefanti a Minneriya e scalata al Lion Rock, patrimonio UNESCO di Sigiriya',
      'Tempio del Dente a Kandy, spettacolo di danza tradizionale e Giardini Botanici di Peradeniya',
      'Visita a una fabbrica di tè a Nuwara Eliya, cascate di Ramboda e percorsi panoramici tra le colline',
      'Safari in jeep nel Parco Nazionale di Yala alla ricerca di elefanti, leopardi e zone umide costiere',
      'Costa di Mirissa, faro di Dondra, centro di conservazione delle tartarughe e safari in barca sul fiume Madu',
    ],
    whoIsFor:
      'Ideale per coppie, famiglie e piccoli gruppi che desiderano cultura, fauna selvatica e spiagge in meno di una settimana senza guidare. Una forma fisica moderata è utile per Sigiriya; per gli anziani possiamo suggerire punti panoramici più accessibili.',
    bestTimeNote:
      'Tutto l’anno, ma da dicembre ad aprile offre il clima più secco sulla costa meridionale e un accesso affidabile a Yala. Da maggio a settembre è adatto al Triangolo Culturale; sostituiamo con Udawalawe se Yala chiude per manutenzione.',
    faq: [
      {
        q: 'L’alloggio in hotel è incluso nel prezzo del tour di 6 giorni?',
        a: 'Sì. Hotel 4 stelle selezionati con colazione e cena sono inclusi nel pacchetto.',
      },
      {
        q: 'Quale safari agli elefanti visitiamo: Minneriya o Kaudulla?',
        a: 'Utilizziamo Minneriya o il vicino Kaudulla in base al raduno stagionale degli elefanti. Il vostro autista confermerà il parco migliore per le vostre date di viaggio per massimizzare gli avvistamenti di elefanti selvatici.',
      },
      {
        q: 'Questo tour può iniziare da Colombo invece che dall’aeroporto?',
        a: 'Sì. Possiamo venire a prendervi all’aeroporto di Bandaranaike, in qualsiasi hotel di Colombo o sulla costa meridionale e riportarvi nel luogo desiderato il sesto giorno.',
      },
      {
        q: 'Come prenoto direttamente questo tour privato di 6 giorni in Sri Lanka?',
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
            type: 'Esperienza di villaggio',
            title: 'Tour del villaggio di Hiriwadunna',
            description: 'Vivete l’autentica vita rurale dello Sri Lanka.',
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
            title: 'Ramboda Falls Hotel',
            description: 'Pernottamento al Ramboda Falls Hotel (o similare).',
            extra: ['Colazione e cena incluse', 'Hotel 4 stelle'],
          },
        ],
      },
      {
        title: 'Da Nuwara Eliya a Yala: incontro con la fauna selvatica',
        activities: [
          {
            type: 'Safari',
            title: 'Safari nel Parco Nazionale di Yala',
            description:
              'Partite per un emozionante safari nel Parco Nazionale di Yala, uno dei luoghi migliori dello Sri Lanka per osservare gli elefanti selvatici nel loro habitat naturale. Avvistate elefanti, coccodrilli, cervi e uccelli tra le vaste praterie.',
          },
          {
            type: 'Alloggio',
            title: 'Grand Tamarind Lake (o similare), colazione e cena',
            description: 'Alloggio al Grand Tamarind Lake o hotel simile, colazione e cena.',
            extra: ['Hotel 4 stelle (Premium)', 'Bagno privato', 'Cena'],
          },
        ],
      },
      {
        title: 'Da Yala alla costa sudoccidentale: fiume e conservazione',
        activities: [
          {
            type: 'Tour guidato',
            title: 'Coconut Tree Hill (Mirissa)',
            description: 'Un luogo pittoresco a Mirissa con una vista straordinaria su alte palme di cocco e l’Oceano Indiano.',
          },
          {
            type: 'Tour guidato',
            title: 'Faro di Dondra Head',
            description: 'Situato all’estremità meridionale dello Sri Lanka, offre una vista panoramica sull’oceano e un fascino storico.',
          },
          {
            type: 'Tour guidato',
            title: 'Spiaggia di Mirissa',
            description: 'Un paradiso tropicale famoso per la sabbia dorata, le acque cristalline e i vivaci tramonti.',
          },
          {
            type: 'Alloggio',
            title: 'Somerset Mirissa Hotel',
            description: 'Alloggio al Somerset Mirissa Hotel o hotel simile, colazione e cena.',
            extra: ['Hotel 4 stelle (Premium)', 'Colazione', 'Bagno privato', 'Cena'],
          },
        ],
      },
      {
        title: 'Partenza dalla costa sudoccidentale: conservazione e safari',
        activities: [
          {
            type: 'Conservazione',
            title: 'Progetto di conservazione delle tartarughe marine',
            description:
              'Visitate un centro di conservazione delle tartarughe marine sulla costa meridionale e scoprite la protezione della fauna marina, i programmi di incubazione e gli interventi di riabilitazione.',
          },
          {
            type: 'Safari in barca',
            title: 'Safari sul fiume Madu',
            description:
              'Godetevi un pittoresco safari in barca tra le foreste di mangrovie e le piccole isole del fiume Madu. Scoprite la coltivazione locale della cannella e la variegata fauna delle zone umide.',
          },
        ],
      },
    ],
  },
  es: {
    title: 'Tour privado de 6 días por Sri Lanka | Triángulo cultural, tierras del té, safari en Yala y costa sur',
    description:
      'Tour privado de 6 días por Sri Lanka con conductor: Sigiriya, Kandy, tierras del té, safari en Yala y costa suroeste. Reserve directo, presupuesto gratis.',
    duration: '6 días',
    persons: 'de 2 a 20 personas',
    tourType: 'Circuito',
    overview:
      'Descubra lo más destacado de Sri Lanka en este circuito privado de 6 días perfectamente equilibrado. Recorra el Triángulo Cultural, explore la Fortaleza Rocosa de Sigiriya, visite el sagrado Templo de la Reliquia del Diente en Kandy, atraviese las neblinosas plantaciones de té de Nuwara Eliya, disfrute de un emocionante safari en el Parque Nacional de Yala y relájese en la hermosa costa suroeste. Con transporte privado, un conductor de habla inglesa experimentado y hoteles de 4 estrellas seleccionados con desayuno y cena, este circuito ofrece la combinación ideal de cultura, naturaleza, fauna y relax, perfecto para parejas, familias y grupos pequeños.',
    includes: PACKAGE_INCLUDES_NO_TRAIN.es,
    excludes: PACKAGE_EXCLUDES.es,
    seoIntro:
      'Seis días le ofrecen el triángulo cultural de Sri Lanka, las neblinosas montañas del té, el territorio de los leopardos y la costa sur bordeada de palmeras, sin el ritmo de una semana maratón. Este circuito privado comienza con los elefantes de Pinnawala y un safari en jeep en Minneriya cerca de Sigiriya, después asciende a la fortaleza del Lion Rock y al Templo del Diente de Buda en Kandy, antes de recorrer los Jardines de Peradeniya, las cataratas de Ramboda y plantaciones de té en activo en Nuwara Eliya. El cuarto día ofrece un safari en 4x4 por el Parque Nacional de Yala; el último tramo sustituye la fauna por los miradores de Mirissa, el faro de Dondra Head, la conservación de tortugas marinas y un paseo en barco por los manglares del río Madu. Sundown Tours planifica los trayectos para preservar su energía en las subidas y las salidas tempranas de safari. Su chofer de habla inglesa se encarga de la navegación en un vehículo privado con aire acondicionado y kilometraje ilimitado. Los hoteles son de 4 estrellas, con desayuno y cena incluidos; las entradas y los almuerzos se mantienen flexibles para que usted decida qué templos, parques y restaurantes le interesan más.',
    highlights: [
      'Safari de elefantes en Minneriya y ascenso al Lion Rock, Patrimonio de la Humanidad en Sigiriya',
      'Templo del Diente en Kandy, espectáculo de danza tradicional y Jardines Botánicos de Peradeniya',
      'Visita a una fábrica de té en Nuwara Eliya, cataratas de Ramboda y trayectos panorámicos por las colinas',
      'Safari en jeep por el Parque Nacional de Yala en busca de elefantes, leopardos y humedales costeros',
      'Costa de Mirissa, faro de Dondra, centro de conservación de tortugas y safari en barco por el río Madu',
    ],
    whoIsFor:
      'Ideal para parejas, familias y grupos pequeños que desean cultura, fauna y playas en menos de una semana sin conducir. Una forma física moderada ayuda en Sigiriya; para personas mayores podemos sugerir miradores más accesibles.',
    bestTimeNote:
      'Disponible todo el año, aunque de diciembre a abril ofrece el clima más seco en la costa sur y un acceso fiable a Yala. De mayo a septiembre es adecuado para el Triángulo Cultural; sustituimos por Udawalawe si Yala cierra por mantenimiento.',
    faq: [
      {
        q: '¿El alojamiento en hotel está incluido en el precio del circuito de 6 días?',
        a: 'Sí. Hoteles de 4 estrellas seleccionados con desayuno y cena están incluidos en el paquete.',
      },
      {
        q: '¿Qué safari de elefantes visitamos: Minneriya o Kaudulla?',
        a: 'Utilizamos Minneriya o el cercano Kaudulla según la concentración estacional de elefantes. Su conductor confirmará el mejor parque para sus fechas de viaje para maximizar las posibilidades de ver elefantes salvajes.',
      },
      {
        q: '¿Puede este circuito comenzar en Colombo en lugar del aeropuerto?',
        a: 'Sí. Podemos recogerle en el aeropuerto internacional de Bandaranaike, en cualquier hotel de Colombo o en la costa sur, y dejarle en el punto de salida que prefiera el sexto día.',
      },
      {
        q: '¿Cómo reservo directamente este tour privado de 6 días por Sri Lanka?',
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
            type: 'Experiencia de aldea',
            title: 'Visita a la aldea de Hiriwadunna',
            description: 'Viva la auténtica vida rural de Sri Lanka.',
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
            title: 'Ramboda Falls Hotel',
            description: 'Noche en el Ramboda Falls Hotel (o similar).',
            extra: ['Desayuno y cena incluidos', 'Hotel de 4 estrellas'],
          },
        ],
      },
      {
        title: 'De Nuwara Eliya a Yala: encuentro con la fauna salvaje',
        activities: [
          {
            type: 'Safari',
            title: 'Safari en el Parque Nacional de Yala',
            description:
              'Embárquese en un emocionante safari en el Parque Nacional de Yala, uno de los mejores lugares de Sri Lanka para ver elefantes salvajes en su hábitat natural. Observe elefantes, cocodrilos, ciervos y aves en amplias praderas.',
          },
          {
            type: 'Alojamiento',
            title: 'Grand Tamarind Lake (o similar), desayuno y cena',
            description: 'Alojamiento en Grand Tamarind Lake o hotel similar, desayuno y cena.',
            extra: ['Hotel de 4 estrellas (Premium)', 'Baño privado', 'Cena'],
          },
        ],
      },
      {
        title: 'De Yala a la costa suroeste: río y conservación',
        activities: [
          {
            type: 'Visite guiada',
            title: 'Coconut Tree Hill (Mirissa)',
            description: 'Un lugar pintoresco en Mirissa con vistas impresionantes de altas palmeras de coco y el océano Índico.',
          },
          {
            type: 'Visite guiada',
            title: 'Faro de Dondra Head',
            description: 'Situado en el extremo sur de Sri Lanka, ofrece vistas panorámicas del océano y encanto histórico.',
          },
          {
            type: 'Visite guiada',
            title: 'Playa de Mirissa',
            description: 'Un paraíso tropical conocido por su arena dorada, aguas cristalinas y vibrantes atardeceres.',
          },
          {
            type: 'Alojamiento',
            title: 'Somerset Mirissa Hotel',
            description: 'Alojamiento en el Somerset Mirissa Hotel o hotel similar, desayuno y cena.',
            extra: ['Hotel de 4 estrellas (Premium)', 'Desayuno', 'Baño privado', 'Cena'],
          },
        ],
      },
      {
        title: 'Salida desde la costa suroeste: conservación y safari',
        activities: [
          {
            type: 'Conservación',
            title: 'Proyecto de conservación de tortugas marinas',
            description:
              'Visite un centro de conservación de tortugas marinas en la costa sur y conozca la protección de la fauna marina, los programas de incubación y los esfuerzos de rehabilitación.',
          },
          {
            type: 'Safari en barco',
            title: 'Safari por el Río Madu',
            description:
              'Disfrute de un pintoresco safari en barco por los manglares y pequeñas islas del río Madu. Descubra el cultivo local de canela y la variada fauna de los humedales.',
          },
        ],
      },
    ],
  },
  pl: {
 title: 'Prywatna wycieczka objazdowa po Sri Lance 6 dni | Trójkąt Kulturowy, kraina herbaty, safari w Yali i południowe wybrzeże',
 description:
 'Prywatna wycieczka po Sri Lance na 6 dni z kierowcą: Sigiriya, Kandy, kraina herbaty, safari w Yali i południowy zachód. Rezerwacja bezpośrednia, bezpłatna wycena.',
 duration: '6 dni',
 persons: '2 do 20 osób',
 tourType: 'Wycieczka',
 overview:
 'Odkryj najważniejsze atrakcje Sri Lanki podczas tej idealnie zbalansowanej sześciodniowej prywatnej wycieczki. Przemierz Trójkąt Kulturowy, zwiedź Skalną Fortecę Sigiriya, odwiedź świętą Świątynię Zęba Buddy w Kandy, przejedź przez mgliste plantacje herbaty w Nuwara Eliya, przeżyj emocjonujące safari w Parku Narodowym Yala i odpocznij na przepięknym południowo zachodnim wybrzeżu. Dzięki prywatnemu transportowi, doświadczonemu kierowcy przewodnikowi mówiącemu po angielsku oraz komfortowym opcjom noclegowym ta wycieczka oferuje idealne połączenie kultury, natury, dzikiej przyrody i relaksu. To doskonały wybór dla par, rodzin i małych grup.',
 includes: PACKAGE_INCLUDES_NO_TRAIN.pl,
 excludes: PACKAGE_EXCLUDES.pl,
 seoIntro:
 'Sześć dni to Trójkąt Kulturowy Sri Lanki, mgliste krainy herbaty, terytorium lampartów i południowe wybrzeże otoczone palmami, bez tempa maratońskiego tygodnia. Ta prywatna wycieczka zaczyna się od słoni w Pinnawali i safari jeepem w Minneriya blisko Sigiriya, następnie prowadzi na szczyt fortecy Lion Rock i do Świątyni Zęba Buddy w Kandy, a potem przez Ogrody Peradeniya, wodospady Ramboda i działające plantacje herbaty w Nuwara Eliya. Czwarty dzień to safari 4x4 w Parku Narodowym Yala; ostatni etap zamienia dziką przyrodę na punkty widokowe w Mirissie, latarnię morską Dondra Head, ochronę żółwi morskich i przejażdżkę łodzią przez namorzyny rzeki Madu. Sundown Tours planuje trasy tak, by zachować Państwa energię na wspinaczki i wczesne wyjazdy na safari. Anglojęzyczny kierowca zajmuje się nawigacją w prywatnym klimatyzowanym pojeździe z nielimitowanym przebiegiem. Hotele czterogwiazdkowe ze śniadaniem i kolacją są wliczone w cenę pakietu; opłaty za wstęp i lunch pozostają elastyczne, dzięki czemu sami wybierają Państwo, które świątynie, parki i restauracje są dla Państwa najważniejsze.',
 highlights: [
 'Safari ze słoniami w Minneriya i wspinaczka na Lion Rock, obiekt UNESCO w Sigiriya',
 'Świątynia Zęba w Kandy, tradycyjny pokaz tańca i Ogrody Botaniczne Peradeniya',
 'Wizyta w fabryce herbaty w Nuwara Eliya, wodospady Ramboda i widokowe trasy przez wzgórza',
 'Safari jeepem w Parku Narodowym Yala w poszukiwaniu słoni, lampartów i przybrzeżnych mokradeł',
 'Wybrzeże Mirissa, latarnia morska Dondra, wylęgarnia żółwi i safari łodzią na rzece Madu',
 ],
 whoIsFor:
 'Idealna dla par, rodzin i małych grup, które chcą doświadczyć kultury, dzikiej przyrody i plaż w mniej niż tydzień bez samodzielnej jazdy. Umiarkowana kondycja pomaga przy wspinaczce na Sigiriyę; dla seniorów możemy zaproponować łatwiejsze punkty widokowe.',
 bestTimeNote:
 'Dostępna przez cały rok, choć od grudnia do kwietnia pogoda na południowym wybrzeżu jest najsuchsza, a dostęp do Yali pewny. Od maja do września trasa najlepiej pasuje do Trójkąta Kulturowego; jeśli Yala jest zamknięta z powodu prac konserwacyjnych, zastępujemy ją Udawalawe.',
 faq: [
 {
 q: 'Czy zakwaterowanie w hotelu jest wliczone w cenę sześciodniowej wycieczki?',
 a: 'Tak. Wybrane hotele czterogwiazdkowe ze śniadaniem i kolacją są wliczone w cenę pakietu.',
 },
 {
 q: 'Które safari ze słoniami odwiedzamy: Minneriya czy Kaudulla?',
 a: 'Korzystamy z Minneriya lub sąsiedniego Kaudulla, zależnie od sezonowego zgromadzenia słoni. Najlepszy park potwierdzimy dla Państwa terminu podróży, aby zwiększyć szanse na spotkanie dzikich słoni.',
 },
 {
 q: 'Czy ta wycieczka może zaczynać się w Colombo, a nie na lotnisku?',
 a: 'Tak. Możemy odebrać Państwa z lotniska Bandaranaike, z każdego hotelu w Colombo lub z południowego wybrzeża i odwieźć w wybrane miejsce szóstego dnia.',
 },
      {
        q: 'Jak zarezerwować bezpośrednio tę prywatną wycieczkę objazdową po Sri Lance na 6 dni?',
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
 type: 'Doświadczenie wiejskie',
 title: 'Wycieczka do wioski Hiriwadunna',
 description: 'Poznaj autentyczne wiejskie życie Sri Lanki.',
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
 title: 'Ramboda Falls Hotel',
 description: 'Nocleg w Ramboda Falls Hotel (lub podobnym).',
 extra: ['Śniadanie i kolacja wliczone', 'Hotel czterogwiazdkowy'],
 },
 ],
 },
 {
 title: 'Z Nuwara Eliya do Yali: spotkanie z dziką przyrodą',
 activities: [
 {
 type: 'Safari',
 title: 'Safari w Parku Narodowym Yala',
 description:
 'Wyrusz na emocjonujące safari w Parku Narodowym Yala, jednym z najlepszych miejsc na Sri Lance do obserwacji dzikich słoni w naturalnym środowisku. Zobacz słonie, krokodyle, jelenie i ptaki na rozległych trawiastych równinach.',
 },
 {
 type: 'Nocleg',
 title: 'Grand Tamarind Lake (lub podobny), śniadanie i kolacja',
 description: 'Nocleg w Grand Tamarind Lake lub podobnym hotelu, ze śniadaniem i kolacją.',
 extra: ['Hotel czterogwiazdkowy (premium)', 'Prywatna łazienka', 'Kolacja'],
 },
 ],
 },
 {
 title: 'Z Yali na południowo zachodnie wybrzeże: rzeka i ochrona przyrody',
 activities: [
 {
 type: 'Wycieczka z przewodnikiem',
 title: 'Coconut Tree Hill (Mirissa)',
 description: 'Malownicze miejsce w Mirissa z zapierającym dech widokiem na wysokie palmy kokosowe i Ocean Indyjski.',
 },
 {
 type: 'Wycieczka z przewodnikiem',
 title: 'Latarnia morska Dondra Head',
 description: 'Położona na najbardziej południowym punkcie Sri Lanki, oferuje panoramiczny widok na ocean i historyczny charakter.',
 },
 {
 type: 'Wycieczka z przewodnikiem',
 title: 'Plaża Mirissa',
 description: 'Tropikalna rajska plaża znana ze złotego piasku, czystej wody i barwnych zachodów słońca.',
 },
 {
 type: 'Nocleg',
 title: 'Somerset Mirissa Hotel',
 description: 'Nocleg w Somerset Mirissa Hotel lub podobnym hotelu, ze śniadaniem i kolacją.',
 extra: ['Hotel czterogwiazdkowy (premium)', 'Śniadanie', 'Prywatna łazienka', 'Kolacja'],
 },
 ],
 },
 {
 title: 'Wyjazd z południowo zachodniego wybrzeża: ochrona przyrody i safari',
 activities: [
 {
 type: 'Ochrona przyrody',
 title: 'Projekt Ochrony Żółwi Morskich',
 description:
 'Odwiedź centrum ochrony żółwi morskich na południowym wybrzeżu i poznaj programy ochrony fauny morskiej, wylęgarnie i działania rehabilitacyjne.',
 },
 {
 type: 'Safari łodzią',
 title: 'Safari na Rzece Madu',
 description:
 'Skorzystaj z malowniczego safari łodzią przez lasy namorzynowe i małe wyspy rzeki Madu. Poznaj lokalne uprawy cynamonu i bogatą przyrodę terenów podmokłych.',
 },
 ],
 },
 ],
 },
  ru: {
    title: 'Частный тур по Шри Ланке на 6 дней | Культурный треугольник, чайный край, сафари в Яле и южное побережье',
    description:
      'Частный тур по Шри Ланке на 6 дней с водителем: Сигирия, Канди, чайный край, сафари в Яле и юго западное побережье. Бронь напрямую, расчёт бесплатно.',
    duration: '6 дней',
    persons: 'от 2 до 20 человек',
    tourType: 'Тур',
    overview:
      'Откройте для себя главные достопримечательности Шри Ланки в этом идеально сбалансированном частном туре на 6 дней. Проедьте через Культурный треугольник, исследуйте скальную крепость Сигирия, посетите священный Храм Зуба Будды в Канди, пройдитесь по туманным чайным плантациям Нувара Элии, насладитесь увлекательным сафари в национальном парке Яла и отдохните на прекрасном юго западном побережье. Благодаря частному транспорту, опытному англоговорящему водителю и гиду и отелям категории 4 звезды с завтраком и ужином этот тур предлагает идеальное сочетание культуры, природы, дикой природы и отдыха: идеально для пар, семей и небольших групп.',
    includes: PACKAGE_INCLUDES_NO_TRAIN.ru,
    excludes: PACKAGE_EXCLUDES.ru,
    seoIntro:
      'Шесть дней дают вам Культурный треугольник Шри Ланки, туманные чайные горы, территорию леопардов и южное побережье, окружённое пальмами, без темпа марафонской недели. Этот частный тур начинается со слонов Пиннавелы и джип сафари в Миннерии рядом с Сигирией, затем идёт восхождение на крепость Львиная скала и к Храму Зуба Будды в Канди, а после через сады Перадении, водопады Рамбода и действующие чайные плантации в Нувара Элии. Четвёртый день предлагает джип сафари 4x4 в национальном парке Яла; на последнем этапе дикую природу сменяют смотровые площадки Мириссы, маяк Дондра Хед, охрана морских черепах и прогулка на лодке по мангровым зарослям реки Маду. Sundown Tours планирует переезды так, чтобы сохранить ваши силы для восхождений и ранних выездов на сафари. Ваш англоговорящий шофёр берёт на себя навигацию в частном кондиционированном автомобиле с неограниченным пробегом. Отели категории 4 звезды подбираем мы, завтрак и ужин включены; входные билеты и обеды остаются гибкими, чтобы вы сами выбирали, какие храмы, парки и рестораны для вас важнее.',
    highlights: [
      'Сафари к слонам в Миннерии и восхождение на объект ЮНЕСКО Львиная скала в Сигирии',
      'Храм Зуба в Канди, культурное танцевальное шоу и ботанический сад Перадении',
      'Посещение чайной фабрики в Нувара Элии, водопады Рамбода и живописные дороги горной страны',
      'Джип сафари в национальном парке Яла в поисках слонов, леопардов и прибрежных заболоченных угодий',
      'Побережье Мириссы, маяк Dondra, инкубатор для черепах и лодочное сафари по реке Маду',
    ],
    whoIsFor:
      'Идеально для пар, семей и небольших групп, которые хотят увидеть культуру, дикую природу и пляжи менее чем за неделю без самостоятельного вождения. Умеренная физическая форма пригодится для Сигирии; для пожилых людей мы можем предложить более лёгкие смотровые площадки.',
    bestTimeNote:
      'Доступно круглый год, но с декабря по апрель самая сухая погода на южном побережье и надёжный доступ к Яле. С мая по сентябрь подходит для Культурного треугольника; при закрытии Ялы на техобслуживание мы заменяем её на Удавалаве.',
    faq: [
      {
        q: 'Включено ли проживание в отеле в стоимость шестидневного тура?',
        a: 'Да. Выбранные отели 4 звезды с завтраком и ужином включены в пакет.',
      },
      {
        q: 'Какое сафари к слонам мы посещаем: Миннерию или Каудуллу?',
        a: 'Мы используем Миннерию или соседнюю Каудуллу в зависимости от сезонного скопления слонов. Ваш водитель подтвердит лучший парк для ваших дат поездки, чтобы максимизировать шансы увидеть диких слонов.',
      },
      {
        q: 'Может ли этот тур начинаться в Коломбо, а не в аэропорту?',
        a: 'Да. Мы можем встретить вас в аэропорту Бандаранаике, в любом отеле Коломбо или на южном побережье и отвезти в удобное для вас место в шестой день.',
      },
      {
        q: 'Как забронировать напрямую этот частный тур по Шри Ланке на 6 дней?',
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
            type: 'Знакомство с деревней',
            title: 'Экскурсия в деревню Хиривадунна',
            description: 'Познайте подлинную сельскую жизнь Шри Ланки.',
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
            title: 'Рамбода Falls Hotel',
            description: 'Ночь в Рамбода Falls Hotel (или подобном).',
            extra: ['Завтрак и ужин включены', 'Отель 4 звезды'],
          },
        ],
      },
      {
        title: 'От Нувара Элии до Ялы: встреча с дикой природой',
        activities: [
          {
            type: 'Сафари',
            title: 'Сафари в национальном парке Яла',
            description:
              'Отправьтесь в увлекательное сафари по национальному парку Яла одному из лучших мест Шри Ланки для наблюдения за дикими слонами в естественной среде обитания. Увидите слонов, крокодилов, оленей и птиц на открытых лугах.',
          },
          {
            type: 'Проживание',
            title: 'Grand Tamarind Lake (или подобный), завтрак и ужин',
            description: 'Проживание в Grand Tamarind Lake или подобном отеле с завтраком и ужином.',
            extra: ['Отель 4 звезды (Премиум)', 'Отдельная ванная комната', 'Ужин'],
          },
        ],
      },
      {
        title: 'От Ялы до юго западного побережья: река и охрана природы',
        activities: [
          {
            type: 'Экскурсия с гидом',
            title: 'Coconut Tree Hill (Мирисса)',
            description: 'Живописное место в Мириссе с потрясающим видом на высокие кокосовые пальмы и Индийский океан.',
          },
          {
            type: 'Экскурсия с гидом',
            title: 'Маяк Дондра Хед',
            description: 'Расположенный на самой южной точке Шри Ланки, этот маяк предлагает панорамный вид на океан и историческое очарование.',
          },
          {
            type: 'Экскурсия с гидом',
            title: 'Пляж Мирисса',
            description: 'Тропический рай, известный золотистым песком, кристально чистой водой и яркими закатами.',
          },
          {
            type: 'Проживание',
            title: 'Somerset Mirissa Hotel',
            description: 'Проживание в Somerset Mirissa Hotel или подобном отеле с завтраком и ужином.',
            extra: ['Отель 4 звезды (Премиум)', 'Завтрак', 'Отдельная ванная комната', 'Ужин'],
          },
        ],
      },
      {
        title: 'Отъезд с юго западного побережья: охрана природы и сафари',
        activities: [
          {
            type: 'Охрана природы',
            title: 'Проект по охране морских черепах',
            description:
              'Посетите центр по охране морских черепах на южном побережье и узнайте о защите морской фауны, программах инкубации и мерах по восстановлению популяции.',
          },
          {
            type: 'Лодочное сафари',
            title: 'Сафари на реке Маду',
            description:
              'Насладитесь живописным лодочным сафари через мангровые леса и небольшие острова реки Маду. Познакомьтесь с местным выращиванием корицы и разнообразной флорой и фауной заболоченных угодий.',
          },
        ],
      },
    ],
  },
  nl: {
    title: 'Privérondreis van 6 dagen door Sri Lanka | Cultureel erfgoed, heuvelland, Yala en zuidkust',
    description:
      'Privérondreis van 6 dagen door Sri Lanka met chauffeur: Sigiriya, Kandy, theeland, safari in Yala en zuidwestkust. Boek rechtstreeks, gratis offerte.',
    duration: '6 dagen',
    persons: '2 tot 20 personen',
    tourType: 'Rondreis',
    overview:
      'Ontdek de hoogtepunten van Sri Lanka tijdens deze evenwichtige privérondreis van 6 dagen. U reist door de Culturele Driehoek, beklimt de rotsvesting van Sigiriya, bezoekt de heilige Tempel van de Tand in Kandy, rijdt door de nevelige theeplantages van Nuwara Eliya, maakt een spannende safari in Nationaal Park Yala en komt tot rust aan de mooie zuidwestkust. Met een privévoertuig, een ervaren Engelssprekende chauffeurgids en comfortabele hotels biedt deze reis de ideale mix van cultuur, natuur, wilde dieren en ontspanning. Ideaal voor stellen, gezinnen en kleine groepen.',
    includes: PACKAGE_INCLUDES_NO_TRAIN.nl,
    excludes: PACKAGE_EXCLUDES.nl,
    seoIntro:
      'In zes dagen ziet u de Culturele Driehoek van Sri Lanka, het nevelige theeland, luipaardgebied en de door palmen omzoomde zuidkust, zonder het hoge tempo van een overvolle week. Deze privérondreis begint met de olifanten van Pinnawala en een jeepsafari in Minneriya bij Sigiriya. Daarna beklimt u de Leeuwenrots en bezoekt u de Tempel van de Tand in Kandy, gevolgd door de tuinen van Peradeniya, de watervallen van Ramboda en werkende theeplantages in Nuwara Eliya. Op dag vier staat een 4x4 safari in Nationaal Park Yala op het programma. Het laatste deel ruilt wilde dieren in voor uitzichtpunten bij Mirissa, de vuurtoren van Dondra Head, de bescherming van zeeschildpadden en een boottocht door de mangroven van de Madurivier. Sundown Tours plant de ritten zo dat u energie overhoudt voor de beklimmingen en de vroege safaristarts. Uw Engelssprekende chauffeur verzorgt de navigatie in een privévoertuig met airconditioning en een onbeperkt aantal kilometers. Wij regelen hotels met 4 sterren, inclusief ontbijt en avondeten. Toegangsprijzen en de lunch blijven flexibel, zodat u zelf kiest welke tempels, parken en restaurants voor u het belangrijkst zijn.',
    highlights: [
      'Jeepsafari bij de olifantenbijeenkomst in Minneriya en beklimming van de Leeuwenrots van Sigiriya',
      'Tempel van de Tand in Kandy, culturele dansshow en botanische tuinen van Peradeniya',
      'Bezoek aan een theefabriek in Nuwara Eliya, Ramboda Falls en ritten door het hoogland',
      'Jeepsafari in Nationaal Park Yala op olifanten, luipaarden en kustmoerassen',
      'Kust van Mirissa, vuurtoren van Dondra, schildpaddenbroederij en bootsafari op de Madurivier',
    ],
    whoIsFor:
      'Ideaal voor stellen, gezinnen en kleine groepen die cultuur, wilde dieren en stranden in minder dan een week willen, zonder zelf te rijden. Een redelijke conditie helpt bij Sigiriya. Voor senioren stellen we graag lichtere uitzichtpunten voor.',
    bestTimeNote:
      'Het hele jaar mogelijk, maar december tot april biedt het droogste weer aan de zuidkust en betrouwbare toegang tot Yala. Mei tot september past bij de Culturele Driehoek. Als Yala wegens onderhoud sluit, wijken we uit naar Udawalawe.',
    faq: [
      {
        q: 'Is het hotelverblijf inbegrepen in de prijs van de reis van 6 dagen?',
        a: 'Ja. Geselecteerde hotels met 4 sterren, met dagelijks ontbijt en avondeten, zijn in het pakket inbegrepen.',
      },
      {
        q: 'Welke olifantensafari bezoeken we, Minneriya of Kaudulla?',
        a: 'We kiezen Minneriya of het nabijgelegen Kaudulla, afhankelijk van de seizoensgebonden olifantenbijeenkomst. Uw chauffeur bevestigt het beste park voor uw reisdata, zodat de kans op wilde olifanten zo groot mogelijk is.',
      },
      {
        q: 'Kan deze reis in Colombo beginnen in plaats van op de luchthaven?',
        a: 'Ja. We halen u op bij de internationale luchthaven Bandaranaike, bij een hotel in Colombo of aan de zuidkust, en brengen u op dag 6 naar het vertrekpunt van uw keuze.',
      },
      {
        q: 'Hoe boek ik deze privérondreis van 6 dagen door Sri Lanka rechtstreeks?',
        a: 'Stuur uw reisdata, groepsgrootte en gewenste hotelcategorie via het boekingsformulier, WhatsApp of per mail. Ons lokale team antwoordt met een duidelijke prijs en een plan op maat. U boekt rechtstreeks bij ons, zonder tussenpersonen.',
      },
],
    days: [
      {
        title: 'Van de luchthaven naar Sigiriya, olifanten en safari',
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
              'Bezoek het olifantenweeshuis van Pinnawala, een bekend opvangcentrum voor geredde en verweesde olifanten. U ziet de dieren van dichtbij en, afhankelijk van het tijdstip, hun onvergetelijke bad in de rivier.',
          },
          {
            type: 'Safari',
            title: 'Safari in Nationaal Park Minneriya',
            description:
              'Maak een spannende 4x4 jeepsafari in Nationaal Park Minneriya, bekend om The Gathering, een van de grootste bijeenkomsten van wilde olifanten in Azië. U kunt olifanten, herten, buffels en diverse vogelsoorten zien.',
          },
          {
            type: 'Dorpsbeleving',
            title: 'Dorpsbezoek Hiriwadunna',
            description: 'Ervaar het authentieke leven in een Sri Lankaans dorp.',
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
        title: 'Van Sigiriya naar Kandy, cultuurerfgoed',
        activities: [
          {
            type: 'Rondleiding',
            title: 'Rotsvesting van Sigiriya',
            description:
              'Beklim de Leeuwenrots van Sigiriya, UNESCO werelderfgoed. Dit koninklijke paleis uit de 5e eeuw rijst hoog boven de junglevlaktes uit. Ontdek de oude fresco’s, de Spiegelmuur en het panorama vanaf de top.',
          },
          {
            type: 'Rondleiding',
            title: 'Tempel van de Tand',
            description:
              'Bezoek Sri Dalada Maligawa in Kandy, een van de heiligste boeddhistische tempels ter wereld. U ziet traditionele rituelen en de fraaie Kandyaanse architectuur.',
          },
          {
            type: 'Cultuurbeleving',
            title: 'Culturele dansshow in Kandy',
            description:
              'In de avond ziet u een culturele dansvoorstelling met traditioneel Kandyaans trommelen, vuurlopen en kleurrijke kostuums. Zo ervaart u het rijke kunstenaarserfgoed van Sri Lanka.',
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
        title: 'Van Kandy naar Nuwara Eliya, schilderachtig theeland',
        activities: [
          {
            type: 'Natuur',
            title: 'Koninklijke Botanische Tuinen van Peradeniya',
            description:
              'Verken een van de mooiste botanische tuinen van Azië, met exotische orchideeën, hoge palmenlanen, geneeskrachtige planten en fraai aangelegde tuinen langs de Mahawelirivier.',
          },
          {
            type: 'Natuur',
            title: 'Ramboda Falls',
            description:
              'Stop bij Ramboda Falls, een van de hoogste watervallen van Sri Lanka, omgeven door schilderachtige theeplantages en koele berglucht.',
          },
          {
            type: 'Theebeleving',
            title: 'Bezoek aan theefabriek en plantage',
            description:
              'Ontdek hoe de wereldberoemde Ceylonthee van blad tot kop wordt gemaakt. Wandel door weelderige theeplantages en proef verse thee in het hoogland van Sri Lanka.',
          },
          {
            type: 'Overnachting',
            title: 'Ramboda Falls Hotel',
            description: 'Overnachting in Ramboda Falls Hotel (of vergelijkbaar).',
            extra: ['Ontbijt en avondeten inbegrepen', 'Hotel met 4 sterren'],
          },
        ],
      },
      {
        title: 'Van Nuwara Eliya naar Yala, ontmoeting met wilde dieren',
        activities: [
          {
            type: 'Safari',
            title: 'Safari in Nationaal Park Yala',
            description:
              'Ga op een spannende safari in Nationaal Park Yala, een van de beste plekken in Sri Lanka om wilde olifanten in hun natuurlijke omgeving te zien. Op de open grasvlakten kunt u olifanten, krokodillen, herten en vogels tegenkomen.',
          },
          {
            type: 'Overnachting',
            title: 'Grand Tamarind Lake (of vergelijkbaar), met ontbijt en avondeten',
            description: 'Verblijf in Grand Tamarind Lake of een vergelijkbaar hotel, inclusief ontbijt en avondeten.',
            extra: ['Hotel met 4 sterren (premium)', 'Eigen badkamer', 'Diner'],
          },
        ],
      },
      {
        title: 'Van Yala naar de zuidwestkust, rivier en natuurbescherming',
        activities: [
          {
            type: 'Rondleiding',
            title: 'Coconut Tree Hill (Mirissa)',
            description:
              'Een schilderachtige plek in Mirissa met een fraai uitzicht op weelderige kokospalmen en de Indische Oceaan.',
          },
          {
            type: 'Rondleiding',
            title: 'Vuurtoren van Dondra Head',
            description:
              'Op het zuidelijkste punt van Sri Lanka, met een weids uitzicht over de oceaan en historische charme.',
          },
          {
            type: 'Rondleiding',
            title: 'Strand van Mirissa',
            description: 'Een tropisch paradijs, bekend om het gouden zand, het heldere water en de levendige zonsondergangen.',
          },
          {
            type: 'Overnachting',
            title: 'Somerset Mirissa Hotel',
            description: 'Verblijf in Somerset Mirissa Hotel of een vergelijkbaar hotel inclusief ontbijt en avondeten.',
            extra: ['Hotel met 4 sterren (premium)', 'Ontbijt', 'Eigen badkamer', 'Diner'],
          },
        ],
      },
      {
        title: 'Vertrek vanaf de zuidwestkust, natuurbescherming en safari',
        activities: [
          {
            type: 'Natuurbescherming',
            title: 'Beschermingsproject voor zeeschildpadden',
            description:
              'Bezoek een centrum voor zeeschildpadden aan de zuidkust en leer over de bescherming van het zeeleven, broedprogramma’s en revalidatie.',
          },
          {
            type: 'Bootsafari',
            title: 'Bootsafari op de Madurivier',
            description:
              'Geniet van een schilderachtige boottocht door de mangrovebossen en de kleine eilanden van de Madurivier. Ontdek de lokale kaneelteelt en de gevarieerde dieren in het moerasgebied.',
          },
        ],
      },
    ],
  },

  ja: {
    title: '6日間 スリランカ貸切ツアー | 文化三角地帯、紅茶の産地、ヤーラのサファリ、南海岸',
    description: 'ドライバー付き6日間のスリランカ貸切ツアー。シーギリヤ、キャンディ、紅茶の産地、ヤーラのサファリ、南西海岸まで。直接予約で無料お見積もり。',
    duration: '6日間',
    persons: '2名から20名',
    tourType: '周遊ツアー',
    overview:
      'バランスのよい6日間の貸切周遊で、スリランカの見どころを巡ります。\n\n文化三角地帯を抜け、シーギリヤ・ロックを探検し、キャンディの仏歯寺を訪ね、ヌワラエリヤの霧の茶畑を旅し、ヤーラ国立公園のサファリを楽しみ、美しい南西海岸でくつろぎます。\n\n専用車、経験豊富な英語を話すドライバーガイド、快適な宿泊で、文化、自然、野生動物、くつろぎをバランスよく味わえ、カップル、ご家族、少人数のグループに最適です。',
    includes: PACKAGE_INCLUDES_NO_TRAIN.ja,
    excludes: PACKAGE_EXCLUDES.ja,
    seoIntro:
      '6日間あれば、スリランカの文化三角地帯、霧の茶畑、ヒョウの生息地、ヤシの並ぶ南海岸を、マラソンのような強行軍にならずに巡れます。この貸切周遊は、ピンナワラのゾウとシーギリヤ近くのミンネリヤのジープサファリで始まり、シーギリヤ・ロックの要塞とキャンディの仏歯寺に登り、ペラデニヤの植物園、ランボダの滝、ヌワラエリヤの現役の茶園を巡ります。4日目はヤーラ国立公園の4x4サファリ、最終日はミリッサの展望台、ドンドラ岬の灯台、ウミガメの保護施設、マドゥ川のマングローブのボートクルーズです。Sundown Toursは、岩の登りや早朝のサファリに備えて、運転の計画を立てます。英語を話すドライバーが、走行距離無制限のエアコン付き専用車で案内します。ホテルは、厳選した4つ星ホテルの2食付きで、入場料と昼食は含まれず、訪ねたい寺院、公園、レストランを自由に選べます。',
    highlights: [
      'ミンネリヤのゾウの群れのサファリと、シーギリヤ・ロックのユネスコ世界遺産の登頂',
      'キャンディの仏歯寺、文化舞踊ショー、ペラデニヤの植物園',
      'ヌワラエリヤの紅茶工場の見学、ランボダの滝、景色のよい高原のドライブ',
      'ヤーラ国立公園で、ゾウ、ヒョウ、海岸の湿地を巡るジープサファリ',
      'ミリッサの海岸、ドンドラの灯台、ウミガメの孵化場、マドゥ川のボートサファリ',
    ],
    whoIsFor:
      '運転せずに、1週間足らずで文化、野生動物、ビーチを楽しみたいカップル、ご家族、少人数のグループに最適です。シーギリヤにはほどよい体力が必要で、ご高齢の方には、軽めの展望台をご提案します。',
    bestTimeNote:
      '一年中可能ですが、12月から4月は、南海岸の天気が最も安定し、ヤーラにも確実に行けます。5月から9月は、文化三角地帯に向いています。ヤーラがメンテナンスで閉鎖される場合は、ウダワラウェに変更します。',
    faq: [
      {
        q: '6日間のツアーの料金に、ホテルの宿泊は含まれますか？',
        a: 'はい。厳選した4つ星ホテルの、毎日の朝食と夕食付き（2食付き）の宿泊が、パッケージに含まれます。',
      },
      {
        q: 'ゾウのサファリは、ミンネリヤとカウドゥッラのどちらに行きますか？',
        a: '季節のゾウの群れの動きに合わせて、ミンネリヤまたは近くのカウドゥッラを使います。野生のゾウに会える可能性が最も高い公園を、ドライバーが日程に合わせて確認します。',
      },
      {
        q: 'このツアーは、空港ではなくコロンボから出発できますか？',
        a: 'はい。バンダラナイケ国際空港、コロンボのホテル、南海岸でお迎えし、6日目に、ご希望の場所で解散できます。',
      },
      {
        q: 'この6日間のスリランカ貸切ツアーを、直接予約するにはどうすればよいですか？',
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
            type: '村の体験',
            title: 'ヒリワドゥンナ村のツアー',
            description:
              'スリランカの素朴な村の暮らしを体験します。',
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
            title: 'ランボダ・フォールズ・ホテル',
            description:
              'ランボダ・フォールズ・ホテル（または同等のホテル）に宿泊。',
            extra: ['朝食と夕食付き', '4つ星ホテル'],
          },
        ],
      },
      {
        title: 'ヌワラエリヤからヤーラへ：野生動物との出会い',
        activities: [
          {
            type: 'サファリ',
            title: 'ヤーラ国立公園のサファリ',
            description:
              'スリランカで、野生のゾウを自然の中で見られる最高の場所の一つ、ヤーラ国立公園で、サファリを楽しみます。広い草原で、ゾウ、ワニ、シカ、野鳥を探します。',
          },
          {
            type: '宿泊',
            title: 'グランド・タマリンド・レイク（または同等のホテル）、2食付き',
            description:
              'グランド・タマリンド・レイク（または同等のホテル）に宿泊。2食付き。',
            extra: ['4つ星ホテル（プレミアム）', '専用バスルーム', '夕食'],
          },
        ],
      },
      {
        title: 'ヤーラから南西海岸へ：川と自然保護',
        activities: [
          {
            type: 'ガイド付きツアー',
            title: 'ココナッツ・ツリー・ヒル（ミリッサ）',
            description:
              'ミリッサにある、ココヤシとインド洋の絶景が広がる、絵のように美しい場所です。',
          },
          {
            type: 'ガイド付きツアー',
            title: 'ドンドラ岬の灯台',
            description:
              'スリランカ最南端にあり、海のパノラマと、歴史ある趣があります。',
          },
          {
            type: 'ガイド付きツアー',
            title: 'ミリッサ・ビーチ',
            description:
              '黄金の砂浜、澄んだ海、鮮やかな夕日で知られる、熱帯の楽園です。',
          },
          {
            type: '宿泊',
            title: 'サマセット・ミリッサ・ホテル',
            description:
              'サマセット・ミリッサ・ホテル（または同等のホテル）に宿泊。2食付き。',
            extra: ['4つ星ホテル（プレミアム）', '朝食', '専用バスルーム', '夕食'],
          },
        ],
      },
      {
        title: '南西海岸から出発：自然保護とサファリ',
        activities: [
          {
            type: '保護活動',
            title: 'ウミガメ保護プロジェクト',
            description:
              '南海岸のウミガメの保護施設を訪ね、海の野生動物の保護、孵化の取り組み、回復の活動を学びます。',
          },
          {
            type: 'ボートサファリ',
            title: 'マドゥ川のサファリ',
            description:
              'マドゥ川のマングローブの森と小さな島々を、ボートで巡ります。地元のシナモン栽培と、湿地の多様な野生動物を知ります。',
          },
        ],
      },
    ],
  },
  zh: {
    title: '6天斯里蘭卡專屬包車之旅｜文化三角區、茶鄉、亞拉野生動物遊與南部海岸',
    description: '6天斯里蘭卡專屬司機包車行程：錫吉里耶、康提、茶鄉、亞拉野生動物遊與西南海岸。直接預訂，免費報價。',
    duration: '6天',
    persons: '2至20位',
    tourType: '環島行程',
    overview:
      '在這趟均衡規劃的6天專屬環島行程中，探索斯里蘭卡的精華。穿越文化三角區，探索錫吉里耶岩石堡壘，造訪康提神聖的佛牙寺，穿過努沃勒埃利耶雲霧繚繞的茶園，體驗刺激的亞拉國家公園野生動物遊，並在美麗的西南海岸放鬆身心。有專屬交通、經驗豐富的英語司機兼導遊與舒適的住宿選擇，這趟行程將文化、自然、野生動物與放鬆結合得恰到好處，非常適合情侶、家庭與小團體。',
    includes: PACKAGE_INCLUDES_NO_TRAIN.zh,
    excludes: PACKAGE_EXCLUDES.zh,
    seoIntro:
      '六天的行程，讓您體驗斯里蘭卡的文化三角區、雲霧茶鄉、豹的棲息地與椰影成排的南部海岸，又不必像馬拉松一樣趕行程。這趟專屬環島行程一開始是品納瓦拉的大象與錫吉里耶附近的明尼里亞吉普車野生動物遊，接著攀登獅子岩堡壘並參訪康提佛牙寺，再蜿蜒經過佩拉德尼亞植物園、藍博達瀑布與努沃勒埃利耶營運中的茶園。第四天是亞拉國家公園4x4野生動物遊，最後一段則以米瑞莎觀景點、多德拉角燈塔、海龜保育與馬杜河紅樹林遊船取代野生動物。Sundown Tours安排車程時，會顧及您在攀岩與清晨野生動物遊時的體力。您的英語司機負責導航，乘坐有空調的專屬車輛，里程不限。飯店安排在精選4星級住宿，含早餐與晚餐，門票與午餐保持彈性，讓您自行選擇最重要的寺廟、公園與餐廳。',
    highlights: [
      '明尼里亞大象聚集野生動物遊與攀登世界遺產錫吉里耶獅子岩',
      '康提佛牙寺、文化舞蹈表演與佩拉德尼亞植物園',
      '努沃勒埃利耶茶廠參觀、藍博達瀑布與風景優美的高地車程',
      '亞拉國家公園吉普車野生動物遊，尋找大象、豹與海岸濕地',
      '米瑞莎海岸、多德拉燈塔、海龜孵化場與馬杜河野生動物遊船',
    ],
    whoIsFor: '最適合想在不到一週內體驗文化、野生動物與海灘、又不想自己開車的情侶、家庭與小團體。錫吉里耶需要中等體能，長輩同行時我們可以建議較輕鬆的觀景點。',
    bestTimeNote: '全年皆可成行，但12月至4月南部海岸最乾燥，前往亞拉也最穩定。5月至9月適合文化三角區，若亞拉因維護而關閉，我們會改去烏達瓦拉韋。',
    faq: [
      {
        q: '6天行程價格包含飯店住宿嗎？',
        a: '包含。行程價格含精選4星級飯店，每日提供早餐與晚餐（含早晚餐）。',
      },
      {
        q: '我們會去哪一座大象野生動物園，明尼里亞還是考杜拉？',
        a: '我們會依季節性的大象聚集，選擇明尼里亞或附近的考杜拉。您的司機會依您的旅行日期確認最佳園區，讓您盡可能多看到野生大象。',
      },
      {
        q: '這個行程可以從可倫坡出發，而不是從機場嗎？',
        a: '可以。我們可以在班達拉奈克國際機場、可倫坡任何飯店或南部海岸接您，並在第6天把您送到偏好的終點。',
      },
      {
        q: '要如何直接預訂這個6天斯里蘭卡專屬包車行程？',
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
            type: '村莊體驗',
            title: '希里瓦杜納村之旅',
            description: '體驗道地的斯里蘭卡鄉村生活。',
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
            title: 'Ramboda Falls Hotel',
            description: '入住Ramboda Falls Hotel（或同等級飯店）。',
            extra: ['含早餐與晚餐', '4星級飯店'],
          },
        ],
      },
      {
        title: '努沃勒埃利耶前往亞拉，野生動物相遇',
        activities: [
          {
            type: '野生動物遊',
            title: '亞拉國家公園野生動物遊',
            description: '在亞拉國家公園展開刺激的野生動物遊，這裡是斯里蘭卡觀察野生大象自然棲地的最佳地點之一。您可以在開闊的草原上看到大象、鱷魚、鹿與各種鳥類。',
          },
          {
            type: '住宿',
            title: 'Grand Tamarind Lake（或同等級飯店），含早餐與晚餐',
            description: '入住Grand Tamarind Lake或同等級飯店，含早餐與晚餐',
            extra: ['4星級飯店（高級）', '私人浴室', '晚餐'],
          },
        ],
      },
      {
        title: '亞拉前往西南海岸：河流與保育',
        activities: [
          {
            type: '導覽行程',
            title: '椰子樹山（米瑞莎）',
            description: '米瑞莎一處如畫的景點，可欣賞蒼翠椰林與印度洋的壯麗景色。',
          },
          {
            type: '導覽行程',
            title: '多德拉角燈塔',
            description: '位於斯里蘭卡最南端，可欣賞遼闊海景，並有歷史風情。',
          },
          {
            type: '導覽行程',
            title: '米瑞莎海灘',
            description: '熱帶天堂，以金色沙灘、清澈海水與鮮豔日落聞名。',
          },
          {
            type: '住宿',
            title: 'Somerset Mirissa Hotel',
            description: '入住Somerset Mirissa Hotel或同等級飯店，含早餐與晚餐',
            extra: ['4星級飯店（高級）', '早餐', '私人浴室', '晚餐'],
          },
        ],
      },
      {
        title: '從西南海岸離境：保育與野生動物遊',
        activities: [
          {
            type: '保育',
            title: '海龜保育計畫',
            description: '參觀南部海岸的海龜保育中心，了解海洋野生動物保護、孵化計畫與復育工作。',
          },
          {
            type: '乘船遊覽',
            title: '馬杜河野生動物遊船',
            description: '搭船穿越馬杜河的紅樹林與小島，欣賞沿途風光。了解當地的肉桂種植，並觀察多樣的濕地野生動物。',
          },
        ],
      },
    ],
  },
};
