import type { TourContent } from './localize';
import { PACKAGE_EXCLUDES, PACKAGE_INCLUDES } from './package-inclusions';

/**
 * 7 day Sri Lanka round tour (id: tour7).
 * English is the full BaseTour; de/fr/it/es/pl/ru overlay text by index.
 */
export const TOUR7: TourContent = {
  en: {
    title: '7 Day Sri Lanka Private Tour | Wilpattu, Sigiriya, Kandy, Ella and Yala',
    description:
      '7 day private Sri Lanka tour with driver: Wilpattu safari, Sigiriya, Kandy, Ella train, Yala and the coast. Book direct and get a free quote.',
    duration: '7 Days',
    persons: '20 Persons',
    filecode: '7-day-sri-lanka-tour',
    overview: `We are here for you to organize the perfect holiday you always dreamed of in 'Paradise Island', Sri Lanka.
    Our 7 day (6 nights) travel package is scheduled in a way that you'll cover not only all the famous attractions but also some of the rare experiences that are very unique to Sundown Tours while accommodating our guests in Sri Lanka's finest 4 star category hotels on half board basis.
    Yala Safari, Sigiriya, Ella Nine Arch Bridge, Ella train journey, Kandy Sacred Tooth Relic Temple, Ramboda waterfall, Little Adam's Peak hike, Nuwara Eliya, Galle Fort, Bentota River tour are just to name a few main attractions that you'll cover during the journey.
    Altogether you'll be visiting 28 attractions in total covering 10 districts of Sri Lanka while enjoying private transportation.`,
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
        title: 'Wilpattu, Sigiriya',
        activities: [
          {
            type: 'Scenic Hike',
            title: { title: 'Hiriwadunna Village and Lake Adventure', icon: 'fa-mountain', color: '#43bb26' },
            description:
              'Experience authentic rural life in Sri Lanka with a traditional village tour in Hiriwadunna. This immersive experience allows travelers to explore the countryside and learn about local farming, village culture, and traditional cooking methods. Begin with a peaceful walk through the village, passing paddy fields, vegetable gardens, and local homes. Enjoy a traditional bullock cart ride and a canoe ride across a scenic lake surrounded by nature. During the cookery session, you will join a local family to prepare traditional Sri Lankan dishes using fresh ingredients and clay pots over a wood fire. Learn about local spices, coconut preparation, and authentic cooking techniques before enjoying the freshly prepared meal. This experience offers a unique opportunity to connect with local people and understand Sri Lanka’s rural lifestyle and traditions.',
            image: 'assets/img/5daysTours/ee9i4pplrqkjewusnhko.jpg',
          },
          {
            type: 'Scenic Hike',
            title: { title: 'Kaudulla and Minneriya Jeep Safari', icon: 'fa-mountain', color: '#e74c3c' },
            description:
              'Enjoy an exciting 4x4 jeep safari in either Kaudulla National Park or Minneriya National Park, depending on wildlife movements and seasonal conditions. These parks are famous for their large gatherings of Asian elephants, especially during the dry season. Your safari begins with a comfortable jeep ride accompanied by an experienced local driver/guide. As you explore the park’s grasslands, wetlands, and forest areas, you may encounter herds of elephants, deer, wild buffalo, crocodiles, monkeys, and a variety of bird species. During certain times of the year, visitors can witness the spectacular “Elephant Gathering,” where hundreds of elephants come together near the reservoir, one of Asia’s most impressive wildlife events. This safari offers a fantastic opportunity to experience Sri Lanka’s wildlife and natural beauty in a safe and memorable way.',
            image: 'assets/img/5daysTours/xj7qybc2bk5bwnxdkubp.jpg',
          },
          {
            type: 'Scenic Hike',
            title: { title: 'Isiwara Paura Ayurveda Sigiriya: The Healthy Side of Your Life', icon: 'fa-mountain', color: '#e74c3c' },
            description:
              'After an active day exploring Sigiriya and the surrounding attractions, enjoy a relaxing Ayurvedic wellness experience at a traditional Ayurveda center in Sigiriya. This session includes a traditional Sri Lankan herbal oil massage performed by experienced therapists using natural oils prepared with local medicinal herbs. The treatment is designed to help relieve muscle tension, improve circulation, and promote overall relaxation. Guests will learn about the principles of Ayurveda, Sri Lanka’s ancient healing system, and how natural therapies are used to balance the body and mind. The peaceful environment provides the perfect opportunity to unwind and refresh after sightseeing activities. This experience offers a soothing and authentic wellness touch to your Cultural Triangle journey.',
            image: 'assets/img/5daysTours/43.jpg',
          },
          {
            type: 'Scenic Hike',
            title: { title: 'Pidurangala Rock Sunset', icon: 'fa-mountain', color: '#e74c3c' },
            description:
              'In the evening, climb Pidurangala Rock for one of the most breathtaking sunset views in Sri Lanka. Located near Sigiriya, this rock offers a panoramic viewpoint overlooking the iconic Sigiriya Lion Rock and the surrounding jungle landscape. The climb takes approximately 20 to 30 minutes and includes stone steps followed by a short rock scramble near the summit. Your guide/driver will assist you and ensure a safe and comfortable experience. At the top, enjoy stunning 360 degree views of forests, lakes, and distant mountains as the sun sets over the horizon. This is one of the best photography spots in the Sigiriya region and a peaceful way to end the day. Travelers will have time to relax, take photos, and enjoy the natural beauty before descending.',
            image: 'assets/img/5daysTours/41.jpg',
          },
          {
            type: 'Accommodation',
            title: { title: 'Fresco Water Villa: Sigiriya', icon: 'fa-hotel', color: '#16a085' },
            description:
              'Overnight stay at Fresco Water Villa (or similar).',
            image: 'assets/img/5daysTours/c.jpg',
            extra: ['Breakfast and Dinner Included'],
          },
        ],
      },
      {
        day: 3,
        title: 'Sigiriya to Kandy',
        activities: [
          {
            type: 'UNESCO Site',
            title: { title: 'Sigiriya Lion Rock Fortress', icon: 'fa-mountain', color: '#c0392b' },
            description:
              'Explore the iconic Sigiriya Lion Rock Fortress, a UNESCO World Heritage Site and one of Sri Lanka’s most famous historical landmarks. Built in the 5th century by King Kashyapa, this ancient rock fortress rises nearly 200 meters above the surrounding plains. Your visit begins with a walk through the beautifully landscaped royal gardens, including water gardens, fountains, and symmetrical pathways. As you climb the rock, you will pass the famous Sigiriya frescoes, the Mirror Wall, and the impressive Lion’s Paw entrance. At the summit, discover the ruins of the ancient royal palace and enjoy breathtaking panoramic views of the surrounding jungle, lakes, and countryside. Your guide/driver will explain the fascinating history, architecture, and legends connected to this extraordinary site. This experience offers a perfect combination of history, adventure, and stunning scenery.',
            image: 'assets/img/5daysTours/42.jpg',
          },
          {
            type: 'UNESCO Site',
            title: { title: 'Matale Herbal and Spice Garden', icon: 'fa-mountain', color: '#c0392b' },
            description:
              'Visit a traditional Herbal and Spice Garden in Matale, where you will discover Sri Lanka’s world famous spices and medicinal plants. During this guided walk, you will see how cinnamon, cardamom, pepper, vanilla, cocoa, and many other spices are grown and processed. The local guide will explain the health benefits and traditional uses of various herbs and Ayurvedic plants used in Sri Lankan cooking and natural medicine. You will also learn about herbal remedies, essential oils, and natural treatments that have been practiced for centuries. Guests will have the opportunity to experience a short demonstration of herbal products and taste freshly prepared spice tea. This visit offers an educational and cultural insight into Sri Lanka’s rich spice heritage.',
            image: 'assets/img/5daysTours/kt2ugiesd68bdog5kdab.jpg',
          },
          {
            type: 'UNESCO Site',
            title: { title: 'Natural Gems and Gemmological Museum', icon: 'fa-mountain', color: '#17777a' },
            description:
              'Discover the beauty of Sri Lanka’s precious gemstones at the Natural Gems and Gemmological Museum in Kandy. Travelers can explore a fascinating collection of rare gems, learn about the history of Sri Lanka’s gem industry, and see how gemstones are mined, cut, and polished. The museum offers an educational and cultural experience, showcasing the craftsmanship and heritage behind the world famous Ceylon gems.',
            image: 'assets/img/5daysTours/47.jpg',
          },
          {
            type: 'UNESCO Site',
            title: { title: 'Temple of the Sacred Tooth Relic', icon: 'fa-mountain', color: '#6ac53f' },
            description:
              'Visit the Temple of the Sacred Tooth Relic in Kandy, one of the most sacred Buddhist sites in the world and a UNESCO World Heritage Site. This historic temple houses the sacred tooth relic of Lord Buddha and is an important pilgrimage destination for Buddhists. During your visit, explore the beautiful temple complex located beside Kandy Lake. Admire the traditional Kandyan architecture, golden roof, intricate wood carvings, and detailed paintings that decorate the shrine rooms. If visiting during prayer time (Pooja ceremony), travelers will witness traditional drumming and devotional rituals performed by local worshippers. Your guide/driver will explain the religious and historical importance of the temple and its role in Sri Lanka’s heritage. This experience offers a meaningful cultural and spiritual insight into Sri Lanka’s rich Buddhist traditions.',
            image: 'assets/img/5daysTours/14.jpg',
          },
          {
            type: 'UNESCO Site',
            title: { title: 'Kandy Lake Club Cultural Show', icon: 'fa-mountain', color: '#c72943' },
            description:
              'Enjoy an evening of traditional Sri Lankan culture at the Kandy Lake Club Cultural Show. This vibrant performance showcases the rich heritage of Kandyan dance, music, and traditional rituals that have been passed down for generations. The show features colorful costumes, energetic drum performances, and various traditional dance forms from different regions of Sri Lanka. Highlights include Kandyan Ves dancers, mask dances, fire walking, and thrilling fire performances. Travelers will experience the rhythm of traditional Sri Lankan drums and witness impressive acrobatic and cultural displays in a comfortable indoor setting near Kandy Lake. This performance provides a perfect cultural ending to your day in Kandy, offering insight into the island’s artistic traditions and folklore.',
            image: 'assets/img/5daysTours/fifyrnqt5tvouhpgh6kk.jpg',
          },
          {
            type: 'UNESCO Site',
            title: { title: 'Kandy View Point', icon: 'fa-mountain', color: '#967b06' },
            description:
              'Stop at the Kandy View Point to enjoy a panoramic view of the beautiful city of Kandy. Located on a hill overlooking Kandy Lake and the Temple of the Sacred Tooth Relic, this viewpoint offers one of the best photo opportunities in the city. From the top, travelers can admire the scenic landscape of rolling hills, lush greenery, and the peaceful lake at the heart of Kandy. Your guide/driver will briefly explain the layout of the city and highlight important landmarks visible from the viewpoint. This short stop provides a perfect opportunity to capture memorable photographs and appreciate the natural beauty of Sri Lanka’s cultural capital.',
            image: 'assets/img/5daysTours/476465443_947365727374414_5703532547629723678_n.jpg',
          },
          {
            type: 'Accommodation',
            title: { title: 'Hotel Topaz: Kandy', icon: 'fa-hotel', color: '#16a085' },
            description:
              'Overnight stay at Hotel Topaz (or similar).',
            image: 'assets/img/5daysTours/25.jpg',
            extra: ['Breakfast and Dinner Included', '4 Star Hotel'],
          },
        ],
      },
      {
        day: 4,
        title: 'Kandy To Ella',
        activities: [
          {
            type: 'Cultural Visit',
            title: { title: 'Ambuluwawa Tower', icon: 'fa-hotel', color: '#b6d6b6' },
            description:
              'Visit Ambuluwawa Tower in Gampola, a unique multi religious sanctuary and biodiversity complex located on a hilltop with stunning 360 degree views. The highlight of this visit is the spiral white tower, which offers breathtaking panoramic views of the surrounding mountains, rivers, and valleys. Travelers can climb the narrow spiral staircase to the top of the tower for an adventurous and memorable experience. From the summit, enjoy spectacular views of the central highlands, including distant mountain ranges and lush greenery. The Ambuluwawa complex also features symbols representing Buddhism, Hinduism, Islam, and Christianity, reflecting Sri Lanka’s religious harmony. This stop offers a combination of light adventure, scenic beauty, and cultural insight.',
            image: 'assets/img/5daysTours/12.jpg',
          },
          {
            type: 'UNESCO Site',
            title: { title: 'Visit Tea Factory', icon: 'fa-seedling', color: '#2980b9' },
            description:
              'Visit the Tea Factory in Upcountry, located in the scenic hill country of Sri Lanka. This working tea factory offers an insightful experience into how world famous Ceylon tea is produced. During the guided factory tour, travelers will learn about the full tea making process from plucking fresh tea leaves in the plantations to withering, rolling, fermenting, drying, and grading. The guide will explain the differences between various tea types such as black tea, green tea, and white tea. After the tour, guests can enjoy a freshly brewed cup of pure Ceylon tea while admiring the beautiful mountain views surrounding the factory. There will also be an opportunity to purchase high quality tea directly from the source. This stop provides both an educational and scenic experience in Sri Lanka’s tea country.',
            image: 'assets/img/5daysTours/28.png',
          },
          {
            type: 'Cultural Show',
            title: { title: 'Ramboda Waterfall', icon: 'fa-water', color: '#1a64a1' },
            description:
              'Stop at Ramboda Waterfall, one of the tallest and most beautiful waterfalls in Sri Lanka, located in the scenic hill country near Pussellawa. Surrounded by lush greenery and tea plantations, this impressive waterfall cascades down approximately 109 meters, creating a stunning natural spectacle. Travelers can enjoy a short walk to the viewpoint to admire the waterfall and take memorable photographs. The cool mountain climate and peaceful environment make this a refreshing stop during your journey through the central highlands. Your guide/driver will provide information about the surrounding area and allow time to relax and enjoy the natural beauty before continuing the tour. This stop offers a perfect scenic break while traveling between Kandy and Nuwara Eliya.',
            image: 'assets/img/5daysTours/11.jpg',
          },
          {
            type: 'City Tour',
            title: { title: 'Nine Arch Bridge', icon: 'fa-mountain', color: '#bdcf16' },
            description:
              'Visit the iconic Nine Arch Bridge in Ella, one of Sri Lanka’s most photographed landmarks. Surrounded by lush green tea plantations and dense jungle, this impressive colonial era railway bridge was built entirely of stone and brick without the use of steel. Travelers will enjoy a short walk through scenic pathways to reach the bridge viewpoint. If timing allows, you may witness a train passing over the bridge, a memorable and picturesque moment perfect for photography. From the viewing area, admire the beautiful arches stretching across the valley and the peaceful hill country landscape surrounding the bridge. This stop offers excellent photo opportunities and a chance to experience one of Ella’s most famous attractions.',
            image: 'assets/img/5daysTours/beqnuxidbmckapjcag2m.jpg',
          },
          {
            type: 'City Tour',
            title: { title: 'Ella Night City Tour', icon: 'fa-city', color: '#bdcf16' },
            description:
              'Enjoy a scenic city tour of Ella, one of Sri Lanka’s most charming hill country towns. Surrounded by lush tea plantations, rolling hills, and breathtaking mountain views, Ella offers a perfect combination of nature and relaxation. During the tour, travelers will visit popular attractions such as the famous Nine Arch Bridge, Little Adam’s Peak viewpoint, and Ravana Falls (depending on time availability). Enjoy panoramic views of the Ella Gap and the surrounding valleys while experiencing the peaceful atmosphere of this mountain town. The tour provides excellent photography opportunities and light adventure experiences, making Ella one of the highlights of the hill country journey.',
            image: 'assets/img/5daysTours/493941167_1168713261935959_7694929961337031118_n.jpg',
          },
          {
            type: 'Accommodation',
            title: { title: 'La Ella Breeze Hotel', icon: 'fa-hotel', color: '#16a085' },
            description:
              'Accommodation at La Ella Breeze Hotel or similar, half board',
            image: 'assets/img/5daysTours/DJI_20240418061903_0457_D.png',
            extra: [
              'Hotel 4 stars (Premium)',
              'Breakfast',
              'Private bathroom',
              'Dinner',
            ],
          },
        ],
      },
      {
        day: 5,
        title: 'Ella Mirissa',
        activities: [
          {
            type: 'Ella Train Ride',
            title: { title: 'Ella Train Ride', icon: 'fa-train', color: '#33138b' },
            description:
              'Travelers will experience the famous Ella train ride, one of the most scenic railway journeys in the world. The journey passes through lush tea plantations, misty mountains, tunnels, waterfalls, and picturesque villages, offering breathtaking views of Sri Lanka’s hill country. Guests can relax and enjoy the spectacular landscapes while capturing memorable photos from the train. This iconic rail journey provides a unique opportunity to experience local culture, stunning natural beauty, and the charm of Sri Lanka’s historic railway system, making it one of the highlights of the tour.',
            image: 'assets/img/5daysTours/6.jpg',
          },
          {
            type: 'Little Adam’s Peak View Point',
            title: { title: 'Little Adam’s Peak View Point', icon: 'fa-mountain', color: '#079e78' },
            description:
              'Hike to Little Adam’s Peak in Ella for one of the most rewarding and easily accessible viewpoints in Sri Lanka’s hill country. This gentle trek takes you through lush tea plantations and scenic pathways with breathtaking views along the way. The hike is suitable for most fitness levels and typically takes about 30 to 45 minutes to reach the summit. At the top, travelers can enjoy panoramic views of the Ella Gap, surrounding mountains, valleys, and rolling tea estates. This experience offers a perfect mix of light adventure and stunning natural scenery, making it one of the highlights of visiting Ella. It is also an excellent location for photography, especially during early morning or late afternoon.',
            image: 'assets/img/5daysTours/9.jpg',
          },
          {
            type: 'Ravana Ella Falls',
            title: { title: 'Ravana Ella Falls', icon: 'fa-water', color: '#3498db' },
            description:
              'Stop at Ravana Ella Falls, one of the widest and most impressive waterfalls in Sri Lanka, located along the scenic road near Ella. Surrounded by lush greenery and dramatic rock formations, this beautiful waterfall cascades down from a height of approximately 25 meters. According to local legend, the falls are connected to the ancient Ramayana story, where King Ravana is believed to have hidden Princess Sita in nearby caves. Your guide/driver will briefly explain the cultural and historical significance of the area. Travelers can enjoy the refreshing mountain air, take memorable photographs, and admire the natural beauty of this popular hill country attraction. This stop offers a relaxing and scenic break during your journey through Ella.',
            image: 'assets/img/7dayschange/zauxzn86ulp9ddnrzlvw.jpg',
          },
          {
            type: 'Accommodation',
            title: { title: 'Mandara Resort Hotel', icon: 'fa-hotel', color: '#0f4572' },
            description:
              'Overnight stay in Mirissa.',
            image: 'assets/img/5daysTours/mandara-resort.jpg',
            extra: ['Breakfast and Dinner Included', '4 Star Hotel'],
          },
        ],
      },
      {
        day: 6,
        title: 'Mirissa Whale Watching and Water Activities',
        activities: [
          {
            type: 'Whale Watching',
            title: {
              title: 'Mirissa Whale and Dolphin Watching',
              icon: 'fa-water',
              color: '#3498db',
            },
            description:
              'Embark on an unforgettable whale and dolphin watching adventure in Mirissa, Sri Lanka’s premier marine wildlife destination. Cruise into the deep waters of the Indian Ocean in search of magnificent Blue Whales, Sperm Whales, Bryde’s Whales, and large pods of playful dolphins. Mirissa is recognized as one of the best whale watching locations in the world, offering visitors a rare opportunity to witness these gentle giants in their natural habitat while enjoying breathtaking ocean views and a memorable wildlife experience.',
            image: 'assets/img/5daysTours/Mirissa-Whale-Watching-1.jpg',
          },
          {
            type: 'Snorkeling',
            title: {
              title: 'Mirissa Whale Snorkeling Experience',
              icon: 'fa-mask-snorkel',
              color: '#1abc9c',
            },
            description:
              'Discover the vibrant underwater world of Mirissa through an exciting snorkeling experience in crystal clear tropical waters. Explore colorful coral formations, tropical reef fish, and diverse marine ecosystems along Sri Lanka’s southern coastline. This activity is perfect for ocean lovers seeking an immersive marine adventure surrounded by stunning natural beauty and rich biodiversity.',
            image: 'assets/img/5daysTours/images.jpg',
          },
          {
            type: 'Snorkeling',
            title: {
              title: 'Mirissa Turtle Snorkeling Adventure',
              icon: 'fa-fish',
              color: '#27ae60',
            },
            description:
              'Swim alongside graceful sea turtles in the warm waters of Mirissa and experience one of Sri Lanka’s most popular marine activities. Observe Green Turtles and Hawksbill Turtles in their natural environment while snorkeling among tropical fish and coral reefs. This unforgettable encounter offers incredible photo opportunities and a unique connection with the marine life of the Indian Ocean.',
            image: 'assets/img/5daysTours/5d.jpg',
          },
          {
            type: 'Water Activity',
            title: {
              title: 'Mirissa Sunset Kayak Ride',
              icon: 'fa-water',
              color: '#e67e22',
            },
            description:
              'Experience the magic of a tropical sunset with a peaceful kayak journey along the picturesque coastline of Mirissa. Paddle through calm ocean waters as the sky transforms into vibrant shades of orange, pink, and gold. This relaxing adventure combines stunning coastal scenery, refreshing sea breezes, and unforgettable sunset views, making it one of the most scenic water activities in southern Sri Lanka.',
            image: 'assets/img/5daysTours/7a.jpg',
          },
          {
            type: 'Boat Ride',
            title: {
              title: 'Mirissa Sunset Boat Ride',
              icon: 'fa-ship',
              color: '#9b59b6',
            },
            description:
              'Set sail on a relaxing sunset boat ride in Mirissa and enjoy panoramic views of Sri Lanka’s breathtaking southern coastline. Watch the sun slowly disappear over the Indian Ocean while cruising through tranquil waters surrounded by spectacular scenery. This romantic and family friendly experience provides the perfect opportunity to capture stunning photographs and create lasting memories of your Sri Lankan beach holiday.',
            image: 'assets/img/5daysTours/mirissa-sunset-boat.jpg',
          },
          {
            type: 'Accommodation',
            title: {
              title: 'Mandara Resort Hotel',
              icon: 'fa-hotel',
              color: '#16a085',
            },
            description:
              'Enjoy a comfortable overnight stay at Mandara Resort Hotel or a similar premium beachfront property in Mirissa. Located close to the beach and major attractions, the hotel offers modern amenities, spacious rooms, excellent hospitality, and a relaxing atmosphere. The package includes half board accommodation with breakfast and dinner, ensuring a pleasant and memorable stay on Sri Lanka’s beautiful southern coast.',
            image: 'assets/img/5daysTours/mandara-resort.jpg',
            extra: [
              'Hotel 4 Stars (Premium)',
              'Breakfast Included',
              'Private Bathroom',
              'Dinner Included',
            ],
          },
        ],
      },
      {
        day: 7,
        title: 'Water Activities and Departure',
        activities: [
          {
            type: 'Nature and Cultural Experience',
            title: {
              title: 'Coconut Tree Hill Mirissa',
              icon: 'fa-camera',
              color: '#27ae60',
            },
            description:
              'Visit the iconic Coconut Tree Hill in Mirissa, one of the most photographed coastal viewpoints in Sri Lanka. Perched on a cliff overlooking the turquoise waters of the Indian Ocean, this breathtaking location is lined with towering coconut palms, creating a picture perfect tropical landscape. Enjoy panoramic ocean views, capture stunning sunrise or sunset photographs, and experience the natural beauty that has made Coconut Tree Hill a must visit attraction for travelers exploring Sri Lanka’s southern coast.',
            image: 'assets/img/5daysTours/loepkav24dt36ngebdpp.jpg',
          },
          {
            type: 'Wildlife Conservation',
            title: {
              title: 'Koggala Turtle Hatchery Visit',
              icon: 'fa-water',
              color: '#27ae60',
            },
            description:
              'Visit the Koggala Turtle Hatchery and Conservation Center where endangered sea turtles are protected and rehabilitated. Learn about Sri Lanka’s marine conservation efforts, observe baby turtles in hatchery pools and understand how rescued turtles are released back into the Indian Ocean.',
            image: 'assets/img/5daysTours/31.jpg',
          },
          {
            type: 'Boat Safari',
            title: {
              title: 'Madu River Boat Safari',
              icon: 'fa-ship',
              color: '#16a085',
            },
            description:
              'Experience a scenic boat safari through the mangrove forests and small islands of the Madu River. Visit traditional cinnamon plantations and explore one of Sri Lanka’s most beautiful wetland ecosystems.',
            image: 'assets/img/5daysTours/32.jpg',
          },
          {
            type: 'Departure',
            title: {
              title: 'Departure Transfer',
              icon: 'fa-plane',
              color: '#2c3e50',
            },
          },
        ],
      },
    ],
    includes: PACKAGE_INCLUDES.en,
    excludes: PACKAGE_EXCLUDES.en,
    seoIntro:
      'A 7 days tour in Sri Lanka is the benchmark first time itinerary, and for good reason. In one week you move from the ancient Cultural Triangle through misty tea country to leopard territory and the palm lined south coast, without wasteful backtracking or a new hotel every night. Sundown Tours built this private route for couples, families and small groups who want breadth and depth: Wilpattu wildlife at the start, village life and elephant gatherings near Sigiriya, the Lion Rock ascent and Tooth Relic rituals in Kandy, scenic train views into Ella, Nine Arch Bridge and Little Adam\'s Peak, a Yala National Park jeep safari, and UNESCO Galle Fort plus river and turtle experiences before departure. Your English speaking chauffeur guide handles navigation, timing and local insight while you travel in an air conditioned private vehicle with unlimited mileage. Accommodation is arranged in selected 4 Star hotels on half board, though we can adjust category or add beach nights on request. This is not a rushed coach tour; each day balances iconic landmarks with hands on experiences like Ayurvedic massage, spice gardens and cultural dance shows that many operators skip.',
    highlights: [
      '28 curated stops across 10 districts in 7 days with a private chauffeur and unlimited mileage',
      'Wilpattu safari, Sigiriya Lion Rock, Kandy Temple of the Tooth and Ella hill country train views',
      'Yala National Park leopard and elephant safari in your own 4x4 jeep',
      'Half board stays in carefully selected 4 Star hotels',
      'Sundown extras: village cooking, Ayurvedic wellness, Pidurangala sunset and Madu River mangroves',
    ],
    whoIsFor:
      'Ideal for first time visitors, families with teens, and couples who want culture, wildlife and scenery in one week without self driving. Requires moderate fitness for rock climbs and short hikes; we adapt pacing for seniors on request.',
    bestTimeNote:
      'Year round, but December to April offers the driest weather on the west and south coasts and reliable Yala access. May to September suits the Cultural Triangle and east coast extensions; we adjust safari parks seasonally for elephant gatherings.',
    faq: [
      {
        q: 'How many nights of hotel accommodation are included on the 7 day tour?',
        a: 'The package covers 6 nights in 4 Star half board hotels along the route. Your driver guide\'s accommodation and meals are included separately; entrance fees and lunches remain at your discretion.',
      },
      {
        q: 'Can we customize the Day 1 Wilpattu safari or swap Yala for another park?',
        a: 'Yes. Wildlife routes vary by season, so we may use Minneriya/Kaudulla for elephant gatherings or Udawalawe as alternatives. Tell us your priorities when booking and we will align park choices and driving times.',
      },
      {
        q: 'Is the scenic train ride in Ella included in the price?',
        a: 'The iconic Ella train sector is part of the itinerary; ticket costs for the train segment are not included in the base tour price, but our guide arranges the best available class and timing for your group.',
      },
      {
        q: 'What fitness level is needed for Sigiriya and Little Adam\'s Peak?',
        a: 'Sigiriya involves roughly 1,000 steps with some steep sections; Little Adam\'s Peak is a gentler 45 minute walk. Travelers who prefer a lighter option can choose Pidurangala for sunset views instead of the full Sigiriya ascent.',
      },
      {
        q: 'How do I book this 7 day Sri Lanka private tour directly?',
        a: 'Send your travel dates, group size and preferred hotel level through the booking form, WhatsApp or email. Our local team replies with a clear price and a tailor made plan, and you book directly with us, with no middlemen.',
      },
],
  },
  de: {
    title: '7 Tage Sri Lanka Privatrundreise | Wilpattu, Sigiriya, Kandy, Ella und Yala',
    description:
      '7 Tage Sri Lanka Privatrundreise mit Fahrer: Wilpattu Safari, Sigiriya, Kandy, Ella, Yala und Küste. Direkt buchen, kostenloses Angebot.',
    duration: '7 Tage',
    persons: '20 Personen',
    tourType: 'Rundreise',
    overview:
      'Wir organisieren für Sie den perfekten Urlaub auf der „Paradiesinsel“ Sri Lanka. Unser 7 Tage Paket mit 6 Nächten verbindet alle berühmten Höhepunkte mit seltenen, für Sundown Tours typischen Erlebnissen. Wir bringen Sie in Sri Lankas besten 4 Sterne Hotels auf Halbpension unter. Yala Safari, Sigiriya, die Nine Arch Bridge in Ella, die Zugfahrt nach Ella, der Zahntempel in Kandy, der Ramboda Wasserfall, die Wanderung auf Little Adam’s Peak, Nuwara Eliya, das Fort von Galle und eine Bootstour auf dem Bentota Fluss sind nur einige der Attraktionen. Insgesamt besuchen Sie 28 Attraktionen in 10 Distrikten, mit privatem Transport.',
    includes: PACKAGE_INCLUDES.de,
    excludes: PACKAGE_EXCLUDES.de,
    seoIntro:
      'Eine 7 Tage Rundreise durch Sri Lanka ist das klassische Programm für Erstbesucher, und das aus gutem Grund. In einer Woche reisen Sie vom antiken Kulturdreieck über das neblige Teehochland bis in Leopardengebiete und an die palmengesäumte Südküste, ohne sinnlose Umwege oder täglich ein neues Hotel. Sundown Tours hat diese private Route für Paare, Familien und kleine Gruppen konzipiert, die Kultur, Tierwelt und Landschaft kombinieren möchten: Wildtiere in Wilpattu zu Beginn, Dorfleben und Elefantentreffen bei Sigiriya, Aufstieg auf den Löwenfelsen und Zahntempelrituale in Kandy, malerische Zugfahrt nach Ella, Nine Arch Bridge und Little Adam\'s Peak, Jeepsafari im Yala Nationalpark sowie UNESCO Galle Fort plus Fluss- und Schildkrötenerlebnisse vor der Abreise. Ihr englischsprachiger Chauffeur kümmert sich um Navigation, Timing und lokales Wissen, während Sie in einem klimatisierten Privatfahrzeug mit unbegrenzter Kilometerleistung reisen. Die Unterbringung erfolgt in ausgewählten 4 Sterne Hotels auf Halbpension; Kategorie und Strandnächte passen wir auf Wunsch an.',
    highlights: [
      '28 kuratierte Stopps in 10 Distrikten an 7 Tagen mit privatem Chauffeur und unbegrenzter Kilometerleistung',
      'Wilpattu Safari, Sigiriya Löwenfelsen, Zahntempel in Kandy und Zugpanorama im Hügelland von Ella',
      'Leoparden und Elefantensafari im Yala Nationalpark im eigenen 4x4 Jeep',
      'Halbpension in sorgfältig ausgewählten 4 Sterne Hotels',
      'Sundown Extras: Dorfkochkurs, Ayurveda, Sonnenuntergang am Pidurangala und Madu Fluss Mangroven',
    ],
    whoIsFor:
      'Ideal für Erstbesucher, Familien mit Teenagern und Paare, die Kultur, Tierwelt und Landschaft in einer Woche ohne Selbstfahren wünschen. Moderate Fitness für Felsbesteigungen und kurze Wanderungen; für Senioren passen wir das Tempo auf Wunsch an.',
    bestTimeNote:
      'Ganzjährig möglich; Dezember bis April bietet trockeneres Wetter an West- und Südküste und zuverlässigen Zugang nach Yala. Mai bis September eignet sich für das Kulturdreieck und Ostküstenerweiterungen; Safariparks passen wir saisonal für Elefantentreffen an.',
    faq: [
      {
        q: 'Wie viele Hotelübernachtungen sind in der 7 Tage Rundreise enthalten?',
        a: 'Das Paket umfasst 6 Nächte in 4 Sterne Hotels auf Halbpension entlang der Route. Unterkunft und Verpflegung des Fahrers sind separat inklusive; Eintrittsgebühren und Mittagessen tragen Sie selbst.',
      },
      {
        q: 'Können wir die Wilpattu Safari an Tag 1 anpassen oder Yala gegen einen anderen Park tauschen?',
        a: 'Ja. Wildtierrouten variieren je nach Saison, daher nutzen wir gegebenenfalls Minneriya/Kaudulla für Elefantentreffen oder Udawalawe als Alternative. Nennen Sie uns Ihre Prioritäten bei der Buchung.',
      },
      {
        q: 'Ist die malerische Zugfahrt in Ella im Preis enthalten?',
        a: 'Der ikonische Ella Zugabschnitt gehört zur Route; Fahrkarten sind nicht im Basispaket enthalten, aber unser Guide organisiert die bestmögliche Klasse und Zeit für Ihre Gruppe.',
      },
      {
        q: 'Welche Fitness braucht man für Sigiriya und Little Adam\'s Peak?',
        a: 'Sigiriya erfordert etwa 1.000 Stufen mit steileren Passagen; Little Adam\'s Peak ist eine sanftere Wanderung von 45 Minuten. Wer es leichter möchte, kann Pidurangala für den Sonnenuntergang wählen.',
      },
      {
        q: 'Wie buche ich diese Privatrundreise über 7 Tage direkt?',
        a: 'Senden Sie uns Reisedaten, Gruppengröße und gewünschte Hotelkategorie über das Buchungsformular, WhatsApp oder per Mail. Unser lokales Team antwortet mit einem klaren Preis und einem individuellen Plan. Sie buchen direkt bei uns, ohne Zwischenhändler.',
      },
],
    days: [
      {
        title: 'Flughafen / Hotel, Wilpattu',
        activities: [
          {
            type: 'Safari',
            title: 'Safari im Wilpattu Nationalpark',
            description:
              'Erkunden Sie Sri Lankas größten Nationalpark bei einer 5 Stunden langen Jeepsafari im 4x4. Halten Sie Ausschau nach Leoparden, Lippenbären, Elefanten, Hirschen, Krokodilen und einer vielfältigen Vogelwelt.',
          },
          {
            type: 'Unterkunft',
            title: 'Thimbiri Wewa Resort, Wilpattu',
            description: 'Übernachtung im Thimbiri Wewa Resort Wilpattu (oder ähnlich). Auf Halbpension.',
            extra: ['Abendessen inklusive', 'Sterne Hotel'],
          },
        ],
      },
      {
        title: 'Wilpattu, Sigiriya',
        activities: [
          {
            type: 'Länderlebnis',
            title: 'Dorf- und Seeabenteuer in Hiriwadunna',
            description:
              'Erleben Sie das echte Landleben Sri Lankas bei einer traditionellen Dorftour in Hiriwadunna: ein Spaziergang durch Reisfelder, eine Ochsenkarrenfahrt und eine Kanufahrt über den See. Beim Kochkurs bereiten Sie mit einer Familie authentische Gerichte im Tontopf über dem Holzfeuer zu.',
          },
          {
            type: 'Safari',
            title: 'Jeepsafari in Kaudulla und Minneriya',
            description:
              'Genießen Sie eine 4x4 Jeepsafari in Kaudulla oder Minneriya, je nach Tierbewegungen und Saison. Beide Parks sind für ihre großen Elefantenherden bekannt; zur Trockenzeit erleben Sie mitunter die spektakuläre „Elephant Gathering“.',
          },
          {
            type: 'Wellness',
            title: 'Ayurveda in Sigiriya, die gesunde Seite Ihrer Reise',
            description:
              'Entspannen Sie nach dem aktiven Tag bei einer ayurvedischen Ölmassage mit natürlichen Kräuterölen in einem traditionellen Ayurvedazentrum in Sigiriya, ideal, um Muskeln zu lockern und neue Energie zu tanken.',
          },
          {
            type: 'Aussichtspunkt',
            title: 'Sonnenuntergang am Pidurangala Felsen',
            description:
              'Erklimmen Sie am Abend den Pidurangala Felsen für einen der schönsten Sonnenuntergänge Sri Lankas mit 360 Grad Blick auf den Sigiriya Löwenfelsen und den Dschungel. Der Aufstieg dauert etwa 20 bis 30 Minuten.',
          },
          {
            type: 'Unterkunft',
            title: 'Fresco Water Villa, Sigiriya',
            description: 'Übernachtung in der Fresco Water Villa (oder ähnlich).',
            extra: ['Frühstück und Abendessen inklusive'],
          },
        ],
      },
      {
        title: 'Sigiriya nach Kandy',
        activities: [
          {
            type: 'UNESCO Stätte',
            title: 'Löwenfelsen Festung Sigiriya',
            description:
              'Besuchen Sie die Felsenfestung Sigiriya, UNESCO Welterbe und im 5. Jahrhundert von König Kashyapa erbaut. Durch die königlichen Wassergärten führt der Weg vorbei an den berühmten Fresken und der Spiegelwand bis zum Gipfel mit Palastruinen und Panoramablick.',
          },
          {
            type: 'UNESCO Stätte',
            title: 'Kräuter- und Gewürzgarten in Matale',
            description:
              'In einem Gewürzgarten in Matale sehen Sie, wie Zimt, Kardamom, Pfeffer, Vanille und Kakao angebaut werden, und erfahren mehr über ihre ayurvedische Verwendung, mit einer Kostprobe frischen Gewürztees.',
          },
          {
            type: 'UNESCO Stätte',
            title: 'Edelstein- und Gemmologiemuseum',
            description:
              'Entdecken Sie im Gemmologiemuseum in Kandy die berühmten Ceylon Edelsteine und lernen Sie, wie sie abgebaut, geschliffen und poliert werden.',
          },
          {
            type: 'UNESCO Stätte',
            title: 'Zahntempel (Sri Dalada Maligawa)',
            description:
              'Besuchen Sie den Zahntempel in Kandy, eine der heiligsten buddhistischen Stätten und UNESCO Welterbe. Bewundern Sie die kandyanische Architektur am See; zur Puja Zeit erleben Sie traditionelles Trommeln und Andachtsrituale.',
          },
          {
            type: 'Kulturshow',
            title: 'Kulturshow im Kandy Lake Club',
            description:
              'Genießen Sie am Abend eine traditionelle Kandy Tanzshow mit farbenprächtigen Kostümen, Trommelmusik, Maskentänzen und Feuerlauf, ein perfekter kultureller Tagesabschluss.',
          },
          {
            type: 'Aussichtspunkt',
            title: 'Aussichtspunkt Kandy',
            description:
              'Vom Aussichtspunkt über dem Kandy See genießen Sie einen Panoramablick auf die Stadt, den Zahntempel und die grünen Hügel, ein idealer Fotostopp.',
          },
          {
            type: 'Unterkunft',
            title: 'Hotel Topaz, Kandy',
            description: 'Übernachtung im Hotel Topaz (oder ähnlich).',
            extra: ['Frühstück und Abendessen inklusive', '4 Sterne Hotel'],
          },
        ],
      },
      {
        title: 'Kandy nach Ella',
        activities: [
          {
            type: 'Kulturbesuch',
            title: 'Ambuluwawa Turm',
            description:
              'Besuchen Sie den Ambuluwawa Turm bei Gampola, ein multireligiöses Heiligtum auf einem Hügel. Über die spiralförmige Treppe erreichen Sie die Spitze mit atemberaubendem 360 Grad Blick auf das Hochland.',
          },
          {
            type: 'UNESCO Stätte',
            title: 'Besuch einer Teefabrik',
            description:
              'In einer Teefabrik im Hochland erleben Sie, wie der weltberühmte Ceylon Tee hergestellt wird, vom Pflücken über Welken und Rollen bis zum Trocknen. Zum Abschluss eine Tasse frisch aufgebrühten Tees mit Bergblick.',
          },
          {
            type: 'Kulturshow',
            title: 'Ramboda Wasserfall',
            description:
              'Halten Sie am rund 109 Meter hohen Ramboda Wasserfall bei Pussellawa, umgeben von Teeplantagen und üppigem Grün, ein erfrischender Panoramastopp im zentralen Hochland.',
          },
          {
            type: 'Stadttour',
            title: 'Nine Arch Bridge',
            description:
              'Besuchen Sie die berühmte Nine Arch Bridge in Ella, ganz aus Stein und Ziegeln erbaut, inmitten von Teeplantagen und Dschungel. Mit etwas Glück fährt gerade ein Zug über die Brücke, ein perfektes Fotomotiv.',
          },
          {
            type: 'Stadttour',
            title: 'Abendtour durch Ella',
            description:
              'Eine kurze Tour durch das charmante Bergstädtchen Ella mit Blick auf den Ella Gap und die umliegenden Täler, entspannte Atmosphäre und viele Fotomöglichkeiten.',
          },
          {
            type: 'Unterkunft',
            title: 'La Ella Breeze Hotel',
            description: 'Übernachtung im La Ella Breeze Hotel oder ähnlich, auf Halbpension.',
            extra: ['4 Sterne Hotel (Premium)', 'Frühstück', 'Eigenes Bad', 'Abendessen'],
          },
        ],
      },
      {
        title: 'Ella, Mirissa',
        activities: [
          {
            type: 'Zugfahrt',
            title: 'Zugfahrt durch Ella',
            description:
              'Erleben Sie die berühmte Zugfahrt durch Ella, eine der schönsten Bahnstrecken der Welt, vorbei an Teeplantagen, Nebelbergen, Tunneln und Wasserfällen mit spektakulären Ausblicken.',
          },
          {
            type: 'Aussichtspunkt',
            title: 'Little Adam’s Peak',
            description:
              'Eine leichte Wanderung von 30 bis 45 Minuten durch Teefelder führt zum Little Adam’s Peak mit Panoramablick auf den Ella Gap, für fast alle Fitnesslevel geeignet.',
          },
          {
            type: 'Wasserfall',
            title: 'Ravana Wasserfälle',
            description:
              'Halt an den breiten Ravana Wasserfällen nahe Ella, laut Legende mit der Ramayana Geschichte verbunden, ein schöner, erfrischender Stopp mit klarer Bergluft.',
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
              'Begeben Sie sich auf eine unvergessliche Wal- und Delfinbeobachtung in Mirissa, einem der besten Reviere weltweit. Auf dem Indischen Ozean suchen Sie nach Blauwalen, Pottwalen und verspielten Delfinschulen.',
          },
          {
            type: 'Schnorcheln',
            title: 'Schnorchelerlebnis in Mirissa',
            description:
              'Entdecken Sie beim Schnorcheln in kristallklarem Wasser die bunte Unterwasserwelt Mirissas mit Korallen und tropischen Rifffischen.',
          },
          {
            type: 'Schnorcheln',
            title: 'Schnorcheln mit Meeresschildkröten',
            description:
              'Schwimmen Sie neben anmutigen Grünen und Echten Karettschildkröten in den warmen Gewässern Mirissas, ein unvergessliches Naturerlebnis.',
          },
          {
            type: 'Wasseraktivität',
            title: 'Sonnenuntergangskajaktour in Mirissa',
            description:
              'Paddeln Sie bei einer ruhigen Kajaktour entlang der Küste, während der Himmel sich in Orange, Pink und Gold verfärbt, eine der schönsten Wasseraktivitäten im Süden.',
          },
          {
            type: 'Bootsfahrt',
            title: 'Sonnenuntergangsbootsfahrt in Mirissa',
            description:
              'Eine entspannte Bootsfahrt bei Sonnenuntergang mit Panoramablick auf die Südküste, romantisch und familienfreundlich zugleich.',
          },
          {
            type: 'Unterkunft',
            title: 'Mandara Resort Hotel',
            description:
              'Komfortable Übernachtung im Mandara Resort Hotel oder einem ähnlichen Strandhotel in Mirissa, auf Halbpension mit Frühstück und Abendessen.',
            extra: ['4 Sterne Hotel (Premium)', 'Frühstück inklusive', 'Eigenes Bad', 'Abendessen inklusive'],
          },
        ],
      },
      {
        title: 'Wasseraktivitäten und Abreise',
        activities: [
          {
            type: 'Natur und Kultur',
            title: 'Coconut Tree Hill in Mirissa',
            description:
              'Besuchen Sie den Coconut Tree Hill, einen der meistfotografierten Aussichtspunkte Sri Lankas: eine von Kokospalmengesäumte Klippe mit Panoramablick über den türkisen Ozean.',
          },
          {
            type: 'Artenschutz',
            title: 'Schildkrötenaufzuchtstation Koggala',
            description:
              'Besuchen Sie die Schildkrötenaufzuchtstation in Koggala, wo bedrohte Meeresschildkröten geschützt und aufgezogen werden, und erfahren Sie mehr über Sri Lankas Meeresschutz.',
          },
          {
            type: 'Bootssafari',
            title: 'Bootssafari auf dem Madu Fluss',
            description:
              'Eine landschaftlich reizvolle Bootssafari durch die Mangrovenwälder und kleinen Inseln des Madu Flusses, mit Besuch einer traditionellen Zimtplantage.',
          },
          {
            type: 'Abreise',
            title: 'Transfer zur Abreise',
          },
        ],
      },
    ],
  },

  fr: {
 title: 'Circuit privé de 7 jours au Sri Lanka | Wilpattu, Sigiriya, Kandy, Ella et Yala',
 description:
 'Circuit privé de 7 jours au Sri Lanka avec chauffeur : safari à Wilpattu, Sigiriya, Kandy, Ella, Yala et la côte. Réservez en direct, devis gratuit.',
 duration: '7 jours',
 persons: '20 personnes',
 tourType: 'Circuit',
 overview:
 'Nous organisons pour vous les vacances parfaites sur l’« île paradis », le Sri Lanka. Notre formule de 7 jours (6 nuits) réunit tous les sites célèbres et des expériences rares propres à Sundown Tours, avec un hébergement dans les meilleurs hôtels 4 étoiles, petit déjeuner et dîner inclus. Safari à Yala, Sigiriya, le Nine Arch Bridge d’Ella, le train d’Ella, le Temple de la Dent à Kandy, la cascade de Ramboda, l’ascension du Little Adam’s Peak, Nuwara Eliya, le fort de Galle et une balade en bateau sur la rivière Bentota ne sont que quelques temps forts. Au total, vous visiterez 28 sites répartis sur 10 districts, en transport privé.',
 includes: PACKAGE_INCLUDES.fr,
 excludes: PACKAGE_EXCLUDES.fr,
 seoIntro:
 'Un circuit de sept jours au Sri Lanka est l’itinéraire de référence pour une première visite. En une semaine, vous passez du Triangle culturel au pays du thé brumeux, aux territoires des léopards et à la côte sud bordée de palmiers, sans retours inutiles ni changement d’hôtel chaque soir. Sundown Tours a conçu ce parcours privé pour les couples, familles et petits groupes : safari à Wilpattu, vie villageoise et rassemblements d’éléphants près de Sigiriya, ascension du Rocher du Lion et rituels au Temple de la Dent à Kandy, train panoramique vers Ella, Nine Arch Bridge et Little Adam’s Peak, safari en jeep à Yala, Fort de Galle classé UNESCO et expériences fluviales avant le départ. Votre chauffeur anglophone gère navigation et timing dans un véhicule privé climatisé au kilométrage illimité. Hébergement en hôtels 4 étoiles, petit déjeuner et dîner inclus, modifiable sur demande.',
 highlights: [
 '28 étapes sélectionnées dans 10 districts en 7 jours avec chauffeur privé et kilométrage illimité',
 'Safari Wilpattu, Sigiriya, Temple de la Dent à Kandy et vues en train dans les collines d’Ella',
 'Safari léopards et éléphants à Yala en jeep 4x4 privé',
 'Demi pension dans des hôtels 4 étoiles soigneusement choisis',
 'Extras Sundown : cuisine villageoise, ayurveda, coucher de soleil à Pidurangala et mangroves de la rivière Madu',
 ],
 whoIsFor:
 'Idéal pour les primo visiteurs, familles avec ados et couples souhaitant culture, faune et paysages en une semaine sans conduire. Forme physique modérée pour les ascensions ; rythme adaptable pour les seniors.',
 bestTimeNote:
 'Toute l’année ; décembre à avril offre le temps le plus sec sur les côtes ouest et sud et un accès fiable à Yala. Mai à septembre convient au Triangle culturel ; nous adaptons les parcs safari selon la saison.',
 faq: [
 {
 q: 'Combien de nuits d’hôtel sont incluses dans le circuit de 7 jours ?',
 a: 'Le forfait couvre 6 nuits en hôtels 4 étoiles, petit déjeuner et dîner inclus. L’hébergement et les repas du chauffeur sont inclus ; entrées et déjeuners restent à votre charge.',
 },
 {
 q: 'On peut personnaliser le safari Wilpattu ou remplacer Yala par un autre parc ?',
 a: 'Oui. Les itinéraires faune varient selon la saison ; Minneriya/Kaudulla ou Udawalawe sont des alternatives. Indiquez vos priorités à la réservation.',
 },
 {
 q: 'Le train panoramique à Ella est inclus dans le prix ?',
 a: 'Le tronçon emblématique fait partie du programme ; les billets ne sont pas inclus dans le tarif de base, mais notre guide organise la meilleure classe et horaire.',
 },
 {
 q: 'Quel niveau de forme pour Sigiriya et Little Adam’s Peak ?',
 a: 'Sigiriya compte environ 1 000 marches ; Little Adam’s Peak est une marche plus douce d’environ 45 minutes. Pidurangala au coucher du soleil est une option plus légère.',
 },
      {
        q: 'Comment réserver directement ce circuit privé de 7 jours au Sri Lanka ?',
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
 title: 'Wilpattu, Sigiriya',
 activities: [
 {
 type: 'Expérience rurale',
 title: 'Village et lac de Hiriwadunna',
 description:
 'Vivez la vie rurale authentique du Sri Lanka à Hiriwadunna : marche à travers les rizières, balade en char à bœufs et en pirogue sur le lac. Lors d’un cours de cuisine, préparez des plats traditionnels avec une famille locale, dans des pots en terre au feu de bois.',
 },
 {
 type: 'Safari',
 title: 'Safari en jeep à Kaudulla et Minneriya',
 description:
 'Profitez d’un safari en 4x4 à Kaudulla ou Minneriya selon la saison et les déplacements des animaux. Ces parcs sont réputés pour leurs grands troupeaux d’éléphants ; en saison sèche, vous pouvez assister au spectaculaire « rassemblement des éléphants ».',
 },
 {
 type: 'Bien être',
 title: 'Ayurveda à Sigiriya, le côté détente du voyage',
 description:
 'Après une journée active, place à la détente avec un massage ayurvédique aux huiles de plantes dans un centre traditionnel de Sigiriya, idéal pour relâcher les muscles et retrouver de l’énergie.',
 },
 {
 type: 'Point de vue',
 title: 'Coucher de soleil au rocher de Pidurangala',
 description:
 'En soirée, grimpez au rocher de Pidurangala pour l’un des plus beaux couchers de soleil du Sri Lanka, avec vue à 360° sur le rocher du Lion de Sigiriya et la jungle. Ascension d’environ 20 à 30 minutes.',
 },
 {
 type: 'Hébergement',
 title: 'Fresco Water Villa, Sigiriya',
 description: 'Nuit à la Fresco Water Villa (ou similaire).',
 extra: ['Petit déjeuner et dîner inclus'],
 },
 ],
 },
 {
 title: 'Sigiriya vers Kandy',
 activities: [
 {
 type: 'Site UNESCO',
 title: 'Forteresse du rocher du Lion de Sigiriya',
 description:
 'Visitez la forteresse de Sigiriya, site du patrimoine mondial de l’UNESCO bâti au Ve siècle par le roi Kashyapa. Traversez les jardins royaux, passez devant les célèbres fresques et le mur miroir, puis atteignez le sommet et ses ruines de palais avec vue panoramique.',
 },
 {
 type: 'Site UNESCO',
 title: 'Jardin d’épices et de plantes de Matale',
 description:
 'Dans un jardin d’épices à Matale, découvrez la culture de la cannelle, de la cardamome, du poivre, de la vanille et du cacao, ainsi que leurs usages ayurvédiques, avec une dégustation de thé aux épices.',
 },
 {
 type: 'Site UNESCO',
 title: 'Musée des pierres précieuses',
 description:
 'Découvrez au musée gemmologique de Kandy les célèbres pierres de Ceylan et apprenez comment elles sont extraites, taillées et polies.',
 },
 {
 type: 'Site UNESCO',
 title: 'Temple de la Dent sacrée',
 description:
 'Visitez le Temple de la Dent à Kandy, l’un des sites bouddhistes les plus sacrés et classé à l’UNESCO. Admirez l’architecture kandyenne au bord du lac ; à l’heure de la puja, assistez aux tambours et rituels dévotionnels.',
 },
 {
 type: 'Spectacle culturel',
 title: 'Spectacle culturel du Kandy Lake Club',
 description:
 'En soirée, assistez à un spectacle de danse kandyenne : costumes colorés, tambours, danses masquées et marche sur le feu, une belle conclusion culturelle de la journée.',
 },
 {
 type: 'Point de vue',
 title: 'Point de vue de Kandy',
 description:
 'Depuis le belvédère surplombant le lac de Kandy, profitez d’une vue panoramique sur la ville, le Temple de la Dent et les collines verdoyantes, un arrêt photo idéal.',
 },
 {
 type: 'Hébergement',
 title: 'Hôtel Topaz, Kandy',
 description: 'Nuit à l’hôtel Topaz (ou similaire).',
 extra: ['Petit déjeuner et dîner inclus', 'Hôtel 4 étoiles'],
 },
 ],
 },
 {
 title: 'Kandy vers Ella',
 activities: [
 {
 type: 'Visite culturelle',
 title: 'Tour d’Ambuluwawa',
 description:
 'Visitez la tour d’Ambuluwawa près de Gampola, sanctuaire multireligieux perché sur une colline. Montez l’escalier en spirale jusqu’au sommet pour une vue à 360° époustouflante sur les hauts plateaux.',
 },
 {
 type: 'Site UNESCO',
 title: 'Visite d’une fabrique de thé',
 description:
 'Dans une fabrique de thé des hauts plateaux, découvrez comment se fabrique le célèbre thé de Ceylan, de la cueillette au séchage, puis dégustez une tasse fraîchement infusée face aux montagnes.',
 },
 {
 type: 'Spectacle culturel',
 title: 'Cascade de Ramboda',
 description:
 'Arrêt à la cascade de Ramboda (environ 109 m) près de Pussellawa, entourée de plantations de thé et de verdure, une pause panoramique rafraîchissante dans les hauts plateaux.',
 },
 {
 type: 'Visite de ville',
 title: 'Nine Arch Bridge',
 description:
 'Visitez le célèbre Nine Arch Bridge d’Ella, entièrement construit en pierre et brique, au milieu des plantations de thé et de la jungle. Avec un peu de chance, un train le traverse, un cliché parfait.',
 },
 {
 type: 'Visite de ville',
 title: 'Tour d’Ella en soirée',
 description:
 'Une courte visite de la charmante bourgade d’Ella, avec vue sur l’Ella Gap et les vallées environnantes, ambiance paisible et belles occasions de photos.',
 },
 {
 type: 'Hébergement',
 title: 'La Ella Breeze Hotel',
 description: 'Nuit au La Ella Breeze Hotel ou similaire, petit déjeuner et dîner inclus.',
 extra: ['Hôtel 4 étoiles (premium)', 'Petit déjeuner', 'Salle de bain privée', 'Dîner'],
 },
 ],
 },
 {
 title: 'Ella, Mirissa',
 activities: [
 {
 type: 'Trajet en train',
 title: 'Trajet en train à Ella',
 description:
 'Vivez le célèbre trajet en train d’Ella, l’un des plus beaux au monde, à travers plantations de thé, montagnes brumeuses, tunnels et cascades, avec des panoramas spectaculaires.',
 },
 {
 type: 'Point de vue',
 title: 'Little Adam’s Peak',
 description:
 'Une randonnée facile de 30 à 45 minutes à travers les théiers mène au Little Adam’s Peak, avec vue panoramique sur l’Ella Gap, accessible à presque tous.',
 },
 {
 type: 'Cascade',
 title: 'Chutes de Ravana',
 description:
 'Arrêt aux larges chutes de Ravana près d’Ella, liées selon la légende au Ramayana, une pause rafraîchissante avec l’air pur des montagnes.',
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
 title: 'Observation des baleines et dauphins à Mirissa',
 description:
 'Partez pour une sortie inoubliable d’observation des baleines et dauphins à Mirissa, l’un des meilleurs spots au monde. Sur l’océan Indien, guettez baleines bleues, cachalots et bancs de dauphins joueurs.',
 },
 {
 type: 'Snorkeling',
 title: 'Snorkeling à Mirissa',
 description:
 'Découvrez en snorkeling les eaux cristallines de Mirissa, ses coraux colorés et ses poissons tropicaux.',
 },
 {
 type: 'Snorkeling',
 title: 'Snorkeling avec les tortues',
 description:
 'Nagez aux côtes des gracieuses tortues vertes et imbriquées dans les eaux chaudes de Mirissa, une rencontre nature inoubliable.',
 },
 {
 type: 'Activité nautique',
 title: 'Sortie en kayak au coucher du soleil',
 description:
 'Pagayez le long de la côte lors d’une sortie tranquille en kayak, tandis que le ciel se pare d’orange, de rose et d’or, l’une des plus belles activités nautiques du sud.',
 },
 {
 type: 'Balade en bateau',
 title: 'Balade en bateau au coucher du soleil',
 description:
 'Une balade en bateau paisible au coucher du soleil, avec vue panoramique sur la côte sud, à la fois romantique et familiale.',
 },
 {
 type: 'Hébergement',
 title: 'Mandara Resort Hotel',
 description:
 'Nuit confortable au Mandara Resort Hotel ou un hôtel de plage similaire à Mirissa, petit déjeuner et dîner inclus.',
 extra: ['Hôtel 4 étoiles (premium)', 'Petit déjeuner inclus', 'Salle de bain privée', 'Dîner inclus'],
 },
 ],
 },
 {
 title: 'Activités nautiques et départ',
 activities: [
 {
 type: 'Nature et culture',
 title: 'Coconut Tree Hill à Mirissa',
 description:
 'Visitez Coconut Tree Hill, l’un des points de vue côtiers les plus photographiés du Sri Lanka : une falaise bordée de cocotiers avec vue panoramique sur l’océan turquoise.',
 },
 {
 type: 'Conservation',
 title: 'Écloserie de tortues de Koggala',
 description:
 'Visitez l’écloserie de tortues de Koggala, où des tortues marines menacées sont protégées et réhabilitées, et découvrez les efforts de conservation marine du Sri Lanka.',
 },
 {
 type: 'Safari en bateau',
 title: 'Safari en bateau sur la rivière Madu',
 description:
 'Un safari en bateau à travers les mangroves et les petites îles de la rivière Madu, avec la visite d’une plantation de cannelle traditionnelle.',
 },
 {
 type: 'Départ',
 title: 'Tour privato di 7 giorni in Sri Lanka | Wilpattu, Sigiriya, Kandy, Ella e Yala',
 },
 ],
 },
 ],
 },

  it: {
    title: 'Tour privato in Sri Lanka di 7 giorni | Wilpattu, Sigiriya, Kandy, Ella e Yala',
    description:
      'Tour privato di 7 giorni in Sri Lanka con autista: safari a Wilpattu, Sigiriya, Kandy, Ella, Yala e costa. Prenota direttamente, preventivo gratuito.',
    duration: '7 giorni',
    persons: '20 persone',
    tourType: 'Tour completo',
    overview:
      'Organizziamo per voi la vacanza perfetta sull’«isola paradiso», lo Sri Lanka. Il nostro pacchetto di 7 giorni (6 notti) unisce tutte le attrazioni famose a esperienze rare tipiche di Sundown Tours, con sistemazione nei migliori hotel 4 stelle con colazione e cena. Safari a Yala, Sigiriya, il Nine Arch Bridge di Ella, il treno di Ella, il Tempio del Dente a Kandy, la cascata di Ramboda, la salita al Little Adam’s Peak, Nuwara Eliya, il Forte di Galle e un giro in barca sul fiume Bentota sono solo alcune delle attrazioni. In tutto visiterete 28 attrazioni in 10 distretti, con trasporto privato.',
    includes: PACKAGE_INCLUDES.it,
    excludes: PACKAGE_EXCLUDES.it,
    seoIntro:
      'Un tour di sette giorni in Sri Lanka è l’itinerario classico per chi visita l’isola per la prima volta. In una settimana si attraversano il Triangolo culturale, le colline del tè, i territori dei leopardi e la costa sud, senza spostamenti inutili. Sundown Tours ha creato questo percorso privato per coppie, famiglie e piccoli gruppi: safari a Wilpattu, vita di villaggio e raduni di elefanti vicino a Sigiriya, salita al Lion Rock e riti al Tempio del Dente a Kandy, treno panoramico verso Ella, Nine Arch Bridge e Little Adam’s Peak, safari in jeep a Yala, Forte di Galle UNESCO ed esperienze fluviali prima della partenza. L’autista di lingua inglese guida in un veicolo privato climatizzato con chilometraggio illimitato. Sistemazione in hotel 4 stelle con colazione e cena, personalizzabile su richiesta.',
    highlights: [
      '28 tappe selezionate in 10 distretti in 7 giorni con autista privato e chilometraggio illimitato',
      'Safari Wilpattu, Sigiriya, Tempio del Dente a Kandy e viste in treno sulle colline di Ella',
      'Safari leopardi ed elefanti a Yala in jeep 4x4 privata',
      'Mezza pensione in hotel 4 stelle selezionati',
      'Extra Sundown: cucina di villaggio, ayurveda, tramonto a Pidurangala e mangrovie del fiume Madu',
    ],
    whoIsFor:
      'Ideale per chi visita l’isola per la prima volta, famiglie con adolescenti e coppie che vogliono cultura, fauna e paesaggi in una settimana senza guidare. Fitness moderata per le salite; ritmo adattabile per anziani.',
    bestTimeNote:
      'Tutto l’anno; dicembre a aprile offre il clima più secco sulla costa ovest e sud e accesso affidabile a Yala. Maggio a settembre conviene al Triangolo culturale; adattiamo i parchi safari stagionalmente.',
    faq: [
      {
        q: 'Quante notti in hotel sono incluse nel tour di 7 giorni?',
        a: 'Il pacchetto copre 6 notti in hotel 4 stelle con colazione e cena. Alloggio e pasti dell’autista sono inclusi; ingressi e pranzi restano a carico del viaggiatore.',
      },
      {
        q: 'Possiamo personalizzare il safari Wilpattu o sostituire Yala con un altro parco?',
        a: 'Sì. Gli itinerari faunistici variano per stagione: Minneriya, Kaudulla o Udawalawe sono alternative. Comunicate le priorità alla prenotazione.',
      },
      {
        q: 'Il viaggio in treno a Ella è incluso nel prezzo?',
        a: 'Il tratto iconico fa parte del programma; i biglietti non sono nel prezzo base, ma la guida organizza classe e orario migliori.',
      },
      {
        q: 'Quale livello di forma per Sigiriya e Little Adam’s Peak?',
        a: 'Sigiriya richiede circa 1.000 gradini, Little Adam’s Peak è una camminata più leggera di 45 minuti. Pidurangala al tramonto è un’opzione più facile.',
      },
      {
        q: 'Come prenoto direttamente questo tour privato di 7 giorni in Sri Lanka?',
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
        title: 'Wilpattu, Sigiriya',
        activities: [
          {
            type: 'Esperienza rurale',
            title: 'Villaggio e lago di Hiriwadunna',
            description:
              'Vivete l’autentica vita rurale dello Sri Lanka a Hiriwadunna: passeggiata tra le risaie, giro su carro trainato da buoi e in canoa sul lago. Durante la lezione di cucina prepari piatti tradizionali con una famiglia locale, in pentole di terracotta sul fuoco a legna.',
          },
          {
            type: 'Safari',
            title: 'Safari in jeep a Kaudulla e Minneriya',
            description:
              'Godetevi un safari in 4x4 a Kaudulla o Minneriya, in base alla stagione e agli spostamenti degli animali. Questi parchi sono famosi per i grandi branchi di elefanti; in stagione secca potete assistere allo spettacolare «raduno degli elefanti».',
          },
          {
            type: 'Benessere',
            title: 'Ayurveda a Sigiriya, il lato benessere del viaggio',
            description:
              'Dopo una giornata attiva, rilassatevi con un massaggio ayurvedico agli oli di erbe in un centro tradizionale a Sigiriya, ideale per sciogliere i muscoli e ritrovare energia.',
          },
          {
            type: 'Punto panoramico',
            title: 'Tramonto alla roccia di Pidurangala',
            description:
              'In serata sali sulla roccia di Pidurangala per uno dei tramonti più belli dello Sri Lanka, con vista a 360° sulla roccia del Leone di Sigiriya e sulla giungla. Salita di circa 20 o 30 minuti.',
          },
          {
            type: 'Sistemazione',
            title: 'Fresco Water Villa, Sigiriya',
            description: 'Pernottamento alla Fresco Water Villa (o simile).',
            extra: ['Colazione e cena incluse'],
          },
        ],
      },
      {
        title: 'Da Sigiriya a Kandy',
        activities: [
          {
            type: 'Sito UNESCO',
            title: 'Fortezza della Roccia del Leone di Sigiriya',
            description:
              'Visitate la fortezza di Sigiriya, patrimonio UNESCO costruita nel V secolo dal re Kashyapa. Attraversate i giardini reali, passate davanti ai celebri affreschi e al muro a specchio, poi raggiungete la cima con le rovine del palazzo e una vista panoramica.',
          },
          {
            type: 'Sito UNESCO',
            title: 'Giardino delle spezie di Matale',
            description:
              'In un giardino delle spezie a Matale scoprite come si coltivano cannella, cardamomo, pepe, vaniglia e cacao e i loro usi ayurvedici, con degustazione di tè alle spezie.',
          },
          {
            type: 'Sito UNESCO',
            title: 'Museo delle pietre preziose',
            description:
              'Al museo gemmologico di Kandy scoprite le famose pietre di Ceylon e come vengono estratte, tagliate e lucidate.',
          },
          {
            type: 'Sito UNESCO',
            title: 'Tempio del Dente del Buddha',
            description:
              'Visitate il Tempio del Dente a Kandy, uno dei luoghi buddisti più sacri e patrimonio UNESCO. Ammirate l’architettura kandyana in riva al lago; all’ora della puja assisti a tamburi e rituali devozionali.',
          },
          {
            type: 'Spettacolo culturale',
            title: 'Spettacolo culturale al Kandy Lake Club',
            description:
              'In serata assisti a uno spettacolo di danza kandyana: costumi colorati, tamburi, danze con maschere e camminata sul fuoco, una splendida chiusura culturale della giornata.',
          },
          {
            type: 'Punto panoramico',
            title: 'Punto panoramico di Kandy',
            description:
              'Dal belvedere sopra il lago di Kandy godetevi una vista panoramica sulla città, sul Tempio del Dente e sulle colline verdi, una sosta fotografica ideale.',
          },
          {
            type: 'Sistemazione',
            title: 'Hotel Topaz, Kandy',
            description: 'Pernottamento all’Hotel Topaz (o simile).',
            extra: ['Colazione e cena incluse', 'Hotel 4 stelle'],
          },
        ],
      },
      {
        title: 'Da Kandy a Ella',
        activities: [
          {
            type: 'Visitate culturale',
            title: 'Torre di Ambuluwawa',
            description:
              'Visitate la torre di Ambuluwawa vicino a Gampola, santuario multireligioso su una collina. Salite la scala a spirale fino in cima per una vista mozzafiato a 360° sugli altopiani centrali.',
          },
          {
            type: 'Sito UNESCO',
            title: 'Visita a una fabbrica di tè',
            description:
              'In una fabbrica di tè sugli altopiani scoprite come nasce il celebre tè di Ceylon, dalla raccolta all’essiccazione, e gusta una tazza appena preparata con vista sulle montagne.',
          },
          {
            type: 'Spettacolo culturale',
            title: 'Cascata di Ramboda',
            description:
              'Sosta alla cascata di Ramboda (circa 109 m) vicino a Pussellawa, tra piantagioni di tè e verde rigoglioso, una pausa panoramica rinfrescante negli altopiani.',
          },
          {
            type: 'Tour della città',
            title: 'Nine Arch Bridge',
            description:
              'Visitate il celebre Nine Arch Bridge di Ella, costruito interamente in pietra e mattoni, tra piantagioni di tè e giungla. Con un po’ di fortuna un treno lo attraversa, uno scatto perfetto.',
          },
          {
            type: 'Tour della città',
            title: 'Tour serale di Ella',
            description:
              'Una breve visita dell’incantevole cittadina di Ella, con vista sull’Ella Gap e sulle valli circostanti, atmosfera tranquilla e tante occasioni fotografiche.',
          },
          {
            type: 'Sistemazione',
            title: 'La Ella Breeze Hotel',
            description: 'Pernottamento al La Ella Breeze Hotel o simile, con colazione e cena.',
            extra: ['Hotel 4 stelle (premium)', 'Colazione', 'Bagno privato', 'Cena'],
          },
        ],
      },
      {
        title: 'Ella, Mirissa',
        activities: [
          {
            type: 'Viaggio in treno',
            title: 'Viaggio in treno a Ella',
            description:
              'Vivete il celebre viaggio in treno di Ella, uno dei più belli al mondo, tra piantagioni di tè, montagne nebbiose, gallerie e cascate, con panorami spettacolari.',
          },
          {
            type: 'Punto panoramico',
            title: 'Little Adam’s Peak',
            description:
              'Un’escursione facile da 30 a 45 minuti tra i campi di tè porta al Little Adam’s Peak, con vista panoramica sull’Ella Gap, adatta a quasi tutti.',
          },
          {
            type: 'Cascata',
            title: 'Cascate di Ravana',
            description:
              'Sosta alle ampie cascate di Ravana vicino a Ella, legate secondo la leggenda al Ramayana, una pausa rinfrescante con l’aria pura di montagna.',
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
            type: 'Avvistamento balene',
            title: 'Avvistamento di balene e delfini a Mirissa',
            description:
              'Partite per un’indimenticabile escursione di avvistamento di balene e delfini a Mirissa, uno dei migliori spot al mondo. Sull’Oceano Indiano cercate balenottere azzurre, capodogli e branchi di delfini giocosi.',
          },
          {
            type: 'Snorkeling',
            title: 'Snorkeling a Mirissa',
            description:
              'Scoprite con lo snorkeling le acque cristalline di Mirissa, i coralli colorati e i pesci tropicali della barriera.',
          },
          {
            type: 'Snorkeling',
            title: 'Snorkeling con le tartarughe',
            description:
              'Nuotate accanto alle eleganti tartarughe verdi ed embricate nelle acque calde di Mirissa, un incontro con la natura indimenticabile.',
          },
          {
            type: 'Attività acquatica',
            title: 'Kayak al tramonto',
            description:
              'Pagaiate lungo la costa in una tranquilla uscita in kayak, mentre il cielo si tinge di arancione, rosa e oro, una delle attività acquatiche più belle del sud.',
          },
          {
            type: 'Gita in barca',
            title: 'Gita in barca al tramonto',
            description:
              'Una rilassante gita in barca al tramonto con vista panoramica sulla costa sud, romantica e adatta alle famiglie.',
          },
          {
            type: 'Sistemazione',
            title: 'Mandara Resort Hotel',
            description:
              'Comodo pernottamento al Mandara Resort Hotel o hotel fronte spiaggia simile a Mirissa, con colazione e cena.',
            extra: ['Hotel 4 stelle (premium)', 'Colazione inclusa', 'Bagno privato', 'Cena inclusa'],
          },
        ],
      },
      {
        title: 'Attività acquatiche e partenza',
        activities: [
          {
            type: 'Natura e cultura',
            title: 'Coconut Tree Hill a Mirissa',
            description:
              'Visitate Coconut Tree Hill, uno dei punti panoramici costieri più fotografati dello Sri Lanka: una scogliera orlata di palme con vista sull’oceano turchese.',
          },
          {
            type: 'Conservazione',
            title: 'Centro tartarughe di Koggala',
            description:
              'Visitate il centro tartarughe di Koggala, dove le tartarughe marine minacciate vengono protette e riabilitate, e scoprite gli sforzi di conservazione marina dello Sri Lanka.',
          },
          {
            type: 'Safari in barca',
            title: 'Safari in barca sul fiume Madu',
            description:
              'Un safari in barca tra le mangrovie e le piccole isole del fiume Madu, con visita a una piantagione tradizionale di cannella.',
          },
          {
            type: 'Partenza',
            title: 'Tour privado de 7 días por Sri Lanka | Wilpattu, Sigiriya, Kandy, Ella y Yala',
          },
        ],
      },
    ],
  },

  es: {
    title: 'Tour privado por Sri Lanka de 7 días | Wilpattu, Sigiriya, Kandy, Ella y Yala',
    description:
      'Tour privado de 7 días por Sri Lanka con conductor: safari en Wilpattu, Sigiriya, Kandy, Ella, Yala y costa. Reserve directo, presupuesto gratis.',
    duration: '7 días',
    persons: '20 personas',
    tourType: 'Circuito',
    overview:
      'Organizamos para usted las vacaciones perfectas en la «isla paraíso», Sri Lanka. Nuestro paquete de 7 días (6 noches) reúne todas las atracciones famosas y experiencias singulares propias de Sundown Tours, con alojamiento en los mejores hoteles de 4 estrellas con desayuno y cena. Safari en Yala, Sigiriya, el Nine Arch Bridge de Ella, el tren de Ella, el Templo del Diente en Kandy, la cascada de Ramboda, la subida al Little Adam’s Peak, Nuwara Eliya, el Fuerte de Galle y un paseo en barco por el río Bentota son solo algunas. En total visitará 28 lugares en 10 distritos, con transporte privado.',
    includes: PACKAGE_INCLUDES.es,
    excludes: PACKAGE_EXCLUDES.es,
    seoIntro:
      'Un tour de siete días por Sri Lanka es el itinerario de referencia para quienes visitan la isla por primera vez. En una semana se recorre el Triángulo Cultural, las montañas del té, territorio de leopardos y la costa sur, sin desplazamientos innecesarios. Sundown Tours diseñó esta ruta privada para parejas, familias y grupos pequeños: safari en Wilpattu, vida rural y reuniones de elefantes cerca de Sigiriya, ascenso al Lion Rock y rituales en el Templo del Diente en Kandy, tren panorámico a Ella, Nine Arch Bridge y Little Adam\'s Peak, safari en jeep en Yala, Fuerte de Galle UNESCO y experiencias fluviales antes de la salida. Su chofer de habla inglesa conduce un vehículo privado con aire acondicionado y kilometraje ilimitado. Alojamiento en hoteles 4 estrellas con desayuno y cena, adaptable bajo petición.',
    highlights: [
      '28 paradas seleccionadas en 10 distritos en 7 días con chofer privado y kilometraje ilimitado',
      'Safari Wilpattu, Sigiriya, Templo del Diente en Kandy y vistas en tren en las colinas de Ella',
      'Safari de leopardos y elefantes en Yala en jeep 4x4 privado',
      'Media pensión en hoteles 4 estrellas cuidadosamente elegidos',
      'Extras Sundown: cocina de aldea, ayurveda, atardecer en Pidurangala y manglares del río Madu',
    ],
    whoIsFor:
      'Ideal para primerizos, familias con adolescentes y parejas que buscan cultura, fauna y paisajes en una semana sin conducir. Forma física moderada para las subidas; ritmo adaptable para personas mayores.',
    bestTimeNote:
      'Todo el año; diciembre a abril ofrece el clima más seco en las costas oeste y sur y acceso fiable a Yala. Mayo a septiembre conviene al Triángulo Cultural; adaptamos parques safari según temporada.',
    faq: [
      {
        q: '¿Cuántas noches de hotel incluye el tour de 7 días?',
        a: 'El paquete cubre 6 noches en hoteles 4 estrellas con desayuno y cena. Alojamiento y comidas del chofer incluidos; entradas y almuerzos corren por su cuenta.',
      },
      {
        q: '¿Podemos personalizar el safari Wilpattu o cambiar Yala por otro parque?',
        a: 'Sí. Las rutas de fauna varían por temporada: Minneriya, Kaudulla o Udawalawe son alternativas. Indique sus prioridades al reservar.',
      },
      {
        q: '¿El tren panorámico en Ella está incluido en el precio?',
        a: 'El tramo icónico forma parte del itinerario; los billetes no están en el precio base, pero la guía organiza la mejor clase y horario.',
      },
      {
        q: '¿Qué nivel de forma se necesita para Sigiriya y Little Adam\'s Peak?',
        a: 'Sigiriya implica unos 1.000 escalones; Little Adam\'s Peak es una caminata más suave de 45 minutos. Pidurangala al atardecer es una opción más ligera.',
      },
      {
        q: '¿Cómo reservo directamente este tour privado de 7 días por Sri Lanka?',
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
        title: 'Wilpattu, Sigiriya',
        activities: [
          {
            type: 'Experiencia rural',
            title: 'Aldea y lago de Hiriwadunna',
            description:
              'Viva la auténtica vida rural de Sri Lanka en Hiriwadunna: paseo entre arrozales, viaje en carro de bueyes y en canoa por el lago. En la clase de cocina prepara platos tradicionales con una familia local, en ollas de barro al fuego de leña.',
          },
          {
            type: 'Safari',
            title: 'Safari en jeep en Kaudulla y Minneriya',
            description:
              'Disfrute de un safari en 4x4 en Kaudulla o Minneriya según la temporada y el movimiento de los animales. Estos parques son famosos por sus grandes manadas de elefantes; en la estación seca puede ver la espectacular «reunión de elefantes».',
          },
          {
            type: 'Bienestar',
            title: 'Ayurveda en Sigiriya, el lado del bienestar',
            description:
              'Tras un día activo, relájese con un masaje ayurvédico con aceites de hierbas en un centro tradicional de Sigiriya, ideal para aliviar los músculos y recuperar energía.',
          },
          {
            type: 'Mirador',
            title: 'Atardecer en la roca de Pidurangala',
            description:
              'Por la tarde suba a la roca de Pidurangala para uno de los atardeceres más bonitos de Sri Lanka, con vista de 360° a la roca del León de Sigiriya y la jungla. Subida de unos 20 a 30 minutos.',
          },
          {
            type: 'Alojamiento',
            title: 'Fresco Water Villa, Sigiriya',
            description: 'Noche en Fresco Water Villa (o similar).',
            extra: ['Desayuno y cena incluidos'],
          },
        ],
      },
      {
        title: 'De Sigiriya a Kandy',
        activities: [
          {
            type: 'Sitio UNESCO',
            title: 'Fortaleza de la Roca del León de Sigiriya',
            description:
              'Visite la fortaleza de Sigiriya, Patrimonio de la Humanidad construida en el siglo V por el rey Kashyapa. Cruce los jardines reales, pase junto a los famosos frescos y el muro del espejo, y llegue a la cima con las ruinas del palacio y vistas panorámicas.',
          },
          {
            type: 'Sitio UNESCO',
            title: 'Jardín de especias de Matale',
            description:
              'En un jardín de especias en Matale descubra cómo se cultivan la canela, el cardamomo, la pimienta, la vainilla y el cacao y sus usos ayurvédicos, con una degustación de té de especias.',
          },
          {
            type: 'Sitio UNESCO',
            title: 'Museo de piedras preciosas',
            description:
              'En el museo gemológico de Kandy descubra las famosas gemas de Ceilán y como se extraen, tallan y pulen.',
          },
          {
            type: 'Sitio UNESCO',
            title: 'Templo del Diente de Buda',
            description:
              'Visite el Templo del Diente en Kandy, uno de los lugares budistas más sagrados y Patrimonio de la Humanidad. Admire la arquitectura kandiana junto al lago; a la hora de la puja verá tambores y rituales devocionales.',
          },
          {
            type: 'Espectáculo cultural',
            title: 'Espectáculo cultural del Kandy Lake Club',
            description:
              'Por la noche asiste a un espectáculo de danza kandiana: trajes coloridos, tambores, danzas con máscaras y caminata sobre fuego, un gran cierre cultural del día.',
          },
          {
            type: 'Mirador',
            title: 'Mirador de Kandy',
            description:
              'Desde el mirador sobre el lago de Kandy disfrute de una vista panorámica de la ciudad, el Templo del Diente y las colinas verdes, una parada fotográfica ideal.',
          },
          {
            type: 'Alojamiento',
            title: 'Hotel Topaz, Kandy',
            description: 'Noche en el Hotel Topaz (o similar).',
            extra: ['Desayuno y cena incluidos', 'Hotel 4 estrellas'],
          },
        ],
      },
      {
        title: 'De Kandy a Ella',
        activities: [
          {
            type: 'Visite cultural',
            title: 'Torre de Ambuluwawa',
            description:
              'Visite la torre de Ambuluwawa cerca de Gampola, un santuario multirreligioso en una colina. Suba la escalera de caracol hasta la cima para una impresionante vista de 360° de las tierras altas centrales.',
          },
          {
            type: 'Sitio UNESCO',
            title: 'Visita a una fábrica de té',
            description:
              'En una fábrica de té de las tierras altas descubra cómo se elabora el famoso té de Ceilán, de la recolección al secado, y pruebe una taza recién hecha frente a las montañas.',
          },
          {
            type: 'Espectáculo cultural',
            title: 'Cascada de Ramboda',
            description:
              'Parada en la cascada de Ramboda (unos 109 m) cerca de Pussellawa, entre plantaciones de té y vegetación, una pausa panorámica refrescante en las tierras altas.',
          },
          {
            type: 'Tour por la ciudad',
            title: 'Nine Arch Bridge',
            description:
              'Visite el famoso Nine Arch Bridge de Ella, construido totalmente en piedra y ladrillo, entre plantaciones de té y jungla. Con suerte, un tren lo cruza, una foto perfecta.',
          },
          {
            type: 'Tour por la ciudad',
            title: 'Tour nocturno por Ella',
            description:
              'Una breve visita del encantador pueblo de Ella, con vistas al Ella Gap y los valles cercanos, ambiente tranquilo y muchas oportunidades para fotos.',
          },
          {
            type: 'Alojamiento',
            title: 'La Ella Breeze Hotel',
            description: 'Noche en La Ella Breeze Hotel o similar, con desayuno y cena.',
            extra: ['Hotel 4 estrellas (premium)', 'Desayuno', 'Baño privado', 'Cena'],
          },
        ],
      },
      {
        title: 'Ella, Mirissa',
        activities: [
          {
            type: 'Viaje en tren',
            title: 'Viaje en tren por Ella',
            description:
              'Viva el famoso viaje en tren de Ella, uno de los más bonitos del mundo, entre plantaciones de té, montañas neblinosas, túneles y cascadas, con panorámicas espectaculares.',
          },
          {
            type: 'Mirador',
            title: 'Little Adam’s Peak',
            description:
              'Una caminata fácil de 30 a 45 minutos entre campos de té lleva al Little Adam’s Peak, con vista panorámica del Ella Gap, apta para casi todos.',
          },
          {
            type: 'Cascada',
            title: 'Cascadas de Ravana',
            description:
              'Parada en las anchas cascadas de Ravana cerca de Ella, ligadas según la leyenda al Ramayana, una pausa refrescante con aire puro de montaña.',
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
              'Salga a un inolvidable avistamiento de ballenas y delfines en Mirissa, uno de los mejores lugares del mundo. En el océano Índico busca ballenas azules, cachalotes y bancos de delfines juguetones.',
          },
          {
            type: 'Snorkel',
            title: 'Snorkel en Mirissa',
            description:
              'Descubra con snorkel las aguas cristalinas de Mirissa, sus corales coloridos y sus peces tropicales.',
          },
          {
            type: 'Snorkel',
            title: 'Snorkel con tortugas',
            description:
              'Nade junto a las elegantes tortugas verdes y carey en las cálidas aguas de Mirissa, un encuentro con la naturaleza inolvidable.',
          },
          {
            type: 'Actividad acuática',
            title: 'Kayak al atardecer',
            description:
              'Reme por la costa en una tranquila salida en kayak mientras el cielo se tiñe de naranja, rosa y dorado, una de las actividades acuáticas más bonitas del sur.',
          },
          {
            type: 'Paseo en barco',
            title: 'Paseo en barco al atardecer',
            description:
              'Un relajante paseo en barco al atardecer con vista panorámica de la costa sur, romántico y familiar.',
          },
          {
            type: 'Alojamiento',
            title: 'Mandara Resort Hotel',
            description:
              'Cómoda noche en el Mandara Resort Hotel o un hotel frente al mar similar en Mirissa, con desayuno y cena.',
            extra: ['Hotel 4 estrellas (premium)', 'Desayuno incluido', 'Baño privado', 'Cena incluida'],
          },
        ],
      },
      {
        title: 'Actividades acuáticas y salida',
        activities: [
          {
            type: 'Naturaleza y cultura',
            title: 'Coconut Tree Hill en Mirissa',
            description:
              'Visite Coconut Tree Hill, uno de los miradores costeros más fotografiados de Sri Lanka: un acantilado bordeado de cocoteros con vista al océano turquesa.',
          },
          {
            type: 'Conservación',
            title: 'Centro de tortugas de Koggala',
            description:
              'Visite el centro de tortugas de Koggala, donde se protegen y rehabilitan tortugas marinas amenazadas, y conozca los esfuerzos de conservación marina de Sri Lanka.',
          },
          {
            type: 'Safari en barco',
            title: 'Safari en barco por el río Madu',
            description:
              'Un safari en barco entre los manglares y las pequeñas islas del río Madu, con visita a una plantación tradicional de canela.',
          },
          {
            type: 'Salida',
            title: 'Prywatna wycieczka objazdowa po Sri Lance 7 dni | Wilpattu, Sigiriya, Kandy, Ella i Yala',
          },
        ],
      },
    ],
  },

  pl: {
 title: 'Prywatna wycieczka objazdowa po Sri Lance 7 dni | Wilpattu, Sigiriya, Kandy, Ella i Yala',
 description:
 'Prywatna wycieczka po Sri Lance na 7 dni z kierowcą: safari w Wilpattu, Sigiriya, Kandy, Ella, Yala i wybrzeże. Rezerwacja bezpośrednia, bezpłatna wycena.',
 duration: '7 dni',
 persons: '20 osób',
 tourType: 'Wycieczka objazdowa',
 overview:
 'Organizujemy dla Państwa idealny urlop na „rajskiej wyspie” Sri Lance. Nasz siedmiodniowy pakiet (6 nocy) łączy wszystkie słynne atrakcje z niezwykłymi przeżyciami typowymi dla Sundown Tours, z zakwaterowaniem w najlepszych hotelach czterogwiazdkowych ze śniadaniem i kolacją. Safari w Yali, Sigiriya, most Nine Arch w Elli, przejazd pociągiem do Elli, Świątynia Zęba w Kandy, wodospad Ramboda, wejście na Little Adam’s Peak, Nuwara Eliya, Fort Galle i rejs po rzece Bentota to tylko niektóre z nich. Łącznie odwiedzą Państwo 28 atrakcji w 10 dystryktach, korzystając z prywatnego transportu.',
 includes: PACKAGE_INCLUDES.pl,
 excludes: PACKAGE_EXCLUDES.pl,
 seoIntro:
 'Siedmiodniowa wycieczka po Sri Lance to klasyczny program dla osób odwiedzających wyspę po raz pierwszy. W tydzień przemierzają Państwo Trójkąt Kulturowy, mgliste regiony herbaciane, terytoria lampartów i południowe wybrzeże bez zbędnych objazdów. Sundown Tours stworzyło tę prywatną trasę dla par, rodzin i małych grup. W programie są: safari w Wilpattu, życie wioski i zgromadzenia słoni przy Sigiriya, wspinaczka na Lion Rock i rytuały w Świątyni Zęba w Kandy, panoramiczny przejazd pociągiem do Elli, most Nine Arch Bridge i Little Adam’s Peak, safari jeepem w Yali, twierdza Galle wpisana na listę UNESCO oraz doświadczenia rzeczne przed wyjazdem. Anglojęzyczny kierowca prowadzi klimatyzowany pojazd prywatny z nielimitowanym przebiegiem. Zakwaterowanie w hotelach czterogwiazdkowych ze śniadaniem i kolacją można dostosować na życzenie.',
 highlights: [
 '28 wybranych przystanków w 10 dystryktach w 7 dni z prywatnym kierowcą i nielimitowanym przebiegiem',
 'Safari Wilpattu, Sigiriya, Świątynia Zęba w Kandy i widoki z pociągu w regionie Ella',
 'Safari w poszukiwaniu lampartów i słoni w Yali w prywatnym jeepie 4x4',
 'Śniadanie i kolacja w starannie dobranych hotelach czterogwiazdkowych',
 'Dodatki Sundown: gotowanie wiejskie, ajurweda, zachód słońca na Pidurangali i namorzyny rzeki Madu',
 ],
 whoIsFor:
 'Idealne dla osób odwiedzających wyspę po raz pierwszy, rodzin z nastolatkami i par, które chcą w tydzień poznać kulturę, przyrodę i krajobrazy bez samodzielnej jazdy. Umiarkowana kondycja przydaje się przy wspinaczkach; tempo dostosowujemy dla seniorów.',
 bestTimeNote:
 'Przez cały rok. Od grudnia do kwietnia pogoda na wybrzeżu zachodnim i południowym jest najsuchsza, a dostęp do Yali pewny. Od maja do września trasa najlepiej pasuje do Trójkąta Kulturowego; parki safari dobieramy sezonowo.',
 faq: [
 {
 q: 'Ile noclegów w hotelu obejmuje siedmiodniowa wycieczka?',
 a: 'Pakiet obejmuje 6 nocy w hotelach czterogwiazdkowych ze śniadaniem i kolacją. Zakwaterowanie i posiłki kierowcy są w cenie; bilety wstępu i lunche pokrywają Państwo we własnym zakresie.',
 },
 {
 q: 'Czy można dostosować safari Wilpattu lub zamienić Yala na inny park?',
 a: 'Tak. Trasy safari zależą od sezonu; Minneriya i Kaudulla lub Udawalawe to alternatywy. Prosimy podać swoje priorytety przy rezerwacji.',
 },
 {
 q: 'Czy panoramiczny pociąg w Elli jest w cenie?',
 a: 'Ten słynny odcinek jest w programie; bilety nie wchodzą w cenę bazową, ale kierowca przewodnik zorganizuje najlepszą klasę i termin.',
 },
 {
 q: 'Jaka kondycja jest potrzebna na Sigiriyę i Little Adam’s Peak?',
 a: 'Wejście na Sigiriyę to około 1000 stopni; Little Adam’s Peak to łagodniejszy spacer na około 45 minut. Pidurangala o zachodzie słońca to lżejsza opcja.',
 },
      {
        q: 'Jak zarezerwować bezpośrednio tę prywatną wycieczkę objazdową po Sri Lance na 7 dni?',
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
 title: 'Wilpattu, Sigiriya',
 activities: [
 {
 type: 'Doświadczenie wiejskie',
 title: 'Wioska i jezioro Hiriwadunna',
 description:
 'Poznaj autentyczne wiejskie życie Sri Lanki w Hiriwadunna: spacer wśród pol ryżowych, przejażdżka wozem zaprzężonym w woły i kajakiem po jeziorze. Podczas lekcji gotowania przygotujesz z lokalną rodziną tradycyjne dania w glinianych garnkach na ogniu.',
 },
 {
 type: 'Safari',
 title: 'Safari jeepem w Kaudulli i Minneriyi',
 description:
 'Ciesz się safari 4x4 w Kaudulli lub Minneriyi, zależnie od sezonu i przemieszczania się zwierząt. Parki słyną z dużych stad słoni; w porze suchej możesz zobaczyć spektakularne „zgromadzenie słoni”.',
 },
 {
 type: 'Wellness',
 title: 'Ajurweda w Sigiriya, zdrowa strona podróży',
 description:
 'Po aktywnym dniu zrelaksuj się przy ajurwedyjskim masażu olejkami ziołowymi w tradycyjnym centrum w Sigiriya, idealnym na rozluźnienie mięśni i regenerację.',
 },
 {
 type: 'Punkt widokowy',
 title: 'Zachód słońca na skale Pidurangala',
 description:
 'Wieczorem wejdź na skałę Pidurangala, by zobaczyć jeden z najpiękniejszych zachodów słońca na Sri Lance, z widokiem 360° na Lwią Skałę Sigiriya i dżunglę. Wejście trwa około 20 do 30 minut.',
 },
 {
 type: 'Nocleg',
 title: 'Fresco Water Villa, Sigiriya',
 description: 'Nocleg we Fresco Water Villa (lub podobnym).',
 extra: ['Śniadanie i kolacja w cenie'],
 },
 ],
 },
 {
 title: 'Sigiriya do Kandy',
 activities: [
 {
 type: 'Obiekt UNESCO',
 title: 'Twierdza Lwiej Skały Sigiriya',
 description:
 'Zwiedź twierdzę Sigiriya, obiekt UNESCO zbudowany w V wieku przez króla Kasjapę. Przejdź przez królewskie ogrody, obejrzyj słynne freski i Lustrzany Mur, a na szczycie zobacz ruiny pałacu i panoramę okolicy.',
 },
 {
 type: 'Obiekt UNESCO',
 title: 'Ogród przypraw w Matale',
 description:
 'W ogrodzie przypraw w Matale zobaczysz, jak uprawia się cynamon, kardamon, pieprz, wanilię i kakao, oraz poznasz ich zastosowania ajurwedyjskie, z degustacją herbaty przyprawowej.',
 },
 {
 type: 'Obiekt UNESCO',
 title: 'Muzeum kamieni szlachetnych',
 description:
 'W muzeum gemmologicznym w Kandy poznaj słynne cejlońskie kamienie szlachetne i sposób ich wydobycia, szlifowania i polerowania.',
 },
 {
 type: 'Obiekt UNESCO',
 title: 'Świątynia Zęba Buddy',
 description:
 'Odwiedź Świątynię Zęba w Kandy, jedno z najświętszych miejsc buddyzmu i obiekt UNESCO. Podziwiaj architekturę kandyjską nad jeziorem; w porze puja usłyszysz bębny i obrzędy modlitewne.',
 },
 {
 type: 'Pokaz kultury',
 title: 'Pokaz kultury w Kandy Lake Club',
 description:
 'Wieczorem obejrzyj pokaz tańca kandyjskiego: barwne stroje, bębny, tańce w maskach i chodzenie po ogniu, piękne kulturalne zwieńczenie dnia.',
 },
 {
 type: 'Punkt widokowy',
 title: 'Punkt widokowy Kandy',
 description:
 'Z punktu widokowego nad jeziorem Kandy podziwiaj panoramę miasta, Świątyni Zęba i zielonych wzgórz, idealne miejsce na zdjęcia.',
 },
 {
 type: 'Nocleg',
 title: 'Hotel Topaz, Kandy',
 description: 'Nocleg w Hotelu Topaz (lub podobnym).',
 extra: ['Śniadanie i kolacja w cenie', 'Hotel 4 gwiazdki'],
 },
 ],
 },
 {
 title: 'Kandy do Elli',
 activities: [
 {
 type: 'Wizyta kulturalna',
 title: 'Wieża Ambuluwawa',
 description:
 'Odwiedź wieżę Ambuluwawa koło Gampoli, wielowyznaniowe sanktuarium na wzgórzu. Wejdź spiralnymi schodami na szczyt, by zobaczyć zapierającą dech panoramę 360° centralnych wyżyn.',
 },
 {
 type: 'Obiekt UNESCO',
 title: 'Wizyta w fabryce herbaty',
 description:
 'W fabryce herbaty na wyżynach zobaczysz, jak powstaje słynna herbata cejlońska, od zbioru po suszenie, i skosztujesz świeżo zaparzonej filiżanki z widokiem na góry.',
 },
 {
 type: 'Pokaz kultury',
 title: 'Wodospad Ramboda',
 description:
 'Postój przy wodospadzie Ramboda (ok. 109 m) koło Pussellawy, wśród plantacji herbaty i bujnej zieleni, odświeżająca panoramiczna przerwa na wyżynach.',
 },
 {
 type: 'Zwiedzanie miasta',
 title: 'Nine Arch Bridge',
 description:
 'Zobacz słynny most Nine Arch w Elli, zbudowany w całości z kamienia i cegły, wśród plantacji herbaty i dżungli. Przy odrobinie szczęścia przejedzie przez niego pociąg, idealne ujęcie.',
 },
 {
 type: 'Zwiedzanie miasta',
 title: 'Wieczorne zwiedzanie Elli',
 description:
 'Krótkie zwiedzanie uroczego górskiego miasteczka Ella, z widokiem na Ella Gap i okoliczne doliny, spokojna atmosfera i wiele okazji do zdjęć.',
 },
 {
 type: 'Nocleg',
 title: 'La Ella Breeze Hotel',
 description: 'Nocleg w La Ella Breeze Hotel lub podobnym, ze śniadaniem i kolacją.',
 extra: ['Hotel czterogwiazdkowy (premium)', 'Śniadanie', 'Prywatna łazienka', 'Kolacja'],
 },
 ],
 },
 {
 title: 'Ella, Mirissa',
 activities: [
 {
 type: 'Przejazd pociągiem',
 title: 'Przejazd pociągiem przez Ellę',
 description:
 'Przeżyj słynny przejazd pociągiem przez Ellę, jeden z najpiękniejszych na świecie, wśród plantacji herbaty, mglistych gór, tuneli i wodospadów, z zapierającymi dech widokami.',
 },
 {
 type: 'Punkt widokowy',
 title: 'Little Adam’s Peak',
 description:
 'Łatwa wędrówka 30 do 45 minut wśród pol herbacianych prowadzi na Little Adam’s Peak, z panoramą Ella Gap, odpowiednia niemal dla wszystkich.',
 },
 {
 type: 'Wodospad',
 title: 'Wodospady Ravana',
 description:
 'Postój przy szerokich wodospadach Ravana koło Elli, związanych według legendy z Ramajaną, odświeżająca przerwa z czystym górskim powietrzem.',
 },
 {
 type: 'Nocleg',
 title: 'Mandara Resort Hotel',
 description: 'Nocleg w Mirissie.',
 extra: ['Śniadanie i kolacja w cenie', 'Hotel 4 gwiazdki'],
 },
 ],
 },
 {
 title: 'Mirissa: obserwacja wielorybów i aktywności wodne',
 activities: [
 {
 type: 'Obserwacja wielorybów',
 title: 'Obserwacja wielorybów i delfinów w Mirissie',
 description:
 'Wyrusz na niezapomnianą obserwację wielorybów i delfinów w Mirissie, jednym z najlepszych miejsc na świecie. Na Oceanie Indyjskim wypatruj płetwali błękitnych, kaszalotów i stąd figlarnych delfinów.',
 },
 {
 type: 'Snorkeling',
 title: 'Snorkeling w Mirissie',
 description:
 'Odkryj podczas snorkelingu krystaliczne wody Mirissy, kolorowe koralowce i tropikalne ryby rafowe.',
 },
 {
 type: 'Snorkeling',
 title: 'Snorkeling z żółwiami',
 description:
 'Popływaj obok pełnych gracji żółwi zielonych i szylkretowych w ciepłych wodach Mirissy, niezapomniane spotkanie z naturą.',
 },
 {
 type: 'Aktywność wodna',
 title: 'Kajak o zachodzie słońca',
 description:
 'Wiosłuj wzdłuż wybrzeża podczas spokojnej wyprawy kajakiem, gdy niebo mieni się pomarańczem, różem i złotem, jedna z najpiękniejszych aktywności wodnych na południu.',
 },
 {
 type: 'Rejs łodzią',
 title: 'Rejs łodzią o zachodzie słońca',
 description:
 'Relaksujący rejs łodzią o zachodzie słońca z panoramą południowego wybrzeża, romantyczny i przyjazny rodzinom.',
 },
 {
 type: 'Nocleg',
 title: 'Mandara Resort Hotel',
 description:
 'Wygodny nocleg w Mandara Resort Hotel lub podobnym hotelu przy plaży w Mirissie, ze śniadaniem i kolacją.',
 extra: ['Hotel czterogwiazdkowy (premium)', 'Śniadanie w cenie', 'Prywatna łazienka', 'Kolacja w cenie'],
 },
 ],
 },
 {
 title: 'Aktywności wodne i wylot',
 activities: [
 {
 type: 'Natura i kultura',
 title: 'Coconut Tree Hill w Mirissie',
 description:
 'Odwiedź Coconut Tree Hill, jeden z najczęściej fotografowanych punktów widokowych na wybrzeżu Sri Lanki: klif obsadzony palmami kokosowymi z widokiem na turkusowy ocean.',
 },
 {
 type: 'Ochrona przyrody',
 title: 'Wylęgarnia żółwi w Koggali',
 description:
 'Odwiedź wylęgarnie żółwi w Koggali, gdzie chroni się i rehabilituje zagrożone żółwie morskie, i poznaj wysiłki Sri Lanki na rzecz ochrony mórz.',
 },
 {
 type: 'Safari łodzią',
 title: 'Safari łodzią po rzece Madu',
 description:
 'Malownicze safari łodzią wśród lasów namorzynowych i małych wysp rzeki Madu, z wizytą na tradycyjnej plantacji cynamonu.',
 },
 {
 type: 'Wylot',
 title: 'Transfer na wylot',
 },
 ],
 },
 ],
 },

  ru: {
    title: 'Частный тур по Шри Ланке на 7 дней | Вилпатту, Сигирия, Канди, Элла и Яла',
    description:
      'Частный тур по Шри Ланке на 7 дней с водителем: сафари в Вилпатту, Сигирия, Канди, Элла, Яла и побережье. Бронь напрямую, расчёт бесплатно.',
    duration: '7 дней',
    persons: '20 человек',
    tourType: 'Обзорный тур',
    overview:
      'Мы организуем для вас идеальный отдых на «райском острове» Шри Ланка. Наш семидневный пакет (6 ночей) объединяет все знаменитые достопримечательности и редкие впечатления, характерные для Sundown Tours, с проживанием в лучших отелях категории 4 звезды с завтраком и ужином. Сафари в Яле, Сигирия, мост Девяти Арок в Элле, поездка на поезде в Эллу, Храм Зуба Будды в Канди, водопад Рамбода, восхождение на Малый пик Адама, Нувара Элия, форт Галле и прогулка по реке Бентота: это лишь часть программы. Всего вы посетите 28 достопримечательностей в 10 округах на частном транспорте.',
    includes: PACKAGE_INCLUDES.ru,
    excludes: PACKAGE_EXCLUDES.ru,
    seoIntro:
      'Семидневный тур по Шри Ланке это классический маршрут для первого визита. За неделю вы проедете Культурный треугольник, чайные горы, земли леопардов и южное побережье без лишних объездов. Sundown Tours создала этот частный маршрут для пар, семей и небольших групп: сафари в Вилпатту, деревенская жизнь и слоновьи стада у Сигирии, восхождение на Львиную скалу и ритуалы в Храме Зуба в Канди, живописный поезд в Элле, мост Девяти Арок и Малый пик Адама, сафари на джипе в Яле, форт Галле, объект ЮНЕСКО и речные впечатления перед отъездом. Англоговорящий шофёр ведёт кондиционированный автомобиль с неограниченным пробегом. Размещение в отелях категории 4 звезды с завтраком и ужином, настраивается по запросу.',
    highlights: [
      '28 отобранных остановок в 10 округах за 7 дней с частным шофёром и неограниченным пробегом',
      'Safari Вилпатту, Сигирия, Храм Зуба в Канди и виды из поезда в горах Элла',
      'Сафари на леопардов и слонов в Яле на частном джипе 4x4',
      'Завтрак и ужин в тщательно отобранных отелях категории 4 звезды',
      'Бонусы Sundown: деревенская кухня, аюрведа, закат на Пидурангалу и мангровые заросли Маду',
    ],
    whoIsFor:
      'Идеально для первого визита, семей с подростками и пар, желающих культуру, природу и пейзажи за неделю без самостоятельного вождения. Умеренная физическая форма для подъёмов; темп адаптируем для пожилых.',
    bestTimeNote:
      'Круглый год; с декабря по апрель сухая погода на западном и южном побережьях и надёжный доступ к Яле. С мая по сентябрь подходит для Культурного треугольника; парки сафари подбираем по сезону.',
    faq: [
      {
        q: 'Сколько ночей в отеле включено в семидневный тур?',
        a: 'Пакет включает 6 ночей в отелях категории 4 звезды с завтраком и ужином. Проживание и питание водителя включены; входные билеты и обеды оплачиваются отдельно.',
      },
      {
        q: 'Можно ли изменить safari Вилпатту или заменить Яла другим парком?',
        a: 'Да. Маршруты зависят от сезона: Миннерия, Каудулла или Удавалаве служат альтернативами. Укажите приоритеты при бронировании.',
      },
      {
        q: 'Включён ли живописный поезд в Элле в цену?',
        a: 'Знаменитый участок входит в программу; билеты не включены в базовую цену, но гид организует лучший класс и время.',
      },
      {
        q: 'Какая физическая форма нужна для Сигирии и Малый пик Адама?',
        a: 'Для Сигирия нужно преодолеть около 1000 ступеней; Малый пик Адама более лёгкая сорокапятиминутная прогулка. Пидурангала на закате это облегчённый вариант.',
      },
      {
        q: 'Как забронировать напрямую этот частный тур по Шри Ланке на 7 дней?',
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
        title: 'Вилпатту, Сигирия',
        activities: [
          {
            type: 'Сельское впечатление',
            title: 'Деревня и озеро Хиривадунна',
            description:
              'Познакомьтесь с настоящей сельской жизнью Шри Ланки в Хиривадунне: прогулка по рисовым полям, поездка на воловьей повозке и на каноэ по озеру. На кулинарном уроке вы приготовите с местной семьёй традиционные блюда в глиняных горшках на дровах.',
          },
          {
            type: 'Сафари',
            title: 'Сафари на джипе в Каудулле и Миннерии',
            description:
              'Насладитесь сафари на 4x4 в Каудулле или Миннерии в зависимости от сезона и передвижения животных. Парки известны крупными стадами слонов; в сухой сезон можно увидеть впечатляющее «собрание слонов».',
          },
          {
            type: 'Оздоровление',
            title: 'Аюрведа в Сигирии, здоровая сторона путешествия',
            description:
              'После активного дня расслабьтесь на аюрведическом массаже с травяными маслами в традиционном центре в Сигирии идеально для снятия напряжения и восстановления сил.',
          },
          {
            type: 'Смотровая площадка',
            title: 'Закат на скале Пидурангала',
            description:
              'Вечером поднимитесь на скалу Пидурангала ради одного из красивейших закатов Шри Ланки с обзором на 360° на Львиную скалу Сигирия и джунгли. Подъём занимает около от 20 до 30 минут.',
          },
          {
            type: 'Проживание',
            title: 'Fresco Water Villa, Сигирия',
            description: 'Ночь в Fresco Water Villa (или подобном).',
            extra: ['Завтрак и ужин включены'],
          },
        ],
      },
      {
        title: 'Сигирия, Канди',
        activities: [
          {
            type: 'Объект ЮНЕСКО',
            title: 'Крепость Львиная скала Сигирия',
            description:
              'Посетите крепость Сигирия, объект ЮНЕСКО, построенный в V веке царём Кашьяпой. Пройдите через королевские сады, мимо знаменитых фресок и зеркальной стены, а на вершине увидите руины дворца и панораму.',
          },
          {
            type: 'Объект ЮНЕСКО',
            title: 'Сад специй в Матале',
            description:
              'В саду специй в Матале вы увидите, как выращивают корицу, кардамон, перец, ваниль и какао, и узнаете об их аюрведическом применении, с дегустацией чая со специями.',
          },
          {
            type: 'Объект ЮНЕСКО',
            title: 'Музей драгоценных камней',
            description:
              'В геммологическом музее Канди познакомьтесь со знаменитыми цейлонскими камнями и узнайте, как их добывают, гранят и полируют.',
          },
          {
            type: 'Объект ЮНЕСКО',
            title: 'Храм Зуба Будды',
            description:
              'Посетите Храм Зуба в Канди, одну из главных святынь буддизма и объект ЮНЕСКО. Полюбуйтесь кандийской архитектурой у озера; во время пуджи услышите барабаны и молитвенные ритуалы.',
          },
          {
            type: 'Культурное шоу',
            title: 'Культурное шоу в Канди Lake Club',
            description:
              'Вечером посмотрите кандийское танцевальное шоу: яркие костюмы, барабаны, танцы в масках и хождение по огню прекрасное культурное завершение дня.',
          },
          {
            type: 'Смотровая площадка',
            title: 'Смотровая площадка Канди',
            description:
              'Со смотровой площадки над озером Канди откроется панорама города, Храма Зуба и зелёных холмов идеальное место для фото.',
          },
          {
            type: 'Проживание',
            title: 'Hotel Topaz, Канди',
            description: 'Ночь в Hotel Topaz (или подобном).',
            extra: ['Завтрак и ужин включены', 'Отель 4 звезды'],
          },
        ],
      },
      {
        title: 'Канди, Элла',
        activities: [
          {
            type: 'Культурный визит',
            title: 'Башня Амбулувава',
            description:
              'Посетите башню Амбулувава у Гамполы многоконфессиональное святилище на холме. Поднимитесь по спиральной лестнице на вершину ради захватывающего обзора на 360° на центральное нагорье.',
          },
          {
            type: 'Объект ЮНЕСКО',
            title: 'Посещение чайной фабрики',
            description:
              'На чайной фабрике в горах вы увидите, как делают знаменитый цейлонский чай от сбора до сушки и попробуете свежезаваренную чашку с видом на горы.',
          },
          {
            type: 'Культурное шоу',
            title: 'Водопад Рамбода',
            description:
              'Остановка у водопада Рамбода (около 109 м) близ Пусселлавы, среди чайных плантаций и зелени освежающая панорамная пауза в горах.',
          },
          {
            type: 'Обзор города',
            title: 'Мост Девяти Арок',
            description:
              'Посетите знаменитый мост Девяти Арок в Элле, целиком из камня и кирпича, среди чайных плантаций и джунглей. Если повезёт, по нему проедет поезд идеальный кадр.',
          },
          {
            type: 'Обзор города',
            title: 'Вечерний тур по Элле',
            description:
              'Короткая прогулка по очаровательному горному городку Элла с видом на Элла Гэп и окрестные долины спокойная атмосфера и множество мест для фото.',
          },
          {
            type: 'Проживание',
            title: 'La Элла Breeze Hotel',
            description: 'Ночь в La Элла Breeze Hotel или подобном, с завтраком и ужином.',
            extra: ['Отель 4 звезды (премиум)', 'Завтрак', 'Отдельная ванная', 'Ужин'],
          },
        ],
      },
      {
        title: 'Элла, Мирисса',
        activities: [
          {
            type: 'Поездка на поезде',
            title: 'Поездка на поезде по Элле',
            description:
              'Совершите знаменитую поездку на поезде по Элле, одну из красивейших в мире среди чайных плантаций, туманных гор, тоннелей и водопадов с потрясающими видами.',
          },
          {
            type: 'Смотровая площадка',
            title: 'Малый пик Адама',
            description:
              'Лёгкая прогулка от 30 до 45 минут среди чайных полей ведёт на Малый пик Адама с панорамой Элла Гэп подходит почти всем.',
          },
          {
            type: 'Водопад',
            title: 'Водопад Равана',
            description:
              'Остановка у широкого водопада Равана близ Эллы, связанного по легенде с Рамаяной освежающая пауза с чистым горным воздухом.',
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
        title: 'Мирисса, наблюдение за китами и водные активности',
        activities: [
          {
            type: 'Наблюдение за китами',
            title: 'Наблюдение за китами и дельфинами в Мириссе',
            description:
              'Отправьтесь на незабываемое наблюдение за китами и дельфинами в Мириссе одном из лучших мест в мире. В Индийском океане ищите синих китов, кашалотов и стаи игривых дельфинов.',
          },
          {
            type: 'Снорклинг',
            title: 'Снорклинг в Мириссе',
            description:
              'Откройте во время снорклинга кристально чистые воды Мириссы, красочные кораллы и тропических рифовых рыб.',
          },
          {
            type: 'Снорклинг',
            title: 'Снорклинг с черепахами',
            description:
              'Поплавайте рядом с грациозными зелёными черепахами и биссами в тёплых водах Мириссы незабываемая встреча с природой.',
          },
          {
            type: 'Водная активность',
            title: 'Каяк на закате',
            description:
              'Гребите вдоль побережья в спокойной прогулке на каяке, пока небо окрашивается в оранжевый, розовый и золотой: это одна из красивейших водных активностей юга.',
          },
          {
            type: 'Прогулка на лодке',
            title: 'Прогулка на лодке на закате',
            description:
              'Спокойная прогулка на лодке на закате с панорамой южного побережья романтично и подходит для семей.',
          },
          {
            type: 'Проживание',
            title: 'Mandara Resort Hotel',
            description:
              'Комфортная ночь в Mandara Resort Hotel или подобном отеле у пляжа в Мириссе, с завтраком и ужином (завтрак и ужин).',
            extra: ['Отель 4 звезды (премиум)', 'Завтрак включён', 'Отдельная ванная', 'Ужин включён'],
          },
        ],
      },
      {
        title: 'Водные активности и вылет',
        activities: [
          {
            type: 'Природа и культура',
            title: 'Coconut Tree Hill в Мириссе',
            description:
              'Посетите Coconut Tree Hill, один из самых фотографируемых прибрежных видов Шри Ланки: обрыв с кокосовыми пальмами и панорамой бирюзового океана.',
          },
          {
            type: 'Охрана природы',
            title: 'Центр охраны черепах в Коггале',
            description:
              'Посетите центр охраны черепах в Коггале, где защищают и восстанавливают исчезающих морских черепах, и узнайте об усилиях Шри Ланки по охране моря.',
          },
          {
            type: 'Лодочное сафари',
            title: 'Лодочное сафари по реке Маду',
            description:
              'Живописное лодочное сафари среди мангровых лесов и небольших островов реки Маду с посещением традиционной плантации корицы.',
          },
          {
            type: 'Вылет',
            title: 'Трансфер на вылет',
          },
        ],
      },
    ],
  },
  nl: {
    title: 'Privérondreis van 7 dagen door Sri Lanka | Wilpattu, Sigiriya, Kandy, Ella en Yala',
    description:
      'Privérondreis van 7 dagen door Sri Lanka met chauffeur: safari in Wilpattu, Sigiriya, Kandy, Ella, Yala en kust. Boek rechtstreeks, gratis offerte.',
    duration: '7 dagen',
    persons: '20 personen',
    tourType: 'Rondreis',
    overview:
      'Wij organiseren de vakantie waar u van droomde op Sri Lanka, het paradijselijke eiland. Ons pakket van 7 dagen en 6 nachten is zo opgezet dat u niet alleen de bekende hoogtepunten ziet, maar ook zeldzame ervaringen die typisch zijn voor Sundown Tours. U verblijft in uitstekende hotels met 4 sterren inclusief ontbijt en avondeten. Een safari in Yala, Sigiriya, de Nine Arch Bridge in Ella, de treinrit naar Ella, de Tempel van de Tand in Kandy, Ramboda Falls, de wandeling naar Little Adam’s Peak, Nuwara Eliya, het fort van Galle en een boottocht op de Bentotarivier zijn slechts enkele hoogtepunten. In totaal bezoekt u 28 bezienswaardigheden in 10 districten van Sri Lanka, met privévervoer.',
    includes: PACKAGE_INCLUDES.nl,
    excludes: PACKAGE_EXCLUDES.nl,
    seoIntro:
      'Een rondreis van zeven dagen door Sri Lanka is voor een eerste bezoek de maatstaf, en dat is met reden. In een week gaat u van de oude Culturele Driehoek door het nevelige theeland naar luipaardgebied en de door palmen omzoomde zuidkust, zonder onnodig heen en weer rijden en zonder elke nacht een ander hotel. Sundown Tours heeft deze privérondreis opgezet voor stellen, gezinnen en kleine groepen die breedte en diepte willen: wilde dieren in Wilpattu aan het begin, dorpsleven en olifantenbijeenkomsten bij Sigiriya, de beklimming van de Leeuwenrots en de rituelen rond de Tandrelikwie in Kandy, uitzichten vanuit de trein naar Ella, de Nine Arch Bridge en Little Adam’s Peak, een jeepsafari in Nationaal Park Yala, en het fort van Galle, UNESCO werelderfgoed, plus een rivier en schildpadden voor het vertrek. Uw Engelssprekende chauffeurgids regelt de route, de tijdsindeling en lokale uitleg, terwijl u reist in een privévoertuig met airconditioning en een onbeperkt aantal kilometers. Het verblijf is geregeld in geselecteerde hotels met 4 sterren inclusief ontbijt en avondeten. De categorie kunnen we aanpassen, of op verzoek strandnachten toevoegen. Dit is geen gehaaste bustour. Elke dag combineert bekende monumenten met ervaringen die u zelf meemaakt, zoals een ayurvedische massage, specerijentuinen en culturele dansshows die veel andere aanbieders overslaan.',
    highlights: [
      '28 zorgvuldig gekozen plekken in 10 districten in 7 dagen, met een privéchauffeur en een onbeperkt aantal kilometers',
      'Safari in Wilpattu, Leeuwenrots van Sigiriya, Tempel van de Tand in Kandy en treinuitzichten in het hoogland van Ella',
      'Safari op luipaarden en olifanten in Nationaal Park Yala in uw eigen 4x4 jeep',
      'Verblijf met ontbijt en avondeten in zorgvuldig gekozen hotels met 4 sterren',
      'Extra belevenissen van Sundown Tours: koken in het dorp, ayurvedisch welzijn, zonsondergang op Pidurangala en mangroven van de Madurivier',
    ],
    whoIsFor:
      'Ideaal voor wie Sri Lanka voor het eerst bezoekt, voor gezinnen met tieners en voor stellen die cultuur, wilde dieren en landschap in een week willen, zonder zelf te rijden. Voor de beklimmingen en korte wandelingen is een redelijke conditie nodig. Voor senioren passen we het tempo op verzoek aan.',
    bestTimeNote:
      'Het hele jaar mogelijk, maar december tot april geeft het droogste weer aan de westkust en de zuidkust en betrouwbare toegang tot Yala. Mei tot september past bij de Culturele Driehoek en uitbreidingen naar de oostkust. De safariparken stemmen we per seizoen af op de olifantenbijeenkomsten.',
    faq: [
      {
        q: 'Hoeveel hotelnachten zijn inbegrepen in de reis van 7 dagen?',
        a: 'Het pakket omvat 6 nachten in hotels met 4 sterren inclusief ontbijt en avondeten langs de route. Verblijf en maaltijden van de chauffeurgids zijn apart inbegrepen. Toegangsprijzen en de lunch kiest u zelf.',
      },
      {
        q: 'Kunnen we de safari in Wilpattu op dag 1 aanpassen of Yala ruilen voor een ander park?',
        a: 'Ja. Routes voor wilde dieren verschillen per seizoen. We kunnen Minneriya of Kaudulla inzetten voor de olifantenbijeenkomsten, of Udawalawe als alternatief. Vertel ons bij de boeking wat u belangrijk vindt, dan stemmen we de parken en de rijtijden daarop af.',
      },
      {
        q: 'Is de mooie treinrit in Ella in de prijs inbegrepen?',
        a: 'Het bekende traject met de trein bij Ella hoort bij de route. De treinkaartjes voor dat stuk zitten niet in de basisprijs, maar onze gids regelt de best beschikbare klasse en het beste tijdstip voor uw groep.',
      },
      {
        q: 'Welke conditie is nodig voor Sigiriya en Little Adam’s Peak?',
        a: 'Sigiriya telt ongeveer 1.000 treden, met enkele steile stukken. Little Adam’s Peak is een rustigere wandeling van 45 minuten. Wie een lichtere keuze wil, kan voor de zonsondergang Pidurangala kiezen in plaats van de volledige beklimming van Sigiriya.',
      },
      {
        q: 'Hoe boek ik deze privérondreis van 7 dagen door Sri Lanka rechtstreeks?',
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
              'Verken het grootste nationaal park van Sri Lanka tijdens een jeepsafari van 5 uur in een 4x4. U kunt luipaarden, lippenberen, olifanten, herten, krokodillen en een gevarieerde vogelwereld zien.',
          },
          {
            type: 'Overnachting',
            title: 'Thimbiri Wewa Resort Wilpattu',
            description:
              'Overnachting in Thimbiri Wewa Resort Wilpattu (of vergelijkbaar), inclusief ontbijt en avondeten.',
            extra: ['Avondeten inbegrepen', 'Sterrenhotel'],
          },
        ],
      },
      {
        title: 'Van Wilpattu naar Sigiriya',
        activities: [
          {
            type: 'Plattelandsbeleving',
            title: 'Dorpsleven en meer in Hiriwadunna',
            description:
              'Ervaar het authentieke plattelandsleven van Sri Lanka tijdens een traditioneel dorpsbezoek in Hiriwadunna. U verkent het land en leert over lokale landbouw, dorpscultuur en traditioneel koken. De wandeling voert langs rijstvelden, moestuinen en huizen. Daarna volgt een rit met een ossekar en een kanotocht over een meer in de natuur. Bij het koken bereidt u met een lokale familie traditionele gerechten, met verse ingrediënten in kleipotten boven een houtvuur. U leert over lokale kruiden, het klaarmaken van kokos en echte kooktechnieken, en eet daarna de vers bereide maaltijd. Zo maakt u kennis met de mensen en het landelijke leven van Sri Lanka.',
          },
          {
            type: 'Safari',
            title: 'Jeepsafari in Kaudulla en Minneriya',
            description:
              'Maak een 4x4 jeepsafari in Nationaal Park Kaudulla of Nationaal Park Minneriya, afhankelijk van de bewegingen van de dieren en het seizoen. Beide parken staan bekend om grote groepen Aziatische olifanten, vooral in het droge seizoen. U rijdt met een ervaren lokale chauffeurgids door graslanden, moerassen en bos. Onderweg kunt u kuddes olifanten, herten, wilde buffels, krokodillen, apen en veel vogelsoorten tegenkomen. In bepaalde periodes ziet u The Gathering, waarbij honderden olifanten samenkomen bij het stuwmeer, een van de indrukwekkendste bijeenkomsten van wilde dieren in Azië. Zo beleeft u de natuur van Sri Lanka op een veilige manier die bijblijft.',
          },
          {
            type: 'Welzijn',
            title: 'Ayurveda Isiwara Paura Sigiriya, de gezonde kant van uw leven',
            description:
              'Na een actieve dag rond Sigiriya en de omgeving ontspant u met een ayurvedische behandeling in een traditioneel Ayurvedacentrum in Sigiriya. Ervaren therapeuten geven een massage met kruidenolie, bereid met lokale geneeskrachtige kruiden. De behandeling helpt spierspanning te verlichten, de doorbloeding te verbeteren en tot rust te komen. U hoort over de beginselen van Ayurveda, het oude geneessysteem van Sri Lanka, en hoe natuurlijke therapieën lichaam en geest in balans brengen. In de rustige omgeving komt u bij na de uitstapjes. Zo voegt u een zachte en echte welzijnservaring toe aan uw reis door de Culturele Driehoek.',
          },
          {
            type: 'Uitzichtpunt',
            title: 'Zonsondergang op de Pidurangalarots',
            description:
              'In de avond beklimt u de Pidurangalarots voor een van de mooiste zonsondergangen van Sri Lanka. Dicht bij Sigiriya kijkt u uit over de beroemde Leeuwenrots van Sigiriya en de omliggende jungle. De klim duurt ongeveer 20 tot 30 minuten: eerst stenen treden en daarna een kort stuk klauteren over de rots bij de top. Uw chauffeurgids helpt u, zodat de klim veilig en comfortabel blijft. Boven heeft u een uitzicht van 360 graden over bossen, meren en verre bergen terwijl de zon zakt. Het is een van de beste fotoplekken rond Sigiriya en een rustige afsluiting van de dag. U heeft tijd om te zitten, foto’s te maken en van de natuur te genieten voordat u afdaalt.',
          },
          {
            type: 'Overnachting',
            title: 'Fresco Water Villa Sigiriya',
            description: 'Overnachting in Fresco Water Villa (of vergelijkbaar).',
            extra: ['Ontbijt en avondeten inbegrepen'],
          },
        ],
      },
      {
        title: 'Van Sigiriya naar Kandy',
        activities: [
          {
            type: 'UNESCO werelderfgoed',
            title: 'Leeuwenrots van Sigiriya',
            description:
              'Verken de beroemde rotsvesting van Sigiriya, UNESCO werelderfgoed en een van de bekendste historische plekken van Sri Lanka. Koning Kashyapa liet dit complex in de 5e eeuw bouwen. De rots rijst bijna 200 meter boven de omliggende vlakte uit. U wandelt eerst door de fraai aangelegde koninklijke tuinen, met watertuinen, fonteinen en symmetrische paden. Tijdens de klim komt u langs de beroemde fresco’s van Sigiriya, de Spiegelmuur en de indrukwekkende ingang bij de leeuwenklauw. Op de top ziet u de resten van het oude koninklijke paleis en een weids uitzicht over jungle, meren en land. Uw chauffeurgids vertelt over de geschiedenis, de architectuur en de verhalen bij deze bijzondere plek. Zo combineert u geschiedenis, avontuur en een indrukwekkend landschap.',
          },
          {
            type: 'Tuinbezoek',
            title: 'Tuin met kruiden en specerijen in Matale',
            description:
              'Bezoek een traditionele tuin met kruiden en specerijen in Matale, waar u de wereldberoemde specerijen en geneeskrachtige planten van Sri Lanka ontdekt. Tijdens de wandeling ziet u hoe kaneel, kardemom, peper, vanille, cacao en veel andere specerijen worden geteeld en verwerkt. De lokale gids legt de gezondheidsvoordelen en het traditionele gebruik uit, ook van ayurvedische planten in de Sri Lankaanse keuken en de natuurgeneeskunde. U hoort over kruidenremedies, etherische oliën en natuurlijke behandelingen die al eeuwen worden gebruikt. Er is een korte demonstratie van kruidenproducten en u proeft vers gezette specerijenthee. Dit bezoek geeft een leerzaam beeld van het rijke specerijenerfgoed van Sri Lanka.',
          },
          {
            type: 'Museumbezoek',
            title: 'Museum voor edelstenen en gemmologie',
            description:
              'Ontdek de edelstenen van Sri Lanka in het Natural Gems and Gemmological Museum in Kandy. U ziet een boeiende verzameling zeldzame stenen, hoort over de geschiedenis van de edelsteenindustrie en ziet hoe stenen worden gewonnen, geslepen en gepolijst. Het museum laat het vakmanschap en het erfgoed achter de wereldberoemde Ceylon edelstenen zien.',
          },
          {
            type: 'UNESCO werelderfgoed',
            title: 'Tempel van de Tand',
            description:
              'Bezoek de Tempel van de Tand in Kandy, een van de heiligste boeddhistische plaatsen ter wereld en UNESCO werelderfgoed. In deze historische tempel wordt de heilige tandrelikwie van Boeddha bewaard. Het is een belangrijke bedevaartplaats. U verkent het tempelcomplex naast het meer van Kandy. Bewonder de traditionele Kandyaanse architectuur, het gouden dak, de fijne houtsnijwerken en de gedetailleerde schilderingen in de schrijnen. Komt u tijdens de poeja, dan ziet u traditioneel trommelen en devotierituelen van lokale bezoekers. Uw chauffeurgids legt het religieuze en historische belang van de tempel uit en de rol ervan in het erfgoed van Sri Lanka. Zo krijgt u een zinvol beeld van de rijke boeddhistische tradities.',
          },
          {
            type: 'Cultuurshow',
            title: 'Cultuurshow in Kandy Lake Club',
            description:
              'Geniet in de avond van de traditionele cultuur van Sri Lanka tijdens de cultuurshow in Kandy Lake Club. Deze levendige voorstelling toont de Kandyaanse dans, muziek en rituelen die generaties lang zijn doorgegeven. U ziet kleurrijke kostuums, energieke trommelmuziek en traditionele dansvormen uit verschillende regio’s van Sri Lanka. Hoogtepunten zijn Kandyaanse Vesdansers, maskerdansen, vuurlopen en spannende vuurshows. U hoort het ritme van de traditionele trommels en ziet indrukwekkende acrobatiek, binnen en dicht bij het meer van Kandy. Een passende culturele afsluiting van uw dag in Kandy, met inzicht in de kunst en de volksverhalen van het eiland.',
          },
          {
            type: 'Uitzichtpunt',
            title: 'Uitzichtpunt Kandy',
            description:
              'Stop bij het uitzichtpunt van Kandy voor een panorama over de stad. Op een heuvel boven het meer van Kandy en de Tempel van de Tand is dit een van de beste fotoplekken van de stad. Vanaf de top ziet u glooiende heuvels, weelderig groen en het rustige meer in het hart van Kandy. Uw chauffeurgids legt kort de indeling van de stad uit en wijst herkenbare punten aan. Deze korte stop is een mooie kans voor foto’s en om de natuurlijke schoonheid van de culturele hoofdstad van Sri Lanka te zien.',
          },
          {
            type: 'Overnachting',
            title: 'Hotel Topaz Kandy',
            description: 'Overnachting in Hotel Topaz (of vergelijkbaar).',
            extra: ['Ontbijt en avondeten inbegrepen', 'Hotel met 4 sterren'],
          },
        ],
      },
      {
        title: 'Van Kandy naar Ella',
        activities: [
          {
            type: 'Cultuurbezoek',
            title: 'Toren van Ambuluwawa',
            description:
              'Bezoek de toren van Ambuluwawa in Gampola, een bijzonder multireligieus heiligdom en een centrum voor biodiversiteit op een heuvel, met een uitzicht van 360 graden. Het hoogtepunt is de witte spiraaltoren, met een weids panorama over bergen, rivieren en dalen. Via de smalle wenteltrap klimt u naar de top, een avontuurlijke ervaring die bijblijft. Boven kijkt u uit over het centrale hoogland, met verre bergketens en weelderig groen. In het complex staan ook symbolen van boeddhisme, hindoeïsme, islam en christendom, een beeld van de religieuze samenleving van Sri Lanka. Deze stop combineert licht avontuur, landschap en cultuur.',
          },
          {
            type: 'Theebeleving',
            title: 'Bezoek aan een theefabriek',
            description:
              'Bezoek een theefabriek in het hoogland, in het schilderachtige heuvelland van Sri Lanka. In deze werkende fabriek ziet u hoe de wereldberoemde Ceylonthee wordt gemaakt. Tijdens de rondleiding leert u het hele proces: van het plukken van verse theebladeren tot welken, rollen, fermenteren, drogen en sorteren. De gids legt het verschil uit tussen zwarte thee, groene thee en witte thee. Daarna drinkt u een vers gezet kopje pure Ceylonthee, met uitzicht op de bergen rond de fabriek. U kunt ook thee van hoge kwaliteit ter plaatse kopen. Deze stop is leerzaam en mooi in het theeland van Sri Lanka.',
          },
          {
            type: 'Natuur',
            title: 'Ramboda Falls',
            description:
              'Stop bij Ramboda Falls, een van de hoogste en mooiste watervallen van Sri Lanka, in het hoogland bij Pussellawa. Omgeven door weelderig groen en theeplantages valt het water ongeveer 109 meter naar beneden. Een korte wandeling brengt u bij het uitzichtpunt voor foto’s. Het koele bergklimaat en de rust maken dit een verfrissende stop op weg door het centrale hoogland. Uw chauffeurgids vertelt over de omgeving en u heeft tijd om te genieten voordat de reis verdergaat. Een mooie pauze op de route tussen Kandy en Nuwara Eliya.',
          },
          {
            type: 'Stadsbezoek',
            title: 'Nine Arch Bridge',
            description:
              'Bezoek de beroemde Nine Arch Bridge in Ella, een van de meest gefotografeerde plekken van Sri Lanka. Rondom liggen weelderige theeplantages en dichte jungle. Deze indrukwekkende spoorbrug uit de koloniale tijd is geheel van steen en baksteen gebouwd, zonder staal. Een korte wandeling over schilderachtige paden brengt u bij het uitzichtpunt. Als het tijdstip meezit, ziet u een trein over de brug rijden, een fotomoment dat bijblijft. Vanaf het uitzicht bewondert u de bogen over het dal en het rustige hoogland rond de brug. Een uitstekende plek voor foto’s en een van de bekendste bezienswaardigheden van Ella.',
          },
          {
            type: 'Stadsbezoek',
            title: 'Avondlijke rondgang door Ella',
            description:
              'Geniet van een rondgang door Ella, een van de charmantste plaatsen in de bergen van Sri Lanka. Rondom liggen weelderige theeplantages, glooiende heuvels en wijde berggezichten. Ella combineert natuur en ontspanning. Tijdens deze tocht bezoekt u, afhankelijk van de beschikbare tijd, bekende plekken zoals de Nine Arch Bridge, het uitzichtpunt Little Adam’s Peak en Ravana Falls. U kijkt uit over de Ella Gap en de omliggende dalen en ervaart de rust van dit bergstadje. Er is volop gelegenheid voor foto’s en licht avontuur, waardoor Ella een hoogtepunt van de reis door het hoogland is.',
          },
          {
            type: 'Overnachting',
            title: 'La Ella Breeze Hotel',
            description: 'Verblijf in La Ella Breeze Hotel of een vergelijkbaar hotel inclusief ontbijt en avondeten.',
            extra: ['Hotel met 4 sterren (premium)', 'Ontbijt', 'Eigen badkamer', 'Diner'],
          },
        ],
      },
      {
        title: 'Van Ella naar Mirissa',
        activities: [
          {
            type: 'Treinrit',
            title: 'Treinrit door Ella',
            description:
              'U maakt de beroemde treinrit door Ella, een van de mooiste spoortrajecten ter wereld. De rit voert door weelderige theeplantages, nevelige bergen, tunnels, watervallen en schilderachtige dorpen, met wijde uitzichten over het hoogland van Sri Lanka. U kunt ontspannen genieten van het landschap en foto’s maken vanuit de trein. Deze bekende rit laat lokale cultuur, natuurlijke schoonheid en de charme van het historische spoor zien, en is een hoogtepunt van de reis.',
          },
          {
            type: 'Uitzichtpunt',
            title: 'Little Adam’s Peak',
            description:
              'Wandel naar Little Adam’s Peak in Ella, een van de fijnste en best bereikbare uitzichtpunten in het hoogland van Sri Lanka. Deze lichte tocht voert door weelderige theeplantages en schilderachtige paden, met onderweg al fraaie uitzichten. De wandeling is voor de meeste mensen goed te doen en duurt doorgaans 30 tot 45 minuten tot de top. Boven kijkt u uit over de Ella Gap, de omliggende bergen, de dalen en de glooiende theeplantages. Licht avontuur en een indrukwekkend landschap maken dit een hoogtepunt van Ella. Het is ook een uitstekende fotoplek, vooral in de vroege ochtend of aan het einde van de middag.',
          },
          {
            type: 'Waterval',
            title: 'Ravana Falls in Ella',
            description:
              'Stop bij Ravana Falls in Ella, een van de breedste en indrukwekkendste watervallen van Sri Lanka, langs de weg bij Ella. Omgeven door weelderig groen en markante rotsen valt het water ongeveer 25 meter naar beneden. Volgens een lokale legende hoort de waterval bij het oude verhaal van de Ramayana, waarin koning Ravana prinses Sita in grotten in de buurt zou hebben verborgen. Uw chauffeurgids legt kort de culturele en historische betekenis uit. U geniet van de frisse berglucht, maakt foto’s en bewondert deze geliefde plek in het hoogland. Een ontspannen en mooie pauze tijdens uw tijd in Ella.',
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
        title: 'Walvissen kijken in Mirissa en wateractiviteiten',
        activities: [
          {
            type: 'Walvissen kijken',
            title: 'Walvissen en dolfijnen kijken in Mirissa',
            description:
              'Ga op een onvergetelijke tocht om walvissen en dolfijnen te zien in Mirissa, de voornaamste plek in Sri Lanka om zeedieren te zien. U vaart het diepe water van de Indische Oceaan op, op zoek naar blauwe vinvissen, potvissen, Brydewalvissen en grote groepen speelse dolfijnen. Mirissa geldt als een van de beste plekken ter wereld om walvissen te zien. U krijgt een zeldzame kans om deze rustige reuzen in hun natuurlijke omgeving te zien, met een weids uitzicht over de oceaan.',
          },
          {
            type: 'Snorkelen',
            title: 'Snorkelervaring in Mirissa',
            description:
              'Ontdek de levendige onderwaterwereld van Mirissa tijdens het snorkelen in kristalhelder tropisch water. U ziet kleurrijke koraalformaties, tropische rifvissen en gevarieerde zeenatuur langs de zuidkust van Sri Lanka. Deze activiteit past bij wie van de oceaan houdt en een echte ervaring op zee zoekt, omgeven door natuurlijke schoonheid en een rijke biodiversiteit.',
          },
          {
            type: 'Snorkelen',
            title: 'Snorkelen met zeeschildpadden in Mirissa',
            description:
              'Zwem naast sierlijke zeeschildpadden in het warme water van Mirissa, een van de populairste activiteiten op zee in Sri Lanka. U ziet groene zeeschildpadden en karetschildpadden in hun natuurlijke omgeving, terwijl u snorkelt tussen tropische vissen en koraalriffen. Deze ontmoeting geeft mooie kansen voor foto’s en een directe kennismaking met het zeeleven van de Indische Oceaan.',
          },
          {
            type: 'Wateractiviteit',
            title: 'Kajaktocht bij zonsondergang in Mirissa',
            description:
              'Beleef een tropische zonsondergang tijdens een rustige kajaktocht langs de schilderachtige kust van Mirissa. Peddel door kalm zeewater terwijl de lucht oranje, roze en goud kleurt. Dit ontspannen avontuur combineert een mooie kust, een frisse zeebries en een onvergetelijke zonsondergang, en hoort bij de mooiste wateractiviteiten in het zuiden van Sri Lanka.',
          },
          {
            type: 'Boottocht',
            title: 'Boottocht bij zonsondergang in Mirissa',
            description:
              'Vaar ontspannen uit bij zonsondergang in Mirissa en geniet van een panorama over de zuidkust van Sri Lanka. Zie hoe de zon langzaam in de Indische Oceaan zakt, terwijl u door kalm water vaart met een indrukwekkend landschap rondom. Deze romantische tocht is ook geschikt voor gezinnen. Het is een mooie kans voor foto’s en voor herinneringen aan uw stranddagen in Sri Lanka.',
          },
          {
            type: 'Overnachting',
            title: 'Mandara Resort Hotel',
            description:
              'Geniet van een comfortabele overnachting in Mandara Resort Hotel of een vergelijkbaar strandhotel van hogere klasse in Mirissa. Dicht bij het strand en de belangrijkste bezienswaardigheden biedt het hotel moderne voorzieningen, ruime kamers, gastvrije ontvangst en een ontspannen sfeer. Het pakket omvat ontbijt en avondeten, voor een prettig verblijf aan de mooie zuidkust van Sri Lanka.',
            extra: [
              'Hotel met 4 sterren (premium)',
              'Ontbijt inbegrepen',
              'Eigen badkamer',
              'Avondeten inbegrepen',
            ],
          },
        ],
      },
      {
        title: 'Wateractiviteiten en vertrek',
        activities: [
          {
            type: 'Natuur en cultuur',
            title: 'Coconut Tree Hill in Mirissa',
            description:
              'Bezoek de beroemde Coconut Tree Hill in Mirissa, een van de meest gefotografeerde uitzichtpunten aan de kust van Sri Lanka. Op een klif boven het turquoise water van de Indische Oceaan staan hoge kokospalmen, een tropisch landschap dat om een foto vraagt. Geniet van het panorama over de oceaan, maak foto’s bij zonsopgang of zonsondergang en ervaar de natuur die Coconut Tree Hill tot een vaste stop maakt aan de zuidkust.',
          },
          {
            type: 'Bescherming van dieren',
            title: 'Schildpaddenbroederij in Koggala',
            description:
              'Bezoek de schildpaddenbroederij en het beschermingscentrum in Koggala, waar bedreigde zeeschildpadden worden beschermd en gerevalideerd. Leer over de bescherming van de zee in Sri Lanka, zie jonge schildpadden in de bassins van de broederij en hoor hoe geredde schildpadden weer worden vrijgelaten in de Indische Oceaan.',
          },
          {
            type: 'Bootsafari',
            title: 'Bootsafari op de Madurivier',
            description:
              'Maak een schilderachtige bootsafari door de mangrovebossen en de kleine eilanden van de Madurivier. Bezoek traditionele kaneelplantages en verken een van de mooiste moerasgebieden van Sri Lanka.',
          },
          {
            type: 'Vertrek',
            title: 'Vertrektransfer',
          },
        ],
      },
    ],
  },

  ja: {
    title: '7日間 スリランカ貸切ツアー | ウィルパットゥ、シーギリヤ、キャンディ、エッラ、ヤーラ',
    description: 'ドライバー付き7日間のスリランカ貸切ツアー。ウィルパットゥのサファリ、シーギリヤ、キャンディ、エッラの列車、ヤーラ、海岸まで。直接予約で無料お見積もり。',
    duration: '7日間',
    persons: '最大20名',
    tourType: '周遊ツアー',
    overview:
      '「楽園の島」スリランカで、ずっと夢見てきた理想の休暇を、私たちがご用意します。7日間（6泊）のこのパッケージは、有名な見どころに加えて、Sundown Toursならではの珍しい体験も巡れるように組んでいます。宿泊は、スリランカ最高クラスの4つ星ホテルで、2食付きです。\n\nヤーラのサファリ、シーギリヤ、エッラのナインアーチブリッジと列車の旅、キャンディの仏歯寺、ランボダの滝、リトル・アダムスピークのハイキング、ヌワラエリヤ、ゴール要塞、ベントタのリバーツアーなどを巡ります。専用車で、スリランカの10地区にまたがる合計28か所の見どころを訪ねます。',
    includes: PACKAGE_INCLUDES.ja,
    excludes: PACKAGE_EXCLUDES.ja,
    seoIntro:
      'スリランカの7日間のツアーは、初めての旅の基準となる行程で、それには理由があります。1週間で、古代の文化三角地帯から、霧の茶畑、ヒョウの生息地、ヤシの並ぶ南海岸まで、無駄な往復や毎晩のホテルの移動なしに巡れます。Sundown Toursは、広さと深さの両方を求めるカップル、ご家族、少人数のグループ向けに、この貸切ルートを作りました。最初のウィルパットゥの野生動物、シーギリヤ近くの村の暮らしとゾウの群れ、シーギリヤ・ロックの登頂、キャンディの仏歯寺の儀式、エッラへの列車の景色、ナインアーチブリッジとリトル・アダムスピーク、ヤーラ国立公園のジープサファリ、出発前の世界遺産のゴール要塞と川とウミガメの体験です。英語を話すドライバーガイドが、ナビゲーション、時間、現地の情報を担当し、お客様は走行距離無制限のエアコン付き専用車で旅します。宿泊は、厳選した4つ星ホテルの2食付きで、ご希望によりクラスの変更やビーチの宿泊の追加もできます。急ぎ足のバスツアーではなく、毎日、有名な名所と、アーユルヴェーダのマッサージ、スパイスの庭、文化舞踊のショーなど、他社が省きがちな体験を組み合わせています。',
    highlights: [
      '7日間で10地区、厳選した28か所を、専用ドライバー付き、走行距離無制限で巡ります',
      'ウィルパットゥのサファリ、シーギリヤ・ロック、キャンディの仏歯寺、エッラの高原列車の景色',
      'ヤーラ国立公園で、専用の4x4ジープによる、ヒョウとゾウのサファリ',
      '厳選した4つ星ホテルで、2食付きの宿泊',
      'Sundownならではの体験：村の料理、アーユルヴェーダ、ピドゥランガラの夕日、マドゥ川のマングローブ',
    ],
    whoIsFor:
      '初めてのスリランカ旅行、10代のお子様連れのご家族、運転せずに文化、野生動物、景色を1週間で楽しみたいカップルに最適です。岩場の登りと短いハイキングには、ほどよい体力が必要です。ご高齢の方には、ご希望に応じてペースを調整します。',
    bestTimeNote:
      '一年中可能ですが、12月から4月は、西海岸と南海岸の天気が最も安定し、ヤーラにも確実に行けます。5月から9月は、文化三角地帯と東海岸への延長に向いています。サファリの公園は、ゾウの群れの時期に合わせて調整します。',
    faq: [
      {
        q: '7日間のツアーには、ホテルは何泊含まれますか？',
        a: 'ルート上の4つ星ホテルで、2食付きの6泊が含まれます。ドライバーガイドの宿泊と食事は別に含まれます。入場料と昼食は、お客様のご負担です。',
      },
      {
        q: '1日目のウィルパットゥのサファリを変更したり、ヤーラを別の公園に変えたりできますか？',
        a: 'はい。野生動物のルートは季節によって異なるため、ゾウの群れにはミンネリヤやカウドゥッラ、代わりにウダワラウェを使うこともあります。ご予約の際に優先したいことをお知らせいただければ、公園と移動時間を調整します。',
      },
      {
        q: 'エッラの景色のよい列車の旅は、料金に含まれますか？',
        a: 'エッラの有名な列車の区間は、行程に含まれています。列車の切符代は基本料金には含まれませんが、ガイドが、利用できる最良のクラスと時間を手配します。',
      },
      {
        q: 'シーギリヤとリトル・アダムスピークには、どのくらいの体力が必要ですか？',
        a: 'シーギリヤは約1,000段で、急な区間もあります。リトル・アダムスピークは、緩やかな45分ほどの歩きです。軽めがよい方は、シーギリヤの登頂の代わりに、ピドゥランガラの夕日を選べます。',
      },
      {
        q: 'この7日間のスリランカ貸切ツアーを、直接予約するにはどうすればよいですか？',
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
        title: 'ウィルパットゥからシーギリヤへ',
        activities: [
          {
            type: '景色を楽しむハイキング',
            title: 'ヒリワドゥンナ村と湖のアドベンチャー',
            description:
              'ヒリワドゥンナの伝統的な村を訪ね、スリランカの素朴な暮らしを体験します。田んぼや野菜畑を歩き、牛車とカヌーで湖を渡り、地元の家族と一緒に、薪の火と土鍋で伝統料理を作って味わいます。スパイスやココナッツの使い方も学べます。',
          },
          {
            type: '景色を楽しむハイキング',
            title: 'カウドゥッラとミンネリヤのジープサファリ',
            description:
              '野生動物の動きと季節に合わせて、カウドゥッラまたはミンネリヤ国立公園で、4x4ジープのサファリを楽しみます。経験豊富な現地のドライバーガイドが同行します。乾季には、アジアゾウの大きな群れに出会えます。時期が合えば、数百頭のゾウが貯水池のそばに集まる「エレファント・ギャザリング」も見られます。',
          },
          {
            type: '景色を楽しむハイキング',
            title: 'イシワラ・パウラ・アーユルヴェーダ（シーギリヤ）：健やかな時間',
            description:
              'シーギリヤの観光で活発に動いた後は、伝統的なアーユルヴェーダの施設で、薬草のオイルを使った伝統的なマッサージを受けて、体をゆるめます。筋肉の緊張をほぐし、血行をよくします。アーユルヴェーダの考え方も学べます。',
          },
          {
            type: '景色を楽しむハイキング',
            title: 'ピドゥランガラ・ロックの夕日',
            description:
              '夕方に、シーギリヤ近くのピドゥランガラ・ロックに登り、スリランカ屈指の夕日を眺めます。頂上からは、シーギリヤ・ロックとジャングルの360度のパノラマが広がります。登りは約20分から30分で、石段と、頂上近くの短い岩場があります。ガイドが付き添います。',
          },
          {
            type: '宿泊',
            title: 'フレスコ・ウォーター・ヴィラ（シーギリヤ）',
            description:
              'フレスコ・ウォーター・ヴィラ（または同等のホテル）に宿泊。',
            extra: ['朝食と夕食付き'],
          },
        ],
      },
      {
        title: 'シーギリヤからキャンディへ',
        activities: [
          {
            type: 'ユネスコ世界遺産',
            title: 'シーギリヤ・ロック',
            description:
              'ユネスコ世界遺産で、スリランカを代表する史跡の、シーギリヤ・ロックを訪ねます。5世紀にカッサパ王が築いた岩の要塞で、周囲の平原から約200メートルそびえます。美しい王宮の庭園を歩き、有名なシーギリヤの壁画、鏡の壁、ライオンの足の入口を通って登ります。頂上には王宮の跡があり、ジャングルと湖の大パノラマが広がります。ドライバーガイドが、歴史と伝説を説明します。',
          },
          {
            type: 'ユネスコ世界遺産',
            title: 'マータレのハーブとスパイスの庭',
            description:
              'マータレの伝統的なハーブとスパイスの庭を訪ね、シナモン、カルダモン、コショウ、バニラ、カカオなどが育ち、加工される様子を見ます。現地のガイドが、アーユルヴェーダの薬草の効能と使い方を説明し、スパイスティーの試飲もできます。',
          },
          {
            type: 'ユネスコ世界遺産',
            title: '天然宝石と宝石博物館',
            description:
              'キャンディの天然宝石と宝石博物館で、スリランカの宝石の美しさを知ります。珍しい宝石のコレクション、宝石産業の歴史、採掘、カット、研磨の工程が学べます。セイロンの宝石を支える職人技と伝統を紹介しています。',
          },
          {
            type: 'ユネスコ世界遺産',
            title: '仏歯寺',
            description:
              '世界で最も神聖な仏教の聖地の一つで、ユネスコ世界遺産の、キャンディの仏歯寺を訪ねます。釈迦の歯の遺物を祀る、仏教徒の大切な巡礼地です。キャンディ湖のそばにある寺院の、伝統的なキャンディ様式の建築、金色の屋根、精巧な木彫り、壁画を見学します。プージャ（礼拝）の時間には、太鼓と祈りの儀式を目にできます。',
          },
          {
            type: 'ユネスコ世界遺産',
            title: 'キャンディ・レイク・クラブの文化ショー',
            description:
              'キャンディ・レイク・クラブで、スリランカの伝統文化の夜を楽しみます。カラフルな衣装、力強い太鼓、キャンディ舞踊、仮面舞踊、火渡り、火のパフォーマンスなど、各地の伝統的な舞踊が見られます。キャンディでの一日を締めくくる、文化的なひとときです。',
          },
          {
            type: 'ユネスコ世界遺産',
            title: 'キャンディの展望台',
            description:
              'キャンディ湖と仏歯寺を見下ろす丘の展望台に立ち寄り、美しい街のパノラマを眺めます。市内で最高の撮影スポットの一つです。ドライバーガイドが、街の配置と主な建物を簡単に説明します。',
          },
          {
            type: '宿泊',
            title: 'ホテル・トパーズ（キャンディ）',
            description:
              'ホテル・トパーズ（または同等のホテル）に宿泊。',
            extra: ['朝食と夕食付き', '4つ星ホテル'],
          },
        ],
      },
      {
        title: 'キャンディからエッラへ',
        activities: [
          {
            type: '文化的な訪問',
            title: 'アンブルワワ・タワー',
            description:
              'ガンポラの丘の上にある、複数の宗教が共存する聖地で、生物多様性の複合施設の、アンブルワワ・タワーを訪ねます。白い螺旋状の塔の頂上からは、山々、川、谷の360度の眺めが広がります。仏教、ヒンドゥー教、イスラム教、キリスト教の象徴があり、スリランカの宗教の調和を表しています。',
          },
          {
            type: 'ユネスコ世界遺産',
            title: '紅茶工場の見学',
            description:
              '高原地帯の紅茶工場を訪ね、世界的に有名なセイロンティーが作られる様子を見ます。茶摘みから、萎凋、揉捻、発酵、乾燥、等級分けまでの工程を、ガイドが説明します。見学の後は、山の景色を眺めながら、淹れたてのセイロンティーを楽しめます。産地ならではの高品質な茶葉も購入できます。',
          },
          {
            type: '文化ショー',
            title: 'ランボダの滝',
            description:
              'プッセラワ近くの高原地帯にある、スリランカで最も高く美しい滝の一つ、ランボダの滝に立ち寄ります。茶畑と緑に囲まれ、約109メートルを流れ落ちます。展望台まで短く歩き、写真を撮れます。キャンディとヌワラエリヤの間の、気持ちのよい休憩です。',
          },
          {
            type: '市内観光',
            title: 'ナインアーチブリッジ',
            description:
              'スリランカで最も多く撮影される名所の一つ、エッラのナインアーチブリッジを訪ねます。茶畑とジャングルに囲まれた、植民地時代の鉄道橋で、鉄を使わず石とレンガだけで造られています。景色のよい小道を歩いて展望台へ向かいます。運がよければ、橋を渡る列車を撮影できます。',
          },
          {
            type: '市内観光',
            title: 'エッラの夜の街歩き',
            description:
              '茶畑、なだらかな丘、山の景色に囲まれた、魅力的な高原の町エッラを巡ります。時間に応じて、ナインアーチブリッジ、リトル・アダムスピークの展望台、ラーヴァナの滝を訪ねます。エッラ・ギャップと谷のパノラマが楽しめます。',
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
        title: 'エッラからミリッサへ',
        activities: [
          {
            type: 'エッラの列車の旅',
            title: 'エッラの列車の旅',
            description:
              '世界で最も景色のよい鉄道の旅の一つ、エッラの列車に乗ります。茶畑、霧に包まれた山々、トンネル、滝、素朴な村を抜け、高原地帯の絶景を眺められます。車窓から写真も撮れる、旅のハイライトの一つです。',
          },
          {
            type: 'リトル・アダムスピークの展望台',
            title: 'リトル・アダムスピークの展望台',
            description:
              'エッラの、気軽に登れる景色のよい展望台、リトル・アダムスピークへハイキングします。茶畑の間を抜ける緩やかな道で、頂上まで約30分から45分です。頂上からは、エッラ・ギャップ、山々、谷、茶畑のパノラマが広がります。早朝か夕方は、撮影に特におすすめです。',
          },
          {
            type: 'ラーヴァナ・エッラの滝',
            title: 'ラーヴァナ・エッラの滝',
            description:
              'エッラ近くの道沿いにある、スリランカで最も幅の広い滝の一つ、ラーヴァナ・エッラの滝に立ち寄ります。高さは約25メートルです。地元の伝説では、ラーマーヤナの物語に登場するラーヴァナ王が、シータ姫を近くの洞窟に隠したとされています。',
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
        title: 'ウォーターアクティビティと出発',
        activities: [
          {
            type: '自然と文化の体験',
            title: 'ミリッサのココナッツ・ツリー・ヒル',
            description:
              'スリランカで最も多く撮影される海岸の展望台の一つ、ミリッサのココナッツ・ツリー・ヒルを訪ねます。インド洋のターコイズブルーの海を見下ろす崖に、ココヤシが並びます。日の出や夕日の写真に最適です。',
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
            type: '出発',
            title: '出発の送迎',
          },
        ],
      },
    ],
  },
  zh: {
    title: '7天斯里蘭卡專屬包車之旅｜威爾帕圖、錫吉里耶、康提、艾拉與亞拉',
    description: '7天斯里蘭卡專屬司機包車行程：威爾帕圖野生動物遊、錫吉里耶、康提、艾拉火車、亞拉與海岸。直接預訂，免費報價。',
    duration: '7天',
    persons: '最多20位',
    tourType: '環島行程',
    overview:
      '我們為您規劃夢想中的「天堂之島」斯里蘭卡完美假期。7天6夜的行程不只涵蓋所有知名景點，也安排了Sundown Tours獨有的難得體驗，並讓旅客入住斯里蘭卡優質的4星級飯店，含早餐與晚餐。亞拉野生動物遊、錫吉里耶、艾拉九孔橋、艾拉火車之旅、康提佛牙寺、藍博達瀑布、小亞當峰健行、努沃勒埃利耶、加勒古堡、本托塔河遊船，只是沿途主要景點的一部分。全程搭乘專屬交通工具，共造訪斯里蘭卡10個行政區內的28個景點。',
    includes: PACKAGE_INCLUDES.zh,
    excludes: PACKAGE_EXCLUDES.zh,
    seoIntro:
      '斯里蘭卡7天行程是初訪者的標準路線，而且理由充分。一週之內，您可以從古老的文化三角區，經過雲霧繚繞的茶鄉，來到豹的棲息地與椰影搖曳的南部海岸，不必走回頭路，也不必每晚換飯店。Sundown Tours為想要兼顧廣度與深度的情侶、家庭與小團體設計了這條專屬路線：開頭是威爾帕圖的野生動物，接著是錫吉里耶附近的鄉村生活與大象聚集，再到康提攀登獅子岩並參與佛牙寺儀式，搭乘景觀火車前往艾拉，造訪九孔橋與小亞當峰，進行亞拉國家公園吉普車野生動物遊，最後在離開前參觀聯合國教科文組織認定的加勒古堡，並體驗河流與海龜行程。您的英語司機兼導遊負責導航、掌握時間並提供在地見解，您則乘坐有空調的專屬車輛，里程不限。住宿安排在精選的4星級飯店，含早餐與晚餐，也可依需求調整等級或加入海灘住宿。這不是匆忙的巴士團，每天都兼顧代表性景點與親身參與的體驗，例如阿育吠陀按摩、香料園與文化舞蹈表演，這些是許多業者會略過的內容。',
    highlights: [
      '7天內由專屬司機載您造訪10個行政區的28個精選景點，里程不限',
      '威爾帕圖野生動物遊、錫吉里耶獅子岩、康提佛牙寺與艾拉高地景觀火車',
      '搭乘專屬4x4吉普車，在亞拉國家公園尋找豹與大象',
      '入住精選4星級飯店，含早餐與晚餐',
      'Sundown獨家體驗：村莊烹飪、阿育吠陀養生、皮杜朗加拉日落與馬杜河紅樹林',
    ],
    whoIsFor: '適合初訪斯里蘭卡的旅客、帶青少年的家庭，以及想在一週內體驗文化、野生動物與風景又不想自己開車的情侶。攀登岩石與短程健行需要中等體能，長輩同行時可依需求調整節奏。',
    bestTimeNote: '全年皆可成行，但12月至4月是西海岸與南海岸最乾燥的時期，前往亞拉也最穩定。5月至9月適合文化三角區與東海岸延伸行程，我們也會依季節調整野生動物遊的園區，以配合大象聚集。',
    faq: [
      {
        q: '7天行程包含幾晚飯店住宿？',
        a: '行程包含沿途4星級飯店6晚住宿，含早餐與晚餐。司機兼導遊的住宿與餐食另外包含，門票與午餐由您自行決定。',
      },
      {
        q: '可以調整第1天的威爾帕圖野生動物遊，或把亞拉換成其他園區嗎？',
        a: '可以。野生動物路線會依季節而異，我們可能改用明尼里亞、考杜拉或烏達瓦拉韋，讓您看到大象聚集。預訂時請告訴我們您的優先順序，我們會配合調整園區與車程。',
      },
      {
        q: '艾拉的景觀火車之旅包含在價格內嗎？',
        a: '艾拉著名的火車路段是行程的一部分。火車票費用不含在基本行程價格內，但我們的導遊會為您的團體安排當時最好的車廂等級與時段。',
      },
      {
        q: '錫吉里耶與小亞當峰需要什麼程度的體力？',
        a: '錫吉里耶約有1,000級階梯，部分路段較陡。小亞當峰則是比較輕鬆的45分鐘步行。偏好輕鬆行程的旅客可以改選皮杜朗加拉看日落，不必登上完整的錫吉里耶。',
      },
      {
        q: '要如何直接預訂這個7天斯里蘭卡專屬包車行程？',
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
        title: '威爾帕圖，前往錫吉里耶',
        activities: [
          {
            type: '景觀健行',
            title: '希里瓦杜納村與湖畔探險',
            description:
              '在希里瓦杜納體驗道地的斯里蘭卡鄉村生活。這趟深度村莊之旅讓您走進田野，認識當地的農耕、村莊文化與傳統烹飪方式。先在寧靜的村中散步，經過稻田、菜園與當地人家，再體驗傳統牛車，並搭乘獨木舟划過被自然環繞的湖面。烹飪課程中，您會與當地家庭一起，用新鮮食材與陶鍋在柴火上準備傳統斯里蘭卡料理，認識當地香料、椰子處理與道地烹調技巧，然後享用剛做好的餐點。這項體驗讓您有機會與當地人交流，了解斯里蘭卡的鄉村生活與傳統。',
          },
          {
            type: '景觀健行',
            title: '考杜拉與明尼里亞吉普車野生動物遊',
            description:
              '依野生動物的移動與季節狀況，在考杜拉國家公園或明尼里亞國家公園進行刺激的4x4吉普車野生動物遊。這兩座公園以大批亞洲象聚集聞名，乾季尤其明顯。行程由經驗豐富的當地司機兼導遊陪同，乘坐舒適的吉普車出發。穿越公園的草原、濕地與森林時，您可能遇見象群、鹿、野水牛、鱷魚、猴子與各種鳥類。每年特定時期，遊客還能看到壯觀的「大象大聚集」，數百頭大象在水庫邊集結，是亞洲最令人讚嘆的野生動物盛事之一。這趟野生動物遊讓您安全又難忘地體驗斯里蘭卡的野生動物與自然之美。',
          },
          {
            type: '景觀健行',
            title: '伊西瓦拉帕烏拉阿育吠陀（錫吉里耶）：健康養生時光',
            description:
              '在錫吉里耶及周邊景點走了一整天之後，到錫吉里耶的傳統阿育吠陀中心享受放鬆的養生體驗。療程包含由經驗豐富的治療師以當地藥用草本製成的天然精油，進行傳統斯里蘭卡草本精油按摩，幫助舒緩肌肉緊繃、促進血液循環並全面放鬆。您也會認識阿育吠陀這套斯里蘭卡古老的療癒體系，以及如何運用天然療法調和身心。寧靜的環境讓您在觀光之後得以放鬆、恢復精神。這項體驗為您的文化三角區之旅增添舒緩而道地的養生時刻。',
          },
          {
            type: '景觀健行',
            title: '皮杜朗加拉岩日落',
            description:
              '傍晚攀登皮杜朗加拉岩，欣賞斯里蘭卡最令人屏息的日落景色之一。這塊岩石位於錫吉里耶附近，可從制高點遠眺代表性的錫吉里耶獅子岩與周圍的叢林景觀。攀登約需20至30分鐘，先是石階，接近山頂時有一小段需要手腳並用的岩石路段。司機兼導遊會從旁協助，確保安全舒適。登頂後，您可在夕陽沉入地平線時，欣賞森林、湖泊與遠山的360度景色。這裡是錫吉里耶地區最棒的攝影地點之一，也是平靜結束一天的方式。下山前，您有時間休息、拍照並享受自然之美。',
          },
          {
            type: '住宿',
            title: 'Fresco Water Villa（錫吉里耶）',
            description: '入住Fresco Water Villa（或同等級飯店）。',
            extra: ['含早餐與晚餐'],
          },
        ],
      },
      {
        title: '錫吉里耶，前往康提',
        activities: [
          {
            type: '世界遺產',
            title: '錫吉里耶獅子岩堡壘',
            description:
              '探索代表性的錫吉里耶獅子岩堡壘，這是聯合國教科文組織世界遺產，也是斯里蘭卡最著名的歷史地標之一。這座古老的岩石堡壘由卡沙帕國王於5世紀興建，高出周圍平原近200公尺。參觀從漫步在景觀優美的皇家花園開始，園內有水上花園、噴泉與對稱的步道。登岩途中，您會經過著名的錫吉里耶壁畫、鏡牆與氣勢恢宏的獅爪入口。到了山頂，可以看見古代皇宮的遺跡，並欣賞四周叢林、湖泊與鄉野的遼闊景色。司機兼導遊會為您解說這個非凡景點的迷人歷史、建築與傳說。這項體驗完美結合歷史、冒險與壯麗風景。',
          },
          {
            type: '世界遺產',
            title: '馬塔萊草本與香料園',
            description:
              '參觀馬塔萊的傳統草本與香料園，認識斯里蘭卡舉世聞名的香料與藥用植物。導覽步行中，您會看到肉桂、小豆蔻、胡椒、香草、可可與許多其他香料如何種植與加工。當地導覽員會解說各種草本與阿育吠陀植物在斯里蘭卡烹飪與天然醫療中的保健效用與傳統用法，也會介紹數百年來沿用的草本療法、精油與天然療法。您還能觀看草本產品的簡短示範，並品嘗現泡的香料茶。這次參觀讓您在知識與文化上深入了解斯里蘭卡豐富的香料傳統。',
          },
          {
            type: '世界遺產',
            title: '天然寶石與寶石學博物館',
            description:
              '到康提的天然寶石與寶石學博物館，欣賞斯里蘭卡珍貴寶石之美。旅客可以參觀珍稀寶石的精彩收藏，了解斯里蘭卡寶石產業的歷史，並看見寶石如何開採、切割與拋光。博物館提供知識與文化兼具的體驗，展現舉世聞名的錫蘭寶石背後的工藝與傳承。',
          },
          {
            type: '世界遺產',
            title: '康提佛牙寺',
            description:
              '參觀康提佛牙寺，這是世界上最神聖的佛教聖地之一，也是聯合國教科文組織世界遺產。這座歷史悠久的寺廟供奉著佛陀的聖牙舍利，是佛教徒重要的朝聖地。參觀時，您可以漫步坐落於康提湖畔的美麗寺院建築群，欣賞傳統康提建築、金色屋頂、精緻的木雕，以及裝飾各殿堂的細緻壁畫。若遇到禮佛時段（普迦儀式），旅客會看到當地信眾進行的傳統擊鼓與虔誠儀式。司機兼導遊會為您解說寺廟的宗教與歷史意義，以及它在斯里蘭卡文化遺產中的地位。這項體驗讓您深入了解斯里蘭卡豐富的佛教傳統，具有文化與心靈上的意義。',
          },
          {
            type: '世界遺產',
            title: '康提湖俱樂部文化表演',
            description:
              '在康提湖俱樂部文化表演中度過傳統斯里蘭卡文化之夜。這場精彩的演出呈現世代相傳的康提舞蹈、音樂與傳統儀式。表演有色彩繽紛的服裝、充滿活力的鼓樂，以及來自斯里蘭卡各地的多種傳統舞蹈。精彩亮點包括康提韋斯舞者、面具舞、踩火與驚險的火焰表演。旅客在康提湖附近舒適的室內場地，聆聽傳統斯里蘭卡鼓的節奏，欣賞令人驚嘆的雜技與文化展演。這場表演為您在康提的一天畫下完美的文化句點，讓您認識島上的藝術傳統與民間故事。',
          },
          {
            type: '世界遺產',
            title: '康提觀景台',
            description:
              '停靠康提觀景台，欣賞美麗康提市的全景。觀景台位於俯瞰康提湖與佛牙寺的山丘上，是市內最佳的拍照地點之一。從山頂可以欣賞起伏的山丘、蒼翠的綠意，以及位於康提中心的寧靜湖泊。司機兼導遊會簡單介紹城市格局，並指出從觀景台能看到的重要地標。這短暫的停留讓您拍下難忘的照片，領略斯里蘭卡文化古都的自然之美。',
          },
          {
            type: '住宿',
            title: 'Hotel Topaz（康提）',
            description: '入住Hotel Topaz（或同等級飯店）。',
            extra: ['含早餐與晚餐', '4星級飯店'],
          },
        ],
      },
      {
        title: '康提，前往艾拉',
        activities: [
          {
            type: '文化參訪',
            title: '安布盧瓦瓦塔',
            description:
              '參觀甘波拉的安布盧瓦瓦塔，這是位於山頂的獨特多宗教聖地與生物多樣性園區，擁有360度的壯麗景色。參觀重點是螺旋狀的白色高塔，可環視周圍的群山、河流與山谷。旅客可以沿著狹窄的螺旋樓梯爬上塔頂，體驗刺激又難忘的冒險。從塔頂望出去，中部高地的景色壯麗，遠山連綿，綠意盎然。安布盧瓦瓦園區也設有佛教、印度教、伊斯蘭教與基督教的象徵，反映斯里蘭卡的宗教和諧。這個景點兼具輕度冒險、風景之美與文化內涵。',
          },
          {
            type: '世界遺產',
            title: '參觀茶廠',
            description:
              '參觀位於斯里蘭卡風景秀麗高地的茶廠。這間營運中的茶廠讓您深入了解舉世聞名的錫蘭茶如何製成。導覽過程中，旅客將學到完整的製茶流程，從茶園採摘新鮮茶葉，到萎凋、揉捻、發酵、乾燥與分級。導覽員也會解說紅茶、綠茶與白茶等不同茶類的差異。導覽後，您可以品嘗一杯現泡的純正錫蘭茶，同時欣賞茶廠四周的美麗山景，也有機會直接向產地購買優質茶葉。這個停留點讓您在斯里蘭卡茶鄉獲得知識與風景兼具的體驗。',
          },
          {
            type: '文化表演',
            title: '藍博達瀑布',
            description:
              '停靠藍博達瀑布，這是斯里蘭卡最高也最美的瀑布之一，位於普塞拉瓦附近風景秀麗的高地。瀑布周圍是蒼翠綠意與茶園，約109公尺的落差傾瀉而下，形成壯觀的自然景象。旅客可以短程步行到觀景點欣賞瀑布並拍照留念。涼爽的山區氣候與寧靜環境，讓這裡成為穿越中部高地途中令人神清氣爽的一站。司機兼導遊會介紹周邊地區，並留給您時間放鬆、享受自然，之後再繼續行程。這一站是康提與努沃勒埃利耶之間的絕佳風景休息點。',
          },
          {
            type: '城市導覽',
            title: '九孔橋',
            description:
              '參觀艾拉的代表性景點九孔橋，這是斯里蘭卡最常被拍攝的地標之一。這座殖民時期的壯觀鐵路橋完全以石頭與磚塊建成，沒有使用鋼材，四周是蒼翠的茶園與茂密叢林。旅客沿著風景優美的小徑短程步行即可到達觀景點。若時間配合，您或許能看到火車駛過橋面，這是難忘又如畫的一刻，非常適合拍照。從觀景區可欣賞橫跨山谷的美麗拱門，以及橋樑周圍寧靜的高地風光。這一站有絕佳的拍照機會，也能體驗艾拉最著名的景點之一。',
          },
          {
            type: '城市導覽',
            title: '艾拉夜間城市導覽',
            description:
              '欣賞艾拉的風景城市導覽，艾拉是斯里蘭卡高地最迷人的小鎮之一。四周是蒼翠的茶園、起伏的山丘與令人屏息的山景，自然與放鬆兼具。行程中，旅客會造訪知名景點，包括著名的九孔橋、小亞當峰觀景點，以及羅波那瀑布（視時間而定）。您可以欣賞艾拉隘口與周圍山谷的全景，感受這座山城的寧靜氣氛。這趟導覽有絕佳的攝影機會與輕度冒險體驗，讓艾拉成為高地之旅的亮點之一。',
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
        title: '艾拉，前往米瑞莎',
        activities: [
          {
            type: '艾拉火車之旅',
            title: '艾拉火車之旅',
            description:
              '旅客將體驗著名的艾拉火車之旅，這是世界上最具風景的鐵路旅程之一。沿途經過蒼翠的茶園、雲霧繚繞的山巒、隧道、瀑布與如畫的村莊，欣賞斯里蘭卡高地令人屏息的景色。旅客可以放鬆心情欣賞壯麗風景，並在火車上拍下難忘的照片。這段具代表性的鐵路旅程讓您體驗當地文化、絕美的自然景觀，以及斯里蘭卡歷史鐵路系統的魅力，是行程的亮點之一。',
          },
          {
            type: '小亞當峰觀景點',
            title: '小亞當峰觀景點',
            description:
              '健行前往艾拉的小亞當峰，這是斯里蘭卡高地最值得一去、也最容易抵達的觀景點之一。這段輕鬆的步道穿過蒼翠的茶園與風景優美的小徑，沿途景色令人屏息。健行適合大多數體能程度，登頂通常約需30至45分鐘。山頂上，旅客可以欣賞艾拉隘口、周圍群山、山谷與起伏茶園的全景。這項體驗結合輕度冒險與壯麗自然風光，是造訪艾拉的亮點之一，也是絕佳的攝影地點，尤其是清晨或傍晚。',
          },
          {
            type: '羅波那艾拉瀑布',
            title: '羅波那艾拉瀑布',
            description:
              '停靠羅波那艾拉瀑布，這是斯里蘭卡最寬闊、最壯觀的瀑布之一，位於艾拉附近的風景公路旁。瀑布周圍是蒼翠綠意與壯觀的岩層，從約25公尺的高度傾瀉而下。根據當地傳說，這座瀑布與古老的《羅摩衍那》故事有關，相傳羅波那王曾把悉多公主藏在附近的洞穴裡。司機兼導遊會簡單說明這一帶的文化與歷史意義。旅客可以呼吸清新的山間空氣、拍照留念，並欣賞這個高地熱門景點的自然之美。這一站讓您在艾拉之旅中輕鬆休息並欣賞風景。',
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
        title: '水上活動與離境',
        activities: [
          {
            type: '自然與文化體驗',
            title: '米瑞莎椰子樹山',
            description:
              '參觀米瑞莎的代表性景點椰子樹山，這是斯里蘭卡最常被拍攝的海岸觀景點之一。它位於俯瞰印度洋碧藍海水的懸崖上，一排高聳的椰子樹讓這裡成為如畫的熱帶風景。您可以欣賞遼闊的海景，拍下壯麗的日出或日落照片，體驗讓椰子樹山成為斯里蘭卡南部海岸必訪景點的自然之美。',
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
            type: '離境',
            title: '離境接送',
          },
        ],
      },
    ],
  },
};
