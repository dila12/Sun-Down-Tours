import type { TourContent } from './localize';
import { PACKAGE_EXCLUDES, PACKAGE_INCLUDES } from './package-inclusions';

/**
 * 8 day Sri Lanka round tour (id: tour8).
 * English is the full BaseTour; locale overlays are authored separately.
 */
export const TOUR8: TourContent = {
  en: {
    title: '8 Day Sri Lanka Private Tour | Safari, Culture, Hill Country and Beach',
    description:
      'An unforgettable 8 day private Sri Lanka tour covering Wilpattu Safari, Anuradhapura, Sigiriya, Kandy, Ella adventures and a relaxing southern beach stay.',
    duration: '8 Days',
    persons: '1 to 20 Persons',
    filecode: '8-day-sri-lanka-private-tour',
    overview: `Discover Sri Lanka’s wildlife, ancient kingdoms, scenic mountains and golden beaches in one perfectly balanced 8 day journey. 
  This tour combines safari adventure, UNESCO heritage sites, hill country landscapes, tea plantations, waterfalls and relaxing coastal experiences with half board accommodation and private transportation.`,
    tourType: 'Round Tour',
    itinerary: [
      {
        day: 1,
        title: 'Arrival and Pidurangala Rock',
        activities: [
          {
            type: 'Arrival ',
            title: { title: 'Arrival ', icon: 'fa-plane', color: '#2c3e50' },
          },
          {
            type: 'Guided tour',
            title: { title: 'Pidurangala Rock', icon: 'fa-hiking', color: '#f39c12' },
            description:
              'Begin your Sri Lankan adventure with a memorable hike to Pidurangala Rock, one of the most spectacular viewpoints in the Cultural Triangle. Climb through ancient temple grounds and natural rock formations to reach the summit, where breathtaking panoramic views await. From the top, enjoy an unforgettable sunset overlooking the iconic Sigiriya Rock Fortress, lush forests, tranquil lakes, and surrounding countryside. This hidden gem offers one of the best photography opportunities in Sri Lanka and provides an authentic blend of nature, history, adventure, and cultural heritage.',
            image: 'assets/img/5daysTours/c8dyxgodivrwf4hxzziq.jpg',
          },
          {
            type: 'Accommodation',
            title: { title: 'Kassapa Lions Rock, 4 star hotel', icon: 'fa-hotel', color: '#27ae60' },
            description: 'Accommodation at Hotel Kassapa Lions Rock, 4 star hotel or similar, half board',
            image: 'assets/img/7dayschange/f4yqlbw3bjsz3szp3hbq.jpg',
            extra: ['Hotel 4 stars (Premium)', 'Private bathroom', 'Dinner'],
          },
        ],
      },
      {
        day: 2,
        title: 'Sigiriya and Dambulla',
        activities: [
          {
            type: 'Guided tour',
            title: { title: 'Sigiriya Lion Rock', icon: 'fa-mountain', color: '#e74c3c' },
            description:
              'Explore the legendary Sigiriya Lion Rock Fortress, a UNESCO World Heritage Site and one of Sri Lanka’s most iconic landmarks. Built by King Kashyapa in the 5th century, this ancient rock citadel rises nearly 200 meters above the surrounding plains and features remarkable frescoes, landscaped gardens, mirror walls, and impressive engineering achievements. Climb to the summit and enjoy breathtaking panoramic views of the Cultural Triangle, making this an unforgettable blend of history, archaeology, culture, and adventure.',
            image: 'assets/img/7dayschange/ihyw8fdom33yg8zqkmfi.jpg',
          },
          {
            type: 'Guided tour',
            title: { title: 'Hiriwadunna Village and Lake Adventure', icon: 'fa-leaf', color: '#8e44ad' },
            description:
              'Experience authentic rural life in Sri Lanka with a guided visit to the traditional village of Hiriwadunna. Travel through picturesque countryside, scenic lakes, lush farmlands, and local communities while learning about centuries old traditions and agricultural practices. Enjoy a peaceful catamaran ride across the village lake, interact with local residents, and discover the simplicity and charm of village life that remains unchanged by modern development.',
            image: 'assets/img/5daysTours/36.jpg',
          },
          {
            type: 'Guided tour',
            title: { title: 'Dambulla Cave Temple', icon: 'fa-place-of-worship', color: '#2980b9' },
            description:
              'Visit the magnificent Dambulla Royal Cave Temple, Sri Lanka’s largest and best preserved cave temple complex and a UNESCO World Heritage Site. Dating back over 2,000 years, this sacred pilgrimage destination features five impressive cave shrines filled with ancient Buddhist murals, beautifully preserved statues, and remarkable religious artwork. The temple offers visitors a fascinating insight into Sri Lanka’s spiritual heritage, cultural traditions, and architectural achievements.',
            image: 'assets/img/7dayschange/d2ap1r8hoijw6wsm5xgy.jpg',
          },
          {
            type: 'Guided tour',
            title: { title: 'Dambulla Dedicated Economic Center', icon: 'fa-shopping-basket', color: '#16a085' },
            description:
              'Explore the vibrant Dambulla Dedicated Economic Center, Sri Lanka’s largest wholesale fruit and vegetable market. Witness the bustling atmosphere as farmers and traders from across the island gather to exchange fresh produce. Discover a colorful variety of tropical fruits, vegetables, spices, and local products while experiencing an authentic slice of everyday Sri Lankan life and commerce.',
            image: 'assets/img/7dayschange/v54wmh9aukt4toblznpu.jpg',
          },
          {
            type: 'Accommodation',
            title: { title: 'Kassapa Lions Rock, 4 star hotel', icon: 'fa-hotel', color: '#27ae60' },
            description: 'Overnight stay on half board basis',
            image: 'assets/img/7dayschange/f4yqlbw3bjsz3szp3hbq.jpg',
            extra: ['Breakfast', 'Dinner'],
          },
        ],
      },
      {
        day: 3,
        title: 'Kandy City Tour',
        activities: [
          {
            type: 'Guided tour',
            title: { title: 'Sri Dalada Maligawa', icon: 'fa-place-of-worship', color: '#2980b9' },
            description:
              'Visit the world renowned Temple of the Sacred Tooth Relic (Sri Dalada Maligawa), one of the most sacred Buddhist pilgrimage sites in the world and a UNESCO listed landmark in the historic city of Kandy. This magnificent temple houses the revered Sacred Tooth Relic of Lord Buddha and attracts thousands of devotees and visitors each year. Admire the temple’s stunning Kandyan architecture, intricate carvings, golden roofed shrines, and rich spiritual atmosphere while learning about its importance in Sri Lanka’s religious and cultural heritage.',
            image: 'assets/img/7dayschange/f3pqyx8y4gpwmqhzleh0.jpg',
          },
          {
            type: 'Guided tour',
            title: { title: 'Kandy Lake Club Cultural Dance Show', icon: 'fa-theater-masks', color: '#8e44ad' },
            description:
              'Experience the vibrant traditions of Sri Lanka through the famous Kandy Cultural Dance Show. Witness an exciting performance featuring traditional Kandyan drumming, energetic folk dances, colorful costumes, fire walking, and fire breathing acts. This captivating cultural experience showcases centuries old Sri Lankan performing arts and offers visitors a deeper understanding of the island’s rich heritage and cultural diversity.',
            image: 'assets/img/7dayschange/upxn0ge9htdg20ycpgp6.jpg',
          },
          {
            type: 'Guided tour',
            title: { title: 'Sri Muthumariamman Temple', icon: 'fa-place-of-worship', color: '#2980b9' },
            description:
              'Explore the magnificent Sri Muthumariamman Temple, one of the most beautiful Hindu temples in Sri Lanka. Renowned for its colorful architecture, detailed sculptures, and spiritual significance, the temple stands as a symbol of the country’s multicultural and multi religious heritage. Admire the impressive Dravidian style design while learning about Hindu traditions, rituals, and the harmonious coexistence of diverse cultures in Sri Lanka.',
            image: 'assets/img/7dayschange/gt14exwu7ogp3rz9aun9.jpg',
          },
          {
            type: 'Guided tour',
            title: { title: 'Nalanda Gedige', icon: 'fa-landmark', color: '#16a085' },
            description:
              'Discover the mysterious Nalanda Gedige, an ancient archaeological treasure located near Matale and considered one of Sri Lanka’s most unique historical monuments. Dating back over a thousand years, this remarkable stone structure combines both Hindu and Buddhist architectural influences, making it a fascinating site for history enthusiasts. Surrounded by peaceful landscapes, Nalanda Gedige offers visitors a glimpse into the island’s rich past and ancient craftsmanship.',
            image: 'assets/img/7dayschange/u9901tv9mcxlz9rd9mgw.jpg',
          },
          {
            type: 'Accommodation',
            title: { title: 'Thilanka Hotel Kandy, 4 star hotel', icon: 'fa-hotel', color: '#27ae60' },
            description: 'Accommodation at Thilanka Hotel Kandy, 4 star hotel or similar, half board',
            image: 'assets/img/7dayschange/sxapeujg7mpergbd5nic.jpg',
            extra: ['Hotel 4 stars (Premium)', 'Private bathroom'],
          },
        ],
      },
      {
        day: 4,
        title: 'Nuwara Eliya via Ramboda Falls',
        activities: [
          {
            type: 'Guided tour',
            title: { title: 'Royal Botanical Garden', icon: 'fa-leaf', color: '#2ecc71' },
            description:
              'Explore the world famous Royal Botanical Gardens in Peradeniya, one of the largest and most beautiful botanical gardens in Asia. Spanning over 147 acres, the gardens are home to more than 4,000 species of plants, including rare orchids, towering palm avenues, medicinal plants, giant bamboo, and tropical flowering trees. Surrounded by lush greenery and scenic landscapes, this botanical paradise offers a relaxing experience while showcasing Sri Lanka’s rich biodiversity and horticultural heritage.',
            image: 'assets/img/7dayschange/asojmlldivxq8vforwxt.jpg',
          },
          {
            type: 'Guided tour',
            title: { title: 'Ambuluwawa Tower', icon: 'fa-mountain', color: '#e67e22' },
            description:
              'Visit the iconic Ambuluwawa Biodiversity Complex and climb the famous Ambuluwawa Tower, one of Sri Lanka’s most unique viewpoints. Situated atop a mountain peak, the tower offers breathtaking 360 degree panoramic views of surrounding mountain ranges, forests, rivers, tea plantations, and rural villages. This unforgettable experience combines adventure, nature, photography, and spectacular scenery, making it one of the most popular attractions in Sri Lanka’s hill country.',
            image: 'assets/img/7dayschange/w3a48osbcocecoaaq9hd.jpg',
          },
          {
            type: 'Guided tour',
            title: { title: 'Bluefield Tea Factory', icon: 'fa-coffee', color: '#8e44ad' },
            description:
              'Discover the rich heritage of Ceylon Tea with a guided visit to the renowned Bluefield Tea Factory in Nuwara Eliya. Located amidst rolling tea plantations and mist covered hills, the factory offers a fascinating insight into the traditional tea making process, from leaf plucking to final production. Learn about the history of Sri Lanka’s world famous tea industry, observe the manufacturing process, and enjoy freshly brewed Ceylon Tea while admiring the breathtaking scenery of the hill country.',
            image: 'assets/img/7dayschange/tijr5ztiozgdesbxotm4.jpg',
          },
          {
            type: 'Guided tour',
            title: { title: 'Ramboda Falls View Point', icon: 'fa-water', color: '#3498db' },
            description:
              'Enjoy spectacular views of Ramboda Falls, one of the tallest and most picturesque waterfalls in Sri Lanka. Nestled among lush tea estates and misty mountain landscapes, the waterfall cascades down rocky cliffs creating a breathtaking natural spectacle. The surrounding region is famous for its scenic highlands, winding roads, cool climate, and panoramic viewpoints, offering visitors some of the most beautiful landscapes in Sri Lanka’s central hill country.',
            image: 'assets/img/7dayschange/ovdxsgglrdreodbe1tmv.jpg',
          },
          {
            type: 'Accommodation',
            title: { title: 'Ramboda Falls Hotel', icon: 'fa-hotel', color: '#27ae60' },
            description: 'Accommodation at Ramboda Falls Hotel or similar, half board',
            image: 'assets/img/7dayschange/zxla06noouvzn6e0teui.jpg',
            extra: ['Hotel 4 stars (Premium)', 'Private bathroom'],
          },
        ],
      },
      {
        day: 5,
        title: 'Ella Adventures',
        activities: [
          {
            type: 'Guided tour',
            title: { title: 'Nine Arch Bridge', icon: 'fa-bridge', color: '#c0392b' },
            description:
              'Visit the iconic Nine Arch Bridge, one of Sri Lanka’s most photographed landmarks and a masterpiece of colonial era railway engineering. Nestled amidst lush tea plantations and tropical forests in Ella, this magnificent stone bridge was constructed entirely without steel and remains an active railway bridge to this day. Admire its impressive architecture, capture stunning photographs, and witness the famous blue train passing through one of the most scenic landscapes in Sri Lanka’s hill country.',
            image: 'assets/img/7dayschange/yka3mpx2nahiftrb0lpu.jpg',
          },
          {
            type: 'Guided tour',
            title: { title: 'Lake Gregory', icon: 'fa-water', color: '#2980b9' },
            description:
              'Enjoy a relaxing visit to the picturesque Lake Gregory, one of Nuwara Eliya’s most popular recreational attractions. Surrounded by beautiful mountain scenery and cool hill country weather, the lake offers a peaceful atmosphere ideal for sightseeing, photography, and leisure activities. Visitors can enjoy stunning lakeside views, boat rides, walking paths, and family friendly attractions while experiencing the charm of Sri Lanka’s famous hill station.',
            image: 'assets/img/7dayschange/sd3y8zh2cskrddig22n7.jpg',
          },
          {
            type: 'Guided tour',
            title: { title: "Little Adam's Peak", icon: 'fa-mountain', color: '#8e44ad' },
            description:
              'Embark on a scenic hike to Little Adam’s Peak, one of Ella’s most popular viewpoints and a must visit destination for nature lovers. This easy and rewarding trek takes you through lush tea plantations, rolling green hills, and breathtaking mountain landscapes. Upon reaching the summit, enjoy spectacular 360 degree panoramic views of Ella Gap, surrounding valleys, forests, and distant mountain ranges. The stunning scenery and peaceful atmosphere make this one of the most memorable experiences in Sri Lanka’s hill country.',
            image: 'assets/img/7dayschange/e7sgetzhdjoahy2h9wgh.jpg',
          },
          {
            type: 'Accommodation',
            title: { title: 'La Ella Breeze Hotel', icon: 'fa-hotel', color: '#16a085' },
            description: 'Accommodation at La Ella Breeze Hotel or similar, half board',
            image: 'assets/img/5daysTours/DJI_20240418061903_0457_D.png',
            extra: ['Hotel 4 stars (Premium)', 'Breakfast', 'Private bathroom', 'Dinner'],
          },
        ],
      },
      {
        day: 6,
        title: 'Yala National Park and Ravana Falls',
        activities: [
          {
            type: 'Guided tour',
            title: { title: 'Yala National Park', icon: 'fa-paw', color: '#2ecc71' },
            description:
              'Embark on an unforgettable wildlife safari in Yala National Park, Sri Lanka’s most famous national park and one of the best places in Asia for spotting leopards in the wild. Home to an incredible diversity of wildlife, Yala shelters elephants, sloth bears, crocodiles, spotted deer, wild boars, buffaloes, and over 215 species of birds. Explore vast grasslands, lagoons, forests, and rocky landscapes while experiencing the thrill of observing animals in their natural habitat. This exciting safari adventure offers nature lovers and wildlife enthusiasts a truly authentic Sri Lankan wildlife experience.',
            image: 'assets/img/7dayschange/u1iadnsusjf2h8zdhma5.jpg',
          },
          {
            type: 'Guided tour',
            title: { title: 'Ravana Falls', icon: 'fa-water', color: '#3498db' },
            description:
              'Visit the breathtaking Ravana Falls, one of Sri Lanka’s most beautiful and iconic waterfalls located amidst the lush mountains of Ella. Cascading down multiple rock formations, this spectacular waterfall is surrounded by tropical forests and stunning natural scenery. Deeply connected to the ancient Indian epic Ramayana, local legends believe King Ravana hid Princess Sita in nearby caves, making the site both a natural attraction and an important cultural landmark. Enjoy the refreshing atmosphere, scenic viewpoints, and excellent photography opportunities at this popular destination.',
            image: 'assets/img/7dayschange/zauxzn86ulp9ddnrzlvw.jpg',
          },
          {
            type: 'Accommodation',
            title: { title: 'Mandara Resort Hotel', icon: 'fa-hotel', color: '#0f4572' },
            description: 'Overnight stay in Mirissa.',
            image: 'assets/img/5daysTours/mandara-resort.jpg',
            extra: ['Breakfast and Dinner Included', '4 Star Hotel'],
          },
        ],
      },
      {
        day: 7,
        title: 'Mirissa Whale Watching and Water Activities',
        activities: [
          {
            type: 'Whale Watching',
            title: { title: 'Mirissa Whale and Dolphin Watching', icon: 'fa-water', color: '#3498db' },
            description:
              'Embark on an unforgettable whale and dolphin watching adventure in Mirissa, Sri Lanka’s premier marine wildlife destination. Cruise into the deep waters of the Indian Ocean in search of magnificent Blue Whales, Sperm Whales, Bryde’s Whales, and large pods of playful dolphins. Mirissa is recognized as one of the best whale watching locations in the world, offering visitors a rare opportunity to witness these gentle giants in their natural habitat while enjoying breathtaking ocean views and a memorable wildlife experience.',
            image: 'assets/img/5daysTours/Mirissa-Whale-Watching-1.jpg',
          },
          {
            type: 'Snorkeling',
            title: { title: 'Mirissa Whale Snorkeling Experience', icon: 'fa-mask-snorkel', color: '#1abc9c' },
            description:
              'Discover the vibrant underwater world of Mirissa through an exciting snorkeling experience in crystal clear tropical waters. Explore colorful coral formations, tropical reef fish, and diverse marine ecosystems along Sri Lanka’s southern coastline. This activity is perfect for ocean lovers seeking an immersive marine adventure surrounded by stunning natural beauty and rich biodiversity.',
            image: 'assets/img/5daysTours/images.jpg',
          },
          {
            type: 'Snorkeling',
            title: { title: 'Mirissa Turtle Snorkeling Adventure', icon: 'fa-fish', color: '#27ae60' },
            description:
              'Swim alongside graceful sea turtles in the warm waters of Mirissa and experience one of Sri Lanka’s most popular marine activities. Observe Green Turtles and Hawksbill Turtles in their natural environment while snorkeling among tropical fish and coral reefs. This unforgettable encounter offers incredible photo opportunities and a unique connection with the marine life of the Indian Ocean.',
            image: 'assets/img/5daysTours/5d.jpg',
          },
          {
            type: 'Water Activity',
            title: { title: 'Mirissa Sunset Kayak Ride', icon: 'fa-water', color: '#e67e22' },
            description:
              'Experience the magic of a tropical sunset with a peaceful kayak journey along the picturesque coastline of Mirissa. Paddle through calm ocean waters as the sky transforms into vibrant shades of orange, pink, and gold. This relaxing adventure combines stunning coastal scenery, refreshing sea breezes, and unforgettable sunset views, making it one of the most scenic water activities in southern Sri Lanka.',
            image: 'assets/img/5daysTours/7a.jpg',
          },
          {
            type: 'Boat Ride',
            title: { title: 'Mirissa Sunset Boat Ride', icon: 'fa-ship', color: '#9b59b6' },
            description:
              'Set sail on a relaxing sunset boat ride in Mirissa and enjoy panoramic views of Sri Lanka’s breathtaking southern coastline. Watch the sun slowly disappear over the Indian Ocean while cruising through tranquil waters surrounded by spectacular scenery. This romantic and family friendly experience provides the perfect opportunity to capture stunning photographs and create lasting memories of your Sri Lankan beach holiday.',
            image: 'assets/img/5daysTours/mirissa-sunset-boat.jpg',
          },
          {
            type: 'Accommodation',
            title: { title: 'Mandara Resort Hotel', icon: 'fa-hotel', color: '#16a085' },
            description:
              'Enjoy a comfortable overnight stay at Mandara Resort Hotel or a similar premium beachfront property in Mirissa. Located close to the beach and major attractions, the hotel offers modern amenities, spacious rooms, excellent hospitality, and a relaxing atmosphere. The package includes half board accommodation with breakfast and dinner, ensuring a pleasant and memorable stay on Sri Lanka’s beautiful southern coast.',
            image: 'assets/img/5daysTours/mandara-resort.jpg',
            extra: ['Hotel 4 Stars (Premium)', 'Breakfast Included', 'Private Bathroom', 'Dinner Included'],
          },
        ],
      },
      {
        day: 8,
        title: 'Mirissa and Departure',
        activities: [
          {
            type: 'Nature and Cultural Experience',
            title: { title: 'Coconut Tree Hill Mirissa', icon: 'fa-camera', color: '#27ae60' },
            description:
              'Visit the iconic Coconut Tree Hill in Mirissa, one of the most photographed coastal viewpoints in Sri Lanka. Perched on a cliff overlooking the turquoise waters of the Indian Ocean, this breathtaking location is lined with towering coconut palms, creating a picture perfect tropical landscape. Enjoy panoramic ocean views, capture stunning sunrise or sunset photographs, and experience the natural beauty that has made Coconut Tree Hill a must visit attraction for travelers exploring Sri Lanka’s southern coast.',
            image: 'assets/img/5daysTours/loepkav24dt36ngebdpp.jpg',
          },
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
          {
            type: 'Departure',
            title: { title: 'Departure Transfer', icon: 'fa-plane', color: '#2c3e50' },
          },
        ],
      },
    ],
    includes: PACKAGE_INCLUDES.en,
    excludes: PACKAGE_EXCLUDES.en,
    seoIntro:
      'Eight days is the sweet spot when you want ancient kingdoms, hill country drama and a proper beach finale without rushing. This private Sri Lanka round tour pairs Pidurangala sunset views and Sigiriya Lion Rock with Dambulla cave temples, Kandy\'s Tooth Relic rituals and Ambuluwawa Tower panoramas above the tea estates. Ella delivers Nine Arch Bridge, Little Adam\'s Peak and Ravana Falls before a Yala leopard safari and two nights on the Mirissa coast for whale watching, turtle snorkeling and sunset kayaking. Sundown Tours includes seven nights of half board 4 Star hotels, airport transfers and an English speaking chauffeur with unlimited mileage in your private vehicle. Entrance fees and optional marine activities stay at your discretion so you can lean into wildlife or beach time. Each day balances UNESCO heritage with hands on experiences such as village catamaran rides, spice markets and cinnamon boat safaris that coach tours often skip.',
    highlights: [
      'Pidurangala sunset, Sigiriya Lion Rock and Dambulla Cave Temple UNESCO sites',
      'Kandy Sacred Tooth Relic, cultural dance show and Ambuluwawa Tower viewpoints',
      'Ella Nine Arch Bridge, Little Adam\'s Peak and Yala National Park jeep safari',
      'Mirissa whale and dolphin watching, turtle snorkeling and sunset water activities',
      'Seven nights half board in carefully selected 4 Star hotels, with private chauffeur and airport transfers',
    ],
    whoIsFor:
      'Perfect for first time visitors, honeymooners and active families who want culture, wildlife and beach days in one itinerary. Whale watching requires an early start; we adapt pacing for travellers who prefer more temple time over marine activities.',
    bestTimeNote:
      'December to April is prime for Mirissa whale season and dry south coast weather. The Cultural Triangle and hill country work year round; Yala may close briefly around September, and we adjust park choice accordingly.',
    faq: [
      {
        q: 'How many hotel nights are included on the 8 days tour?',
        a: 'The package covers seven nights in 4 Star half board hotels along the route, plus airport pickup and drop off. Lunch, park entrance fees and whale watching boat tickets are paid locally.',
      },
      {
        q: 'Is whale watching guaranteed in Mirissa?',
        a: 'Whale sightings are very common from November to April, but nature is unpredictable. We book reputable operators at the best morning slot; if seas are rough we suggest turtle snorkeling or a relaxed beach morning instead.',
      },
      {
        q: 'Can we swap Pidurangala for the full Sigiriya Rock climb?',
        a: 'Absolutely. Day 2 focuses on Sigiriya Lion Rock while Day 1 uses Pidurangala for sunset. Tell us your fitness level and we can reverse or drop one climb to protect your knees.',
      },
      {
        q: 'How do I book this 8 day Sri Lanka private tour directly?',
        a: 'Send your travel dates, group size and preferred hotel level through the booking form, WhatsApp or email. Our local team replies with a clear price and a tailor made plan, and you book directly with us, with no middlemen.',
      },
],
  },
  de: {
    title: '8 Tage Sri Lanka Privatrundreise | Safari, Kultur, Bergland und Strand',
    description:
      'Eine unvergessliche Sri Lanka Privatrundreise über 8 Tage mit Wilpattu Safari, Anuradhapura, Sigiriya, Kandy, Abenteuern in Ella und einem entspannten Aufenthalt an der Südküste.',
    duration: '8 Tage',
    persons: '1 bis 20 Personen',
    tourType: 'Rundreise',
    overview:
      'Entdecken Sie Sri Lankas Tierwelt, antike Königreiche, malerische Berge und goldene Strände auf dieser perfekt ausbalancierten Reise über 8 Tage. Diese Rundreise verbindet Safariabenteuer, UNESCO Welterbestätten, Berglandschaften, Teeplantagen, Wasserfälle und entspannte Küstenerlebnisse mit Halbpension und privatem Transport.',
    includes: PACKAGE_INCLUDES.de,
    excludes: PACKAGE_EXCLUDES.de,
    seoIntro:
      'Acht Tage sind der ideale Zeitrahmen für antike Königreiche, das dramatische Hügelland und einen richtigen Strandabschluss, ohne Eile. Diese private Sri Lanka Rundreise verbindet den Sonnenuntergang am Pidurangala und den Löwenfelsen Sigiriya mit den Höhlentempeln von Dambulla, den Zahnreliquienritualen in Kandy und den Panoramen des Ambuluwawa Turms über den Teeplantagen. In Ella erwarten Sie die Nine Arch Bridge, Little Adam\'s Peak und die Ravana Wasserfälle, bevor eine Leopardensafari in Yala und zwei Nächte an der Küste von Mirissa mit Whale Watching, Schildkrötenschnorcheln und Sonnenuntergangskajaktouren folgen. Sundown Tours beinhaltet sieben Nächte Halbpension in 4 Sterne Hotels, Flughafentransfers und einen englischsprachigen Chauffeur mit unbegrenzter Kilometerleistung in Ihrem Privatfahrzeug. Eintrittsgebühren und optionale Wasseraktivitäten bleiben Ihnen selbst überlassen, sodass Sie sich stärker auf Tierwelt oder Strandzeit konzentrieren können. Jeder Tag verbindet UNESCO Kulturerbe mit hautnahen Erlebnissen: Katamaranfahrten im Dorf, Gewürzmärkte und Bootssafaris an Zimtplantagen, die bei Bustouren oft fehlen.',
    highlights: [
      'Sonnenuntergang am Pidurangala, Löwenfelsen Sigiriya und UNESCO Höhlentempel von Dambulla',
      'Heilige Zahnreliquie in Kandy, kulturelle Tanzshow und Aussichtspunkte am Ambuluwawa Turm',
      'Nine Arch Bridge in Ella, Little Adam\'s Peak und Jeepsafari im Yala Nationalpark',
      'Wal- und Delfinbeobachtung in Mirissa, Schildkrötenschnorcheln und Wasseraktivitäten bei Sonnenuntergang',
      'Sieben Nächte Halbpension in sorgfältig ausgewählten 4 Sterne Hotels, mit privatem Chauffeur und Flughafentransfers',
    ],
    whoIsFor:
      'Perfekt für Erstbesucher, Hochzeitsreisende und aktive Familien, die Kultur, Tierwelt und Strandtage in einer Reise verbinden möchten. Whale Watching erfordert einen frühen Start; für Reisende, die mehr Tempelzeit statt Wasseraktivitäten bevorzugen, passen wir das Tempo an.',
    bestTimeNote:
      'Dezember bis April ist die beste Zeit für die Walsaison in Mirissa und trockenes Wetter an der Südküste. Das Kulturdreieck und das Hügelland eignen sich ganzjährig; Yala kann um September kurzzeitig schließen, wir passen die Parkwahl entsprechend an.',
    faq: [
      {
        q: 'Wie viele Hotelnächte sind in der Tour über 8 Tage enthalten?',
        a: 'Das Paket umfasst sieben Nächte in 4 Sterne Hotels auf Halbpension entlang der Route sowie Abholung und Rückfahrt zum Flughafen. Mittagessen, Parkeintrittsgebühren und Tickets für die Walbeobachtung werden vor Ort bezahlt.',
      },
      {
        q: 'Ist Whale Watching in Mirissa garantiert?',
        a: 'Walsichtungen sind von November bis April sehr häufig, aber die Natur ist unvorhersehbar. Wir buchen seriöse Anbieter für den besten Morgentermin; bei rauer See empfehlen wir alternativ Schildkrötenschnorcheln oder einen entspannten Strandmorgen.',
      },
      {
        q: 'Können wir Pidurangala gegen den vollständigen Aufstieg auf den Sigiriya Felsen tauschen?',
        a: 'Absolut. Tag 2 konzentriert sich auf den Löwenfelsen Sigiriya, während Tag 1 Pidurangala für den Sonnenuntergang nutzt. Teilen Sie uns Ihr Fitnessniveau mit, und wir können einen Aufstieg umkehren oder streichen, um Ihre Knie zu schonen.',
      },
      {
        q: 'Wie buche ich diese Privatrundreise über 8 Tage direkt?',
        a: 'Senden Sie uns Reisedaten, Gruppengröße und gewünschte Hotelkategorie über das Buchungsformular, WhatsApp oder per Mail. Unser lokales Team antwortet mit einem klaren Preis und einem individuellen Plan. Sie buchen direkt bei uns, ohne Zwischenhändler.',
      },
],
    days: [
      {
        title: 'Ankunft und Pidurangala Felsen',
        activities: [
          { type: 'Ankunft', title: 'Ankunft' },
          {
            type: 'Geführte Tour',
            title: 'Pidurangala Felsen',
            description:
              'Beginnen Sie Ihr Sri Lanka Abenteuer mit einer Wanderung zum Pidurangala Felsen, einem der spektakulärsten Aussichtspunkte im Kulturdreieck. Über antike Tempelanlagen und Felsformationen erreichen Sie den Gipfel und erleben einen unvergesslichen Sonnenuntergang mit Blick auf die Felsenfestung Sigiriya, üppige Wälder und ruhige Seen.',
          },
          {
            type: 'Unterkunft',
            title: 'Kassapa Lions Rock, 4 Sterne Hotel',
            description: 'Übernachtung im Hotel Kassapa Lions Rock, 4 Sterne Hotel (oder ähnlich): Halbpension.',
            extra: ['4 Sterne Hotel (Premium)', 'Eigenes Bad', 'Abendessen'],
          },
        ],
      },
      {
        title: 'Sigiriya und Dambulla',
        activities: [
          {
            type: 'Geführte Tour',
            title: 'Sigiriya Felsenfestung',
            description:
              'Erkunden Sie die legendäre Felsenfestung Sigiriya, eine UNESCO Welterbestätte und eines der berühmtesten Wahrzeichen Sri Lankas. Die im 5. Jahrhundert von König Kashyapa errichtete Festung erhebt sich fast 200 Meter über die Ebene und besticht durch Fresken, Gartenanlagen, die Spiegelwand und beeindruckende Ingenieurskunst.',
          },
          {
            type: 'Geführte Tour',
            title: 'Dorf- und Seeabenteuer Hiriwadunna',
            description:
              'Erleben Sie das authentische Dorfleben Sri Lankas bei einem geführten Besuch in Hiriwadunna. Durchqueren Sie malerische Landschaften, Seen und Felder, lernen Sie jahrhundertealte Traditionen kennen und unternehmen Sie eine ruhige Katamaranfahrt über den Dorfsee.',
          },
          {
            type: 'Geführte Tour',
            title: 'Höhlentempel von Dambulla',
            description:
              'Besuchen Sie den prächtigen Höhlentempel von Dambulla, Sri Lankas größten und besterhaltenen Höhlentempelkomplex und eine UNESCO Welterbestätte. Die über 2.000 Jahre alte Pilgerstätte umfasst fünf Höhlenschreine mit buddhistischen Wandmalereien und gut erhaltenen Statuen.',
          },
          {
            type: 'Geführte Tour',
            title: 'Dambulla Wirtschaftszentrum',
            description:
              'Entdecken Sie das lebhafte Dambulla Wirtschaftszentrum, Sri Lankas größten Großmarkt für Obst und Gemüse. Erleben Sie das geschäftige Treiben der Händler aus dem ganzen Land und die bunte Vielfalt an tropischen Früchten, Gemüse und Gewürzen.',
          },
          {
            type: 'Unterkunft',
            title: 'Kassapa Lions Rock, 4 Sterne Hotel',
            description: 'Übernachtung mit Halbpension.',
            extra: ['Frühstück', 'Abendessen'],
          },
        ],
      },
      {
        title: 'Kandy Stadtrundfahrt',
        activities: [
          {
            type: 'Geführte Tour',
            title: 'Sri Dalada Maligawa',
            description:
              'Besuchen Sie den weltberühmten Zahntempel (Sri Dalada Maligawa), eine der heiligsten buddhistischen Pilgerstätten und UNESCO Welterbestätte im historischen Kandy. Bewundern Sie die kandyanische Architektur, kunstvolle Schnitzereien und goldverzierte Schreine.',
          },
          {
            type: 'Geführte Tour',
            title: 'Kandy Lake Club, Kulturelle Tanzshow',
            description:
              'Erleben Sie die lebendigen Traditionen Sri Lankas bei der berühmten Kandy Tanzshow mit traditionellem Trommelspiel, energiegeladenen Volkstänzen, farbenprächtigen Kostümen sowie Feuerlauf und Feuerspuck Darbietungen.',
          },
          {
            type: 'Geführte Tour',
            title: 'Sri Muthumariamman Tempel',
            description:
              'Erkunden Sie den prachtvollen Sri Muthumariamman Tempel, einen der schönsten Hindutempel Sri Lankas. Bekannt für seine farbenfrohe Architektur und detailreichen Skulpturen im drawidischen Stil, spiegelt er die multikulturelle Geschichte des Landes wider.',
          },
          {
            type: 'Geführte Tour',
            title: 'Nalanda Gedige',
            description:
              'Entdecken Sie das geheimnisvolle Nalanda Gedige nahe Matale, eines der einzigartigsten historischen Monumente Sri Lankas. Das über tausend Jahre alte Steinbauwerk vereint hinduistische und buddhistische Architektur inmitten friedlicher Landschaften.',
          },
          {
            type: 'Unterkunft',
            title: 'Thilanka Hotel Kandy, 4 Sterne Hotel',
            description: 'Übernachtung im Thilanka Hotel Kandy, 4 Sterne Hotel (oder ähnlich): Halbpension.',
            extra: ['4 Sterne Hotel (Premium)', 'Eigenes Bad'],
          },
        ],
      },
      {
        title: 'Nuwara Eliya über die Ramboda Wasserfälle',
        activities: [
          {
            type: 'Geführte Tour',
            title: 'Royal Botanical Garden',
            description:
              'Besuchen Sie die weltberühmten Royal Botanical Gardens in Peradeniya, einen der größten und schönsten botanischen Gärten Asiens. Auf über 147 Hektar wachsen mehr als 4.000 Pflanzenarten, seltene Orchideen, eine Palmenallee, Heilpflanzen und tropische Blütenbäume.',
          },
          {
            type: 'Geführte Tour',
            title: 'Ambuluwawa Turm',
            description:
              'Besteigen Sie den berühmten Ambuluwawa Turm im gleichnamigen Biodiversitätskomplex, einen der einzigartigsten Aussichtspunkte Sri Lankas. Auf einem Berggipfel gelegen, bietet er einen 360 Grad Panoramablick auf Bergketten, Wälder, Flüsse, Teeplantagen und Dörfer.',
          },
          {
            type: 'Geführte Tour',
            title: 'Bluefield Teefabrik',
            description:
              'Entdecken Sie das Erbe des Ceylon Tees bei einem geführten Besuch der bekannten Bluefield Teefabrik in Nuwara Eliya. Inmitten üppiger Teeplantagen und nebelverhangener Hügel erfahren Sie alles über den traditionellen Herstellungsprozess vom Blattpflücken bis zur fertigen Tasse.',
          },
          {
            type: 'Geführte Tour',
            title: 'Aussichtspunkt Ramboda Wasserfälle',
            description:
              'Genießen Sie spektakuläre Ausblicke auf die Ramboda Wasserfälle, einen der höchsten und malerischsten Wasserfälle Sri Lankas. Umgeben von Teeplantagen und nebligen Berglandschaften stürzt der Wasserfall über schroffe Felsen, ein beeindruckendes Naturschauspiel.',
          },
          {
            type: 'Unterkunft',
            title: 'Ramboda Falls Hotel',
            description: 'Übernachtung im Ramboda Falls Hotel (oder ähnlich): Halbpension.',
            extra: ['4 Sterne Hotel (Premium)', 'Eigenes Bad'],
          },
        ],
      },
      {
        title: 'Ella Abenteuer',
        activities: [
          {
            type: 'Geführte Tour',
            title: 'Nine Arch Bridge',
            description:
              'Besuchen Sie die berühmte Nine Arch Bridge, eines der meistfotografierten Wahrzeichen Sri Lankas und ein Meisterwerk kolonialer Eisenbahnbaukunst. Die aus Stein errichtete Brücke inmitten von Teeplantagen ist bis heute in Betrieb.',
          },
          {
            type: 'Geführte Tour',
            title: 'Lake Gregory',
            description:
              'Genießen Sie einen entspannten Besuch am malerischen Lake Gregory, einer der beliebtesten Freizeitattraktionen von Nuwara Eliya. Umgeben von Berglandschaften und kühlem Hochlandklima lädt der See zu Bootsfahrten, Spaziergängen und Fotografie ein.',
          },
          {
            type: 'Geführte Tour',
            title: 'Little Adam’s Peak',
            description:
              'Wandern Sie zum Little Adam’s Peak, einem der beliebtesten Aussichtspunkte Ellas. Der leichte, lohnende Aufstieg führt durch Teeplantagen und grüne Hügel bis zum Gipfel, wo ein 360 Grad Panoramablick auf den Ella Gap und die Täler wartet.',
          },
          {
            type: 'Unterkunft',
            title: 'La Ella Breeze Hotel',
            description: 'Übernachtung im La Ella Breeze Hotel (oder ähnlich): Halbpension.',
            extra: ['4 Sterne Hotel (Premium)', 'Frühstück', 'Eigenes Bad', 'Abendessen'],
          },
        ],
      },
      {
        title: 'Yala Nationalpark und Ravana Wasserfälle',
        activities: [
          {
            type: 'Geführte Tour',
            title: 'Yala Nationalpark',
            description:
              'Erleben Sie eine unvergessliche Safari im Yala Nationalpark, Sri Lankas berühmtestem Park und einem der besten Orte Asiens, um wilde Leoparden zu beobachten. Der Park beherbergt Elefanten, Lippenbären, Krokodile, Sikahirsche, Wildschweine, Büffel und über 215 Vogelarten.',
          },
          {
            type: 'Geführte Tour',
            title: 'Ravana Wasserfälle',
            description:
              'Besuchen Sie die atemberaubenden Ravana Wasserfälle, einen der schönsten und bekanntesten Wasserfälle Sri Lankas inmitten der Berge von Ella. Der Legende nach versteckte König Ravana hier Prinzessin Sita in nahegelegenen Höhlen.',
          },
          {
            type: 'Unterkunft',
            title: 'Mandara Resort Hotel',
            description: 'Übernachtung in Mirissa.',
            extra: ['Frühstück und Abendessen inklusive', '4 Sterne Hotel'],
          },
        ],
      },
      {
        title: 'Mirissa, Whale Watching und Wasseraktivitäten',
        activities: [
          {
            type: 'Whale Watching',
            title: 'Wal- und Delfinbeobachtung in Mirissa',
            description:
              'Erleben Sie ein unvergessliches Abenteuer mit Wal- und Delfinbeobachtung in Mirissa, Sri Lankas führendem Ziel für Meereswildtiere. Fahren Sie hinaus in den Indischen Ozean auf der Suche nach Blauwalen, Pottwalen, Brydewalen und verspielten Delfinschulen.',
          },
          {
            type: 'Schnorcheln',
            title: 'Schnorchelerlebnis in Mirissa',
            description:
              'Entdecken Sie die farbenfrohe Unterwasserwelt Mirissas bei einem spannenden Schnorchelausflug in kristallklarem, tropischem Wasser. Erkunden Sie bunte Korallenformationen und eine vielfältige Rifftierwelt entlang der Südküste Sri Lankas.',
          },
          {
            type: 'Schnorcheln',
            title: 'Schildkrötenschnorchelabenteuer in Mirissa',
            description:
              'Schwimmen Sie mit anmutigen Meeresschildkröten im warmen Wasser von Mirissa, einem der beliebtesten Meereserlebnisse Sri Lankas. Beobachten Sie Grüne Meeresschildkröten und Karettschildkröten zwischen Korallenriffen und tropischen Fischen.',
          },
          {
            type: 'Wasseraktivität',
            title: 'Sonnenuntergangskajaktour in Mirissa',
            description:
              'Erleben Sie einen tropischen Sonnenuntergang bei einer ruhigen Kajaktour entlang der malerischen Küste von Mirissa, während sich der Himmel in Orange, Rosa und Goldtöne verfärbt.',
          },
          {
            type: 'Bootsfahrt',
            title: 'Sonnenuntergangsbootsfahrt in Mirissa',
            description:
              'Gehen Sie an Bord für eine entspannte Sonnenuntergangsbootsfahrt in Mirissa mit Panoramablick auf die Südküste Sri Lankas. Beobachten Sie, wie die Sonne über dem Indischen Ozean versinkt, ein romantisches Erlebnis für die ganze Familie.',
          },
          {
            type: 'Unterkunft',
            title: 'Mandara Resort Hotel',
            description:
              'Verbringen Sie eine komfortable Übernachtung im Mandara Resort Hotel oder einem ähnlichen Strandhotel in Mirissa. Das Paket beinhaltet Halbpension mit Frühstück und Abendessen für einen angenehmen Aufenthalt an Sri Lankas schöner Südküste.',
            extra: ['4 Sterne Hotel (Premium)', 'Frühstück inklusive', 'Eigenes Bad', 'Abendessen inklusive'],
          },
        ],
      },
      {
        title: 'Mirissa und Abreise',
        activities: [
          {
            type: 'Natur- und Kulturerlebnis',
            title: 'Coconut Tree Hill Mirissa',
            description:
              'Besuchen Sie den ikonischen Coconut Tree Hill in Mirissa, einen der meistfotografierten Küstenaussichtspunkte Sri Lankas. Auf einer Klippe über dem türkisblauen Indischen Ozean gelegen, säumen hohe Kokospalmen diese malerische Landschaft.',
          },
          {
            type: 'Naturschutz',
            title: 'Meeresschildkröten Schutzprojekt',
            description:
              'Besuchen Sie ein Meeresschildkrötenschutzzentrum an der Südküste und erfahren Sie mehr über den Schutz der Meeresfauna, Brutprogramme und Rehabilitationsmaßnahmen.',
          },
          {
            type: 'Bootssafari',
            title: 'Madu Flusssafari',
            description:
              'Genießen Sie eine malerische Bootssafari durch die Mangrovenwälder und kleinen Inseln des Madu Flusses. Entdecken Sie den lokalen Zimtanbau und die vielfältige Feuchtgebietswelt.',
          },
          { type: 'Abreise', title: 'Abreisetransfer' },
        ],
      },
    ],
  },
  fr: {
 title: 'Circuit privé de 8 jours au Sri Lanka | Safari, culture, montagnes et plage',
 description:
 'Un circuit privé inoubliable de 8 jours au Sri Lanka, avec le safari de Wilpattu, Anuradhapura, Sigiriya, Kandy, les aventures d’Ella et un séjour reposant sur la côte sud.',
 duration: '8 jours',
 persons: '1 à 20 personnes',
 tourType: 'Circuit',
 overview:
 'Découvrez la faune, les royaumes antiques, les montagnes pittoresques et les plages dorées du Sri Lanka lors de ce circuit de 8 jours parfaitement équilibre. Ce voyage combine safari, sites classés UNESCO, paysages de montagne, plantations de thé, cascades et détente côtière, avec hébergement, petit déjeuner et dîner inclus, et transport privé.',
 includes: PACKAGE_INCLUDES.fr,
 excludes: PACKAGE_EXCLUDES.fr,
 seoIntro:
 'Huit jours, c’est la durée idéale pour découvrir des royaumes anciens, le spectaculaire pays des collines et une vraie conclusion en bord de mer, sans se presser. Ce circuit privé au Sri Lanka associe le coucher de soleil sur Pidurangala et le Rocher du Lion de Sigiriya aux temples grottes de Dambulla, aux rituels de la Relique de la Dent à Kandy et aux panoramas de la tour d’Ambuluwawa au dessus des plantations de thé. Ella offre le pont Nine Arch, Little Adam’s Peak et les chutes de Ravana, avant un safari aux léopards à Yala et deux nuits sur la côte de Mirissa pour l’observation des baleines, la plongée avec les tortues et le kayak au coucher du soleil. Sundown Tours inclut sept nuits dans des hôtels 4 étoiles, petit déjeuner et dîner inclus, les transferts aéroport et un chauffeur anglophone au kilométrage illimité dans votre véhicule privé. Les frais d’entrée et les activités nautiques optionnelles restent à votre discrétion, afin que vous puissiez privilégier la faune ou le temps de plage. Chaque jour associe patrimoine UNESCO et expériences immersives : sorties en catamaran au village, marchés d’épices et safaris en bateau près des plantations de cannelle, que les circuits en autocar omettent souvent.',
 highlights: [
 'Coucher de soleil à Pidurangala, Rocher du Lion de Sigiriya et temples grottes UNESCO de Dambulla',
 'Relique de la Dent Sacrée à Kandy, spectacle de danse traditionnelle et points de vue de la tour d’Ambuluwawa',
 'Nine Arch Bridge à Ella, Little Adam’s Peak et safari en jeep dans le parc national de Yala',
 'Observation des baleines et dauphins à Mirissa, plongée avec les tortues et activités nautiques au coucher du soleil',
 'Sept nuits dans des hôtels 4 étoiles soigneusement sélectionnés, petit déjeuner et dîner inclus, avec chauffeur privé et transferts aéroport',
 ],
 whoIsFor:
 'Parfait pour les primo visiteurs, les jeunes mariés et les familles actives qui souhaitent combiner culture, faune et journées à la plage dans un seul itinéraire. L’observation des baleines nécessite un départ matinal ; nous adaptons le rythme pour les voyageurs préférant plus de temps dans les temples que d’activités marines.',
 bestTimeNote:
 'Décembre à avril est idéal pour la saison des baleines à Mirissa et un temps sec sur la côte sud. Le Triangle culturel et le pays des collines se visitent toute l’année ; Yala peut fermer brièvement autour de septembre ; nous ajustons le choix du parc en conséquence.',
 faq: [
 {
 q: 'Combien de nuits d’hôtel sont incluses dans le circuit de 8 jours ?',
 a: 'Le forfait couvre sept nuits en hôtels 4 étoiles, petit déjeuner et dîner inclus le long du parcours, ainsi que la prise en charge et le retour à l’aéroport. Les déjeuners, les frais d’entrée des parcs et les billets de bateau pour l’observation des baleines sont payés sur place.',
 },
 {
 q: 'L’observation des baleines à Mirissa est garantie ?',
 a: 'Les observations de baleines sont très fréquentes de novembre à avril, mais la nature reste imprévisible. Nous réservons des opérateurs réputés pour le meilleur créneau matinal ; en cas de mer agitée, nous proposons plutôt la plongée avec les tortues ou une matinée plage détendue.',
 },
 {
 q: 'On peut remplacer Pidurangala par l’ascension complète du rocher de Sigiriya ?',
 a: 'Bien sûr. Le jour 2 est consacré au Rocher du Lion de Sigiriya tandis que le jour 1 utilise Pidurangala pour le coucher de soleil. Communiquez votre niveau de forme physique à notre équipe et nous pouvons inverser ou supprimer une ascension pour préserver vos genoux.',
 },
      {
        q: 'Comment réserver directement ce circuit privé de 8 jours au Sri Lanka ?',
        a: 'Envoyez vos dates, la taille du groupe et la catégorie d’hôtel souhaitée via le formulaire de réservation, WhatsApp ou par email. Notre équipe locale répond avec un prix clair et un programme sur mesure. Vous réservez directement chez nous, sans intermédiaire.',
      },
],
 days: [
 {
 title: 'Arrivée et Rocher de Pidurangala',
 activities: [
 { type: 'Arrivée', title: 'Arrivée' },
 {
 type: 'Visite guidée',
 title: 'Rocher de Pidurangala',
 description:
 'Débutez votre aventure sri lankaise par une randonnée mémorable jusqu’au rocher de Pidurangala, l’un des points de vue les plus spectaculaires du Triangle Culturel. Grimpez à travers d’anciens sites de temples et des formations rocheuses jusqu’au sommet, où un coucher de soleil inoubliable dévoile la forteresse de Sigiriya, les forêts luxuriantes et les lacs paisibles.',
 },
 {
 type: 'Hébergement',
 title: 'Kassapa Lions Rock, hôtel 4 étoiles',
 description: 'Hébergement à l’hôtel Kassapa Lions Rock, hôtel 4 étoiles (ou similaire), petit déjeuner et dîner inclus.',
 extra: ['Hôtel 4 étoiles (Premium)', 'Salle de bain privée', 'Dîner'],
 },
 ],
 },
 {
 title: 'Sigiriya et Dambulla',
 activities: [
 {
 type: 'Visite guidée',
 title: 'Rocher du Lion de Sigiriya',
 description:
 'Explorez la légendaire forteresse du Rocher du Lion de Sigiriya, site classé UNESCO et l’un des monuments les plus emblématiques du Sri Lanka. Construite au Ve siècle par le roi Kashyapa, cette citadelle s’élève à près de 200 mètres au dessus de la plaine et présente fresques, jardins, mur des miroirs et prouesses d’ingénierie remarquables.',
 },
 {
 type: 'Visite guidée',
 title: 'Village et lac de Hiriwadunna',
 description:
 'Vivez la vie rurale authentique du Sri Lanka lors d’une visite guidée du village traditionnel de Hiriwadunna. Traversez une campagne pittoresque, des lacs et des rizières tout en découvrant des traditions séculaires, avant une paisible balade en catamaran sur le lac du village.',
 },
 {
 type: 'Visite guidée',
 title: 'Temple des Grottes de Dambulla',
 description:
 'Visitez le magnifique Temple des Grottes de Dambulla, le plus grand et le mieux préservé complexe de grottes du Sri Lanka, classé UNESCO. Vieux de plus de 2 000 ans, ce lieu de pèlerinage abrite cinq sanctuaires ornés de fresques bouddhistes et de statues remarquablement conservées.',
 },
 {
 type: 'Visite guidée',
 title: 'Marché économique de Dambulla',
 description:
 'Explorez le marché de gros de Dambulla, le plus grand marché de fruits et légumes du Sri Lanka. Découvrez l’effervescence des commerçants venus de toute l’île et la variété colorée de fruits tropicaux, légumes et épices.',
 },
 {
 type: 'Hébergement',
 title: 'Kassapa Lions Rock, hôtel 4 étoiles',
 description: 'Nuit, petit déjeuner et dîner inclus.',
 extra: ['Petit déjeuner', 'Dîner'],
 },
 ],
 },
 {
 title: 'Visite de la ville de Kandy',
 activities: [
 {
 type: 'Visite guidée',
 title: 'Sri Dalada Maligawa',
 description:
 'Visitez le célèbre Temple de la Dent Sacrée (Sri Dalada Maligawa), l’un des sites de pèlerinage bouddhistes les plus sacrés au monde et un site classé UNESCO dans la ville historique de Kandy. Admirez son architecture kandyenne, ses sculptures raffinées et ses sanctuaires aux toits dorés.',
 },
 {
 type: 'Visite guidée',
 title: 'Kandy Lake Club : Spectacle de danse culturelle',
 description:
 'Découvrez les traditions vivantes du Sri Lanka lors du célèbre spectacle de danse de Kandy, avec percussions traditionnelles, danses folkloriques énergiques, costumes colorés et numéros de marche sur le feu.',
 },
 {
 type: 'Visite guidée',
 title: 'Temple Sri Muthumariamman',
 description:
 'Explorez le magnifique temple Sri Muthumariamman, l’un des plus beaux temples hindous du Sri Lanka. Réputé pour son architecture colorée de style dravidien et ses sculptures détaillées, il symbolise l’héritage multiculturel du pays.',
 },
 {
 type: 'Visite guidée',
 title: 'Nalanda Gedige',
 description:
 'Découvrez le mystérieux Nalanda Gedige, près de Matale, l’un des monuments historiques les plus singuliers du Sri Lanka. Cette structure en pierre vieille de plus de mille ans mêle influences hindoues et bouddhistes dans un cadre paisible.',
 },
 {
 type: 'Hébergement',
 title: 'Thilanka Hotel Kandy, hôtel 4 étoiles',
 description: 'Hébergement au Thilanka Hotel Kandy, hôtel 4 étoiles (ou similaire), petit déjeuner et dîner inclus.',
 extra: ['Hôtel 4 étoiles (Premium)', 'Salle de bain privée'],
 },
 ],
 },
 {
 title: 'Nuwara Eliya via les chutes de Ramboda',
 activities: [
 {
 type: 'Visite guidée',
 title: 'Jardins botaniques royaux',
 description:
 'Explorez les célèbres jardins botaniques royaux de Peradeniya, l’un des plus grands et plus beaux jardins botaniques d’Asie. Sur plus de 147 hectares, découvrez plus de 4 000 espèces de plantes, dont des orchidées rares, une allée de palmiers et des plantes médicinales.',
 },
 {
 type: 'Visite guidée',
 title: 'Tour d’Ambuluwawa',
 description:
 'Visitez le complexe de biodiversité d’Ambuluwawa et grimpez à sa célèbre tour, l’un des points de vue les plus originaux du Sri Lanka. Perchée au sommet d’une montagne, elle offre une vue panoramique à 360° sur les chaînes montagneuses, forêts, rivières et plantations de thé.',
 },
 {
 type: 'Visite guidée',
 title: 'Fabrique de thé Bluefield',
 description:
 'Découvrez l’héritage du thé de Ceylan lors d’une visite guidée de la réputée usine Bluefield à Nuwara Eliya. Au cœur de plantations vallonnées et de collines embrumées, apprenez tout du processus de fabrication du thé, de la cueillette à la tasse.',
 },
 {
 type: 'Visite guidée',
 title: 'Point de vue des chutes de Ramboda',
 description:
 'Admirez les spectaculaires chutes de Ramboda, parmi les plus hautes et les plus pittoresques du Sri Lanka. Nichée entre plantations de thé et paysages montagneux embrumés, la cascade dévale des falaises rocheuses pour un spectacle naturel impressionnant.',
 },
 {
 type: 'Hébergement',
 title: 'Ramboda Falls Hotel',
 description: 'Hébergement au Ramboda Falls Hotel (ou similaire), petit déjeuner et dîner inclus.',
 extra: ['Hôtel 4 étoiles (Premium)', 'Salle de bain privée'],
 },
 ],
 },
 {
 title: 'Aventures à Ella',
 activities: [
 {
 type: 'Visite guidée',
 title: 'Nine Arch Bridge',
 description:
 'Visitez l’emblématique Nine Arch Bridge, l’un des sites les plus photographiés du Sri Lanka et un chef d’œuvre de l’ingénierie ferroviaire coloniale. Ce pont de pierre, construit sans acier au cœur des plantations de thé d’Ella, reste aujourd’hui un pont ferroviaire actif.',
 },
 {
 type: 'Visite guidée',
 title: 'Lake Gregory',
 description:
 'Profitez d’une visite reposante au pittoresque lac Gregory, l’une des attractions les plus populaires de Nuwara Eliya. Entouré de paysages montagneux et d’un climat frais, il invite à la balade, la photographie et les activités nautiques.',
 },
 {
 type: 'Visite guidée',
 title: 'Little Adam’s Peak',
 description:
 'Partez pour une randonnée pittoresque jusqu’au Little Adam’s Peak, l’un des points de vue les plus prisés d’Ella. Cette ascension facile traverse plantations de thé et collines verdoyantes jusqu’à un panorama à 360° sur l’Ella Gap et les vallées environnantes.',
 },
 {
 type: 'Hébergement',
 title: 'La Ella Breeze Hotel',
 description: 'Hébergement au La Ella Breeze Hotel (ou similaire), petit déjeuner et dîner inclus.',
 extra: ['Hôtel 4 étoiles (Premium)', 'Petit déjeuner', 'Salle de bain privée', 'Dîner'],
 },
 ],
 },
 {
 title: 'Parc national de Yala et chutes de Ravana',
 activities: [
 {
 type: 'Visite guidée',
 title: 'Parc national de Yala',
 description:
 'Partez pour un safari inoubliable dans le parc national de Yala, le plus célèbre du Sri Lanka et l’un des meilleurs endroits d’Asie pour observer les léopards sauvages. Le parc abrite éléphants, ours lippus, crocodiles, cerfs tachetés, sangliers, buffles et plus de 215 espèces d’oiseaux.',
 },
 {
 type: 'Visite guidée',
 title: 'Chutes de Ravana',
 description:
 'Visitez les magnifiques chutes de Ravana, parmi les plus belles et emblématiques cascades du Sri Lanka, au cœur des montagnes d’Ella. Selon la légende, le roi Ravana y aurait caché la princesse Sita dans des grottes voisines.',
 },
 {
 type: 'Hébergement',
 title: 'Mandara Resort Hotel',
 description: 'Nuit à Mirissa.',
 extra: ['Petit déjeuner et dîner inclus', 'Hôtel 4 étoiles'],
 },
 ],
 },
 {
 title: 'Mirissa : Observation des baleines et activités nautiques',
 activities: [
 {
 type: 'Observation des baleines',
 title: 'Observation des baleines et dauphins de Mirissa',
 description:
 'Partez pour une inoubliable sortie d’observation des baleines et dauphins à Mirissa, la destination phare du Sri Lanka pour la faune marine. Naviguez en haute mer à la recherche de baleines bleues, cachalots, baleines de Bryde et de bancs de dauphins joueurs.',
 },
 {
 type: 'Plongée avec tuba',
 title: 'Snorkeling sur les sites de baleines de Mirissa',
 description:
 'Découvrez les fonds marins colorés de Mirissa lors d’une séance de snorkeling dans des eaux tropicales cristallines. Explorez formations coralliennes et poissons de récif le long de la côte sud du Sri Lanka.',
 },
 {
 type: 'Plongée avec tuba',
 title: 'Aventure snorkeling avec les tortues de Mirissa',
 description:
 'Nagez auprès de gracieuses tortues marines dans les eaux chaudes de Mirissa, l’une des activités marines les plus populaires du Sri Lanka. Observez tortues vertes et tortues imbriquées parmi poissons tropicaux et récifs coralliens.',
 },
 {
 type: 'Activité nautique',
 title: 'Sortie kayak au coucher du soleil à Mirissa',
 description:
 'Vivez la magie d’un coucher de soleil tropical lors d’une paisible sortie en kayak le long de la côte pittoresque de Mirissa, tandis que le ciel se pare de teintes orangées, roses et dorées.',
 },
 {
 type: 'Sortie en bateau',
 title: 'Balade en bateau au coucher du soleil à Mirissa',
 description:
 'Embarquez pour une croisière reposante au coucher du soleil à Mirissa, avec vue panoramique sur la côte sud du Sri Lanka. Regardez le soleil disparaître dans l’océan Indien lors de cette expérience romantique et familiale.',
 },
 {
 type: 'Hébergement',
 title: 'Mandara Resort Hotel',
 description:
 'Profitez d’une nuit confortable au Mandara Resort Hotel ou dans un établissement balnéaire similaire à Mirissa. Le forfait comprend le petit déjeuner et le dîner pour un séjour agréable sur la magnifique côte sud du Sri Lanka.',
 extra: ['Hôtel 4 étoiles (Premium)', 'Petit déjeuner inclus', 'Salle de bain privée', 'Dîner inclus'],
 },
 ],
 },
 {
 title: 'Mirissa et départ',
 activities: [
 {
 type: 'Expérience nature et culture',
 title: 'Coconut Tree Hill Mirissa',
 description:
 'Visitez l’emblématique Coconut Tree Hill à Mirissa, l’un des points de vue côtiers les plus photographiés du Sri Lanka. Perché sur une falaise dominant les eaux turquoise de l’océan Indien, ce site borde de cocotiers offre un cadre tropical de carte postale.',
 },
 {
 type: 'Conservation',
 title: 'Projet de conservation des tortues marines',
 description:
 'Visitez un centre de conservation des tortues marines sur la côte sud et découvrez les efforts de protection de la faune marine, les programmes d’écloserie et de réhabilitation.',
 },
 {
 type: 'Safari en bateau',
 title: 'Safari sur la rivière Madu',
 description:
 'Profitez d’un safari en bateau pittoresque à travers les mangroves et petites îles de la rivière Madu. Découvrez la culture locale de la cannelle et une faune de zones humides variée.',
 },
 { type: 'Départ', title: 'Transfert de départ' },
 ],
 },
 ],
 },
  it: {
    title: 'Tour privato di 8 giorni in Sri Lanka | Safari, cultura, montagne e mare',
    description:
      'Un indimenticabile tour privato di 8 giorni in Sri Lanka con il safari a Wilpattu, Anuradhapura, Sigiriya, Kandy, le avventure di Ella e un relax finale sulla costa meridionale.',
    duration: '8 giorni',
    persons: '1 a 20 persone',
    tourType: 'Tour completo',
    overview:
      'Scoprite la fauna selvatica, gli antichi regni, le montagne panoramiche e le spiagge dorate dello Sri Lanka in questo tour di 8 giorni perfettamente equilibrato. Il viaggio unisce safari, siti UNESCO, paesaggi di montagna, piantagioni di tè, cascate ed esperienze costiere rilassanti, con pernottamento con colazione e cena e trasporto privato.',
    includes: PACKAGE_INCLUDES.it,
    excludes: PACKAGE_EXCLUDES.it,
    seoIntro:
      'Otto giorni sono la durata ideale per antichi regni, il fascino drammatico delle colline e un vero finale in spiaggia, senza fretta. Questo tour privato in Sri Lanka abbina il tramonto a Pidurangala e il Lion Rock di Sigiriya ai templi rupestri di Dambulla, ai rituali della Reliquia del Dente a Kandy e ai panorami della Torre di Ambuluwawa sopra le piantagioni di tè. Ella offre il ponte Nine Arch, Little Adam’s Peak e le cascate di Ravana, prima di un safari ai leopardi a Yala e due notti sulla costa di Mirissa per l’osservazione delle balene, lo snorkeling con le tartarughe e il kayak al tramonto. Sundown Tours include sette notti con colazione e cena in hotel 4 stelle, i transfer aeroportuali e un autista di lingua inglese con chilometraggio illimitato nel vostro veicolo privato. I biglietti d’ingresso e le attività marine opzionali restano a vostra discrezione, così potete concentrarvi maggiormente sulla fauna selvatica o sul tempo in spiaggia. Ogni giorno unisce patrimonio UNESCO ed esperienze pratiche: gite in catamarano nei villaggi, mercati delle spezie e safari in barca tra le piantagioni di cannella che i tour in autobus spesso saltano.',
    highlights: [
      'Tramonto a Pidurangala, Lion Rock di Sigiriya e templi rupestri UNESCO di Dambulla',
      'Sacra Reliquia del Dente a Kandy, spettacolo di danza tradizionale e panorami dalla Torre di Ambuluwawa',
      'Nine Arch Bridge a Ella, Little Adam’s Peak e safari in jeep nel Parco Nazionale di Yala',
      'Osservazione di balene e delfini a Mirissa, snorkeling con le tartarughe e attività acquatiche al tramonto',
      'Sette notti con colazione e cena in hotel da 4 stelle attentamente selezionati, con autista privato e transfer aeroportuali',
    ],
    whoIsFor:
      'Perfetto per chi visita lo Sri Lanka per la prima volta, le coppie in luna di miele e le famiglie attive che desiderano unire cultura, fauna selvatica e giornate in spiaggia in un unico itinerario. L’osservazione delle balene richiede una partenza anticipata; per chi preferisce più tempo nei templi rispetto alle attività marine adattiamo il ritmo.',
    bestTimeNote:
      'Da dicembre ad aprile è il periodo migliore per la stagione delle balene a Mirissa e per il clima secco sulla costa meridionale. Il Triangolo Culturale e le colline si visitano tutto l’anno; Yala può chiudere brevemente intorno a settembre; adattiamo di conseguenza la scelta del parco.',
    faq: [
      {
        q: 'Quante notti in hotel sono incluse nel tour di 8 giorni?',
        a: 'Il pacchetto comprende sette notti in hotel 4 stelle con colazione e cena lungo il percorso, oltre al prelievo e riaccompagnamento in aeroporto. Pranzi, biglietti d’ingresso ai parchi e biglietti per l’osservazione delle balene si pagano in loco.',
      },
      {
        q: 'L’osservazione delle balene a Mirissa è garantita?',
        a: 'Gli avvistamenti di balene sono molto frequenti da novembre ad aprile, ma la natura resta imprevedibile. Prenotiamo operatori affidabili per la fascia orario migliore del mattino; in caso di mare agitato proponiamo lo snorkeling con le tartarughe o una tranquilla mattinata in spiaggia.',
      },
      {
        q: 'Possiamo sostituire Pidurangala con la scalata completa alla Rocca di Sigiriya?',
        a: 'Certamente. Il secondo giorno è dedicato al Lion Rock di Sigiriya, mentre il primo giorno prevede Pidurangala per il tramonto. Comunicateci il vostro livello di forma fisica e potremo invertire o eliminare una delle due scalate per proteggere le vostre ginocchia.',
      },
      {
        q: 'Come prenoto direttamente questo tour privato di 8 giorni in Sri Lanka?',
        a: 'Inviate date di viaggio, numero di persone e categoria di hotel desiderata tramite il modulo di prenotazione, WhatsApp o email. Il nostro team locale risponde con un prezzo chiaro e un programma su misura. Prenotate direttamente con noi, senza intermediari.',
      },
],
    days: [
      {
        title: 'Arrivo e Roccia di Pidurangala',
        activities: [
          { type: 'Arrivo', title: 'Arrivo' },
          {
            type: 'Tour guidato',
            title: 'Roccia di Pidurangala',
            description:
              'Iniziate la vostra avventura in Sri Lanka con un’escursione memorabile alla Roccia di Pidurangala, uno dei punti panoramici più spettacolari del Triangolo Culturale. Attraverso antichi templi e formazioni rocciose raggiungerete la cima, dove un tramonto indimenticabile svela la Rocca di Sigiriya, foreste lussureggianti e laghi tranquilli.',
          },
          {
            type: 'Sistemazione',
            title: 'Kassapa Lions Rock, hotel 4 stelle',
            description: 'Pernottamento presso l’Hotel Kassapa Lions Rock, hotel 4 stelle (o simile), con colazione e cena.',
            extra: ['Hotel 4 stelle (Premium)', 'Bagno privato', 'Cena'],
          },
        ],
      },
      {
        title: 'Sigiriya e Dambulla',
        activities: [
          {
            type: 'Tour guidato',
            title: 'Roccia del Leone di Sigiriya',
            description:
              'Esplorate la leggendaria Fortezza della Roccia del Leone di Sigiriya, sito UNESCO, è uno dei simboli più iconici dello Sri Lanka. Costruita nel V secolo dal re Kashyapa, questa cittadella rocciosa si innalza per quasi 200 metri e custodisce affreschi, giardini, il Muro a specchio e straordinarie opere di ingegneria.',
          },
          {
            type: 'Tour guidato',
            title: 'Villaggio e lago di Hiriwadunna',
            description:
              'Vivete l’autentica vita rurale dello Sri Lanka con una visita guidata al villaggio tradizionale di Hiriwadunna. Attraversate campagne pittoresche, laghi e risaie scoprendo tradizioni secolari, con una tranquilla gita in catamarano sul lago del villaggio.',
          },
          {
            type: 'Tour guidato',
            title: 'Tempio delle Grotte di Dambulla',
            description:
              'Visitate il magnifico Tempio delle Grotte di Dambulla, il complesso rupestre più grande e meglio conservato dello Sri Lanka e sito UNESCO. Con oltre 2.000 anni di storia, questo luogo di pellegrinaggio custodisce cinque santuari con affreschi buddisti e statue ben conservate.',
          },
          {
            type: 'Tour guidato',
            title: 'Mercato economico di Dambulla',
            description:
              'Scoprite il vivace mercato all’ingrosso di Dambulla, il più grande mercato di frutta e verdura dello Sri Lanka. Osservate il fermento di commercianti provenienti da tutta l’isola e la varietà colorata di frutti tropicali, verdure e spezie.',
          },
          {
            type: 'Sistemazione',
            title: 'Kassapa Lions Rock, hotel 4 stelle',
            description: 'Pernottamento con colazione e cena.',
            extra: ['Colazione', 'Cena'],
          },
        ],
      },
      {
        title: 'Tour della città di Kandy',
        activities: [
          {
            type: 'Tour guidato',
            title: 'Sri Dalada Maligawa',
            description:
              'Visitate il celebre Tempio del Dente del Buddha (Sri Dalada Maligawa), uno dei luoghi di pellegrinaggio buddisti più sacri al mondo e sito UNESCO nella storica città di Kandy. Ammirate l’architettura kandyana, gli intagli e i santuari dai tetti dorati.',
          },
          {
            type: 'Tour guidato',
            title: 'Kandy Lake Club: Spettacolo di danza tradizionale',
            description:
              'Scoprite le vivaci tradizioni dello Sri Lanka con il famoso spettacolo di danza di Kandy: percussioni tradizionali, danze folkloristiche energiche, costumi colorati ed esibizioni di fuoco.',
          },
          {
            type: 'Tour guidato',
            title: 'Tempio Sri Muthumariamman',
            description:
              'Esplorate il magnifico Tempio Sri Muthumariamman, uno dei templi induisti più belli dello Sri Lanka. Noto per l’architettura colorata in stile dravidico e le sculture dettagliate, simboleggia il patrimonio multiculturale del paese.',
          },
          {
            type: 'Tour guidato',
            title: 'Nalanda Gedige',
            description:
              'Scoprite il misterioso Nalanda Gedige, vicino a Matale, uno dei monumenti storici più singolari dello Sri Lanka. Questa struttura in pietra millenaria unisce influenze induiste e buddiste in un paesaggio pacifico.',
          },
          {
            type: 'Sistemazione',
            title: 'Thilanka Hotel Kandy, hotel 4 stelle',
            description: 'Pernottamento al Thilanka Hotel Kandy, hotel 4 stelle (o simile), con colazione e cena.',
            extra: ['Hotel 4 stelle (Premium)', 'Bagno privato'],
          },
        ],
      },
      {
        title: 'Nuwara Eliya attraverso le cascate di Ramboda',
        activities: [
          {
            type: 'Tour guidato',
            title: 'Giardini botanici reali',
            description:
              'Esplorate i celebri Giardini Botanici Reali di Peradeniya, uno dei più grandi e belli dell’Asia. Su oltre 147 acri troverete più di 4.000 specie vegetali, tra cui orchidee rare, viali di palme e piante medicinali.',
          },
          {
            type: 'Tour guidato',
            title: 'Torre di Ambuluwawa',
            description:
              'Visitate il complesso di biodiversità di Ambuluwawa e salite sulla sua famosa torre, uno dei punti panoramici più singolari dello Sri Lanka. In cima a un monte, offre una vista a 360° su catene montuose, foreste, fiumi e piantagioni di tè.',
          },
          {
            type: 'Tour guidato',
            title: 'Fabbrica di tè Bluefield',
            description:
              'Scoprite l’eredità del tè di Ceylon con una visita guidata alla rinomata fabbrica Bluefield a Nuwara Eliya. Tra piantagioni ondulate e colline nebbiose, conoscerete il processo di produzione del tè dalla raccolta alla tazza.',
          },
          {
            type: 'Tour guidato',
            title: 'Punto panoramico delle cascate di Ramboda',
            description:
              'Ammirate le spettacolari Cascate di Ramboda, tra le più alte e pittoresche dello Sri Lanka. Circondate da piantagioni di tè e paesaggi montani nebbiosi, precipitano su scogliere rocciose in uno spettacolo naturale straordinario.',
          },
          {
            type: 'Sistemazione',
            title: 'Ramboda Falls Hotel',
            description: 'Pernottamento al Ramboda Falls Hotel (o simile), con colazione e cena.',
            extra: ['Hotel 4 stelle (Premium)', 'Bagno privato'],
          },
        ],
      },
      {
        title: 'Avventure a Ella',
        activities: [
          {
            type: 'Tour guidato',
            title: 'Nine Arch Bridge',
            description:
              'Visitate l’iconico Nine Arch Bridge, uno dei luoghi più fotografati dello Sri Lanka e un capolavoro dell’ingegneria ferroviaria coloniale. Costruito in pietra senza acciaio tra le piantagioni di tè di Ella, e ancora oggi un ponte ferroviario attivo.',
          },
          {
            type: 'Tour guidato',
            title: 'Lake Gregory',
            description:
              'Concedetevi una visita rilassante al pittoresco Lake Gregory, una delle attrazioni più amate di Nuwara Eliya. Circondato da paesaggi montani e clima fresco, invita a passeggiate, fotografia e gite in barca.',
          },
          {
            type: 'Tour guidato',
            title: 'Little Adam’s Peak',
            description:
              'Percorrete un sentiero panoramico fino al Little Adam’s Peak, uno dei punti panoramici più amati di Ella. La facile salita attraversa piantagioni di tè e colline verdi fino a una vista a 360° sull’Ella Gap e le valli circostanti.',
          },
          {
            type: 'Sistemazione',
            title: 'La Ella Breeze Hotel',
            description: 'Pernottamento al La Ella Breeze Hotel (o simile), con colazione e cena.',
            extra: ['Hotel 4 stelle (Premium)', 'Colazione', 'Bagno privato', 'Cena'],
          },
        ],
      },
      {
        title: 'Parco Nazionale di Yala e Cascate di Ravana',
        activities: [
          {
            type: 'Tour guidato',
            title: 'Parco Nazionale di Yala',
            description:
              'Vivete un safari indimenticabile nel Parco Nazionale di Yala, il più famoso dello Sri Lanka e uno dei migliori luoghi in Asia per osservare i leopardi selvatici. Il parco ospita elefanti, orsi labiati, coccodrilli, cervi pomellati, cinghiali, bufali e oltre 215 specie di uccelli.',
          },
          {
            type: 'Tour guidato',
            title: 'Cascate di Ravana',
            description:
              'Visitate le splendide Cascate di Ravana, tra le più belle e iconiche dello Sri Lanka, tra le montagne di Ella. Secondo la leggenda, il re Ravana vi avrebbe nascosto la principessa Sita in grotte vicine.',
          },
          {
            type: 'Sistemazione',
            title: 'Mandara Resort Hotel',
            description: 'Pernottamento a Mirissa.',
            extra: ['Colazione e cena incluse', 'Hotel 4 stelle'],
          },
        ],
      },
      {
        title: 'Mirissa: avvistamento di balene e attività acquatiche',
        activities: [
          {
            type: 'Whale watching',
            title: 'Whale e dolphin watching a Mirissa',
            description:
              'Vivete un’indimenticabile avventura di avvistamento delle balene a Mirissa, la principale destinazione dello Sri Lanka per la fauna marina. Naviga al largo alla ricerca di balenottere azzurre, capodogli, balenottere di Bryde e allegri branchi di delfini.',
          },
          {
            type: 'Snorkeling',
            title: 'Snorkeling sui siti delle balene di Mirissa',
            description:
              'Scoprite il vivace mondo sottomarino di Mirissa con un’emozionante esperienza di snorkeling in acque tropicali cristalline, tra formazioni coralline e pesci di barriera lungo la costa meridionale.',
          },
          {
            type: 'Snorkeling',
            title: 'Avventura di snorkeling con le tartarughe a Mirissa',
            description:
              'Nuotate accanto a graziose tartarughe marine nelle acque calde di Mirissa, una delle attività marine più amate dello Sri Lanka. Osservate tartarughe verdi ed embricate tra pesci tropicali e barriere coralline.',
          },
          {
            type: 'Attività acquatica',
            title: 'Gita in kayak al tramonto a Mirissa',
            description:
              'Vivete la magia di un tramonto tropicale con una tranquilla escursione in kayak lungo la pittoresca costa di Mirissa, mentre il cielo si tinge di arancione, rosa e oro.',
          },
          {
            type: 'Gita in barca',
            title: 'Gita in barca al tramonto a Mirissa',
            description:
              'Salpate per una rilassante crociera al tramonto a Mirissa con vista panoramica sulla costa meridionale dello Sri Lanka, osservando il sole scomparire nell’Oceano Indiano.',
          },
          {
            type: 'Sistemazione',
            title: 'Mandara Resort Hotel',
            description:
              'Godetevi un comodo pernottamento al Mandara Resort Hotel o in una struttura balneare simile a Mirissa. Il pacchetto include la colazione e cena con colazione e cena per un soggiorno piacevole sulla splendida costa meridionale.',
            extra: ['Hotel 4 stelle (Premium)', 'Colazione inclusa', 'Bagno privato', 'Cena inclusa'],
          },
        ],
      },
      {
        title: 'Mirissa e partenza',
        activities: [
          {
            type: 'Esperienza natura e cultura',
            title: 'Coconut Tree Hill Mirissa',
            description:
              'Visitate l’iconica Coconut Tree Hill a Mirissa, uno dei punti panoramici costieri più fotografati dello Sri Lanka. Su una scogliera che domina le acque turchesi dell’Oceano Indiano, questo luogo bordato di palme da cocco offre un paesaggio tropicale da cartolina.',
          },
          {
            type: 'Conservazione',
            title: 'Progetto di conservazione delle tartarughe marine',
            description:
              'Visitate un centro di conservazione delle tartarughe marine sulla costa meridionale e scoprite gli sforzi di protezione della fauna marina, i programmi di incubazione e riabilitazione.',
          },
          {
            type: 'Safari in barca',
            title: 'Safari sul fiume Madu',
            description:
              'Godetevi un pittoresco safari in barca tra le foreste di mangrovie e le piccole isole del fiume Madu, scoprendo la coltivazione locale della cannella e la ricca fauna delle zone umide.',
          },
          { type: 'Partenza', title: 'Trasferimento di partenza' },
        ],
      },
    ],
  },
  es: {
    title: 'Tour privado de 8 días por Sri Lanka | Safari, cultura, montañas y playa',
    description:
      'Un inolvidable tour privado de 8 días por Sri Lanka que incluye el safari de Wilpattu, Anuradhapura, Sigiriya, Kandy, aventuras en Ella y una relajante estancia en la costa sur.',
    duration: '8 días',
    persons: 'de 1 a 20 personas',
    tourType: 'Circuito',
    overview:
      'Descubra la fauna, los antiguos reinos, las montañas escénicas y las playas doradas de Sri Lanka en este circuito de 8 días perfectamente equilibrado. El viaje combina safari, sitios declarados Patrimonio de la Humanidad, paisajes de montaña, plantaciones de té, cascadas y experiencias costeras relajantes, con alojamiento con desayuno y cena y transporte privado.',
    includes: PACKAGE_INCLUDES.es,
    excludes: PACKAGE_EXCLUDES.es,
    seoIntro:
      'Ocho días son la duración perfecta para reinos antiguos, el espectacular paisaje de las colinas y un auténtico final de playa, sin prisas. Este circuito privado por Sri Lanka combina el atardecer en Pidurangala y el Lion Rock de Sigiriya con los templos rupestres de Dambulla, los rituales de la Reliquia del Diente en Kandy y las vistas panorámicas de la Torre de Ambuluwawa sobre las plantaciones de té. Ella ofrece el puente Nine Arch, Little Adam’s Peak y las cataratas de Ravana, antes de un safari de leopardos en Yala y dos noches en la costa de Mirissa para el avistamiento de ballenas, el esnorquel con tortugas y el kayak al atardecer. Sundown Tours incluye siete noches con desayuno y cena en hoteles de 4 estrellas, traslados al aeropuerto y un chofer de habla inglesa con kilometraje ilimitado en su vehículo privado. Las entradas y las actividades marinas opcionales quedan a su discreción, para que pueda centrarse más en la fauna o en el tiempo de playa. Cada día combina patrimonio UNESCO con experiencias prácticas: paseos en catamarán por pueblos, mercados de especias y safaris en barco entre plantaciones de canela, que los tours en autobús suelen omitir.',
    highlights: [
      'Atardecer en Pidurangala, Lion Rock de Sigiriya y templos rupestres UNESCO de Dambulla',
      'Templo del Diente de Buda en Kandy, espectáculo de danza tradicional y vistas desde la Torre de Ambuluwawa',
      'Nine Arch Bridge en Ella, Little Adam’s Peak y safari en jeep por el Parque Nacional de Yala',
      'Avistamiento de ballenas y delfines en Mirissa, esnorquel con tortugas y actividades acuáticas al atardecer',
      'Siete noches con desayuno y cena en hoteles de 4 estrellas cuidadosamente seleccionados, con chofer privado y traslados al aeropuerto',
    ],
    whoIsFor:
      'Perfecto para quienes visitan Sri Lanka por primera vez, parejas en luna de miel y familias activas que desean combinar cultura, fauna y días de playa en un solo itinerario. El avistamiento de ballenas requiere salir temprano; para quienes prefieren más tiempo en templos que en actividades marinas, adaptamos el ritmo.',
    bestTimeNote:
      'De diciembre a abril es la mejor época para la temporada de ballenas en Mirissa y el clima seco en la costa sur. El Triángulo Cultural y las tierras altas se visitan todo el año; Yala puede cerrar brevemente alrededor de septiembre, por lo que ajustamos la elección del parque en consecuencia.',
    faq: [
      {
        q: '¿Cuántas noches de hotel están incluidas en el circuito de 8 días?',
        a: 'El paquete incluye siete noches en hoteles de 4 estrellas con desayuno y cena a lo largo de la ruta, además de la recogida y el traslado al aeropuerto. El almuerzo, las entradas a los parques y los tickets del barco para el avistamiento de ballenas se pagan in situ.',
      },
      {
        q: '¿Está garantizado el avistamiento de ballenas en Mirissa?',
        a: 'Los avistamientos de ballenas son muy frecuentes de noviembre a abril, pero la naturaleza es impredecible. Reservamos operadores de confianza en el mejor horario matutino; si el mar está agitado, proponemos como alternativa el esnorquel con tortugas o una mañana tranquila de playa.',
      },
      {
        q: '¿Podemos cambiar Pidurangala por la subida completa a la roca de Sigiriya?',
        a: 'Por supuesto. El segundo día se centra en el Lion Rock de Sigiriya, mientras que el primer día utiliza Pidurangala para el atardecer. Indíquenos su nivel de forma física y podremos invertir o eliminar una de las subidas para proteger sus rodillas.',
      },
      {
        q: '¿Cómo reservo directamente este tour privado de 8 días por Sri Lanka?',
        a: 'Envíenos sus fechas de viaje, el tamaño del grupo y la categoría de hotel que prefiere a través del formulario de reserva, WhatsApp o email. Nuestro equipo local responde con un precio claro y un plan a medida. Usted reserva directamente con nosotros, sin intermediarios.',
      },
],
    days: [
      {
        title: 'Llegada y Roca de Pidurangala',
        activities: [
          { type: 'Llegada', title: 'Llegada' },
          {
            type: 'Visite guiada',
            title: 'Roca de Pidurangala',
            description:
              'Comience su aventura en Sri Lanka con una memorable caminata a la Roca de Pidurangala, uno de los miradores más espectaculares del Triángulo Cultural. A través de antiguos templos y formaciones rocosas llegará a la cima, donde un inolvidable atardecer revela la Roca Fortaleza de Sigiriya, bosques exuberantes y lagos tranquilos.',
          },
          {
            type: 'Alojamiento',
            title: 'Kassapa Lions Rock, hotel de 4 estrellas',
            description: 'Alojamiento en el Hotel Kassapa Lions Rock, hotel de 4 estrellas (o similar), con desayuno y cena.',
            extra: ['Hotel 4 estrellas (Premium)', 'Baño privado', 'Cena'],
          },
        ],
      },
      {
        title: 'Sigiriya y Dambulla',
        activities: [
          {
            type: 'Visite guiada',
            title: 'Roca Fortaleza del León de Sigiriya',
            description:
              'Explore la legendaria Roca Fortaleza del León de Sigiriya, sitio Patrimonio de la Humanidad y uno de los símbolos más icónicos de Sri Lanka. Construida en el siglo V por el rey Kashyapa, esta ciudadela se eleva casi 200 metros sobre la llanura y alberga frescos, jardines, el Muro del Espejo y notables logros de ingeniería.',
          },
          {
            type: 'Visite guiada',
            title: 'Aldea y lago de Hiriwadunna',
            description:
              'Viva la auténtica vida rural de Sri Lanka con una visita guiada al pueblo tradicional de Hiriwadunna. Recorra campos pintorescos, lagos y arrozales mientras descubre tradiciones centenarias, con un tranquilo paseo en catamarán por el lago del pueblo.',
          },
          {
            type: 'Visite guiada',
            title: 'Templo de las Cuevas de Dambulla',
            description:
              'Visite el magnífico Templo de las Cuevas de Dambulla, el complejo rupestre más grande y mejor conservado de Sri Lanka, declarado Patrimonio de la Humanidad. Con más de 2.000 años de historia, este lugar de peregrinación alberga cinco santuarios con murales budistas y estatuas bien conservadas.',
          },
          {
            type: 'Visite guiada',
            title: 'Mercado económico de Dambulla',
            description:
              'Descubra el animado mercado mayorista de Dambulla, el mayor mercado de frutas y verduras de Sri Lanka. Observe el bullicio de comerciantes de toda la isla y la colorida variedad de frutas tropicales, verduras y especias.',
          },
          {
            type: 'Alojamiento',
            title: 'Kassapa Lions Rock, hotel de 4 estrellas',
            description: 'Noche con desayuno y cena.',
            extra: ['Desayuno', 'Cena'],
          },
        ],
      },
      {
        title: 'Recorrido por la ciudad de Kandy',
        activities: [
          {
            type: 'Visite guiada',
            title: 'Sri Dalada Maligawa',
            description:
              'Visite el célebre Templo del Diente de Buda (Sri Dalada Maligawa), uno de los lugares de peregrinación budista más sagrados del mundo y sitio Patrimonio de la Humanidad en la histórica ciudad de Kandy. Admire su arquitectura kandiana, sus tallados y sus santuarios de techos dorados.',
          },
          {
            type: 'Visite guiada',
            title: 'Kandy Lake Club: Espectáculo de danza cultural',
            description:
              'Descubra las vibrantes tradiciones de Sri Lanka en el famoso espectáculo de danza de Kandy, con tambores tradicionales, energéticas danzas folclóricas, coloridos trajes y actuaciones de fuego.',
          },
          {
            type: 'Visite guiada',
            title: 'Templo Sri Muthumariamman',
            description:
              'Explore el magnífico Templo Sri Muthumariamman, uno de los templos hindúes más bellos de Sri Lanka. Conocido por su arquitectura colorida de estilo drávidico y sus detalladas esculturas, simboliza el patrimonio multicultural del país.',
          },
          {
            type: 'Visite guiada',
            title: 'Nalanda Gedige',
            description:
              'Descubra el misterioso Nalanda Gedige, cerca de Matale, uno de los monumentos históricos más singulares de Sri Lanka. Esta estructura de piedra milenaria combina influencias hindúes y budistas en un paisaje sereno.',
          },
          {
            type: 'Alojamiento',
            title: 'Thilanka Hotel Kandy, hotel de 4 estrellas',
            description: 'Alojamiento en Thilanka Hotel Kandy, hotel de 4 estrellas (o similar), con desayuno y cena.',
            extra: ['Hotel 4 estrellas (Premium)', 'Baño privado'],
          },
        ],
      },
      {
        title: 'Nuwara Eliya vía las cascadas de Ramboda',
        activities: [
          {
            type: 'Visite guiada',
            title: 'Jardines Botánicos Reales',
            description:
              'Explore los célebres Jardines Botánicos Reales de Peradeniya, uno de los más grandes y hermosos de Asia. En más de 147 hectáreas encontrará más de 4.000 especies de plantas, incluidas orquídeas raras, una avenida de palmeras y plantas medicinales.',
          },
          {
            type: 'Visite guiada',
            title: 'Torre de Ambuluwawa',
            description:
              'Visite el complejo de biodiversidad de Ambuluwawa y suba a su famosa torre, uno de los miradores más singulares de Sri Lanka. Situada en la cima de una montaña, ofrece vistas panorámicas de 360° sobre cadenas montañosas, bosques, ríos y plantaciones de té.',
          },
          {
            type: 'Visite guiada',
            title: 'Fábrica de té Bluefield',
            description:
              'Descubra la herencia del té de Ceilán con una visita guiada a la reconocida fábrica Bluefield en Nuwara Eliya. Entre ondulantes plantaciones y colinas cubiertas de niebla, conocerá el proceso tradicional de elaboración del té.',
          },
          {
            type: 'Visite guiada',
            title: 'Mirador de las cascadas de Ramboda',
            description:
              'Disfrute de vistas espectaculares de las Cascadas de Ramboda, una de las más altas y pintorescas de Sri Lanka. Rodeada de plantaciones de té y paisajes montañosos brumosos, la cascada cae sobre acantilados rocosos en un impresionante espectáculo natural.',
          },
          {
            type: 'Alojamiento',
            title: 'Ramboda Falls Hotel',
            description: 'Alojamiento en el Ramboda Falls Hotel (o similar), con desayuno y cena.',
            extra: ['Hotel 4 estrellas (Premium)', 'Baño privado'],
          },
        ],
      },
      {
        title: 'Aventuras en Ella',
        activities: [
          {
            type: 'Visite guiada',
            title: 'Nine Arch Bridge',
            description:
              'Visite el icónico Nine Arch Bridge, uno de los lugares más fotografiados de Sri Lanka y una obra maestra de la ingeniería ferroviaria colonial. Construido en piedra sin usar acero entre las plantaciones de té de Ella, sigue siendo un puente ferroviario activo.',
          },
          {
            type: 'Visite guiada',
            title: 'Lake Gregory',
            description:
              'Disfrute de una visita relajante al pintoresco Lake Gregory, una de las atracciones más populares de Nuwara Eliya. Rodeado de paisajes montañosos y clima fresco, invita a paseos, fotografía y paseos en bote.',
          },
          {
            type: 'Visite guiada',
            title: 'Little Adam’s Peak',
            description:
              'Emprenda una caminata escénica hasta el Little Adam’s Peak, uno de los miradores más populares de Ella. La sencilla y gratificante subida atraviesa plantaciones de té y colinas verdes hasta una vista de 360° sobre el Ella Gap y los valles circundantes.',
          },
          {
            type: 'Alojamiento',
            title: 'La Ella Breeze Hotel',
            description: 'Alojamiento en el La Ella Breeze Hotel (o similar), con desayuno y cena.',
            extra: ['Hotel 4 estrellas (Premium)', 'Desayuno', 'Baño privado', 'Cena'],
          },
        ],
      },
      {
        title: 'Parque Nacional de Yala y Cascadas de Ravana',
        activities: [
          {
            type: 'Visite guiada',
            title: 'Parque Nacional de Yala',
            description:
              'Viva un safari inolvidable en el Parque Nacional de Yala, el más famoso de Sri Lanka y uno de los mejores lugares de Asia para avistar leopardos salvajes. El parque alberga elefantes, osos perezosos, cocodrilos, ciervos moteados, jabalíes, búfalos y más de 215 especies de aves.',
          },
          {
            type: 'Visite guiada',
            title: 'Cascadas de Ravana',
            description:
              'Visite las impresionantes Cascadas de Ravana, entre las más bellas e icónicas de Sri Lanka, en las montañas de Ella. Según la leyenda, el rey Ravana escondió allí a la princesa Sita en cuevas cercanas.',
          },
          {
            type: 'Alojamiento',
            title: 'Mandara Resort Hotel',
            description: 'Noche en Mirissa.',
            extra: ['Desayuno y cena incluidos', 'Hotel 4 estrellas'],
          },
        ],
      },
      {
        title: 'Mirissa: avistamiento de ballenas y actividades acuáticas',
        activities: [
          {
            type: 'Avistamiento de ballenas',
            title: 'Avistamiento de ballenas y delfines en Mirissa',
            description:
              'Viva una inolvidable aventura de avistamiento de ballenas y delfines en Mirissa, el principal destino de Sri Lanka para la fauna marina. Navegue mar adentro en busca de ballenas azules, cachalotes, ballenas de Bryde y juguetones grupos de delfines.',
          },
          {
            type: 'Buceo con tubo',
            title: 'Esnorquel en los puntos de avistamiento de ballenas de Mirissa',
            description:
              'Descubra el vibrante mundo submarino de Mirissa con una emocionante experiencia de esnorquel en aguas tropicales cristalinas, entre formaciones de coral y peces de arrecife en la costa sur.',
          },
          {
            type: 'Buceo con tubo',
            title: 'Aventura de esnorquel con tortugas en Mirissa',
            description:
              'Nade junto a elegantes tortugas marinas en las cálidas aguas de Mirissa, una de las actividades marinas más populares de Sri Lanka. Observe tortugas verdes y carey entre peces tropicales y arrecifes de coral.',
          },
          {
            type: 'Actividad acuática',
            title: 'Paseo en kayak al atardecer en Mirissa',
            description:
              'Viva la magia de un atardecer tropical con un tranquilo paseo en kayak por la pintoresca costa de Mirissa, mientras el cielo se tiñe de tonos naranjas, rosados y dorados.',
          },
          {
            type: 'Paseo en barco',
            title: 'Paseo en barco al atardecer en Mirissa',
            description:
              'Embárquese en un relajante paseo en barco al atardecer en Mirissa con vistas panorámicas de la costa sur de Sri Lanka, viendo como el sol se pone sobre el Océano Índico.',
          },
          {
            type: 'Alojamiento',
            title: 'Mandara Resort Hotel',
            description:
              'Disfrute de una cómoda noche en el Mandara Resort Hotel o en un establecimiento frente a la playa similar en Mirissa. El paquete incluye desayuno y cena para una estancia agradable en la hermosa costa sur de Sri Lanka.',
            extra: ['Hotel 4 estrellas (Premium)', 'Desayuno incluido', 'Baño privado', 'Cena incluida'],
          },
        ],
      },
      {
        title: 'Mirissa y salida',
        activities: [
          {
            type: 'Experiencia natural y cultural',
            title: 'Coconut Tree Hill Mirissa',
            description:
              'Visite el icónico Coconut Tree Hill en Mirissa, uno de los miradores costeros más fotografiados de Sri Lanka. Sobre un acantilado con vistas a las aguas turquesas del Océano Índico, este lugar bordeado de cocoteros ofrece un paisaje tropical de postal.',
          },
          {
            type: 'Conservación',
            title: 'Proyecto de conservación de tortugas marinas',
            description:
              'Visite un centro de conservación de tortugas marinas en la costa sur y descubra los esfuerzos de protección de la fauna marina, los programas de incubación y rehabilitación.',
          },
          {
            type: 'Safari en barco',
            title: 'Safari por el río Madu',
            description:
              'Disfrute de un pintoresco safari en barco por los manglares y pequeñas islas del río Madu, descubriendo el cultivo local de canela y una diversa fauna de humedales.',
          },
          { type: 'Salida', title: 'Traslado de salida' },
        ],
      },
    ],
  },
  pl: {
 title: 'Prywatna wycieczka po Sri Lance 8 dni | Safari, kultura, wyżyny i plaża',
 description:
 'Niezapomniana ośmiodniowa prywatna wycieczka po Sri Lance obejmująca safari w Wilpattu, Anuradhapurę, Sigiriyę, Kandy, przygody w Elli oraz relaksujący pobyt na południowym wybrzeżu.',
 duration: '8 dni',
 persons: '1 do 20 osób',
 tourType: 'Wycieczka objazdowa',
 overview:
 'Odkryj dziką przyrodę, starożytne królestwa, malownicze góry i złote plaże Sri Lanki podczas tej doskonale zbalansowanej ośmiodniowej podróży. Wycieczka łączy przygodę safari, obiekty UNESCO, krajobrazy wyżynne, plantacje herbaty, wodospady i relaksujące doświadczenia nadmorskie, z zakwaterowaniem ze śniadaniem i kolacją oraz prywatnym transportem.',
 includes: PACKAGE_INCLUDES.pl,
 excludes: PACKAGE_EXCLUDES.pl,
 seoIntro:
 'Osiem dni to idealny czas na starożytne królestwa, dramatyczne krajobrazy górskie i prawdziwy finał na plaży, bez pośpiechu. Ta prywatna wycieczka po Sri Lance łączy zachód słońca na Pidurangali i Lion Rock w Sigiriya z jaskiniowymi świątyniami Dambulli, rytuałami Relikwii Zęba w Kandy oraz panoramami z wieży Ambuluwawa nad plantacjami herbaty. Ella oferuje most Nine Arch, Little Adam’s Peak i wodospady Ravana, a potem safari z lampartami w Yali oraz dwie noce na wybrzeżu Mirissy z obserwacją wielorybów, snorkelingiem z żółwiami i kajakami o zachodzie słońca. Sundown Tours obejmuje siedem nocy ze śniadaniem i kolacją w hotelach czterogwiazdkowych, transfery na lotnisko oraz anglojęzycznego kierowcę z nielimitowanym przebiegiem w Państwa prywatnym pojeździe. Opłaty za wstęp i opcjonalne aktywności morskie pozostają do Państwa decyzji, dzięki czemu można skupić się bardziej na dzikiej przyrodzie lub czasie na plaży. Każdy dzień łączy dziedzictwo UNESCO z praktycznymi doświadczeniami: rejsami katamaranem po wioskach, targami przypraw i safari łodzią wśród plantacji cynamonu, które w wycieczkach autokarowych często są pomijane.',
 highlights: [
 'Zachód słońca na Pidurangali, Lion Rock w Sigiriya i jaskiniowa świątynia UNESCO w Dambulli',
 'Świątynia Zęba Buddy w Kandy, tradycyjny pokaz tańca i panoramy z wieży Ambuluwawa',
 'Most Nine Arch w Elli, Little Adam’s Peak i safari jeepem w Parku Narodowym Yala',
 'Obserwacja wielorybów i delfinów w Mirissie, snorkeling z żółwiami i aktywności wodne o zachodzie słońca',
 'Siedem nocy ze śniadaniem i kolacją w starannie wybranych hotelach czterogwiazdkowych, z prywatnym kierowcą i transferami na lotnisko',
 ],
 whoIsFor:
 'Idealna dla osób odwiedzających Sri Lankę po raz pierwszy, par w podróży poślubnej i aktywnych rodzin, które chcą połączyć kulturę, dziką przyrodę i dni na plaży w jednym planie podróży. Obserwacja wielorybów wymaga wczesnego wyjazdu; dla podróżnych preferujących więcej czasu w świątyniach niż na aktywnościach morskich dostosowujemy tempo.',
 bestTimeNote:
 'Od grudnia do kwietnia to najlepszy czas na obserwację wielorybów w Mirissie i suchą pogodę na południowym wybrzeżu. Trójkąt Kulturowy i wyżyny można zwiedzać cały rok; Yala może być zamknięta na krótko wokół września, odpowiednio dostosowujemy wybór parku.',
 faq: [
 {
 q: 'Ile nocy w hotelu jest wliczonych w ośmiodniową wycieczkę?',
 a: 'Pakiet obejmuje siedem nocy w hotelach czterogwiazdkowych ze śniadaniem i kolacją wzdłuż trasy, a także odbiór i odwóz z lotniska. Lunch, opłaty za wstęp do parków i bilety na łódź do obserwacji wielorybów płaci się na miejscu.',
 },
 {
 q: 'Czy obserwacja wielorybów w Mirissie jest gwarantowana?',
 a: 'Wieloryby widuje się bardzo często od listopada do kwietnia, ale natura jest nieprzewidywalna. Rezerwujemy renomowanych operatorów na najlepszy poranny termin; w razie wzburzonego morza proponujemy snorkeling z żółwiami lub spokojny poranek na plaży.',
 },
 {
 q: 'Czy możemy zamienić Pidurangalę na pełną wspinaczkę na skałę Sigiriya?',
 a: 'Oczywiście. Drugi dzień poświęcamy Lion Rock w Sigiriya, a pierwszego dnia wchodzimy na Pidurangalę o zachodzie słońca. Prosimy podać poziom sprawności fizycznej, a możemy zmienić kolejność lub pominąć jedną ze wspinaczek, by oszczędzić Państwa kolana.',
 },
      {
        q: 'Jak zarezerwować bezpośrednio tę prywatną wycieczkę objazdową po Sri Lance na 8 dni?',
        a: 'Prosimy przesłać daty podróży, liczbę osób i preferowaną kategorię hotelu przez formularz rezerwacji, WhatsApp lub mailem. Nasz lokalny zespół odpowie jasną ceną i planem na miarę. Rezerwują Państwo bezpośrednio u nas, bez pośredników.',
      },
],
 days: [
 {
 title: 'Przyjazd i Skala Pidurangala',
 activities: [
 { type: 'Przyjazd', title: 'Przyjazd' },
 {
 type: 'Wycieczka z przewodnikiem',
 title: 'Skala Pidurangala',
 description:
 'Zacznij swoją przygodę na Sri Lance od niezapomnianej wędrówki na Skałę Pidurangala, jedno z najbardziej spektakularnych miejsc widokowych Trójkąta Kulturowego. Przejdź przez tereny starożytnych świątyń i formacje skalne, by na szczycie ujrzeć zachód słońca nad Skalną Fortecą Sigiriya, bujnymi lasami i spokojnymi jeziorami.',
 },
 {
 type: 'Nocleg',
 title: 'Kassapa Lions Rock, hotel 4 gwiazdki',
 description: 'Nocleg w hotelu Kassapa Lions Rock, hotel 4 gwiazdki (lub podobnym), ze śniadaniem i kolacją.',
 extra: ['Hotel czterogwiazdkowy (premium)', 'Prywatna łazienka', 'Kolacja'],
 },
 ],
 },
 {
 title: 'Sigiriya i Dambulla',
 activities: [
 {
 type: 'Wycieczka z przewodnikiem',
 title: 'Skalna Forteca Sigiriya',
 description:
 'Zwiedź legendarną Skalną Fortecę Sigiriya, wpisaną na listę UNESCO, jeden z najbardziej ikonicznych symboli Sri Lanki. Zbudowana w V wieku przez króla Kasjapę forteca wznosi się prawie 200 metrów nad okolicą i skrywa freski, ogrody, Lustrzany Mur oraz imponujące osiągnięcia inżynieryjne.',
 },
 {
 type: 'Wycieczka z przewodnikiem',
 title: 'Wioska i jezioro Hiriwadunna',
 description:
 'Poznaj autentyczne życie wiejskie Sri Lanki podczas wycieczki z przewodnikiem do tradycyjnej wioski Hiriwadunna. Przemierzaj malowniczą okolicę, jeziora i pola ryżowe, odkrywając wielowiekowe tradycje, a następnie odbądź spokojny rejs katamaranem po wioskowym jeziorze.',
 },
 {
 type: 'Wycieczka z przewodnikiem',
 title: 'Świątynia Jaskiniowa w Dambulli',
 description:
 'Odwiedź wspaniałą Świątynię Jaskiniową w Dambulli, największy i najlepiej zachowany kompleks jaskiniowy Sri Lanki, wpisany na listę UNESCO. To ponad dwutysiącletnie miejsce pielgrzymek obejmuje pięć sanktuariów z buddyjskimi malowidłami i dobrze zachowanymi statuami.',
 },
 {
 type: 'Wycieczka z przewodnikiem',
 title: 'Centrum Ekonomiczne w Dambulli',
 description:
 'Odkryj tętniące życiem Centrum Ekonomiczne w Dambulli, największy hurtowy rynek owoców i warzyw na Sri Lance. Zobacz gwar handlowców z całej wyspy oraz kolorową rozmaitość tropikalnych owoców, warzyw i przypraw.',
 },
 {
 type: 'Nocleg',
 title: 'Kassapa Lions Rock, hotel 4 gwiazdki',
 description: 'Nocleg ze śniadaniem i kolacją.',
 extra: ['Śniadanie', 'Kolacja'],
 },
 ],
 },
 {
 title: 'Zwiedzanie miasta Kandy',
 activities: [
 {
 type: 'Wycieczka z przewodnikiem',
 title: 'Sri Dalada Maligawa',
 description:
 'Odwiedź słynną Świątynię Zęba Buddy (Sri Dalada Maligawa), jedno z najświętszych miejsc pielgrzymek buddyjskich na świecie i obiekt UNESCO w historycznym Kandy. Podziwiaj kandyjską architekturę, kunsztowne rzeźbienia i złocone sanktuaria.',
 },
 {
 type: 'Wycieczka z przewodnikiem',
 title: 'Kandy Lake Club, Widowisko taneczne',
 description:
 'Poznaj żywe tradycje Sri Lanki podczas słynnego widowiska tanecznego w Kandy z tradycyjnymi bębnami, energicznymi tańcami ludowymi, kolorowymi kostiumami oraz pokazami chodzenia po ogniu.',
 },
 {
 type: 'Wycieczka z przewodnikiem',
 title: 'Świątynia Sri Muthumariamman',
 description:
 'Zwiedź wspaniałą świątynię Sri Muthumariamman, jedną z najpiękniejszych świątyń hinduskich na Sri Lance. Znana z kolorowej architektury w stylu drawidyjskim i szczegółowych rzeźb, symbolizuje wielokulturowe dziedzictwo kraju.',
 },
 {
 type: 'Wycieczka z przewodnikiem',
 title: 'Nalanda Gedige',
 description:
 'Odkryj tajemniczy Nalanda Gedige w pobliżu Matale, jeden z najbardziej wyjątkowych zabytków historycznych Sri Lanki. Ta ponad tysiącletnia kamienna budowla łączy wpływy hinduskie i buddyjskie wśród spokojnych krajobrazów.',
 },
 {
 type: 'Nocleg',
 title: 'Thilanka Hotel Kandy, hotel 4 gwiazdki',
 description: 'Nocleg w Thilanka Hotel Kandy, hotel 4 gwiazdki (lub podobnym), ze śniadaniem i kolacją.',
 extra: ['Hotel czterogwiazdkowy (premium)', 'Prywatna łazienka'],
 },
 ],
 },
 {
 title: 'Nuwara Eliya przez wodospady Ramboda',
 activities: [
 {
 type: 'Wycieczka z przewodnikiem',
 title: 'Królewskie Ogrody Botaniczne',
 description:
 'Zwiedź słynne Królewskie Ogrody Botaniczne w Peradeniya, jedne z największych i najpiękniejszych w Azji. Na ponad 147 hektarach znajdziesz ponad 4000 gatunków roślin, w tym rzadkie orchidee, aleje palmowe i rośliny lecznicze.',
 },
 {
 type: 'Wycieczka z przewodnikiem',
 title: 'Wieża Ambuluwawa',
 description:
 'Odwiedź kompleks bioróżnorodności Ambuluwawa i wejdź na słynną wieżę, jeden z najbardziej niezwykłych punktów widokowych Sri Lanki. Usytuowana na szczycie góry, oferuje panoramiczny widok 360° na pasma górskie, lasy, rzeki i plantacje herbaty.',
 },
 {
 type: 'Wycieczka z przewodnikiem',
 title: 'Fabryka herbaty Bluefield',
 description:
 'Odkryj dziedzictwo herbaty cejlońskiej podczas wycieczki z przewodnikiem do znanej fabryki Bluefield w Nuwara Eliya. Wśród rozległych plantacji i mglistych wzgórz poznaj tradycyjny proces produkcji herbaty.',
 },
 {
 type: 'Wycieczka z przewodnikiem',
 title: 'Punkt widokowy wodospadów Ramboda',
 description:
 'Zachwyć się widokiem wodospadu Ramboda, jednego z najwyższych i najbardziej malowniczych na Sri Lance. Otoczony plantacjami herbaty i mglistymi górskimi krajobrazami wodospad spada po skalistych klifach, tworząc zjawiskowy widok.',
 },
 {
 type: 'Nocleg',
 title: 'Ramboda Falls Hotel',
 description: 'Nocleg w Ramboda Falls Hotel (lub podobnym), ze śniadaniem i kolacją.',
 extra: ['Hotel czterogwiazdkowy (premium)', 'Prywatna łazienka'],
 },
 ],
 },
 {
 title: 'Przygody w Elli',
 activities: [
 {
 type: 'Wycieczka z przewodnikiem',
 title: 'Most Nine Arch',
 description:
 'Odwiedź ikoniczny most Nine Arch, jedno z najczęściej fotografowanych miejsc na Sri Lance i arcydzieło kolonialnej inżynierii kolejowej. Zbudowany z kamienia bez użycia stali most wśród plantacji herbaty Elli wciąż służy jako czynna linia kolejowa.',
 },
 {
 type: 'Wycieczka z przewodnikiem',
 title: 'Jezioro Gregory',
 description:
 'Skorzystaj z relaksującej wizyty przy malowniczym Jeziorze Gregory, jednej z najpopularniejszych atrakcji Nuwara Eliya. Otoczone górskim krajobrazem i chłodnym klimatem, zaprasza do spacerów, fotografii i przejażdżek łódką.',
 },
 {
 type: 'Wycieczka z przewodnikiem',
 title: 'Little Adam’s Peak',
 description:
 'Wybierz się na malowniczą wędrówkę na Little Adam’s Peak, jeden z najpopularniejszych punktów widokowych Elli. Łatwe podejście prowadzi przez plantacje herbaty i zielone wzgórza do panoramy 360° na Ella Gap i okoliczne doliny.',
 },
 {
 type: 'Nocleg',
 title: 'La Ella Breeze Hotel',
 description: 'Nocleg w La Ella Breeze Hotel (lub podobnym), ze śniadaniem i kolacją.',
 extra: ['Hotel czterogwiazdkowy (premium)', 'Śniadanie', 'Prywatna łazienka', 'Kolacja'],
 },
 ],
 },
 {
 title: 'Park Narodowy Yala i wodospady Ravana',
 activities: [
 {
 type: 'Wycieczka z przewodnikiem',
 title: 'Park Narodowy Yala',
 description:
 'Przeżyj niezapomniane safari w Parku Narodowym Yala, najsłynniejszym na Sri Lance i jednym z najlepszych miejsc w Azji do obserwacji dzikich lampartów. Park jest domem dla słoni, niedźwiedzi wargaczy, krokodyli, jeleni plamistych, dzikich świń, bawołów i ponad 215 gatunków ptaków.',
 },
 {
 type: 'Wycieczka z przewodnikiem',
 title: 'Wodospady Ravana',
 description:
 'Odwiedź zapierające dech wodospady Ravana, jedne z najpiękniejszych i najbardziej ikonicznych na Sri Lance, wśród gór Elli. Według legendy król Ravana ukrył tu księżniczkę Sitę w pobliskich jaskiniach.',
 },
 {
 type: 'Nocleg',
 title: 'Mandara Resort Hotel',
 description: 'Nocleg w Mirissie.',
 extra: ['Śniadanie i kolacja w cenie', 'Hotel czterogwiazdkowy'],
 },
 ],
 },
 {
 title: 'Mirissa: obserwacja wielorybów i sporty wodne',
 activities: [
 {
 type: 'Obserwacja wielorybów',
 title: 'Obserwacja wielorybów i delfinów w Mirissie',
 description:
 'Wyrusz na niezapomnianą wyprawę obserwacji wielorybów i delfinów w Mirissie, głównym ośrodku fauny morskiej Sri Lanki. Wypłyń na wody Oceanu Indyjskiego w poszukiwaniu płetwali błękitnych, kaszalotów, płetwali Brydego oraz swobodnych stad delfinów.',
 },
 {
 type: 'Snorkeling',
 title: 'Snorkeling w miejscach obserwacji wielorybów w Mirissie',
 description:
 'Odkryj kolorowy podwodny świat Mirissy podczas snorkelingu w krystalicznie czystych tropikalnych wodach, wśród formacji koralowych i ryb rafowych na południowym wybrzeżu.',
 },
 {
 type: 'Snorkeling',
 title: 'Przygoda snorkelingowa z żółwiami w Mirissie',
 description:
 'Popłyń u boku pełnych gracji żółwi morskich w ciepłych wodach Mirissy, jednej z najpopularniejszych atrakcji morskich Sri Lanki. Obserwuj żółwie zielone i żółwie szylkretowe wśród tropikalnych ryb i raf koralowych.',
 },
 {
 type: 'Sport wodny',
 title: 'Rejs kajakiem o zachodzie słońca w Mirissie',
 description:
 'Poczuj magię tropikalnego zachodu słońca podczas spokojnego rejsu kajakiem wzdłuż malowniczego wybrzeża Mirissy, gdy niebo przybiera odcienie pomarańczu, różu i złota.',
 },
 {
 type: 'Rejs łodzią',
 title: 'Rejs łodzią o zachodzie słońca w Mirissie',
 description:
 'Wypłyń na relaksujący rejs o zachodzie słońca w Mirissie z panoramicznym widokiem na południowe wybrzeże Sri Lanki, obserwując, jak słońce zachodzi nad Oceanem Indyjskim.',
 },
 {
 type: 'Nocleg',
 title: 'Mandara Resort Hotel',
 description:
 'Ciesz się komfortowym noclegiem w Mandara Resort Hotel lub podobnym obiekcie przy plaży w Mirissie. Pakiet obejmuje śniadanie i kolację, zapewniając przyjemny pobyt na przepięknym południowym wybrzeżu Sri Lanki.',
 extra: ['Hotel czterogwiazdkowy (premium)', 'Śniadanie w cenie', 'Prywatna łazienka', 'Kolacja w cenie'],
 },
 ],
 },
 {
 title: 'Mirissa i wyjazd',
 activities: [
 {
 type: 'Doświadczenie przyrodnicze i kulturowe',
 title: 'Coconut Tree Hill Mirissa',
 description:
 'Odwiedź ikoniczne Coconut Tree Hill w Mirissie, jeden z najczęściej fotografowanych punktów widokowych na wybrzeżu Sri Lanki. Na klifie z widokiem na turkusowe wody Oceanu Indyjskiego to miejsce, otoczone wysokimi palmami kokosowymi, tworzy krajobraz jak z pocztówki.',
 },
 {
 type: 'Ochrona przyrody',
 title: 'Projekt ochrony żółwi morskich',
 description:
 'Odwiedź centrum ochrony żółwi morskich na południowym wybrzeżu i poznaj działania na rzecz ochrony fauny morskiej, programy wylęgu i rehabilitacji.',
 },
 {
 type: 'Safari łodzią',
 title: 'Safari na rzece Madu',
 description:
 'Skorzystaj z malowniczego safari łodzią przez lasy namorzynowe i małe wyspy rzeki Madu, odkrywając lokalne uprawy cynamonu i bogatą florę i faunę terenów podmokłych.',
 },
 { type: 'Wyjazd', title: 'Transfer na wyjazd' },
 ],
 },
 ],
 },
  ru: {
    title: 'Частный тур по Шри Ланке на 8 дней | Сафари, культура, горы и пляж',
    description:
      'Незабываемый частный тур по Шри Ланке на 8 дней с сафари в Вилпатту, Анурадхапурой, Сигирией, Канди, приключениями в Элле и отдыхом на южном побережье.',
    duration: '8 дней',
    persons: 'от 1 до 20 человек',
    tourType: 'Обзорный тур',
    overview:
      'Откройте для себя дикую природу, древние королевства, живописные горы и золотые пляжи Шри Ланки в этом идеально сбалансированном туре на 8 дней. Путешествие сочетает сафари, объекты ЮНЕСКО, горные пейзажи, чайные плантации, водопады и отдых на побережье, с проживанием с завтраком и ужином и частным транспортом.',
    includes: PACKAGE_INCLUDES.ru,
    excludes: PACKAGE_EXCLUDES.ru,
    seoIntro:
      'Восемь дней составляют оптимальную продолжительность для древних королевств, впечатляющей горной страны и настоящего пляжного финала без спешки. Этот частный тур по Шри Ланке сочетает закат на Пидурангале и Львиную скалу в Сигирии с пещерными храмами Дамбулла, ритуалами Реликвии Зуба в Канди и панорамами башни Амбулувава над чайными плантациями. В Элле вас ждут мост Девяти Арок, Малый пик Адама и водопады Равана, а затем сафари на леопардов в Яле и две ночи на побережье Мириссы с наблюдением за китами, снорклингом с черепахами и катанием на каяках на закате. Sundown Tours включает семь ночей с завтраком и ужином в отелях категории 4 звезды, трансферы из аэропорта и в аэропорт и англоговорящего шофёра с неограниченным пробегом в вашем частном автомобиле. Входные билеты и дополнительные морские активности остаются на ваш выбор, чтобы вы могли уделить больше внимания дикой природе или пляжному отдыху. Каждый день сочетает наследие ЮНЕСКО с живыми впечатлениями: катамаранные прогулки в деревнях, рынки специй и лодочные сафари среди плантаций корицы, которые автобусные туры часто пропускают.',
    highlights: [
      'Закат на Пидурангалу, Львиная скала в Сигирии и пещерные храмы ЮНЕСКО в Дамбулле',
      'Храм Зуба Будды в Канди, культурное танцевальное шоу и панорамы башни Амбулувава',
      'Мост Девяти Арок в Элле, Малый пик Адама и джип сафари в национальном парке Яла',
      'Наблюдение за китами и дельфинами в Мириссе, снорклинг с черепахами и водные активности на закате',
      'Семь ночей с завтраком и ужином в тщательно отобранных отелях категории 4 звезды, с частным шофёром и трансферами из аэропорта и в аэропорт',
    ],
    whoIsFor:
      'Идеально для тех, кто впервые посещает Шри Ланку, молодожёнов и активных семей, которые хотят объединить культуру, дикую природу и пляжные дни в одном маршруте. Наблюдение за китами требует раннего выезда; для путешественников, предпочитающих больше времени в храмах, чем на морских активностях, мы адаптируем темп.',
    bestTimeNote:
      'С декабря по апрель лучшее время для сезона китов в Мириссе и сухой погоды на южном побережье. Культурный треугольник и горную страну можно посещать круглый год; Яла может быть закрыта на короткое время около сентября мы соответствующим образом корректируем выбор парка.',
    faq: [
      {
        q: 'Сколько ночей в отеле включено в восьмидневный тур?',
        a: 'Пакет включает семь ночей в отелях категории 4 звезды с завтраком и ужином по маршруту, а также встречу и трансфер в аэропорт. Обед, входные билеты в парки и билеты на лодку для наблюдения за китами оплачиваются на месте.',
      },
      {
        q: 'Гарантировано ли наблюдение за китами в Мириссе?',
        a: 'Наблюдения за китами очень часты с ноября по апрель, но природа непредсказуема. Мы бронируем надёжных операторов на лучшее утреннее время; при неспокойном море мы предлагаем вместо этого снорклинг с черепахами или спокойное утро на пляже.',
      },
      {
        q: 'Можем ли мы заменить Пидурангала на полное восхождение на скалу Сигирия?',
        a: 'Конечно. Второй день посвящён Львиной скале в Сигирии, а в первый день вы поднимаетесь на Пидурангалу ради заката. Сообщите нам ваш уровень физической подготовки, и мы можем поменять порядок или убрать одно из восхождений, чтобы поберечь ваши колени.',
      },
      {
        q: 'Как забронировать напрямую этот частный тур по Шри Ланке на 8 дней?',
        a: 'Отправьте даты поездки, число путешественников и желаемую категорию отелей через форму бронирования, WhatsApp или по электронной почте. Наша местная команда ответит с понятной ценой и маршрутом под вас. Вы бронируете напрямую у нас, без посредников.',
      },
],
    days: [
      {
        title: 'Прибытие и скала Пидурангала',
        activities: [
          { type: 'Прибытие', title: 'Прибытие' },
          {
            type: 'Экскурсия с гидом',
            title: 'Скала Пидурангала',
            description:
              'Начните своё ланкийское приключение с незабываемого похода на скалу Пидурангала, одну из самых впечатляющих смотровых площадок Культурного треугольника. Пройдя через древние храмовые комплексы и скальные образования, вы поднимитесь на вершину, откуда откроется потрясающий закат над скальной крепостью Сигирия, зелёными лесами и спокойными озёрами.',
          },
          {
            type: 'Проживание',
            title: 'Kassapa Lions Rock, отель 4 звезды',
            description: 'Проживание в отеле Kassapa Lions Rock, отель 4 звезды (или подобном) с завтраком и ужином.',
            extra: ['Отель 4 звезды (Премиум)', 'Собственная ванная комната', 'Ужин'],
          },
        ],
      },
      {
        title: 'Сигирия и Дамбулла',
        activities: [
          {
            type: 'Экскурсия с гидом',
            title: 'Скальная крепость Сигирия',
            description:
              'Исследуйте легендарную скальную крепость Сигирия, объект ЮНЕСКО и один из самых узнаваемых символов Шри Ланки. Построенная в V веке королём Кашьяпой, эта древняя крепость поднимается почти на 200 метров над равниной и хранит фрески, ландшафтные сады, Зеркальную стену и впечатляющие инженерные решения.',
          },
          {
            type: 'Экскурсия с гидом',
            title: 'Деревня и озеро Хиривадунна',
            description:
              'Познакомьтесь с подлинной сельской жизнью Шри Ланки во время экскурсии в традиционную деревню Хиривадунна. Пройдите через живописную сельскую местность, озёра и рисовые поля, узнавая о вековых традициях, а затем совершите спокойную прогулку на катамаране по деревенскому озеру.',
          },
          {
            type: 'Экскурсия с гидом',
            title: 'Пещерный храм Дамбулла',
            description:
              'Посетите величественный пещерный храм Дамбулла крупнейший и лучше всего сохранившийся пещерный комплекс Шри Ланки, объект ЮНЕСКО. Этому более чем 2000 летнему месту паломничества принадлежат пять пещерных святилищ с буддийскими фресками и хорошо сохранившимися статуями.',
          },
          {
            type: 'Экскурсия с гидом',
            title: 'Экономический центр Дамбулла',
            description:
              'Откройте для себя оживлённый оптовый рынок Дамбулла крупнейший рынок фруктов и овощей на Шри Ланке. Понаблюдайте за суетой торговцев со всего острова и красочным изобилием тропических фруктов, овощей и специй.',
          },
          {
            type: 'Проживание',
            title: 'Kassapa Lions Rock, отель 4 звезды',
            description: 'Ночь с завтраком и ужином.',
            extra: ['Завтрак', 'Ужин'],
          },
        ],
      },
      {
        title: 'Обзорная экскурсия по Канди',
        activities: [
          {
            type: 'Экскурсия с гидом',
            title: 'Шри Далада Малигава',
            description:
              'Посетите всемирно известный Храм Зуба Будды (Шри Далада Малигава) одно из самых священных мест паломничества буддистов и объект ЮНЕСКО в историческом городе Канди. Полюбуйтесь кандийской архитектурой, изящной резьбой и святилищами с золочёными крышами.',
          },
          {
            type: 'Экскурсия с гидом',
            title: 'Канди Lake Club, танцевальное шоу',
            description:
              'Познакомьтесь с яркими традициями Шри Ланки на знаменитом танцевальном шоу в Канди с традиционными барабанами, энергичными народными танцами, красочными костюмами и огненными представлениями.',
          },
          {
            type: 'Экскурсия с гидом',
            title: 'Храм Шри Мутумариамман',
            description:
              'Исследуйте великолепный храм Шри Мутумариамман, один из самых красивых индуистских храмов Шри Ланки. Известный своей яркой архитектурой в дравидийском стиле и детальными скульптурами, он символизирует многокультурное наследие страны.',
          },
          {
            type: 'Экскурсия с гидом',
            title: 'Наланда Гедиге',
            description:
              'Откройте для себя загадочный Наланда Гедиге неподалёку от Матале, один из самых уникальных исторических памятников Шри Ланки. Этому каменному сооружению более тысячи лет, и оно объединяет индуистские и буддийские архитектурные традиции среди спокойных ландшафтов.',
          },
          {
            type: 'Проживание',
            title: 'Thilanka Hotel Kandy, отель 4 звезды',
            description: 'Проживание в Thilanka Hotel Kandy, отель 4 звезды (или подобном) с завтраком и ужином.',
            extra: ['Отель 4 звезды (Премиум)', 'Собственная ванная комната'],
          },
        ],
      },
      {
        title: 'Нувара Элия через водопад Рамбода',
        activities: [
          {
            type: 'Экскурсия с гидом',
            title: 'Королевский ботанический сад',
            description:
              'Посетите знаменитые Королевские ботанические сады в Перадении, один из крупнейших и красивейших ботанических садов Азии. На территории свыше 147 гектаров произрастает более 4000 видов растений, включая редкие орхидеи, пальмовую аллею и лекарственные растения.',
          },
          {
            type: 'Экскурсия с гидом',
            title: 'Башня Амбулувава',
            description:
              'Посетите биоразнообразный комплекс Амбулувава и подниметесь на знаменитую башню, одну из самых необычных смотровых площадок Шри Ланки. Расположенная на вершине горы, она открывает панораму 360° на горные хребты, леса, реки и чайные плантации.',
          },
          {
            type: 'Экскурсия с гидом',
            title: 'Чайная фабрика Bluefield',
            description:
              'Откройте для себя наследие цейлонского чая во время экскурсии на известную чайную фабрику Bluefield в Нувара Элии. Среди холмистых плантаций и туманных гор вы узнаете о традиционном процессе производства чая от сбора листьев до готовой чашки.',
          },
          {
            type: 'Экскурсия с гидом',
            title: 'Смотровая площадка водопада Рамбода',
            description:
              'Полюбуйтесь захватывающими видами водопада Рамбода, одного из самых высоких и живописных на Шри Ланке. Окружённый чайными плантациями и туманными горными ландшафтами, водопад низвергается по скалистым уступам, создавая впечатляющее природное зрелище.',
          },
          {
            type: 'Проживание',
            title: 'Рамбода Falls Hotel',
            description: 'Проживание в отеле Рамбода Falls Hotel (или подобном) с завтраком и ужином.',
            extra: ['Отель 4 звезды (Премиум)', 'Собственная ванная комната'],
          },
        ],
      },
      {
        title: 'Приключения в Элле',
        activities: [
          {
            type: 'Экскурсия с гидом',
            title: 'Мост Девяти Арок',
            description:
              'Посетите знаменитый мост Девяти Арок, одну из самых фотографируемых достопримечательностей Шри Ланки и шедевр колониальной железнодорожной инженерии. Построенный из камня без использования стали среди чайных плантаций Эллы, он до сих пор остаётся действующим железнодорожным мостом.',
          },
          {
            type: 'Экскурсия с гидом',
            title: 'Озеро Грегори',
            description:
              'Насладитесь спокойным отдыхом у живописного озера Грегори, одной из самых популярных достопримечательностей Нувара Элии. Окружённое горными пейзажами и прохладным климатом высокогорья, озеро располагает к прогулкам, фотографии и лодочным прогулкам.',
          },
          {
            type: 'Экскурсия с гидом',
            title: 'Малый пик Адама',
            description:
              'Отправьтесь в живописный поход на Малый пик Адама, одну из самых популярных смотровых площадок Эллы. Лёгкий, но увлекательный подъём проходит через чайные плантации и зелёные холмы до панорамы 360° на разлом Элла и окружающие долины.',
          },
          {
            type: 'Проживание',
            title: 'La Элла Breeze Hotel',
            description: 'Проживание в отеле La Элла Breeze Hotel (или подобном) с завтраком и ужином.',
            extra: ['Отель 4 звезды (Премиум)', 'Завтрак', 'Собственная ванная комната', 'Ужин'],
          },
        ],
      },
      {
        title: 'Национальный парк Яла и водопад Равана',
        activities: [
          {
            type: 'Экскурсия с гидом',
            title: 'Национальный парк Яла',
            description:
              'Совершите незабываемое сафари в национальном парке Яла самом известном парке Шри Ланки и одном из лучших мест в Азии для наблюдения за леопардами в дикой природе. В парке обитают слоны, губачи, крокодилы, пятнистые олени, дикие кабаны, буйволы и более 215 видов птиц.',
          },
          {
            type: 'Экскурсия с гидом',
            title: 'Водопад Равана',
            description:
              'Посетите захватывающий водопад Равана, один из самых красивых и знаменитых водопадов Шри Ланки среди гор Эллы. По легенде, царь Равана прятал здесь принцессу Ситу в соседних пещерах.',
          },
          {
            type: 'Проживание',
            title: 'Mandara Resort Hotel',
            description: 'Ночь в Мириссе.',
            extra: ['Завтрак и ужин включены', 'Отель 4 звезды'],
          },
        ],
      },
      {
        title: 'Мирисса, наблюдение за китами и водные развлечения',
        activities: [
          {
            type: 'Наблюдение за китами',
            title: 'Наблюдение за китами и дельфинами в Мириссе',
            description:
              'Отправьтесь в незабываемое путешествие по наблюдению за китами и дельфинами в Мириссе главном месте Шри Ланки для встречи с морской фауной. Выйдите в открытый океан в поисках синих китов, кашалотов, китов Брайда и весёлых стай дельфинов.',
          },
          {
            type: 'Снорклинг',
            title: 'Снорклинг у мест наблюдения за китами в Мириссе',
            description:
              'Откройте для себя яркий подводный мир Мириссы во время увлекательного плавания с маской в кристально чистых тропических водах, среди коралловых образований и рыб южного побережья.',
          },
          {
            type: 'Снорклинг',
            title: 'Снорклинг с черепахами в Мириссе',
            description:
              'Поплавайте рядом с изящными морскими черепахами в тёплых водах Мириссы, одно из самых популярных морских развлечений Шри Ланки. Понаблюдайте за зелёными черепахами и бисса среди тропических рыб и коралловых рифов.',
          },
          {
            type: 'Водная активность',
            title: 'Прогулка на каяке на закате в Мириссе',
            description:
              'Почувствуйте магию тропического заката во время спокойной прогулки на каяке вдоль живописного побережья Мириссы, пока небо окрашивается в оранжевые, розовые и золотые тона.',
          },
          {
            type: 'Прогулка на лодке',
            title: 'Прогулка на лодке на закате в Мириссе',
            description:
              'Отправьтесь в расслабляющую прогулку на закате в Мириссе с панорамным видом на южное побережье Шри Ланки, наблюдая, как солнце садится над Индийским океаном.',
          },
          {
            type: 'Проживание',
            title: 'Mandara Resort Hotel',
            description:
              'Насладитесь комфортной ночью в отеле Mandara Resort или подобном пляжном отеле в Мириссе. Пакет включает завтрак и ужин с завтраком и ужином для приятного отдыха на прекрасном южном побережье Шри Ланки.',
            extra: ['Отель 4 звезды (Премиум)', 'Завтрак включён', 'Собственная ванная комната', 'Ужин включён'],
          },
        ],
      },
      {
        title: 'Мирисса и отъезд',
        activities: [
          {
            type: 'Природный и культурный опыт',
            title: 'Coconut Tree Hill в Мириссе',
            description:
              'Посетите знаменитый холм Кокосовых пальм в Мириссе, одну из самых фотографируемых прибрежных смотровых площадок Шри Ланки. Расположенный на утёсе над бирюзовыми водами Индийского океана, этот живописный уголок с высокими кокосовыми пальмами создаёт идеальный тропический пейзаж.',
          },
          {
            type: 'Охрана природы',
            title: 'Проект охраны морских черепах',
            description:
              'Посетите центр охраны морских черепах на южном побережье и узнайте о защите морской фауны, программах инкубации и реабилитации.',
          },
          {
            type: 'Сафари на лодке',
            title: 'Сафари по реке Маду',
            description:
              'Насладитесь живописным сафари на лодке через мангровые леса и небольшие острова реки Маду. Узнайте о местном выращивании корицы и разнообразии флоры и фауны заболоченных угодий.',
          },
          { type: 'Отъезд', title: 'Трансфер в аэропорт' },
        ],
      },
    ],
  },
  nl: {
    title: 'Privérondreis van 8 dagen door Sri Lanka | Safari, cultuur, heuvelland en strand',
    description:
      'Een onvergetelijke privérondreis van 8 dagen door Sri Lanka, met safari in Wilpattu, Anuradhapura, Sigiriya, Kandy, avonturen in Ella en een ontspannen verblijf aan de zuidkust.',
    duration: '8 dagen',
    persons: '1 tot 20 personen',
    tourType: 'Rondreis',
    overview:
      'Ontdek de wilde dieren, de oude koninkrijken, de groene bergen en de gouden stranden van Sri Lanka in één evenwichtige reis van 8 dagen. Deze rondreis combineert safari, UNESCO werelderfgoed, landschappen in het heuvelland, theeplantages, watervallen en ontspannen tijd aan de kust, met verblijf inclusief ontbijt en avondeten en privévervoer.',
    includes: PACKAGE_INCLUDES.nl,
    excludes: PACKAGE_EXCLUDES.nl,
    seoIntro:
      'Acht dagen is de ideale lengte als u oude koninkrijken, het indrukwekkende heuvelland en een volwaardige afsluiting aan het strand wilt, zonder haast. Deze privérondreis door Sri Lanka brengt de zonsondergang bij Pidurangala en de Leeuwenrots van Sigiriya samen met de grottempels van Dambulla, de rituelen rond de tandrelikwie in Kandy en het panorama vanaf de toren van Ambuluwawa boven de theeplantages. In Ella ziet u de Nine Arch Bridge, Little Adam’s Peak en de Ravana Falls. Daarna volgen een luipaardensafari in Nationaal Park Yala en twee nachten aan de kust van Mirissa, voor walvissen kijken, snorkelen met schildpadden en kajakken bij zonsondergang. Sundown Tours verzorgt zeven nachten halfpension in hotels met 4 sterren, het ophalen en terugbrengen op de luchthaven en een Engelstalige chauffeur met een onbeperkt aantal kilometers in uw privévoertuig. Toegangsprijzen en optionele wateractiviteiten blijven voor uw rekening, zodat u zelf kunt kiezen voor meer tijd bij de dieren of aan het strand. Elke dag koppelt erfgoed van UNESCO aan ervaringen van dichtbij, zoals een catamaranvaart in het dorp, specerijenmarkten en een bootsafari langs kaneeltuinen. Een groepsreis per bus slaat die vaak over.',
    highlights: [
      'Zonsondergang bij Pidurangala, Leeuwenrots van Sigiriya en grottempel van Dambulla (UNESCO)',
      'Tempel van de Tand in Kandy, culturele dansshow en uitzichtpunten bij de toren van Ambuluwawa',
      'Nine Arch Bridge in Ella, Little Adam’s Peak en een jeepsafari in Nationaal Park Yala',
      'Walvissen en dolfijnen kijken in Mirissa, snorkelen met schildpadden en wateractiviteiten bij zonsondergang',
      'Zeven nachten met ontbijt en avondeten in zorgvuldig gekozen hotels met 4 sterren, met privéchauffeur en vervoer van en naar de luchthaven',
    ],
    whoIsFor:
      'Geschikt voor wie het land voor het eerst bezoekt, voor stellen op huwelijksreis en voor actieve gezinnen die cultuur, wild en stranddagen in één reis willen. Walvissen kijken vraagt een vroege start. Voor reizigers die liever meer tijd bij tempels doorbrengen dan op het water, passen wij het tempo aan.',
    bestTimeNote:
      'December tot april is de beste tijd voor het walvisseizoen in Mirissa en droog weer aan de zuidkust. De Culturele Driehoek en het heuvelland zijn het hele jaar geschikt. Yala kan rond september kort gesloten zijn. Wij passen de keuze van het park daarop aan.',
    faq: [
      {
        q: 'Hoeveel hotelovernachtingen zitten er in de reis van 8 dagen?',
        a: 'Het pakket omvat zeven nachten in hotels met 4 sterren inclusief ontbijt en avondeten langs de route, plus ophalen en terugbrengen op de luchthaven. De lunch, de toegang tot de parken en de bootkaartjes voor het walvissen kijken betaalt u ter plaatse.',
      },
      {
        q: 'Is walvissen kijken in Mirissa gegarandeerd?',
        a: 'Van november tot april worden walvissen heel vaak gezien, maar de natuur blijft onvoorspelbaar. Wij boeken betrouwbare aanbieders voor het beste moment in de ochtend. Is de zee ruw, dan raden wij snorkelen met schildpadden aan, of een rustige ochtend op het strand.',
      },
      {
        q: 'Kunt u Pidurangala ruilen voor de volledige beklimming van de rots van Sigiriya?',
        a: 'Zeker. Dag 2 richt zich op de Leeuwenrots van Sigiriya, dag 1 op Pidurangala voor de zonsondergang. Vertel ons hoe fit u bent. Dan kunnen wij de volgorde omdraaien of een beklimming schrappen, zodat uw knieën worden ontzien.',
      },
      {
        q: 'Hoe boek ik deze privérondreis van 8 dagen door Sri Lanka rechtstreeks?',
        a: 'Stuur uw reisdata, groepsgrootte en gewenste hotelcategorie via het boekingsformulier, WhatsApp of per mail. Ons lokale team antwoordt met een duidelijke prijs en een plan op maat. U boekt rechtstreeks bij ons, zonder tussenpersonen.',
      },
],
    days: [
      {
        title: 'Aankomst en Pidurangala Rock',
        activities: [
          { type: 'Aankomst', title: 'Aankomst' },
          {
            type: 'Rondleiding',
            title: 'Pidurangala Rock',
            description:
              'Begin uw avontuur in Sri Lanka met een wandeling naar Pidurangala Rock, een van de mooiste uitzichtpunten in de Culturele Driehoek. U klimt over oude tempelgronden en rotsformaties naar de top, waar een weids panorama wacht. Bij zonsondergang kijkt u uit op de rotsvesting van Sigiriya, de weelderige bossen, de rustige meren en het land eromheen.',
          },
          {
            type: 'Overnachting',
            title: 'Kassapa Lions Rock, 4 sterren hotel',
            description:
              'Overnachting in Hotel Kassapa Lions Rock, 4 sterren hotel of een vergelijkbaar hotel, inclusief ontbijt en avondeten.',
            extra: ['Hotel met 4 sterren (premium)', 'Eigen badkamer', 'Diner'],
          },
        ],
      },
      {
        title: 'Sigiriya en Dambulla',
        activities: [
          {
            type: 'Rondleiding',
            title: 'Leeuwenrots van Sigiriya',
            description:
              'Verken de legendarische Leeuwenrots van Sigiriya, UNESCO werelderfgoed en een van de bekendste herkenningspunten van Sri Lanka. Koning Kashyapa liet deze burcht in de 5e eeuw bouwen. De rots rijst bijna 200 meter boven de omringende vlakte uit en heeft fresco\'s, aangelegde tuinen, de spiegelmuur en indrukwekkend bouwkundig werk. Vanaf de top kijkt u uit over de Culturele Driehoek.',
          },
          {
            type: 'Rondleiding',
            title: 'Avontuur in het dorp en op het meer van Hiriwadunna',
            description:
              'Ervaar het echte dorpsleven van Sri Lanka tijdens een bezoek aan Hiriwadunna. U trekt door het landschap, langs meren en akkers, leert eeuwenoude tradities kennen en maakt een rustige catamaranvaart over het dorpsmeer.',
          },
          {
            type: 'Rondleiding',
            title: 'Grottempel van Dambulla',
            description:
              'Bezoek de koninklijke grottempel van Dambulla, het grootste en best bewaarde grottempelcomplex van Sri Lanka en UNESCO werelderfgoed. Deze bedevaartplaats is meer dan 2.000 jaar oud en telt vijf indrukwekkende grotten vol oude boeddhistische muurschilderingen en goed bewaarde beelden.',
          },
          {
            type: 'Rondleiding',
            title: 'Economisch centrum van Dambulla',
            description:
              'Ontdek het levendige economische centrum van Dambulla, de grootste groothandelsmarkt voor groente en fruit van Sri Lanka. U ziet hoe boeren en handelaren van over het hele eiland samenkomen, met tropisch fruit, groente en specerijen.',
          },
          {
            type: 'Overnachting',
            title: 'Kassapa Lions Rock, 4 sterren hotel',
            description: 'Overnachting inclusief ontbijt en avondeten.',
            extra: ['Ontbijt', 'Diner'],
          },
        ],
      },
      {
        title: 'Stadsrondrit door Kandy',
        activities: [
          {
            type: 'Rondleiding',
            title: 'Sri Dalada Maligawa',
            description:
              'Bezoek de wereldberoemde Tempel van de Tand (Sri Dalada Maligawa), een van de heiligste boeddhistische bedevaartplaatsen ter wereld, in het historische Kandy. Hier wordt de tandrelikwie van Boeddha bewaard. U ziet de architectuur van Kandy, het fijne houtsnijwerk en de vergulde schrijnen.',
          },
          {
            type: 'Rondleiding',
            title: 'Culturele dansshow van Kandy Lake Club',
            description:
              'Ervaar de levendige tradities van Sri Lanka tijdens de culturele dansshow van Kandy Lake Club. U ziet traditioneel trommelspel, energieke volksdansen, kleurige kostuums, vuurloop en vuurspuwen.',
          },
          {
            type: 'Rondleiding',
            title: 'Tempel Sri Muthumariamman',
            description:
              'Verken de tempel Sri Muthumariamman, een van de mooiste hindoetempels van Sri Lanka. De kleurrijke architectuur en de gedetailleerde beelden in Dravidische stijl laten zien hoe verschillende culturen en religies op het eiland samengaan.',
          },
          {
            type: 'Rondleiding',
            title: 'Nalanda Gedige',
            description:
              'Ontdek het geheimzinnige Nalanda Gedige bij Matale, een van de bijzonderste historische monumenten van Sri Lanka. Het stenen bouwwerk is meer dan duizend jaar oud en verenigt hindoeïstische en boeddhistische architectuur, in een rustig landschap.',
          },
          {
            type: 'Overnachting',
            title: 'Thilanka Hotel Kandy, 4 sterren hotel',
            description: 'Overnachting in Thilanka Hotel Kandy, 4 sterren hotel of een vergelijkbaar hotel, inclusief ontbijt en avondeten.',
            extra: ['Hotel met 4 sterren (premium)', 'Eigen badkamer'],
          },
        ],
      },
      {
        title: 'Nuwara Eliya via Ramboda Falls',
        activities: [
          {
            type: 'Rondleiding',
            title: 'Koninklijke Botanische Tuinen van Peradeniya',
            description:
              'Bezoek de wereldberoemde Koninklijke Botanische Tuinen van Peradeniya, een van de grootste en mooiste botanische tuinen van Azië. Op meer dan 147 acre groeien meer dan 4.000 soorten, waaronder zeldzame orchideeën, een palmenlaan, geneeskrachtige planten, reuzenbamboe en tropische bloesembomen.',
          },
          {
            type: 'Rondleiding',
            title: 'Toren van Ambuluwawa',
            description:
              'Bezoek de toren van Ambuluwawa, een van de bijzonderste uitzichtpunten van Sri Lanka, in het biodiversiteitscomplex van Ambuluwawa. Boven op de berg heeft u een uitzicht van 360 graden over bergketens, bossen, rivieren, theeplantages en dorpen.',
          },
          {
            type: 'Rondleiding',
            title: 'Theefabriek Bluefield',
            description:
              'Ontdek het erfgoed van Ceylonthee tijdens een bezoek aan de theefabriek Bluefield in Nuwara Eliya. Tussen de theeplantages en de nevelige heuvels ziet u hoe de thee wordt gemaakt, van het plukken van het blad tot het eindproduct, en proeft u vers gezette thee.',
          },
          {
            type: 'Rondleiding',
            title: 'Uitzichtpunt Ramboda Falls',
            description:
              'Geniet van het uitzicht op Ramboda Falls, een van de hoogste en mooiste watervallen van Sri Lanka. Tussen theeplantages en nevelige bergen stort het water over de rotsen.',
          },
          {
            type: 'Overnachting',
            title: 'Ramboda Falls Hotel',
            description:
              'Overnachting in het Ramboda Falls Hotel of een vergelijkbaar hotel, inclusief ontbijt en avondeten.',
            extra: ['Hotel met 4 sterren (premium)', 'Eigen badkamer'],
          },
        ],
      },
      {
        title: 'Avonturen in Ella',
        activities: [
          {
            type: 'Rondleiding',
            title: 'Nine Arch Bridge',
            description:
              'Bezoek de beroemde Nine Arch Bridge, een van de meest gefotografeerde herkenningspunten van Sri Lanka en een meesterwerk van koloniale spoorwegbouw. De stenen brug in Ella is volledig zonder staal gebouwd, ligt tussen theeplantages en tropisch bos, en is nog altijd in gebruik.',
          },
          {
            type: 'Rondleiding',
            title: 'Lake Gregory',
            description:
              'Geniet van een rustig bezoek aan Lake Gregory, een van de geliefdste plekken voor ontspanning in Nuwara Eliya. In het koele heuvelland, tussen de bergen, leent het meer zich voor een boottocht, een wandeling en fotografie.',
          },
          {
            type: 'Rondleiding',
            title: 'Little Adam’s Peak',
            description:
              'Wandel naar Little Adam’s Peak, een van de geliefdste uitzichtpunten van Ella. Deze lichte wandeling voert u door theeplantages en groene heuvels. Op de top heeft u een uitzicht van 360 graden over de Ella Gap, de valleien, de bossen en de bergen in de verte.',
          },
          {
            type: 'Overnachting',
            title: 'La Ella Breeze Hotel',
            description:
              'Overnachting in het La Ella Breeze Hotel of een vergelijkbaar hotel, inclusief ontbijt en avondeten.',
            extra: ['Hotel met 4 sterren (premium)', 'Ontbijt', 'Eigen badkamer', 'Diner'],
          },
        ],
      },
      {
        title: 'Nationaal Park Yala en de Ravana Falls',
        activities: [
          {
            type: 'Rondleiding',
            title: 'Nationaal Park Yala',
            description:
              'Ga op safari in Nationaal Park Yala, het bekendste nationale park van Sri Lanka en een van de beste plekken in Azië om luipaarden in het wild te zien. Er leven olifanten, lippenberen, krokodillen, gevlekte herten, wilde zwijnen, buffels en meer dan 215 soorten vogels.',
          },
          {
            type: 'Rondleiding',
            title: 'Ravana Falls',
            description:
              'Bezoek de indrukwekkende Ravana Falls, een van de mooiste en bekendste watervallen van Sri Lanka, tussen de groene bergen van Ella. Het water stort over meerdere rotsen naar beneden. Volgens de legende verborg koning Ravana prinses Sita in grotten in de buurt.',
          },
          {
            type: 'Overnachting',
            title: 'Mandara Resort Hotel',
            description: 'Overnachting in Mirissa.',
            extra: ['Ontbijt en avondeten inbegrepen', 'Hotel met 4 sterren'],
          },
        ],
      },
      {
        title: 'Walvissen kijken en wateractiviteiten in Mirissa',
        activities: [
          {
            type: 'Walvissen kijken',
            title: 'Walvissen en dolfijnen kijken in Mirissa',
            description:
              'Vanuit Mirissa vaart u de Indische Oceaan op, op zoek naar blauwe vinvissen, potvissen, Brydevinvissen en grote groepen speelse dolfijnen. Mirissa is een van de beste plekken ter wereld om deze dieren in het wild te zien.',
          },
          {
            type: 'Snorkelen',
            title: 'Snorkelervaring met walvissen in Mirissa',
            description:
              'Ontdek de kleurrijke onderwaterwereld van Mirissa tijdens het snorkelen in helder tropisch water. U ziet koraal en tropische rifvissen langs de zuidkust van Sri Lanka.',
          },
          {
            type: 'Snorkelen',
            title: 'Snorkelavontuur met schildpadden in Mirissa',
            description:
              'Zwem naast zeeschildpadden in het warme water van Mirissa, een van de geliefdste ervaringen op zee in Sri Lanka. U ziet groene zeeschildpadden en karetschildpadden in hun eigen omgeving, tussen tropische vissen en koraal.',
          },
          {
            type: 'Wateractiviteit',
            title: 'Kajaktocht bij zonsondergang in Mirissa',
            description:
              'Beleef een tropische zonsondergang tijdens een rustige kajaktocht langs de kust van Mirissa. U peddelt over kalm water terwijl de lucht oranje, roze en goud kleurt.',
          },
          {
            type: 'Boottocht',
            title: 'Boottocht bij zonsondergang in Mirissa',
            description:
              'Vaar ontspannen uit bij zonsondergang in Mirissa en kijk uit over de zuidkust van Sri Lanka. U ziet de zon langzaam in de Indische Oceaan zakken. De tocht past bij stellen en bij gezinnen.',
          },
          {
            type: 'Overnachting',
            title: 'Mandara Resort Hotel',
            description:
              'Breng een comfortabele nacht door in het Mandara Resort Hotel of een vergelijkbaar strandhotel in Mirissa, dicht bij het strand en de belangrijkste plekken in de buurt. Uw verblijf is inclusief ontbijt en avondeten.',
            extra: ['Hotel met 4 sterren (premium)', 'Ontbijt inbegrepen', 'Eigen badkamer', 'Avondeten inbegrepen'],
          },
        ],
      },
      {
        title: 'Mirissa en vertrek',
        activities: [
          {
            type: 'Natuur en cultuur',
            title: 'Coconut Tree Hill Mirissa',
            description:
              'Bezoek Coconut Tree Hill in Mirissa, een van de meest gefotografeerde uitzichtpunten aan de kust van Sri Lanka. Op een klif boven de Indische Oceaan staan hoge kokospalmen langs het turkooizen water.',
          },
          {
            type: 'Natuurbescherming',
            title: 'Beschermingsproject voor zeeschildpadden',
            description:
              'Bezoek een centrum voor zeeschildpadden aan de zuidkust. U leert er over de bescherming van het zeeleven, het uitbroeden van eieren en de revalidatie van de dieren.',
          },
          {
            type: 'Bootsafari',
            title: 'Bootsafari op de Madurivier',
            description:
              'Geniet van een bootsafari door de mangrovebossen en de kleine eilanden van de Madurivier. U ontdekt de lokale kaneelteelt en het gevarieerde dierenleven van het waterrijke gebied.',
          },
          { type: 'Vertrek', title: 'Vervoer bij vertrek' },
        ],
      },
    ],
  },

  ja: {
    title: '8日間 スリランカ貸切ツアー | サファリ、文化、高原地帯、ビーチ',
    description: 'ウィルパットゥのサファリ、アヌラーダプラ、シーギリヤ、キャンディ、エッラでの冒険、南海岸のビーチ滞在を巡る、忘れられない8日間のスリランカ貸切ツアーです。',
    duration: '8日間',
    persons: '1名から20名',
    tourType: '周遊ツアー',
    overview:
      'スリランカの野生動物、古代の王国、美しい山々、黄金のビーチを、バランスのよい8日間の旅で味わいます。\n\nこのツアーは、サファリ、ユネスコ世界遺産、高原地帯の景色、茶畑、滝、海岸でのくつろぎを組み合わせ、2食付きの宿泊と専用車が含まれます。',
    includes: PACKAGE_INCLUDES.ja,
    excludes: PACKAGE_EXCLUDES.ja,
    seoIntro:
      '古代の王国、高原地帯の迫力、そして急がないビーチでの締めくくりを求めるなら、8日間が最適です。この貸切周遊は、ピドゥランガラの夕日とシーギリヤ・ロックに、ダンブッラの石窟寺院、キャンディの仏歯寺の儀式、茶畑を見渡すアンブルワワ・タワーのパノラマを組み合わせます。エッラでは、ナインアーチブリッジ、リトル・アダムスピーク、ラーヴァナの滝を巡り、その後ヤーラでヒョウのサファリ、ミリッサの海岸で2泊し、ホエールウォッチング、ウミガメのシュノーケリング、夕日のカヤックを楽しみます。Sundown Toursの料金には、2食付きの4つ星ホテルでの7泊、空港送迎、走行距離無制限の専用車と英語を話すドライバーが含まれます。入場料とオプションのマリンアクティビティは、お客様のご判断で選べます。毎日、ユネスコ世界遺産と、村でのカタマランの船旅、スパイス市場、シナモンのボートサファリなど、団体バスが省きがちな体験を組み合わせています。',
    highlights: [
      'ピドゥランガラの夕日、シーギリヤ・ロック、ダンブッラ石窟寺院のユネスコ世界遺産',
      'キャンディの仏歯寺、文化舞踊ショー、アンブルワワ・タワーの展望台',
      'エッラのナインアーチブリッジ、リトル・アダムスピーク、ヤーラ国立公園のジープサファリ',
      'ミリッサのホエールウォッチングとイルカ観察、ウミガメのシュノーケリング、サンセットのウォーターアクティビティ',
      '厳選した4つ星ホテルで2食付き7泊、専用ドライバーと空港送迎付き',
    ],
    whoIsFor:
      '初めての方、ハネムーン、文化、野生動物、ビーチを1つの行程で楽しみたい活動的なご家族に最適です。ホエールウォッチングは早起きが必要です。マリンアクティビティより寺院に時間を使いたい方には、ペースを調整します。',
    bestTimeNote:
      '12月から4月は、ミリッサのホエールシーズンで、南海岸の天気も安定しています。文化三角地帯と高原地帯は一年中可能です。ヤーラは9月ごろに一時閉鎖する場合があり、その場合は公園を調整します。',
    faq: [
      {
        q: '8日間のツアーには、ホテルは何泊含まれますか？',
        a: 'ルート上の4つ星ホテルで、2食付きの7泊と、空港の送迎が含まれます。昼食、公園の入場料、ホエールウォッチングの船のチケットは、現地でお支払いください。',
      },
      {
        q: 'ミリッサでは、ホエールウォッチングは必ずできますか？',
        a: 'クジラは11月から4月に多く見られますが、自然が相手なので保証はできません。評判のよい事業者を、最適な午前の便で手配します。海が荒れる場合は、ウミガメのシュノーケリングや、ゆったりしたビーチの朝をご提案します。',
      },
      {
        q: 'ピドゥランガラの代わりに、シーギリヤ・ロック全体の登頂にできますか？',
        a: 'はい。2日目はシーギリヤ・ロック、1日目はピドゥランガラの夕日です。体力をお知らせいただければ、順番を入れ替えたり、膝を守るために、どちらか一つの登りをなくしたりできます。',
      },
      {
        q: 'この8日間のスリランカ貸切ツアーを、直接予約するにはどうすればよいですか？',
        a: '予約フォーム、WhatsApp、メールで、旅行日程、人数、ご希望のホテルのクラスをお送りください。現地チームが、明確な料金とオーダーメイドのプランをお返事します。仲介業者なしで、当社に直接ご予約いただけます。',
      },
    ],
    days: [
      {
        title: '到着とピドゥランガラ・ロック',
        activities: [
          {
            type: '到着',
            title: '到着',
          },
          {
            type: 'ガイド付きツアー',
            title: 'ピドゥランガラ・ロック',
            description:
              '文化三角地帯で屈指の展望台、ピドゥランガラ・ロックのハイキングで、旅を始めます。古い寺院の敷地と自然の岩場を登り、頂上でパノラマを楽しみます。シーギリヤ・ロック、森、湖、田園を見下ろす夕日は、スリランカで最高の撮影スポットの一つです。',
          },
          {
            type: '宿泊',
            title: 'Kassapa Lions Rock（4つ星ホテル）',
            description:
              'Kassapa Lions Rock（4つ星ホテル）または同等クラスのホテルに宿泊。2食付き。',
            extra: ['4つ星ホテル（プレミアム）', '専用バスルーム', '夕食'],
          },
        ],
      },
      {
        title: 'シーギリヤとダンブッラ',
        activities: [
          {
            type: 'ガイド付きツアー',
            title: 'シーギリヤ・ロック',
            description:
              'ユネスコ世界遺産で、スリランカを代表する名所、シーギリヤ・ロックの要塞を探検します。5世紀にカッサパ王が築いた古代の岩の城塞で、壁画、庭園、鏡の壁、見事な技術が見られます。頂上からは、文化三角地帯の大パノラマが広がります。',
          },
          {
            type: 'ガイド付きツアー',
            title: 'ヒリワドゥンナ村と湖のアドベンチャー',
            description:
              'ヒリワドゥンナの伝統的な村を訪ね、スリランカの素朴な暮らしを体験します。景色のよい田園、湖、農地を巡り、何世紀も続く伝統と農業を学びます。村の湖でのカタマランの船旅や、住民との交流もあります。',
          },
          {
            type: 'ガイド付きツアー',
            title: 'ダンブッラ石窟寺院',
            description:
              'ユネスコ世界遺産で、スリランカ最大かつ最も保存状態のよい石窟寺院群、ダンブッラの黄金寺院を訪ねます。2,000年以上の歴史があり、5つの石窟に、古い仏教の壁画と保存状態のよい仏像があります。',
          },
          {
            type: 'ガイド付きツアー',
            title: 'ダンブッラ専用経済センター',
            description:
              'スリランカ最大の、果物と野菜の卸売市場、ダンブッラ専用経済センターを訪ねます。全国から集まる農家と商人が、新鮮な農産物を取引するにぎやかな様子を見られます。熱帯の果物、野菜、スパイスなど、現地の日常の暮らしを体験できます。',
          },
          {
            type: '宿泊',
            title: 'Kassapa Lions Rock（4つ星ホテル）',
            description:
              '2食付きで宿泊',
            extra: ['朝食', '夕食'],
          },
        ],
      },
      {
        title: 'キャンディ市内観光',
        activities: [
          {
            type: 'ガイド付きツアー',
            title: 'スリ・ダラダ・マーリガーワ（仏歯寺）',
            description:
              '世界的に有名な仏歯寺（スリ・ダラダ・マーリガーワ）を訪ねます。歴史ある古都キャンディにある、世界で最も神聖な仏教の巡礼地の一つで、ユネスコ世界遺産です。釈迦の聖なる歯の遺物を祀り、毎年数千人の信者と旅行者が訪れます。キャンディ様式の建築、精巧な彫刻、金色の屋根の祠をご覧ください。',
          },
          {
            type: 'ガイド付きツアー',
            title: 'キャンディ・レイク・クラブの文化舞踊ショー',
            description:
              '有名なキャンディの文化舞踊ショーで、スリランカの伝統に触れます。太鼓、民族舞踊、カラフルな衣装、火渡り、火吹きなどが見られます。何世紀も続く舞台芸術を通して、島の文化への理解が深まります。',
          },
          {
            type: 'ガイド付きツアー',
            title: 'スリ・ムトゥマリアンマン寺院',
            description:
              'スリランカで最も美しいヒンドゥー寺院の一つ、スリ・ムトゥマリアンマン寺院を訪ねます。カラフルな建築と細かな彫刻が知られ、多文化、多宗教の国の象徴です。ドラヴィダ様式の設計を見て、ヒンドゥーの伝統と儀式を学びます。',
          },
          {
            type: 'ガイド付きツアー',
            title: 'ナーランダ・ゲディゲ',
            description:
              'マータレ近くにある、スリランカで最もユニークな歴史的建造物の一つ、ナーランダ・ゲディゲを訪ねます。1,000年以上前の石造の建物で、ヒンドゥーと仏教の両方の建築の影響が見られます。静かな景色の中で、島の古い歴史と職人技に触れられます。',
          },
          {
            type: '宿泊',
            title: 'Thilanka Hotel Kandy（4つ星ホテル）',
            description:
              'Thilanka Hotel Kandy（4つ星ホテル）または同等クラスのホテルに宿泊。2食付き。',
            extra: ['4つ星ホテル（プレミアム）', '専用バスルーム'],
          },
        ],
      },
      {
        title: 'ランボダの滝経由でヌワラエリヤへ',
        activities: [
          {
            type: 'ガイド付きツアー',
            title: '王立植物園',
            description:
              'アジア最大級の美しい植物園、ペラデニヤの王立植物園を訪ねます。147エーカー以上の敷地に、珍しいラン、ヤシの並木、薬草、巨大な竹、熱帯の花木など、4,000種以上の植物があります。',
          },
          {
            type: 'ガイド付きツアー',
            title: 'アンブルワワ・タワー',
            description:
              '独特の展望台、アンブルワワ生物多様性複合施設と、アンブルワワ・タワーを訪ねます。山頂のタワーからは、山々、森、川、茶畑、村の360度のパノラマが広がります。',
          },
          {
            type: 'ガイド付きツアー',
            title: 'ブルーフィールド紅茶工場',
            description:
              'ヌワラエリヤの有名なブルーフィールド紅茶工場で、セイロンティーの歴史と、茶摘みから製品になるまでの伝統的な工程を、ガイドの説明で学びます。淹れたてのセイロンティーを味わいながら、高原の景色を楽しめます。',
          },
          {
            type: 'ガイド付きツアー',
            title: 'ランボダの滝の展望台',
            description:
              'スリランカで最も高く美しい滝の一つ、ランボダの滝の眺めを楽しみます。茶畑と霧に包まれた山並みの中で、岩の崖を流れ落ちます。周辺は、高原の景色、曲がりくねった道、涼しい気候で知られています。',
          },
          {
            type: '宿泊',
            title: 'ランボダ・フォールズ・ホテル',
            description:
              'ランボダ・フォールズ・ホテル（または同等のホテル）に宿泊。2食付き。',
            extra: ['4つ星ホテル（プレミアム）', '専用バスルーム'],
          },
        ],
      },
      {
        title: 'エッラの冒険',
        activities: [
          {
            type: 'ガイド付きツアー',
            title: 'ナインアーチブリッジ',
            description:
              'スリランカで最も多く撮影される名所の一つ、ナインアーチブリッジを訪ねます。エッラの茶畑と熱帯の森の中にある、植民地時代の鉄道技術の傑作で、鉄を使わずに造られ、今も現役の鉄道橋です。有名なブルートレインが通る様子を撮影できます。',
          },
          {
            type: 'ガイド付きツアー',
            title: 'グレゴリー湖',
            description:
              'ヌワラエリヤで最も人気のあるレジャースポットの一つ、グレゴリー湖でくつろぎます。山の景色と涼しい高原の気候に囲まれ、湖畔の眺め、ボート、遊歩道を楽しめます。ご家族にも向いています。',
          },
          {
            type: 'ガイド付きツアー',
            title: 'リトル・アダムスピーク',
            description:
              'エッラで最も人気のある展望台の一つ、リトル・アダムスピークへ、景色のよいハイキングに出かけます。茶畑、緑の丘、山の景色の中を、気軽に登れます。頂上からは、エッラ・ギャップ、谷、森、遠くの山々の360度のパノラマが広がります。',
          },
          {
            type: '宿泊',
            title: 'ラ・エッラ・ブリーズ・ホテル',
            description:
              'ラ・エッラ・ブリーズ・ホテル（または同等のホテル）に宿泊。2食付き。',
            extra: ['4つ星ホテル（プレミアム）', '朝食', '専用バスルーム', '夕食'],
          },
        ],
      },
      {
        title: 'ヤーラ国立公園とラーヴァナの滝',
        activities: [
          {
            type: 'ガイド付きツアー',
            title: 'ヤーラ国立公園',
            description:
              'スリランカで最も有名な国立公園で、アジアで野生のヒョウを見られる最高の場所の一つ、ヤーラ国立公園でサファリを楽しみます。ゾウ、ナマケグマ、ワニ、アクシスジカ、イノシシ、水牛、215種以上の鳥がすんでいます。草原、ラグーン、森、岩場を巡り、自然の中で動物を観察します。',
          },
          {
            type: 'ガイド付きツアー',
            title: 'ラーヴァナの滝',
            description:
              'エッラの緑の山々の中にある、スリランカで最も美しい滝の一つ、ラーヴァナの滝を訪ねます。いくつもの岩を流れ落ち、熱帯の森に囲まれています。古代インドの叙事詩ラーマーヤナと深い関わりがあり、ラーヴァナ王がシータ姫を近くの洞窟に隠したと伝えられています。',
          },
          {
            type: '宿泊',
            title: 'マンダラ・リゾート・ホテル',
            description:
              'ミリッサに宿泊。',
            extra: ['朝食と夕食付き', '4つ星ホテル'],
          },
        ],
      },
      {
        title: 'ミリッサのホエールウォッチングとウォーターアクティビティ',
        activities: [
          {
            type: 'ホエールウォッチング',
            title: 'ミリッサのホエールウォッチングとイルカ観察',
            description:
              'スリランカ屈指の海の野生動物の名所、ミリッサで、ホエールウォッチングとイルカ観察のクルーズに出かけます。インド洋の沖合で、シロナガスクジラ、マッコウクジラ、ニタリクジラ、イルカの群れを探します。ミリッサは世界有数のホエールウォッチングの地として知られています。',
          },
          {
            type: 'シュノーケリング',
            title: 'ミリッサのシュノーケリング体験',
            description:
              '透明度の高い熱帯の海で、シュノーケリングを楽しみます。スリランカ南海岸の、色とりどりのサンゴや熱帯魚を観察します。',
          },
          {
            type: 'シュノーケリング',
            title: 'ミリッサのウミガメシュノーケリング',
            description:
              'ミリッサの暖かい海で、優雅に泳ぐウミガメと一緒に泳ぎます。アオウミガメやタイマイを、熱帯魚やサンゴ礁の中で観察できる、人気の体験です。',
          },
          {
            type: 'ウォーターアクティビティ',
            title: 'ミリッサのサンセット・カヤック',
            description:
              '穏やかなミリッサの海岸線を、カヤックでゆったり進みます。空がオレンジ、ピンク、金色に染まる、熱帯の夕日を楽しみます。',
          },
          {
            type: 'ボートクルーズ',
            title: 'ミリッサのサンセット・ボートクルーズ',
            description:
              'ミリッサのサンセット・ボートクルーズに出かけ、スリランカ南海岸のパノラマを眺めます。インド洋に沈む夕日を、穏やかな海の上から見ます。ロマンチックで、ご家族にも向いた体験です。',
          },
          {
            type: '宿泊',
            title: 'マンダラ・リゾート・ホテル',
            description:
              'マンダラ・リゾート・ホテル、またはミリッサの同等のプレミアムなビーチフロントのホテルに宿泊します。ビーチと主な見どころに近く、モダンな設備と広い客室があります。朝食と夕食付きの2食付きプランです。',
            extra: ['4つ星ホテル（プレミアム）', '朝食付き', '専用バスルーム', '夕食付き'],
          },
        ],
      },
      {
        title: 'ミリッサと出発',
        activities: [
          {
            type: '自然と文化の体験',
            title: 'ミリッサのココナッツ・ツリー・ヒル',
            description:
              'スリランカで最も多く撮影される海岸の展望台の一つ、ミリッサのココナッツ・ツリー・ヒルを訪ねます。インド洋のターコイズブルーの海を見下ろす崖に、ココヤシが並びます。日の出や夕日の写真に最適です。',
          },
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
          {
            type: '出発',
            title: '出発の送迎',
          },
        ],
      },
    ],
  },
  zh: {
    title: '8天斯里蘭卡專屬包車之旅｜野生動物、文化、高地與海灘',
    description: '難忘的8天斯里蘭卡專屬包車行程，涵蓋威爾帕圖野生動物遊、阿努拉德普勒、錫吉里耶、康提、艾拉冒險，以及輕鬆的南部海灘住宿。',
    duration: '8天',
    persons: '1至20位',
    tourType: '環島行程',
    overview:
      '在一趟均衡規劃的8天旅程中，探索斯里蘭卡的野生動物、古老王國、風景山岳與金色海灘。這趟行程結合野生動物遊、聯合國教科文組織世界遺產、高地風光、茶園、瀑布與悠閒的海岸體驗，提供含早餐與晚餐的住宿與專屬交通。',
    includes: PACKAGE_INCLUDES.zh,
    excludes: PACKAGE_EXCLUDES.zh,
    seoIntro:
      '如果您想不趕行程地體驗古老王國、高地的壯闊景色，再以海灘為完美收尾，8天是最理想的長度。這趟斯里蘭卡專屬環島行程結合皮杜朗加拉日落景色與錫吉里耶獅子岩、丹布勒石窟寺、康提佛牙寺儀式，以及茶園上方的安布盧瓦瓦塔全景。艾拉有九孔橋、小亞當峰與羅波那瀑布，接著是亞拉豹野生動物遊，以及在米瑞莎海岸的兩晚，可賞鯨、海龜浮潛與日落獨木舟。Sundown Tours包含7晚含早餐與晚餐的4星級飯店、機場接送，以及乘坐專屬車輛、里程不限的英語司機。門票與選擇性的海上活動由您自行決定，讓您可以多花時間在野生動物或海灘上。每一天都兼顧聯合國教科文組織世界遺產與親身參與的體驗，例如村莊雙體船、香料市集與肉桂遊船，這些是巴士團常略過的內容。',
    highlights: [
      '皮杜朗加拉日落、錫吉里耶獅子岩與丹布勒石窟寺等世界遺產',
      '康提佛牙寺、文化舞蹈表演與安布盧瓦瓦塔觀景台',
      '艾拉九孔橋、小亞當峰與亞拉國家公園吉普車野生動物遊',
      '米瑞莎賞鯨與賞海豚、海龜浮潛與日落水上活動',
      '入住精選4星級飯店7晚，含早餐與晚餐，並有專屬司機與機場接送',
    ],
    whoIsFor: '最適合初訪旅客、蜜月旅行者，以及想在同一趟行程中體驗文化、野生動物與海灘的活躍家庭。賞鯨需要早起，若旅客更想多花時間參觀寺廟而不是海上活動，我們會調整節奏。',
    bestTimeNote: '12月至4月是米瑞莎賞鯨季的最佳時期，南部海岸天氣也乾燥。文化三角區與高地全年皆適合，亞拉可能在9月前後短暫關閉，我們會據此調整園區選擇。',
    faq: [
      {
        q: '8天行程包含幾晚飯店住宿？',
        a: '行程包含沿途4星級飯店7晚住宿，含早餐與晚餐，另含機場接機與送機。午餐、公園門票與賞鯨船票在當地支付。',
      },
      {
        q: '在米瑞莎一定看得到鯨魚嗎？',
        a: '11月至4月常有鯨魚出沒，但大自然難以預料。我們會預訂信譽良好的業者與最佳的早晨時段，若海象不佳，建議改為海龜浮潛或輕鬆的海灘早晨。',
      },
      {
        q: '可以把皮杜朗加拉換成完整攀登錫吉里耶岩嗎？',
        a: '當然可以。第2天以錫吉里耶獅子岩為主，第1天則以皮杜朗加拉看日落。請告訴我們您的體能狀況，我們可以對調順序，或取消其中一次攀登，以保護您的膝蓋。',
      },
      {
        q: '要如何直接預訂這個8天斯里蘭卡專屬包車行程？',
        a: '請透過預訂表單、WhatsApp或電子郵件，告訴我們您的旅行日期、人數與偏好的飯店等級。我們的當地團隊會回覆明確的價格與量身規劃的行程，您直接向我們預訂，沒有中間商。',
      },
    ],
    days: [
      {
        title: '抵達與皮杜朗加拉岩',
        activities: [
          {
            type: '抵達',
            title: '抵達',
          },
          {
            type: '導覽行程',
            title: '皮杜朗加拉岩',
            description:
              '以難忘的皮杜朗加拉岩健行，開啟您的斯里蘭卡冒險，這裡是文化三角區最壯觀的觀景點之一。穿過古老的寺院區與天然岩層登上山頂，迎接您的是令人屏息的全景。從山頂，您可以欣賞夕陽映照下的代表性錫吉里耶岩石堡壘、蒼翠森林、寧靜湖泊與周圍鄉野。這處隱藏的寶地是斯里蘭卡最棒的攝影地點之一，也融合了自然、歷史、冒險與文化遺產的道地風貌。',
          },
          {
            type: '住宿',
            title: 'Kassapa Lions Rock，4星級飯店',
            description: '入住Hotel Kassapa Lions Rock，4星級飯店或同等級飯店，含早餐與晚餐',
            extra: ['4星級飯店（高級）', '私人浴室', '晚餐'],
          },
        ],
      },
      {
        title: '錫吉里耶與丹布勒',
        activities: [
          {
            type: '導覽行程',
            title: '錫吉里耶獅子岩',
            description:
              '探索傳奇的錫吉里耶獅子岩堡壘，這是聯合國教科文組織世界遺產，也是斯里蘭卡最具代表性的地標之一。這座古老岩石要塞由卡沙帕國王於5世紀興建，高出周圍平原近200公尺，擁有出色的壁畫、景觀庭園、鏡牆與令人驚嘆的工程成就。登上山頂，可欣賞文化三角區令人屏息的全景，是融合歷史、考古、文化與冒險的難忘體驗。',
          },
          {
            type: '導覽行程',
            title: '希里瓦杜納村與湖畔探險',
            description:
              '在傳統的希里瓦杜納村導覽參觀，體驗道地的斯里蘭卡鄉村生活。穿越如畫的鄉野、風景湖泊、蒼翠農田與當地社區，同時了解數百年的傳統與農耕方式。您可以搭乘雙體船平靜地划過村中湖面，與當地居民交流，並發現不受現代發展影響、依然純樸迷人的村莊生活。',
          },
          {
            type: '導覽行程',
            title: '丹布勒石窟寺',
            description:
              '參觀壯觀的丹布勒皇家石窟寺，這是斯里蘭卡規模最大、保存最完好的石窟寺建築群，也是聯合國教科文組織世界遺產。這處神聖的朝聖地可追溯至2,000多年前，有五座壯觀的石窟聖殿，內有古老的佛教壁畫、保存完好的雕像與出色的宗教藝術。寺廟讓遊客深入了解斯里蘭卡的精神傳承、文化傳統與建築成就。',
          },
          {
            type: '導覽行程',
            title: '丹布勒專屬經濟中心',
            description:
              '探索熱鬧的丹布勒專屬經濟中心，這是斯里蘭卡最大的蔬果批發市場。農民與商人從全島各地聚集在此交易新鮮農產品，您可以感受熱絡的氣氛。這裡有色彩繽紛的熱帶水果、蔬菜、香料與當地產品，讓您體驗斯里蘭卡日常生活與商業的真實一面。',
          },
          {
            type: '住宿',
            title: 'Kassapa Lions Rock，4星級飯店',
            description: '住宿含早餐與晚餐',
            extra: ['早餐', '晚餐'],
          },
        ],
      },
      {
        title: '康提市區導覽',
        activities: [
          {
            type: '導覽行程',
            title: '斯里達拉達馬里加瓦（佛牙寺）',
            description:
              '參觀舉世聞名的佛牙寺（斯里達拉達馬里加瓦），這是世界上最神聖的佛教朝聖地之一，也是歷史古城康提的世界遺產地標。這座壯觀的寺廟供奉著受人崇敬的佛陀聖牙舍利，每年吸引成千上萬的信徒與遊客。您可以欣賞寺廟壯麗的康提建築、精緻雕刻、金色屋頂的殿堂與濃厚的宗教氛圍，並了解它在斯里蘭卡宗教與文化遺產中的重要性。',
          },
          {
            type: '導覽行程',
            title: '康提湖俱樂部文化舞蹈表演',
            description:
              '透過著名的康提文化舞蹈表演，體驗斯里蘭卡充滿活力的傳統。精彩的演出包含傳統康提擊鼓、活力十足的民俗舞蹈、色彩繽紛的服裝，以及踩火與噴火表演。這場引人入勝的文化體驗展現了數百年歷史的斯里蘭卡表演藝術，讓遊客更深入了解島上豐富的傳承與文化多樣性。',
          },
          {
            type: '導覽行程',
            title: '斯里穆圖馬里安曼神廟',
            description:
              '參觀壯麗的斯里穆圖馬里安曼神廟，這是斯里蘭卡最美的印度教寺廟之一。神廟以繽紛的建築、細緻的雕塑與精神意義聞名，象徵著這個國家多元文化與多宗教的傳承。您可以欣賞氣勢非凡的達羅毗荼式設計，同時了解印度教傳統、儀式，以及斯里蘭卡不同文化和諧共存的樣貌。',
          },
          {
            type: '導覽行程',
            title: '那爛陀石殿',
            description:
              '探索神祕的那爛陀石殿，這是位於馬塔萊附近的古老考古瑰寶，被視為斯里蘭卡最獨特的歷史古蹟之一。這座非凡的石造建築可追溯至一千多年前，融合了印度教與佛教的建築影響，對歷史愛好者極具吸引力。那爛陀石殿坐落在寧靜的景色中，讓遊客一窺這座島嶼豐富的過往與古老工藝。',
          },
          {
            type: '住宿',
            title: 'Thilanka Hotel Kandy，4星級飯店',
            description: '入住Thilanka Hotel Kandy，4星級飯店或同等級飯店，含早餐與晚餐',
            extra: ['4星級飯店（高級）', '私人浴室'],
          },
        ],
      },
      {
        title: '經藍博達瀑布前往努沃勒埃利耶',
        activities: [
          {
            type: '導覽行程',
            title: '皇家植物園',
            description:
              '探索佩拉德尼亞舉世聞名的皇家植物園，這是亞洲最大也最美麗的植物園之一。園區占地超過147英畝，擁有4,000多種植物，包括稀有蘭花、高聳的棕櫚大道、藥用植物、巨型竹子與熱帶開花樹木。在蒼翠綠意與優美景色環繞下，這座植物天堂讓人放鬆，同時展現斯里蘭卡豐富的生物多樣性與園藝傳承。',
          },
          {
            type: '導覽行程',
            title: '安布盧瓦瓦塔',
            description:
              '參觀代表性的安布盧瓦瓦生物多樣性園區，並攀登著名的安布盧瓦瓦塔，這是斯里蘭卡最獨特的觀景點之一。高塔位於山頂，可360度俯瞰周圍的山脈、森林、河流、茶園與鄉村。這項難忘的體驗結合冒險、自然、攝影與壯麗景色，是斯里蘭卡高地最受歡迎的景點之一。',
          },
          {
            type: '導覽行程',
            title: 'Bluefield茶廠',
            description:
              '參觀努沃勒埃利耶著名的Bluefield茶廠，認識錫蘭茶的豐富傳承。茶廠坐落在起伏的茶園與雲霧繚繞的山丘之間，讓您深入了解從採茶到成品的傳統製茶過程。您可以認識斯里蘭卡舉世聞名的茶業歷史，觀察製造流程，並一邊品嘗現泡的錫蘭茶，一邊欣賞高地令人屏息的風景。',
          },
          {
            type: '導覽行程',
            title: '藍博達瀑布觀景台',
            description:
              '欣賞藍博達瀑布的壯麗景色，這是斯里蘭卡最高也最如畫的瀑布之一。瀑布坐落於蒼翠的茶園與雲霧山景之間，從岩壁上傾瀉而下，形成令人屏息的自然奇觀。這一帶以風景優美的高地、蜿蜒的道路、涼爽的氣候與全景觀景點聞名，讓遊客欣賞斯里蘭卡中部高地最美的風光之一。',
          },
          {
            type: '住宿',
            title: 'Ramboda Falls Hotel',
            description: '入住Ramboda Falls Hotel或同等級飯店，含早餐與晚餐',
            extra: ['4星級飯店（高級）', '私人浴室'],
          },
        ],
      },
      {
        title: '艾拉冒險',
        activities: [
          {
            type: '導覽行程',
            title: '九孔橋',
            description:
              '參觀代表性的九孔橋，這是斯里蘭卡最常被拍攝的地標之一，也是殖民時期鐵路工程的傑作。這座壯觀的石橋坐落在艾拉蒼翠的茶園與熱帶森林之間，完全不使用鋼材興建，至今仍是運行中的鐵路橋。您可以欣賞其宏偉的建築、拍下精彩照片，並看著著名的藍色火車穿越斯里蘭卡高地最美的風景之一。',
          },
          {
            type: '導覽行程',
            title: '格雷戈里湖',
            description:
              '輕鬆造訪風景如畫的格雷戈里湖，這是努沃勒埃利耶最受歡迎的休閒景點之一。湖泊四周是優美的山景與涼爽的高地氣候，氣氛寧靜，適合觀光、攝影與休閒活動。遊客可以欣賞湖畔美景、搭船、沿步道散步，並享受適合家庭的景點，感受斯里蘭卡著名山城的魅力。',
          },
          {
            type: '導覽行程',
            title: '小亞當峰',
            description:
              '展開前往小亞當峰的風景健行，這是艾拉最受歡迎的觀景點之一，也是自然愛好者必訪之地。這條輕鬆又有成就感的步道穿過蒼翠的茶園、起伏的綠色山丘與令人屏息的山景。登頂後，可欣賞艾拉隘口、周圍山谷、森林與遠山的360度壯麗全景。絕美的風景與寧靜的氣氛，讓這裡成為斯里蘭卡高地最難忘的體驗之一。',
          },
          {
            type: '住宿',
            title: 'La Ella Breeze Hotel',
            description: '入住La Ella Breeze Hotel或同等級飯店，含早餐與晚餐',
            extra: ['4星級飯店（高級）', '早餐', '私人浴室', '晚餐'],
          },
        ],
      },
      {
        title: '亞拉國家公園與羅波那瀑布',
        activities: [
          {
            type: '導覽行程',
            title: '亞拉國家公園',
            description:
              '在亞拉國家公園展開難忘的野生動物遊，這是斯里蘭卡最著名的國家公園，也是亞洲野外觀察豹的最佳地點之一。亞拉擁有驚人的野生動物多樣性，棲息著大象、懶熊、鱷魚、斑鹿、野豬、水牛，以及超過215種鳥類。您可以探索廣闊的草原、潟湖、森林與岩地，體驗在自然棲地觀察動物的刺激感。這趟刺激的野生動物冒險，讓自然愛好者與野生動物迷體驗最道地的斯里蘭卡野生動物風貌。',
          },
          {
            type: '導覽行程',
            title: '羅波那瀑布',
            description:
              '參觀令人屏息的羅波那瀑布，這是斯里蘭卡最美也最具代表性的瀑布之一，位於艾拉蒼翠的山間。瀑布沿著多層岩石傾瀉而下，四周環繞熱帶森林與壯麗自然風光。它與古印度史詩《羅摩衍那》淵源深厚，當地傳說相信羅波那王曾把悉多公主藏在附近的洞穴，因此這裡既是自然景點，也是重要的文化地標。您可以享受清爽的氣氛、風景優美的觀景點，以及這個熱門景點絕佳的攝影機會。',
          },
          {
            type: '住宿',
            title: 'Mandara Resort Hotel',
            description: '夜宿米瑞莎。',
            extra: ['含早餐與晚餐', '4星級飯店'],
          },
        ],
      },
      {
        title: '米瑞莎賞鯨與水上活動',
        activities: [
          {
            type: '賞鯨',
            title: '米瑞莎賞鯨與賞海豚',
            description:
              '在斯里蘭卡首屈一指的海洋野生動物勝地米瑞莎，展開難忘的賞鯨與賞海豚之旅。乘船前往印度洋深處，尋找壯麗的藍鯨、抹香鯨、布氏鯨與成群嬉戲的海豚。米瑞莎被公認為世界上最佳的賞鯨地點之一，讓遊客有難得的機會，在欣賞絕美海景的同時，看到這些溫和巨獸在自然棲地的模樣，留下難忘的野生動物體驗。',
          },
          {
            type: '浮潛',
            title: '米瑞莎浮潛體驗',
            description:
              '在清澈的熱帶海水中，透過刺激的浮潛體驗探索米瑞莎繽紛的水下世界。沿著斯里蘭卡南部海岸線，欣賞色彩豐富的珊瑚、熱帶礁魚與多樣的海洋生態系。這項活動非常適合熱愛海洋的旅客，在絕美的自然風光與豐富的生物多樣性中，展開沉浸式的海洋冒險。',
          },
          {
            type: '浮潛',
            title: '米瑞莎海龜浮潛探險',
            description:
              '在米瑞莎溫暖的海水中與優雅的海龜一同游泳，體驗斯里蘭卡最受歡迎的海洋活動之一。浮潛時，您可以在熱帶魚與珊瑚礁之間，觀察原生環境中的綠蠵龜與玳瑁。這場難忘的相遇有絕佳的拍照機會，也讓您與印度洋的海洋生物建立獨特的連結。',
          },
          {
            type: '水上活動',
            title: '米瑞莎日落獨木舟',
            description:
              '沿著米瑞莎風景如畫的海岸線，體驗平靜的獨木舟之旅，感受熱帶日落的魔力。在平靜的海面上划槳，看天空轉變為橘、粉紅與金色的鮮明色調。這項放鬆的冒險結合壯麗海岸風光、清爽海風與難忘的日落景色，是斯里蘭卡南部最具風景的水上活動之一。',
          },
          {
            type: '乘船',
            title: '米瑞莎日落乘船',
            description:
              '在米瑞莎搭乘輕鬆的日落遊船，欣賞斯里蘭卡南部壯麗海岸線的全景。在寧靜海面上航行，四周是絕美風光，看著夕陽緩緩沉入印度洋。這項浪漫又適合家庭的體驗，讓您有絕佳機會拍下精彩照片，為斯里蘭卡海灘假期留下持久的回憶。',
          },
          {
            type: '住宿',
            title: 'Mandara Resort Hotel',
            description:
              '在米瑞莎的Mandara Resort Hotel或同等級的高級海灘飯店舒適過夜。飯店鄰近海灘與主要景點，提供現代化設施、寬敞客房、周到的服務與放鬆的氛圍。住宿含早餐與晚餐，讓您在斯里蘭卡美麗的南部海岸度過愉快難忘的時光。',
            extra: ['4星級飯店（高級）', '含早餐', '私人浴室', '含晚餐'],
          },
        ],
      },
      {
        title: '米瑞莎與離境',
        activities: [
          {
            type: '自然與文化體驗',
            title: '米瑞莎椰子樹山',
            description:
              '參觀米瑞莎的代表性景點椰子樹山，這是斯里蘭卡最常被拍攝的海岸觀景點之一。它位於俯瞰印度洋碧藍海水的懸崖上，一排高聳的椰子樹讓這裡成為如畫的熱帶風景。您可以欣賞遼闊的海景，拍下壯麗的日出或日落照片，體驗讓椰子樹山成為斯里蘭卡南部海岸必訪景點的自然之美。',
          },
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
          {
            type: '離境',
            title: '離境接送',
          },
        ],
      },
    ],
  },
};
