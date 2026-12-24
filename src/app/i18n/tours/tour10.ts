import type { TourContent } from './localize';
import { PACKAGE_EXCLUDES, PACKAGE_INCLUDES } from './package-inclusions';

/**
 * 10 day Sri Lanka round tour (id: tour10).
 * English is the full BaseTour; locale overlays are authored separately.
 */
export const TOUR10: TourContent = {
  en: {
    title: '10 Day Sri Lanka Private Tour | Safari, Culture, Hill Country and Beach',
    description:
      'An unforgettable 10 day private Sri Lanka tour covering Wilpattu Safari, Anuradhapura, Sigiriya, Kandy, Ella adventures and a relaxing southern beach stay.',
    duration: '10 Days',
    persons: '1 to 20 Persons',
    filecode: '10-day-sri-lanka-tour',
    overview: `Discover Sri Lanka’s wildlife, ancient kingdoms, scenic mountains and golden beaches in one perfectly balanced 10 day journey. 
  This tour combines safari adventure, UNESCO heritage sites, hill country landscapes, tea plantations, waterfalls and relaxing coastal experiences with half board accommodation and private transportation.`,
    tourType: 'Round Tour',
    itinerary: [
      {
        day: 1,
        title: 'Airport / Hotel, Wilpattu',
        activities: [
          {
            type: 'Safari',
            title: { title: 'Wilpattu National Park Safari', icon: 'fa-paw', color: '#27ae60' },
            description:
              'Explore Sri Lanka’s largest national park on a 5 hour 4x4 jeep safari. Spot leopards, sloth bears, elephants, deer, crocodiles and diverse birdlife.',
            image: 'assets/img/5daysTours/37.jpg',
          },
          {
            type: 'Accommodation',
            title: { title: 'Thimbiri Wewa Resort: Wilpattu', icon: 'fa-hotel', color: '#16a085' },
            description:
              'Overnight stay at Thimbiri Wewa Resort Wilpattu (or similar). half board basis.',
            image: 'assets/img/5daysTours/38.jpg',
            extra: ['Dinner Included', 'Star Class Hotel'],
          },
        ],
      },
      {
        day: 2,
        title: 'Wilpattu, Anuradhapura, Sigiriya',
        activities: [
          {
            type: 'Religious Visit',
            title: { title: 'Sri Maha Bodhi Temple', icon: 'fa-place-of-worship', color: '#8e44ad' },
            description: 'Visit the sacred Sri Maha Bodhi Tree in Anuradhapura.',
            image: 'assets/img/5daysTours/39.jpg',
          },
          {
            type: 'Historical Visit',
            title: { title: 'Ruwanweli Maha Seya', icon: 'fa-landmark', color: '#e67e22' },
            description: 'Explore one of Sri Lanka’s most sacred Buddhist monuments.',
            image: 'assets/img/5daysTours/40.jpg',
          },
          {
            type: 'Scenic Hike',
            title: { title: 'Pidurangala Rock Sunset', icon: 'fa-mountain', color: '#e74c3c' },
            description: 'Climb Pidurangala Rock for breathtaking sunset views.',
            image: 'assets/img/5daysTours/41.jpg',
          },
          {
            type: 'Accommodation',
            title: { title: 'Fresco Water Villa: Sigiriya', icon: 'fa-hotel', color: '#16a085' },
            description: 'Overnight stay at Fresco Water Villa (or similar).',
            image: 'assets/img/5daysTours/c.jpg',
            extra: ['Breakfast and Dinner Included', '4 Star Hotel'],
          },
        ],
      },
      {
        day: 3,
        title: 'Sigiriya Cultural Triangle',
        activities: [
          {
            type: 'UNESCO Site',
            title: { title: 'Sigiriya Lion Rock Fortress', icon: 'fa-mountain', color: '#c0392b' },
            description: 'Climb the UNESCO listed Sigiriya Rock Fortress.',
            image: 'assets/img/5daysTours/42.jpg',
          },
          {
            type: 'Village Experience',
            title: { title: 'Hiriwadunna Village Tour', icon: 'fa-leaf', color: '#27ae60' },
            description: 'Experience authentic rural Sri Lankan village life.',
            image: 'assets/img/5daysTours/36.jpg',
          },
          {
            type: 'Safari',
            title: { title: 'Minneriya Safari', icon: 'fa-paw', color: '#2ecc71' },
            description: 'Enjoy a 4x4 jeep safari famous for elephant gatherings.',
            image: 'assets/img/5daysTours/37.jpg',
          },
          {
            type: 'Wellness',
            title: { title: 'Ayurveda Massage', icon: 'fa-spa', color: '#9b59b6' },
            description: 'Relax with a traditional herbal oil massage.',
            image: 'assets/img/5daysTours/43.jpg',
          },
          {
            type: 'Accommodation',
            title: { title: 'Fresco Water Villa: Sigiriya', icon: 'fa-hotel', color: '#16a085' },
            description: 'Overnight stay at Fresco Water Villa (or similar).',
            image: 'assets/img/5daysTours/c.jpg',
            extra: ['Breakfast and Dinner Included', '4 Star Hotel'],
          },
        ],
      },
      {
        day: 4,
        title: 'Sigiriya, Kandy',
        activities: [
          {
            type: 'Cultural Visit',
            title: { title: 'Matale Spice Garden', icon: 'fa-seedling', color: '#32CD32' },
            description: 'Discover Sri Lanka’s famous spices and herbs.',
            image: 'assets/img/5daysTours/44.jpg',
          },
          {
            type: 'UNESCO Site',
            title: { title: 'Temple of the Sacred Tooth Relic', icon: 'fa-place-of-worship', color: '#2980b9' },
            description: 'Visit Sri Lanka’s most sacred Buddhist temple in Kandy.',
            image: 'assets/img/5daysTours/14.jpg',
          },
          {
            type: 'Cultural Show',
            title: { title: 'Kandy Cultural Dance Show', icon: 'fa-theater-masks', color: '#e74c3c' },
            description: 'Enjoy traditional Kandyan dance performances.',
            image: 'assets/img/5daysTours/fifyrnqt5tvouhpgh6kk.jpg',
          },
          {
            type: 'Accommodation',
            title: { title: 'Hotel Topaz: Kandy', icon: 'fa-hotel', color: '#16a085' },
            description: 'Overnight stay at Hotel Topaz (or similar) in Kandy. half board basis.',
            image: 'assets/img/5daysTours/25.jpg',
            extra: ['Hotel 4 stars (Premium)', 'Private bathroom', 'Breakfast', 'Dinner Included'],
          },
        ],
      },
      {
        day: 5,
        title: 'Kandy, Nuwara Eliya, Ella',
        activities: [
          {
            type: 'Tea Experience',
            title: { title: 'Blue Field Tea Factory', icon: 'fa-mug-hot', color: '#8B4513' },
            description: 'Learn how world famous Ceylon tea is produced.',
            image: 'assets/img/5daysTours/28.png',
          },
          {
            type: 'Nature',
            title: { title: 'Ramboda Waterfall', icon: 'fa-water', color: '#3498db' },
            description: 'Visit one of Sri Lanka’s tallest waterfalls.',
            image: 'assets/img/5daysTours/27.jpg',
          },
          {
            type: 'Accommodation',
            title: { title: 'Oak Ray Ella Gap Hotel (or similar), half board', icon: 'fa-hotel', color: '#16a085' },
            description: 'Overnight stay in Oak Ray Ella Gap Hotel (or similar), half board.',
            image: 'assets/img/5daysTours/xowpqo2nib4z21zdldhp.jpg',
            extra: ['Hotel 4 stars (Premium)', 'Private bathroom', 'Breakfast', 'Dinner Included'],
          },
        ],
      },
      {
        day: 6,
        title: 'Ella, Hikkaduwa',
        activities: [
          {
            type: 'Landmark',
            title: { title: 'Nine Arch Bridge', icon: 'fa-bridge', color: '#A9A9A9' },
            description: 'Visit the famous colonial era railway bridge.',
            image: 'assets/img/5daysTours/3.jpeg',
          },
          {
            type: 'Wildlife',
            title: { title: 'Elephant Transit Home', icon: 'fa-elephant', color: '#2ecc71' },
            description: 'Observe rescued baby elephants.',
            image: 'assets/img/5daysTours/7.jpg',
          },
          {
            type: 'Accommodation',
            title: { title: 'Somerset Mirissa Hotel', icon: 'fa-hotel', color: '#16a085' },
            description: 'Accommodation at Somerset Mirissa Hotel or similar, half board',
            image: 'assets/img/5daysTours/35.jpg',
            extra: ['Hotel 4 stars (Premium)', 'Breakfast', 'Private bathroom', 'Dinner'],
          },
        ],
      },
      {
        day: 7,
        title: 'Hikkaduwa Beach',
        activities: [
          {
            type: 'Beach Relaxation',
            title: { title: 'Hikkaduwa Beach', icon: 'fa-umbrella-beach', color: '#f1c40f' },
            description: 'Relax on golden beaches and swim in the Indian Ocean.',
            image: 'assets/img/5daysTours/45.jpg',
          },
          {
            type: 'Accommodation',
            title: { title: 'Somerset Mirissa Hotel', icon: 'fa-hotel', color: '#16a085' },
            description: 'Accommodation at Somerset Mirissa Hotel or similar, half board',
            image: 'assets/img/5daysTours/35.jpg',
            extra: ['Hotel 4 stars (Premium)', 'Breakfast', 'Private bathroom', 'Dinner'],
          },
        ],
      },
      {
        day: 8,
        title: 'Hikkaduwa Beach',
        activities: [
          {
            type: 'Beach Relaxation',
            title: { title: 'Hikkaduwa Beach', icon: 'fa-umbrella-beach', color: '#f1c40f' },
            description: 'Relax on golden beaches and swim in the Indian Ocean.',
            image: 'assets/img/5daysTours/45.jpg',
          },
          {
            type: 'Accommodation',
            title: { title: 'Somerset Mirissa Hotel', icon: 'fa-hotel', color: '#16a085' },
            description: 'Accommodation at Somerset Mirissa Hotel or similar, half board',
            image: 'assets/img/5daysTours/35.jpg',
            extra: ['Hotel 4 stars (Premium)', 'Breakfast', 'Private bathroom', 'Dinner'],
          },
        ],
      },
      {
        day: 9,
        title: 'Water Activities to Kalutara',
        activities: [
          {
            type: 'Guided tour',
            title: { title: 'Peraliya Tsunami Memorial', icon: 'fa-monument', color: '#FF8C00' },
            description:
              'Peraliya Tsunami Memorial honors the victims of the 2004 tsunami, featuring a towering Buddha statue as a symbol of peace and remembrance near the site of Sri Lanka’s worst tsunami disaster.',
            image: 'assets/img/7daystour/lf8xpxoe67nlur3zr3da.jpg',
          },
          {
            type: 'Wildlife Conservation',
            title: { title: 'Koggala Turtle Hatchery Visit', icon: 'fa-water', color: '#27ae60' },
            description:
              'Visit the Koggala Turtle Hatchery and Conservation Center where endangered sea turtles are protected and rehabilitated. Learn about Sri Lanka’s marine conservation efforts, observe baby turtles in hatchery pools and understand how rescued turtles are released back into the Indian Ocean.',
            image: 'assets/img/5daysTours/31.jpg',
          },
          {
            type: 'Boat Safari',
            title: { title: 'Madu River Boat Safari', icon: 'fa-ship', color: '#16a085' },
            description:
              'Experience a scenic boat safari through the mangrove forests and small islands of the Madu River. Visit traditional cinnamon plantations and explore one of Sri Lanka’s most beautiful wetland ecosystems.',
            image: 'assets/img/5daysTours/32.jpg',
          },
          {
            type: 'Accommodation',
            title: { title: 'Kamili Beach Resort (or similar), half board', icon: 'fa-hotel', color: '#16a085' },
            description: 'Overnight stay in Kamili Beach Resort (or similar), half board.',
            image: 'assets/img/5daysTours/46.jpg',
            extra: ['Hotel 4 stars (Premium)', 'Private bathroom', 'Breakfast', 'Dinner Included'],
          },
        ],
      },
      {
        day: 10,
        title: 'Departure from Colombo',
        activities: [
          {
            type: 'Guided tour',
            title: { title: 'Peraliya Tsunami Memorial', icon: 'fa-monument', color: '#FF8C00' },
            description:
              'Peraliya Tsunami Memorial honors the victims of the 2004 tsunami, featuring a towering Buddha statue as a symbol of peace and remembrance near the site of Sri Lanka’s worst tsunami disaster.',
            image: 'assets/img/5daysTours/lf8xpxoe67nlur3zr3da.jpg',
          },
          {
            type: 'Guided tour',
            title: { title: 'Independence Memorial Hall', icon: 'fa-landmark', color: '#A9A9A9' },
            description:
              'Independence Square in Colombo is a historic landmark built to commemorate Sri Lanka’s independence, featuring grand colonial architecture, lush gardens, and a peaceful atmosphere for visitors.',
            image: 'assets/img/5daysTours/fsrleaf7977wcxityzu8.jpg',
          },
          {
            type: 'Guided tour',
            title: { title: 'Gangaramaya Temple', icon: 'fa-landmark', color: '#FFD700' },
            description:
              'Gangaramaya Temple in Colombo is a beautiful Buddhist temple blending Sri Lankan, Thai, and Chinese architecture, featuring statues, relics, and a serene lakeside setting.',
            image: 'assets/img/5daysTours/fn10nlk7fc0dzyawswa5.jpg',
          },
          {
            type: 'Guided tour',
            title: { title: 'Galle Face Green', icon: 'fa-park', color: '#32CD32' },
            description:
              'Galle Face Green in Colombo is a scenic oceanfront promenade, perfect for relaxing walks, stunning sunsets, and enjoying street food, offering a lively atmosphere by the Indian Ocean.',
            image: 'assets/img/5daysTours/qu0e7cjpkcfhfds1zeem.jpg',
          },
          {
            type: 'Guided tour',
            title: { title: 'Pettah Market', icon: 'fa-store', color: '#FF4500' },
            description:
              'Colombo Fort Market is a bustling hub offering a mix of local goods, clothing, spices, and street food, providing a vibrant shopping experience in the heart of the city.',
            image: 'assets/img/5daysTours/vlk48jx8ywhuzyqlvqg8.jpg',
          },
          {
            type: 'Guided tour',
            title: { title: 'Red Mosque (Jami Ul Alfar Mosque)', icon: 'fa-mosque', color: '#FF0000' },
            description:
              'Jami Ul Alfar Mosque, or the Red Mosque in Colombo, is an iconic landmark with striking red and white architecture, offering a glimpse into Sri Lanka’s rich Islamic heritage.',
            image: 'assets/img/5daysTours/owzua0jhk0zazg9d8hcn.jpg',
          },
        ],
      },
    ],
    includes: PACKAGE_INCLUDES.en,
    excludes: PACKAGE_EXCLUDES.en,
    seoIntro:
      'Ten days lets you absorb Sri Lanka at a human pace from leopard country in Wilpattu and the sacred bodhi tree of Anuradhapura through Sigiriya, Kandy, Ella\'s Nine Arch Bridge and extended south coast beach days to a Colombo city finale. This private round tour layers two wildlife safaris, Ayurvedic wellness, tea country waterfalls and unhurried Hikkaduwa beach time with Madu River mangroves, turtle hatcheries and capital landmarks like Gangaramaya Temple and Galle Face Green. Sundown Tours includes nine nights of half board 4 Star accommodation, airport transfers and an English speaking chauffeur in a private air conditioned vehicle. Entrance fees and lunches remain flexible so you control optional stops. The extra days versus a week long itinerary mean less driving per highlight, room for spontaneous spice garden visits and enough beach mornings that you actually relax not just photograph the ocean and move on.',
    highlights: [
      'Wilpattu and Minneriya jeep safaris plus Yala style wildlife in the south',
      'Anuradhapura sacred sites, Sigiriya Lion Rock and Kandy Tooth Relic temple',
      'Ella Nine Arch Bridge, tea factories, Ramboda Falls and hill country scenery',
      'Extended Hikkaduwa and Mirissa beach stays with turtle conservation visits',
      'Colombo city tour: Independence Square, Gangaramaya, Galle Face and Pettah markets',
    ],
    whoIsFor:
      'Best for travellers with a full holiday week plus buffer days who want depth over speed, such as families with teens, photographers and repeat visitors adding north central heritage to the classic south route.',
    bestTimeNote:
      'December to April suits west and south coast beaches and Wilpattu access. May to September works well if you prioritise the Cultural Triangle and don\'t mind occasional afternoon showers in the hills.',
    faq: [
      {
        q: 'How does the 10 day tour differ from your 7 or 8 day itineraries?',
        a: 'You gain Wilpattu and Anuradhapura at the start, two extra beach nights around Hikkaduwa/Mirissa and a full Colombo sightseeing day at the end with fewer multi hour drives crammed into a single day.',
      },
      {
        q: 'Are all nine hotel nights included in the price?',
        a: 'Yes, nine nights in 4 Star half board hotels, private vehicle, driver and airport transfers are included. Park tickets, safari jeeps, lunches and optional Ayurvedic treatments are paid locally.',
      },
      {
        q: 'Can we finish at the airport instead of touring Colombo on Day 10?',
        a: 'Yes. If you have an afternoon flight we shorten the Colombo circuit to your must see stops or transfer directly to Bandaranaike International Airport; tell us your flight time when booking.',
      },
      {
        q: 'How do I book this 10 day Sri Lanka private tour directly?',
        a: 'Send your travel dates, group size and preferred hotel level through the booking form, WhatsApp or email. Our local team replies with a clear price and a tailor made plan, and you book directly with us, with no middlemen.',
      },
],
  },
  de: {
    title: '10 Tage Sri Lanka Privatrundreise | Safari, Kultur, Bergland und Strand',
    description:
      'Eine unvergessliche Sri Lanka Privatrundreise über 10 Tage mit Wilpattu Safari, Anuradhapura, Sigiriya, Kandy, Abenteuern in Ella und einem entspannten Aufenthalt an der Südküste.',
    duration: '10 Tage',
    persons: '1 bis 20 Personen',
    tourType: 'Rundreise',
    overview:
      'Entdecken Sie Sri Lankas Tierwelt, antike Königreiche, malerische Berge und goldene Strände auf dieser perfekt ausbalancierten Reise über 10 Tage. Diese Rundreise verbindet Safariabenteuer, UNESCO Welterbestätten, Berglandschaften, Teeplantagen, Wasserfälle und entspannte Küstenerlebnisse mit Halbpension und privatem Transport.',
    includes: PACKAGE_INCLUDES.de,
    excludes: PACKAGE_EXCLUDES.de,
    seoIntro:
      'Zehn Tage lassen Sie Sri Lanka in menschlichem Tempo erleben, von Leopardengebiet in Wilpattu und dem heiligen Bodhi Baum in Anuradhapura über Sigiriya, Kandy, die Nine Arch Bridge in Ella und ausgedehnte Strandtage an der Südküste bis zu einem Finale in Colombo. Diese private Rundreise kombiniert zwei Wildtiersafaris, ayurvedische Wellness, Wasserfälle im Teeland und entspannte Strandzeit in Hikkaduwa mit den Mangroven des Madu Flusses, Schildkrötenaufzuchtstationen und Hauptstadtsehenswürdigkeiten wie dem Gangaramaya Tempel und Galle Face Green. Sundown Tours beinhaltet neun Nächte Halbpension in 4 Sterne Unterkünften, Flughafentransfers und einen englischsprachigen Chauffeur in einem privaten klimatisierten Fahrzeug. Eintrittsgebühren und Mittagessen bleiben flexibel, sodass Sie die optionalen Stopps selbst steuern. Die zusätzlichen Tage im Vergleich zu einer einwöchigen Reise bedeuten weniger Fahrzeit pro Highlight, Raum für spontane Besuche von Gewürzgärten und genug Strandmorgen, um wirklich zu entspannen, statt nur den Ozean zu fotografieren und weiterzuziehen.',
    highlights: [
      'Jeep Safaris in Wilpattu und Minneriya sowie Wildtierbeobachtung wie in Yala im Süden',
      'Heilige Stätten von Anuradhapura, Löwenfelsen Sigiriya und Zahnreliquientempel in Kandy',
      'Nine Arch Bridge in Ella, Teefabriken, Ramboda Wasserfälle und Landschaft des Hügellands',
      'Ausgedehnte Strandaufenthalte in Hikkaduwa und Mirissa mit Besuchen von Schildkrötenschutzprojekten',
      'Stadtrundfahrt in Colombo: Independence Square, Gangaramaya, Galle Face und Pettah Märkte',
    ],
    whoIsFor:
      'Am besten für Reisende mit einer vollen Ferienwoche plus Pufferzeit, die Tiefgang statt Tempo wünschen: Familien mit Teenagern, Fotografen und Wiederholungsbesucher, die die Kulturstätten im Norden des Landes zur klassischen Südroute hinzufügen möchten.',
    bestTimeNote:
      'Dezember bis April eignet sich für die West- und Südküstenstrände sowie den Zugang zu Wilpattu. Mai bis September funktioniert gut, wenn Sie das Kulturdreieck priorisieren und gelegentliche Nachmittagsschauer im Hügelland nicht stören.',
    faq: [
      {
        q: 'Wie unterscheidet sich die Tour über 10 Tage von Ihren Reisen über 7 oder 8 Tage?',
        a: 'Sie erhalten zusätzlich Wilpattu und Anuradhapura zu Beginn, zwei zusätzliche Strandnächte rund um Hikkaduwa/Mirissa und einen vollen Sightseeingtag in Colombo am Ende, mit weniger mehrstündigen Fahrten an einem einzigen Tag.',
      },
      {
        q: 'Sind alle neun Hotelnächte im Preis enthalten?',
        a: 'Ja, neun Nächte in 4 Sterne Hotels auf Halbpension, das Privatfahrzeug, der Fahrer und die Flughafentransfers sind enthalten. Parktickets, Safarijeeps, Mittagessen und optionale Ayurvedabehandlungen werden vor Ort bezahlt.',
      },
      {
        q: 'Können wir am Flughafen enden, anstatt am 10. Tag Colombo zu besichtigen?',
        a: 'Ja. Bei einem Nachmittagsflug verkürzen wir die Colombo Rundfahrt auf Ihre Wunschstopps oder bringen Sie direkt zum Flughafen Bandaranaike; teilen Sie uns bei der Buchung Ihre Flugzeit mit.',
      },
      {
        q: 'Wie buche ich diese Privatrundreise über 10 Tage direkt?',
        a: 'Senden Sie uns Reisedaten, Gruppengröße und gewünschte Hotelkategorie über das Buchungsformular, WhatsApp oder per Mail. Unser lokales Team antwortet mit einem klaren Preis und einem individuellen Plan. Sie buchen direkt bei uns, ohne Zwischenhändler.',
      },
],
    days: [
      {
        title: 'Flughafen / Hotel, Wilpattu',
        activities: [
          {
            type: 'Safari',
            title: 'Wilpattu Nationalparksafari',
            description:
              'Erkunden Sie Sri Lankas größten Nationalpark bei einer 5 Stunden langen 4x4 Jeepsafari. Halten Sie Ausschau nach Leoparden, Lippenbären, Elefanten, Hirschen, Krokodilen und einer vielfältigen Vogelwelt.',
          },
          {
            type: 'Unterkunft',
            title: 'Thimbiri Wewa Resort, Wilpattu',
            description: 'Übernachtung im Thimbiri Wewa Resort Wilpattu (oder ähnlich): Halbpension.',
            extra: ['Abendessen inklusive', 'Hotel gehobener Klasse'],
          },
        ],
      },
      {
        title: 'Wilpattu, Anuradhapura, Sigiriya',
        activities: [
          {
            type: 'Religiöser Besuch',
            title: 'Sri Maha Bodhi Tempel',
            description: 'Besuchen Sie den heiligen Sri Maha Bodhi Baum in Anuradhapura.',
          },
          {
            type: 'Historischer Besuch',
            title: 'Ruwanweli Maha Seya',
            description: 'Erkunden Sie eines der heiligsten buddhistischen Monumente Sri Lankas.',
          },
          {
            type: 'Aussichtswänderung',
            title: 'Sonnenuntergang am Pidurangala Felsen',
            description: 'Besteigen Sie den Pidurangala Felsen für einen atemberaubenden Sonnenuntergang.',
          },
          {
            type: 'Unterkunft',
            title: 'Fresco Water Villa, Sigiriya',
            description: 'Übernachtung in der Fresco Water Villa (oder ähnlich).',
            extra: ['Frühstück und Abendessen inklusive', '4 Sterne Hotel'],
          },
        ],
      },
      {
        title: 'Sigiriya Kulturdreieck',
        activities: [
          {
            type: 'UNESCO Stätte',
            title: 'Sigiriya Felsenfestung',
            description: 'Besteigen Sie die UNESCO gelistete Felsenfestung Sigiriya.',
          },
          {
            type: 'Dörferlebnis',
            title: 'Dorftour Hiriwadunna',
            description: 'Erleben Sie das authentische ländliche Leben Sri Lankas.',
          },
          {
            type: 'Safari',
            title: 'Minneriya Safari',
            description: 'Genießen Sie eine 4x4 Jeepsafari, bekannt für ihre Elefantenansammlungen.',
          },
          {
            type: 'Wellness',
            title: 'Ayurveda Massage',
            description: 'Entspannen Sie bei einer traditionellen Kräuterölmassage.',
          },
          {
            type: 'Unterkunft',
            title: 'Fresco Water Villa, Sigiriya',
            description: 'Übernachtung in der Fresco Water Villa (oder ähnlich).',
            extra: ['Frühstück und Abendessen inklusive', '4 Sterne Hotel'],
          },
        ],
      },
      {
        title: 'Sigiriya, Kandy',
        activities: [
          {
            type: 'Kulturbesuch',
            title: 'Matale Gewürzgarten',
            description: 'Entdecken Sie Sri Lankas berühmte Gewürze und Kräuter.',
          },
          {
            type: 'UNESCO Stätte',
            title: 'Zahntempel (Sri Dalada Maligawa)',
            description: 'Besuchen Sie Sri Lankas heiligsten buddhistischen Tempel in Kandy.',
          },
          {
            type: 'Kulturshow',
            title: 'Kulturelle Tanzshow in Kandy',
            description: 'Erleben Sie traditionelle kandyanische Tanzdarbietungen.',
          },
          {
            type: 'Unterkunft',
            title: 'Hotel Topaz, Kandy',
            description: 'Übernachtung im Hotel Topaz (oder ähnlich) in Kandy: Halbpension.',
            extra: ['Hotel 4 Sterne (Premium)', 'Eigenes Bad', 'Frühstück', 'Abendessen inklusive'],
          },
        ],
      },
      {
        title: 'Kandy, Nuwara Eliya, Ella',
        activities: [
          {
            type: 'Tee Erlebnis',
            title: 'Bluefield Teefabrik',
            description: 'Erfahren Sie, wie der weltberühmte Ceylon Tee hergestellt wird.',
          },
          {
            type: 'Natur',
            title: 'Ramboda Wasserfall',
            description: 'Besuchen Sie einen der höchsten Wasserfälle Sri Lankas.',
          },
          {
            type: 'Unterkunft',
            title: 'Oak Ray Ella Gap Hotel',
            description: 'Übernachtung im Oak Ray Ella Gap Hotel (oder ähnlich): Halbpension.',
            extra: ['Hotel 4 Sterne (Premium)', 'Eigenes Bad', 'Frühstück', 'Abendessen inklusive'],
          },
        ],
      },
      {
        title: 'Ella, Hikkaduwa',
        activities: [
          {
            type: 'Sehenswürdigkeit',
            title: 'Nine Arch Bridge',
            description: 'Besuchen Sie die berühmte Eisenbahnbrücke aus der Kolonialzeit.',
          },
          {
            type: 'Tierwelt',
            title: 'Elephant Transit Home',
            description: 'Beobachten Sie gerettete Elefantenbabys.',
          },
          {
            type: 'Unterkunft',
            title: 'Somerset Mirissa Hotel',
            description: 'Übernachtung im Somerset Mirissa Hotel (oder ähnlich): Halbpension.',
            extra: ['Hotel 4 Sterne (Premium)', 'Frühstück', 'Eigenes Bad', 'Abendessen'],
          },
        ],
      },
      {
        title: 'Hikkaduwa Strand',
        activities: [
          {
            type: 'Strandentspannung',
            title: 'Hikkaduwa Beach',
            description: 'Entspannen Sie an goldenen Stränden und schwimmen Sie im Indischen Ozean.',
          },
          {
            type: 'Unterkunft',
            title: 'Somerset Mirissa Hotel',
            description: 'Übernachtung im Somerset Mirissa Hotel (oder ähnlich): Halbpension.',
            extra: ['Hotel 4 Sterne (Premium)', 'Frühstück', 'Eigenes Bad', 'Abendessen'],
          },
        ],
      },
      {
        title: 'Hikkaduwa Strand',
        activities: [
          {
            type: 'Strandentspannung',
            title: 'Hikkaduwa Beach',
            description: 'Entspannen Sie an goldenen Stränden und schwimmen Sie im Indischen Ozean.',
          },
          {
            type: 'Unterkunft',
            title: 'Somerset Mirissa Hotel',
            description: 'Übernachtung im Somerset Mirissa Hotel (oder ähnlich): Halbpension.',
            extra: ['Hotel 4 Sterne (Premium)', 'Frühstück', 'Eigenes Bad', 'Abendessen'],
          },
        ],
      },
      {
        title: 'Wasseraktivitäten nach Kalutara',
        activities: [
          {
            type: 'Geführte Tour',
            title: 'Peraliya Tsunamidenkmal',
            description:
              'Das Peraliya Tsunamidenkmal ehrt die Opfer des Tsunamis von 2004 mit einer imposanten Buddhastatue als Symbol für Frieden und Erinnerung, nahe dem Ort der schlimmsten Tsunamikatastrophe Sri Lankas.',
          },
          {
            type: 'Naturschutz',
            title: 'Besuch der Koggala Schildkrötenaufzucht',
            description:
              'Besuchen Sie die Koggala Schildkrötenaufzucht und das Schutzzentrum, in dem gefährdete Meeresschildkröten geschützt und rehabilitiert werden. Erfahren Sie mehr über Sri Lankas Meeresschutzbemühungen und beobachten Sie Jungschildkröten in den Aufzuchtbecken.',
          },
          {
            type: 'Bootssafari',
            title: 'Madu Flussbootssafari',
            description:
              'Erleben Sie eine malerische Bootssafari durch die Mangrovenwälder und kleinen Inseln des Madu Flusses. Besuchen Sie traditionelle Zimtplantagen und eines der schönsten Feuchtgebiete Sri Lankas.',
          },
          {
            type: 'Unterkunft',
            title: 'Kamili Beach Resort',
            description: 'Übernachtung im Kamili Beach Resort (oder ähnlich): Halbpension.',
            extra: ['Hotel 4 Sterne (Premium)', 'Eigenes Bad', 'Frühstück', 'Abendessen inklusive'],
          },
        ],
      },
      {
        title: 'Abreise von Colombo',
        activities: [
          {
            type: 'Geführte Tour',
            title: 'Peraliya Tsunamidenkmal',
            description:
              'Das Peraliya Tsunamidenkmal ehrt die Opfer des Tsunamis von 2004 mit einer imposanten Buddhastatue als Symbol für Frieden und Erinnerung, nahe dem Ort der schlimmsten Tsunamikatastrophe Sri Lankas.',
          },
          {
            type: 'Geführte Tour',
            title: 'Independence Memorial Hall',
            description:
              'Der Unabhängigkeitsplatz in Colombo ist ein historisches Denkmal zur Erinnerung an die Unabhängigkeit Sri Lankas mit prachtvoller Kolonialarchitektur, üppigen Gärten und einer friedlichen Atmosphäre.',
          },
          {
            type: 'Geführte Tour',
            title: 'Gangaramaya Tempel',
            description:
              'Der Gangaramaya Tempel in Colombo ist ein wunderschöner buddhistischer Tempel, der sri lankische, thailändische und chinesische Architektur vereint, mit Statuen, Reliquien und einer ruhigen Lage am See.',
          },
          {
            type: 'Geführte Tour',
            title: 'Galle Face Green',
            description:
              'Galle Face Green in Colombo ist eine malerische Uferpromenade, perfekt für entspannte Spaziergänge, atemberaubende Sonnenuntergänge und Streetfood in lebendiger Atmosphäre am Indischen Ozean.',
          },
          {
            type: 'Geführte Tour',
            title: 'Pettah Markt',
            description:
              'Der Colombo Fort Market ist ein belebtes Zentrum mit einer Mischung aus lokalen Waren, Kleidung, Gewürzen und Streetfood, ein lebendiges Einkaufserlebnis im Herzen der Stadt.',
          },
          {
            type: 'Geführte Tour',
            title: 'Rote Moschee (Jami Ul Alfar Moschee)',
            description:
              'Die Jami Ul Alfar Moschee, bekannt als Rote Moschee in Colombo, ist ein ikonisches Wahrzeichen mit auffälliger Architektur in Rot und Weiß und gibt Einblick in Sri Lankas reiches islamisches Erbe.',
          },
        ],
      },
    ],
  },
  fr: {
 title: 'Circuit privé de 10 jours au Sri Lanka | Safari, culture, montagnes et plage',
 description:
 'Un circuit privé inoubliable de 10 jours au Sri Lanka, avec le safari de Wilpattu, Anuradhapura, Sigiriya, Kandy, les aventures d’Ella et un séjour reposant sur la côte sud.',
 duration: '10 jours',
 persons: '1 à 20 personnes',
 tourType: 'Circuit',
 overview:
 'Découvrez la faune, les royaumes antiques, les montagnes pittoresques et les plages dorées du Sri Lanka lors de ce circuit de 10 jours parfaitement équilibre. Ce voyage combine safari, sites classés UNESCO, paysages de montagne, plantations de thé, cascades et détente côtière, avec hébergement, petit déjeuner et dîner inclus, et transport privé.',
 includes: PACKAGE_INCLUDES.fr,
 excludes: PACKAGE_EXCLUDES.fr,
 seoIntro:
 'Dix jours vous permettent de découvrir le Sri Lanka à un rythme humain, du territoire des léopards à Wilpattu et de l’arbre Bodhi sacré à Anuradhapura, en passant par Sigiriya, Kandy, le pont Nine Arch à Ella et de longues journées de plage sur la côte sud, jusqu’à une conclusion à Colombo. Ce circuit privé combine deux safaris fauniques, de la détente ayurvédique, des cascades dans le pays du thé et un séjour tranquille à la plage de Hikkaduwa, avec les mangroves de la rivière Madu, des écloseries de tortues et des sites emblématiques de la capitale comme le temple de Gangaramaya et Galle Face Green. Sundown Tours inclut neuf nuits d’hébergement dans des hôtels 4 étoiles, petit déjeuner et dîner inclus, les transferts aéroport et un chauffeur anglophone dans un véhicule privé climatisé. Les frais d’entrée et les déjeuners restent flexibles afin que vous gardiez le contrôle des arrêts optionnels. Les jours supplémentaires par rapport à un itinéraire d’une semaine signifient moins de route par site, de la place pour des visites spontanées de jardins d’épices et suffisamment de matinées à la plage pour vraiment vous détendre, pas seulement photographier l’océan et repartir.',
 highlights: [
 'Safaris en jeep à Wilpattu et Minneriya, ainsi que faune de type Yala dans le sud',
 'Sites sacrés d’Anuradhapura, Rocher du Lion de Sigiriya et temple de la Dent à Kandy',
 'Nine Arch Bridge à Ella, fabriques de thé, chutes de Ramboda et paysages des hauts plateaux',
 'Longs séjours à la plage à Hikkaduwa et Mirissa avec visites de sites de conservation des tortues',
 'Visite de la ville de Colombo : Independence Square, Gangaramaya, Galle Face et marchés de Pettah',
 ],
 whoIsFor:
 'Idéal pour les voyageurs disposant d’une semaine complète de vacances plus quelques jours tampons, qui préfèrent la profondeur à la vitesse : familles avec adolescents, photographes et visiteurs récurrents ajoutant le patrimoine du centre nord au parcours classique du sud.',
 bestTimeNote:
 'Décembre à avril convient aux plages des côtes ouest et sud ainsi qu’à l’accès à Wilpattu. Mai à septembre fonctionne bien si vous privilégiez le Triangle culturel et que quelques averses d’après midi dans les collines ne vous dérangent pas.',
 faq: [
 {
 q: 'En quoi le circuit de 10 jours diffère de vos itinéraires de 7 ou 8 jours ?',
 a: 'Vous gagnez Wilpattu et Anuradhapura au début, deux nuits de plage supplémentaires autour de Hikkaduwa/Mirissa et une journée complète de visite de Colombo à la fin avec moins de trajets de plusieurs heures entassés dans une seule journée.',
 },
 {
 q: 'Les neuf nuits d’hôtel sont toutes incluses dans le prix ?',
 a: 'Oui, neuf nuits en hôtels 4 étoiles avec petit déjeuner et dîner, le véhicule privé, le chauffeur et les transferts aéroport sont inclus. Les billets de parc, les jeeps de safari, les déjeuners et les soins ayurvédiques optionnels sont payés sur place.',
 },
 {
 q: 'Nous pouvons terminer à l’aéroport plutôt que de visiter Colombo le jour 10 ?',
 a: 'Oui. Si vous avez un vol dans l’après midi, nous raccourcissons le circuit de Colombo à vos incontournables ou vous transférons directement à l’aéroport international de Bandaranaike ; précisez l’heure de votre vol lors de la réservation.',
 },
      {
        q: 'Comment réserver directement ce circuit privé de 10 jours au Sri Lanka ?',
        a: 'Envoyez vos dates, la taille du groupe et la catégorie d’hôtel souhaitée via le formulaire de réservation, WhatsApp ou par email. Notre équipe locale répond avec un prix clair et un programme sur mesure. Vous réservez directement chez nous, sans intermédiaire.',
      },
],
 days: [
 {
 title: 'Aéroport / Hôtel, Wilpattu',
 activities: [
 {
 type: 'Safari',
 title: 'Safari au parc national de Wilpattu',
 description:
 'Explorez le plus grand parc national du Sri Lanka lors d’un safari en 4x4 de 5 heures. Guettez léopards, ours lippus, éléphants, cerfs, crocodiles et une riche avifaune.',
 },
 {
 type: 'Hébergement',
 title: 'Thimbiri Wewa Resort, Wilpattu',
 description: 'Nuit au Thimbiri Wewa Resort Wilpattu (ou similaire), petit déjeuner et dîner inclus.',
 extra: ['Dîner inclus', 'Hôtel de standing'],
 },
 ],
 },
 {
 title: 'Wilpattu, Anuradhapura, Sigiriya',
 activities: [
 {
 type: 'Visite religieuse',
 title: 'Temple de Sri Maha Bodhi',
 description: 'Visitez l’arbre sacré Sri Maha Bodhi à Anuradhapura.',
 },
 {
 type: 'Visite historique',
 title: 'Ruwanweli Maha Seya',
 description: 'Découvrez l’un des monuments bouddhistes les plus sacrés du Sri Lanka.',
 },
 {
 type: 'Randonnée panoramique',
 title: 'Coucher de soleil au rocher de Pidurangala',
 description: 'Grimpez au rocher de Pidurangala pour un coucher de soleil à couper le souffle.',
 },
 {
 type: 'Hébergement',
 title: 'Fresco Water Villa, Sigiriya',
 description: 'Nuit au Fresco Water Villa (ou similaire).',
 extra: ['Petit déjeuner et dîner inclus', 'Hôtel 4 étoiles'],
 },
 ],
 },
 {
 title: 'Triangle Culturel de Sigiriya',
 activities: [
 {
 type: 'Site classé UNESCO',
 title: 'Forteresse du Rocher du Lion de Sigiriya',
 description: 'Grimpez à la forteresse du Rocher du Lion de Sigiriya, classée UNESCO.',
 },
 {
 type: 'Expérience villageoise',
 title: 'Visite du village de Hiriwadunna',
 description: 'Découvrez la vie rurale authentique du Sri Lanka.',
 },
 {
 type: 'Safari',
 title: 'Safari de Minneriya',
 description: 'Profitez d’un safari en 4x4 réputé pour ses rassemblements d’éléphants.',
 },
 {
 type: 'Bien être',
 title: 'Massage ayurvédique',
 description: 'Place à la détente avec un massage traditionnel à l’huile d’herbes.',
 },
 {
 type: 'Hébergement',
 title: 'Fresco Water Villa, Sigiriya',
 description: 'Nuit au Fresco Water Villa (ou similaire).',
 extra: ['Petit déjeuner et dîner inclus', 'Hôtel 4 étoiles'],
 },
 ],
 },
 {
 title: 'Sigiriya, Kandy',
 activities: [
 {
 type: 'Visite culturelle',
 title: 'Jardin d’épices de Matale',
 description: 'Découvrez les épices et herbes célèbres du Sri Lanka.',
 },
 {
 type: 'Site classé UNESCO',
 title: 'Temple de la Dent Sacrée',
 description: 'Visitez le temple bouddhiste le plus sacré du Sri Lanka, à Kandy.',
 },
 {
 type: 'Spectacle culturel',
 title: 'Spectacle de danse culturelle de Kandy',
 description: 'Profitez de danses traditionnelles kandyennes.',
 },
 {
 type: 'Hébergement',
 title: 'Hôtel Topaz, Kandy',
 description: 'Nuit à l’Hôtel Topaz (ou similaire) à Kandy, petit déjeuner et dîner inclus.',
 extra: ['Hôtel 4 étoiles (Premium)', 'Salle de bain privée', 'Petit déjeuner', 'Dîner inclus'],
 },
 ],
 },
 {
 title: 'Kandy, Nuwara Eliya, Ella',
 activities: [
 {
 type: 'Expérience du thé',
 title: 'Fabrique de thé Blue Field',
 description: 'Découvrez comment le célèbre thé de Ceylan est produit.',
 },
 {
 type: 'Nature',
 title: 'Cascade de Ramboda',
 description: 'Visitez l’une des plus hautes cascades du Sri Lanka.',
 },
 {
 type: 'Hébergement',
 title: 'Oak Ray Ella Gap Hotel',
 description: 'Nuit à l’Oak Ray Ella Gap Hotel (ou similaire), petit déjeuner et dîner inclus.',
 extra: ['Hôtel 4 étoiles (Premium)', 'Salle de bain privée', 'Petit déjeuner', 'Dîner inclus'],
 },
 ],
 },
 {
 title: 'Ella, Hikkaduwa',
 activities: [
 {
 type: 'Site remarquable',
 title: 'Nine Arch Bridge',
 description: 'Visitez le célèbre pont ferroviaire de l’époque coloniale.',
 },
 {
 type: 'Faune sauvage',
 title: 'Elephant Transit Home',
 description: 'Observez de jeunes éléphants secourus.',
 },
 {
 type: 'Hébergement',
 title: 'Somerset Mirissa Hotel',
 description: 'Hébergement au Somerset Mirissa Hotel (ou similaire), petit déjeuner et dîner inclus.',
 extra: ['Hôtel 4 étoiles (Premium)', 'Petit déjeuner', 'Salle de bain privée', 'Dîner'],
 },
 ],
 },
 {
 title: 'Plage de Hikkaduwa',
 activities: [
 {
 type: 'Détente à la plage',
 title: 'Plage de Hikkaduwa',
 description: 'Place à la détente sur des plages dorées et à la baignade dans l’océan Indien.',
 },
 {
 type: 'Hébergement',
 title: 'Somerset Mirissa Hotel',
 description: 'Hébergement au Somerset Mirissa Hotel (ou similaire), petit déjeuner et dîner inclus.',
 extra: ['Hôtel 4 étoiles (Premium)', 'Petit déjeuner', 'Salle de bain privée', 'Dîner'],
 },
 ],
 },
 {
 title: 'Plage de Hikkaduwa',
 activities: [
 {
 type: 'Détente à la plage',
 title: 'Plage de Hikkaduwa',
 description: 'Place à la détente sur des plages dorées et à la baignade dans l’océan Indien.',
 },
 {
 type: 'Hébergement',
 title: 'Somerset Mirissa Hotel',
 description: 'Hébergement au Somerset Mirissa Hotel (ou similaire), petit déjeuner et dîner inclus.',
 extra: ['Hôtel 4 étoiles (Premium)', 'Petit déjeuner', 'Salle de bain privée', 'Dîner'],
 },
 ],
 },
 {
 title: 'Activités nautiques vers Kalutara',
 activities: [
 {
 type: 'Visite guidée',
 title: 'Mémorial du tsunami de Peraliya',
 description:
 'Le mémorial du tsunami de Peraliya honore les victimes du tsunami de 2004, avec une imposante statue de Bouddha symbolisant la paix et le souvenir, près du site de la pire catastrophe tsunamique du Sri Lanka.',
 },
 {
 type: 'Conservation de la faune',
 title: 'Visite de l’écloserie de tortues de Koggala',
 description:
 'Visitez l’écloserie et le centre de conservation des tortues de Koggala, où des tortues marines menacées sont protégées et réhabilitées. Découvrez les efforts de conservation marine du Sri Lanka et observez les bébés tortues dans les bassins d’écloserie.',
 },
 {
 type: 'Safari en bateau',
 title: 'Safari en bateau sur la rivière Madu',
 description:
 'Découvrez un safari en bateau pittoresque à travers les mangroves et petites îles de la rivière Madu. Visitez des plantations traditionnelles de cannelle et explorez l’un des plus beaux écosystèmes humides du Sri Lanka.',
 },
 {
 type: 'Hébergement',
 title: 'Kamili Beach Resort',
 description: 'Nuit au Kamili Beach Resort (ou similaire), petit déjeuner et dîner inclus.',
 extra: ['Hôtel 4 étoiles (Premium)', 'Salle de bain privée', 'Petit déjeuner', 'Dîner inclus'],
 },
 ],
 },
 {
 title: 'Départ depuis Colombo',
 activities: [
 {
 type: 'Visite guidée',
 title: 'Mémorial du tsunami de Peraliya',
 description:
 'Le mémorial du tsunami de Peraliya honore les victimes du tsunami de 2004, avec une imposante statue de Bouddha symbolisant la paix et le souvenir, près du site de la pire catastrophe tsunamique du Sri Lanka.',
 },
 {
 type: 'Visite guidée',
 title: 'Independence Mémorial Hall',
 description:
 'L’Independence Square de Colombo est un site historique commémorant l’indépendance du Sri Lanka, avec une architecture coloniale majestueuse, des jardins luxuriants et une atmosphère paisible.',
 },
 {
 type: 'Visite guidée',
 title: 'Temple Gangaramaya',
 description:
 'Le temple Gangaramaya de Colombo est un magnifique temple bouddhiste mêlant architectures sri lankaise, thaïlandaise et chinoise, avec statues, reliques et un cadre paisible au bord du lac.',
 },
 {
 type: 'Visite guidée',
 title: 'Galle Face Green',
 description:
 'Galle Face Green à Colombo est une promenade pittoresque en bord de mer, idéale pour des balades relaxantes, des couchers de soleil superbes et la street food, dans une ambiance animée au bord de l’océan Indien.',
 },
 {
 type: 'Visite guidée',
 title: 'Marche de Pettah',
 description:
 'Le Colombo Fort Market est un lieu animé proposant un mélange de produits locaux, vêtements, épices et street food, offrant une expérience de shopping vivante au cœur de la ville.',
 },
 {
 type: 'Visite guidée',
 title: 'Mosquée Rouge (mosquée Jami Ul Alfar)',
 description:
 'La mosquée Jami Ul Alfar, ou Mosquée Rouge de Colombo, est un site emblématique à l’architecture rouge et blanche saisissante, offrant un aperçu du riche patrimoine islamique du Sri Lanka.',
 },
 ],
 },
 ],
 },
  it: {
    title: 'Tour privato di 10 giorni in Sri Lanka | Safari, cultura, montagne e mare',
    description:
      'Un indimenticabile tour privato di 10 giorni in Sri Lanka con il safari a Wilpattu, Anuradhapura, Sigiriya, Kandy, le avventure di Ella e un relax finale sulla costa meridionale.',
    duration: '10 giorni',
    persons: '1 a 20 persone',
    tourType: 'Tour completo',
    overview:
      'Scoprite la fauna selvatica, gli antichi regni, le montagne panoramiche e le spiagge dorate dello Sri Lanka in questo tour di 10 giorni perfettamente equilibrato. Il viaggio unisce safari, siti UNESCO, paesaggi di montagna, piantagioni di tè, cascate ed esperienze costiere rilassanti, con pernottamento con colazione e cena e trasporto privato.',
    includes: PACKAGE_INCLUDES.it,
    excludes: PACKAGE_EXCLUDES.it,
    seoIntro:
      'Dieci giorni vi permettono di vivere lo Sri Lanka a un ritmo umano, dal territorio dei leopardi a Wilpattu e il sacro albero della Bodhi ad Anuradhapura, passando per Sigiriya, Kandy, il ponte Nine Arch a Ella e lunghe giornate di spiaggia sulla costa meridionale, fino a un finale a Colombo. Questo tour privato combina due safari nella fauna selvatica, benessere ayurvedico, cascate nella terra del tè e tempo rilassato sulla spiaggia di Hikkaduwa, con le mangrovie del fiume Madu, centri di conservazione delle tartarughe e luoghi simbolo della capitale come il Tempio di Gangaramaya e Galle Face Green. Sundown Tours include nove notti di sistemazione con colazione e cena in hotel 4 stelle, i transfer aeroportuali e un autista di lingua inglese in un veicolo privato climatizzato. I biglietti d’ingresso e i pranzi restano flessibili, così potete gestire le soste opzionali. I giorni extra rispetto a un itinerario di una settimana significano meno guida per ogni attrazione, spazio per visite spontanee ai giardini di spezie e sufficienti mattinate in spiaggia per rilassarvi davvero, non solo per fotografare l’oceano e proseguire.',
    highlights: [
      'Safari in jeep a Wilpattu e Minneriya, oltre a fauna selvatica in stile Yala nel sud',
      'Siti sacri di Anuradhapura, Lion Rock di Sigiriya e Tempio della Reliquia del Dente a Kandy',
      'Nine Arch Bridge a Ella, fabbriche di tè, cascate di Ramboda e panorami dell’altopiano',
      'Soggiorni prolungati in spiaggia a Hikkaduwa e Mirissa con visite ai centri di conservazione delle tartarughe',
      'Tour della città di Colombo: Independence Square, Gangaramaya, Galle Face e mercati di Pettah',
    ],
    whoIsFor:
      'Ideale per i viaggiatori con una settimana intera di vacanza più giorni cuscinetto che preferiscono la profondità alla velocità, famiglie con adolescenti, fotografi e visitatori abituali che aggiungono il patrimonio del nord centrale al classico percorso meridionale.',
    bestTimeNote:
      'Da dicembre ad aprile è adatto alle spiagge della costa occidentale e meridionale e all’accesso a Wilpattu. Da maggio a settembre funziona bene se date priorità al Triangolo Culturale e non vi dispiacciono occasionali piogge pomeridiane sulle colline.',
    faq: [
      {
        q: 'In cosa differisce il tour di 10 giorni dai vostri itinerari di 7 o 8 giorni?',
        a: 'Avrete Wilpattu e Anuradhapura all’inizio, due notti extra in spiaggia intorno a Hikkaduwa e Mirissa e una giornata completa di visite a Colombo alla fine, con meno viaggi di più ore concentrati in un solo giorno.',
      },
      {
        q: 'Tutte le nove notti in hotel sono incluse nel prezzo?',
        a: 'Sì: nove notti in hotel 4 stelle con colazione e cena, veicolo privato, autista e transfer aeroportuali sono inclusi. Biglietti dei parchi, jeep per il safari, pranzi e trattamenti ayurvedici opzionali si pagano in loco.',
      },
      {
        q: 'Possiamo concludere in aeroporto invece di visitare Colombo il decimo giorno?',
        a: 'Sì. Se avete un volo nel pomeriggio, accorciamo il tour di Colombo alle vostre tappe imperdibili oppure vi trasferiamo direttamente all’aeroporto di Bandaranaike: comunicateci l’orario del vostro volo al momento della prenotazione.',
      },
      {
        q: 'Come prenoto direttamente questo tour privato di 10 giorni in Sri Lanka?',
        a: 'Inviate date di viaggio, numero di persone e categoria di hotel desiderata tramite il modulo di prenotazione, WhatsApp o email. Il nostro team locale risponde con un prezzo chiaro e un programma su misura. Prenotate direttamente con noi, senza intermediari.',
      },
],
    days: [
      {
        title: 'Dall’aeroporto o dall’hotel a Wilpattu',
        activities: [
          {
            type: 'Safari',
            title: 'Safari al Parco Nazionale di Wilpattu',
            description:
              'Esplorate il parco nazionale più grande dello Sri Lanka in un safari in 4x4 di 5 ore. Cercate leopardi, orsi labiati, elefanti, cervi, coccodrilli e una ricca avifauna.',
          },
          {
            type: 'Sistemazione',
            title: 'Thimbiri Wewa Resort, Wilpattu',
            description: 'Pernottamento al Thimbiri Wewa Resort Wilpattu (o simile), con colazione e cena.',
            extra: ['Cena inclusa', 'Hotel di categoria'],
          },
        ],
      },
      {
        title: 'Wilpattu, Anuradhapura, Sigiriya',
        activities: [
          {
            type: 'Visitate religiosa',
            title: 'Tempio di Sri Maha Bodhi',
            description: 'Visitate il sacro albero Sri Maha Bodhi ad Anuradhapura.',
          },
          {
            type: 'Visitate storica',
            title: 'Ruwanweli Maha Seya',
            description: 'Esplorate uno dei monumenti buddisti più sacri dello Sri Lanka.',
          },
          {
            type: 'Escursione panoramica',
            title: 'Tramonto alla Roccia di Pidurangala',
            description: 'Salite sulla Roccia di Pidurangala per un tramonto spettacolare.',
          },
          {
            type: 'Sistemazione',
            title: 'Fresco Water Villa, Sigiriya',
            description: 'Pernottamento presso il Fresco Water Villa (o simile).',
            extra: ['Colazione e cena incluse', 'Hotel 4 stelle'],
          },
        ],
      },
      {
        title: 'Triangolo Culturale di Sigiriya',
        activities: [
          {
            type: 'Sito UNESCO',
            title: 'Fortezza della Roccia del Leone di Sigiriya',
            description: 'Salite sulla fortezza rocciosa di Sigiriya, patrimonio UNESCO.',
          },
          {
            type: 'Esperienza di villaggio',
            title: 'Tour del villaggio di Hiriwadunna',
            description: 'Scoprite l’autentica vita rurale dello Sri Lanka.',
          },
          {
            type: 'Safari',
            title: 'Safari a Minneriya',
            description: 'Godetevi un safari in 4x4 famoso per i raduni di elefanti.',
          },
          {
            type: 'Benessere',
            title: 'Massaggio ayurvedico',
            description: 'Rilassatevi con un tradizionale massaggio a olio di erbe.',
          },
          {
            type: 'Sistemazione',
            title: 'Fresco Water Villa, Sigiriya',
            description: 'Pernottamento presso il Fresco Water Villa (o simile).',
            extra: ['Colazione e cena incluse', 'Hotel 4 stelle'],
          },
        ],
      },
      {
        title: 'Sigiriya, Kandy',
        activities: [
          {
            type: 'Visitate culturale',
            title: 'Giardino delle spezie di Matale',
            description: 'Scoprite le famose spezie ed erbe dello Sri Lanka.',
          },
          {
            type: 'Sito UNESCO',
            title: 'Tempio del Dente del Buddha',
            description: 'Visitate il tempio buddista più sacro dello Sri Lanka, a Kandy.',
          },
          {
            type: 'Spettacolo culturale',
            title: 'Spettacolo di danza culturale di Kandy',
            description: 'Godetevi le tradizionali danze kandyane.',
          },
          {
            type: 'Sistemazione',
            title: 'Hotel Topaz, Kandy',
            description: 'Pernottamento all’Hotel Topaz (o simile) a Kandy, con colazione e cena.',
            extra: ['Hotel 4 stelle (Premium)', 'Bagno privato', 'Colazione', 'Cena inclusa'],
          },
        ],
      },
      {
        title: 'Kandy, Nuwara Eliya, Ella',
        activities: [
          {
            type: 'Esperienza del tè',
            title: 'Fabbrica di tè Blue Field',
            description: 'Scoprite come viene prodotto il celebre tè di Ceylon.',
          },
          {
            type: 'Natura',
            title: 'Cascata di Ramboda',
            description: 'Visitate una delle cascate più alte dello Sri Lanka.',
          },
          {
            type: 'Sistemazione',
            title: 'Oak Ray Ella Gap Hotel',
            description: 'Pernottamento all’Oak Ray Ella Gap Hotel (o simile), con colazione e cena.',
            extra: ['Hotel 4 stelle (Premium)', 'Bagno privato', 'Colazione', 'Cena inclusa'],
          },
        ],
      },
      {
        title: 'Ella, Hikkaduwa',
        activities: [
          {
            type: 'Luogo iconico',
            title: 'Nine Arch Bridge',
            description: 'Visitate il famoso ponte ferroviario dell’epoca coloniale.',
          },
          {
            type: 'Fauna selvatica',
            title: 'Elephant Transit Home',
            description: 'Osservate i cuccioli di elefante salvati.',
          },
          {
            type: 'Sistemazione',
            title: 'Somerset Mirissa Hotel',
            description: 'Sistemazione al Somerset Mirissa Hotel (o simile), con colazione e cena.',
            extra: ['Hotel 4 stelle (Premium)', 'Colazione', 'Bagno privato', 'Cena'],
          },
        ],
      },
      {
        title: 'Spiaggia di Hikkaduwa',
        activities: [
          {
            type: 'Relax in spiaggia',
            title: 'Spiaggia di Hikkaduwa',
            description: 'Rilassatevi su spiagge dorate e nuota nell’Oceano Indiano.',
          },
          {
            type: 'Sistemazione',
            title: 'Somerset Mirissa Hotel',
            description: 'Sistemazione al Somerset Mirissa Hotel (o simile), con colazione e cena.',
            extra: ['Hotel 4 stelle (Premium)', 'Colazione', 'Bagno privato', 'Cena'],
          },
        ],
      },
      {
        title: 'Spiaggia di Hikkaduwa',
        activities: [
          {
            type: 'Relax in spiaggia',
            title: 'Spiaggia di Hikkaduwa',
            description: 'Rilassatevi su spiagge dorate e nuota nell’Oceano Indiano.',
          },
          {
            type: 'Sistemazione',
            title: 'Somerset Mirissa Hotel',
            description: 'Sistemazione al Somerset Mirissa Hotel (o simile), con colazione e cena.',
            extra: ['Hotel 4 stelle (Premium)', 'Colazione', 'Bagno privato', 'Cena'],
          },
        ],
      },
      {
        title: 'Attività acquatiche verso Kalutara',
        activities: [
          {
            type: 'Tour guidato',
            title: 'Memoriale dello tsunami di Peraliya',
            description:
              'Il Memoriale dello tsunami di Peraliya onora le vittime dello tsunami del 2004, con un’imponente statua del Buddha come simbolo di pace e memoria vicino al luogo del peggior disastro da tsunami dello Sri Lanka.',
          },
          {
            type: 'Conservazione della fauna',
            title: 'Visita alla schiusa di tartarughe di Koggala',
            description:
              'Visitate il centro di conservazione e schiusa delle tartarughe di Koggala, dove le tartarughe marine in pericolo vengono protette e riabilitate. Scoprite gli sforzi di conservazione marina dello Sri Lanka e osservate i piccoli nelle vasche di schiusa.',
          },
          {
            type: 'Safari in barca',
            title: 'Safari in barca sul fiume Madu',
            description:
              'Vivete un pittoresco safari in barca tra le mangrovie e le piccole isole del fiume Madu. Visitate le tradizionali piantagioni di cannella ed esplorate uno dei più bei ecosistemi delle zone umide dello Sri Lanka.',
          },
          {
            type: 'Sistemazione',
            title: 'Kamili Beach Resort',
            description: 'Pernottamento al Kamili Beach Resort (o simile), con colazione e cena.',
            extra: ['Hotel 4 stelle (Premium)', 'Bagno privato', 'Colazione', 'Cena inclusa'],
          },
        ],
      },
      {
        title: 'Partenza da Colombo',
        activities: [
          {
            type: 'Tour guidato',
            title: 'Memoriale dello tsunami di Peraliya',
            description:
              'Il Memoriale dello tsunami di Peraliya onora le vittime dello tsunami del 2004, con un’imponente statua del Buddha come simbolo di pace e memoria vicino al luogo del peggior disastro da tsunami dello Sri Lanka.',
          },
          {
            type: 'Tour guidato',
            title: 'Independence Memorial Hall',
            description:
              'L’Independence Square di Colombo è un monumento storico che celebra l’indipendenza dello Sri Lanka, con una grandiosa architettura coloniale, giardini rigogliosi e un’atmosfera serena.',
          },
          {
            type: 'Tour guidato',
            title: 'Tempio Gangaramaya',
            description:
              'Il tempio Gangaramaya di Colombo è un magnifico tempio buddista che unisce architettura singalese, thailandese e cinese, con statue, reliquie e una serena posizione lacustre.',
          },
          {
            type: 'Tour guidato',
            title: 'Galle Face Green',
            description:
              'Galle Face Green a Colombo è una pittoresca passeggiata sul lungomare, perfetta per rilassanti camminate, splendidi tramonti e street food, con un’atmosfera vivace sull’Oceano Indiano.',
          },
          {
            type: 'Tour guidato',
            title: 'Mercato di Pettah',
            description:
              'Il Colombo Fort Market è un vivace mercato che offre un mix di prodotti locali, abbigliamento, spezie e street food, per un’esperienza di shopping vibrante nel cuore della città.',
          },
          {
            type: 'Tour guidato',
            title: 'Moschea Rossa (Jami Ul Alfar)',
            description:
              'La Moschea Jami Ul Alfar, o Moschea Rossa di Colombo, è un monumento iconico con una sorprendente architettura rossa e bianca, che offre uno sguardo sul ricco patrimonio islamico dello Sri Lanka.',
          },
        ],
      },
    ],
  },
  es: {
    title: 'Tour privado de 10 días por Sri Lanka | Safari, cultura, montañas y playa',
    description:
      'Un inolvidable tour privado de 10 días por Sri Lanka que incluye el safari de Wilpattu, Anuradhapura, Sigiriya, Kandy, aventuras en Ella y una relajante estancia en la costa sur.',
    duration: '10 días',
    persons: 'de 1 a 20 personas',
    tourType: 'Circuito',
    overview:
      'Descubra la fauna, los antiguos reinos, las montañas escénicas y las playas doradas de Sri Lanka en este circuito de 10 días perfectamente equilibrado. El viaje combina safari, sitios declarados Patrimonio de la Humanidad, paisajes de montaña, plantaciones de té, cascadas y experiencias costeras relajantes, con alojamiento con desayuno y cena y transporte privado.',
    includes: PACKAGE_INCLUDES.es,
    excludes: PACKAGE_EXCLUDES.es,
    seoIntro:
      'Diez días le permiten disfrutar de Sri Lanka a un ritmo humano: desde el territorio de los leopardos en Wilpattu y el sagrado árbol de la Bodhi en Anuradhapura, pasando por Sigiriya, Kandy, el puente Nine Arch en Ella y largos días de playa en la costa sur, hasta un final en Colombo. Este circuito privado combina dos safaris de fauna, bienestar ayurvédico, cascadas en el país del té y un tiempo relajado en la playa de Hikkaduwa, con los manglares del río Madu, centros de conservación de tortugas e hitos de la capital como el Templo de Gangaramaya y Galle Face Green. Sundown Tours incluye nueve noches de alojamiento con desayuno y cena en hoteles de 4 estrellas, traslados al aeropuerto y un chofer de habla inglesa en un vehículo privado con aire acondicionado. Las entradas y los almuerzos se mantienen flexibles para que usted controle las paradas opcionales. Los días adicionales respecto a un itinerario de una semana significan menos conducción por cada punto destacado, espacio para visitas espontáneas a jardines de especias y suficientes mañanas de playa para relajarse de verdad, no solo fotografiar el océano y seguir adelante.',
    highlights: [
      'Safaris en jeep en Wilpattu y Minneriya, además de fauna al estilo Yala en el sur',
      'Lugares sagrados de Anuradhapura, Lion Rock de Sigiriya y templo de la Reliquia del Diente en Kandy',
      'Nine Arch Bridge en Ella, fábricas de té, cataratas de Ramboda y paisajes de las tierras altas',
      'Estancias prolongadas en las playas de Hikkaduwa y Mirissa con visitas a centros de conservación de tortugas',
      'Recorrido por la ciudad de Colombo: Independence Square, Gangaramaya, Galle Face y mercados de Pettah',
    ],
    whoIsFor:
      'Ideal para viajeros con una semana completa de vacaciones más días de margen que prefieren profundidad a velocidad: familias con adolescentes, fotógrafos y visitantes recurrentes que añaden el patrimonio del centro norte a la ruta clásica del sur.',
    bestTimeNote:
      'De diciembre a abril es adecuado para las playas de las costas oeste y sur y el acceso a Wilpattu. De mayo a septiembre funciona bien si prioriza el Triángulo Cultural y no le importan algunas lluvias vespertinas ocasionales en las colinas.',
    faq: [
      {
        q: '¿En qué se diferencia el circuito de 10 días de sus itinerarios de 7 u 8 días?',
        a: 'Se añaden Wilpattu y Anuradhapura al inicio, dos noches de playa adicionales en Hikkaduwa y Mirissa y un día completo de turismo en Colombo al final, con menos trayectos de varias horas concentrados en un solo día.',
      },
      {
        q: '¿Están incluidas las nueve noches de hotel en el precio?',
        a: 'Sí: nueve noches en hoteles de 4 estrellas con desayuno y cena, el vehículo privado, el conductor y los traslados al aeropuerto están incluidos. Las entradas a los parques, los jeeps de safari, los almuerzos y los tratamientos ayurvédicos opcionales se pagan in situ.',
      },
      {
        q: '¿Podemos terminar en el aeropuerto en lugar de hacer turismo en Colombo el décimo día?',
        a: 'Sí. Si tiene un vuelo por la tarde, reducimos el recorrido por Colombo a sus paradas imprescindibles o le trasladamos directamente al aeropuerto internacional de Bandaranaike; indíquenos la hora de su vuelo al reservar.',
      },
      {
        q: '¿Cómo reservo directamente este tour privado de 10 días por Sri Lanka?',
        a: 'Envíenos sus fechas de viaje, el tamaño del grupo y la categoría de hotel que prefiere a través del formulario de reserva, WhatsApp o email. Nuestro equipo local responde con un precio claro y un plan a medida. Usted reserva directamente con nosotros, sin intermediarios.',
      },
],
    days: [
      {
        title: 'Del aeropuerto o el hotel a Wilpattu',
        activities: [
          {
            type: 'Safari',
            title: 'Safari en el Parque Nacional de Wilpattu',
            description:
              'Explore el parque nacional más grande de Sri Lanka en un safari en 4x4 de 5 horas. Busque leopardos, osos bezudos, elefantes, ciervos, cocodrilos y una rica avifauna.',
          },
          {
            type: 'Alojamiento',
            title: 'Thimbiri Wewa Resort, Wilpattu',
            description: 'Noche en el Thimbiri Wewa Resort Wilpattu (o similar), con desayuno y cena.',
            extra: ['Cena incluida', 'Hotel de 4 estrellas'],
          },
        ],
      },
      {
        title: 'Wilpattu, Anuradhapura, Sigiriya',
        activities: [
          {
            type: 'Visite religiosa',
            title: 'Templo de Sri Maha Bodhi',
            description: 'Visite el sagrado árbol Sri Maha Bodhi en Anuradhapura.',
          },
          {
            type: 'Visite histórica',
            title: 'Ruwanweli Maha Seya',
            description: 'Explore uno de los monumentos budistas más sagrados de Sri Lanka.',
          },
          {
            type: 'Caminata panorámica',
            title: 'Atardecer en la Roca de Pidurangala',
            description: 'Suba a la Roca de Pidurangala para disfrutar de un atardecer espectacular.',
          },
          {
            type: 'Alojamiento',
            title: 'Fresco Water Villa, Sigiriya',
            description: 'Noche en el Fresco Water Villa (o similar).',
            extra: ['Desayuno y cena incluidos', 'Hotel 4 estrellas'],
          },
        ],
      },
      {
        title: 'Triángulo Cultural de Sigiriya',
        activities: [
          {
            type: 'Sitio Patrimonio de la Humanidad',
            title: 'Roca Fortaleza del León de Sigiriya',
            description: 'Suba a la Roca Fortaleza de Sigiriya, declarada Patrimonio de la Humanidad.',
          },
          {
            type: 'Experiencia rural',
            title: 'Recorrido por el pueblo de Hiriwadunna',
            description: 'Descubra la auténtica vida rural de Sri Lanka.',
          },
          {
            type: 'Safari',
            title: 'Safari en Minneriya',
            description: 'Disfrute de un safari en 4x4 famoso por sus concentraciones de elefantes.',
          },
          {
            type: 'Bienestar',
            title: 'Masaje ayurvédico',
            description: 'Relájese con un tradicional masaje con aceites herbales.',
          },
          {
            type: 'Alojamiento',
            title: 'Fresco Water Villa, Sigiriya',
            description: 'Noche en el Fresco Water Villa (o similar).',
            extra: ['Desayuno y cena incluidos', 'Hotel 4 estrellas'],
          },
        ],
      },
      {
        title: 'Sigiriya, Kandy',
        activities: [
          {
            type: 'Visite cultural',
            title: 'Jardín de especias de Matale',
            description: 'Descubra las famosas especias y hierbas de Sri Lanka.',
          },
          {
            type: 'Sitio Patrimonio de la Humanidad',
            title: 'Templo del Diente de Buda',
            description: 'Visite el templo budista más sagrado de Sri Lanka, en Kandy.',
          },
          {
            type: 'Espectáculo cultural',
            title: 'Espectáculo de danza cultural de Kandy',
            description: 'Disfrute de las tradicionales danzas kandianas.',
          },
          {
            type: 'Alojamiento',
            title: 'Hotel Topaz, Kandy',
            description: 'Noche en el Hotel Topaz (o similar) en Kandy, con desayuno y cena.',
            extra: ['Hotel 4 estrellas (Premium)', 'Baño privado', 'Desayuno', 'Cena incluida'],
          },
        ],
      },
      {
        title: 'Kandy, Nuwara Eliya, Ella',
        activities: [
          {
            type: 'Experiencia del té',
            title: 'Fábrica de té Bluefield',
            description: 'Descubra cómo se produce el famoso té de Ceilán.',
          },
          {
            type: 'Naturaleza',
            title: 'Cascada de Ramboda',
            description: 'Visite una de las cascadas más altas de Sri Lanka.',
          },
          {
            type: 'Alojamiento',
            title: 'Oak Ray Ella Gap Hotel',
            description: 'Noche en el Oak Ray Ella Gap Hotel (o similar), con desayuno y cena.',
            extra: ['Hotel 4 estrellas (Premium)', 'Baño privado', 'Desayuno', 'Cena incluida'],
          },
        ],
      },
      {
        title: 'Ella, Hikkaduwa',
        activities: [
          {
            type: 'Lugar emblemático',
            title: 'Nine Arch Bridge',
            description: 'Visite el famoso puente ferroviario de la época colonial.',
          },
          {
            type: 'Vida salvaje',
            title: 'Elephant Transit Home',
            description: 'Observe a las crías de elefante rescatadas.',
          },
          {
            type: 'Alojamiento',
            title: 'Somerset Mirissa Hotel',
            description: 'Alojamiento en el Somerset Mirissa Hotel (o similar), con desayuno y cena.',
            extra: ['Hotel 4 estrellas (Premium)', 'Desayuno', 'Baño privado', 'Cena'],
          },
        ],
      },
      {
        title: 'Playa de Hikkaduwa',
        activities: [
          {
            type: 'Relax en la playa',
            title: 'Playa de Hikkaduwa',
            description: 'Relájese en playas doradas y nade en el Océano Índico.',
          },
          {
            type: 'Alojamiento',
            title: 'Somerset Mirissa Hotel',
            description: 'Alojamiento en el Somerset Mirissa Hotel (o similar), con desayuno y cena.',
            extra: ['Hotel 4 estrellas (Premium)', 'Desayuno', 'Baño privado', 'Cena'],
          },
        ],
      },
      {
        title: 'Playa de Hikkaduwa',
        activities: [
          {
            type: 'Relax en la playa',
            title: 'Playa de Hikkaduwa',
            description: 'Relájese en playas doradas y nade en el Océano Índico.',
          },
          {
            type: 'Alojamiento',
            title: 'Somerset Mirissa Hotel',
            description: 'Alojamiento en el Somerset Mirissa Hotel (o similar), con desayuno y cena.',
            extra: ['Hotel 4 estrellas (Premium)', 'Desayuno', 'Baño privado', 'Cena'],
          },
        ],
      },
      {
        title: 'Actividades acuáticas hacia Kalutara',
        activities: [
          {
            type: 'Visite guiada',
            title: 'Memorial del Tsunami de Peraliya',
            description:
              'El Memorial del Tsunami de Peraliya honra a las víctimas del tsunami de 2004, con una imponente estatua de Buda como símbolo de paz y recuerdo cerca del lugar del peor desastre de tsunami de Sri Lanka.',
          },
          {
            type: 'Conservación de fauna',
            title: 'Visita al centro de tortugas de Koggala',
            description:
              'Visite el criadero y centro de conservación de tortugas de Koggala, donde se protegen y rehabilitan tortugas marinas en peligro. Descubra los esfuerzos de conservación marina de Sri Lanka y observe a las crías en los tanques de cría.',
          },
          {
            type: 'Safari en barco',
            title: 'Safari en barco por el río Madu',
            description:
              'Disfrute de un pintoresco safari en barco por los manglares y pequeñas islas del río Madu. Visite plantaciones tradicionales de canela y explore uno de los ecosistemas de humedales más bellos de Sri Lanka.',
          },
          {
            type: 'Alojamiento',
            title: 'Kamili Beach Resort',
            description: 'Noche en el Kamili Beach Resort (o similar), con desayuno y cena.',
            extra: ['Hotel 4 estrellas (Premium)', 'Baño privado', 'Desayuno', 'Cena incluida'],
          },
        ],
      },
      {
        title: 'Salida desde Colombo',
        activities: [
          {
            type: 'Visite guiada',
            title: 'Memorial del Tsunami de Peraliya',
            description:
              'El Memorial del Tsunami de Peraliya honra a las víctimas del tsunami de 2004, con una imponente estatua de Buda como símbolo de paz y recuerdo cerca del lugar del peor desastre de tsunami de Sri Lanka.',
          },
          {
            type: 'Visite guiada',
            title: 'Independence Memorial Hall',
            description:
              'La Plaza de la Independencia en Colombo es un hito histórico construido para conmemorar la independencia de Sri Lanka, con una grandiosa arquitectura colonial, jardines exuberantes y un ambiente sereno.',
          },
          {
            type: 'Visite guiada',
            title: 'Templo Gangaramaya',
            description:
              'El templo Gangaramaya en Colombo es un hermoso templo budista que combina arquitectura cingalesa, tailandesa y china, con estatuas, reliquias y un entorno junto al lago.',
          },
          {
            type: 'Visite guiada',
            title: 'Galle Face Green',
            description:
              'Galle Face Green en Colombo es un pintoresco paseo frente al mar, ideal para caminatas relajantes, atardeceres impresionantes y comida callejera, con un ambiente animado junto al Océano Índico.',
          },
          {
            type: 'Visite guiada',
            title: 'Mercado de Pettah',
            description:
              'El Colombo Fort Market es un animado centro que ofrece una mezcla de productos locales, ropa, especias y comida callejera, brindando una vibrante experiencia de compras en el corazón de la ciudad.',
          },
          {
            type: 'Visite guiada',
            title: 'Mezquita Roja (Mezquita Jami Ul Alfar)',
            description:
              'La Mezquita Jami Ul Alfar, o Mezquita Roja de Colombo, es un hito icónico con una llamativa arquitectura roja y blanca, que ofrece una visión del rico patrimonio islámico de Sri Lanka.',
          },
        ],
      },
    ],
  },
  pl: {
 title: 'Prywatna wycieczka objazdowa po Sri Lance 10 dni | Safari, kultura, wyżyny i plaża',
 description:
 'Niezapomniana dziesięciodniowa prywatna wycieczka po Sri Lance obejmująca safari w Wilpattu, Anuradhapurę, Sigiriyę, Kandy, przygody w Elli oraz relaksujący pobyt na południowym wybrzeżu.',
 duration: '10 dni',
 persons: '1 do 20 osób',
 tourType: 'Wycieczka objazdowa',
 overview:
 'Odkryj dziką przyrodę, starożytne królestwa, malownicze góry i złote plaże Sri Lanki podczas tej doskonale zbalansowanej dziesięciodniowej podróży. Wycieczka łączy przygodę safari, obiekty UNESCO, krajobrazy wyżynne, plantacje herbaty, wodospady i relaksujące doświadczenia nadmorskie, z zakwaterowaniem ze śniadaniem i kolacją oraz prywatnym transportem.',
 includes: PACKAGE_INCLUDES.pl,
 excludes: PACKAGE_EXCLUDES.pl,
 seoIntro:
 'Dziesięć dni pozwala poznać Sri Lankę w komfortowym tempie, od terytorium lampartów w Wilpattu i świętego drzewa Bodhi w Anuradhapurze, przez Sigiriya, Kandy, most Nine Arch w Elli i długie dni na plaży na południowym wybrzeżu, aż po finał w Colombo. Ta prywatna wycieczka łączy dwa safari z dziką przyrodą, ajurwedyjską regenerację, wodospady w krainie herbaty i spokojny czas na plaży w Hikkaduwie z namorzynami rzeki Madu, wylęgarniami żółwi i symbolami stolicy, takimi jak świątynia Gangaramaya i Galle Face Green. Sundown Tours obejmuje dziewięć nocy zakwaterowania ze śniadaniem i kolacją w hotelach czterogwiazdkowych, transfery na lotnisko oraz anglojęzycznego kierowcę w prywatnym klimatyzowanym pojeździe. Opłaty za wstęp i lunch pozostają elastyczne, dzięki czemu sami kontrolują Państwo opcjonalne przystanki. Dodatkowe dni w porównaniu z planem tygodniowym oznaczają mniej jazdy na każdą atrakcję, miejsce na spontaniczne wizyty w ogrodach przypraw i wystarczająco wiele plażowych poranków, by naprawdę odpocząć, a nie tylko sfotografować ocean i jechać dalej.',
 highlights: [
 'Safari jeepem w Wilpattu i Minneriya oraz spotkania z dziką przyrodą w stylu Yali na południu',
 'Święte miejsca Anuradhapury, Lion Rock w Sigiriya i Świątynia Zęba Buddy w Kandy',
 'Most Nine Arch w Elli, fabryki herbaty, wodospady Ramboda i krajobrazy górskiego kraju',
 'Wydłużone pobyty na plażach Hikkaduwa i Mirissa z wizytami w ośrodkach ochrony żółwi',
 'Wycieczka po Colombo: Independence Square, Gangaramaya, Galle Face i targi Pettah',
 ],
 whoIsFor:
 'Najlepsza dla osób, które mają tydzień urlopu plus kilka dni zapasu i cenią głębię bardziej niż pośpiech, dla rodzin z nastolatkami, fotografów i powracających gości, którzy dodają do klasycznej trasy południowej dziedzictwo północy i centrum wyspy.',
 bestTimeNote:
 'Od grudnia do kwietnia najlepiej sprawdzają się plaże zachodniego i południowego wybrzeża oraz dostęp do Wilpattu. Od maja do września trasa sprawdza się dobrze, jeśli priorytetem jest Trójkąt Kulturowy i nie przeszkadzają Państwu okazjonalne popołudniowe deszcze w górach.',
 faq: [
 {
 q: 'Czym różni się dziesięciodniowa wycieczka od planów na 7 lub 8 dni?',
 a: 'Zyskują Państwo Wilpattu i Anuradhapurę na początku, dwie dodatkowe noce na plaży w okolicach Hikkaduwy i Mirissy oraz cały dzień zwiedzania Colombo na koniec, z mniejszą liczbą wielogodzinnych przejazdów skupionych w jednym dniu.',
 },
 {
 q: 'Czy wszystkie dziewięć noclegów jest wliczonych w cenę?',
 a: 'Tak, dziewięć nocy w hotelach czterogwiazdkowych ze śniadaniem i kolacją, prywatny pojazd, kierowca i transfery na lotnisko są wliczone. Bilety do parków, jeepy na safari, lunche i opcjonalne zabiegi ajurwedyjskie płaci się na miejscu.',
 },
 {
 q: 'Czy możemy zakończyć na lotnisku, a nie zwiedzać Colombo dziesiątego dnia?',
 a: 'Tak. Jeśli Państwa lot jest po południu, skracamy trasę po Colombo do najważniejszych punktów lub przewozimy Państwa bezpośrednio na lotnisko Bandaranaike. Prosimy podać godzinę lotu przy rezerwacji.',
 },
      {
        q: 'Jak zarezerwować bezpośrednio tę prywatną wycieczkę objazdową po Sri Lance na 10 dni?',
        a: 'Prosimy przesłać daty podróży, liczbę osób i preferowaną kategorię hotelu przez formularz rezerwacji, WhatsApp lub mailem. Nasz lokalny zespół odpowie jasną ceną i planem na miarę. Rezerwują Państwo bezpośrednio u nas, bez pośredników.',
      },
],
 days: [
 {
 title: 'Lotnisko / Hotel, Wilpattu',
 activities: [
 {
 type: 'Safari',
 title: 'Safari w Parku Narodowym Wilpattu',
 description:
 'Zwiedź największy park narodowy Sri Lanki podczas pięciogodzinnego safari terenowego 4x4. Wypatruj lampartów, niedźwiedzi wargaczy, słoni, jeleni, krokodyli i bogatego ptactwa.',
 },
 {
 type: 'Nocleg',
 title: 'Thimbiri Wewa Resort, Wilpattu',
 description: 'Nocleg w Thimbiri Wewa Resort Wilpattu (lub podobnym), ze śniadaniem i kolacją.',
 extra: ['Kolacja w cenie', 'Hotel wyższej klasy'],
 },
 ],
 },
 {
 title: 'Wilpattu, Anuradhapura, Sigiriya',
 activities: [
 {
 type: 'Wizyta religijna',
 title: 'Świątynia Sri Maha Bodhi',
 description: 'Odwiedź święty figowiec Sri Maha Bodhi w Anuradhapurze.',
 },
 {
 type: 'Wizyta historyczna',
 title: 'Ruwanweli Maha Seya',
 description: 'Zwiedź jedną z najświętszych buddyjskich stup Sri Lanki.',
 },
 {
 type: 'Malownicza wędrówka',
 title: 'Zachód słońca na Skale Pidurangala',
 description: 'Wejdź na Skałę Pidurangala, by zobaczyć zapierający dech zachód słońca.',
 },
 {
 type: 'Nocleg',
 title: 'Fresco Water Villa, Sigiriya',
 description: 'Nocleg w Fresco Water Villa (lub podobnym).',
 extra: ['Śniadanie i kolacja w cenie', 'Hotel czterogwiazdkowy'],
 },
 ],
 },
 {
 title: 'Trójkąt Kulturowy Sigiriya',
 activities: [
 {
 type: 'Obiekt UNESCO',
 title: 'Skalna Forteca Sigiriya',
 description: 'Wejdź na wpisaną na listę UNESCO Skalną Fortecę Sigiriya.',
 },
 {
 type: 'Doświadczenie wiejskie',
 title: 'Wycieczka do wioski Hiriwadunna',
 description: 'Poznaj autentyczne życie wiejskie Sri Lanki.',
 },
 {
 type: 'Safari',
 title: 'Safari w Minneriya',
 description: 'Skorzystaj z safari terenowego 4x4, znanego ze zgromadzeń słoni.',
 },
 {
 type: 'Wellness',
 title: 'Masaż ajurwedyjski',
 description: 'Zrelaksuj się przy tradycyjnym masażu z ziołowymi olejkami.',
 },
 {
 type: 'Nocleg',
 title: 'Fresco Water Villa, Sigiriya',
 description: 'Nocleg w Fresco Water Villa (lub podobnym).',
 extra: ['Śniadanie i kolacja w cenie', 'Hotel czterogwiazdkowy'],
 },
 ],
 },
 {
 title: 'Sigiriya, Kandy',
 activities: [
 {
 type: 'Wizyta kulturalna',
 title: 'Ogród przypraw w Matale',
 description: 'Odkryj słynne przyprawy i zioła Sri Lanki.',
 },
 {
 type: 'Obiekt UNESCO',
 title: 'Świątynia Zęba Buddy',
 description: 'Odwiedź najświętszą buddyjską świątynię Sri Lanki w Kandy.',
 },
 {
 type: 'Widowisko kulturalne',
 title: 'Widowisko taneczne w Kandy',
 description: 'Ciesz się tradycyjnymi kandyjskimi tańcami.',
 },
 {
 type: 'Nocleg',
 title: 'Hotel Topaz, Kandy',
 description: 'Nocleg w Hotelu Topaz (lub podobnym) w Kandy, ze śniadaniem i kolacją.',
 extra: ['Hotel czterogwiazdkowy (premium)', 'Prywatna łazienka', 'Śniadanie', 'Kolacja w cenie'],
 },
 ],
 },
 {
 title: 'Kandy, Nuwara Eliya, Ella',
 activities: [
 {
 type: 'Doświadczenie herbaciane',
 title: 'Fabryka herbaty Bluefield',
 description: 'Poznaj proces produkcji słynnej herbaty cejlońskiej.',
 },
 {
 type: 'Natura',
 title: 'Wodospad Ramboda',
 description: 'Odwiedź jeden z najwyższych wodospadów Sri Lanki.',
 },
 {
 type: 'Nocleg',
 title: 'Oak Ray Ella Gap Hotel',
 description: 'Nocleg w Oak Ray Ella Gap Hotel (lub podobnym), ze śniadaniem i kolacją.',
 extra: ['Hotel czterogwiazdkowy (premium)', 'Prywatna łazienka', 'Śniadanie', 'Kolacja w cenie'],
 },
 ],
 },
 {
 title: 'Ella, Hikkaduwa',
 activities: [
 {
 type: 'Atrakcja',
 title: 'Most Nine Arch',
 description: 'Odwiedź słynny kolonialny most kolejowy.',
 },
 {
 type: 'Dzika przyroda',
 title: 'Elephant Transit Home',
 description: 'Zobacz uratowane słoniątka.',
 },
 {
 type: 'Nocleg',
 title: 'Somerset Mirissa Hotel',
 description: 'Nocleg w Somerset Mirissa Hotel (lub podobnym), ze śniadaniem i kolacją.',
 extra: ['Hotel czterogwiazdkowy (premium)', 'Śniadanie', 'Prywatna łazienka', 'Kolacja'],
 },
 ],
 },
 {
 title: 'Plaża Hikkaduwa',
 activities: [
 {
 type: 'Relaks na plaży',
 title: 'Plaża Hikkaduwa',
 description: 'Odpocznij na złotych plażach i popływaj w Oceanie Indyjskim.',
 },
 {
 type: 'Nocleg',
 title: 'Somerset Mirissa Hotel',
 description: 'Nocleg w Somerset Mirissa Hotel (lub podobnym), ze śniadaniem i kolacją.',
 extra: ['Hotel czterogwiazdkowy (premium)', 'Śniadanie', 'Prywatna łazienka', 'Kolacja'],
 },
 ],
 },
 {
 title: 'Plaża Hikkaduwa',
 activities: [
 {
 type: 'Relaks na plaży',
 title: 'Plaża Hikkaduwa',
 description: 'Odpocznij na złotych plażach i popływaj w Oceanie Indyjskim.',
 },
 {
 type: 'Nocleg',
 title: 'Somerset Mirissa Hotel',
 description: 'Nocleg w Somerset Mirissa Hotel (lub podobnym), ze śniadaniem i kolacją.',
 extra: ['Hotel czterogwiazdkowy (premium)', 'Śniadanie', 'Prywatna łazienka', 'Kolacja'],
 },
 ],
 },
 {
 title: 'Atrakcje wodne w drodze do Kalutary',
 activities: [
 {
 type: 'Wycieczka z przewodnikiem',
 title: 'Pomnik Tsunami w Peraliya',
 description:
 'Pomnik Tsunami w Peraliya czci pamięć ofiar tsunami z 2004 roku, z górującą figurą Buddy jako symbolem pokoju i pamięci, blisko miejsca najgorszej katastrofy tsunami w historii Sri Lanki.',
 },
 {
 type: 'Ochrona dzikiej przyrody',
 title: 'Wizyta w wylęgarni żółwi w Koggali',
 description:
 'Odwiedź wylęgarnie i centrum ochrony żółwi w Koggali, gdzie chronione i przywracane do zdrowia są zagrożone żółwie morskie. Poznaj działania Sri Lanki na rzecz ochrony morskiej i zobacz małe żółwie w basenach wylęgowych.',
 },
 {
 type: 'Safari łodzią',
 title: 'Safari łodzią po rzece Madu',
 description:
 'Doświadcz malowniczego safari łodzią przez lasy namorzynowe i małe wyspy rzeki Madu. Odwiedź tradycyjne plantacje cynamonu i odkryj jeden z najpiękniejszych ekosystemów podmokłych Sri Lanki.',
 },
 {
 type: 'Nocleg',
 title: 'Kamili Beach Resort',
 description: 'Nocleg w Kamili Beach Resort (lub podobnym), ze śniadaniem i kolacją.',
 extra: ['Hotel czterogwiazdkowy (premium)', 'Prywatna łazienka', 'Śniadanie', 'Kolacja w cenie'],
 },
 ],
 },
 {
 title: 'Wyjazd z Colombo',
 activities: [
 {
 type: 'Wycieczka z przewodnikiem',
 title: 'Pomnik Tsunami w Peraliya',
 description:
 'Pomnik Tsunami w Peraliya czci pamięć ofiar tsunami z 2004 roku, z górującą figurą Buddy jako symbolem pokoju i pamięci, blisko miejsca najgorszej katastrofy tsunami w historii Sri Lanki.',
 },
 {
 type: 'Wycieczka z przewodnikiem',
 title: 'Independence Memorial Hall',
 description:
 'Independence Square w Colombo to historyczny zabytek wzniesiony na pamiątkę niepodległości Sri Lanki, z okazałą kolonialną architekturą, bujnymi ogrodami i spokojną atmosferą.',
 },
 {
 type: 'Wycieczka z przewodnikiem',
 title: 'Świątynia Gangaramaya',
 description:
 'Świątynia Gangaramaya w Colombo to piękna świątynia buddyjska łącząca architekturę syngaleską, tajską i chińską, z figurami, relikwiami i spokojnym otoczeniem nad jeziorem.',
 },
 {
 type: 'Wycieczka z przewodnikiem',
 title: 'Galle Face Green',
 description:
 'Galle Face Green w Colombo to malownicza nadmorska promenada, idealna na relaksujące spacery, wspaniałe zachody słońca i street food, z żywą atmosferą nad Oceanem Indyjskim.',
 },
 {
 type: 'Wycieczka z przewodnikiem',
 title: 'Rynek Pettah',
 description:
 'Colombo Fort Market to gwarne centrum handlowe z lokalnymi towarami, odzieżą, przyprawami i street foodem, pełne życia, w samym sercu miasta.',
 },
 {
 type: 'Wycieczka z przewodnikiem',
 title: 'Czerwony Meczet (Meczet Jami Ul Alfar)',
 description:
 'Meczet Jami Ul Alfar, znany jako Czerwony Meczet w Colombo, to ikoniczny zabytek o charakterystycznej architekturze w czerwieni i bieli, ukazujący bogate islamskie dziedzictwo Sri Lanki.',
 },
 ],
 },
 ],
 },
  ru: {
    title: 'Частный тур по Шри Ланке на 10 дней | Сафари, культура, горы и пляж',
    description:
      'Незабываемый частный тур по Шри Ланке на 10 дней с сафари в Вилпатту, Анурадхапурой, Сигирией, Канди, приключениями в Элле и отдыхом на южном побережье.',
    duration: '10 дней',
    persons: 'от 1 до 20 человек',
    tourType: 'Обзорный тур',
    overview:
      'Откройте для себя дикую природу, древние королевства, живописные горы и золотые пляжи Шри Ланки в этом идеально сбалансированном туре на 10 дней. Путешествие сочетает сафари, объекты ЮНЕСКО, горные пейзажи, чайные плантации, водопады и отдых на побережье, с проживанием с завтраком и ужином и частным транспортом.',
    includes: PACKAGE_INCLUDES.ru,
    excludes: PACKAGE_EXCLUDES.ru,
    seoIntro:
      'Десять дней позволяют изучить Шри Ланку в комфортном темпе от территории леопардов в Вилпатту и священного дерева Бодхи в Анурадхапуре через Сигирию, Канди, мост Девяти Арок в Элле и продолжительные пляжные дни на южном побережье до финала в Коломбо. Этот частный тур сочетает два сафари по дикой природе, аюрведический велнес, водопады в чайном крае и спокойное время на пляже Хиккадува с мангровыми зарослями реки Маду, инкубаториями для черепах и достопримечательностями столицы, такими как храм Гангарамая и Галле Фейс Грин. Sundown Tours включает девять ночей проживания с завтраком и ужином в отелях категории 4 звезды, трансферы из аэропорта и в аэропорт и англоговорящего шофёра в частном кондиционированном автомобиле. Входные билеты и обеды остаются гибкими, чтобы вы сами контролировали дополнительные остановки. Дополнительные дни по сравнению с недельным маршрутом означают меньше времени в дороге на каждую достопримечательность, место для спонтанных визитов в сады специй и достаточно пляжных утр, чтобы действительно отдохнуть, а не просто сфотографировать океан и поехать дальше.',
    highlights: [
      'Джип сафари в Вилпатту и Миннерия, а также дикая природа в стиле Яла на юге',
      'Священные места Анурадхапура, Львиная скала в Сигирии и Храм Зуба Будды в Канди',
      'Мост Девяти Арок в Элле, чайные фабрики, водопады Рамбода и пейзажи горной страны',
      'Продолжительное пребывание на пляжах Хиккадува и Мириссы с посещением центров охраны черепах',
      'Экскурсия по Коломбо: площадь Независимости, Гангарамая, Galle Face и рынки Петтах',
    ],
    whoIsFor:
      'Лучший вариант для путешественников с полной отпускной неделей плюс запасными днями, которые предпочитают глубину скорости: это семьи с подростками, фотографы и повторные гости, добавляющие к классическому южному маршруту наследие севера центральной части страны.',
    bestTimeNote:
      'С декабря по апрель подходит для пляжей западного и южного побережья и доступа к Вилпатту. С мая по сентябрь хорошо работает, если приоритетом является Культурный треугольник и вас не смущают периодические послеобеденные дожди в горах.',
    faq: [
      {
        q: 'Чем десятидневный тур отличается от ваших семидневного и восьмидневного маршрутов?',
        a: 'Вы получаете Вилпатту и Анурадхапуру в начале, две дополнительные пляжные ночи в районе Хиккадувы и Мириссы и полноценный день экскурсий по Коломбо в конце с меньшим количеством многочасовых переездов в один день.',
      },
      {
        q: 'Включены ли все девять ночей в отеле в стоимость?',
        a: 'Да, девять ночей в отелях категории 4 звезды с завтраком и ужином, частный автомобиль, водитель и трансферы из аэропорта и в аэропорт включены. Билеты в парки, джипы для сафари, обеды и дополнительные аюрведические процедуры оплачиваются на месте.',
      },
      {
        q: 'Можем ли мы закончить тур в аэропорту, а не осматривать Коломбо на десятый день?',
        a: 'Да. Если у вас дневной рейс, мы сокращаем экскурсию по Коломбо до самых важных остановок или отвезём вас прямо в аэропорт Бандаранаике сообщите нам время рейса при бронировании.',
      },
      {
        q: 'Как забронировать напрямую этот частный тур по Шри Ланке на 10 дней?',
        a: 'Отправьте даты поездки, число путешественников и желаемую категорию отелей через форму бронирования, WhatsApp или по электронной почте. Наша местная команда ответит с понятной ценой и маршрутом под вас. Вы бронируете напрямую у нас, без посредников.',
      },
],
    days: [
      {
        title: 'Из аэропорта или отеля в Вилпатту',
        activities: [
          {
            type: 'Сафари',
            title: 'Сафари в национальном парке Вилпатту',
            description:
              'Исследуйте крупнейший национальный парк Шри Ланки на пятичасовом сафари на джипе 4x4. Ищите леопардов, медведей губачей, слонов, оленей, крокодилов и разнообразных птиц.',
          },
          {
            type: 'Проживание',
            title: 'Thimbiri Wewa Resort, Вилпатту',
            description: 'Ночь в Thimbiri Wewa Resort Вилпатту (или подобном), с завтраком и ужином.',
            extra: ['Ужин включён', 'Отель 4 звезды'],
          },
        ],
      },
      {
        title: 'Вилпатту, Анурадхапура, Сигирия',
        activities: [
          {
            type: 'Религиозный визит',
            title: 'Храм Шри Маха Бодхи',
            description: 'Посетите священное дерево Шри Маха Бодхи в Анурадхапуре.',
          },
          {
            type: 'Исторический визит',
            title: 'Руванвели Маха Сея',
            description: 'Исследуйте один из самых священных буддийских памятников Шри Ланки.',
          },
          {
            type: 'Живописный поход',
            title: 'Закат на скале Пидурангала',
            description: 'Поднимитесь на скалу Пидурангала, чтобы увидеть захватывающий закат.',
          },
          {
            type: 'Проживание',
            title: 'Fresco Water Villa, Сигирия',
            description: 'Ночь в Fresco Water Villa (или подобном).',
            extra: ['Завтрак и ужин включены', 'Отель 4 звезды'],
          },
        ],
      },
      {
        title: 'Культурный треугольник Сигирии',
        activities: [
          {
            type: 'Объект ЮНЕСКО',
            title: 'Скальная крепость Сигирия',
            description: 'Поднимитесь на скальную крепость Сигирия, объект ЮНЕСКО.',
          },
          {
            type: 'Деревенский опыт',
            title: 'Экскурсия в деревню Хиривадунна',
            description: 'Познакомьтесь с подлинной сельской жизнью Шри Ланки.',
          },
          {
            type: 'Сафари',
            title: 'Сафари в Миннерии',
            description: 'Насладитесь сафари на джипе 4x4, известным скоплениями слонов.',
          },
          {
            type: 'Оздоровление',
            title: 'Аюрведический массаж',
            description: 'Расслабьтесь с традиционным массажем травяными маслами.',
          },
          {
            type: 'Проживание',
            title: 'Fresco Water Villa, Сигирия',
            description: 'Ночь в Fresco Water Villa (или подобном).',
            extra: ['Завтрак и ужин включены', 'Отель 4 звезды'],
          },
        ],
      },
      {
        title: 'Сигирия, Канди',
        activities: [
          {
            type: 'Культурный визит',
            title: 'Сад специй в Матале',
            description: 'Откройте для себя знаменитые специи и травы Шри Ланки.',
          },
          {
            type: 'Объект ЮНЕСКО',
            title: 'Храм Зуба Будды',
            description: 'Посетите самый священный буддийский храм Шри Ланки в Канди.',
          },
          {
            type: 'Культурное шоу',
            title: 'Танцевальное шоу в Канди',
            description: 'Насладитесь традиционными кандийскими танцами.',
          },
          {
            type: 'Проживание',
            title: 'Hotel Topaz, Канди',
            description: 'Ночь в отеле Topaz (или подобном) в Канди, с завтраком и ужином.',
            extra: ['Отель 4 звезды (Премиум)', 'Собственная ванная комната', 'Завтрак', 'Ужин включён'],
          },
        ],
      },
      {
        title: 'Канди, Нувара Элия, Элла',
        activities: [
          {
            type: 'Чайный опыт',
            title: 'Чайная фабрика Blue Field',
            description: 'Узнайте, как производится всемирно известный цейлонский чай.',
          },
          {
            type: 'Природа',
            title: 'Водопад Рамбода',
            description: 'Посетите один из самых высоких водопадов Шри Ланки.',
          },
          {
            type: 'Проживание',
            title: 'Oak Ray Элла Гэп Hotel',
            description: 'Ночь в Oak Ray Элла Гэп Hotel (или подобном), с завтраком и ужином.',
            extra: ['Отель 4 звезды (Премиум)', 'Собственная ванная комната', 'Завтрак', 'Ужин включён'],
          },
        ],
      },
      {
        title: 'Элла, Хиккадува',
        activities: [
          {
            type: 'Достопримечательность',
            title: 'Мост Девяти Арок',
            description: 'Посетите знаменитый железнодорожный мост колониальной эпохи.',
          },
          {
            type: 'Дикая природа',
            title: 'Elephant Transit Home',
            description: 'Понаблюдайте за спасёнными слонятами.',
          },
          {
            type: 'Проживание',
            title: 'Somerset Mirissa Hotel',
            description: 'Проживание в Somerset Mirissa Hotel (или подобном), с завтраком и ужином.',
            extra: ['Отель 4 звезды (Премиум)', 'Завтрак', 'Собственная ванная комната', 'Ужин'],
          },
        ],
      },
      {
        title: 'Пляж Хиккадувы',
        activities: [
          {
            type: 'Отдых на пляже',
            title: 'Пляж Хиккадувы',
            description: 'Отдохните на золотых пляжах и поплавайте в Индийском океане.',
          },
          {
            type: 'Проживание',
            title: 'Somerset Mirissa Hotel',
            description: 'Проживание в Somerset Mirissa Hotel (или подобном), с завтраком и ужином.',
            extra: ['Отель 4 звезды (Премиум)', 'Завтрак', 'Собственная ванная комната', 'Ужин'],
          },
        ],
      },
      {
        title: 'Пляж Хиккадувы',
        activities: [
          {
            type: 'Отдых на пляже',
            title: 'Пляж Хиккадувы',
            description: 'Отдохните на золотых пляжах и поплавайте в Индийском океане.',
          },
          {
            type: 'Проживание',
            title: 'Somerset Mirissa Hotel',
            description: 'Проживание в Somerset Mirissa Hotel (или подобном), с завтраком и ужином.',
            extra: ['Отель 4 звезды (Премиум)', 'Завтрак', 'Собственная ванная комната', 'Ужин'],
          },
        ],
      },
      {
        title: 'Водные развлечения на пути в Калутару',
        activities: [
          {
            type: 'Экскурсия с гидом',
            title: 'Мемориал цунами в Пералии',
            description:
              'Мемориал цунами в Пералии чтит память жертв цунами 2004 года: возвышающаяся статуя Будды символизирует мир и память рядом с местом самой страшной катастрофы цунами в истории Шри Ланки.',
          },
          {
            type: 'Охрана дикой природы',
            title: 'Посещение центра охраны черепах в Коггале',
            description:
              'Посетите инкубационную станцию и центр охраны черепах в Коггале, где находящиеся под угрозой морские черепахи получают защиту и реабилитацию. Узнайте о работе Шри Ланки по охране морской среды и понаблюдайте за детёнышами черепах в бассейнах инкубатора.',
          },
          {
            type: 'Сафари на лодке',
            title: 'Сафари на лодке по реке Маду',
            description:
              'Насладитесь живописным сафари на лодке через мангровые леса и небольшие острова реки Маду. Посетите традиционные плантации корицы и исследуйте одну из самых красивых заболоченных экосистем Шри Ланки.',
          },
          {
            type: 'Проживание',
            title: 'Kamili Beach Resort',
            description: 'Ночь в Kamili Beach Resort (или подобном), с завтраком и ужином.',
            extra: ['Отель 4 звезды (Премиум)', 'Собственная ванная комната', 'Завтрак', 'Ужин включён'],
          },
        ],
      },
      {
        title: 'Отъезд из Коломбо',
        activities: [
          {
            type: 'Экскурсия с гидом',
            title: 'Мемориал цунами в Пералии',
            description:
              'Мемориал цунами в Пералии чтит память жертв цунами 2004 года: возвышающаяся статуя Будды символизирует мир и память рядом с местом самой страшной катастрофы цунами в истории Шри Ланки.',
          },
          {
            type: 'Экскурсия с гидом',
            title: 'Мемориальный зал Независимости',
            description:
              'Площадь Независимости в Коломбо это исторический памятник, построенный в честь независимости Шри Ланки, с величественной колониальной архитектурой, пышными садами и умиротворяющей атмосферой.',
          },
          {
            type: 'Экскурсия с гидом',
            title: 'Храм Гангарамая',
            description:
              'Храм Гангарамая в Коломбо это прекрасный буддийский храм, сочетающий ланкийскую, тайскую и китайскую архитектуру, со статуями, реликвиями и спокойной обстановкой у озера.',
          },
          {
            type: 'Экскурсия с гидом',
            title: 'Галле Фейс Грин',
            description:
              'Галле Фейс Грин в Коломбо это живописная набережная, идеальная для неспешных прогулок, потрясающих закатов и уличной еды, с оживлённой атмосферой на берегу Индийского океана.',
          },
          {
            type: 'Экскурсия с гидом',
            title: 'Рынок Петтах',
            description:
              'Рынок Коломбо Форт это оживлённый рынок с местными товарами, одеждой, специями и уличной едой, предлагающий яркий шопинг в самом сердце города.',
          },
          {
            type: 'Экскурсия с гидом',
            title: 'Красная мечеть (мечеть Джами уль Альфар)',
            description:
              'Мечеть Джами уль Альфар, известная как Красная мечеть Коломбо, знаковая достопримечательность с яркой красно белой архитектурой, раскрывающая богатое исламское наследие Шри Ланки.',
          },
        ],
      },
    ],
  },
  nl: {
    title: 'Privérondreis van 10 dagen door Sri Lanka | Safari, cultuur, heuvelland en strand',
    description:
      'Een onvergetelijke privérondreis van 10 dagen door Sri Lanka, met safari in Wilpattu, Anuradhapura, Sigiriya, Kandy, avonturen in Ella en een ontspannen verblijf aan de zuidkust.',
    duration: '10 dagen',
    persons: '1 tot 20 personen',
    tourType: 'Rondreis',
    overview:
      'Ontdek de wilde dieren, de oude koninkrijken, de groene bergen en de gouden stranden van Sri Lanka in één evenwichtige reis van 10 dagen. Deze rondreis combineert safari, UNESCO werelderfgoed, landschappen in het heuvelland, theeplantages, watervallen en ontspannen tijd aan de kust, met verblijf inclusief ontbijt en avondeten en privévervoer.',
    includes: PACKAGE_INCLUDES.nl,
    excludes: PACKAGE_EXCLUDES.nl,
    seoIntro:
      'Tien dagen geven u de ruimte om Sri Lanka op een rustig tempo te beleven, van het luipaardengebied in Wilpattu en de heilige Sri Maha Bodhi in Anuradhapura, via Sigiriya, Kandy en de Nine Arch Bridge in Ella, langs lange stranddagen aan de zuidkust, tot een afsluiting in Colombo. Deze privérondreis combineert safari in twee wildparken, ayurvedische ontspanning, watervallen in het theegebied en rustige tijd op het strand van Hikkaduwa met de mangrovebossen van de Madurivier, opvang voor schildpadden en bezienswaardigheden in de hoofdstad, zoals de tempel Gangaramaya en Galle Face Green. Sundown Tours verzorgt negen nachten halfpension in verblijven met 4 sterren, het ophalen en terugbrengen op de luchthaven en een Engelstalige chauffeur in een privévoertuig met airconditioning. Toegangsprijzen en de lunch blijven flexibel, zodat u zelf kiest welke optionele stops u maakt. De extra dagen, vergeleken met een reis van een week, betekenen minder rijtijd per hoogtepunt, ruimte voor een spontaan bezoek aan een specerijentuin en genoeg ochtenden aan het strand om echt uit te rusten, in plaats van alleen de oceaan te fotograferen en weer verder te reizen.',
    highlights: [
      'Jeepsafari in Wilpattu en Minneriya, met kans op luipaarden en olifanten',
      'Heilige plaatsen van Anuradhapura, Leeuwenrots van Sigiriya en de Tempel van de Tand in Kandy',
      'Nine Arch Bridge in Ella, theefabrieken, Ramboda Falls en het landschap van het heuvelland',
      'Langere strandverblijven in Hikkaduwa en Mirissa, met bezoeken aan opvang voor schildpadden',
      'Stadsrondrit door Colombo, met het Onafhankelijkheidsplein, de tempel Gangaramaya, Galle Face Green en de markten van Pettah',
    ],
    whoIsFor:
      'Het meest geschikt voor reizigers met meer dan een week de tijd die liever diepgang zoeken dan een hoog tempo, zoals gezinnen met tieners, fotografen en terugkerende bezoekers die het erfgoed van het noordelijke midden van het eiland aan de klassieke route door het zuiden willen toevoegen.',
    bestTimeNote:
      'December tot april past bij de stranden van de westkust en de zuidkust en bij de toegang tot Wilpattu. Mei tot september werkt goed als de Culturele Driehoek voor u vooropstaat en een enkele middagbui in het heuvelland geen probleem is.',
    faq: [
      {
        q: 'Hoe verschilt de reis van 10 dagen van de reizen van 7 of 8 dagen?',
        a: 'U krijgt er Wilpattu en Anuradhapura bij aan het begin, twee extra strandnachten rond Hikkaduwa en Mirissa en een volle dag bezienswaardigheden in Colombo aan het einde, met minder ritten van meerdere uren op één dag.',
      },
      {
        q: 'Zitten alle negen hotelovernachtingen in de prijs?',
        a: 'Ja. Negen nachten in hotels met 4 sterren inclusief ontbijt en avondeten, het privévoertuig, de chauffeur en het ophalen en terugbrengen op de luchthaven zijn inbegrepen. Toegangskaarten voor de parken, safarijeeps, de lunch en optionele ayurvedische behandelingen betaalt u ter plaatse.',
      },
      {
        q: 'Kunt u de reis op de luchthaven afsluiten in plaats van op dag 10 Colombo te bezichtigen?',
        a: 'Ja. Bij een middagvlucht maken wij de rondrit door Colombo korter en beperken wij die tot de stops die u wilt zien, of wij brengen u rechtstreeks naar Bandaranaike International Airport. Geef bij de boeking uw vluchttijd door.',
      },
      {
        q: 'Hoe boek ik deze privérondreis van 10 dagen door Sri Lanka rechtstreeks?',
        a: 'Stuur uw reisdata, groepsgrootte en gewenste hotelcategorie via het boekingsformulier, WhatsApp of per mail. Ons lokale team antwoordt met een duidelijke prijs en een plan op maat. U boekt rechtstreeks bij ons, zonder tussenpersonen.',
      },
],
    days: [
      {
        title: 'Luchthaven of hotel naar Wilpattu',
        activities: [
          {
            type: 'Safari',
            title: 'Safari in Nationaal Park Wilpattu',
            description:
              'Verken het grootste nationale park van Sri Lanka tijdens een jeepsafari van 5 uur in een 4x4. Onderweg kunt u luipaarden, lippenberen, olifanten, herten, krokodillen en een gevarieerde vogelwereld zien.',
          },
          {
            type: 'Overnachting',
            title: 'Thimbiri Wewa Resort Wilpattu',
            description:
              'Overnachting in Thimbiri Wewa Resort Wilpattu of een vergelijkbaar hotel, inclusief ontbijt en avondeten.',
            extra: ['Avondeten inbegrepen', 'Sterrenhotel'],
          },
        ],
      },
      {
        title: 'Wilpattu, Anuradhapura en Sigiriya',
        activities: [
          {
            type: 'Religieus bezoek',
            title: 'Tempel Sri Maha Bodhi',
            description: 'Bezoek de heilige boom Sri Maha Bodhi in Anuradhapura.',
          },
          {
            type: 'Historisch bezoek',
            title: 'Ruwanweli Maha Seya',
            description: 'Verken een van de heiligste boeddhistische monumenten van Sri Lanka.',
          },
          {
            type: 'Panoramawandeling',
            title: 'Zonsondergang bij Pidurangala Rock',
            description: 'Beklim Pidurangala Rock voor een adembenemend uitzicht bij zonsondergang.',
          },
          {
            type: 'Overnachting',
            title: 'Fresco Water Villa Sigiriya',
            description: 'Overnachting in Fresco Water Villa of een vergelijkbaar hotel.',
            extra: ['Ontbijt en avondeten inbegrepen', 'Hotel met 4 sterren'],
          },
        ],
      },
      {
        title: 'Culturele Driehoek van Sigiriya',
        activities: [
          {
            type: 'UNESCO werelderfgoed',
            title: 'Leeuwenrots van Sigiriya',
            description: 'Beklim de rotsvesting van Sigiriya, die op de lijst van UNESCO staat.',
          },
          {
            type: 'Dorpsbeleving',
            title: 'Dorpsbezoek Hiriwadunna',
            description: 'Ervaar het echte dorpsleven op het Sri Lankaanse platteland.',
          },
          {
            type: 'Safari',
            title: 'Safari in Minneriya',
            description:
              'Geniet van een jeepsafari in een 4x4, bekend om de grote groepen olifanten die er samenkomen.',
          },
          {
            type: 'Ontspanning',
            title: 'Ayurvedamassage',
            description: 'Ontspan met een traditionele massage met kruidenolie.',
          },
          {
            type: 'Overnachting',
            title: 'Fresco Water Villa Sigiriya',
            description: 'Overnachting in Fresco Water Villa of een vergelijkbaar hotel.',
            extra: ['Ontbijt en avondeten inbegrepen', 'Hotel met 4 sterren'],
          },
        ],
      },
      {
        title: 'Sigiriya en Kandy',
        activities: [
          {
            type: 'Cultuurbezoek',
            title: 'Specerijentuin van Matale',
            description: 'Ontdek de beroemde specerijen en kruiden van Sri Lanka.',
          },
          {
            type: 'UNESCO werelderfgoed',
            title: 'Tempel van de Tand',
            description: 'Bezoek de heiligste boeddhistische tempel van Sri Lanka, in Kandy.',
          },
          {
            type: 'Cultuurshow',
            title: 'Culturele dansshow van Kandy',
            description: 'Geniet van traditionele dansvoorstellingen uit Kandy.',
          },
          {
            type: 'Overnachting',
            title: 'Hotel Topaz Kandy',
            description:
              'Overnachting in Hotel Topaz of een vergelijkbaar hotel in Kandy, inclusief ontbijt en avondeten.',
            extra: ['Hotel met 4 sterren (premium)', 'Eigen badkamer', 'Ontbijt', 'Avondeten inbegrepen'],
          },
        ],
      },
      {
        title: 'Kandy, Nuwara Eliya en Ella',
        activities: [
          {
            type: 'Theebeleving',
            title: 'Theefabriek Bluefield',
            description: 'Leer hoe de wereldberoemde Ceylonthee wordt gemaakt.',
          },
          {
            type: 'Natuur',
            title: 'Ramboda Falls',
            description: 'Bezoek een van de hoogste watervallen van Sri Lanka.',
          },
          {
            type: 'Overnachting',
            title: 'Oak Ray Ella Gap Hotel',
            description:
              'Overnachting in het Oak Ray Ella Gap Hotel of een vergelijkbaar hotel, inclusief ontbijt en avondeten.',
            extra: ['Hotel met 4 sterren (premium)', 'Eigen badkamer', 'Ontbijt', 'Avondeten inbegrepen'],
          },
        ],
      },
      {
        title: 'Ella en Hikkaduwa',
        activities: [
          {
            type: 'Bezienswaardigheid',
            title: 'Nine Arch Bridge',
            description: 'Bezoek de beroemde spoorbrug uit de koloniale tijd.',
          },
          {
            type: 'Dieren',
            title: 'Udawalawe Elephant Transit Home',
            description: 'Bekijk geredde olifantjes.',
          },
          {
            type: 'Overnachting',
            title: 'Somerset Mirissa Hotel',
            description:
              'Overnachting in het Somerset Mirissa Hotel of een vergelijkbaar hotel, inclusief ontbijt en avondeten.',
            extra: ['Hotel met 4 sterren (premium)', 'Ontbijt', 'Eigen badkamer', 'Diner'],
          },
        ],
      },
      {
        title: 'Strand van Hikkaduwa',
        activities: [
          {
            type: 'Strandontspanning',
            title: 'Strand van Hikkaduwa',
            description: 'Ontspan op gouden stranden en zwem in de Indische Oceaan.',
          },
          {
            type: 'Overnachting',
            title: 'Somerset Mirissa Hotel',
            description:
              'Overnachting in het Somerset Mirissa Hotel of een vergelijkbaar hotel, inclusief ontbijt en avondeten.',
            extra: ['Hotel met 4 sterren (premium)', 'Ontbijt', 'Eigen badkamer', 'Diner'],
          },
        ],
      },
      {
        title: 'Strand van Hikkaduwa',
        activities: [
          {
            type: 'Strandontspanning',
            title: 'Strand van Hikkaduwa',
            description: 'Ontspan op gouden stranden en zwem in de Indische Oceaan.',
          },
          {
            type: 'Overnachting',
            title: 'Somerset Mirissa Hotel',
            description:
              'Overnachting in het Somerset Mirissa Hotel of een vergelijkbaar hotel, inclusief ontbijt en avondeten.',
            extra: ['Hotel met 4 sterren (premium)', 'Ontbijt', 'Eigen badkamer', 'Diner'],
          },
        ],
      },
      {
        title: 'Wateractiviteiten naar Kalutara',
        activities: [
          {
            type: 'Rondleiding',
            title: 'Tsunamimonument van Peraliya',
            description:
              'Het tsunamimonument van Peraliya eert de slachtoffers van de tsunami van 2004. Een hoog boeddhabeeld staat er als symbool van vrede en herinnering, dicht bij de plek van de zwaarste tsunamiramp van Sri Lanka.',
          },
          {
            type: 'Natuurbescherming',
            title: 'Bezoek aan de schildpaddenopvang van Koggala',
            description:
              'Bezoek de schildpaddenopvang en het beschermingscentrum van Koggala, waar bedreigde zeeschildpadden worden beschermd en opgevangen. U leert hoe Sri Lanka het zeeleven beschermt, ziet jonge schildpadden in de bassins en hoort hoe geredde schildpadden weer worden vrijgelaten in de Indische Oceaan.',
          },
          {
            type: 'Bootsafari',
            title: 'Bootsafari op de Madurivier',
            description:
              'Maak een bootsafari door de mangrovebossen en de kleine eilanden van de Madurivier. U bezoekt traditionele kaneelplantages en een van de mooiste waterrijke gebieden van Sri Lanka.',
          },
          {
            type: 'Overnachting',
            title: 'Kamili Beach Resort',
            description:
              'Overnachting in het Kamili Beach Resort of een vergelijkbaar hotel, inclusief ontbijt en avondeten.',
            extra: ['Hotel met 4 sterren (premium)', 'Eigen badkamer', 'Ontbijt', 'Avondeten inbegrepen'],
          },
        ],
      },
      {
        title: 'Vertrek vanuit Colombo',
        activities: [
          {
            type: 'Rondleiding',
            title: 'Tsunamimonument van Peraliya',
            description:
              'Het tsunamimonument van Peraliya eert de slachtoffers van de tsunami van 2004. Een hoog boeddhabeeld staat er als symbool van vrede en herinnering, dicht bij de plek van de zwaarste tsunamiramp van Sri Lanka.',
          },
          {
            type: 'Rondleiding',
            title: 'Onafhankelijkheidsplein',
            description:
              'Het Onafhankelijkheidsplein in Colombo is een historisch monument, gebouwd ter herinnering aan de onafhankelijkheid van Sri Lanka, met statige koloniale architectuur, weelderige tuinen en een rustige sfeer voor bezoekers.',
          },
          {
            type: 'Rondleiding',
            title: 'Tempel Gangaramaya',
            description:
              'De tempel Gangaramaya in Colombo is een mooie boeddhistische tempel die architectuur uit Sri Lanka, Thailand en China samenbrengt, met beelden, relikwieën en een rustige ligging aan het meer.',
          },
          {
            type: 'Rondleiding',
            title: 'Galle Face Green',
            description:
              'Galle Face Green in Colombo is een zeepromenade, ideaal voor een rustige wandeling, een mooie zonsondergang en eetkraampjes, met een levendige sfeer aan de Indische Oceaan.',
          },
          {
            type: 'Rondleiding',
            title: 'Markt van Pettah',
            description:
              'De markt van Pettah in Colombo is een drukke markt met lokale waren, kleding, specerijen en eetkraampjes, midden in de stad.',
          },
          {
            type: 'Rondleiding',
            title: 'Rode Moskee (Jami Ul Alfar Mosque)',
            description:
              'De Jami Ul Alfar Mosque, ook de Rode Moskee van Colombo genoemd, is een herkenningspunt met opvallende rode en witte architectuur en biedt een blik op het rijke islamitische erfgoed van Sri Lanka.',
          },
        ],
      },
    ],
  },

  ja: {
    title: '10日間 スリランカ貸切ツアー | サファリ、文化、高原地帯、ビーチ',
    description: 'ウィルパットゥのサファリ、アヌラーダプラ、シーギリヤ、キャンディ、エッラでの冒険、南海岸のビーチ滞在を巡る、忘れられない10日間のスリランカ貸切ツアーです。',
    duration: '10日間',
    persons: '1名から20名',
    tourType: '周遊ツアー',
    overview:
      'スリランカの野生動物、古代の王国、美しい山々、黄金のビーチを、バランスのよい10日間の旅で味わいます。\n\nこのツアーは、サファリ、ユネスコ世界遺産、高原地帯の景色、茶畑、滝、海岸でのくつろぎを組み合わせ、2食付きの宿泊と専用車が含まれます。',
    includes: PACKAGE_INCLUDES.ja,
    excludes: PACKAGE_EXCLUDES.ja,
    seoIntro:
      '10日間あれば、スリランカを人間らしいペースで味わえます。ウィルパットゥのヒョウの生息地とアヌラーダプラの聖なる菩提樹から、シーギリヤ、キャンディ、エッラのナインアーチブリッジ、延長した南海岸のビーチの日々を経て、最後はコロンボの街歩きで締めくくります。2回の野生動物のサファリ、アーユルヴェーダ、高原の滝、ヒッカドゥワのゆったりしたビーチの時間に、マドゥ川のマングローブ、ウミガメの孵化場、ガンガラーマ寺院やゴール・フェイス・グリーンなど首都の名所を組み合わせた貸切周遊です。Sundown Toursの料金には、2食付きの4つ星ホテルでの9泊、空港送迎、エアコン付き専用車と英語を話すドライバーが含まれます。入場料と昼食は含まれず、立ち寄り先を自由に選べます。1週間の行程より日数が多い分、見どころごとの運転が短く、スパイスガーデンへの気ままな立ち寄りも可能で、ビーチの朝は、写真を撮って去るだけでなく、本当にくつろげる時間があります。',
    highlights: [
      'ウィルパットゥとミンネリヤのジープサファリ、南部のヤーラのような野生動物',
      'アヌラーダプラの聖地、シーギリヤ・ロック、キャンディの仏歯寺',
      'エッラのナインアーチブリッジ、紅茶工場、ランボダの滝、高原地帯の景色',
      'ヒッカドゥワとミリッサでの長めのビーチ滞在と、ウミガメの保護施設の見学',
      'コロンボの市内観光：独立記念広場、ガンガラーマ寺院、ゴール・フェイス、ペター・マーケット',
    ],
    whoIsFor:
      'ゆとりのある休暇を取り、スピードより深さを求める方に最適です。10代のお子様連れのご家族、写真家、定番の南部ルートに北中部の遺跡を加えたいリピーターに向いています。',
    bestTimeNote:
      '12月から4月は、西海岸と南海岸のビーチ、ウィルパットゥへのアクセスに向いています。5月から9月は、文化三角地帯を重視し、高原地帯の午後の小雨が気にならない方に向いています。',
    faq: [
      {
        q: '10日間のツアーは、7日間や8日間の行程と何が違いますか？',
        a: '最初にウィルパットゥとアヌラーダプラが加わり、ヒッカドゥワとミリッサ周辺のビーチ泊が2泊増え、最後にコロンボの観光の1日が付きます。1日に長時間の移動を詰め込むことが少なくなります。',
      },
      {
        q: '9泊のホテルは、すべて料金に含まれますか？',
        a: 'はい。4つ星ホテルの2食付き9泊、専用車、ドライバー、空港送迎が含まれます。公園の入場券、サファリジープ、昼食、オプションのアーユルヴェーダの施術は、現地でお支払いください。',
      },
      {
        q: '10日目にコロンボを観光せず、空港で終わることはできますか？',
        a: 'はい。午後のフライトの場合は、コロンボの観光を、必見の場所だけに短縮するか、バンダラナイケ国際空港へ直接お送りします。ご予約の際に、フライトの時間をお知らせください。',
      },
      {
        q: 'この10日間のスリランカ貸切ツアーを、直接予約するにはどうすればよいですか？',
        a: '予約フォーム、WhatsApp、メールで、旅行日程、人数、ご希望のホテルのクラスをお送りください。現地チームが、明確な料金とオーダーメイドのプランをお返事します。仲介業者なしで、当社に直接ご予約いただけます。',
      },
    ],
    days: [
      {
        title: '空港またはホテルからウィルパットゥへ',
        activities: [
          {
            type: 'サファリ',
            title: 'ウィルパットゥ国立公園のサファリ',
            description:
              'スリランカ最大の国立公園を、5時間の4x4ジープサファリで巡ります。ヒョウ、ナマケグマ、ゾウ、シカ、ワニ、多彩な野鳥を探します。',
          },
          {
            type: '宿泊',
            title: 'ティンビリ・ウェワ・リゾート（ウィルパットゥ）',
            description:
              'ティンビリ・ウェワ・リゾート・ウィルパットゥ（または同等のホテル）に宿泊。2食付き。',
            extra: ['夕食付き', '星付きホテル'],
          },
        ],
      },
      {
        title: 'ウィルパットゥ、アヌラーダプラ、シーギリヤ',
        activities: [
          {
            type: '宗教施設の訪問',
            title: 'スリ・マハー菩提樹寺院',
            description:
              'アヌラーダプラの聖なる菩提樹、スリ・マハー菩提樹を訪ねます。',
          },
          {
            type: '歴史的な訪問',
            title: 'ルワンウェリ・サーヤ大塔',
            description:
              'スリランカで最も神聖な仏教の遺跡の一つを見学します。',
          },
          {
            type: '景色を楽しむハイキング',
            title: 'ピドゥランガラ・ロックの夕日',
            description:
              'ピドゥランガラ・ロックに登り、息をのむ夕日を眺めます。',
          },
          {
            type: '宿泊',
            title: 'フレスコ・ウォーター・ヴィラ（シーギリヤ）',
            description:
              'フレスコ・ウォーター・ヴィラ（または同等のホテル）に宿泊。',
            extra: ['朝食と夕食付き', '4つ星ホテル'],
          },
        ],
      },
      {
        title: 'シーギリヤと文化三角地帯',
        activities: [
          {
            type: 'ユネスコ世界遺産',
            title: 'シーギリヤ・ロック',
            description:
              'ユネスコ世界遺産のシーギリヤ・ロックの要塞に登ります。',
          },
          {
            type: '村の体験',
            title: 'ヒリワドゥンナ村のツアー',
            description:
              'スリランカの素朴な村の暮らしを体験します。',
          },
          {
            type: 'サファリ',
            title: 'ミンネリヤのサファリ',
            description:
              'ゾウの群れで有名な、4x4ジープのサファリを楽しみます。',
          },
          {
            type: 'ウェルネス',
            title: 'アーユルヴェーダ・マッサージ',
            description:
              '薬草のオイルを使った伝統的なマッサージで、体をほぐします。',
          },
          {
            type: '宿泊',
            title: 'フレスコ・ウォーター・ヴィラ（シーギリヤ）',
            description:
              'フレスコ・ウォーター・ヴィラ（または同等のホテル）に宿泊。',
            extra: ['朝食と夕食付き', '4つ星ホテル'],
          },
        ],
      },
      {
        title: 'シーギリヤからキャンディへ',
        activities: [
          {
            type: '文化的な訪問',
            title: 'マータレのスパイスガーデン',
            description:
              'スリランカの有名なスパイスとハーブを知ります。',
          },
          {
            type: 'ユネスコ世界遺産',
            title: '仏歯寺',
            description:
              'キャンディにある、スリランカで最も神聖な仏教寺院を訪ねます。',
          },
          {
            type: '文化ショー',
            title: 'キャンディの文化舞踊ショー',
            description:
              '伝統的なキャンディ舞踊を楽しみます。',
          },
          {
            type: '宿泊',
            title: 'ホテル・トパーズ（キャンディ）',
            description:
              'キャンディのホテル・トパーズ（または同等のホテル）に宿泊。2食付き。',
            extra: ['4つ星ホテル（プレミアム）', '専用バスルーム', '朝食', '夕食付き'],
          },
        ],
      },
      {
        title: 'キャンディ、ヌワラエリヤ、エッラ',
        activities: [
          {
            type: '紅茶の体験',
            title: 'ブルーフィールド紅茶工場',
            description:
              '世界的に有名なセイロンティーが作られる様子を学びます。',
          },
          {
            type: '自然',
            title: 'ランボダの滝',
            description:
              'スリランカで最も高い滝の一つを訪ねます。',
          },
          {
            type: '宿泊',
            title: 'オーク・レイ・エッラ・ギャップ・ホテル（または同等のホテル）、2食付き',
            description:
              'オーク・レイ・エッラ・ギャップ・ホテル（または同等のホテル）に宿泊。2食付き。',
            extra: ['4つ星ホテル（プレミアム）', '専用バスルーム', '朝食', '夕食付き'],
          },
        ],
      },
      {
        title: 'エッラからヒッカドゥワへ',
        activities: [
          {
            type: '名所',
            title: 'ナインアーチブリッジ',
            description:
              '植民地時代の有名な鉄道橋を訪ねます。',
          },
          {
            type: '野生動物',
            title: 'エレファント・トランジット・ホーム',
            description:
              '保護された子ゾウを観察します。',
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
        title: 'ヒッカドゥワ・ビーチ',
        activities: [
          {
            type: 'ビーチでのくつろぎ',
            title: 'ヒッカドゥワ・ビーチ',
            description:
              '黄金のビーチでくつろぎ、インド洋で泳ぎます。',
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
        title: 'ヒッカドゥワ・ビーチ',
        activities: [
          {
            type: 'ビーチでのくつろぎ',
            title: 'ヒッカドゥワ・ビーチ',
            description:
              '黄金のビーチでくつろぎ、インド洋で泳ぎます。',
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
        title: 'ウォーターアクティビティとカルタラへ',
        activities: [
          {
            type: 'ガイド付きツアー',
            title: 'ペラリヤ津波記念碑',
            description:
              '2004年の津波の犠牲者を追悼する記念碑です。スリランカで最大の津波災害が起きた場所の近くに、平和と追悼を象徴する大きな仏像が立っています。',
          },
          {
            type: '野生動物の保護',
            title: 'コッガラのウミガメ孵化場の見学',
            description:
              '絶滅危惧種のウミガメを保護し、回復させる、コッガラのウミガメ孵化場と保護センターを訪ねます。スリランカの海洋保護の取り組みを学び、孵化場のプールで子ガメを観察し、保護されたウミガメがインド洋へ戻される様子を知ります。',
          },
          {
            type: 'ボートサファリ',
            title: 'マドゥ川のボートサファリ',
            description:
              'マドゥ川のマングローブの森と小さな島々を、ボートで巡ります。伝統的なシナモン農園を訪ね、スリランカで最も美しい湿地の生態系の一つを探検します。',
          },
          {
            type: '宿泊',
            title: 'カミリ・ビーチ・リゾート（または同等のホテル）、2食付き',
            description:
              'カミリ・ビーチ・リゾート（または同等のホテル）に宿泊。2食付き。',
            extra: ['4つ星ホテル（プレミアム）', '専用バスルーム', '朝食', '夕食付き'],
          },
        ],
      },
      {
        title: 'コロンボから出発',
        activities: [
          {
            type: 'ガイド付きツアー',
            title: 'ペラリヤ津波記念碑',
            description:
              '2004年の津波の犠牲者を追悼する記念碑です。スリランカで最大の津波災害が起きた場所の近くに、平和と追悼を象徴する大きな仏像が立っています。',
          },
          {
            type: 'ガイド付きツアー',
            title: '独立記念館',
            description:
              'コロンボの独立記念広場は、スリランカの独立を記念して造られた歴史的な名所です。壮麗な植民地時代の建築と、緑の庭園、穏やかな雰囲気があります。',
          },
          {
            type: 'ガイド付きツアー',
            title: 'ガンガラーマ寺院',
            description:
              'コロンボのガンガラーマ寺院は、スリランカ、タイ、中国の建築様式が混ざる美しい仏教寺院です。仏像や聖遺物があり、湖畔の静かな環境にあります。',
          },
          {
            type: 'ガイド付きツアー',
            title: 'ゴール・フェイス・グリーン',
            description:
              'コロンボの、海沿いの景色のよい遊歩道です。散歩、夕日、屋台の食べ歩きを楽しめ、インド洋のそばの活気ある雰囲気があります。',
          },
          {
            type: 'ガイド付きツアー',
            title: 'ペター・マーケット',
            description:
              'コロンボ・フォートのマーケットは、地元の品物、衣料品、スパイス、屋台料理が並ぶ、にぎやかな中心地です。街の中心で、活気ある買い物を体験できます。',
          },
          {
            type: 'ガイド付きツアー',
            title: '赤いモスク（ジャミ・ウル・アルファー・モスク）',
            description:
              'コロンボの赤いモスクと呼ばれるジャミ・ウル・アルファー・モスクは、赤と白の目を引く建築で、スリランカのイスラム文化の豊かさを伝える名所です。',
          },
        ],
      },
    ],
  },
  zh: {
    title: '10天斯里蘭卡專屬包車之旅｜野生動物、文化、高地與海灘',
    description: '難忘的10天斯里蘭卡專屬包車行程，涵蓋威爾帕圖野生動物遊、阿努拉德普勒、錫吉里耶、康提、艾拉冒險，以及輕鬆的南部海灘住宿。',
    duration: '10天',
    persons: '1至20位',
    tourType: '環島行程',
    overview:
      '在一趟均衡規劃的10天旅程中，探索斯里蘭卡的野生動物、古老王國、風景山岳與金色海灘。這趟行程結合野生動物遊、聯合國教科文組織世界遺產、高地風光、茶園、瀑布與悠閒的海岸體驗，提供含早餐與晚餐的住宿與專屬交通。',
    includes: PACKAGE_INCLUDES.zh,
    excludes: PACKAGE_EXCLUDES.zh,
    seoIntro:
      '十天的行程讓您以適合人的步調體驗斯里蘭卡：從威爾帕圖的豹之國度與阿努拉德普勒的神聖菩提樹，經過錫吉里耶、康提、艾拉九孔橋與延長的南部海岸海灘日，最後以可倫坡城市之旅作結。這趟專屬環島行程包含兩次野生動物遊、阿育吠陀養生、茶鄉瀑布，以及希卡杜瓦悠閒海灘時光，還有馬杜河紅樹林、海龜孵化場，以及甘嘉拉瑪亞寺與加勒費斯綠地等首都地標。Sundown Tours包含9晚含早餐與晚餐的4星級飯店住宿、機場接送，以及乘坐有空調專屬車輛的英語司機。門票與午餐保持彈性，讓您自行決定是否加入選擇性景點。比一週行程多出的幾天，代表每個亮點的車程更短，也有餘裕臨時加入香料園參觀，並有足夠的海灘早晨讓您真正放鬆，而不是只拍幾張海景就離開。',
    highlights: [
      '威爾帕圖與明尼里亞吉普車野生動物遊，加上南部的亞拉式野生動物體驗',
      '阿努拉德普勒聖地、錫吉里耶獅子岩與康提佛牙寺',
      '艾拉九孔橋、茶廠、藍博達瀑布與高地風光',
      '延長的希卡杜瓦與米瑞莎海灘住宿，並參觀海龜保育場',
      '可倫坡城市之旅：獨立廣場、甘嘉拉瑪亞寺、加勒費斯綠地與彼得市集',
    ],
    whoIsFor: '最適合有完整一週假期外加緩衝天數、想要深度勝過速度的旅客，例如帶青少年的家庭、攝影愛好者，以及想在經典南部路線之外加入中北部文化遺產的重遊旅客。',
    bestTimeNote: '12月至4月適合西海岸與南海岸的海灘，也適合前往威爾帕圖。5月至9月若以文化三角區為優先，也很適合，只是高地偶爾會有午後陣雨。',
    faq: [
      {
        q: '10天行程與你們的7天或8天行程有何不同？',
        a: '您多了開頭的威爾帕圖與阿努拉德普勒、希卡杜瓦與米瑞莎一帶多兩晚海灘住宿，結尾還有完整的可倫坡觀光日，也不必把數小時的長途車程擠在同一天。',
      },
      {
        q: '價格包含全部9晚飯店住宿嗎？',
        a: '包含，價格含9晚4星級飯店（含早餐與晚餐）、專屬車輛、司機與機場接送。公園門票、野生動物遊吉普車、午餐與選擇性的阿育吠陀療程在當地支付。',
      },
      {
        q: '可以在第10天直接結束於機場，不安排可倫坡觀光嗎？',
        a: '可以。如果您的航班在下午，我們會把可倫坡行程縮短為您最想去的景點，或直接送您到班達拉奈克國際機場。預訂時請告訴我們您的航班時間。',
      },
      {
        q: '要如何直接預訂這個10天斯里蘭卡專屬包車行程？',
        a: '請透過預訂表單、WhatsApp或電子郵件，告訴我們您的旅行日期、人數與偏好的飯店等級。我們的當地團隊會回覆明確的價格與量身規劃的行程，您直接向我們預訂，沒有中間商。',
      },
    ],
    days: [
      {
        title: '機場或飯店，前往威爾帕圖',
        activities: [
          {
            type: '野生動物遊',
            title: '威爾帕圖國家公園野生動物遊',
            description: '搭乘4x4吉普車進行5小時野生動物遊，探索斯里蘭卡最大的國家公園。尋找豹、懶熊、大象、鹿、鱷魚與多樣的鳥類。',
          },
          {
            type: '住宿',
            title: 'Thimbiri Wewa Resort（威爾帕圖）',
            description: '入住威爾帕圖Thimbiri Wewa Resort（或同等級飯店），含早餐與晚餐。',
            extra: ['含晚餐', '星級飯店'],
          },
        ],
      },
      {
        title: '威爾帕圖、阿努拉德普勒、錫吉里耶',
        activities: [
          {
            type: '宗教參訪',
            title: '斯里瑪哈菩提寺',
            description: '參觀阿努拉德普勒神聖的斯里瑪哈菩提樹。',
          },
          {
            type: '歷史參訪',
            title: '魯萬維利大塔',
            description: '探索斯里蘭卡最神聖的佛教建築之一。',
          },
          {
            type: '景觀健行',
            title: '皮杜朗加拉岩日落',
            description: '攀登皮杜朗加拉岩，欣賞令人屏息的日落景色。',
          },
          {
            type: '住宿',
            title: 'Fresco Water Villa（錫吉里耶）',
            description: '入住Fresco Water Villa（或同等級飯店）。',
            extra: ['含早餐與晚餐', '4星級飯店'],
          },
        ],
      },
      {
        title: '錫吉里耶文化三角區',
        activities: [
          {
            type: '世界遺產',
            title: '錫吉里耶獅子岩堡壘',
            description: '攀登聯合國教科文組織列為世界遺產的錫吉里耶岩石堡壘。',
          },
          {
            type: '村莊體驗',
            title: '希里瓦杜納村之旅',
            description: '體驗道地的斯里蘭卡鄉村生活。',
          },
          {
            type: '野生動物遊',
            title: '明尼里亞野生動物遊',
            description: '搭乘4x4吉普車，欣賞以大象聚集聞名的野生動物遊。',
          },
          {
            type: '養生',
            title: '阿育吠陀按摩',
            description: '享受傳統草本精油按摩，放鬆身心。',
          },
          {
            type: '住宿',
            title: 'Fresco Water Villa（錫吉里耶）',
            description: '入住Fresco Water Villa（或同等級飯店）。',
            extra: ['含早餐與晚餐', '4星級飯店'],
          },
        ],
      },
      {
        title: '錫吉里耶，前往康提',
        activities: [
          {
            type: '文化參訪',
            title: '馬塔萊香料園',
            description: '認識斯里蘭卡著名的香料與草本。',
          },
          {
            type: '世界遺產',
            title: '康提佛牙寺',
            description: '參觀康提斯里蘭卡最神聖的佛教寺廟。',
          },
          {
            type: '文化表演',
            title: '康提文化舞蹈表演',
            description: '欣賞傳統康提舞蹈表演。',
          },
          {
            type: '住宿',
            title: 'Hotel Topaz（康提）',
            description: '入住康提Hotel Topaz（或同等級飯店），含早餐與晚餐。',
            extra: ['4星級飯店（高級）', '私人浴室', '早餐', '含晚餐'],
          },
        ],
      },
      {
        title: '康提、努沃勒埃利耶、艾拉',
        activities: [
          {
            type: '茶葉體驗',
            title: 'Blue Field茶廠',
            description: '認識舉世聞名的錫蘭茶如何製成。',
          },
          {
            type: '自然',
            title: '藍博達瀑布',
            description: '參觀斯里蘭卡最高的瀑布之一。',
          },
          {
            type: '住宿',
            title: 'Oak Ray Ella Gap Hotel（或同等級飯店），含早餐與晚餐',
            description: '入住Oak Ray Ella Gap Hotel（或同等級飯店），含早餐與晚餐。',
            extra: ['4星級飯店（高級）', '私人浴室', '早餐', '含晚餐'],
          },
        ],
      },
      {
        title: '艾拉，前往希卡杜瓦',
        activities: [
          {
            type: '地標',
            title: '九孔橋',
            description: '參觀著名的殖民時期鐵路橋。',
          },
          {
            type: '野生動物',
            title: '大象孤兒院',
            description: '觀察獲救的小象。',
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
        title: '希卡杜瓦海灘',
        activities: [
          {
            type: '海灘放鬆',
            title: '希卡杜瓦海灘',
            description: '在金色沙灘上放鬆，並在印度洋游泳。',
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
        title: '希卡杜瓦海灘',
        activities: [
          {
            type: '海灘放鬆',
            title: '希卡杜瓦海灘',
            description: '在金色沙灘上放鬆，並在印度洋游泳。',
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
        title: '水上活動，前往卡盧特勒',
        activities: [
          {
            type: '導覽行程',
            title: '佩拉利亞海嘯紀念館',
            description: '佩拉利亞海嘯紀念館紀念2004年海嘯的罹難者，園內有一尊高聳的佛像，位於斯里蘭卡最嚴重海嘯災區附近，象徵和平與追思。',
          },
          {
            type: '野生動物保育',
            title: '科格勒海龜孵化場參觀',
            description: '參觀科格勒海龜孵化場與保育中心，這裡保護並照護瀕危的海龜。您可以認識斯里蘭卡的海洋保育工作，在孵化池觀察小海龜，並了解獲救的海龜如何被放回印度洋。',
          },
          {
            type: '乘船遊覽',
            title: '馬杜河遊船',
            description: '搭船穿越馬杜河的紅樹林與小島，欣賞沿途風光。造訪傳統肉桂種植園，探索斯里蘭卡最美的濕地生態系之一。',
          },
          {
            type: '住宿',
            title: 'Kamili Beach Resort（或同等級飯店），含早餐與晚餐',
            description: '入住Kamili Beach Resort（或同等級飯店），含早餐與晚餐。',
            extra: ['4星級飯店（高級）', '私人浴室', '早餐', '含晚餐'],
          },
        ],
      },
      {
        title: '從可倫坡離境',
        activities: [
          {
            type: '導覽行程',
            title: '佩拉利亞海嘯紀念館',
            description: '佩拉利亞海嘯紀念館紀念2004年海嘯的罹難者，園內有一尊高聳的佛像，位於斯里蘭卡最嚴重海嘯災區附近，象徵和平與追思。',
          },
          {
            type: '導覽行程',
            title: '獨立紀念廳',
            description: '可倫坡獨立廣場是為紀念斯里蘭卡獨立而建的歷史地標，擁有宏偉的殖民建築、蒼翠的庭園，以及讓遊客放鬆的寧靜氣氛。',
          },
          {
            type: '導覽行程',
            title: '甘嘉拉瑪亞寺',
            description: '可倫坡的甘嘉拉瑪亞寺是一座美麗的佛寺，融合斯里蘭卡、泰國與中國的建築風格，寺內有佛像與聖物，並坐落在寧靜的湖畔。',
          },
          {
            type: '導覽行程',
            title: '加勒費斯綠地',
            description: '可倫坡的加勒費斯綠地是風景優美的海濱步道，適合悠閒散步、欣賞絕美日落並品嘗街頭小吃，在印度洋畔有熱鬧的氣氛。',
          },
          {
            type: '導覽行程',
            title: '彼得市集',
            description: '可倫坡堡壘區市集是熱鬧的商業中心，販售當地商品、服飾、香料與街頭小吃，在市中心提供生氣蓬勃的購物體驗。',
          },
          {
            type: '導覽行程',
            title: '紅清真寺（Jami Ul Alfar清真寺）',
            description: '可倫坡的Jami Ul Alfar清真寺又稱紅清真寺，是紅白相間建築鮮明的代表性地標，讓您一窺斯里蘭卡豐富的伊斯蘭文化遺產。',
          },
        ],
      },
    ],
  },
};
