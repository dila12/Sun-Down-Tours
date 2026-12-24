import type { TourContent } from './localize';
import { PACKAGE_EXCLUDES, PACKAGE_INCLUDES } from './package-inclusions';

/**
 * 10 day Sri Lanka round tour (id: tour10).
 * English is the full BaseTour; locale overlays are authored separately.
 */
export const TOUR10: TourContent = {
  en: {
    altPlan: {
      labels: [
        'Plan A: Wilpattu, Sigiriya, Kandy, Ella, Mirissa, Kalutara',
        'Plan B: Anuradhapura, Polonnaruwa, Kandy, Ella, Yala, Kalutara, Colombo',
      ],
      note: 'Choose your route. Both plans are 10 days and the price is the same.',
      itinerary: [
        {
          day: 1,
          title: 'Airport, Anuradhapura, Sigiriya',
          activities: [
            {
              type: 'Transfer',
              title: {
                title: 'Airport Pickup and Drive to Anuradhapura',
                icon: 'fa-plane-arrival',
                color: '#2c3e50',
              },
              description: 'Meet your English speaking driver at Bandaranaike International Airport and travel north to Anuradhapura in your private air conditioned vehicle.',
            },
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
              type: 'Culture',
              title: { title: 'Isurumuniya Temple', icon: 'fa-vihara', color: '#8e5b2d' },
              description: 'Visit the ancient rock temple of Isurumuniya, known for its carved stone figures, and see the Samadhi Buddha Statue and Jetavanaramaya stupa in the sacred city. Then drive on to Sigiriya.',
            },
            {
              type: 'Accommodation',
              title: { title: 'Kassapa Lions Rock, 4 star hotel', icon: 'fa-hotel', color: '#16a085' },
              description: 'Overnight stay at Kassapa Lions Rock, 4 star hotel (or similar). Half board basis.',
              image: 'assets/img/5daysTours/c.jpg',
              extra: ['Breakfast and Dinner Included'],
            },
          ],
        },
        {
          day: 2,
          title: 'Sigiriya, Polonnaruwa',
          activities: [
            {
              type: 'Village Experience',
              title: { title: 'Hiriwadunna Village Tour', icon: 'fa-leaf', color: '#27ae60' },
              description: 'Experience authentic rural Sri Lankan village life.',
              image: 'assets/img/5daysTours/36.jpg',
            },
            {
              type: 'Culture',
              title: { title: 'Polonnaruwa Ancient City', icon: 'fa-landmark', color: '#c0392b' },
              description: 'Explore the UNESCO listed ancient capital: the Royal Palace of King Parakramabahu, the Vatadage, Gal Vihara Buddha statues, Rankoth Vehera and Kiri Vehera.',
            },
            {
              type: 'Safari',
              title: {
                title: 'Minneriya, Kaudulla or Hurulu Eco Park Jeep Safari',
                icon: 'fa-paw',
                color: '#27ae60',
              },
              description: 'Take a 4x4 jeep safari in Minneriya, Kaudulla or Hurulu Eco Park, whichever has the best elephant gathering that day. Sightings cannot be guaranteed.',
              image: 'assets/img/5daysTours/37.jpg',
            },
            {
              type: 'Accommodation',
              title: { title: 'Kassapa Lions Rock, 4 star hotel', icon: 'fa-hotel', color: '#16a085' },
              description: 'Overnight stay at Kassapa Lions Rock, 4 star hotel (or similar). Half board basis.',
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
              type: 'Culture',
              title: { title: 'Sigiriya Lion Rock Climb', icon: 'fa-mountain', color: '#c0392b' },
              description: 'Climb the UNESCO listed Sigiriya Rock Fortress. Walk through the water gardens, see the frescoes and pass the Lion’s Paw before reaching the summit. Allow about 3 hours.',
              image: 'assets/img/5daysTours/42.jpg',
            },
            {
              type: 'Culture',
              title: { title: 'Dambulla Cave Temple', icon: 'fa-vihara', color: '#d35400' },
              description: 'Visit the UNESCO listed Dambulla Cave Temple with its painted ceilings and many Buddha statues, on the way to Kandy.',
            },
            {
              type: 'Culture',
              title: { title: 'Matale Spice Garden', icon: 'fa-seedling', color: '#c0392b' },
              description: 'Stop at a Matale spice garden to learn about cinnamon, cardamom, pepper and cloves, and how Sri Lankan cooking uses them. Allow about 1 hour.',
              image: 'assets/img/5daysTours/kt2ugiesd68bdog5kdab.jpg',
            },
            {
              type: 'UNESCO Site',
              title: {
                title: 'Temple of the Sacred Tooth Relic',
                icon: 'fa-place-of-worship',
                color: '#2980b9',
              },
              description: 'Visit Sri Lanka’s most sacred Buddhist temple in Kandy.',
              image: 'assets/img/5daysTours/14.jpg',
            },
            {
              type: 'Culture',
              title: { title: 'Kandy Cultural Dance Show', icon: 'fa-music', color: '#c72943' },
              description: 'Enjoy an evening of traditional Kandyan dancing, drumming and colourful costumes. The show lasts about 1 hour.',
              image: 'assets/img/5daysTours/fifyrnqt5tvouhpgh6kk.jpg',
            },
            {
              type: 'Nature',
              title: { title: 'Kandy View Point', icon: 'fa-camera', color: '#967b06' },
              description: 'Stop at the Kandy View Point for wide views over the city, the green hills and Kandy Lake, then check in to your hotel.',
              image: 'assets/img/5daysTours/476465443_947365727374414_5703532547629723678_n.jpg',
            },
            {
              type: 'Accommodation',
              title: { title: 'Thilanka Hotel Kandy, 4 star hotel', icon: 'fa-hotel', color: '#16a085' },
              description: 'Overnight stay at Thilanka Hotel Kandy, 4 star hotel (or similar). Half board basis.',
              image: 'assets/img/5daysTours/25.jpg',
              extra: ['Breakfast and Dinner Included'],
            },
          ],
        },
        {
          day: 4,
          title: 'Kandy to Nuwara Eliya',
          activities: [
            {
              type: 'Cultural Visit',
              title: { title: 'Ambuluwawa Tower', icon: 'fa-hotel', color: '#b6d6b6' },
              description: 'Visit Ambuluwawa Tower in Gampola, a unique multi religious sanctuary and biodiversity complex located on a hilltop with stunning 360 degree views. The highlight of this visit is the spiral white tower, which offers breathtaking panoramic views of the surrounding mountains, rivers, and valleys. Travelers can climb the narrow spiral staircase to the top of the tower for an adventurous and memorable experience. From the summit, enjoy spectacular views of the central highlands, including distant mountain ranges and lush greenery. The Ambuluwawa complex also features symbols representing Buddhism, Hinduism, Islam, and Christianity, reflecting Sri Lanka’s religious harmony. This stop offers a combination of light adventure, scenic beauty, and cultural insight.',
              image: 'assets/img/5daysTours/12.jpg',
            },
            {
              type: 'Culture',
              title: { title: 'Gem Museum Visit', icon: 'fa-gem', color: '#17777a' },
              description: 'Learn about Sri Lanka’s famous sapphires and other gemstones, from mining to cutting and jewellery making. Any purchase is optional. Allow about 1 hour.',
              image: 'assets/img/5daysTours/47.jpg',
            },
            {
              type: 'Nature',
              title: { title: 'Ramboda Waterfall', icon: 'fa-water', color: '#1a64a1' },
              description: 'Stop at Ramboda Falls, one of the tallest waterfalls in Sri Lanka, set in green hills. Enjoy lunch with mountain views nearby.',
              image: 'assets/img/5daysTours/27.jpg',
            },
            {
              type: 'Nature',
              title: { title: 'Tea Plantation and Factory Visit', icon: 'fa-seedling', color: '#2980b9' },
              description: 'Walk through green tea estates, see how Ceylon tea is made and enjoy a fresh cup, subject to factory availability. Then continue to Nuwara Eliya, known as Little England.',
              image: 'assets/img/5daysTours/28.png',
            },
            {
              type: 'Accommodation',
              title: {
                title: 'Oak Ray Summer Hill Breeze Hotel, 4 star hotel',
                icon: 'fa-hotel',
                color: '#16a085',
              },
              description: 'Overnight stay at Oak Ray Summer Hill Breeze Hotel, 4 star hotel (or similar). Half board basis.',
              extra: ['Breakfast and Dinner Included'],
            },
          ],
        },
        {
          day: 5,
          title: 'Nuwara Eliya to Ella',
          activities: [
            {
              type: 'Train Ride',
              title: { title: 'Scenic Train Ride, Nanu Oya to Ella', icon: 'fa-train', color: '#33138b' },
              description: 'After breakfast, transfer to Nanu Oya station and ride the famous hill country train to Ella (about 3 hours) past tea estates, tunnels and villages. We include this ride free of charge, subject to ticket availability and confirmation. Your driver meets you at Ella station.',
              image: 'assets/img/5daysTours/6.jpg',
            },
            {
              type: 'Culture',
              title: { title: 'Nine Arch Bridge', icon: 'fa-mountain', color: '#bdcf16' },
              description: 'Visit the Nine Arch Bridge, a colonial era railway bridge surrounded by tea hills and jungle. Take a scenic walk and photos.',
              image: 'assets/img/5daysTours/beqnuxidbmckapjcag2m.jpg',
            },
            {
              type: 'Scenic Hike',
              title: { title: 'Little Adam’s Peak', icon: 'fa-mountain', color: '#079e78' },
              description: 'Take an easy hike through tea plantations to Little Adam’s Peak for wide views of the Ella hills. It depends on the weather and daylight.',
              image: 'assets/img/5daysTours/9.jpg',
            },
            {
              type: 'Adventure',
              title: { title: 'Flying Ravana Zipline (Optional)', icon: 'fa-bolt', color: '#e67e22' },
              description: 'Soar above the green valleys of Ella on the Flying Ravana Zipline, an optional adventure for guests who want a little extra thrill. The zipline ticket is paid locally if you choose to join.',
            },
            {
              type: 'City Tour',
              title: { title: 'Ella Night City Tour', icon: 'fa-city', color: '#bdcf16' },
              description: 'Enjoy a scenic city tour of Ella, one of Sri Lanka’s most charming hill country towns. Surrounded by lush tea plantations, rolling hills, and breathtaking mountain views, Ella offers a perfect combination of nature and relaxation. During the tour, travelers will visit popular attractions such as the famous Nine Arch Bridge, Little Adam’s Peak viewpoint, and Ravana Falls (depending on time availability). Enjoy panoramic views of the Ella Gap and the surrounding valleys while experiencing the peaceful atmosphere of this mountain town. The tour provides excellent photography opportunities and light adventure experiences, making Ella one of the highlights of the hill country journey.',
              image: 'assets/img/5daysTours/493941167_1168713261935959_7694929961337031118_n.jpg',
            },
            {
              type: 'Accommodation',
              title: { title: 'La Ella Breeze Hotel, 5 star hotel', icon: 'fa-hotel', color: '#16a085' },
              description: 'Overnight stay at La Ella Breeze Hotel, 5 star hotel (or similar). Half board basis.',
              image: 'assets/img/5daysTours/DJI_20240418061903_0457_D.png',
              extra: ['Breakfast and Dinner Included'],
            },
          ],
        },
        {
          day: 6,
          title: 'Ella, Yala, Mirissa',
          activities: [
            {
              type: 'Nature',
              title: { title: 'Ravana Falls', icon: 'fa-water', color: '#3498db' },
              description: 'After breakfast in Ella, stop at Ravana Falls to see the water cascade down the rocks and take photos, then drive south towards Yala.',
              image: 'assets/img/7dayschange/zauxzn86ulp9ddnrzlvw.jpg',
            },
            {
              type: 'Safari',
              title: { title: 'Yala National Park Jeep Safari', icon: 'fa-paw', color: '#27ae60' },
              description: 'After lunch near Yala, join a 3 to 4 hour 4x4 jeep safari to look for leopards, elephants, crocodiles, deer and birds. Sightings cannot be guaranteed. Afterwards drive 2 to 3 hours to the south coast.',
              image: 'assets/img/5daysTours/xj7qybc2bk5bwnxdkubp.jpg',
            },
            {
              type: 'Accommodation',
              title: {
                title: 'Randiya Sea View Hotel Mirissa, 4 star hotel',
                icon: 'fa-hotel',
                color: '#16a085',
              },
              description: 'Overnight stay at Randiya Sea View Hotel Mirissa, a 4 star hotel (or similar). Half board basis.',
              extra: ['Hotel 4 stars (Premium)', 'Private bathroom', 'Breakfast', 'Dinner Included'],
            },
          ],
        },
        {
          day: 7,
          title: 'Mirissa to Kalutara',
          activities: [
            {
              type: 'Nature',
              title: { title: 'Mirissa Whale Watching', icon: 'fa-water', color: '#3498db' },
              description: 'Board an early morning whale watching boat in Mirissa (around 6:00 AM) and look out for blue whales, sperm whales and dolphins on the Indian Ocean. Sightings cannot be guaranteed.',
              image: 'assets/img/5daysTours/Mirissa-Whale-Watching-1.jpg',
            },
            {
              type: 'Culture',
              title: { title: 'Galle Fort', icon: 'fa-chess-rook', color: '#2980b9' },
              description: 'Walk the ramparts and streets of the UNESCO listed Dutch Fort in Galle, with its lighthouse, old churches and sea views.',
              image: 'assets/img/onedayTour/Galle/3.jpg',
            },
            {
              type: 'Boat Safari',
              title: { title: 'Madu River Boat Safari', icon: 'fa-ship', color: '#16a085' },
              description: 'Experience a scenic boat safari through the mangrove forests and small islands of the Madu River. Visit traditional cinnamon plantations and explore one of Sri Lanka’s most beautiful wetland ecosystems.',
              image: 'assets/img/5daysTours/32.jpg',
            },
            {
              type: 'Nature',
              title: { title: 'Kosgoda Sea Turtle Conservation Centre', icon: 'fa-water', color: '#27ae60' },
              description: 'Visit the Kosgoda sea turtle conservation centre to see turtles of different ages and learn how eggs are protected.',
              image: 'assets/img/5daysTours/31.jpg',
            },
            {
              type: 'Accommodation',
              title: {
                title: 'Mermaid Hotel or Club Waskaduwa (or similar), half board',
                icon: 'fa-hotel',
                color: '#16a085',
              },
              description: 'Overnight stay in Mermaid Hotel or Club Waskaduwa (or similar), half board.',
              image: 'assets/img/5daysTours/46.jpg',
              extra: ['Hotel 4 stars (Premium)', 'Private bathroom', 'Breakfast', 'Dinner Included'],
            },
          ],
        },
        {
          day: 8,
          title: 'Kalutara Boat Fishing and Beach',
          activities: [
            {
              type: 'Nature',
              title: { title: 'Kalutara Boat Fishing (Optional)', icon: 'fa-ship', color: '#16a085' },
              description: 'On request, join a morning boat fishing trip with local fishermen from Kalutara. If you prefer, spend the day relaxing at your beach hotel.',
            },
            {
              type: 'Nature',
              title: { title: 'Beach Stay', icon: 'fa-umbrella-beach', color: '#f39c12' },
              description: 'Relax on the beach, swim or enjoy the hotel facilities. There is no fixed programme, so you can rest at your own pace.',
              image: 'assets/img/5daysTours/46.jpg',
            },
            {
              type: 'Accommodation',
              title: {
                title: 'Mermaid Hotel or Club Waskaduwa (or similar), half board',
                icon: 'fa-hotel',
                color: '#16a085',
              },
              description: 'Overnight stay in Mermaid Hotel or Club Waskaduwa (or similar), half board.',
              image: 'assets/img/5daysTours/46.jpg',
              extra: ['Hotel 4 stars (Premium)', 'Private bathroom', 'Breakfast', 'Dinner Included'],
            },
          ],
        },
        {
          day: 9,
          title: 'Kalutara Beach Stay',
          activities: [
            {
              type: 'Nature',
              title: { title: 'Beach Stay', icon: 'fa-umbrella-beach', color: '#f39c12' },
              description: 'Relax on the beach, swim or enjoy the hotel facilities. There is no fixed programme, so you can rest at your own pace.',
              image: 'assets/img/5daysTours/46.jpg',
            },
            {
              type: 'Accommodation',
              title: {
                title: 'Mermaid Hotel or Club Waskaduwa (or similar), half board',
                icon: 'fa-hotel',
                color: '#16a085',
              },
              description: 'Overnight stay in Mermaid Hotel or Club Waskaduwa (or similar), half board.',
              image: 'assets/img/5daysTours/46.jpg',
              extra: ['Hotel 4 stars (Premium)', 'Private bathroom', 'Breakfast', 'Dinner Included'],
            },
          ],
        },
        {
          day: 10,
          title: 'Colombo and Departure',
          activities: [
            {
              type: 'Guided tour',
              title: { title: 'Independence Memorial Hall', icon: 'fa-landmark', color: '#A9A9A9' },
              description: 'Independence Square in Colombo is a historic landmark built to commemorate Sri Lanka’s independence, featuring grand colonial architecture, lush gardens, and a peaceful atmosphere for visitors.',
              image: 'assets/img/5daysTours/fsrleaf7977wcxityzu8.jpg',
            },
            {
              type: 'Guided tour',
              title: { title: 'Gangaramaya Temple', icon: 'fa-landmark', color: '#FFD700' },
              description: 'Gangaramaya Temple in Colombo is a beautiful Buddhist temple blending Sri Lankan, Thai, and Chinese architecture, featuring statues, relics, and a serene lakeside setting.',
              image: 'assets/img/5daysTours/fn10nlk7fc0dzyawswa5.jpg',
            },
            {
              type: 'Guided tour',
              title: { title: 'Galle Face Green', icon: 'fa-park', color: '#32CD32' },
              description: 'Galle Face Green in Colombo is a scenic oceanfront promenade, perfect for relaxing walks, stunning sunsets, and enjoying street food, offering a lively atmosphere by the Indian Ocean.',
              image: 'assets/img/5daysTours/qu0e7cjpkcfhfds1zeem.jpg',
            },
            {
              type: 'Culture',
              title: { title: 'Colombo Lotus Tower', icon: 'fa-city', color: '#8e44ad' },
              description: 'See the Colombo Lotus Tower, the tallest tower in South Asia, and enjoy views over the city and the coast.',
            },
            {
              type: 'Guided tour',
              title: { title: 'Red Mosque (Jami Ul Alfar Mosque)', icon: 'fa-mosque', color: '#FF0000' },
              description: 'Jami Ul Alfar Mosque, or the Red Mosque in Colombo, is an iconic landmark with striking red and white architecture, offering a glimpse into Sri Lanka’s rich Islamic heritage.',
              image: 'assets/img/5daysTours/owzua0jhk0zazg9d8hcn.jpg',
            },
            {
              type: 'Departure',
              title: { title: 'Airport Drop', icon: 'fa-plane', color: '#2c3e50' },
              description: 'Private transfer from Colombo to Bandaranaike International Airport for your flight home. We plan the timing around your flight.',
            },
          ],
        },
      ],
    },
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
            description: 'Explore Sri Lanka’s largest national park on a 5 hour 4x4 jeep safari. Spot leopards, sloth bears, elephants, deer, crocodiles and diverse birdlife.',
            image: 'assets/img/5daysTours/37.jpg',
          },
          {
            type: 'Accommodation',
            title: {
              title: 'Thimbiri Wewa Resort Wilpattu or Eagle Wilpattu Resort or Silimir Hotel, 4 star hotel',
              icon: 'fa-hotel',
              color: '#16a085',
            },
            description: 'Overnight stay at Thimbiri Wewa Resort Wilpattu or Eagle Wilpattu Resort or Silimir Hotel, 4 star hotel (or similar). half board basis.',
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
            title: { title: 'Kassapa Lions Rock, 4 star hotel', icon: 'fa-hotel', color: '#16a085' },
            description: 'Overnight stay at Kassapa Lions Rock, 4 star hotel (or similar).',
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
            title: { title: 'Kassapa Lions Rock, 4 star hotel', icon: 'fa-hotel', color: '#16a085' },
            description: 'Overnight stay at Kassapa Lions Rock, 4 star hotel (or similar).',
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
            title: {
              title: 'Temple of the Sacred Tooth Relic',
              icon: 'fa-place-of-worship',
              color: '#2980b9',
            },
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
            title: { title: 'Thilanka Hotel Kandy, 4 star hotel', icon: 'fa-hotel', color: '#16a085' },
            description: 'Overnight stay at Thilanka Hotel Kandy, 4 star hotel (or similar) in Kandy. half board basis.',
            image: 'assets/img/5daysTours/25.jpg',
            extra: ['Hotel 4 stars (Premium)', 'Private bathroom', 'Breakfast', 'Dinner Included'],
          },
        ],
      },
      {
        day: 5,
        title: 'Kandy, Nuwara Eliya',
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
            title: {
              title: 'Oak Ray Summer Hill Breeze Hotel (4 star) or Oak Ray Misty Hills (5 star)',
              icon: 'fa-hotel',
              color: '#16a085',
            },
            description: 'Overnight stay at Oak Ray Summer Hill Breeze Hotel, a 4 star hotel, or Oak Ray Misty Hills, a 5 star hotel (or similar), in Nuwara Eliya. Half board basis.',
            extra: ['Hotel 4 / 5 stars (Premium)', 'Private bathroom', 'Breakfast', 'Dinner Included'],
          },
        ],
      },
      {
        day: 6,
        title: 'Nuwara Eliya, Ella',
        activities: [
          {
            type: 'Ella Train Ride',
            title: { title: 'Scenic Train Ride, Nanu Oya to Ella', icon: 'fa-train', color: '#33138b' },
            description: 'Travelers will experience the famous Ella train ride, one of the most scenic railway journeys in the world. The journey passes through lush tea plantations, misty mountains, tunnels, waterfalls, and picturesque villages, offering breathtaking views of Sri Lanka’s hill country. Guests can relax and enjoy the spectacular landscapes while capturing memorable photos from the train. This iconic rail journey provides a unique opportunity to experience local culture, stunning natural beauty, and the charm of Sri Lanka’s historic railway system, making it one of the highlights of the tour.',
            image: 'assets/img/5daysTours/6.jpg',
          },
          {
            type: 'Landmark',
            title: { title: 'Nine Arch Bridge', icon: 'fa-bridge', color: '#A9A9A9' },
            description: 'Visit the famous colonial era railway bridge.',
            image: 'assets/img/5daysTours/3.jpeg',
          },
          {
            type: 'Adventure',
            title: { title: 'Flying Ravana Zipline (Optional)', icon: 'fa-bolt', color: '#e67e22' },
            description: 'Soar above the green valleys of Ella on the Flying Ravana Zipline, an optional adventure for guests who want a little extra thrill. The zipline ticket is paid locally if you choose to join.',
          },
          {
            type: 'City Tour',
            title: { title: 'Ella Night City Tour', icon: 'fa-city', color: '#bdcf16' },
            description: 'Enjoy a scenic city tour of Ella, one of Sri Lanka’s most charming hill country towns. Surrounded by lush tea plantations, rolling hills, and breathtaking mountain views, Ella offers a perfect combination of nature and relaxation. During the tour, travelers will visit popular attractions such as the famous Nine Arch Bridge, Little Adam’s Peak viewpoint, and Ravana Falls (depending on time availability). Enjoy panoramic views of the Ella Gap and the surrounding valleys while experiencing the peaceful atmosphere of this mountain town. The tour provides excellent photography opportunities and light adventure experiences, making Ella one of the highlights of the hill country journey.',
            image: 'assets/img/5daysTours/493941167_1168713261935959_7694929961337031118_n.jpg',
          },
          {
            type: 'Accommodation',
            title: { title: 'La Ella Breeze Hotel, 5 star hotel', icon: 'fa-hotel', color: '#16a085' },
            description: 'Overnight stay at La Ella Breeze Hotel, a 5 star hotel (or similar), in Ella. Half board basis.',
            image: 'assets/img/5daysTours/DJI_20240418061903_0457_D.png',
            extra: ['Hotel 5 stars (Premium)', 'Private bathroom', 'Breakfast', 'Dinner Included'],
          },
        ],
      },
      {
        day: 7,
        title: 'Ella, Mirissa',
        activities: [
          {
            type: 'Little Adam’s Peak View Point',
            title: { title: 'Little Adam’s Peak View Point', icon: 'fa-mountain', color: '#079e78' },
            description: 'Hike to Little Adam’s Peak in Ella for one of the most rewarding and easily accessible viewpoints in Sri Lanka’s hill country. This gentle trek takes you through lush tea plantations and scenic pathways with breathtaking views along the way. The hike is suitable for most fitness levels and typically takes about 30 to 45 minutes to reach the summit. At the top, travelers can enjoy panoramic views of the Ella Gap, surrounding mountains, valleys, and rolling tea estates. This experience offers a perfect mix of light adventure and stunning natural scenery, making it one of the highlights of visiting Ella. It is also an excellent location for photography, especially during early morning or late afternoon.',
            image: 'assets/img/5daysTours/9.jpg',
          },
          {
            type: 'Ravana Ella Falls',
            title: { title: 'Ravana Ella Falls', icon: 'fa-water', color: '#3498db' },
            description: 'Stop at Ravana Ella Falls, one of the widest and most impressive waterfalls in Sri Lanka, located along the scenic road near Ella. Surrounded by lush greenery and dramatic rock formations, this beautiful waterfall cascades down from a height of approximately 25 meters. According to local legend, the falls are connected to the ancient Ramayana story, where King Ravana is believed to have hidden Princess Sita in nearby caves. Your guide/driver will briefly explain the cultural and historical significance of the area. Travelers can enjoy the refreshing mountain air, take memorable photographs, and admire the natural beauty of this popular hill country attraction. This stop offers a relaxing and scenic break during your journey through Ella.',
            image: 'assets/img/7dayschange/zauxzn86ulp9ddnrzlvw.jpg',
          },
          {
            type: 'Beach Visit',
            title: { title: 'Mirissa Beach', icon: 'fa-umbrella-beach', color: '#f39c12' },
            description: 'Relax at Mirissa Beach or enjoy optional whale watching and coastal views.',
            image: 'assets/img/5daysTours/21.jpg',
          },
          {
            type: 'Accommodation',
            title: {
              title: 'Randiya Sea View Hotel Mirissa, 4 star hotel',
              icon: 'fa-hotel',
              color: '#16a085',
            },
            description: 'Overnight stay at Randiya Sea View Hotel Mirissa, a 4 star hotel (or similar). Half board basis.',
            extra: ['Hotel 4 stars (Premium)', 'Private bathroom', 'Breakfast', 'Dinner Included'],
          },
        ],
      },
      {
        day: 8,
        title: 'Mirissa Beach',
        activities: [
          {
            type: 'Beach Visit',
            title: { title: 'Mirissa Beach', icon: 'fa-umbrella-beach', color: '#f39c12' },
            description: 'Relax at Mirissa Beach or enjoy optional whale watching and coastal views.',
            image: 'assets/img/5daysTours/21.jpg',
          },
          {
            type: 'Accommodation',
            title: {
              title: 'Randiya Sea View Hotel Mirissa, 4 star hotel',
              icon: 'fa-hotel',
              color: '#16a085',
            },
            description: 'Overnight stay at Randiya Sea View Hotel Mirissa, a 4 star hotel (or similar). Half board basis.',
            extra: ['Hotel 4 stars (Premium)', 'Private bathroom', 'Breakfast', 'Dinner Included'],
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
            description: 'Peraliya Tsunami Memorial honors the victims of the 2004 tsunami, featuring a towering Buddha statue as a symbol of peace and remembrance near the site of Sri Lanka’s worst tsunami disaster.',
            image: 'assets/img/7daystour/lf8xpxoe67nlur3zr3da.jpg',
          },
          {
            type: 'Wildlife Conservation',
            title: { title: 'Koggala Turtle Hatchery Visit', icon: 'fa-water', color: '#27ae60' },
            description: 'Visit the Koggala Turtle Hatchery and Conservation Center where endangered sea turtles are protected and rehabilitated. Learn about Sri Lanka’s marine conservation efforts, observe baby turtles in hatchery pools and understand how rescued turtles are released back into the Indian Ocean.',
            image: 'assets/img/5daysTours/31.jpg',
          },
          {
            type: 'Boat Safari',
            title: { title: 'Madu River Boat Safari', icon: 'fa-ship', color: '#16a085' },
            description: 'Experience a scenic boat safari through the mangrove forests and small islands of the Madu River. Visit traditional cinnamon plantations and explore one of Sri Lanka’s most beautiful wetland ecosystems.',
            image: 'assets/img/5daysTours/32.jpg',
          },
          {
            type: 'Accommodation',
            title: {
              title: 'Mermaid Hotel or Club Waskaduwa (or similar), half board',
              icon: 'fa-hotel',
              color: '#16a085',
            },
            description: 'Overnight stay in Mermaid Hotel or Club Waskaduwa (or similar), half board.',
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
            description: 'Peraliya Tsunami Memorial honors the victims of the 2004 tsunami, featuring a towering Buddha statue as a symbol of peace and remembrance near the site of Sri Lanka’s worst tsunami disaster.',
            image: 'assets/img/5daysTours/lf8xpxoe67nlur3zr3da.jpg',
          },
          {
            type: 'Guided tour',
            title: { title: 'Independence Memorial Hall', icon: 'fa-landmark', color: '#A9A9A9' },
            description: 'Independence Square in Colombo is a historic landmark built to commemorate Sri Lanka’s independence, featuring grand colonial architecture, lush gardens, and a peaceful atmosphere for visitors.',
            image: 'assets/img/5daysTours/fsrleaf7977wcxityzu8.jpg',
          },
          {
            type: 'Guided tour',
            title: { title: 'Gangaramaya Temple', icon: 'fa-landmark', color: '#FFD700' },
            description: 'Gangaramaya Temple in Colombo is a beautiful Buddhist temple blending Sri Lankan, Thai, and Chinese architecture, featuring statues, relics, and a serene lakeside setting.',
            image: 'assets/img/5daysTours/fn10nlk7fc0dzyawswa5.jpg',
          },
          {
            type: 'Guided tour',
            title: { title: 'Galle Face Green', icon: 'fa-park', color: '#32CD32' },
            description: 'Galle Face Green in Colombo is a scenic oceanfront promenade, perfect for relaxing walks, stunning sunsets, and enjoying street food, offering a lively atmosphere by the Indian Ocean.',
            image: 'assets/img/5daysTours/qu0e7cjpkcfhfds1zeem.jpg',
          },
          {
            type: 'Guided tour',
            title: { title: 'Pettah Market', icon: 'fa-store', color: '#FF4500' },
            description: 'Colombo Fort Market is a bustling hub offering a mix of local goods, clothing, spices, and street food, providing a vibrant shopping experience in the heart of the city.',
            image: 'assets/img/5daysTours/vlk48jx8ywhuzyqlvqg8.jpg',
          },
          {
            type: 'Guided tour',
            title: { title: 'Red Mosque (Jami Ul Alfar Mosque)', icon: 'fa-mosque', color: '#FF0000' },
            description: 'Jami Ul Alfar Mosque, or the Red Mosque in Colombo, is an iconic landmark with striking red and white architecture, offering a glimpse into Sri Lanka’s rich Islamic heritage.',
            image: 'assets/img/5daysTours/owzua0jhk0zazg9d8hcn.jpg',
          },
        ],
      },
    ],
    includes: PACKAGE_INCLUDES.en,
    excludes: PACKAGE_EXCLUDES.en,
    seoIntro:
      'Ten days lets you absorb Sri Lanka at a human pace from leopard country in Wilpattu and the sacred bodhi tree of Anuradhapura through Sigiriya, Kandy, Ella\'s Nine Arch Bridge and extended south coast beach days to a Colombo city finale. This private round tour layers two wildlife safaris, Ayurvedic wellness, tea country waterfalls and unhurried Mirissa beach time with Madu River mangroves, turtle hatcheries and capital landmarks like Gangaramaya Temple and Galle Face Green. Sundown Tours includes nine nights of half board 4 Star accommodation, airport transfers and an English speaking chauffeur in a private air conditioned vehicle. Entrance fees and lunches remain flexible so you control optional stops. The extra days versus a week long itinerary mean less driving per highlight, room for spontaneous spice garden visits and enough beach mornings that you actually relax not just photograph the ocean and move on.',
    highlights: [
      'Wilpattu and Minneriya jeep safaris plus Yala style wildlife in the south',
      'Anuradhapura sacred sites, Sigiriya Lion Rock and Kandy Tooth Relic temple',
      'Ella Nine Arch Bridge, tea factories, Ramboda Falls and hill country scenery',
      'Extended Mirissa beach stays with turtle conservation visits',
      'Colombo city tour: Independence Square, Gangaramaya, Galle Face and Pettah markets',
    ],
    whoIsFor:
      'Best for travellers with a full holiday week plus buffer days who want depth over speed, such as families with teens, photographers and repeat visitors adding north central heritage to the classic south route.',
    bestTimeNote:
      'December to April suits west and south coast beaches and Wilpattu access. May to September works well if you prioritise the Cultural Triangle and don\'t mind occasional afternoon showers in the hills.',
    faq: [
      {
        q: 'How does the 10 day tour differ from your 7 or 8 day itineraries?',
        a: 'You gain Wilpattu and Anuradhapura at the start, two extra beach nights around Mirissa and a full Colombo sightseeing day at the end with fewer multi hour drives crammed into a single day.',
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
    altPlan: {
      labels: [
        'Plan A: Wilpattu, Sigiriya, Kandy, Ella, Mirissa, Kalutara',
        'Plan B: Anuradhapura, Polonnaruwa, Kandy, Ella, Yala, Kalutara, Colombo',
      ],
      note: 'Wählen Sie Ihre Route. Beide Pläne dauern 10 Tage und kosten dasselbe.',
      days: [
        {
          title: 'Flughafen, Anuradhapura, Sigiriya',
          activities: [
            {
              type: 'Transfer',
              title: 'Flughafenabholung und Fahrt nach Anuradhapura',
              description: 'Ihr englischsprachiger Fahrer begrüßt Sie am Bandaranaike International Airport. Danach fahren Sie im privaten klimatisierten Fahrzeug nach Norden nach Anuradhapura.',
            },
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
              type: 'Kultur',
              title: 'Isurumuniya Tempel',
              description: 'Besuchen Sie den alten Felsentempel Isurumuniya mit seinen Steinfiguren und sehen Sie in der heiligen Stadt die Samadhi Buddha Statue und die Jetavanaramaya Stupa. Danach geht es weiter nach Sigiriya.',
            },
            {
              type: 'Unterkunft',
              title: 'Kassapa Lions Rock, 4 Sterne Hotel',
              description: 'Übernachtung im Kassapa Lions Rock, 4 Sterne Hotel (oder ähnlich). Auf Halbpension.',
              extra: ['Frühstück und Abendessen inklusive'],
            },
          ],
        },
        {
          title: 'Sigiriya, Polonnaruwa',
          activities: [
            {
              type: 'Dörferlebnis',
              title: 'Dorftour Hiriwadunna',
              description: 'Erleben Sie das authentische ländliche Leben Sri Lankas.',
            },
            {
              type: 'Kultur',
              title: 'Antike Stadt Polonnaruwa',
              description: 'Erkunden Sie die antike Hauptstadt, ein UNESCO Welterbe: den Königspalast von König Parakramabahu, die Vatadage, die Buddha Statuen von Gal Vihara, Rankoth Vehera und Kiri Vehera.',
            },
            {
              type: 'Safari',
              title: 'Jeepsafari im Minneriya, Kaudulla oder Hurulu Eco Park',
              description: 'Jeepsafari (4x4) im Minneriya, Kaudulla oder Hurulu Eco Park, je nachdem, wo sich an diesem Tag die meisten Elefanten versammeln. Sichtungen können nicht garantiert werden.',
            },
            {
              type: 'Unterkunft',
              title: 'Kassapa Lions Rock, 4 Sterne Hotel',
              description: 'Übernachtung im Kassapa Lions Rock, 4 Sterne Hotel (oder ähnlich). Auf Halbpension.',
              extra: ['Frühstück und Abendessen inklusive'],
            },
          ],
        },
        {
          title: 'Sigiriya nach Kandy',
          activities: [
            {
              type: 'Kultur',
              title: 'Aufstieg auf den Löwenfelsen Sigiriya',
              description: 'Besteigen Sie die Felsenfestung Sigiriya, ein UNESCO Welterbe. Sie gehen durch die Wassergärten, sehen die Fresken und passieren die Löwenpranken, bevor Sie den Gipfel erreichen. Planen Sie etwa 3 Stunden ein.',
            },
            {
              type: 'Kultur',
              title: 'Dambulla Höhlentempel',
              description: 'Besuchen Sie auf dem Weg nach Kandy den UNESCO gelisteten Höhlentempel von Dambulla mit bemalten Decken und vielen Buddha Statuen.',
            },
            {
              type: 'Kultur',
              title: 'Gewürzgarten in Matale',
              description: 'Besuchen Sie einen Gewürzgarten in Matale und erfahren Sie mehr über Zimt, Kardamom, Pfeffer und Nelken und ihre Rolle in der Küche Sri Lankas. Planen Sie etwa 1 Stunde ein.',
            },
            {
              type: 'UNESCO Stätte',
              title: 'Zahntempel (Sri Dalada Maligawa)',
              description: 'Besuchen Sie Sri Lankas heiligsten buddhistischen Tempel in Kandy.',
            },
            {
              type: 'Kultur',
              title: 'Kulturelle Tanzshow in Kandy',
              description: 'Erleben Sie am Abend traditionelle kandyische Tänze, Trommelmusik und farbenprächtige Kostüme. Die Show dauert etwa 1 Stunde.',
            },
            {
              type: 'Natur',
              title: 'Aussichtspunkt in Kandy',
              description: 'Am Aussichtspunkt in Kandy genießen Sie den weiten Blick über die Stadt, die grünen Hügel und den Kandy See. Danach checken Sie im Hotel ein.',
            },
            {
              type: 'Unterkunft',
              title: 'Thilanka Hotel Kandy, 4 Sterne Hotel',
              description: 'Übernachtung im Thilanka Hotel Kandy, 4 Sterne Hotel (oder ähnlich). Auf Halbpension.',
              extra: ['Frühstück und Abendessen inklusive'],
            },
          ],
        },
        {
          title: 'Kandy nach Nuwara Eliya',
          activities: [
            {
              type: 'Kulturbesuch',
              title: 'Ambuluwawa Turm',
              description: 'Besuchen Sie den Ambuluwawa Turm bei Gampola, ein multireligiöses Heiligtum auf einem Hügel. Über die spiralförmige Treppe erreichen Sie die Spitze mit atemberaubendem 360 Grad Blick auf das Hochland.',
            },
            {
              type: 'Kultur',
              title: 'Edelsteinmuseum',
              description: 'Erfahren Sie mehr über Sri Lankas berühmte Saphire und andere Edelsteine, vom Abbau über das Schleifen bis zur Schmuckherstellung. Ein Kauf ist freiwillig. Planen Sie etwa 1 Stunde ein.',
            },
            {
              type: 'Natur',
              title: 'Ramboda Wasserfall',
              description: 'Halten Sie an den Ramboda Fällen, einem der höchsten Wasserfälle Sri Lankas inmitten grüner Hügel. In der Nähe genießen Sie ein Mittagessen mit Bergblick.',
            },
            {
              type: 'Natur',
              title: 'Teeplantage und Teefabrik',
              description: 'Spazieren Sie durch grüne Teeplantagen, sehen Sie, wie Ceylon Tee hergestellt wird, und genießen Sie eine frische Tasse, je nach Verfügbarkeit der Fabrik. Danach geht es weiter nach Nuwara Eliya, dem „Little England“.',
            },
            {
              type: 'Unterkunft',
              title: 'Oak Ray Summer Hill Breeze Hotel, 4 Sterne Hotel',
              description: 'Übernachtung im Oak Ray Summer Hill Breeze Hotel, 4 Sterne Hotel (oder ähnlich). Auf Halbpension.',
              extra: ['Frühstück und Abendessen inklusive'],
            },
          ],
        },
        {
          title: 'Nuwara Eliya nach Ella',
          activities: [
            {
              type: 'Zugfahrt',
              title: 'Panoramazugfahrt von Nanu Oya nach Ella',
              description: 'Nach dem Frühstück bringen wir Sie zum Bahnhof Nanu Oya. Dort fahren Sie mit dem berühmten Hochlandzug nach Ella (etwa 3 Stunden), vorbei an Teeplantagen, Tunneln und Dörfern. Diese Fahrt ist kostenlos enthalten, vorbehaltlich Ticketverfügbarkeit und Bestätigung. Ihr Fahrer wartet am Bahnhof Ella.',
            },
            {
              type: 'Kultur',
              title: 'Nine Arch Bridge',
              description: 'Besuchen Sie die Nine Arch Bridge, eine Eisenbahnbrücke aus der Kolonialzeit zwischen Teehügeln und Dschungel. Ein schöner Spaziergang mit Fotomotiven.',
            },
            {
              type: 'Wanderung',
              title: 'Little Adam’s Peak',
              description: 'Wandern Sie leicht durch Teeplantagen zum Little Adam’s Peak und genießen Sie den weiten Blick auf die Hügel von Ella. Die Wanderung hängt von Wetter und Tageslicht ab.',
            },
            {
              type: 'Abenteuer',
              title: 'Flying Ravana Zipline (optional)',
              description: 'Schweben Sie an der Flying Ravana Zipline über die grünen Täler von Ella, ein optionales Abenteuer für Gäste, die etwas mehr Nervenkitzel wünschen. Das Ticket für die Zipline wird vor Ort bezahlt, wenn Sie teilnehmen möchten.',
            },
            {
              type: 'Stadttour',
              title: 'Abendtour durch Ella',
              description: 'Eine kurze Tour durch das charmante Bergstädtchen Ella mit Blick auf den Ella Gap und die umliegenden Täler, entspannte Atmosphäre und viele Fotomöglichkeiten.',
            },
            {
              type: 'Unterkunft',
              title: 'La Ella Breeze Hotel, 5 Sterne Hotel',
              description: 'Übernachtung im La Ella Breeze Hotel, 5 Sterne Hotel (oder ähnlich). Auf Halbpension.',
              extra: ['Frühstück und Abendessen inklusive'],
            },
          ],
        },
        {
          title: 'Ella, Yala, Mirissa',
          activities: [
            {
              type: 'Natur',
              title: 'Ravana Wasserfälle',
              description: 'Nach dem Frühstück in Ella halten Sie an den Ravana Fällen, sehen das Wasser über die Felsen stürzen und machen Fotos. Danach fahren Sie nach Süden Richtung Yala.',
            },
            {
              type: 'Safari',
              title: 'Jeepsafari im Yala Nationalpark',
              description: 'Nach dem Mittagessen bei Yala folgt eine 3 bis 4 stündige Jeepsafari (4x4) auf der Suche nach Leoparden, Elefanten, Krokodilen, Hirschen und Vögeln. Tiersichtungen können nicht garantiert werden. Danach fahren Sie 2 bis 3 Stunden an die Südküste.',
            },
            {
              type: 'Unterkunft',
              title: 'Randiya Sea View Hotel Mirissa, 4 Sterne Hotel',
              description: 'Übernachtung im Randiya Sea View Hotel Mirissa, einem 4 Sterne Hotel (oder ähnlich). Auf Halbpension.',
              extra: ['Hotel 4 Sterne (Premium)', 'Eigenes Bad', 'Frühstück', 'Abendessen inklusive'],
            },
          ],
        },
        {
          title: 'Mirissa nach Kalutara',
          activities: [
            {
              type: 'Natur',
              title: 'Walbeobachtung in Mirissa',
              description: 'Gehen Sie am frühen Morgen (gegen 6:00 Uhr) in Mirissa an Bord eines Walbeobachtungsbootes und halten Sie auf dem Indischen Ozean nach Blauwalen, Pottwalen und Delfinen Ausschau. Sichtungen können nicht garantiert werden.',
            },
            {
              type: 'Kultur',
              title: 'Galle Fort',
              description: 'Spazieren Sie über die Wälle und durch die Gassen des UNESCO gelisteten niederländischen Forts in Galle mit Leuchtturm, alten Kirchen und Meerblick.',
            },
            {
              type: 'Bootssafari',
              title: 'Madu Flussbootssafari',
              description: 'Erleben Sie eine malerische Bootssafari durch die Mangrovenwälder und kleinen Inseln des Madu Flusses. Besuchen Sie traditionelle Zimtplantagen und eines der schönsten Feuchtgebiete Sri Lankas.',
            },
            {
              type: 'Natur',
              title: 'Meeresschildkröten Zentrum Kosgoda',
              description: 'Besuchen Sie das Meeresschildkröten Schutzzentrum in Kosgoda, sehen Sie Schildkröten verschiedener Altersstufen und erfahren Sie, wie die Eier geschützt werden.',
            },
            {
              type: 'Unterkunft',
              title: 'Mermaid Hotel oder Club Waskaduwa',
              description: 'Übernachtung im Mermaid Hotel oder Club Waskaduwa (oder ähnlich): Halbpension.',
              extra: ['Hotel 4 Sterne (Premium)', 'Eigenes Bad', 'Frühstück', 'Abendessen inklusive'],
            },
          ],
        },
        {
          title: 'Kalutara Bootsfischen und Strand',
          activities: [
            {
              type: 'Natur',
              title: 'Bootsfischen in Kalutara (optional)',
              description: 'Auf Wunsch fahren Sie am Morgen mit einheimischen Fischern in Kalutara zum Fischen aufs Meer. Wenn Sie möchten, entspannen Sie stattdessen am Strand Ihres Hotels.',
            },
            {
              type: 'Natur',
              title: 'Strandaufenthalt',
              description: 'Entspannen Sie am Strand, schwimmen Sie oder nutzen Sie die Einrichtungen des Hotels. Es gibt kein festes Programm, Sie bestimmen Ihr eigenes Tempo.',
            },
            {
              type: 'Unterkunft',
              title: 'Mermaid Hotel oder Club Waskaduwa',
              description: 'Übernachtung im Mermaid Hotel oder Club Waskaduwa (oder ähnlich): Halbpension.',
              extra: ['Hotel 4 Sterne (Premium)', 'Eigenes Bad', 'Frühstück', 'Abendessen inklusive'],
            },
          ],
        },
        {
          title: 'Strandtag in Kalutara',
          activities: [
            {
              type: 'Natur',
              title: 'Strandaufenthalt',
              description: 'Entspannen Sie am Strand, schwimmen Sie oder nutzen Sie die Einrichtungen des Hotels. Es gibt kein festes Programm, Sie bestimmen Ihr eigenes Tempo.',
            },
            {
              type: 'Unterkunft',
              title: 'Mermaid Hotel oder Club Waskaduwa',
              description: 'Übernachtung im Mermaid Hotel oder Club Waskaduwa (oder ähnlich): Halbpension.',
              extra: ['Hotel 4 Sterne (Premium)', 'Eigenes Bad', 'Frühstück', 'Abendessen inklusive'],
            },
          ],
        },
        {
          title: 'Colombo und Abreise',
          activities: [
            {
              type: 'Geführte Tour',
              title: 'Independence Memorial Hall',
              description: 'Der Unabhängigkeitsplatz in Colombo ist ein historisches Denkmal zur Erinnerung an die Unabhängigkeit Sri Lankas mit prachtvoller Kolonialarchitektur, üppigen Gärten und einer friedlichen Atmosphäre.',
            },
            {
              type: 'Geführte Tour',
              title: 'Gangaramaya Tempel',
              description: 'Der Gangaramaya Tempel in Colombo ist ein wunderschöner buddhistischer Tempel, der sri lankische, thailändische und chinesische Architektur vereint, mit Statuen, Reliquien und einer ruhigen Lage am See.',
            },
            {
              type: 'Geführte Tour',
              title: 'Galle Face Green',
              description: 'Galle Face Green in Colombo ist eine malerische Uferpromenade, perfekt für entspannte Spaziergänge, atemberaubende Sonnenuntergänge und Streetfood in lebendiger Atmosphäre am Indischen Ozean.',
            },
            {
              type: 'Kultur',
              title: 'Colombo Lotus Tower',
              description: 'Besuchen Sie den Colombo Lotus Tower, den höchsten Turm Südasiens, mit Blick über die Stadt und die Küste.',
            },
            {
              type: 'Geführte Tour',
              title: 'Rote Moschee (Jami Ul Alfar Moschee)',
              description: 'Die Jami Ul Alfar Moschee, bekannt als Rote Moschee in Colombo, ist ein ikonisches Wahrzeichen mit auffälliger Architektur in Rot und Weiß und gibt Einblick in Sri Lankas reiches islamisches Erbe.',
            },
            {
              type: 'Abreise',
              title: 'Transfer zum Flughafen',
              description: 'Privater Transfer von Colombo zum Bandaranaike International Airport für Ihren Heimflug. Wir planen die Zeit passend zu Ihrem Flug.',
            },
          ],
        },
      ],
    },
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
      'Zehn Tage lassen Sie Sri Lanka in menschlichem Tempo erleben, von Leopardengebiet in Wilpattu und dem heiligen Bodhi Baum in Anuradhapura über Sigiriya, Kandy, die Nine Arch Bridge in Ella und ausgedehnte Strandtage an der Südküste bis zu einem Finale in Colombo. Diese private Rundreise kombiniert zwei Wildtiersafaris, ayurvedische Wellness, Wasserfälle im Teeland und entspannte Strandzeit in Mirissa mit den Mangroven des Madu Flusses, Schildkrötenaufzuchtstationen und Hauptstadtsehenswürdigkeiten wie dem Gangaramaya Tempel und Galle Face Green. Sundown Tours beinhaltet neun Nächte Halbpension in 4 Sterne Unterkünften, Flughafentransfers und einen englischsprachigen Chauffeur in einem privaten klimatisierten Fahrzeug. Eintrittsgebühren und Mittagessen bleiben flexibel, sodass Sie die optionalen Stopps selbst steuern. Die zusätzlichen Tage im Vergleich zu einer einwöchigen Reise bedeuten weniger Fahrzeit pro Highlight, Raum für spontane Besuche von Gewürzgärten und genug Strandmorgen, um wirklich zu entspannen, statt nur den Ozean zu fotografieren und weiterzuziehen.',
    highlights: [
      'Jeep Safaris in Wilpattu und Minneriya sowie Wildtierbeobachtung wie in Yala im Süden',
      'Heilige Stätten von Anuradhapura, Löwenfelsen Sigiriya und Zahnreliquientempel in Kandy',
      'Nine Arch Bridge in Ella, Teefabriken, Ramboda Wasserfälle und Landschaft des Hügellands',
      'Ausgedehnte Strandaufenthalte in Mirissa mit Besuchen von Schildkrötenschutzprojekten',
      'Stadtrundfahrt in Colombo: Independence Square, Gangaramaya, Galle Face und Pettah Märkte',
    ],
    whoIsFor:
      'Am besten für Reisende mit einer vollen Ferienwoche plus Pufferzeit, die Tiefgang statt Tempo wünschen: Familien mit Teenagern, Fotografen und Wiederholungsbesucher, die die Kulturstätten im Norden des Landes zur klassischen Südroute hinzufügen möchten.',
    bestTimeNote:
      'Dezember bis April eignet sich für die West- und Südküstenstrände sowie den Zugang zu Wilpattu. Mai bis September funktioniert gut, wenn Sie das Kulturdreieck priorisieren und gelegentliche Nachmittagsschauer im Hügelland nicht stören.',
    faq: [
      {
        q: 'Wie unterscheidet sich die Tour über 10 Tage von Ihren Reisen über 7 oder 8 Tage?',
        a: 'Sie erhalten zusätzlich Wilpattu und Anuradhapura zu Beginn, zwei zusätzliche Strandnächte rund um Mirissa und einen vollen Sightseeingtag in Colombo am Ende, mit weniger mehrstündigen Fahrten an einem einzigen Tag.',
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
            description: 'Erkunden Sie Sri Lankas größten Nationalpark bei einer 5 Stunden langen 4x4 Jeepsafari. Halten Sie Ausschau nach Leoparden, Lippenbären, Elefanten, Hirschen, Krokodilen und einer vielfältigen Vogelwelt.',
          },
          {
            type: 'Unterkunft',
            title: 'Thimbiri Wewa Resort Wilpattu oder Eagle Wilpattu Resort oder Silimir Hotel, 4 Sterne Hotel',
            description: 'Übernachtung im Thimbiri Wewa Resort Wilpattu oder Eagle Wilpattu Resort oder Silimir Hotel, 4 Sterne Hotel (oder ähnlich): Halbpension.',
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
            title: 'Kassapa Lions Rock, 4 Sterne Hotel',
            description: 'Übernachtung im Kassapa Lions Rock, 4 Sterne Hotel (oder ähnlich).',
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
            title: 'Kassapa Lions Rock, 4 Sterne Hotel',
            description: 'Übernachtung im Kassapa Lions Rock, 4 Sterne Hotel (oder ähnlich).',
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
            title: 'Thilanka Hotel Kandy, 4 Sterne Hotel',
            description: 'Übernachtung im Thilanka Hotel Kandy, 4 Sterne Hotel (oder ähnlich) in Kandy: Halbpension.',
            extra: ['Hotel 4 Sterne (Premium)', 'Eigenes Bad', 'Frühstück', 'Abendessen inklusive'],
          },
        ],
      },
      {
        title: 'Kandy, Nuwara Eliya',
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
            title: 'Oak Ray Summer Hill Breeze Hotel (4 Sterne) oder Oak Ray Misty Hills (5 Sterne)',
            description: 'Übernachtung im Oak Ray Summer Hill Breeze Hotel (4 Sterne Hotel) oder im Oak Ray Misty Hills (5 Sterne Hotel), oder ähnlich, in Nuwara Eliya. Auf Halbpension.',
            extra: ['Hotel 4 / 5 Sterne (Premium)', 'Eigenes Bad', 'Frühstück', 'Abendessen inklusive'],
          },
        ],
      },
      {
        title: 'Nuwara Eliya, Ella',
        activities: [
          {
            type: 'Zugfahrt',
            title: 'Malerische Zugfahrt von Nanu Oya nach Ella',
            description: 'Erleben Sie die berühmte Zugfahrt durch Ella, eine der schönsten Bahnstrecken der Welt, vorbei an Teeplantagen, Nebelbergen, Tunneln und Wasserfällen mit spektakulären Ausblicken.',
          },
          {
            type: 'Sehenswürdigkeit',
            title: 'Nine Arch Bridge',
            description: 'Besuchen Sie die berühmte Eisenbahnbrücke aus der Kolonialzeit.',
          },
          {
            type: 'Abenteuer',
            title: 'Flying Ravana Zipline (optional)',
            description: 'Schweben Sie an der Flying Ravana Zipline über die grünen Täler von Ella, ein optionales Abenteuer für Gäste, die etwas mehr Nervenkitzel wünschen. Das Ticket für die Zipline wird vor Ort bezahlt, wenn Sie teilnehmen möchten.',
          },
          {
            type: 'Stadttour',
            title: 'Abendtour durch Ella',
            description: 'Eine kurze Tour durch das charmante Bergstädtchen Ella mit Blick auf den Ella Gap und die umliegenden Täler, entspannte Atmosphäre und viele Fotomöglichkeiten.',
          },
          {
            type: 'Unterkunft',
            title: 'La Ella Breeze Hotel, 5 Sterne Hotel',
            description: 'Übernachtung im La Ella Breeze Hotel, einem 5 Sterne Hotel (oder ähnlich), in Ella. Auf Halbpension.',
            extra: ['Hotel 5 Sterne (Premium)', 'Eigenes Bad', 'Frühstück', 'Abendessen inklusive'],
          },
        ],
      },
      {
        title: 'Ella, Mirissa',
        activities: [
          {
            type: 'Aussichtspunkt',
            title: 'Little Adam’s Peak',
            description: 'Eine leichte Wanderung von 30 bis 45 Minuten durch Teefelder führt zum Little Adam’s Peak mit Panoramablick auf den Ella Gap, für fast alle Fitnesslevel geeignet.',
          },
          {
            type: 'Wasserfall',
            title: 'Ravana Wasserfälle',
            description: 'Halt an den breiten Ravana Wasserfällen nahe Ella, laut Legende mit der Ramayana Geschichte verbunden, ein schöner, erfrischender Stopp mit klarer Bergluft.',
          },
          {
            type: 'Strandbesuch',
            title: 'Mirissa Beach',
            description: 'Entspannen Sie am Mirissa Beach oder genießen Sie optional Whale Watching und die Küstenlandschaft.',
          },
          {
            type: 'Unterkunft',
            title: 'Randiya Sea View Hotel Mirissa, 4 Sterne Hotel',
            description: 'Übernachtung im Randiya Sea View Hotel Mirissa, einem 4 Sterne Hotel (oder ähnlich). Auf Halbpension.',
            extra: ['Hotel 4 Sterne (Premium)', 'Eigenes Bad', 'Frühstück', 'Abendessen inklusive'],
          },
        ],
      },
      {
        title: 'Mirissa Strand',
        activities: [
          {
            type: 'Strandbesuch',
            title: 'Mirissa Beach',
            description: 'Entspannen Sie am Mirissa Beach oder genießen Sie optional Whale Watching und die Küstenlandschaft.',
          },
          {
            type: 'Unterkunft',
            title: 'Randiya Sea View Hotel Mirissa, 4 Sterne Hotel',
            description: 'Übernachtung im Randiya Sea View Hotel Mirissa, einem 4 Sterne Hotel (oder ähnlich). Auf Halbpension.',
            extra: ['Hotel 4 Sterne (Premium)', 'Eigenes Bad', 'Frühstück', 'Abendessen inklusive'],
          },
        ],
      },
      {
        title: 'Wasseraktivitäten nach Kalutara',
        activities: [
          {
            type: 'Geführte Tour',
            title: 'Peraliya Tsunamidenkmal',
            description: 'Das Peraliya Tsunamidenkmal ehrt die Opfer des Tsunamis von 2004 mit einer imposanten Buddhastatue als Symbol für Frieden und Erinnerung, nahe dem Ort der schlimmsten Tsunamikatastrophe Sri Lankas.',
          },
          {
            type: 'Naturschutz',
            title: 'Besuch der Koggala Schildkrötenaufzucht',
            description: 'Besuchen Sie die Koggala Schildkrötenaufzucht und das Schutzzentrum, in dem gefährdete Meeresschildkröten geschützt und rehabilitiert werden. Erfahren Sie mehr über Sri Lankas Meeresschutzbemühungen und beobachten Sie Jungschildkröten in den Aufzuchtbecken.',
          },
          {
            type: 'Bootssafari',
            title: 'Madu Flussbootssafari',
            description: 'Erleben Sie eine malerische Bootssafari durch die Mangrovenwälder und kleinen Inseln des Madu Flusses. Besuchen Sie traditionelle Zimtplantagen und eines der schönsten Feuchtgebiete Sri Lankas.',
          },
          {
            type: 'Unterkunft',
            title: 'Mermaid Hotel oder Club Waskaduwa',
            description: 'Übernachtung im Mermaid Hotel oder Club Waskaduwa (oder ähnlich): Halbpension.',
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
            description: 'Das Peraliya Tsunamidenkmal ehrt die Opfer des Tsunamis von 2004 mit einer imposanten Buddhastatue als Symbol für Frieden und Erinnerung, nahe dem Ort der schlimmsten Tsunamikatastrophe Sri Lankas.',
          },
          {
            type: 'Geführte Tour',
            title: 'Independence Memorial Hall',
            description: 'Der Unabhängigkeitsplatz in Colombo ist ein historisches Denkmal zur Erinnerung an die Unabhängigkeit Sri Lankas mit prachtvoller Kolonialarchitektur, üppigen Gärten und einer friedlichen Atmosphäre.',
          },
          {
            type: 'Geführte Tour',
            title: 'Gangaramaya Tempel',
            description: 'Der Gangaramaya Tempel in Colombo ist ein wunderschöner buddhistischer Tempel, der sri lankische, thailändische und chinesische Architektur vereint, mit Statuen, Reliquien und einer ruhigen Lage am See.',
          },
          {
            type: 'Geführte Tour',
            title: 'Galle Face Green',
            description: 'Galle Face Green in Colombo ist eine malerische Uferpromenade, perfekt für entspannte Spaziergänge, atemberaubende Sonnenuntergänge und Streetfood in lebendiger Atmosphäre am Indischen Ozean.',
          },
          {
            type: 'Geführte Tour',
            title: 'Pettah Markt',
            description: 'Der Colombo Fort Market ist ein belebtes Zentrum mit einer Mischung aus lokalen Waren, Kleidung, Gewürzen und Streetfood, ein lebendiges Einkaufserlebnis im Herzen der Stadt.',
          },
          {
            type: 'Geführte Tour',
            title: 'Rote Moschee (Jami Ul Alfar Moschee)',
            description: 'Die Jami Ul Alfar Moschee, bekannt als Rote Moschee in Colombo, ist ein ikonisches Wahrzeichen mit auffälliger Architektur in Rot und Weiß und gibt Einblick in Sri Lankas reiches islamisches Erbe.',
          },
        ],
      },
    ],
  },
  fr: {
    altPlan: {
      labels: [
        'Option A : Wilpattu, Sigiriya, Kandy, Ella, Mirissa, Kalutara',
        'Option B : Anuradhapura, Polonnaruwa, Kandy, Ella, Yala, Kalutara, Colombo',
      ],
      note: 'Choisissez votre itinéraire. Les deux options durent 10 jours et le prix est identique.',
      days: [
        {
          title: 'Aéroport, Anuradhapura, Sigiriya',
          activities: [
            {
              type: 'Transfert',
              title: 'Accueil à l’aéroport et route vers Anuradhapura',
              description: 'Votre chauffeur anglophone vous accueille à l’aéroport international Bandaranaike, puis vous roulez vers le nord jusqu’à Anuradhapura en véhicule privé climatisé.',
            },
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
              type: 'Culture',
              title: 'Temple d’Isurumuniya',
              description: 'Visitez l’ancien temple rupestre d’Isurumuniya, connu pour ses figures sculptées dans la pierre, et découvrez dans la cité sacrée la statue de Bouddha Samadhi et le stupa Jetavanaramaya. Route ensuite vers Sigiriya.',
            },
            {
              type: 'Hébergement',
              title: 'Kassapa Lions Rock, hôtel 4 étoiles',
              description: 'Nuit en hébergement : Kassapa Lions Rock, hôtel 4 étoiles (ou similaire). Petit déjeuner et dîner inclus.',
              extra: ['Petit déjeuner et dîner inclus'],
            },
          ],
        },
        {
          title: 'Sigiriya, Polonnaruwa',
          activities: [
            {
              type: 'Expérience villageoise',
              title: 'Visite du village de Hiriwadunna',
              description: 'Découvrez la vie rurale authentique du Sri Lanka.',
            },
            {
              type: 'Culture',
              title: 'Cité antique de Polonnaruwa',
              description: 'Explorez l’ancienne capitale classée à l’UNESCO : le palais royal du roi Parakramabahu, le Vatadage, les Bouddhas de Gal Vihara, Rankoth Vehera et Kiri Vehera.',
            },
            {
              type: 'Safari',
              title: 'Safari en jeep à Minneriya, Kaudulla ou Hurulu Eco Park',
              description: 'Safari en jeep 4x4 à Minneriya, Kaudulla ou Hurulu Eco Park, selon le meilleur rassemblement d’éléphants du jour. Les observations ne sont pas garanties.',
            },
            {
              type: 'Hébergement',
              title: 'Kassapa Lions Rock, hôtel 4 étoiles',
              description: 'Nuit en hébergement : Kassapa Lions Rock, hôtel 4 étoiles (ou similaire). Petit déjeuner et dîner inclus.',
              extra: ['Petit déjeuner et dîner inclus'],
            },
          ],
        },
        {
          title: 'Sigiriya à Kandy',
          activities: [
            {
              type: 'Culture',
              title: 'Ascension du Rocher du Lion de Sigiriya',
              description: 'Montez à la forteresse de Sigiriya, classée à l’UNESCO. Traversez les jardins d’eau, admirez les fresques et passez les Pattes du Lion avant d’atteindre le sommet. Comptez environ 3 heures.',
            },
            {
              type: 'Culture',
              title: 'Temple troglodytique de Dambulla',
              description: 'Visitez, sur la route de Kandy, le temple troglodytique de Dambulla, classé à l’UNESCO, avec ses plafonds peints et ses nombreuses statues de Bouddha.',
            },
            {
              type: 'Culture',
              title: 'Jardin d’épices de Matale',
              description: 'Arrêtez-vous dans un jardin d’épices de Matale pour découvrir la cannelle, la cardamome, le poivre et le clou de girofle, et leur place dans la cuisine srilankaise. Comptez environ 1 heure.',
            },
            {
              type: 'Site classé UNESCO',
              title: 'Temple de la Dent Sacrée',
              description: 'Visitez le temple bouddhiste le plus sacré du Sri Lanka, à Kandy.',
            },
            {
              type: 'Culture',
              title: 'Spectacle de danse culturelle à Kandy',
              description: 'Assistez en soirée à un spectacle de danse kandyenne traditionnelle, avec tambours et costumes colorés. Le spectacle dure environ 1 heure.',
            },
            {
              type: 'Nature',
              title: 'Point de vue de Kandy',
              description: 'Arrêtez-vous au point de vue de Kandy pour contempler la ville, les collines vertes et le lac de Kandy, puis installez-vous à l’hôtel.',
            },
            {
              type: 'Hébergement',
              title: 'Thilanka Hotel Kandy, hôtel 4 étoiles',
              description: 'Nuit en hébergement : Thilanka Hotel Kandy, hôtel 4 étoiles (ou similaire). Petit déjeuner et dîner inclus.',
              extra: ['Petit déjeuner et dîner inclus'],
            },
          ],
        },
        {
          title: 'Kandy à Nuwara Eliya',
          activities: [
            {
              type: 'Visite culturelle',
              title: 'Tour d’Ambuluwawa',
              description: 'Visitez la tour d’Ambuluwawa près de Gampola, sanctuaire multireligieux perché sur une colline. Montez l’escalier en spirale jusqu’au sommet pour une vue à 360° époustouflante sur les hauts plateaux.',
            },
            {
              type: 'Culture',
              title: 'Musée des gemmes',
              description: 'Découvrez les célèbres saphirs du Sri Lanka et d’autres pierres, de l’extraction à la taille et à la joaillerie. Tout achat est facultatif. Comptez environ 1 heure.',
            },
            {
              type: 'Nature',
              title: 'Cascade de Ramboda',
              description: 'Arrêtez-vous aux chutes de Ramboda, l’une des plus hautes cascades du Sri Lanka, au milieu de collines vertes. Déjeuner à proximité avec vue sur les montagnes.',
            },
            {
              type: 'Nature',
              title: 'Plantation et usine de thé',
              description: 'Parcourez les plantations de thé, découvrez la fabrication du thé de Ceylan et dégustez une tasse fraîche, selon la disponibilité de l’usine. Route ensuite vers Nuwara Eliya, surnommée la « Petite Angleterre ».',
            },
            {
              type: 'Hébergement',
              title: 'Oak Ray Summer Hill Breeze Hotel, hôtel 4 étoiles',
              description: 'Nuit en hébergement : Oak Ray Summer Hill Breeze Hotel, hôtel 4 étoiles (ou similaire). Petit déjeuner et dîner inclus.',
              extra: ['Petit déjeuner et dîner inclus'],
            },
          ],
        },
        {
          title: 'Nuwara Eliya à Ella',
          activities: [
            {
              type: 'Trajet en train',
              title: 'Train panoramique de Nanu Oya à Ella',
              description: 'Après le petit déjeuner, transfert à la gare de Nanu Oya, puis trajet à bord du célèbre train des hautes terres jusqu’à Ella (environ 3 heures), entre plantations de thé, tunnels et villages. Ce trajet est offert, sous réserve de disponibilité et de confirmation des billets. Votre chauffeur vous attend à la gare d’Ella.',
            },
            {
              type: 'Culture',
              title: 'Pont aux Neuf Arches',
              description: 'Visitez le pont aux Neuf Arches, un pont ferroviaire de l’époque coloniale entouré de collines de thé et de jungle. Balade panoramique et photos.',
            },
            {
              type: 'Randonnée',
              title: 'Little Adam’s Peak',
              description: 'Faites une randonnée facile à travers les plantations de thé jusqu’au Little Adam’s Peak pour une vue étendue sur les collines d’Ella. La balade dépend de la météo et de la lumière.',
            },
            {
              type: 'Aventure',
              title: 'Flying Ravana Zipline (en option)',
              description: 'Survolez les vallées verdoyantes d’Ella avec la Flying Ravana Zipline, une aventure en option pour ceux qui veulent un peu plus de frissons. Le billet de la tyrolienne se règle sur place si vous y participez.',
            },
            {
              type: 'Visite de ville',
              title: 'Tour d’Ella en soirée',
              description: 'Une courte visite de la charmante bourgade d’Ella, avec vue sur l’Ella Gap et les vallées environnantes, ambiance paisible et belles occasions de photos.',
            },
            {
              type: 'Hébergement',
              title: 'La Ella Breeze Hotel, hôtel 5 étoiles',
              description: 'Nuit en hébergement : La Ella Breeze Hotel, hôtel 5 étoiles (ou similaire). Petit déjeuner et dîner inclus.',
              extra: ['Petit déjeuner et dîner inclus'],
            },
          ],
        },
        {
          title: 'Ella, Yala, Mirissa',
          activities: [
            {
              type: 'Nature',
              title: 'Chutes de Ravana',
              description: 'Après le petit déjeuner à Ella, arrêtez-vous aux chutes de Ravana pour voir l’eau dévaler les rochers et prendre des photos, puis roulez vers le sud en direction de Yala.',
            },
            {
              type: 'Safari',
              title: 'Safari en jeep au parc national de Yala',
              description: 'Après le déjeuner près de Yala, partez pour un safari en jeep 4x4 de 3 à 4 heures à la recherche de léopards, d’éléphants, de crocodiles, de cerfs et d’oiseaux. Les observations ne sont pas garanties. Ensuite, 2 à 3 heures de route vers la côte sud.',
            },
            {
              type: 'Hébergement',
              title: 'Randiya Sea View Hotel Mirissa, hôtel 4 étoiles',
              description: 'Nuit au Randiya Sea View Hotel Mirissa, hôtel 4 étoiles (ou similaire). Petit déjeuner et dîner inclus.',
              extra: ['Hôtel 4 étoiles (Premium)', 'Salle de bain privée', 'Petit déjeuner', 'Dîner inclus'],
            },
          ],
        },
        {
          title: 'Mirissa à Kalutara',
          activities: [
            {
              type: 'Nature',
              title: 'Observation des baleines à Mirissa',
              description: 'Embarquez tôt le matin (vers 6h00) à Mirissa sur un bateau d’observation et guettez les baleines bleues, les cachalots et les dauphins sur l’océan Indien. Les observations ne sont pas garanties.',
            },
            {
              type: 'Culture',
              title: 'Fort de Galle',
              description: 'Parcourez les remparts et les ruelles du fort hollandais de Galle, classé à l’UNESCO, avec son phare, ses vieilles églises et sa vue sur la mer.',
            },
            {
              type: 'Safari en bateau',
              title: 'Safari en bateau sur la rivière Madu',
              description: 'Découvrez un safari en bateau pittoresque à travers les mangroves et petites îles de la rivière Madu. Visitez des plantations traditionnelles de cannelle et explorez l’un des plus beaux écosystèmes humides du Sri Lanka.',
            },
            {
              type: 'Nature',
              title: 'Centre de conservation des tortues de Kosgoda',
              description: 'Visitez le centre de conservation des tortues marines de Kosgoda, observez des tortues de différents âges et découvrez la protection des œufs.',
            },
            {
              type: 'Hébergement',
              title: 'Mermaid Hotel ou Club Waskaduwa',
              description: 'Nuit au Mermaid Hotel ou Club Waskaduwa (ou similaire), petit déjeuner et dîner inclus.',
              extra: ['Hôtel 4 étoiles (Premium)', 'Salle de bain privée', 'Petit déjeuner', 'Dîner inclus'],
            },
          ],
        },
        {
          title: 'Pêche en bateau et plage à Kalutara',
          activities: [
            {
              type: 'Nature',
              title: 'Pêche en bateau à Kalutara (facultatif)',
              description: 'Sur demande, partez le matin en bateau avec des pêcheurs locaux de Kalutara. Si vous préférez, profitez simplement de la plage de votre hôtel.',
            },
            {
              type: 'Nature',
              title: 'Séjour à la plage',
              description: 'Détendez-vous sur la plage, baignez-vous ou profitez des équipements de l’hôtel. Aucun programme fixe : vous choisissez votre rythme.',
            },
            {
              type: 'Hébergement',
              title: 'Mermaid Hotel ou Club Waskaduwa',
              description: 'Nuit au Mermaid Hotel ou Club Waskaduwa (ou similaire), petit déjeuner et dîner inclus.',
              extra: ['Hôtel 4 étoiles (Premium)', 'Salle de bain privée', 'Petit déjeuner', 'Dîner inclus'],
            },
          ],
        },
        {
          title: 'Séjour à la plage à Kalutara',
          activities: [
            {
              type: 'Nature',
              title: 'Séjour à la plage',
              description: 'Détendez-vous sur la plage, baignez-vous ou profitez des équipements de l’hôtel. Aucun programme fixe : vous choisissez votre rythme.',
            },
            {
              type: 'Hébergement',
              title: 'Mermaid Hotel ou Club Waskaduwa',
              description: 'Nuit au Mermaid Hotel ou Club Waskaduwa (ou similaire), petit déjeuner et dîner inclus.',
              extra: ['Hôtel 4 étoiles (Premium)', 'Salle de bain privée', 'Petit déjeuner', 'Dîner inclus'],
            },
          ],
        },
        {
          title: 'Colombo et départ',
          activities: [
            {
              type: 'Visite guidée',
              title: 'Independence Mémorial Hall',
              description: 'L’Independence Square de Colombo est un site historique commémorant l’indépendance du Sri Lanka, avec une architecture coloniale majestueuse, des jardins luxuriants et une atmosphère paisible.',
            },
            {
              type: 'Visite guidée',
              title: 'Temple Gangaramaya',
              description: 'Le temple Gangaramaya de Colombo est un magnifique temple bouddhiste mêlant architectures sri lankaise, thaïlandaise et chinoise, avec statues, reliques et un cadre paisible au bord du lac.',
            },
            {
              type: 'Visite guidée',
              title: 'Galle Face Green',
              description: 'Galle Face Green à Colombo est une promenade pittoresque en bord de mer, idéale pour des balades relaxantes, des couchers de soleil superbes et la street food, dans une ambiance animée au bord de l’océan Indien.',
            },
            {
              type: 'Culture',
              title: 'Lotus Tower de Colombo',
              description: 'Découvrez la Lotus Tower de Colombo, la plus haute tour d’Asie du Sud, avec sa vue sur la ville et la côte.',
            },
            {
              type: 'Visite guidée',
              title: 'Mosquée Rouge (mosquée Jami Ul Alfar)',
              description: 'La mosquée Jami Ul Alfar, ou Mosquée Rouge de Colombo, est un site emblématique à l’architecture rouge et blanche saisissante, offrant un aperçu du riche patrimoine islamique du Sri Lanka.',
            },
            {
              type: 'Départ',
              title: 'Transfert à l’aéroport',
              description: 'Transfert privé de Colombo à l’aéroport international Bandaranaike pour votre vol retour. Nous organisons l’horaire selon votre vol.',
            },
          ],
        },
      ],
    },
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
 'Dix jours vous permettent de découvrir le Sri Lanka à un rythme humain, du territoire des léopards à Wilpattu et de l’arbre Bodhi sacré à Anuradhapura, en passant par Sigiriya, Kandy, le pont Nine Arch à Ella et de longues journées de plage sur la côte sud, jusqu’à une conclusion à Colombo. Ce circuit privé combine deux safaris fauniques, de la détente ayurvédique, des cascades dans le pays du thé et un séjour tranquille à la plage de Mirissa, avec les mangroves de la rivière Madu, des écloseries de tortues et des sites emblématiques de la capitale comme le temple de Gangaramaya et Galle Face Green. Sundown Tours inclut neuf nuits d’hébergement dans des hôtels 4 étoiles, petit déjeuner et dîner inclus, les transferts aéroport et un chauffeur anglophone dans un véhicule privé climatisé. Les frais d’entrée et les déjeuners restent flexibles afin que vous gardiez le contrôle des arrêts optionnels. Les jours supplémentaires par rapport à un itinéraire d’une semaine signifient moins de route par site, de la place pour des visites spontanées de jardins d’épices et suffisamment de matinées à la plage pour vraiment vous détendre, pas seulement photographier l’océan et repartir.',
 highlights: [
 'Safaris en jeep à Wilpattu et Minneriya, ainsi que faune de type Yala dans le sud',
 'Sites sacrés d’Anuradhapura, Rocher du Lion de Sigiriya et temple de la Dent à Kandy',
 'Nine Arch Bridge à Ella, fabriques de thé, chutes de Ramboda et paysages des hauts plateaux',
 'Longs séjours à la plage à Mirissa avec visites de sites de conservation des tortues',
 'Visite de la ville de Colombo : Independence Square, Gangaramaya, Galle Face et marchés de Pettah',
 ],
 whoIsFor:
 'Idéal pour les voyageurs disposant d’une semaine complète de vacances plus quelques jours tampons, qui préfèrent la profondeur à la vitesse : familles avec adolescents, photographes et visiteurs récurrents ajoutant le patrimoine du centre nord au parcours classique du sud.',
 bestTimeNote:
 'Décembre à avril convient aux plages des côtes ouest et sud ainsi qu’à l’accès à Wilpattu. Mai à septembre fonctionne bien si vous privilégiez le Triangle culturel et que quelques averses d’après midi dans les collines ne vous dérangent pas.',
 faq: [
 {
 q: 'En quoi le circuit de 10 jours diffère de vos itinéraires de 7 ou 8 jours ?',
 a: 'Vous gagnez Wilpattu et Anuradhapura au début, deux nuits de plage supplémentaires autour de Mirissa et une journée complète de visite de Colombo à la fin avec moins de trajets de plusieurs heures entassés dans une seule journée.',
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
        description: 'Explorez le plus grand parc national du Sri Lanka lors d’un safari en 4x4 de 5 heures. Guettez léopards, ours lippus, éléphants, cerfs, crocodiles et une riche avifaune.',
      },
      {
        type: 'Hébergement',
        title: 'Thimbiri Wewa Resort Wilpattu ou Eagle Wilpattu Resort ou Silimir Hotel, hôtel 4 étoiles',
        description: 'Nuit au Thimbiri Wewa Resort Wilpattu ou Eagle Wilpattu Resort ou Silimir Hotel, hôtel 4 étoiles (ou similaire), petit déjeuner et dîner inclus.',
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
        title: 'Kassapa Lions Rock, hôtel 4 étoiles',
        description: 'Nuit au Kassapa Lions Rock, hôtel 4 étoiles (ou similaire).',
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
        title: 'Kassapa Lions Rock, hôtel 4 étoiles',
        description: 'Nuit au Kassapa Lions Rock, hôtel 4 étoiles (ou similaire).',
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
        title: 'Thilanka Hotel Kandy, hôtel 4 étoiles',
        description: 'Nuit au Thilanka Hotel Kandy, hôtel 4 étoiles (ou similaire) à Kandy, petit déjeuner et dîner inclus.',
        extra: ['Hôtel 4 étoiles (Premium)', 'Salle de bain privée', 'Petit déjeuner', 'Dîner inclus'],
      },
    ],
  },
  {
    title: 'Kandy, Nuwara Eliya',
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
        title: 'Oak Ray Summer Hill Breeze Hotel (4 étoiles) ou Oak Ray Misty Hills (5 étoiles)',
        description: 'Nuit à l’Oak Ray Summer Hill Breeze Hotel, hôtel 4 étoiles, ou à l’Oak Ray Misty Hills, hôtel 5 étoiles (ou similaire), à Nuwara Eliya. Petit déjeuner et dîner inclus.',
        extra: ['Hôtel 4 / 5 étoiles (Premium)', 'Salle de bain privée', 'Petit déjeuner', 'Dîner inclus'],
      },
    ],
  },
  {
    title: 'Nuwara Eliya, Ella',
    activities: [
      {
        type: 'Trajet en train',
        title: 'Trajet panoramique en train de Nanu Oya à Ella',
        description: 'Vivez le célèbre trajet en train d’Ella, l’un des plus beaux au monde, à travers plantations de thé, montagnes brumeuses, tunnels et cascades, avec des panoramas spectaculaires.',
      },
      {
        type: 'Site remarquable',
        title: 'Nine Arch Bridge',
        description: 'Visitez le célèbre pont ferroviaire de l’époque coloniale.',
      },
      {
        type: 'Aventure',
        title: 'Flying Ravana Zipline (en option)',
        description: 'Survolez les vallées verdoyantes d’Ella avec la Flying Ravana Zipline, une aventure en option pour ceux qui veulent un peu plus de frissons. Le billet de la tyrolienne se règle sur place si vous y participez.',
      },
      {
        type: 'Visite de ville',
        title: 'Tour d’Ella en soirée',
        description: 'Une courte visite de la charmante bourgade d’Ella, avec vue sur l’Ella Gap et les vallées environnantes, ambiance paisible et belles occasions de photos.',
      },
      {
        type: 'Hébergement',
        title: 'La Ella Breeze Hotel, hôtel 5 étoiles',
        description: 'Nuit au La Ella Breeze Hotel, hôtel 5 étoiles (ou similaire), à Ella. Petit déjeuner et dîner inclus.',
        extra: ['Hôtel 5 étoiles (Premium)', 'Salle de bain privée', 'Petit déjeuner', 'Dîner inclus'],
      },
    ],
  },
  {
    title: 'Ella, Mirissa',
    activities: [
      {
        type: 'Point de vue',
        title: 'Little Adam’s Peak',
        description: 'Une randonnée facile de 30 à 45 minutes à travers les théiers mène au Little Adam’s Peak, avec vue panoramique sur l’Ella Gap, accessible à presque tous.',
      },
      {
        type: 'Cascade',
        title: 'Chutes de Ravana',
        description: 'Arrêt aux larges chutes de Ravana près d’Ella, liées selon la légende au Ramayana, une pause rafraîchissante avec l’air pur des montagnes.',
      },
      {
        type: 'Détente à la plage',
        title: 'Plage de Mirissa',
        description: 'Place à la détente sur la plage de Mirissa, avec en option une sortie d’observation des baleines et le panorama côtier.',
      },
      {
        type: 'Hébergement',
        title: 'Randiya Sea View Hotel Mirissa, hôtel 4 étoiles',
        description: 'Nuit au Randiya Sea View Hotel Mirissa, hôtel 4 étoiles (ou similaire). Petit déjeuner et dîner inclus.',
        extra: ['Hôtel 4 étoiles (Premium)', 'Salle de bain privée', 'Petit déjeuner', 'Dîner inclus'],
      },
    ],
  },
  {
    title: 'Plage de Mirissa',
    activities: [
      {
        type: 'Détente à la plage',
        title: 'Plage de Mirissa',
        description: 'Place à la détente sur la plage de Mirissa, avec en option une sortie d’observation des baleines et le panorama côtier.',
      },
      {
        type: 'Hébergement',
        title: 'Randiya Sea View Hotel Mirissa, hôtel 4 étoiles',
        description: 'Nuit au Randiya Sea View Hotel Mirissa, hôtel 4 étoiles (ou similaire). Petit déjeuner et dîner inclus.',
        extra: ['Hôtel 4 étoiles (Premium)', 'Salle de bain privée', 'Petit déjeuner', 'Dîner inclus'],
      },
    ],
  },
  {
    title: 'Activités nautiques vers Kalutara',
    activities: [
      {
        type: 'Visite guidée',
        title: 'Mémorial du tsunami de Peraliya',
        description: 'Le mémorial du tsunami de Peraliya honore les victimes du tsunami de 2004, avec une imposante statue de Bouddha symbolisant la paix et le souvenir, près du site de la pire catastrophe tsunamique du Sri Lanka.',
      },
      {
        type: 'Conservation de la faune',
        title: 'Visite de l’écloserie de tortues de Koggala',
        description: 'Visitez l’écloserie et le centre de conservation des tortues de Koggala, où des tortues marines menacées sont protégées et réhabilitées. Découvrez les efforts de conservation marine du Sri Lanka et observez les bébés tortues dans les bassins d’écloserie.',
      },
      {
        type: 'Safari en bateau',
        title: 'Safari en bateau sur la rivière Madu',
        description: 'Découvrez un safari en bateau pittoresque à travers les mangroves et petites îles de la rivière Madu. Visitez des plantations traditionnelles de cannelle et explorez l’un des plus beaux écosystèmes humides du Sri Lanka.',
      },
      {
        type: 'Hébergement',
        title: 'Mermaid Hotel ou Club Waskaduwa',
        description: 'Nuit au Mermaid Hotel ou Club Waskaduwa (ou similaire), petit déjeuner et dîner inclus.',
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
        description: 'Le mémorial du tsunami de Peraliya honore les victimes du tsunami de 2004, avec une imposante statue de Bouddha symbolisant la paix et le souvenir, près du site de la pire catastrophe tsunamique du Sri Lanka.',
      },
      {
        type: 'Visite guidée',
        title: 'Independence Mémorial Hall',
        description: 'L’Independence Square de Colombo est un site historique commémorant l’indépendance du Sri Lanka, avec une architecture coloniale majestueuse, des jardins luxuriants et une atmosphère paisible.',
      },
      {
        type: 'Visite guidée',
        title: 'Temple Gangaramaya',
        description: 'Le temple Gangaramaya de Colombo est un magnifique temple bouddhiste mêlant architectures sri lankaise, thaïlandaise et chinoise, avec statues, reliques et un cadre paisible au bord du lac.',
      },
      {
        type: 'Visite guidée',
        title: 'Galle Face Green',
        description: 'Galle Face Green à Colombo est une promenade pittoresque en bord de mer, idéale pour des balades relaxantes, des couchers de soleil superbes et la street food, dans une ambiance animée au bord de l’océan Indien.',
      },
      {
        type: 'Visite guidée',
        title: 'Marche de Pettah',
        description: 'Le Colombo Fort Market est un lieu animé proposant un mélange de produits locaux, vêtements, épices et street food, offrant une expérience de shopping vivante au cœur de la ville.',
      },
      {
        type: 'Visite guidée',
        title: 'Mosquée Rouge (mosquée Jami Ul Alfar)',
        description: 'La mosquée Jami Ul Alfar, ou Mosquée Rouge de Colombo, est un site emblématique à l’architecture rouge et blanche saisissante, offrant un aperçu du riche patrimoine islamique du Sri Lanka.',
      },
    ],
  },
],
 },
  it: {
    altPlan: {
      labels: [
        'Piano A: Wilpattu, Sigiriya, Kandy, Ella, Mirissa, Kalutara',
        'Piano B: Anuradhapura, Polonnaruwa, Kandy, Ella, Yala, Kalutara, Colombo',
      ],
      note: 'Scegliete il vostro percorso. Entrambi i piani durano 10 giorni e il prezzo è lo stesso.',
      days: [
        {
          title: 'Aeroporto, Anuradhapura, Sigiriya',
          activities: [
            {
              type: 'Trasferimento',
              title: 'Accoglienza in aeroporto e viaggio verso Anuradhapura',
              description: 'Il vostro autista che parla inglese vi accoglie all’aeroporto internazionale Bandaranaike, poi si viaggia verso nord fino ad Anuradhapura in auto privata con aria condizionata.',
            },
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
              type: 'Cultura',
              title: 'Tempio di Isurumuniya',
              description: 'Visitate l’antico tempio rupestre di Isurumuniya, noto per le figure scolpite nella pietra, e ammirate nella città sacra la statua del Buddha Samadhi e lo stupa Jetavanaramaya. Poi si prosegue per Sigiriya.',
            },
            {
              type: 'Sistemazione',
              title: 'Kassapa Lions Rock, hotel 4 stelle',
              description: 'Pernottamento: Kassapa Lions Rock, hotel 4 stelle (o simile). Con colazione e cena.',
              extra: ['Colazione e cena incluse'],
            },
          ],
        },
        {
          title: 'Sigiriya, Polonnaruwa',
          activities: [
            {
              type: 'Esperienza di villaggio',
              title: 'Tour del villaggio di Hiriwadunna',
              description: 'Scoprite l’autentica vita rurale dello Sri Lanka.',
            },
            {
              type: 'Cultura',
              title: 'Antica città di Polonnaruwa',
              description: 'Esplorate l’antica capitale patrimonio UNESCO: il palazzo reale di re Parakramabahu, il Vatadage, le statue di Buddha di Gal Vihara, Rankoth Vehera e Kiri Vehera.',
            },
            {
              type: 'Safari',
              title: 'Safari in jeep a Minneriya, Kaudulla o Hurulu Eco Park',
              description: 'Safari in jeep 4x4 a Minneriya, Kaudulla o Hurulu Eco Park, dove quel giorno si radunano più elefanti. Gli avvistamenti non sono garantiti.',
            },
            {
              type: 'Sistemazione',
              title: 'Kassapa Lions Rock, hotel 4 stelle',
              description: 'Pernottamento: Kassapa Lions Rock, hotel 4 stelle (o simile). Con colazione e cena.',
              extra: ['Colazione e cena incluse'],
            },
          ],
        },
        {
          title: 'Da Sigiriya a Kandy',
          activities: [
            {
              type: 'Cultura',
              title: 'Salita alla Roccia del Leone di Sigiriya',
              description: 'Salite alla fortezza di Sigiriya, patrimonio UNESCO. Attraversate i giardini d’acqua, ammirate gli affreschi e passate le Zampe del Leone prima di arrivare in cima. Calcolate circa 3 ore.',
            },
            {
              type: 'Cultura',
              title: 'Tempio rupestre di Dambulla',
              description: 'Sulla strada per Kandy visitate il tempio rupestre di Dambulla, patrimonio UNESCO, con soffitti dipinti e molte statue di Buddha.',
            },
            {
              type: 'Cultura',
              title: 'Giardino delle spezie di Matale',
              description: 'Fermatevi in un giardino delle spezie di Matale per scoprire cannella, cardamomo, pepe e chiodi di garofano e il loro uso nella cucina dello Sri Lanka. Calcolate circa 1 ora.',
            },
            {
              type: 'Sito UNESCO',
              title: 'Tempio del Dente del Buddha',
              description: 'Visitate il tempio buddista più sacro dello Sri Lanka, a Kandy.',
            },
            {
              type: 'Cultura',
              title: 'Spettacolo di danze culturali a Kandy',
              description: 'Una serata di danze tradizionali kandyane, tamburi e costumi colorati. Lo spettacolo dura circa 1 ora.',
            },
            {
              type: 'Natura',
              title: 'Belvedere di Kandy',
              description: 'Fermatevi al belvedere di Kandy per ammirare la città, le colline verdi e il lago di Kandy, poi fate il check in in hotel.',
            },
            {
              type: 'Sistemazione',
              title: 'Thilanka Hotel Kandy, hotel 4 stelle',
              description: 'Pernottamento: Thilanka Hotel Kandy, hotel 4 stelle (o simile). Con colazione e cena.',
              extra: ['Colazione e cena incluse'],
            },
          ],
        },
        {
          title: 'Da Kandy a Nuwara Eliya',
          activities: [
            {
              type: 'Visitate culturale',
              title: 'Torre di Ambuluwawa',
              description: 'Visitate la torre di Ambuluwawa vicino a Gampola, santuario multireligioso su una collina. Salite la scala a spirale fino in cima per una vista mozzafiato a 360° sugli altopiani centrali.',
            },
            {
              type: 'Cultura',
              title: 'Museo delle gemme',
              description: 'Scoprite i celebri zaffiri dello Sri Lanka e altre pietre preziose, dall’estrazione al taglio fino alla gioielleria. Ogni acquisto è facoltativo. Calcolate circa 1 ora.',
            },
            {
              type: 'Natura',
              title: 'Cascata di Ramboda',
              description: 'Fermatevi alle cascate di Ramboda, tra le più alte dello Sri Lanka, immerse nelle colline verdi. Pranzo nelle vicinanze con vista sulle montagne.',
            },
            {
              type: 'Natura',
              title: 'Piantagione e fabbrica di tè',
              description: 'Passeggiate tra le piantagioni di tè, scoprite come si produce il tè di Ceylon e gustate una tazza fresca, secondo la disponibilità della fabbrica. Poi si prosegue per Nuwara Eliya, detta la “Piccola Inghilterra”.',
            },
            {
              type: 'Sistemazione',
              title: 'Oak Ray Summer Hill Breeze Hotel, hotel 4 stelle',
              description: 'Pernottamento: Oak Ray Summer Hill Breeze Hotel, hotel 4 stelle (o simile). Con colazione e cena.',
              extra: ['Colazione e cena incluse'],
            },
          ],
        },
        {
          title: 'Da Nuwara Eliya a Ella',
          activities: [
            {
              type: 'Viaggio in treno',
              title: 'Treno panoramico da Nanu Oya a Ella',
              description: 'Dopo colazione, trasferimento alla stazione di Nanu Oya e viaggio sul celebre treno delle montagne fino a Ella (circa 3 ore), tra piantagioni di tè, gallerie e villaggi. Questo viaggio è offerto, salvo disponibilità e conferma dei biglietti. L’autista vi aspetta alla stazione di Ella.',
            },
            {
              type: 'Cultura',
              title: 'Ponte dei Nove Archi',
              description: 'Visitate il Ponte dei Nove Archi, un ponte ferroviario dell’epoca coloniale circondato da colline di tè e giungla. Passeggiata panoramica e foto.',
            },
            {
              type: 'Escursione',
              title: 'Little Adam’s Peak',
              description: 'Una facile escursione tra le piantagioni di tè fino al Little Adam’s Peak, con ampia vista sulle colline di Ella. Dipende dal meteo e dalla luce del giorno.',
            },
            {
              type: 'Avventura',
              title: 'Flying Ravana Zipline (facoltativa)',
              description: 'Sorvolate le verdi valli di Ella con la Flying Ravana Zipline, un’avventura facoltativa per chi desidera un po’ più di brivido. Il biglietto della zipline si paga sul posto se decidete di partecipare.',
            },
            {
              type: 'Tour della città',
              title: 'Tour serale di Ella',
              description: 'Una breve visita dell’incantevole cittadina di Ella, con vista sull’Ella Gap e sulle valli circostanti, atmosfera tranquilla e tante occasioni fotografiche.',
            },
            {
              type: 'Sistemazione',
              title: 'La Ella Breeze Hotel, hotel 5 stelle',
              description: 'Pernottamento: La Ella Breeze Hotel, hotel 5 stelle (o simile). Con colazione e cena.',
              extra: ['Colazione e cena incluse'],
            },
          ],
        },
        {
          title: 'Ella, Yala, Mirissa',
          activities: [
            {
              type: 'Natura',
              title: 'Cascate di Ravana',
              description: 'Dopo colazione a Ella, fermatevi alle cascate di Ravana per vedere l’acqua scendere tra le rocce e fare foto, poi proseguite verso sud in direzione di Yala.',
            },
            {
              type: 'Safari',
              title: 'Safari in jeep al Parco Nazionale di Yala',
              description: 'Dopo il pranzo vicino a Yala, un safari in jeep 4x4 di 3 o 4 ore alla ricerca di leopardi, elefanti, coccodrilli, cervi e uccelli. Gli avvistamenti non sono garantiti. Poi 2 o 3 ore di viaggio verso la costa sud.',
            },
            {
              type: 'Sistemazione',
              title: 'Randiya Sea View Hotel Mirissa, hotel 4 stelle',
              description: 'Pernottamento al Randiya Sea View Hotel Mirissa, hotel 4 stelle (o simile). Con colazione e cena.',
              extra: ['Hotel 4 stelle (Premium)', 'Bagno privato', 'Colazione', 'Cena inclusa'],
            },
          ],
        },
        {
          title: 'Da Mirissa a Kalutara',
          activities: [
            {
              type: 'Natura',
              title: 'Whale watching a Mirissa',
              description: 'Salite di buon mattino (verso le 6:00) su una barca per l’avvistamento delle balene a Mirissa e cercate balenottere azzurre, capodogli e delfini nell’Oceano Indiano. Gli avvistamenti non sono garantiti.',
            },
            {
              type: 'Cultura',
              title: 'Forte di Galle',
              description: 'Passeggiate sui bastioni e per le vie del forte olandese di Galle, patrimonio UNESCO, con faro, antiche chiese e vista sul mare.',
            },
            {
              type: 'Safari in barca',
              title: 'Safari in barca sul fiume Madu',
              description: 'Vivete un pittoresco safari in barca tra le mangrovie e le piccole isole del fiume Madu. Visitate le tradizionali piantagioni di cannella ed esplorate uno dei più bei ecosistemi delle zone umide dello Sri Lanka.',
            },
            {
              type: 'Natura',
              title: 'Centro tartarughe marine di Kosgoda',
              description: 'Visitate il centro di conservazione delle tartarughe marine di Kosgoda, osservate tartarughe di varie età e scoprite come si proteggono le uova.',
            },
            {
              type: 'Sistemazione',
              title: 'Mermaid Hotel o Club Waskaduwa',
              description: 'Pernottamento al Mermaid Hotel o Club Waskaduwa (o simile), con colazione e cena.',
              extra: ['Hotel 4 stelle (Premium)', 'Bagno privato', 'Colazione', 'Cena inclusa'],
            },
          ],
        },
        {
          title: 'Pesca in barca e spiaggia a Kalutara',
          activities: [
            {
              type: 'Natura',
              title: 'Pesca in barca a Kalutara (facoltativa)',
              description: 'Su richiesta, uscite al mattino in barca con i pescatori locali di Kalutara. Se preferite, rilassatevi in spiaggia vicino al vostro hotel.',
            },
            {
              type: 'Natura',
              title: 'Soggiorno al mare',
              description: 'Rilassatevi in spiaggia, nuotate o usate i servizi dell’hotel. Non c’è un programma fisso, quindi riposate al vostro ritmo.',
            },
            {
              type: 'Sistemazione',
              title: 'Mermaid Hotel o Club Waskaduwa',
              description: 'Pernottamento al Mermaid Hotel o Club Waskaduwa (o simile), con colazione e cena.',
              extra: ['Hotel 4 stelle (Premium)', 'Bagno privato', 'Colazione', 'Cena inclusa'],
            },
          ],
        },
        {
          title: 'Giornata al mare a Kalutara',
          activities: [
            {
              type: 'Natura',
              title: 'Soggiorno al mare',
              description: 'Rilassatevi in spiaggia, nuotate o usate i servizi dell’hotel. Non c’è un programma fisso, quindi riposate al vostro ritmo.',
            },
            {
              type: 'Sistemazione',
              title: 'Mermaid Hotel o Club Waskaduwa',
              description: 'Pernottamento al Mermaid Hotel o Club Waskaduwa (o simile), con colazione e cena.',
              extra: ['Hotel 4 stelle (Premium)', 'Bagno privato', 'Colazione', 'Cena inclusa'],
            },
          ],
        },
        {
          title: 'Colombo e partenza',
          activities: [
            {
              type: 'Tour guidato',
              title: 'Independence Memorial Hall',
              description: 'L’Independence Square di Colombo è un monumento storico che celebra l’indipendenza dello Sri Lanka, con una grandiosa architettura coloniale, giardini rigogliosi e un’atmosfera serena.',
            },
            {
              type: 'Tour guidato',
              title: 'Tempio Gangaramaya',
              description: 'Il tempio Gangaramaya di Colombo è un magnifico tempio buddista che unisce architettura singalese, thailandese e cinese, con statue, reliquie e una serena posizione lacustre.',
            },
            {
              type: 'Tour guidato',
              title: 'Galle Face Green',
              description: 'Galle Face Green a Colombo è una pittoresca passeggiata sul lungomare, perfetta per rilassanti camminate, splendidi tramonti e street food, con un’atmosfera vivace sull’Oceano Indiano.',
            },
            {
              type: 'Cultura',
              title: 'Lotus Tower di Colombo',
              description: 'Visitate la Lotus Tower di Colombo, la torre più alta dell’Asia meridionale, con vista sulla città e sulla costa.',
            },
            {
              type: 'Tour guidato',
              title: 'Moschea Rossa (Jami Ul Alfar)',
              description: 'La Moschea Jami Ul Alfar, o Moschea Rossa di Colombo, è un monumento iconico con una sorprendente architettura rossa e bianca, che offre uno sguardo sul ricco patrimonio islamico dello Sri Lanka.',
            },
            {
              type: 'Partenza',
              title: 'Trasferimento in aeroporto',
              description: 'Trasferimento privato da Colombo all’aeroporto internazionale Bandaranaike per il volo di rientro. Organizziamo l’orario in base al vostro volo.',
            },
          ],
        },
      ],
    },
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
      'Dieci giorni vi permettono di vivere lo Sri Lanka a un ritmo umano, dal territorio dei leopardi a Wilpattu e il sacro albero della Bodhi ad Anuradhapura, passando per Sigiriya, Kandy, il ponte Nine Arch a Ella e lunghe giornate di spiaggia sulla costa meridionale, fino a un finale a Colombo. Questo tour privato combina due safari nella fauna selvatica, benessere ayurvedico, cascate nella terra del tè e tempo rilassato sulla spiaggia di Mirissa, con le mangrovie del fiume Madu, centri di conservazione delle tartarughe e luoghi simbolo della capitale come il Tempio di Gangaramaya e Galle Face Green. Sundown Tours include nove notti di sistemazione con colazione e cena in hotel 4 stelle, i transfer aeroportuali e un autista di lingua inglese in un veicolo privato climatizzato. I biglietti d’ingresso e i pranzi restano flessibili, così potete gestire le soste opzionali. I giorni extra rispetto a un itinerario di una settimana significano meno guida per ogni attrazione, spazio per visite spontanee ai giardini di spezie e sufficienti mattinate in spiaggia per rilassarvi davvero, non solo per fotografare l’oceano e proseguire.',
    highlights: [
      'Safari in jeep a Wilpattu e Minneriya, oltre a fauna selvatica in stile Yala nel sud',
      'Siti sacri di Anuradhapura, Lion Rock di Sigiriya e Tempio della Reliquia del Dente a Kandy',
      'Nine Arch Bridge a Ella, fabbriche di tè, cascate di Ramboda e panorami dell’altopiano',
      'Soggiorni prolungati in spiaggia a Mirissa con visite ai centri di conservazione delle tartarughe',
      'Tour della città di Colombo: Independence Square, Gangaramaya, Galle Face e mercati di Pettah',
    ],
    whoIsFor:
      'Ideale per i viaggiatori con una settimana intera di vacanza più giorni cuscinetto che preferiscono la profondità alla velocità, famiglie con adolescenti, fotografi e visitatori abituali che aggiungono il patrimonio del nord centrale al classico percorso meridionale.',
    bestTimeNote:
      'Da dicembre ad aprile è adatto alle spiagge della costa occidentale e meridionale e all’accesso a Wilpattu. Da maggio a settembre funziona bene se date priorità al Triangolo Culturale e non vi dispiacciono occasionali piogge pomeridiane sulle colline.',
    faq: [
      {
        q: 'In cosa differisce il tour di 10 giorni dai vostri itinerari di 7 o 8 giorni?',
        a: 'Avrete Wilpattu e Anuradhapura all’inizio, due notti extra in spiaggia intorno a Mirissa e una giornata completa di visite a Colombo alla fine, con meno viaggi di più ore concentrati in un solo giorno.',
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
            description: 'Esplorate il parco nazionale più grande dello Sri Lanka in un safari in 4x4 di 5 ore. Cercate leopardi, orsi labiati, elefanti, cervi, coccodrilli e una ricca avifauna.',
          },
          {
            type: 'Sistemazione',
            title: 'Thimbiri Wewa Resort Wilpattu o Eagle Wilpattu Resort o Silimir Hotel, hotel 4 stelle',
            description: 'Pernottamento al Thimbiri Wewa Resort Wilpattu o Eagle Wilpattu Resort o Silimir Hotel, hotel 4 stelle (o simile), con colazione e cena.',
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
            title: 'Kassapa Lions Rock, hotel 4 stelle',
            description: 'Pernottamento presso il Kassapa Lions Rock, hotel 4 stelle (o simile).',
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
            title: 'Kassapa Lions Rock, hotel 4 stelle',
            description: 'Pernottamento presso il Kassapa Lions Rock, hotel 4 stelle (o simile).',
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
            title: 'Thilanka Hotel Kandy, hotel 4 stelle',
            description: 'Pernottamento al Thilanka Hotel Kandy, hotel 4 stelle (o simile) a Kandy, con colazione e cena.',
            extra: ['Hotel 4 stelle (Premium)', 'Bagno privato', 'Colazione', 'Cena inclusa'],
          },
        ],
      },
      {
        title: 'Kandy, Nuwara Eliya',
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
            title: 'Oak Ray Summer Hill Breeze Hotel (4 stelle) o Oak Ray Misty Hills (5 stelle)',
            description: 'Pernottamento all’Oak Ray Summer Hill Breeze Hotel, hotel 4 stelle, oppure all’Oak Ray Misty Hills, hotel 5 stelle (o simile), a Nuwara Eliya. Con colazione e cena.',
            extra: ['Hotel 4 / 5 stelle (Premium)', 'Bagno privato', 'Colazione', 'Cena inclusa'],
          },
        ],
      },
      {
        title: 'Nuwara Eliya, Ella',
        activities: [
          {
            type: 'Viaggio in treno',
            title: 'Viaggio panoramico in treno da Nanu Oya a Ella',
            description: 'Vivete il celebre viaggio in treno di Ella, uno dei più belli al mondo, tra piantagioni di tè, montagne nebbiose, gallerie e cascate, con panorami spettacolari.',
          },
          {
            type: 'Luogo iconico',
            title: 'Nine Arch Bridge',
            description: 'Visitate il famoso ponte ferroviario dell’epoca coloniale.',
          },
          {
            type: 'Avventura',
            title: 'Flying Ravana Zipline (facoltativa)',
            description: 'Sorvolate le verdi valli di Ella con la Flying Ravana Zipline, un’avventura facoltativa per chi desidera un po’ più di brivido. Il biglietto della zipline si paga sul posto se decidete di partecipare.',
          },
          {
            type: 'Tour della città',
            title: 'Tour serale di Ella',
            description: 'Una breve visita dell’incantevole cittadina di Ella, con vista sull’Ella Gap e sulle valli circostanti, atmosfera tranquilla e tante occasioni fotografiche.',
          },
          {
            type: 'Sistemazione',
            title: 'La Ella Breeze Hotel, hotel 5 stelle',
            description: 'Pernottamento al La Ella Breeze Hotel, hotel 5 stelle (o simile), a Ella. Con colazione e cena.',
            extra: ['Hotel 5 stelle (Premium)', 'Bagno privato', 'Colazione', 'Cena inclusa'],
          },
        ],
      },
      {
        title: 'Ella, Mirissa',
        activities: [
          {
            type: 'Punto panoramico',
            title: 'Little Adam’s Peak',
            description: 'Un’escursione facile da 30 a 45 minuti tra i campi di tè porta al Little Adam’s Peak, con vista panoramica sull’Ella Gap, adatta a quasi tutti.',
          },
          {
            type: 'Cascata',
            title: 'Cascate di Ravana',
            description: 'Sosta alle ampie cascate di Ravana vicino a Ella, legate secondo la leggenda al Ramayana, una pausa rinfrescante con l’aria pura di montagna.',
          },
          {
            type: 'Sosta in spiaggia',
            title: 'Spiaggia di Mirissa',
            description: 'Rilassatevi sulla spiaggia di Mirissa o, facoltativamente, godetevi un’uscita per l’osservazione delle balene e il panorama costiero.',
          },
          {
            type: 'Sistemazione',
            title: 'Randiya Sea View Hotel Mirissa, hotel 4 stelle',
            description: 'Pernottamento al Randiya Sea View Hotel Mirissa, hotel 4 stelle (o simile). Con colazione e cena.',
            extra: ['Hotel 4 stelle (Premium)', 'Bagno privato', 'Colazione', 'Cena inclusa'],
          },
        ],
      },
      {
        title: 'Spiaggia di Mirissa',
        activities: [
          {
            type: 'Sosta in spiaggia',
            title: 'Spiaggia di Mirissa',
            description: 'Rilassatevi sulla spiaggia di Mirissa o, facoltativamente, godetevi un’uscita per l’osservazione delle balene e il panorama costiero.',
          },
          {
            type: 'Sistemazione',
            title: 'Randiya Sea View Hotel Mirissa, hotel 4 stelle',
            description: 'Pernottamento al Randiya Sea View Hotel Mirissa, hotel 4 stelle (o simile). Con colazione e cena.',
            extra: ['Hotel 4 stelle (Premium)', 'Bagno privato', 'Colazione', 'Cena inclusa'],
          },
        ],
      },
      {
        title: 'Attività acquatiche verso Kalutara',
        activities: [
          {
            type: 'Tour guidato',
            title: 'Memoriale dello tsunami di Peraliya',
            description: 'Il Memoriale dello tsunami di Peraliya onora le vittime dello tsunami del 2004, con un’imponente statua del Buddha come simbolo di pace e memoria vicino al luogo del peggior disastro da tsunami dello Sri Lanka.',
          },
          {
            type: 'Conservazione della fauna',
            title: 'Visita alla schiusa di tartarughe di Koggala',
            description: 'Visitate il centro di conservazione e schiusa delle tartarughe di Koggala, dove le tartarughe marine in pericolo vengono protette e riabilitate. Scoprite gli sforzi di conservazione marina dello Sri Lanka e osservate i piccoli nelle vasche di schiusa.',
          },
          {
            type: 'Safari in barca',
            title: 'Safari in barca sul fiume Madu',
            description: 'Vivete un pittoresco safari in barca tra le mangrovie e le piccole isole del fiume Madu. Visitate le tradizionali piantagioni di cannella ed esplorate uno dei più bei ecosistemi delle zone umide dello Sri Lanka.',
          },
          {
            type: 'Sistemazione',
            title: 'Mermaid Hotel o Club Waskaduwa',
            description: 'Pernottamento al Mermaid Hotel o Club Waskaduwa (o simile), con colazione e cena.',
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
            description: 'Il Memoriale dello tsunami di Peraliya onora le vittime dello tsunami del 2004, con un’imponente statua del Buddha come simbolo di pace e memoria vicino al luogo del peggior disastro da tsunami dello Sri Lanka.',
          },
          {
            type: 'Tour guidato',
            title: 'Independence Memorial Hall',
            description: 'L’Independence Square di Colombo è un monumento storico che celebra l’indipendenza dello Sri Lanka, con una grandiosa architettura coloniale, giardini rigogliosi e un’atmosfera serena.',
          },
          {
            type: 'Tour guidato',
            title: 'Tempio Gangaramaya',
            description: 'Il tempio Gangaramaya di Colombo è un magnifico tempio buddista che unisce architettura singalese, thailandese e cinese, con statue, reliquie e una serena posizione lacustre.',
          },
          {
            type: 'Tour guidato',
            title: 'Galle Face Green',
            description: 'Galle Face Green a Colombo è una pittoresca passeggiata sul lungomare, perfetta per rilassanti camminate, splendidi tramonti e street food, con un’atmosfera vivace sull’Oceano Indiano.',
          },
          {
            type: 'Tour guidato',
            title: 'Mercato di Pettah',
            description: 'Il Colombo Fort Market è un vivace mercato che offre un mix di prodotti locali, abbigliamento, spezie e street food, per un’esperienza di shopping vibrante nel cuore della città.',
          },
          {
            type: 'Tour guidato',
            title: 'Moschea Rossa (Jami Ul Alfar)',
            description: 'La Moschea Jami Ul Alfar, o Moschea Rossa di Colombo, è un monumento iconico con una sorprendente architettura rossa e bianca, che offre uno sguardo sul ricco patrimonio islamico dello Sri Lanka.',
          },
        ],
      },
    ],
  },
  es: {
    altPlan: {
      labels: [
        'Plan A: Wilpattu, Sigiriya, Kandy, Ella, Mirissa, Kalutara',
        'Plan B: Anuradhapura, Polonnaruwa, Kandy, Ella, Yala, Kalutara, Colombo',
      ],
      note: 'Elija su ruta. Ambos planes duran 10 días y el precio es el mismo.',
      days: [
        {
          title: 'Aeropuerto, Anuradhapura, Sigiriya',
          activities: [
            {
              type: 'Traslado',
              title: 'Recogida en el aeropuerto y viaje a Anuradhapura',
              description: 'Su conductor de habla inglesa le recibe en el aeropuerto internacional Bandaranaike y viajan al norte hasta Anuradhapura en un vehículo privado con aire acondicionado.',
            },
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
              type: 'Cultura',
              title: 'Templo de Isurumuniya',
              description: 'Visite el antiguo templo rupestre de Isurumuniya, conocido por sus figuras talladas en piedra, y vea en la ciudad sagrada la estatua de Buda Samadhi y el estupa Jetavanaramaya. Después siga a Sigiriya.',
            },
            {
              type: 'Alojamiento',
              title: 'Kassapa Lions Rock, hotel de 4 estrellas',
              description: 'Noche en Kassapa Lions Rock, hotel de 4 estrellas (o similar). Con desayuno y cena.',
              extra: ['Desayuno y cena incluidos'],
            },
          ],
        },
        {
          title: 'Sigiriya, Polonnaruwa',
          activities: [
            {
              type: 'Experiencia rural',
              title: 'Recorrido por el pueblo de Hiriwadunna',
              description: 'Descubra la auténtica vida rural de Sri Lanka.',
            },
            {
              type: 'Cultura',
              title: 'Ciudad antigua de Polonnaruwa',
              description: 'Recorra la antigua capital, Patrimonio de la Humanidad de la UNESCO: el palacio real del rey Parakramabahu, el Vatadage, los Budas de Gal Vihara, Rankoth Vehera y Kiri Vehera.',
            },
            {
              type: 'Safari',
              title: 'Safari en jeep en Minneriya, Kaudulla o Hurulu Eco Park',
              description: 'Safari en jeep 4x4 en Minneriya, Kaudulla o Hurulu Eco Park, donde se reúnan más elefantes ese día. No se garantizan los avistamientos.',
            },
            {
              type: 'Alojamiento',
              title: 'Kassapa Lions Rock, hotel de 4 estrellas',
              description: 'Noche en Kassapa Lions Rock, hotel de 4 estrellas (o similar). Con desayuno y cena.',
              extra: ['Desayuno y cena incluidos'],
            },
          ],
        },
        {
          title: 'De Sigiriya a Kandy',
          activities: [
            {
              type: 'Cultura',
              title: 'Ascenso a la Roca del León de Sigiriya',
              description: 'Suba a la fortaleza de Sigiriya, Patrimonio de la Humanidad de la UNESCO. Recorra los jardines de agua, vea los frescos y cruce las Garras del León antes de llegar a la cima. Cuente unas 3 horas.',
            },
            {
              type: 'Cultura',
              title: 'Templo de las Cuevas de Dambulla',
              description: 'De camino a Kandy, visite el templo de las cuevas de Dambulla, Patrimonio de la UNESCO, con techos pintados y muchas estatuas de Buda.',
            },
            {
              type: 'Cultura',
              title: 'Jardín de especias de Matale',
              description: 'Visite un jardín de especias en Matale y descubra la canela, el cardamomo, la pimienta y el clavo, y cómo se usan en la cocina de Sri Lanka. Cuente aproximadamente 1 hora.',
            },
            {
              type: 'Sitio Patrimonio de la Humanidad',
              title: 'Templo del Diente de Buda',
              description: 'Visite el templo budista más sagrado de Sri Lanka, en Kandy.',
            },
            {
              type: 'Cultura',
              title: 'Espectáculo cultural de danza en Kandy',
              description: 'Disfrute por la tarde de la danza tradicional kandiana, los tambores y los trajes de colores. El espectáculo dura aproximadamente 1 hora.',
            },
            {
              type: 'Naturaleza',
              title: 'Mirador de Kandy',
              description: 'Pare en el mirador de Kandy para disfrutar de las vistas de la ciudad, las colinas verdes y el lago de Kandy, y después regístrese en el hotel.',
            },
            {
              type: 'Alojamiento',
              title: 'Thilanka Hotel Kandy, hotel de 4 estrellas',
              description: 'Noche en Thilanka Hotel Kandy, hotel de 4 estrellas (o similar). Con desayuno y cena.',
              extra: ['Desayuno y cena incluidos'],
            },
          ],
        },
        {
          title: 'De Kandy a Nuwara Eliya',
          activities: [
            {
              type: 'Visite cultural',
              title: 'Torre de Ambuluwawa',
              description: 'Visite la torre de Ambuluwawa cerca de Gampola, un santuario multirreligioso en una colina. Suba la escalera de caracol hasta la cima para una impresionante vista de 360° de las tierras altas centrales.',
            },
            {
              type: 'Cultura',
              title: 'Museo de gemas',
              description: 'Conozca los famosos zafiros de Sri Lanka y otras piedras preciosas, desde la extracción hasta el tallado y la joyería. Cualquier compra es opcional. Cuente aproximadamente 1 hora.',
            },
            {
              type: 'Naturaleza',
              title: 'Cascada de Ramboda',
              description: 'Pare en las cascadas de Ramboda, de las más altas de Sri Lanka, rodeadas de colinas verdes. Almuerzo cercano con vistas a las montañas.',
            },
            {
              type: 'Naturaleza',
              title: 'Plantación y fábrica de té',
              description: 'Pasee por las plantaciones de té, vea cómo se elabora el té de Ceilán y disfrute de una taza recién hecha, según la disponibilidad de la fábrica. Después continúe a Nuwara Eliya, conocida como la “Pequeña Inglaterra”.',
            },
            {
              type: 'Alojamiento',
              title: 'Oak Ray Summer Hill Breeze Hotel, hotel de 4 estrellas',
              description: 'Noche en Oak Ray Summer Hill Breeze Hotel, hotel de 4 estrellas (o similar). Con desayuno y cena.',
              extra: ['Desayuno y cena incluidos'],
            },
          ],
        },
        {
          title: 'De Nuwara Eliya a Ella',
          activities: [
            {
              type: 'Viaje en tren',
              title: 'Tren panorámico de Nanu Oya a Ella',
              description: 'Tras el desayuno, traslado a la estación de Nanu Oya y viaje en el famoso tren de las tierras altas hasta Ella (unas 3 horas), entre plantaciones de té, túneles y aldeas. Este viaje se incluye sin coste, sujeto a disponibilidad y confirmación de billetes. Su conductor le espera en la estación de Ella.',
            },
            {
              type: 'Cultura',
              title: 'Puente de los Nueve Arcos',
              description: 'Visite el Puente de los Nueve Arcos, un puente ferroviario de la época colonial rodeado de colinas de té y selva. Paseo panorámico y fotos.',
            },
            {
              type: 'Senderismo',
              title: 'Little Adam’s Peak',
              description: 'Una caminata fácil entre plantaciones de té hasta Little Adam’s Peak, con amplias vistas de las colinas de Ella. Depende del tiempo y de la luz del día.',
            },
            {
              type: 'Aventura',
              title: 'Flying Ravana Zipline (opcional)',
              description: 'Vuele sobre los verdes valles de Ella en la Flying Ravana Zipline, una aventura opcional para quienes buscan un poco más de emoción. La entrada de la tirolina se paga en el lugar si decide participar.',
            },
            {
              type: 'Tour por la ciudad',
              title: 'Tour nocturno por Ella',
              description: 'Una breve visita del encantador pueblo de Ella, con vistas al Ella Gap y los valles cercanos, ambiente tranquilo y muchas oportunidades para fotos.',
            },
            {
              type: 'Alojamiento',
              title: 'La Ella Breeze Hotel, hotel de 5 estrellas',
              description: 'Noche en La Ella Breeze Hotel, hotel de 5 estrellas (o similar). Con desayuno y cena.',
              extra: ['Desayuno y cena incluidos'],
            },
          ],
        },
        {
          title: 'Ella, Yala, Mirissa',
          activities: [
            {
              type: 'Naturaleza',
              title: 'Cascadas de Ravana',
              description: 'Tras el desayuno en Ella, pare en las cascadas de Ravana para ver el agua caer entre las rocas y hacer fotos. Después siga hacia el sur en dirección a Yala.',
            },
            {
              type: 'Safari',
              title: 'Safari en jeep por el Parque Nacional de Yala',
              description: 'Tras el almuerzo cerca de Yala, un safari en jeep 4x4 de 3 a 4 horas para buscar leopardos, elefantes, cocodrilos, ciervos y aves. No se garantizan los avistamientos. Después, de 2 a 3 horas de viaje hasta la costa sur.',
            },
            {
              type: 'Alojamiento',
              title: 'Randiya Sea View Hotel Mirissa, hotel de 4 estrellas',
              description: 'Noche en el Randiya Sea View Hotel Mirissa, hotel de 4 estrellas (o similar). Con desayuno y cena.',
              extra: ['Hotel 4 estrellas (Premium)', 'Baño privado', 'Desayuno', 'Cena incluida'],
            },
          ],
        },
        {
          title: 'De Mirissa a Kalutara',
          activities: [
            {
              type: 'Naturaleza',
              title: 'Avistamiento de ballenas en Mirissa',
              description: 'Suba temprano (hacia las 6:00) a un barco de avistamiento de ballenas en Mirissa y busque ballenas azules, cachalotes y delfines en el océano Índico. No se garantizan los avistamientos.',
            },
            {
              type: 'Cultura',
              title: 'Fuerte de Galle',
              description: 'Pasee por las murallas y calles del fuerte holandés de Galle, Patrimonio de la UNESCO, con su faro, iglesias antiguas y vistas al mar.',
            },
            {
              type: 'Safari en barco',
              title: 'Safari en barco por el río Madu',
              description: 'Disfrute de un pintoresco safari en barco por los manglares y pequeñas islas del río Madu. Visite plantaciones tradicionales de canela y explore uno de los ecosistemas de humedales más bellos de Sri Lanka.',
            },
            {
              type: 'Naturaleza',
              title: 'Centro de tortugas marinas de Kosgoda',
              description: 'Visite el centro de conservación de tortugas marinas de Kosgoda, vea tortugas de distintas edades y conozca cómo se protegen los huevos.',
            },
            {
              type: 'Alojamiento',
              title: 'Mermaid Hotel o Club Waskaduwa',
              description: 'Noche en el Mermaid Hotel o Club Waskaduwa (o similar), con desayuno y cena.',
              extra: ['Hotel 4 estrellas (Premium)', 'Baño privado', 'Desayuno', 'Cena incluida'],
            },
          ],
        },
        {
          title: 'Pesca en barco y playa en Kalutara',
          activities: [
            {
              type: 'Naturaleza',
              title: 'Pesca en barco en Kalutara (opcional)',
              description: 'Si lo desea, salga por la mañana en barca con pescadores locales de Kalutara. Si prefiere, puede relajarse en la playa de su hotel.',
            },
            {
              type: 'Naturaleza',
              title: 'Estancia en la playa',
              description: 'Relájese en la playa, nade o disfrute de las instalaciones del hotel. No hay programa fijo, así que puede descansar a su ritmo.',
            },
            {
              type: 'Alojamiento',
              title: 'Mermaid Hotel o Club Waskaduwa',
              description: 'Noche en el Mermaid Hotel o Club Waskaduwa (o similar), con desayuno y cena.',
              extra: ['Hotel 4 estrellas (Premium)', 'Baño privado', 'Desayuno', 'Cena incluida'],
            },
          ],
        },
        {
          title: 'Día de playa en Kalutara',
          activities: [
            {
              type: 'Naturaleza',
              title: 'Estancia en la playa',
              description: 'Relájese en la playa, nade o disfrute de las instalaciones del hotel. No hay programa fijo, así que puede descansar a su ritmo.',
            },
            {
              type: 'Alojamiento',
              title: 'Mermaid Hotel o Club Waskaduwa',
              description: 'Noche en el Mermaid Hotel o Club Waskaduwa (o similar), con desayuno y cena.',
              extra: ['Hotel 4 estrellas (Premium)', 'Baño privado', 'Desayuno', 'Cena incluida'],
            },
          ],
        },
        {
          title: 'Colombo y salida',
          activities: [
            {
              type: 'Visite guiada',
              title: 'Independence Memorial Hall',
              description: 'La Plaza de la Independencia en Colombo es un hito histórico construido para conmemorar la independencia de Sri Lanka, con una grandiosa arquitectura colonial, jardines exuberantes y un ambiente sereno.',
            },
            {
              type: 'Visite guiada',
              title: 'Templo Gangaramaya',
              description: 'El templo Gangaramaya en Colombo es un hermoso templo budista que combina arquitectura cingalesa, tailandesa y china, con estatuas, reliquias y un entorno junto al lago.',
            },
            {
              type: 'Visite guiada',
              title: 'Galle Face Green',
              description: 'Galle Face Green en Colombo es un pintoresco paseo frente al mar, ideal para caminatas relajantes, atardeceres impresionantes y comida callejera, con un ambiente animado junto al Océano Índico.',
            },
            {
              type: 'Cultura',
              title: 'Torre del Loto de Colombo',
              description: 'Visite la Torre del Loto de Colombo, la torre más alta del sur de Asia, con vistas a la ciudad y a la costa.',
            },
            {
              type: 'Visite guiada',
              title: 'Mezquita Roja (Mezquita Jami Ul Alfar)',
              description: 'La Mezquita Jami Ul Alfar, o Mezquita Roja de Colombo, es un hito icónico con una llamativa arquitectura roja y blanca, que ofrece una visión del rico patrimonio islámico de Sri Lanka.',
            },
            {
              type: 'Salida',
              title: 'Traslado al aeropuerto',
              description: 'Traslado privado de Colombo al aeropuerto internacional Bandaranaike para su vuelo de regreso. Planificamos la hora según su vuelo.',
            },
          ],
        },
      ],
    },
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
      'Diez días le permiten disfrutar de Sri Lanka a un ritmo humano: desde el territorio de los leopardos en Wilpattu y el sagrado árbol de la Bodhi en Anuradhapura, pasando por Sigiriya, Kandy, el puente Nine Arch en Ella y largos días de playa en la costa sur, hasta un final en Colombo. Este circuito privado combina dos safaris de fauna, bienestar ayurvédico, cascadas en el país del té y un tiempo relajado en la playa de Mirissa, con los manglares del río Madu, centros de conservación de tortugas e hitos de la capital como el Templo de Gangaramaya y Galle Face Green. Sundown Tours incluye nueve noches de alojamiento con desayuno y cena en hoteles de 4 estrellas, traslados al aeropuerto y un chofer de habla inglesa en un vehículo privado con aire acondicionado. Las entradas y los almuerzos se mantienen flexibles para que usted controle las paradas opcionales. Los días adicionales respecto a un itinerario de una semana significan menos conducción por cada punto destacado, espacio para visitas espontáneas a jardines de especias y suficientes mañanas de playa para relajarse de verdad, no solo fotografiar el océano y seguir adelante.',
    highlights: [
      'Safaris en jeep en Wilpattu y Minneriya, además de fauna al estilo Yala en el sur',
      'Lugares sagrados de Anuradhapura, Lion Rock de Sigiriya y templo de la Reliquia del Diente en Kandy',
      'Nine Arch Bridge en Ella, fábricas de té, cataratas de Ramboda y paisajes de las tierras altas',
      'Estancias prolongadas en las playas de Mirissa con visitas a centros de conservación de tortugas',
      'Recorrido por la ciudad de Colombo: Independence Square, Gangaramaya, Galle Face y mercados de Pettah',
    ],
    whoIsFor:
      'Ideal para viajeros con una semana completa de vacaciones más días de margen que prefieren profundidad a velocidad: familias con adolescentes, fotógrafos y visitantes recurrentes que añaden el patrimonio del centro norte a la ruta clásica del sur.',
    bestTimeNote:
      'De diciembre a abril es adecuado para las playas de las costas oeste y sur y el acceso a Wilpattu. De mayo a septiembre funciona bien si prioriza el Triángulo Cultural y no le importan algunas lluvias vespertinas ocasionales en las colinas.',
    faq: [
      {
        q: '¿En qué se diferencia el circuito de 10 días de sus itinerarios de 7 u 8 días?',
        a: 'Se añaden Wilpattu y Anuradhapura al inicio, dos noches de playa adicionales en Mirissa y un día completo de turismo en Colombo al final, con menos trayectos de varias horas concentrados en un solo día.',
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
            description: 'Explore el parque nacional más grande de Sri Lanka en un safari en 4x4 de 5 horas. Busque leopardos, osos bezudos, elefantes, ciervos, cocodrilos y una rica avifauna.',
          },
          {
            type: 'Alojamiento',
            title: 'Thimbiri Wewa Resort Wilpattu o Eagle Wilpattu Resort o Silimir Hotel, hotel de 4 estrellas',
            description: 'Noche en el Thimbiri Wewa Resort Wilpattu o Eagle Wilpattu Resort o Silimir Hotel, hotel de 4 estrellas (o similar), con desayuno y cena.',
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
            title: 'Kassapa Lions Rock, hotel de 4 estrellas',
            description: 'Noche en el Kassapa Lions Rock, hotel de 4 estrellas (o similar).',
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
            title: 'Kassapa Lions Rock, hotel de 4 estrellas',
            description: 'Noche en el Kassapa Lions Rock, hotel de 4 estrellas (o similar).',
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
            title: 'Thilanka Hotel Kandy, hotel de 4 estrellas',
            description: 'Noche en Thilanka Hotel Kandy, hotel de 4 estrellas (o similar) en Kandy, con desayuno y cena.',
            extra: ['Hotel 4 estrellas (Premium)', 'Baño privado', 'Desayuno', 'Cena incluida'],
          },
        ],
      },
      {
        title: 'Kandy, Nuwara Eliya',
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
            title: 'Oak Ray Summer Hill Breeze Hotel (4 estrellas) u Oak Ray Misty Hills (5 estrellas)',
            description: 'Noche en el Oak Ray Summer Hill Breeze Hotel, hotel de 4 estrellas, o en el Oak Ray Misty Hills, hotel de 5 estrellas (o similar), en Nuwara Eliya. Con desayuno y cena.',
            extra: ['Hotel 4 / 5 estrellas (Premium)', 'Baño privado', 'Desayuno', 'Cena incluida'],
          },
        ],
      },
      {
        title: 'Nuwara Eliya, Ella',
        activities: [
          {
            type: 'Viaje en tren',
            title: 'Viaje panorámico en tren de Nanu Oya a Ella',
            description: 'Viva el famoso viaje en tren de Ella, uno de los más bonitos del mundo, entre plantaciones de té, montañas neblinosas, túneles y cascadas, con panorámicas espectaculares.',
          },
          {
            type: 'Lugar emblemático',
            title: 'Nine Arch Bridge',
            description: 'Visite el famoso puente ferroviario de la época colonial.',
          },
          {
            type: 'Aventura',
            title: 'Flying Ravana Zipline (opcional)',
            description: 'Vuele sobre los verdes valles de Ella en la Flying Ravana Zipline, una aventura opcional para quienes buscan un poco más de emoción. La entrada de la tirolina se paga en el lugar si decide participar.',
          },
          {
            type: 'Tour por la ciudad',
            title: 'Tour nocturno por Ella',
            description: 'Una breve visita del encantador pueblo de Ella, con vistas al Ella Gap y los valles cercanos, ambiente tranquilo y muchas oportunidades para fotos.',
          },
          {
            type: 'Alojamiento',
            title: 'La Ella Breeze Hotel, hotel de 5 estrellas',
            description: 'Noche en el La Ella Breeze Hotel, hotel de 5 estrellas (o similar), en Ella. Con desayuno y cena.',
            extra: ['Hotel 5 estrellas (Premium)', 'Baño privado', 'Desayuno', 'Cena incluida'],
          },
        ],
      },
      {
        title: 'Ella, Mirissa',
        activities: [
          {
            type: 'Mirador',
            title: 'Little Adam’s Peak',
            description: 'Una caminata fácil de 30 a 45 minutos entre campos de té lleva al Little Adam’s Peak, con vista panorámica del Ella Gap, apta para casi todos.',
          },
          {
            type: 'Cascada',
            title: 'Cascadas de Ravana',
            description: 'Parada en las anchas cascadas de Ravana cerca de Ella, ligadas según la leyenda al Ramayana, una pausa refrescante con aire puro de montaña.',
          },
          {
            type: 'Visita a la playa',
            title: 'Playa de Mirissa',
            description: 'Relájese en la playa de Mirissa o disfrute, de forma opcional, de un avistamiento de ballenas y las vistas costeras.',
          },
          {
            type: 'Alojamiento',
            title: 'Randiya Sea View Hotel Mirissa, hotel de 4 estrellas',
            description: 'Noche en el Randiya Sea View Hotel Mirissa, hotel de 4 estrellas (o similar). Con desayuno y cena.',
            extra: ['Hotel 4 estrellas (Premium)', 'Baño privado', 'Desayuno', 'Cena incluida'],
          },
        ],
      },
      {
        title: 'Playa de Mirissa',
        activities: [
          {
            type: 'Visita a la playa',
            title: 'Playa de Mirissa',
            description: 'Relájese en la playa de Mirissa o disfrute, de forma opcional, de un avistamiento de ballenas y las vistas costeras.',
          },
          {
            type: 'Alojamiento',
            title: 'Randiya Sea View Hotel Mirissa, hotel de 4 estrellas',
            description: 'Noche en el Randiya Sea View Hotel Mirissa, hotel de 4 estrellas (o similar). Con desayuno y cena.',
            extra: ['Hotel 4 estrellas (Premium)', 'Baño privado', 'Desayuno', 'Cena incluida'],
          },
        ],
      },
      {
        title: 'Actividades acuáticas hacia Kalutara',
        activities: [
          {
            type: 'Visite guiada',
            title: 'Memorial del Tsunami de Peraliya',
            description: 'El Memorial del Tsunami de Peraliya honra a las víctimas del tsunami de 2004, con una imponente estatua de Buda como símbolo de paz y recuerdo cerca del lugar del peor desastre de tsunami de Sri Lanka.',
          },
          {
            type: 'Conservación de fauna',
            title: 'Visita al centro de tortugas de Koggala',
            description: 'Visite el criadero y centro de conservación de tortugas de Koggala, donde se protegen y rehabilitan tortugas marinas en peligro. Descubra los esfuerzos de conservación marina de Sri Lanka y observe a las crías en los tanques de cría.',
          },
          {
            type: 'Safari en barco',
            title: 'Safari en barco por el río Madu',
            description: 'Disfrute de un pintoresco safari en barco por los manglares y pequeñas islas del río Madu. Visite plantaciones tradicionales de canela y explore uno de los ecosistemas de humedales más bellos de Sri Lanka.',
          },
          {
            type: 'Alojamiento',
            title: 'Mermaid Hotel o Club Waskaduwa',
            description: 'Noche en el Mermaid Hotel o Club Waskaduwa (o similar), con desayuno y cena.',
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
            description: 'El Memorial del Tsunami de Peraliya honra a las víctimas del tsunami de 2004, con una imponente estatua de Buda como símbolo de paz y recuerdo cerca del lugar del peor desastre de tsunami de Sri Lanka.',
          },
          {
            type: 'Visite guiada',
            title: 'Independence Memorial Hall',
            description: 'La Plaza de la Independencia en Colombo es un hito histórico construido para conmemorar la independencia de Sri Lanka, con una grandiosa arquitectura colonial, jardines exuberantes y un ambiente sereno.',
          },
          {
            type: 'Visite guiada',
            title: 'Templo Gangaramaya',
            description: 'El templo Gangaramaya en Colombo es un hermoso templo budista que combina arquitectura cingalesa, tailandesa y china, con estatuas, reliquias y un entorno junto al lago.',
          },
          {
            type: 'Visite guiada',
            title: 'Galle Face Green',
            description: 'Galle Face Green en Colombo es un pintoresco paseo frente al mar, ideal para caminatas relajantes, atardeceres impresionantes y comida callejera, con un ambiente animado junto al Océano Índico.',
          },
          {
            type: 'Visite guiada',
            title: 'Mercado de Pettah',
            description: 'El Colombo Fort Market es un animado centro que ofrece una mezcla de productos locales, ropa, especias y comida callejera, brindando una vibrante experiencia de compras en el corazón de la ciudad.',
          },
          {
            type: 'Visite guiada',
            title: 'Mezquita Roja (Mezquita Jami Ul Alfar)',
            description: 'La Mezquita Jami Ul Alfar, o Mezquita Roja de Colombo, es un hito icónico con una llamativa arquitectura roja y blanca, que ofrece una visión del rico patrimonio islámico de Sri Lanka.',
          },
        ],
      },
    ],
  },
  pl: {
    altPlan: {
      labels: [
        'Plan A: Wilpattu, Sigiriya, Kandy, Ella, Mirissa, Kalutara',
        'Plan B: Anuradhapura, Polonnaruwa, Kandy, Ella, Yala, Kalutara, Colombo',
      ],
      note: 'Wybierzcie trasę. Oba plany trwają 10 dni, a cena jest taka sama.',
      days: [
        {
          title: 'Lotnisko, Anuradhapura, Sigiriya',
          activities: [
            {
              type: 'Transfer',
              title: 'Odbiór z lotniska i przejazd do Anuradhapury',
              description: 'Anglojęzyczny kierowca czeka na Was na lotnisku Bandaranaike, a potem jedziecie na północ do Anuradhapury prywatnym klimatyzowanym autem.',
            },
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
              type: 'Kultura',
              title: 'Świątynia Isurumuniya',
              description: 'Odwiedźcie dawną świątynię skalną Isurumuniya, znaną z kamiennych rzeźb, i zobaczcie w świętym mieście posąg Buddy Samadhi oraz stupę Jetavanaramaya. Potem jedziecie do Sigiriyi.',
            },
            {
              type: 'Nocleg',
              title: 'Kassapa Lions Rock, hotel 4 gwiazdki',
              description: 'Nocleg: Kassapa Lions Rock, hotel 4 gwiazdki (lub podobny). Ze śniadaniem i kolacją.',
              extra: ['Śniadanie i kolacja w cenie'],
            },
          ],
        },
        {
          title: 'Sigiriya, Polonnaruwa',
          activities: [
            {
              type: 'Doświadczenie wiejskie',
              title: 'Wycieczka do wioski Hiriwadunna',
              description: 'Poznaj autentyczne życie wiejskie Sri Lanki.',
            },
            {
              type: 'Kultura',
              title: 'Starożytne miasto Polonnaruwa',
              description: 'Zwiedźcie dawną stolicę z listy UNESCO: pałac króla Parakramabahu, Vatadage, posągi Buddy w Gal Vihara, Rankoth Vehera i Kiri Vehera.',
            },
            {
              type: 'Safari',
              title: 'Safari jeepem w Minneriya, Kaudulla lub Hurulu Eco Park',
              description: 'Safari jeepem 4x4 w Minneriya, Kaudulla lub Hurulu Eco Park, tam gdzie danego dnia zbiera się najwięcej słoni. Obserwacje nie są gwarantowane.',
            },
            {
              type: 'Nocleg',
              title: 'Kassapa Lions Rock, hotel 4 gwiazdki',
              description: 'Nocleg: Kassapa Lions Rock, hotel 4 gwiazdki (lub podobny). Ze śniadaniem i kolacją.',
              extra: ['Śniadanie i kolacja w cenie'],
            },
          ],
        },
        {
          title: 'Z Sigiriyi do Kandy',
          activities: [
            {
              type: 'Kultura',
              title: 'Wejście na Lwią Skałę w Sigiriyi',
              description: 'Wejdźcie na twierdzę Sigiriya, wpisaną na listę UNESCO. Przejdziecie przez ogrody wodne, zobaczycie freski i miniecie Łapy Lwa przed dotarciem na szczyt. Zaplanujcie około 3 godzin.',
            },
            {
              type: 'Kultura',
              title: 'Świątynia jaskiniowa w Dambulli',
              description: 'W drodze do Kandy odwiedźcie świątynię jaskiniową w Dambulli z listy UNESCO, z malowanymi sklepieniami i wieloma posągami Buddy.',
            },
            {
              type: 'Kultura',
              title: 'Ogród przypraw w Matale',
              description: 'Zatrzymajcie się w ogrodzie przypraw w Matale, aby poznać cynamon, kardamon, pieprz i goździki oraz ich rolę w kuchni Sri Lanki. Zaplanujcie około 1 godziny.',
            },
            {
              type: 'Obiekt UNESCO',
              title: 'Świątynia Zęba Buddy',
              description: 'Odwiedź najświętszą buddyjską świątynię Sri Lanki w Kandy.',
            },
            {
              type: 'Kultura',
              title: 'Pokaz tańca kulturowego w Kandy',
              description: 'Wieczór z tradycyjnym tańcem kandyjskim, bębnami i kolorowymi strojami. Pokaz trwa około 1 godziny.',
            },
            {
              type: 'Przyroda',
              title: 'Punkt widokowy w Kandy',
              description: 'Zatrzymajcie się na punkcie widokowym w Kandy, skąd widać miasto, zielone wzgórza i jezioro Kandy, a potem zameldujcie się w hotelu.',
            },
            {
              type: 'Nocleg',
              title: 'Thilanka Hotel Kandy, hotel 4 gwiazdki',
              description: 'Nocleg: Thilanka Hotel Kandy, hotel 4 gwiazdki (lub podobny). Ze śniadaniem i kolacją.',
              extra: ['Śniadanie i kolacja w cenie'],
            },
          ],
        },
        {
          title: 'Z Kandy do Nuwara Eliya',
          activities: [
            {
              type: 'Wizyta kulturalna',
              title: 'Wieża Ambuluwawa',
              description: 'Odwiedź wieżę Ambuluwawa koło Gampoli, wielowyznaniowe sanktuarium na wzgórzu. Wejdź spiralnymi schodami na szczyt, by zobaczyć zapierającą dech panoramę 360° centralnych wyżyn.',
            },
            {
              type: 'Kultura',
              title: 'Muzeum kamieni szlachetnych',
              description: 'Poznajcie słynne szafiry Sri Lanki i inne kamienie szlachetne, od wydobycia po szlifowanie i jubilerstwo. Zakupy są dobrowolne. Zaplanujcie około 1 godziny.',
            },
            {
              type: 'Przyroda',
              title: 'Wodospad Ramboda',
              description: 'Zatrzymajcie się przy wodospadzie Ramboda, jednym z najwyższych na Sri Lance, wśród zielonych wzgórz. W pobliżu zjecie lunch z widokiem na góry.',
            },
            {
              type: 'Przyroda',
              title: 'Plantacja i fabryka herbaty',
              description: 'Przejdźcie się po zielonych plantacjach, zobaczcie, jak powstaje herbata ceylońska, i wypijcie świeżą filiżankę, o ile fabryka będzie dostępna. Potem jedziecie do Nuwara Eliya, zwanej „Małą Anglią”.',
            },
            {
              type: 'Nocleg',
              title: 'Oak Ray Summer Hill Breeze Hotel, hotel 4 gwiazdki',
              description: 'Nocleg: Oak Ray Summer Hill Breeze Hotel, hotel 4 gwiazdki (lub podobny). Ze śniadaniem i kolacją.',
              extra: ['Śniadanie i kolacja w cenie'],
            },
          ],
        },
        {
          title: 'Z Nuwara Eliya do Elli',
          activities: [
            {
              type: 'Przejazd pociągiem',
              title: 'Widokowy przejazd pociągiem z Nanu Oya do Elli',
              description: 'Po śniadaniu transfer na stację Nanu Oya i przejazd słynnym pociągiem przez góry do Elli (około 3 godzin), obok plantacji herbaty, tuneli i wiosek. Przejazd jest w cenie, o ile bilety będą dostępne i potwierdzone. Kierowca czeka na Was na stacji w Elli.',
            },
            {
              type: 'Kultura',
              title: 'Most Dziewięciu Łuków',
              description: 'Odwiedźcie Most Dziewięciu Łuków, kolonialny most kolejowy wśród herbacianych wzgórz i dżungli. Spacer z pięknymi widokami i zdjęciami.',
            },
            {
              type: 'Wędrówka',
              title: 'Little Adam’s Peak',
              description: 'Łatwa wędrówka przez plantacje herbaty na Little Adam’s Peak z szerokim widokiem na wzgórza Elli. Zależy od pogody i światła dziennego.',
            },
            {
              type: 'Przygoda',
              title: 'Flying Ravana Zipline (opcjonalnie)',
              description: 'Przelećcie nad zielonymi dolinami Elli na Flying Ravana Zipline, opcjonalnej przygodzie dla gości, którzy chcą trochę więcej emocji. Bilet na tyrolkę opłaca się na miejscu, jeśli zdecydują się Państwo wziąć udział.',
            },
            {
              type: 'Zwiedzanie miasta',
              title: 'Wieczorne zwiedzanie Elli',
              description: 'Krótkie zwiedzanie uroczego górskiego miasteczka Ella, z widokiem na Ella Gap i okoliczne doliny, spokojna atmosfera i wiele okazji do zdjęć.',
            },
            {
              type: 'Nocleg',
              title: 'La Ella Breeze Hotel, hotel 5 gwiazdek',
              description: 'Nocleg: La Ella Breeze Hotel, hotel 5 gwiazdek (lub podobny). Ze śniadaniem i kolacją.',
              extra: ['Śniadanie i kolacja w cenie'],
            },
          ],
        },
        {
          title: 'Ella, Yala, Mirissa',
          activities: [
            {
              type: 'Przyroda',
              title: 'Wodospady Ravana',
              description: 'Po śniadaniu w Elli zatrzymajcie się przy wodospadach Ravana, aby zobaczyć spadającą po skałach wodę i zrobić zdjęcia. Potem jedziecie na południe w stronę Yali.',
            },
            {
              type: 'Safari',
              title: 'Safari jeepem w Parku Narodowym Yala',
              description: 'Po lunchu koło Yali czeka Was 3 do 4 godzinne safari jeepem 4x4, podczas którego wypatrujecie lampartów, słoni, krokodyli, jeleni i ptaków. Obserwacje nie są gwarantowane. Potem 2 do 3 godziny jazdy na południowe wybrzeże.',
            },
            {
              type: 'Nocleg',
              title: 'Randiya Sea View Hotel Mirissa, hotel 4 gwiazdki',
              description: 'Nocleg w Randiya Sea View Hotel Mirissa, hotelu 4 gwiazdki (lub podobnym). Ze śniadaniem i kolacją.',
              extra: ['Hotel czterogwiazdkowy (premium)', 'Prywatna łazienka', 'Śniadanie', 'Kolacja w cenie'],
            },
          ],
        },
        {
          title: 'Z Mirissy do Kalutary',
          activities: [
            {
              type: 'Przyroda',
              title: 'Obserwacja wielorybów w Mirissie',
              description: 'Wczesnym rankiem (około 6:00) wejdźcie na łódź do obserwacji wielorybów w Mirissie i wypatrujcie płetwali błękitnych, kaszalotów i delfinów na Oceanie Indyjskim. Obserwacje nie są gwarantowane.',
            },
            {
              type: 'Kultura',
              title: 'Fort Galle',
              description: 'Przejdźcie się po murach i uliczkach holenderskiego fortu w Galle z listy UNESCO, z latarnią morską, starymi kościołami i widokiem na morze.',
            },
            {
              type: 'Safari łodzią',
              title: 'Safari łodzią po rzece Madu',
              description: 'Doświadcz malowniczego safari łodzią przez lasy namorzynowe i małe wyspy rzeki Madu. Odwiedź tradycyjne plantacje cynamonu i odkryj jeden z najpiękniejszych ekosystemów podmokłych Sri Lanki.',
            },
            {
              type: 'Przyroda',
              title: 'Centrum ochrony żółwi morskich w Kosgodzie',
              description: 'Odwiedźcie centrum ochrony żółwi morskich w Kosgodzie, zobaczcie żółwie w różnym wieku i dowiedzcie się, jak chroni się jaja.',
            },
            {
              type: 'Nocleg',
              title: 'Mermaid Hotel lub Club Waskaduwa',
              description: 'Nocleg w Mermaid Hotel lub Club Waskaduwa (lub podobnym), ze śniadaniem i kolacją.',
              extra: ['Hotel czterogwiazdkowy (premium)', 'Prywatna łazienka', 'Śniadanie', 'Kolacja w cenie'],
            },
          ],
        },
        {
          title: 'Połów z łodzi i plaża w Kalutarze',
          activities: [
            {
              type: 'Przyroda',
              title: 'Połów z łodzi w Kalutarze (opcjonalnie)',
              description: 'Na życzenie wypłyniecie rano łodzią z lokalnymi rybakami z Kalutary. Jeśli wolicie, odpocznijcie na plaży przy hotelu.',
            },
            {
              type: 'Przyroda',
              title: 'Pobyt na plaży',
              description: 'Odpoczywajcie na plaży, pływajcie lub korzystajcie z udogodnień hotelu. Nie ma stałego programu, więc odpoczywacie we własnym tempie.',
            },
            {
              type: 'Nocleg',
              title: 'Mermaid Hotel lub Club Waskaduwa',
              description: 'Nocleg w Mermaid Hotel lub Club Waskaduwa (lub podobnym), ze śniadaniem i kolacją.',
              extra: ['Hotel czterogwiazdkowy (premium)', 'Prywatna łazienka', 'Śniadanie', 'Kolacja w cenie'],
            },
          ],
        },
        {
          title: 'Pobyt na plaży w Kalutarze',
          activities: [
            {
              type: 'Przyroda',
              title: 'Pobyt na plaży',
              description: 'Odpoczywajcie na plaży, pływajcie lub korzystajcie z udogodnień hotelu. Nie ma stałego programu, więc odpoczywacie we własnym tempie.',
            },
            {
              type: 'Nocleg',
              title: 'Mermaid Hotel lub Club Waskaduwa',
              description: 'Nocleg w Mermaid Hotel lub Club Waskaduwa (lub podobnym), ze śniadaniem i kolacją.',
              extra: ['Hotel czterogwiazdkowy (premium)', 'Prywatna łazienka', 'Śniadanie', 'Kolacja w cenie'],
            },
          ],
        },
        {
          title: 'Colombo i wylot',
          activities: [
            {
              type: 'Wycieczka z przewodnikiem',
              title: 'Independence Memorial Hall',
              description: 'Independence Square w Colombo to historyczny zabytek wzniesiony na pamiątkę niepodległości Sri Lanki, z okazałą kolonialną architekturą, bujnymi ogrodami i spokojną atmosferą.',
            },
            {
              type: 'Wycieczka z przewodnikiem',
              title: 'Świątynia Gangaramaya',
              description: 'Świątynia Gangaramaya w Colombo to piękna świątynia buddyjska łącząca architekturę syngaleską, tajską i chińską, z figurami, relikwiami i spokojnym otoczeniem nad jeziorem.',
            },
            {
              type: 'Wycieczka z przewodnikiem',
              title: 'Galle Face Green',
              description: 'Galle Face Green w Colombo to malownicza nadmorska promenada, idealna na relaksujące spacery, wspaniałe zachody słońca i street food, z żywą atmosferą nad Oceanem Indyjskim.',
            },
            {
              type: 'Kultura',
              title: 'Colombo Lotus Tower',
              description: 'Zobaczcie Colombo Lotus Tower, najwyższą wieżę Azji Południowej, z widokiem na miasto i wybrzeże.',
            },
            {
              type: 'Wycieczka z przewodnikiem',
              title: 'Czerwony Meczet (Meczet Jami Ul Alfar)',
              description: 'Meczet Jami Ul Alfar, znany jako Czerwony Meczet w Colombo, to ikoniczny zabytek o charakterystycznej architekturze w czerwieni i bieli, ukazujący bogate islamskie dziedzictwo Sri Lanki.',
            },
            {
              type: 'Wylot',
              title: 'Transfer na lotnisko',
              description: 'Prywatny transfer z Colombo na lotnisko Bandaranaike na lot powrotny. Godzinę dopasowujemy do Waszego lotu.',
            },
          ],
        },
      ],
    },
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
 'Dziesięć dni pozwala poznać Sri Lankę w komfortowym tempie, od terytorium lampartów w Wilpattu i świętego drzewa Bodhi w Anuradhapurze, przez Sigiriya, Kandy, most Nine Arch w Elli i długie dni na plaży na południowym wybrzeżu, aż po finał w Colombo. Ta prywatna wycieczka łączy dwa safari z dziką przyrodą, ajurwedyjską regenerację, wodospady w krainie herbaty i spokojny czas na plaży w Mirissie z namorzynami rzeki Madu, wylęgarniami żółwi i symbolami stolicy, takimi jak świątynia Gangaramaya i Galle Face Green. Sundown Tours obejmuje dziewięć nocy zakwaterowania ze śniadaniem i kolacją w hotelach czterogwiazdkowych, transfery na lotnisko oraz anglojęzycznego kierowcę w prywatnym klimatyzowanym pojeździe. Opłaty za wstęp i lunch pozostają elastyczne, dzięki czemu sami kontrolują Państwo opcjonalne przystanki. Dodatkowe dni w porównaniu z planem tygodniowym oznaczają mniej jazdy na każdą atrakcję, miejsce na spontaniczne wizyty w ogrodach przypraw i wystarczająco wiele plażowych poranków, by naprawdę odpocząć, a nie tylko sfotografować ocean i jechać dalej.',
 highlights: [
 'Safari jeepem w Wilpattu i Minneriya oraz spotkania z dziką przyrodą w stylu Yali na południu',
 'Święte miejsca Anuradhapury, Lion Rock w Sigiriya i Świątynia Zęba Buddy w Kandy',
 'Most Nine Arch w Elli, fabryki herbaty, wodospady Ramboda i krajobrazy górskiego kraju',
 'Wydłużone pobyty na plażach Mirissa z wizytami w ośrodkach ochrony żółwi',
 'Wycieczka po Colombo: Independence Square, Gangaramaya, Galle Face i targi Pettah',
 ],
 whoIsFor:
 'Najlepsza dla osób, które mają tydzień urlopu plus kilka dni zapasu i cenią głębię bardziej niż pośpiech, dla rodzin z nastolatkami, fotografów i powracających gości, którzy dodają do klasycznej trasy południowej dziedzictwo północy i centrum wyspy.',
 bestTimeNote:
 'Od grudnia do kwietnia najlepiej sprawdzają się plaże zachodniego i południowego wybrzeża oraz dostęp do Wilpattu. Od maja do września trasa sprawdza się dobrze, jeśli priorytetem jest Trójkąt Kulturowy i nie przeszkadzają Państwu okazjonalne popołudniowe deszcze w górach.',
 faq: [
 {
 q: 'Czym różni się dziesięciodniowa wycieczka od planów na 7 lub 8 dni?',
 a: 'Zyskują Państwo Wilpattu i Anuradhapurę na początku, dwie dodatkowe noce na plaży w okolicach Mirissy oraz cały dzień zwiedzania Colombo na koniec, z mniejszą liczbą wielogodzinnych przejazdów skupionych w jednym dniu.',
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
        description: 'Zwiedź największy park narodowy Sri Lanki podczas pięciogodzinnego safari terenowego 4x4. Wypatruj lampartów, niedźwiedzi wargaczy, słoni, jeleni, krokodyli i bogatego ptactwa.',
      },
      {
        type: 'Nocleg',
        title: 'Thimbiri Wewa Resort Wilpattu lub Eagle Wilpattu Resort lub Silimir Hotel, hotel 4 gwiazdki',
        description: 'Nocleg w Thimbiri Wewa Resort Wilpattu lub Eagle Wilpattu Resort lub Silimir Hotel, hotel 4 gwiazdki (lub podobnym), ze śniadaniem i kolacją.',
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
        title: 'Kassapa Lions Rock, hotel 4 gwiazdki',
        description: 'Nocleg w Kassapa Lions Rock, hotel 4 gwiazdki (lub podobnym).',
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
        title: 'Kassapa Lions Rock, hotel 4 gwiazdki',
        description: 'Nocleg w Kassapa Lions Rock, hotel 4 gwiazdki (lub podobnym).',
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
        title: 'Thilanka Hotel Kandy, hotel 4 gwiazdki',
        description: 'Nocleg w Thilanka Hotel Kandy, hotel 4 gwiazdki (lub podobnym) w Kandy, ze śniadaniem i kolacją.',
        extra: ['Hotel czterogwiazdkowy (premium)', 'Prywatna łazienka', 'Śniadanie', 'Kolacja w cenie'],
      },
    ],
  },
  {
    title: 'Kandy, Nuwara Eliya',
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
        title: 'Oak Ray Summer Hill Breeze Hotel (4 gwiazdki) lub Oak Ray Misty Hills (5 gwiazdek)',
        description: 'Nocleg w Oak Ray Summer Hill Breeze Hotel, hotelu 4 gwiazdki, lub w Oak Ray Misty Hills, hotelu 5 gwiazdek (lub podobnym), w Nuwara Eliya. Ze śniadaniem i kolacją.',
        extra: ['Hotel 4 lub 5 gwiazdek (premium)', 'Prywatna łazienka', 'Śniadanie', 'Kolacja w cenie'],
      },
    ],
  },
  {
    title: 'Nuwara Eliya, Ella',
    activities: [
      {
        type: 'Przejazd pociągiem',
        title: 'Malownicza podróż pociągiem z Nanu Oya do Elli',
        description: 'Przeżyj słynny przejazd pociągiem przez Ellę, jeden z najpiękniejszych na świecie, wśród plantacji herbaty, mglistych gór, tuneli i wodospadów, z zapierającymi dech widokami.',
      },
      {
        type: 'Atrakcja',
        title: 'Most Nine Arch',
        description: 'Odwiedź słynny kolonialny most kolejowy.',
      },
      {
        type: 'Przygoda',
        title: 'Flying Ravana Zipline (opcjonalnie)',
        description: 'Przelećcie nad zielonymi dolinami Elli na Flying Ravana Zipline, opcjonalnej przygodzie dla gości, którzy chcą trochę więcej emocji. Bilet na tyrolkę opłaca się na miejscu, jeśli zdecydują się Państwo wziąć udział.',
      },
      {
        type: 'Zwiedzanie miasta',
        title: 'Wieczorne zwiedzanie Elli',
        description: 'Krótkie zwiedzanie uroczego górskiego miasteczka Ella, z widokiem na Ella Gap i okoliczne doliny, spokojna atmosfera i wiele okazji do zdjęć.',
      },
      {
        type: 'Nocleg',
        title: 'La Ella Breeze Hotel, hotel 5 gwiazdek',
        description: 'Nocleg w La Ella Breeze Hotel, hotelu 5 gwiazdek (lub podobnym), w Elli. Ze śniadaniem i kolacją.',
        extra: ['Hotel pięciogwiazdkowy (premium)', 'Prywatna łazienka', 'Śniadanie', 'Kolacja w cenie'],
      },
    ],
  },
  {
    title: 'Ella, Mirissa',
    activities: [
      {
        type: 'Punkt widokowy',
        title: 'Little Adam’s Peak',
        description: 'Łatwa wędrówka 30 do 45 minut wśród pol herbacianych prowadzi na Little Adam’s Peak, z panoramą Ella Gap, odpowiednia niemal dla wszystkich.',
      },
      {
        type: 'Wodospad',
        title: 'Wodospady Ravana',
        description: 'Postój przy szerokich wodospadach Ravana koło Elli, związanych według legendy z Ramajaną, odświeżająca przerwa z czystym górskim powietrzem.',
      },
      {
        type: 'Wizyta na plaży',
        title: 'Plaża Mirissa',
        description: 'Odpocznij na plaży Mirissa lub skorzystaj z opcjonalnej wycieczki na obserwację wielorybów, połączonej z widokami na wybrzeże.',
      },
      {
        type: 'Nocleg',
        title: 'Randiya Sea View Hotel Mirissa, hotel 4 gwiazdki',
        description: 'Nocleg w Randiya Sea View Hotel Mirissa, hotelu 4 gwiazdki (lub podobnym). Ze śniadaniem i kolacją.',
        extra: ['Hotel czterogwiazdkowy (premium)', 'Prywatna łazienka', 'Śniadanie', 'Kolacja w cenie'],
      },
    ],
  },
  {
    title: 'Plaża Mirissa',
    activities: [
      {
        type: 'Wizyta na plaży',
        title: 'Plaża Mirissa',
        description: 'Odpocznij na plaży Mirissa lub skorzystaj z opcjonalnej wycieczki na obserwację wielorybów, połączonej z widokami na wybrzeże.',
      },
      {
        type: 'Nocleg',
        title: 'Randiya Sea View Hotel Mirissa, hotel 4 gwiazdki',
        description: 'Nocleg w Randiya Sea View Hotel Mirissa, hotelu 4 gwiazdki (lub podobnym). Ze śniadaniem i kolacją.',
        extra: ['Hotel czterogwiazdkowy (premium)', 'Prywatna łazienka', 'Śniadanie', 'Kolacja w cenie'],
      },
    ],
  },
  {
    title: 'Atrakcje wodne w drodze do Kalutary',
    activities: [
      {
        type: 'Wycieczka z przewodnikiem',
        title: 'Pomnik Tsunami w Peraliya',
        description: 'Pomnik Tsunami w Peraliya czci pamięć ofiar tsunami z 2004 roku, z górującą figurą Buddy jako symbolem pokoju i pamięci, blisko miejsca najgorszej katastrofy tsunami w historii Sri Lanki.',
      },
      {
        type: 'Ochrona dzikiej przyrody',
        title: 'Wizyta w wylęgarni żółwi w Koggali',
        description: 'Odwiedź wylęgarnie i centrum ochrony żółwi w Koggali, gdzie chronione i przywracane do zdrowia są zagrożone żółwie morskie. Poznaj działania Sri Lanki na rzecz ochrony morskiej i zobacz małe żółwie w basenach wylęgowych.',
      },
      {
        type: 'Safari łodzią',
        title: 'Safari łodzią po rzece Madu',
        description: 'Doświadcz malowniczego safari łodzią przez lasy namorzynowe i małe wyspy rzeki Madu. Odwiedź tradycyjne plantacje cynamonu i odkryj jeden z najpiękniejszych ekosystemów podmokłych Sri Lanki.',
      },
      {
        type: 'Nocleg',
        title: 'Mermaid Hotel lub Club Waskaduwa',
        description: 'Nocleg w Mermaid Hotel lub Club Waskaduwa (lub podobnym), ze śniadaniem i kolacją.',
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
        description: 'Pomnik Tsunami w Peraliya czci pamięć ofiar tsunami z 2004 roku, z górującą figurą Buddy jako symbolem pokoju i pamięci, blisko miejsca najgorszej katastrofy tsunami w historii Sri Lanki.',
      },
      {
        type: 'Wycieczka z przewodnikiem',
        title: 'Independence Memorial Hall',
        description: 'Independence Square w Colombo to historyczny zabytek wzniesiony na pamiątkę niepodległości Sri Lanki, z okazałą kolonialną architekturą, bujnymi ogrodami i spokojną atmosferą.',
      },
      {
        type: 'Wycieczka z przewodnikiem',
        title: 'Świątynia Gangaramaya',
        description: 'Świątynia Gangaramaya w Colombo to piękna świątynia buddyjska łącząca architekturę syngaleską, tajską i chińską, z figurami, relikwiami i spokojnym otoczeniem nad jeziorem.',
      },
      {
        type: 'Wycieczka z przewodnikiem',
        title: 'Galle Face Green',
        description: 'Galle Face Green w Colombo to malownicza nadmorska promenada, idealna na relaksujące spacery, wspaniałe zachody słońca i street food, z żywą atmosferą nad Oceanem Indyjskim.',
      },
      {
        type: 'Wycieczka z przewodnikiem',
        title: 'Rynek Pettah',
        description: 'Colombo Fort Market to gwarne centrum handlowe z lokalnymi towarami, odzieżą, przyprawami i street foodem, pełne życia, w samym sercu miasta.',
      },
      {
        type: 'Wycieczka z przewodnikiem',
        title: 'Czerwony Meczet (Meczet Jami Ul Alfar)',
        description: 'Meczet Jami Ul Alfar, znany jako Czerwony Meczet w Colombo, to ikoniczny zabytek o charakterystycznej architekturze w czerwieni i bieli, ukazujący bogate islamskie dziedzictwo Sri Lanki.',
      },
    ],
  },
],
 },
  ru: {
    altPlan: {
      labels: [
        'План A: Вилпатту, Сигирия, Канди, Элла, Мирисса, Калутара',
        'План B: Анурадхапура, Полоннарува, Канди, Элла, Яла, Калутара, Коломбо',
      ],
      note: 'Выберите маршрут. Оба плана рассчитаны на 10 дней, цена одинаковая.',
      days: [
        {
          title: 'Аэропорт, Анурадхапура, Сигирия',
          activities: [
            {
              type: 'Трансфер',
              title: 'Встреча в аэропорту и дорога в Анурадхапуру',
              description: 'Англоговорящий водитель встретит вас в аэропорту Бандаранаике, затем вы поедете на север в Анурадхапуру на частном автомобиле с кондиционером.',
            },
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
              type: 'Культура',
              title: 'Храм Исурумуния',
              description: 'Посетите древний скальный храм Исурумуния с каменными скульптурами, а в священном городе увидите статую Будды Самадхи и ступу Джетаванарама. Затем дорога в Сигирию.',
            },
            {
              type: 'Проживание',
              title: 'Kassapa Lions Rock, отель 4 звезды',
              description: 'Ночь: Kassapa Lions Rock, отель 4 звезды (или подобный). С завтраком и ужином.',
              extra: ['Завтрак и ужин включены'],
            },
          ],
        },
        {
          title: 'Сигирия, Полоннарува',
          activities: [
            {
              type: 'Деревенский опыт',
              title: 'Экскурсия в деревню Хиривадунна',
              description: 'Познакомьтесь с подлинной сельской жизнью Шри Ланки.',
            },
            {
              type: 'Культура',
              title: 'Древний город Полоннарува',
              description: 'Осмотрите древнюю столицу из списка ЮНЕСКО: дворец короля Паракрамабаху, Ватадаге, статуи Будды Гал Вихара, Ранкот Вехера и Кири Вехера.',
            },
            {
              type: 'Сафари',
              title: 'Джип сафари в Миннерии, Каудулле или Хурулу Эко Парк',
              description: 'Сафари на джипе 4x4 в Миннерии, Каудулле или Хурулу Эко Парк, где в этот день собирается больше всего слонов. Встречи с животными не гарантируются.',
            },
            {
              type: 'Проживание',
              title: 'Kassapa Lions Rock, отель 4 звезды',
              description: 'Ночь: Kassapa Lions Rock, отель 4 звезды (или подобный). С завтраком и ужином.',
              extra: ['Завтрак и ужин включены'],
            },
          ],
        },
        {
          title: 'Из Сигирии в Канди',
          activities: [
            {
              type: 'Культура',
              title: 'Подъём на Львиную скалу Сигирия',
              description: 'Поднимитесь на крепость Сигирия, объект Всемирного наследия ЮНЕСКО. Вы пройдёте через водные сады, увидите фрески и минуете Лапы Льва, а затем выйдете на вершину. Закладывайте около 3 часов.',
            },
            {
              type: 'Культура',
              title: 'Пещерный храм Дамбулла',
              description: 'По дороге в Канди посетите пещерный храм Дамбулла из списка ЮНЕСКО с расписными сводами и множеством статуй Будды.',
            },
            {
              type: 'Культура',
              title: 'Сад специй в Матале',
              description: 'Остановитесь в саду специй в Матале, чтобы узнать о корице, кардамоне, перце и гвоздике и об их роли в кухне Шри-Ланки. Закладывайте около 1 часа.',
            },
            {
              type: 'Объект ЮНЕСКО',
              title: 'Храм Зуба Будды',
              description: 'Посетите самый священный буддийский храм Шри Ланки в Канди.',
            },
            {
              type: 'Культура',
              title: 'Культурное шоу танцев в Канди',
              description: 'Вечер традиционных кандийских танцев, барабанов и ярких костюмов. Шоу длится около 1 часа.',
            },
            {
              type: 'Природа',
              title: 'Смотровая площадка Канди',
              description: 'Остановитесь на смотровой площадке Канди, откуда открывается вид на город, зелёные холмы и озеро Канди, а затем заселитесь в отель.',
            },
            {
              type: 'Проживание',
              title: 'Thilanka Hotel Kandy, отель 4 звезды',
              description: 'Ночь: Thilanka Hotel Kandy, отель 4 звезды (или подобный). С завтраком и ужином.',
              extra: ['Завтрак и ужин включены'],
            },
          ],
        },
        {
          title: 'Из Канди в Нувара Элию',
          activities: [
            {
              type: 'Культурный визит',
              title: 'Башня Амбулувава',
              description: 'Посетите башню Амбулувава у Гамполы многоконфессиональное святилище на холме. Поднимитесь по спиральной лестнице на вершину ради захватывающего обзора на 360° на центральное нагорье.',
            },
            {
              type: 'Культура',
              title: 'Музей драгоценных камней',
              description: 'Узнайте о знаменитых сапфирах Шри-Ланки и других камнях: от добычи до огранки и ювелирного дела. Покупки по желанию. Закладывайте около 1 часа.',
            },
            {
              type: 'Природа',
              title: 'Водопад Рамбода',
              description: 'Остановитесь у водопада Рамбода, одного из самых высоких на Шри-Ланке, среди зелёных холмов. Рядом вас ждёт обед с видом на горы.',
            },
            {
              type: 'Природа',
              title: 'Чайная плантация и фабрика',
              description: 'Пройдитесь по зелёным чайным плантациям, посмотрите, как делают цейлонский чай, и выпейте свежую чашку, если фабрика примет гостей. Затем дорога в Нувара Элию, которую называют «Маленькой Англией».',
            },
            {
              type: 'Проживание',
              title: 'Oak Ray Summer Hill Breeze Hotel, отель 4 звезды',
              description: 'Ночь: Oak Ray Summer Hill Breeze Hotel, отель 4 звезды (или подобный). С завтраком и ужином.',
              extra: ['Завтрак и ужин включены'],
            },
          ],
        },
        {
          title: 'Из Нувара Элии в Эллу',
          activities: [
            {
              type: 'Поездка на поезде',
              title: 'Живописная поездка на поезде из Нану Ойя в Эллу',
              description: 'После завтрака трансфер на станцию Нану Ойя и поездка на знаменитом горном поезде в Эллу (около 3 часов) мимо чайных плантаций, тоннелей и деревень. Поездка включена бесплатно при наличии и подтверждении билетов. Водитель встретит вас на станции Элла.',
            },
            {
              type: 'Культура',
              title: 'Мост Девять арок',
              description: 'Посетите мост Девять арок, железнодорожный мост колониальной эпохи среди чайных холмов и джунглей. Живописная прогулка и фотографии.',
            },
            {
              type: 'Поход',
              title: 'Литл Адамс Пик',
              description: 'Лёгкий поход через чайные плантации на Литл Адамс Пик с широким видом на холмы Эллы. Зависит от погоды и светлого времени суток.',
            },
            {
              type: 'Приключение',
              title: 'Flying Ravana Zipline (по желанию)',
              description: 'Пролетите над зелёными долинами Эллы на Flying Ravana Zipline, дополнительном приключении для тех, кто хочет немного больше острых ощущений. Билет на зиплайн оплачивается на месте, если вы решите участвовать.',
            },
            {
              type: 'Обзор города',
              title: 'Вечерний тур по Элле',
              description: 'Короткая прогулка по очаровательному горному городку Элла с видом на Элла Гэп и окрестные долины спокойная атмосфера и множество мест для фото.',
            },
            {
              type: 'Проживание',
              title: 'La Ella Breeze Hotel, отель 5 звёзд',
              description: 'Ночь: La Ella Breeze Hotel, отель 5 звёзд (или подобный). С завтраком и ужином.',
              extra: ['Завтрак и ужин включены'],
            },
          ],
        },
        {
          title: 'Элла, Яла, Мирисса',
          activities: [
            {
              type: 'Природа',
              title: 'Водопады Равана',
              description: 'После завтрака в Элле остановитесь у водопадов Равана, чтобы увидеть, как вода падает по скалам, и сделать фото. Затем дорога на юг к Яле.',
            },
            {
              type: 'Сафари',
              title: 'Джип сафари в национальном парке Яла',
              description: 'После обеда возле Ялы вас ждёт сафари на джипе 4x4 на 3 до 4 часов: вы будете искать леопардов, слонов, крокодилов, оленей и птиц. Встречи с животными не гарантируются. Затем 2 до 3 часов пути к южному побережью.',
            },
            {
              type: 'Проживание',
              title: 'Randiya Sea View Hotel Mirissa, отель 4 звезды',
              description: 'Ночь в Randiya Sea View Hotel Mirissa, отеле 4 звезды (или подобном). С завтраком и ужином.',
              extra: ['Отель 4 звезды (Премиум)', 'Собственная ванная комната', 'Завтрак', 'Ужин включён'],
            },
          ],
        },
        {
          title: 'Из Мириссы в Калутару',
          activities: [
            {
              type: 'Природа',
              title: 'Наблюдение за китами в Мириссе',
              description: 'Рано утром (около 6:00) выйдите в Мириссе на лодке для наблюдения за китами и ищите синих китов, кашалотов и дельфинов в Индийском океане. Встречи не гарантируются.',
            },
            {
              type: 'Культура',
              title: 'Форт Галле',
              description: 'Прогуляйтесь по стенам и улочкам голландского форта Галле из списка ЮНЕСКО: маяк, старые церкви и вид на море.',
            },
            {
              type: 'Сафари на лодке',
              title: 'Сафари на лодке по реке Маду',
              description: 'Насладитесь живописным сафари на лодке через мангровые леса и небольшие острова реки Маду. Посетите традиционные плантации корицы и исследуйте одну из самых красивых заболоченных экосистем Шри Ланки.',
            },
            {
              type: 'Природа',
              title: 'Центр защиты морских черепах в Косгоде',
              description: 'Посетите центр защиты морских черепах в Косгоде, увидите черепах разного возраста и узнаете, как охраняют яйца.',
            },
            {
              type: 'Проживание',
              title: 'Mermaid Hotel или Club Waskaduwa',
              description: 'Ночь в Mermaid Hotel или Club Waskaduwa (или подобном), с завтраком и ужином.',
              extra: ['Отель 4 звезды (Премиум)', 'Собственная ванная комната', 'Завтрак', 'Ужин включён'],
            },
          ],
        },
        {
          title: 'Рыбалка и пляж в Калутаре',
          activities: [
            {
              type: 'Природа',
              title: 'Рыбалка на лодке в Калутаре (по желанию)',
              description: 'По запросу утром можно выйти на лодке с местными рыбаками из Калутары. Если хотите, проведите день на пляже у отеля.',
            },
            {
              type: 'Природа',
              title: 'Отдых на пляже',
              description: 'Отдыхайте на пляже, плавайте или пользуйтесь услугами отеля. Фиксированной программы нет, вы отдыхаете в своём темпе.',
            },
            {
              type: 'Проживание',
              title: 'Mermaid Hotel или Club Waskaduwa',
              description: 'Ночь в Mermaid Hotel или Club Waskaduwa (или подобном), с завтраком и ужином.',
              extra: ['Отель 4 звезды (Премиум)', 'Собственная ванная комната', 'Завтрак', 'Ужин включён'],
            },
          ],
        },
        {
          title: 'Пляжный день в Калутаре',
          activities: [
            {
              type: 'Природа',
              title: 'Отдых на пляже',
              description: 'Отдыхайте на пляже, плавайте или пользуйтесь услугами отеля. Фиксированной программы нет, вы отдыхаете в своём темпе.',
            },
            {
              type: 'Проживание',
              title: 'Mermaid Hotel или Club Waskaduwa',
              description: 'Ночь в Mermaid Hotel или Club Waskaduwa (или подобном), с завтраком и ужином.',
              extra: ['Отель 4 звезды (Премиум)', 'Собственная ванная комната', 'Завтрак', 'Ужин включён'],
            },
          ],
        },
        {
          title: 'Коломбо и вылет',
          activities: [
            {
              type: 'Экскурсия с гидом',
              title: 'Мемориальный зал Независимости',
              description: 'Площадь Независимости в Коломбо это исторический памятник, построенный в честь независимости Шри Ланки, с величественной колониальной архитектурой, пышными садами и умиротворяющей атмосферой.',
            },
            {
              type: 'Экскурсия с гидом',
              title: 'Храм Гангарамая',
              description: 'Храм Гангарамая в Коломбо это прекрасный буддийский храм, сочетающий ланкийскую, тайскую и китайскую архитектуру, со статуями, реликвиями и спокойной обстановкой у озера.',
            },
            {
              type: 'Экскурсия с гидом',
              title: 'Галле Фейс Грин',
              description: 'Галле Фейс Грин в Коломбо это живописная набережная, идеальная для неспешных прогулок, потрясающих закатов и уличной еды, с оживлённой атмосферой на берегу Индийского океана.',
            },
            {
              type: 'Культура',
              title: 'Башня Лотос в Коломбо',
              description: 'Посетите башню Лотос в Коломбо, самую высокую башню Южной Азии, с видом на город и побережье.',
            },
            {
              type: 'Экскурсия с гидом',
              title: 'Красная мечеть (мечеть Джами уль Альфар)',
              description: 'Мечеть Джами уль Альфар, известная как Красная мечеть Коломбо, знаковая достопримечательность с яркой красно белой архитектурой, раскрывающая богатое исламское наследие Шри Ланки.',
            },
            {
              type: 'Вылет',
              title: 'Трансфер в аэропорт',
              description: 'Частный трансфер из Коломбо в аэропорт Бандаранаике к обратному рейсу. Время подбираем под ваш рейс.',
            },
          ],
        },
      ],
    },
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
      'Десять дней позволяют изучить Шри Ланку в комфортном темпе от территории леопардов в Вилпатту и священного дерева Бодхи в Анурадхапуре через Сигирию, Канди, мост Девяти Арок в Элле и продолжительные пляжные дни на южном побережье до финала в Коломбо. Этот частный тур сочетает два сафари по дикой природе, аюрведический велнес, водопады в чайном крае и спокойное время на пляже Мирисса с мангровыми зарослями реки Маду, инкубаториями для черепах и достопримечательностями столицы, такими как храм Гангарамая и Галле Фейс Грин. Sundown Tours включает девять ночей проживания с завтраком и ужином в отелях категории 4 звезды, трансферы из аэропорта и в аэропорт и англоговорящего шофёра в частном кондиционированном автомобиле. Входные билеты и обеды остаются гибкими, чтобы вы сами контролировали дополнительные остановки. Дополнительные дни по сравнению с недельным маршрутом означают меньше времени в дороге на каждую достопримечательность, место для спонтанных визитов в сады специй и достаточно пляжных утр, чтобы действительно отдохнуть, а не просто сфотографировать океан и поехать дальше.',
    highlights: [
      'Джип сафари в Вилпатту и Миннерия, а также дикая природа в стиле Яла на юге',
      'Священные места Анурадхапура, Львиная скала в Сигирии и Храм Зуба Будды в Канди',
      'Мост Девяти Арок в Элле, чайные фабрики, водопады Рамбода и пейзажи горной страны',
      'Продолжительное пребывание на пляжах Мириссы с посещением центров охраны черепах',
      'Экскурсия по Коломбо: площадь Независимости, Гангарамая, Galle Face и рынки Петтах',
    ],
    whoIsFor:
      'Лучший вариант для путешественников с полной отпускной неделей плюс запасными днями, которые предпочитают глубину скорости: это семьи с подростками, фотографы и повторные гости, добавляющие к классическому южному маршруту наследие севера центральной части страны.',
    bestTimeNote:
      'С декабря по апрель подходит для пляжей западного и южного побережья и доступа к Вилпатту. С мая по сентябрь хорошо работает, если приоритетом является Культурный треугольник и вас не смущают периодические послеобеденные дожди в горах.',
    faq: [
      {
        q: 'Чем десятидневный тур отличается от ваших семидневного и восьмидневного маршрутов?',
        a: 'Вы получаете Вилпатту и Анурадхапуру в начале, две дополнительные пляжные ночи в районе Мириссы и полноценный день экскурсий по Коломбо в конце с меньшим количеством многочасовых переездов в один день.',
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
            description: 'Исследуйте крупнейший национальный парк Шри Ланки на пятичасовом сафари на джипе 4x4. Ищите леопардов, медведей губачей, слонов, оленей, крокодилов и разнообразных птиц.',
          },
          {
            type: 'Проживание',
            title: 'Thimbiri Wewa Resort Wilpattu или Eagle Wilpattu Resort или Silimir Hotel, отель 4 звезды',
            description: 'Ночь в Thimbiri Wewa Resort Wilpattu или Eagle Wilpattu Resort или Silimir Hotel, отель 4 звезды (или подобном), с завтраком и ужином.',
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
            title: 'Kassapa Lions Rock, отель 4 звезды',
            description: 'Ночь в Kassapa Lions Rock, отель 4 звезды (или подобном).',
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
            title: 'Kassapa Lions Rock, отель 4 звезды',
            description: 'Ночь в Kassapa Lions Rock, отель 4 звезды (или подобном).',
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
            title: 'Thilanka Hotel Kandy, отель 4 звезды',
            description: 'Ночь в Thilanka Hotel Kandy, отель 4 звезды (или подобном) в Канди, с завтраком и ужином.',
            extra: ['Отель 4 звезды (Премиум)', 'Собственная ванная комната', 'Завтрак', 'Ужин включён'],
          },
        ],
      },
      {
        title: 'Канди, Нувара Элия',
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
            title: 'Oak Ray Summer Hill Breeze Hotel (4 звезды) или Oak Ray Misty Hills (5 звёзд)',
            description: 'Ночь в Oak Ray Summer Hill Breeze Hotel, отеле 4 звезды, или в Oak Ray Misty Hills, отеле 5 звёзд (или подобном), в Нувара Элии. С завтраком и ужином.',
            extra: ['Отель 4 или 5 звёзд (Премиум)', 'Собственная ванная комната', 'Завтрак', 'Ужин включён'],
          },
        ],
      },
      {
        title: 'Нувара Элия, Элла',
        activities: [
          {
            type: 'Поездка на поезде',
            title: 'Живописная поездка на поезде от Нану Оя до Эллы',
            description: 'Совершите знаменитую поездку на поезде по Элле, одну из красивейших в мире среди чайных плантаций, туманных гор, тоннелей и водопадов с потрясающими видами.',
          },
          {
            type: 'Достопримечательность',
            title: 'Мост Девяти Арок',
            description: 'Посетите знаменитый железнодорожный мост колониальной эпохи.',
          },
          {
            type: 'Приключение',
            title: 'Flying Ravana Zipline (по желанию)',
            description: 'Пролетите над зелёными долинами Эллы на Flying Ravana Zipline, дополнительном приключении для тех, кто хочет немного больше острых ощущений. Билет на зиплайн оплачивается на месте, если вы решите участвовать.',
          },
          {
            type: 'Обзор города',
            title: 'Вечерний тур по Элле',
            description: 'Короткая прогулка по очаровательному горному городку Элла с видом на Элла Гэп и окрестные долины спокойная атмосфера и множество мест для фото.',
          },
          {
            type: 'Проживание',
            title: 'La Ella Breeze Hotel, отель 5 звёзд',
            description: 'Ночь в La Ella Breeze Hotel, отеле 5 звёзд (или подобном), в Элле. С завтраком и ужином.',
            extra: ['Отель 5 звёзд (Премиум)', 'Собственная ванная комната', 'Завтрак', 'Ужин включён'],
          },
        ],
      },
      {
        title: 'Элла, Мирисса',
        activities: [
          {
            type: 'Смотровая площадка',
            title: 'Малый пик Адама',
            description: 'Лёгкая прогулка от 30 до 45 минут среди чайных полей ведёт на Малый пик Адама с панорамой Элла Гэп подходит почти всем.',
          },
          {
            type: 'Водопад',
            title: 'Водопад Равана',
            description: 'Остановка у широкого водопада Равана близ Эллы, связанного по легенде с Рамаяной освежающая пауза с чистым горным воздухом.',
          },
          {
            type: 'Пляжный отдых',
            title: 'Пляж Мирисса',
            description: 'Отдохните на пляже Мирисса или, по желанию, отправьтесь на наблюдение за китами и полюбуйтесь побережьем.',
          },
          {
            type: 'Проживание',
            title: 'Randiya Sea View Hotel Mirissa, отель 4 звезды',
            description: 'Ночь в Randiya Sea View Hotel Mirissa, отеле 4 звезды (или подобном). С завтраком и ужином.',
            extra: ['Отель 4 звезды (Премиум)', 'Собственная ванная комната', 'Завтрак', 'Ужин включён'],
          },
        ],
      },
      {
        title: 'Пляж Мирисса',
        activities: [
          {
            type: 'Пляжный отдых',
            title: 'Пляж Мирисса',
            description: 'Отдохните на пляже Мирисса или, по желанию, отправьтесь на наблюдение за китами и полюбуйтесь побережьем.',
          },
          {
            type: 'Проживание',
            title: 'Randiya Sea View Hotel Mirissa, отель 4 звезды',
            description: 'Ночь в Randiya Sea View Hotel Mirissa, отеле 4 звезды (или подобном). С завтраком и ужином.',
            extra: ['Отель 4 звезды (Премиум)', 'Собственная ванная комната', 'Завтрак', 'Ужин включён'],
          },
        ],
      },
      {
        title: 'Водные развлечения на пути в Калутару',
        activities: [
          {
            type: 'Экскурсия с гидом',
            title: 'Мемориал цунами в Пералии',
            description: 'Мемориал цунами в Пералии чтит память жертв цунами 2004 года: возвышающаяся статуя Будды символизирует мир и память рядом с местом самой страшной катастрофы цунами в истории Шри Ланки.',
          },
          {
            type: 'Охрана дикой природы',
            title: 'Посещение центра охраны черепах в Коггале',
            description: 'Посетите инкубационную станцию и центр охраны черепах в Коггале, где находящиеся под угрозой морские черепахи получают защиту и реабилитацию. Узнайте о работе Шри Ланки по охране морской среды и понаблюдайте за детёнышами черепах в бассейнах инкубатора.',
          },
          {
            type: 'Сафари на лодке',
            title: 'Сафари на лодке по реке Маду',
            description: 'Насладитесь живописным сафари на лодке через мангровые леса и небольшие острова реки Маду. Посетите традиционные плантации корицы и исследуйте одну из самых красивых заболоченных экосистем Шри Ланки.',
          },
          {
            type: 'Проживание',
            title: 'Mermaid Hotel или Club Waskaduwa',
            description: 'Ночь в Mermaid Hotel или Club Waskaduwa (или подобном), с завтраком и ужином.',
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
            description: 'Мемориал цунами в Пералии чтит память жертв цунами 2004 года: возвышающаяся статуя Будды символизирует мир и память рядом с местом самой страшной катастрофы цунами в истории Шри Ланки.',
          },
          {
            type: 'Экскурсия с гидом',
            title: 'Мемориальный зал Независимости',
            description: 'Площадь Независимости в Коломбо это исторический памятник, построенный в честь независимости Шри Ланки, с величественной колониальной архитектурой, пышными садами и умиротворяющей атмосферой.',
          },
          {
            type: 'Экскурсия с гидом',
            title: 'Храм Гангарамая',
            description: 'Храм Гангарамая в Коломбо это прекрасный буддийский храм, сочетающий ланкийскую, тайскую и китайскую архитектуру, со статуями, реликвиями и спокойной обстановкой у озера.',
          },
          {
            type: 'Экскурсия с гидом',
            title: 'Галле Фейс Грин',
            description: 'Галле Фейс Грин в Коломбо это живописная набережная, идеальная для неспешных прогулок, потрясающих закатов и уличной еды, с оживлённой атмосферой на берегу Индийского океана.',
          },
          {
            type: 'Экскурсия с гидом',
            title: 'Рынок Петтах',
            description: 'Рынок Коломбо Форт это оживлённый рынок с местными товарами, одеждой, специями и уличной едой, предлагающий яркий шопинг в самом сердце города.',
          },
          {
            type: 'Экскурсия с гидом',
            title: 'Красная мечеть (мечеть Джами уль Альфар)',
            description: 'Мечеть Джами уль Альфар, известная как Красная мечеть Коломбо, знаковая достопримечательность с яркой красно белой архитектурой, раскрывающая богатое исламское наследие Шри Ланки.',
          },
        ],
      },
    ],
  },
  nl: {
    altPlan: {
      labels: [
        'Plan A: Wilpattu, Sigiriya, Kandy, Ella, Mirissa, Kalutara',
        'Plan B: Anuradhapura, Polonnaruwa, Kandy, Ella, Yala, Kalutara, Colombo',
      ],
      note: 'Kies uw route. Beide plannen duren 10 dagen en kosten hetzelfde.',
      days: [
        {
          title: 'Luchthaven, Anuradhapura, Sigiriya',
          activities: [
            {
              type: 'Transfer',
              title: 'Ophalen op de luchthaven en rit naar Anuradhapura',
              description: 'Uw Engelssprekende chauffeur verwelkomt u op Bandaranaike International Airport. Daarna rijdt u in uw privévoertuig met airco noordwaarts naar Anuradhapura.',
            },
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
              type: 'Cultuur',
              title: 'Isurumuniya tempel',
              description: 'Bezoek de oude rotstempel Isurumuniya met zijn stenen beelden en zie in de heilige stad het Samadhi Boeddhabeeld en de Jetavanaramaya stoepa. Daarna rijdt u verder naar Sigiriya.',
            },
            {
              type: 'Overnachting',
              title: 'Kassapa Lions Rock, 4 sterren hotel',
              description: 'Overnachting: Kassapa Lions Rock, 4 sterren hotel (of vergelijkbaar). Inclusief ontbijt en avondeten.',
              extra: ['Ontbijt en avondeten inbegrepen'],
            },
          ],
        },
        {
          title: 'Sigiriya, Polonnaruwa',
          activities: [
            {
              type: 'Dorpsbeleving',
              title: 'Dorpsbezoek Hiriwadunna',
              description: 'Ervaar het echte dorpsleven op het Sri Lankaanse platteland.',
            },
            {
              type: 'Cultuur',
              title: 'Oude stad Polonnaruwa',
              description: 'Verken de oude hoofdstad op de UNESCO werelderfgoedlijst: het koninklijk paleis van koning Parakramabahu, de Vatadage, de Boeddhabeelden van Gal Vihara, Rankoth Vehera en Kiri Vehera.',
            },
            {
              type: 'Safari',
              title: 'Jeepsafari in Minneriya, Kaudulla of Hurulu Eco Park',
              description: '4x4 jeepsafari in Minneriya, Kaudulla of Hurulu Eco Park, waar die dag de meeste olifanten samenkomen. Wildwaarnemingen kunnen niet worden gegarandeerd.',
            },
            {
              type: 'Overnachting',
              title: 'Kassapa Lions Rock, 4 sterren hotel',
              description: 'Overnachting: Kassapa Lions Rock, 4 sterren hotel (of vergelijkbaar). Inclusief ontbijt en avondeten.',
              extra: ['Ontbijt en avondeten inbegrepen'],
            },
          ],
        },
        {
          title: 'Sigiriya naar Kandy',
          activities: [
            {
              type: 'Cultuur',
              title: 'Beklimming van de Leeuwenrots Sigiriya',
              description: 'Beklim het UNESCO werelderfgoed Sigiriya. U loopt door de watertuinen, ziet de fresco’s en passeert de Leeuwenklauwen voordat u de top bereikt. Reken op ongeveer 3 uur.',
            },
            {
              type: 'Cultuur',
              title: 'Dambulla grottempel',
              description: 'Bezoek op weg naar Kandy de UNESCO grottempel van Dambulla met beschilderde plafonds en vele Boeddhabeelden.',
            },
            {
              type: 'Cultuur',
              title: 'Kruidentuin in Matale',
              description: 'Stop bij een kruidentuin in Matale en leer over kaneel, kardemom, peper en kruidnagel en hun rol in de Sri Lankaanse keuken. Reken op ongeveer 1 uur.',
            },
            {
              type: 'UNESCO werelderfgoed',
              title: 'Tempel van de Tand',
              description: 'Bezoek de heiligste boeddhistische tempel van Sri Lanka, in Kandy.',
            },
            {
              type: 'Cultuur',
              title: 'Culturele dansshow in Kandy',
              description: 'Geniet in de avond van traditionele Kandyaanse dans, trommels en kleurrijke kostuums. De show duurt ongeveer 1 uur.',
            },
            {
              type: 'Natuur',
              title: 'Uitkijkpunt van Kandy',
              description: 'Stop bij het uitkijkpunt van Kandy voor een weids uitzicht over de stad, de groene heuvels en het meer van Kandy. Daarna checkt u in bij uw hotel.',
            },
            {
              type: 'Overnachting',
              title: 'Thilanka Hotel Kandy, 4 sterren hotel',
              description: 'Overnachting: Thilanka Hotel Kandy, 4 sterren hotel (of vergelijkbaar). Inclusief ontbijt en avondeten.',
              extra: ['Ontbijt en avondeten inbegrepen'],
            },
          ],
        },
        {
          title: 'Kandy naar Nuwara Eliya',
          activities: [
            {
              type: 'Cultuurbezoek',
              title: 'Toren van Ambuluwawa',
              description: 'Bezoek de toren van Ambuluwawa in Gampola, een bijzonder multireligieus heiligdom en een centrum voor biodiversiteit op een heuvel, met een uitzicht van 360 graden. Het hoogtepunt is de witte spiraaltoren, met een weids panorama over bergen, rivieren en dalen. Via de smalle wenteltrap klimt u naar de top, een avontuurlijke ervaring die bijblijft. Boven kijkt u uit over het centrale hoogland, met verre bergketens en weelderig groen. In het complex staan ook symbolen van boeddhisme, hindoeïsme, islam en christendom, een beeld van de religieuze samenleving van Sri Lanka. Deze stop combineert licht avontuur, landschap en cultuur.',
            },
            {
              type: 'Cultuur',
              title: 'Edelsteenmuseum',
              description: 'Leer over de beroemde saffieren van Sri Lanka en andere edelstenen, van winning tot slijpen en juwelen maken. Een aankoop is vrijblijvend. Reken op ongeveer 1 uur.',
            },
            {
              type: 'Natuur',
              title: 'Ramboda waterval',
              description: 'Stop bij de Ramboda watervallen, een van de hoogste van Sri Lanka, te midden van groene heuvels. In de buurt geniet u van een lunch met uitzicht op de bergen.',
            },
            {
              type: 'Natuur',
              title: 'Theeplantage en theefabriek',
              description: 'Wandel door groene theeplantages, zie hoe Ceylonthee wordt gemaakt en geniet van een verse kop, afhankelijk van de beschikbaarheid van de fabriek. Daarna rijdt u verder naar Nuwara Eliya, bekend als Little England.',
            },
            {
              type: 'Overnachting',
              title: 'Oak Ray Summer Hill Breeze Hotel, 4 sterren hotel',
              description: 'Overnachting: Oak Ray Summer Hill Breeze Hotel, 4 sterren hotel (of vergelijkbaar). Inclusief ontbijt en avondeten.',
              extra: ['Ontbijt en avondeten inbegrepen'],
            },
          ],
        },
        {
          title: 'Nuwara Eliya naar Ella',
          activities: [
            {
              type: 'Treinrit',
              title: 'Panoramische treinrit van Nanu Oya naar Ella',
              description: 'Na het ontbijt brengen we u naar station Nanu Oya voor de beroemde bergtrein naar Ella (ongeveer 3 uur), langs theeplantages, tunnels en dorpjes. Deze rit is gratis inbegrepen, onder voorbehoud van beschikbaarheid en bevestiging van de tickets. Uw chauffeur wacht op u bij station Ella.',
            },
            {
              type: 'Cultuur',
              title: 'Nine Arch Bridge',
              description: 'Bezoek de Nine Arch Bridge, een spoorbrug uit de koloniale tijd tussen theeheuvels en jungle. Een mooie wandeling met veel fotomomenten.',
            },
            {
              type: 'Wandeling',
              title: 'Little Adam’s Peak',
              description: 'Een makkelijke wandeling door theeplantages naar Little Adam’s Peak met een weids uitzicht over de heuvels van Ella. Afhankelijk van weer en daglicht.',
            },
            {
              type: 'Avontuur',
              title: 'Flying Ravana Zipline (optioneel)',
              description: 'Zweef over de groene dalen van Ella met de Flying Ravana Zipline, een optioneel avontuur voor gasten die wat extra spanning willen. Het ticket voor de zipline betaalt u ter plaatse als u meedoet.',
            },
            {
              type: 'Stadsbezoek',
              title: 'Avondlijke rondgang door Ella',
              description: 'Geniet van een rondgang door Ella, een van de charmantste plaatsen in de bergen van Sri Lanka. Rondom liggen weelderige theeplantages, glooiende heuvels en wijde berggezichten. Ella combineert natuur en ontspanning. Tijdens deze tocht bezoekt u, afhankelijk van de beschikbare tijd, bekende plekken zoals de Nine Arch Bridge, het uitzichtpunt Little Adam’s Peak en Ravana Falls. U kijkt uit over de Ella Gap en de omliggende dalen en ervaart de rust van dit bergstadje. Er is volop gelegenheid voor foto’s en licht avontuur, waardoor Ella een hoogtepunt van de reis door het hoogland is.',
            },
            {
              type: 'Overnachting',
              title: 'La Ella Breeze Hotel, 5 sterren hotel',
              description: 'Overnachting: La Ella Breeze Hotel, 5 sterren hotel (of vergelijkbaar). Inclusief ontbijt en avondeten.',
              extra: ['Ontbijt en avondeten inbegrepen'],
            },
          ],
        },
        {
          title: 'Ella, Yala, Mirissa',
          activities: [
            {
              type: 'Natuur',
              title: 'Ravana watervallen',
              description: 'Na het ontbijt in Ella stopt u bij de Ravana watervallen om het water over de rotsen te zien storten en foto’s te maken. Daarna rijdt u zuidwaarts richting Yala.',
            },
            {
              type: 'Safari',
              title: 'Jeepsafari in Nationaal Park Yala',
              description: 'Na de lunch bij Yala volgt een 4x4 jeepsafari van 3 tot 4 uur op zoek naar luipaarden, olifanten, krokodillen, herten en vogels. Wildwaarnemingen kunnen niet worden gegarandeerd. Daarna rijdt u 2 tot 3 uur naar de zuidkust.',
            },
            {
              type: 'Overnachting',
              title: 'Randiya Sea View Hotel Mirissa, 4 sterren hotel',
              description: 'Overnachting in Randiya Sea View Hotel Mirissa, een hotel met 4 sterren (of vergelijkbaar). Inclusief ontbijt en avondeten.',
              extra: ['Hotel met 4 sterren (premium)', 'Eigen badkamer', 'Ontbijt', 'Avondeten inbegrepen'],
            },
          ],
        },
        {
          title: 'Mirissa naar Kalutara',
          activities: [
            {
              type: 'Natuur',
              title: 'Walvissen spotten in Mirissa',
              description: 'Ga vroeg in de ochtend (rond 6:00 uur) in Mirissa aan boord van een walvisboot en zoek op de Indische Oceaan naar blauwe vinvissen, potvissen en dolfijnen. Waarnemingen kunnen niet worden gegarandeerd.',
            },
            {
              type: 'Cultuur',
              title: 'Galle Fort',
              description: 'Wandel over de wallen en door de straatjes van het Nederlandse fort van Galle op de UNESCO lijst, met vuurtoren, oude kerken en zeezicht.',
            },
            {
              type: 'Bootsafari',
              title: 'Bootsafari op de Madurivier',
              description: 'Maak een bootsafari door de mangrovebossen en de kleine eilanden van de Madurivier. U bezoekt traditionele kaneelplantages en een van de mooiste waterrijke gebieden van Sri Lanka.',
            },
            {
              type: 'Natuur',
              title: 'Zeeschildpaddencentrum Kosgoda',
              description: 'Bezoek het zeeschildpaddencentrum in Kosgoda, zie schildpadden van verschillende leeftijden en leer hoe de eieren worden beschermd.',
            },
            {
              type: 'Overnachting',
              title: 'Mermaid Hotel of Club Waskaduwa',
              description: 'Overnachting in het Mermaid Hotel of Club Waskaduwa of een vergelijkbaar hotel, inclusief ontbijt en avondeten.',
              extra: ['Hotel met 4 sterren (premium)', 'Eigen badkamer', 'Ontbijt', 'Avondeten inbegrepen'],
            },
          ],
        },
        {
          title: 'Boot vissen en strand in Kalutara',
          activities: [
            {
              type: 'Natuur',
              title: 'Boot vissen in Kalutara (optioneel)',
              description: 'Op verzoek vaart u in de ochtend mee met lokale vissers uit Kalutara. Als u liever rust, ontspant u op het strand bij uw hotel.',
            },
            {
              type: 'Natuur',
              title: 'Strandverblijf',
              description: 'Ontspan op het strand, zwem of gebruik de faciliteiten van het hotel. Er is geen vast programma, dus u rust in uw eigen tempo.',
            },
            {
              type: 'Overnachting',
              title: 'Mermaid Hotel of Club Waskaduwa',
              description: 'Overnachting in het Mermaid Hotel of Club Waskaduwa of een vergelijkbaar hotel, inclusief ontbijt en avondeten.',
              extra: ['Hotel met 4 sterren (premium)', 'Eigen badkamer', 'Ontbijt', 'Avondeten inbegrepen'],
            },
          ],
        },
        {
          title: 'Strandverblijf in Kalutara',
          activities: [
            {
              type: 'Natuur',
              title: 'Strandverblijf',
              description: 'Ontspan op het strand, zwem of gebruik de faciliteiten van het hotel. Er is geen vast programma, dus u rust in uw eigen tempo.',
            },
            {
              type: 'Overnachting',
              title: 'Mermaid Hotel of Club Waskaduwa',
              description: 'Overnachting in het Mermaid Hotel of Club Waskaduwa of een vergelijkbaar hotel, inclusief ontbijt en avondeten.',
              extra: ['Hotel met 4 sterren (premium)', 'Eigen badkamer', 'Ontbijt', 'Avondeten inbegrepen'],
            },
          ],
        },
        {
          title: 'Colombo en vertrek',
          activities: [
            {
              type: 'Rondleiding',
              title: 'Onafhankelijkheidsplein',
              description: 'Het Onafhankelijkheidsplein in Colombo is een historisch monument, gebouwd ter herinnering aan de onafhankelijkheid van Sri Lanka, met statige koloniale architectuur, weelderige tuinen en een rustige sfeer voor bezoekers.',
            },
            {
              type: 'Rondleiding',
              title: 'Tempel Gangaramaya',
              description: 'De tempel Gangaramaya in Colombo is een mooie boeddhistische tempel die architectuur uit Sri Lanka, Thailand en China samenbrengt, met beelden, relikwieën en een rustige ligging aan het meer.',
            },
            {
              type: 'Rondleiding',
              title: 'Galle Face Green',
              description: 'Galle Face Green in Colombo is een zeepromenade, ideaal voor een rustige wandeling, een mooie zonsondergang en eetkraampjes, met een levendige sfeer aan de Indische Oceaan.',
            },
            {
              type: 'Cultuur',
              title: 'Colombo Lotus Tower',
              description: 'Bezoek de Colombo Lotus Tower, de hoogste toren van Zuid-Azië, met uitzicht over de stad en de kust.',
            },
            {
              type: 'Rondleiding',
              title: 'Rode Moskee (Jami Ul Alfar Mosque)',
              description: 'De Jami Ul Alfar Mosque, ook de Rode Moskee van Colombo genoemd, is een herkenningspunt met opvallende rode en witte architectuur en biedt een blik op het rijke islamitische erfgoed van Sri Lanka.',
            },
            {
              type: 'Vertrek',
              title: 'Transfer naar de luchthaven',
              description: 'Privétransfer van Colombo naar Bandaranaike International Airport voor uw terugvlucht. We plannen de tijd rond uw vlucht.',
            },
          ],
        },
      ],
    },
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
      'Tien dagen geven u de ruimte om Sri Lanka op een rustig tempo te beleven, van het luipaardengebied in Wilpattu en de heilige Sri Maha Bodhi in Anuradhapura, via Sigiriya, Kandy en de Nine Arch Bridge in Ella, langs lange stranddagen aan de zuidkust, tot een afsluiting in Colombo. Deze privérondreis combineert safari in twee wildparken, ayurvedische ontspanning, watervallen in het theegebied en rustige tijd op het strand van Mirissa met de mangrovebossen van de Madurivier, opvang voor schildpadden en bezienswaardigheden in de hoofdstad, zoals de tempel Gangaramaya en Galle Face Green. Sundown Tours verzorgt negen nachten halfpension in verblijven met 4 sterren, het ophalen en terugbrengen op de luchthaven en een Engelstalige chauffeur in een privévoertuig met airconditioning. Toegangsprijzen en de lunch blijven flexibel, zodat u zelf kiest welke optionele stops u maakt. De extra dagen, vergeleken met een reis van een week, betekenen minder rijtijd per hoogtepunt, ruimte voor een spontaan bezoek aan een specerijentuin en genoeg ochtenden aan het strand om echt uit te rusten, in plaats van alleen de oceaan te fotograferen en weer verder te reizen.',
    highlights: [
      'Jeepsafari in Wilpattu en Minneriya, met kans op luipaarden en olifanten',
      'Heilige plaatsen van Anuradhapura, Leeuwenrots van Sigiriya en de Tempel van de Tand in Kandy',
      'Nine Arch Bridge in Ella, theefabrieken, Ramboda Falls en het landschap van het heuvelland',
      'Langere strandverblijven in Mirissa, met bezoeken aan opvang voor schildpadden',
      'Stadsrondrit door Colombo, met het Onafhankelijkheidsplein, de tempel Gangaramaya, Galle Face Green en de markten van Pettah',
    ],
    whoIsFor:
      'Het meest geschikt voor reizigers met meer dan een week de tijd die liever diepgang zoeken dan een hoog tempo, zoals gezinnen met tieners, fotografen en terugkerende bezoekers die het erfgoed van het noordelijke midden van het eiland aan de klassieke route door het zuiden willen toevoegen.',
    bestTimeNote:
      'December tot april past bij de stranden van de westkust en de zuidkust en bij de toegang tot Wilpattu. Mei tot september werkt goed als de Culturele Driehoek voor u vooropstaat en een enkele middagbui in het heuvelland geen probleem is.',
    faq: [
      {
        q: 'Hoe verschilt de reis van 10 dagen van de reizen van 7 of 8 dagen?',
        a: 'U krijgt er Wilpattu en Anuradhapura bij aan het begin, twee extra strandnachten rond Mirissa en een volle dag bezienswaardigheden in Colombo aan het einde, met minder ritten van meerdere uren op één dag.',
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
            description: 'Verken het grootste nationale park van Sri Lanka tijdens een jeepsafari van 5 uur in een 4x4. Onderweg kunt u luipaarden, lippenberen, olifanten, herten, krokodillen en een gevarieerde vogelwereld zien.',
          },
          {
            type: 'Overnachting',
            title: 'Thimbiri Wewa Resort Wilpattu of Eagle Wilpattu Resort of Silimir Hotel, 4 sterren hotel',
            description: 'Overnachting in Thimbiri Wewa Resort Wilpattu of Eagle Wilpattu Resort of Silimir Hotel, 4 sterren hotel of een vergelijkbaar hotel, inclusief ontbijt en avondeten.',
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
            title: 'Kassapa Lions Rock, 4 sterren hotel',
            description: 'Overnachting in Kassapa Lions Rock, 4 sterren hotel of een vergelijkbaar hotel.',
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
            description: 'Geniet van een jeepsafari in een 4x4, bekend om de grote groepen olifanten die er samenkomen.',
          },
          {
            type: 'Ontspanning',
            title: 'Ayurvedamassage',
            description: 'Ontspan met een traditionele massage met kruidenolie.',
          },
          {
            type: 'Overnachting',
            title: 'Kassapa Lions Rock, 4 sterren hotel',
            description: 'Overnachting in Kassapa Lions Rock, 4 sterren hotel of een vergelijkbaar hotel.',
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
            title: 'Thilanka Hotel Kandy, 4 sterren hotel',
            description: 'Overnachting in Thilanka Hotel Kandy, 4 sterren hotel of een vergelijkbaar hotel in Kandy, inclusief ontbijt en avondeten.',
            extra: ['Hotel met 4 sterren (premium)', 'Eigen badkamer', 'Ontbijt', 'Avondeten inbegrepen'],
          },
        ],
      },
      {
        title: 'Kandy, Nuwara Eliya',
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
            title: 'Oak Ray Summer Hill Breeze Hotel (4 sterren) of Oak Ray Misty Hills (5 sterren)',
            description: 'Overnachting in Oak Ray Summer Hill Breeze Hotel, een hotel met 4 sterren, of in Oak Ray Misty Hills, een hotel met 5 sterren (of vergelijkbaar), in Nuwara Eliya. Inclusief ontbijt en avondeten.',
            extra: ['Hotel met 4 / 5 sterren (premium)', 'Eigen badkamer', 'Ontbijt', 'Avondeten inbegrepen'],
          },
        ],
      },
      {
        title: 'Nuwara Eliya, Ella',
        activities: [
          {
            type: 'Treinrit',
            title: 'Schilderachtige treinrit van Nanu Oya naar Ella',
            description: 'U maakt de beroemde treinrit door Ella, een van de mooiste spoortrajecten ter wereld. De rit voert door weelderige theeplantages, nevelige bergen, tunnels, watervallen en schilderachtige dorpen, met wijde uitzichten over het hoogland van Sri Lanka. U kunt ontspannen genieten van het landschap en foto’s maken vanuit de trein. Deze bekende rit laat lokale cultuur, natuurlijke schoonheid en de charme van het historische spoor zien, en is een hoogtepunt van de reis.',
          },
          {
            type: 'Bezienswaardigheid',
            title: 'Nine Arch Bridge',
            description: 'Bezoek de beroemde spoorbrug uit de koloniale tijd.',
          },
          {
            type: 'Avontuur',
            title: 'Flying Ravana Zipline (optioneel)',
            description: 'Zweef over de groene dalen van Ella met de Flying Ravana Zipline, een optioneel avontuur voor gasten die wat extra spanning willen. Het ticket voor de zipline betaalt u ter plaatse als u meedoet.',
          },
          {
            type: 'Stadsbezoek',
            title: 'Avondlijke rondgang door Ella',
            description: 'Geniet van een rondgang door Ella, een van de charmantste plaatsen in de bergen van Sri Lanka. Rondom liggen weelderige theeplantages, glooiende heuvels en wijde berggezichten. Ella combineert natuur en ontspanning. Tijdens deze tocht bezoekt u, afhankelijk van de beschikbare tijd, bekende plekken zoals de Nine Arch Bridge, het uitzichtpunt Little Adam’s Peak en Ravana Falls. U kijkt uit over de Ella Gap en de omliggende dalen en ervaart de rust van dit bergstadje. Er is volop gelegenheid voor foto’s en licht avontuur, waardoor Ella een hoogtepunt van de reis door het hoogland is.',
          },
          {
            type: 'Overnachting',
            title: 'La Ella Breeze Hotel, 5 sterren hotel',
            description: 'Overnachting in La Ella Breeze Hotel, een hotel met 5 sterren (of vergelijkbaar), in Ella. Inclusief ontbijt en avondeten.',
            extra: ['Hotel met 5 sterren (premium)', 'Eigen badkamer', 'Ontbijt', 'Avondeten inbegrepen'],
          },
        ],
      },
      {
        title: 'Ella, Mirissa',
        activities: [
          {
            type: 'Uitzichtpunt',
            title: 'Little Adam’s Peak',
            description: 'Wandel naar Little Adam’s Peak in Ella, een van de fijnste en best bereikbare uitzichtpunten in het hoogland van Sri Lanka. Deze lichte tocht voert door weelderige theeplantages en schilderachtige paden, met onderweg al fraaie uitzichten. De wandeling is voor de meeste mensen goed te doen en duurt doorgaans 30 tot 45 minuten tot de top. Boven kijkt u uit over de Ella Gap, de omliggende bergen, de dalen en de glooiende theeplantages. Licht avontuur en een indrukwekkend landschap maken dit een hoogtepunt van Ella. Het is ook een uitstekende fotoplek, vooral in de vroege ochtend of aan het einde van de middag.',
          },
          {
            type: 'Waterval',
            title: 'Ravana Falls in Ella',
            description: 'Stop bij Ravana Falls in Ella, een van de breedste en indrukwekkendste watervallen van Sri Lanka, langs de weg bij Ella. Omgeven door weelderig groen en markante rotsen valt het water ongeveer 25 meter naar beneden. Volgens een lokale legende hoort de waterval bij het oude verhaal van de Ramayana, waarin koning Ravana prinses Sita in grotten in de buurt zou hebben verborgen. Uw chauffeurgids legt kort de culturele en historische betekenis uit. U geniet van de frisse berglucht, maakt foto’s en bewondert deze geliefde plek in het hoogland. Een ontspannen en mooie pauze tijdens uw tijd in Ella.',
          },
          {
            type: 'Strandbezoek',
            title: 'Strand van Mirissa',
            description: 'Ontspan op het strand van Mirissa, of kies voor walvissen kijken en uitzicht over de kust.',
          },
          {
            type: 'Overnachting',
            title: 'Randiya Sea View Hotel Mirissa, 4 sterren hotel',
            description: 'Overnachting in Randiya Sea View Hotel Mirissa, een hotel met 4 sterren (of vergelijkbaar). Inclusief ontbijt en avondeten.',
            extra: ['Hotel met 4 sterren (premium)', 'Eigen badkamer', 'Ontbijt', 'Avondeten inbegrepen'],
          },
        ],
      },
      {
        title: 'Strand van Mirissa',
        activities: [
          {
            type: 'Strandbezoek',
            title: 'Strand van Mirissa',
            description: 'Ontspan op het strand van Mirissa, of kies voor walvissen kijken en uitzicht over de kust.',
          },
          {
            type: 'Overnachting',
            title: 'Randiya Sea View Hotel Mirissa, 4 sterren hotel',
            description: 'Overnachting in Randiya Sea View Hotel Mirissa, een hotel met 4 sterren (of vergelijkbaar). Inclusief ontbijt en avondeten.',
            extra: ['Hotel met 4 sterren (premium)', 'Eigen badkamer', 'Ontbijt', 'Avondeten inbegrepen'],
          },
        ],
      },
      {
        title: 'Wateractiviteiten naar Kalutara',
        activities: [
          {
            type: 'Rondleiding',
            title: 'Tsunamimonument van Peraliya',
            description: 'Het tsunamimonument van Peraliya eert de slachtoffers van de tsunami van 2004. Een hoog boeddhabeeld staat er als symbool van vrede en herinnering, dicht bij de plek van de zwaarste tsunamiramp van Sri Lanka.',
          },
          {
            type: 'Natuurbescherming',
            title: 'Bezoek aan de schildpaddenopvang van Koggala',
            description: 'Bezoek de schildpaddenopvang en het beschermingscentrum van Koggala, waar bedreigde zeeschildpadden worden beschermd en opgevangen. U leert hoe Sri Lanka het zeeleven beschermt, ziet jonge schildpadden in de bassins en hoort hoe geredde schildpadden weer worden vrijgelaten in de Indische Oceaan.',
          },
          {
            type: 'Bootsafari',
            title: 'Bootsafari op de Madurivier',
            description: 'Maak een bootsafari door de mangrovebossen en de kleine eilanden van de Madurivier. U bezoekt traditionele kaneelplantages en een van de mooiste waterrijke gebieden van Sri Lanka.',
          },
          {
            type: 'Overnachting',
            title: 'Mermaid Hotel of Club Waskaduwa',
            description: 'Overnachting in het Mermaid Hotel of Club Waskaduwa of een vergelijkbaar hotel, inclusief ontbijt en avondeten.',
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
            description: 'Het tsunamimonument van Peraliya eert de slachtoffers van de tsunami van 2004. Een hoog boeddhabeeld staat er als symbool van vrede en herinnering, dicht bij de plek van de zwaarste tsunamiramp van Sri Lanka.',
          },
          {
            type: 'Rondleiding',
            title: 'Onafhankelijkheidsplein',
            description: 'Het Onafhankelijkheidsplein in Colombo is een historisch monument, gebouwd ter herinnering aan de onafhankelijkheid van Sri Lanka, met statige koloniale architectuur, weelderige tuinen en een rustige sfeer voor bezoekers.',
          },
          {
            type: 'Rondleiding',
            title: 'Tempel Gangaramaya',
            description: 'De tempel Gangaramaya in Colombo is een mooie boeddhistische tempel die architectuur uit Sri Lanka, Thailand en China samenbrengt, met beelden, relikwieën en een rustige ligging aan het meer.',
          },
          {
            type: 'Rondleiding',
            title: 'Galle Face Green',
            description: 'Galle Face Green in Colombo is een zeepromenade, ideaal voor een rustige wandeling, een mooie zonsondergang en eetkraampjes, met een levendige sfeer aan de Indische Oceaan.',
          },
          {
            type: 'Rondleiding',
            title: 'Markt van Pettah',
            description: 'De markt van Pettah in Colombo is een drukke markt met lokale waren, kleding, specerijen en eetkraampjes, midden in de stad.',
          },
          {
            type: 'Rondleiding',
            title: 'Rode Moskee (Jami Ul Alfar Mosque)',
            description: 'De Jami Ul Alfar Mosque, ook de Rode Moskee van Colombo genoemd, is een herkenningspunt met opvallende rode en witte architectuur en biedt een blik op het rijke islamitische erfgoed van Sri Lanka.',
          },
        ],
      },
    ],
  },

  ja: {
    altPlan: {
      labels: ['プランA：ウィルパットゥ、シーギリヤ、キャンディ、エッラ、ミリッサ、カルタラ', 'プランB：アヌラーダプラ、ポロンナルワ、キャンディ、エッラ、ヤーラ、カルタラ、コロンボ'],
      note: 'ルートをお選びください。どちらのプランも10日間で、料金は同じです。',
      days: [
        {
          title: '空港、アヌラーダプラ、シーギリヤ',
          activities: [
            {
              type: '送迎',
              title: '空港でのお出迎えとアヌラーダプラへの移動',
              description: 'バンダラナイケ国際空港で英語を話すドライバーがお迎えし、専用のエアコン付き車で北のアヌラーダプラへ向かいます。',
            },
            { type: '宗教施設の訪問', title: 'スリ・マハー菩提樹寺院', description: 'アヌラーダプラの聖なる菩提樹、スリ・マハー菩提樹を訪ねます。' },
            { type: '歴史的な訪問', title: 'ルワンウェリ・サーヤ大塔', description: 'スリランカで最も神聖な仏教の遺跡の一つを見学します。' },
            {
              type: '文化体験',
              title: 'イスルムニヤ寺院',
              description: '石の彫刻で知られる古い岩窟寺院イスルムニヤを訪れ、聖地でサマーディ仏像とジェータヴァナーラーマ大塔も見学します。その後シーギリヤへ向かいます。',
            },
            {
              type: '宿泊',
              title: 'Kassapa Lions Rock（4つ星ホテル）',
              description: 'Kassapa Lions Rock（4つ星ホテル）または同等クラスのホテルに宿泊します。2食付きです。',
              extra: ['朝食と夕食付き'],
            },
          ],
        },
        {
          title: 'シーギリヤ、ポロンナルワ',
          activities: [
            { type: '村の体験', title: 'ヒリワドゥンナ村のツアー', description: 'スリランカの素朴な村の暮らしを体験します。' },
            {
              type: '文化体験',
              title: '古都ポロンナルワ',
              description: '世界遺産の古都を巡ります。パラークラマバーフ王の王宮跡、ヴァタダゲ、ガル・ヴィハーラの仏像群、ランコト・ヴェヘラ、キリ・ヴェヘラを見学します。',
            },
            {
              type: 'サファリ',
              title: 'ミンネリヤ、カウドゥッラ、フルル・エコパークのジープ・サファリ',
              description: 'その日に最もゾウが集まる、ミンネリヤ、カウドゥッラ、フルル・エコパークのいずれかで4x4ジープ・サファリを行います。動物との遭遇は保証されません。',
            },
            {
              type: '宿泊',
              title: 'Kassapa Lions Rock（4つ星ホテル）',
              description: 'Kassapa Lions Rock（4つ星ホテル）または同等クラスのホテルに宿泊します。2食付きです。',
              extra: ['朝食と夕食付き'],
            },
          ],
        },
        {
          title: 'シーギリヤからキャンディへ',
          activities: [
            {
              type: '文化体験',
              title: 'シーギリヤ・ロックの登頂',
              description: '世界遺産のシーギリヤ要塞に登ります。水の庭園やフレスコ画、ライオンの足を通って山頂を目指します。所要時間は約3時間です。',
            },
            {
              type: '文化体験',
              title: 'ダンブッラ石窟寺院',
              description: 'キャンディへ向かう途中、天井画と多くの仏像で知られる世界遺産のダンブッラ石窟寺院を訪れます。',
            },
            {
              type: '文化体験',
              title: 'マータレーのスパイスガーデン',
              description: 'マータレーのスパイスガーデンに立ち寄り、シナモンやカルダモン、胡椒、クローブについて学びます。スリランカ料理での使い方も知ることができます。所要時間は約1時間です。',
            },
            { type: 'ユネスコ世界遺産', title: '仏歯寺', description: 'キャンディにある、スリランカで最も神聖な仏教寺院を訪ねます。' },
            {
              type: '文化体験',
              title: 'キャンディの伝統舞踊ショー',
              description: '夕方に、キャンディ伝統の踊りと太鼓、色鮮やかな衣装のショーをお楽しみください。所要時間は約1時間です。',
            },
            {
              type: '自然',
              title: 'キャンディ展望台',
              description: 'キャンディ展望台に立ち寄り、街と緑の丘、キャンディ湖の景色を楽しんだ後、ホテルにチェックインします。',
            },
            {
              type: '宿泊',
              title: 'Thilanka Hotel Kandy（4つ星ホテル）',
              description: 'Thilanka Hotel Kandy（4つ星ホテル）または同等クラスのホテルに宿泊します。2食付きです。',
              extra: ['朝食と夕食付き'],
            },
          ],
        },
        {
          title: 'キャンディからヌワラエリヤへ',
          activities: [
            {
              type: '文化的な訪問',
              title: 'アンブルワワ・タワー',
              description: 'ガンポラの丘の上にある、複数の宗教が共存する聖地で、生物多様性の複合施設の、アンブルワワ・タワーを訪ねます。白い螺旋状の塔の頂上からは、山々、川、谷の360度の眺めが広がります。仏教、ヒンドゥー教、イスラム教、キリスト教の象徴があり、スリランカの宗教の調和を表しています。',
            },
            {
              type: '文化体験',
              title: '宝石博物館',
              description: 'スリランカで有名なサファイアなどの宝石について、採掘からカット、ジュエリー作りまで学びます。購入は任意です。所要時間は約1時間です。',
            },
            {
              type: '自然',
              title: 'ランボダの滝',
              description: 'スリランカ屈指の高さを誇るランボダの滝に立ち寄ります。緑の丘に囲まれた景色です。近くで山の眺めを楽しみながら昼食をとります。',
            },
            {
              type: '自然',
              title: '茶畑と紅茶工場の見学',
              description: '緑の茶畑を歩き、セイロンティーの製造工程を見学して、淹れたての紅茶をいただきます（工場の都合によります）。その後、「リトル・イングランド」と呼ばれるヌワラエリヤへ向かいます。',
            },
            {
              type: '宿泊',
              title: 'Oak Ray Summer Hill Breeze Hotel（4つ星ホテル）',
              description: 'Oak Ray Summer Hill Breeze Hotel（4つ星ホテル）または同等クラスのホテルに宿泊します。2食付きです。',
              extra: ['朝食と夕食付き'],
            },
          ],
        },
        {
          title: 'ヌワラエリヤからエッラへ',
          activities: [
            {
              type: '列車の旅',
              title: 'ナヌオヤからエッラへの絶景列車の旅',
              description: '朝食後、ナヌオヤ駅へ送迎し、有名な高原列車でエッラへ向かいます（約3時間）。茶畑やトンネル、村々を眺める旅です。この乗車は無料で含まれますが、チケットの空き状況と確認によります。エッラ駅でドライバーがお待ちしています。',
            },
            {
              type: '文化体験',
              title: 'ナインアーチ橋',
              description: '茶畑とジャングルに囲まれた、植民地時代の鉄道橋ナインアーチ橋を訪れます。景色の良い散策と写真撮影をお楽しみください。',
            },
            {
              type: 'ハイキング',
              title: 'リトル・アダムス・ピーク',
              description: '茶畑を抜ける軽いハイキングで、エッラの丘を見渡すリトル・アダムス・ピークへ向かいます。天候と日没時間によります。',
            },
            {
              type: 'アドベンチャー',
              title: 'フライングラーヴァナ・ジップライン（オプション）',
              description: 'エッラの緑豊かな谷の上を滑空する、フライングラーヴァナ・ジップラインです。スリルを少し足したい方向けのオプションで、参加される場合のチケット代は現地でお支払いいただきます。',
            },
            {
              type: '市内観光',
              title: 'エッラの夜の街歩き',
              description: '茶畑、なだらかな丘、山の景色に囲まれた、魅力的な高原の町エッラを巡ります。時間に応じて、ナインアーチブリッジ、リトル・アダムスピークの展望台、ラーヴァナの滝を訪ねます。エッラ・ギャップと谷のパノラマが楽しめます。',
            },
            {
              type: '宿泊',
              title: 'La Ella Breeze Hotel（5つ星ホテル）',
              description: 'La Ella Breeze Hotel（5つ星ホテル）または同等クラスのホテルに宿泊します。2食付きです。',
              extra: ['朝食と夕食付き'],
            },
          ],
        },
        {
          title: 'エッラ、ヤーラ、ミリッサ',
          activities: [
            {
              type: '自然',
              title: 'ラーヴァナの滝',
              description: 'エッラで朝食後、ラーヴァナの滝に立ち寄り、岩を流れ落ちる水を眺めて写真を撮ります。その後、南へヤーラ方面に向かいます。',
            },
            {
              type: 'サファリ',
              title: 'ヤーラ国立公園のジープ・サファリ',
              description: 'ヤーラ周辺での昼食後、3〜4時間の4x4ジープ・サファリでヒョウやゾウ、ワニ、シカ、野鳥を探します。動物との遭遇は保証されません。その後、約2〜3時間かけて南海岸へ向かいます。',
            },
            {
              type: '宿泊',
              title: 'Randiya Sea View Hotel Mirissa（4つ星ホテル）',
              description: 'ミリッサで、Randiya Sea View Hotel Mirissa（4つ星ホテル）または同等クラスのホテルに宿泊します。2食付きです。',
              extra: ['4つ星ホテル（プレミアム）', '専用バスルーム', '朝食', '夕食付き'],
            },
          ],
        },
        {
          title: 'ミリッサからカルタラへ',
          activities: [
            {
              type: '自然',
              title: 'ミリッサのホエールウォッチング',
              description: '早朝（午前6時頃）にミリッサでホエールウォッチングの船に乗り、インド洋でシロナガスクジラやマッコウクジラ、イルカを探します。遭遇は保証されません。',
            },
            {
              type: '文化体験',
              title: 'ゴール・フォート',
              description: '世界遺産のオランダ時代の要塞ゴール・フォートで、城壁や街並み、灯台、古い教会、海の景色を楽しみながら散策します。',
            },
            {
              type: 'ボートサファリ',
              title: 'マドゥ川のボートサファリ',
              description: 'マドゥ川のマングローブの森と小さな島々を、ボートで巡ります。伝統的なシナモン農園を訪ね、スリランカで最も美しい湿地の生態系の一つを探検します。',
            },
            {
              type: '自然',
              title: 'コスゴダのウミガメ保護センター',
              description: 'コスゴダのウミガメ保護センターで、さまざまな成長段階のカメを見学し、卵の保護について学びます。',
            },
            {
              type: '宿泊',
              title: 'Mermaid HotelまたはClub Waskaduwa（または同等のホテル）、2食付き',
              description: 'Mermaid HotelまたはClub Waskaduwaまたは同等クラスのホテルに宿泊。2食付き。',
              extra: ['4つ星ホテル（プレミアム）', '専用バスルーム', '朝食', '夕食付き'],
            },
          ],
        },
        {
          title: 'カルタラのボート釣りとビーチ',
          activities: [
            {
              type: '自然',
              title: 'カルタラのボート釣り（オプション）',
              description: 'ご希望の方は、朝にカルタラの地元の漁師と一緒にボート釣りを体験できます。ビーチのホテルでのんびり過ごすこともできます。',
            },
            {
              type: '自然',
              title: 'ビーチでの滞在',
              description: 'ビーチでくつろいだり、泳いだり、ホテルの施設をご利用ください。決まった日程はなく、ご自分のペースで過ごせます。',
            },
            {
              type: '宿泊',
              title: 'Mermaid HotelまたはClub Waskaduwa（または同等のホテル）、2食付き',
              description: 'Mermaid HotelまたはClub Waskaduwaまたは同等クラスのホテルに宿泊。2食付き。',
              extra: ['4つ星ホテル（プレミアム）', '専用バスルーム', '朝食', '夕食付き'],
            },
          ],
        },
        {
          title: 'カルタラのビーチ滞在',
          activities: [
            {
              type: '自然',
              title: 'ビーチでの滞在',
              description: 'ビーチでくつろいだり、泳いだり、ホテルの施設をご利用ください。決まった日程はなく、ご自分のペースで過ごせます。',
            },
            {
              type: '宿泊',
              title: 'Mermaid HotelまたはClub Waskaduwa（または同等のホテル）、2食付き',
              description: 'Mermaid HotelまたはClub Waskaduwaまたは同等クラスのホテルに宿泊。2食付き。',
              extra: ['4つ星ホテル（プレミアム）', '専用バスルーム', '朝食', '夕食付き'],
            },
          ],
        },
        {
          title: 'コロンボと出発',
          activities: [
            {
              type: 'ガイド付きツアー',
              title: '独立記念館',
              description: 'コロンボの独立記念広場は、スリランカの独立を記念して造られた歴史的な名所です。壮麗な植民地時代の建築と、緑の庭園、穏やかな雰囲気があります。',
            },
            {
              type: 'ガイド付きツアー',
              title: 'ガンガラーマ寺院',
              description: 'コロンボのガンガラーマ寺院は、スリランカ、タイ、中国の建築様式が混ざる美しい仏教寺院です。仏像や聖遺物があり、湖畔の静かな環境にあります。',
            },
            {
              type: 'ガイド付きツアー',
              title: 'ゴール・フェイス・グリーン',
              description: 'コロンボの、海沿いの景色のよい遊歩道です。散歩、夕日、屋台の食べ歩きを楽しめ、インド洋のそばの活気ある雰囲気があります。',
            },
            {
              type: '文化体験',
              title: 'コロンボ・ロータス・タワー',
              description: '南アジア最高のタワー、コロンボ・ロータス・タワーを訪れ、街と海岸の景色を楽しみます。',
            },
            {
              type: 'ガイド付きツアー',
              title: '赤いモスク（ジャミ・ウル・アルファー・モスク）',
              description: 'コロンボの赤いモスクと呼ばれるジャミ・ウル・アルファー・モスクは、赤と白の目を引く建築で、スリランカのイスラム文化の豊かさを伝える名所です。',
            },
            {
              type: '出発',
              title: '空港への送迎',
              description: 'コロンボからバンダラナイケ国際空港まで、帰国便に合わせて専用車でお送りします。時間はフライトに合わせて調整します。',
            },
          ],
        },
      ],
    },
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
      '10日間あれば、スリランカを人間らしいペースで味わえます。ウィルパットゥのヒョウの生息地とアヌラーダプラの聖なる菩提樹から、シーギリヤ、キャンディ、エッラのナインアーチブリッジ、延長した南海岸のビーチの日々を経て、最後はコロンボの街歩きで締めくくります。2回の野生動物のサファリ、アーユルヴェーダ、高原の滝、ミリッサのゆったりしたビーチの時間に、マドゥ川のマングローブ、ウミガメの孵化場、ガンガラーマ寺院やゴール・フェイス・グリーンなど首都の名所を組み合わせた貸切周遊です。Sundown Toursの料金には、2食付きの4つ星ホテルでの9泊、空港送迎、エアコン付き専用車と英語を話すドライバーが含まれます。入場料と昼食は含まれず、立ち寄り先を自由に選べます。1週間の行程より日数が多い分、見どころごとの運転が短く、スパイスガーデンへの気ままな立ち寄りも可能で、ビーチの朝は、写真を撮って去るだけでなく、本当にくつろげる時間があります。',
    highlights: [
      'ウィルパットゥとミンネリヤのジープサファリ、南部のヤーラのような野生動物',
      'アヌラーダプラの聖地、シーギリヤ・ロック、キャンディの仏歯寺',
      'エッラのナインアーチブリッジ、紅茶工場、ランボダの滝、高原地帯の景色',
      'ミリッサでの長めのビーチ滞在と、ウミガメの保護施設の見学',
      'コロンボの市内観光：独立記念広場、ガンガラーマ寺院、ゴール・フェイス、ペター・マーケット',
    ],
    whoIsFor:
      'ゆとりのある休暇を取り、スピードより深さを求める方に最適です。10代のお子様連れのご家族、写真家、定番の南部ルートに北中部の遺跡を加えたいリピーターに向いています。',
    bestTimeNote:
      '12月から4月は、西海岸と南海岸のビーチ、ウィルパットゥへのアクセスに向いています。5月から9月は、文化三角地帯を重視し、高原地帯の午後の小雨が気にならない方に向いています。',
    faq: [
      {
        q: '10日間のツアーは、7日間や8日間の行程と何が違いますか？',
        a: '最初にウィルパットゥとアヌラーダプラが加わり、ミリッサ周辺のビーチ泊が2泊増え、最後にコロンボの観光の1日が付きます。1日に長時間の移動を詰め込むことが少なくなります。',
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
            description: 'スリランカ最大の国立公園を、5時間の4x4ジープサファリで巡ります。ヒョウ、ナマケグマ、ゾウ、シカ、ワニ、多彩な野鳥を探します。',
          },
          {
            type: '宿泊',
            title: 'Thimbiri Wewa Resort Wilpattu、Eagle Wilpattu Resort、またはSilimir Hotel（4つ星ホテル）',
            description: 'Thimbiri Wewa Resort Wilpattu、Eagle Wilpattu Resort、またはSilimir Hotel（4つ星ホテル）または同等クラスのホテルに宿泊。2食付き。',
            extra: ['夕食付き', '星付きホテル'],
          },
        ],
      },
      {
        title: 'ウィルパットゥ、アヌラーダプラ、シーギリヤ',
        activities: [
          { type: '宗教施設の訪問', title: 'スリ・マハー菩提樹寺院', description: 'アヌラーダプラの聖なる菩提樹、スリ・マハー菩提樹を訪ねます。' },
          { type: '歴史的な訪問', title: 'ルワンウェリ・サーヤ大塔', description: 'スリランカで最も神聖な仏教の遺跡の一つを見学します。' },
          {
            type: '景色を楽しむハイキング',
            title: 'ピドゥランガラ・ロックの夕日',
            description: 'ピドゥランガラ・ロックに登り、息をのむ夕日を眺めます。',
          },
          {
            type: '宿泊',
            title: 'Kassapa Lions Rock（4つ星ホテル）',
            description: 'Kassapa Lions Rock（4つ星ホテル）または同等クラスのホテルに宿泊。',
            extra: ['朝食と夕食付き', '4つ星ホテル'],
          },
        ],
      },
      {
        title: 'シーギリヤと文化三角地帯',
        activities: [
          { type: 'ユネスコ世界遺産', title: 'シーギリヤ・ロック', description: 'ユネスコ世界遺産のシーギリヤ・ロックの要塞に登ります。' },
          { type: '村の体験', title: 'ヒリワドゥンナ村のツアー', description: 'スリランカの素朴な村の暮らしを体験します。' },
          { type: 'サファリ', title: 'ミンネリヤのサファリ', description: 'ゾウの群れで有名な、4x4ジープのサファリを楽しみます。' },
          { type: 'ウェルネス', title: 'アーユルヴェーダ・マッサージ', description: '薬草のオイルを使った伝統的なマッサージで、体をほぐします。' },
          {
            type: '宿泊',
            title: 'Kassapa Lions Rock（4つ星ホテル）',
            description: 'Kassapa Lions Rock（4つ星ホテル）または同等クラスのホテルに宿泊。',
            extra: ['朝食と夕食付き', '4つ星ホテル'],
          },
        ],
      },
      {
        title: 'シーギリヤからキャンディへ',
        activities: [
          { type: '文化的な訪問', title: 'マータレのスパイスガーデン', description: 'スリランカの有名なスパイスとハーブを知ります。' },
          { type: 'ユネスコ世界遺産', title: '仏歯寺', description: 'キャンディにある、スリランカで最も神聖な仏教寺院を訪ねます。' },
          { type: '文化ショー', title: 'キャンディの文化舞踊ショー', description: '伝統的なキャンディ舞踊を楽しみます。' },
          {
            type: '宿泊',
            title: 'Thilanka Hotel Kandy（4つ星ホテル）',
            description: 'Thilanka Hotel Kandy（4つ星ホテル）または同等クラスのホテルに宿泊。2食付き。',
            extra: ['4つ星ホテル（プレミアム）', '専用バスルーム', '朝食', '夕食付き'],
          },
        ],
      },
      {
        title: 'キャンディ、ヌワラエリヤ',
        activities: [
          { type: '紅茶の体験', title: 'ブルーフィールド紅茶工場', description: '世界的に有名なセイロンティーが作られる様子を学びます。' },
          { type: '自然', title: 'ランボダの滝', description: 'スリランカで最も高い滝の一つを訪ねます。' },
          {
            type: '宿泊',
            title: 'Oak Ray Summer Hill Breeze Hotel（4つ星）または Oak Ray Misty Hills（5つ星）',
            description: 'ヌワラエリヤで、Oak Ray Summer Hill Breeze Hotel（4つ星ホテル）または Oak Ray Misty Hills（5つ星ホテル）、あるいは同等クラスのホテルに宿泊します。2食付きです。',
            extra: ['4つ星または5つ星ホテル（プレミアム）', '専用バスルーム', '朝食', '夕食付き'],
          },
        ],
      },
      {
        title: 'ヌワラエリヤからエッラへ',
        activities: [
          {
            type: 'エッラの列車の旅',
            title: 'ナヌオヤからエッラへの絶景列車旅',
            description: '世界で最も景色のよい鉄道の旅の一つ、エッラの列車に乗ります。茶畑、霧に包まれた山々、トンネル、滝、素朴な村を抜け、高原地帯の絶景を眺められます。車窓から写真も撮れる、旅のハイライトの一つです。',
          },
          { type: '名所', title: 'ナインアーチブリッジ', description: '植民地時代の有名な鉄道橋を訪ねます。' },
          {
            type: 'アドベンチャー',
            title: 'フライングラーヴァナ・ジップライン（オプション）',
            description: 'エッラの緑豊かな谷の上を滑空する、フライングラーヴァナ・ジップラインです。スリルを少し足したい方向けのオプションで、参加される場合のチケット代は現地でお支払いいただきます。',
          },
          {
            type: '市内観光',
            title: 'エッラの夜の街歩き',
            description: '茶畑、なだらかな丘、山の景色に囲まれた、魅力的な高原の町エッラを巡ります。時間に応じて、ナインアーチブリッジ、リトル・アダムスピークの展望台、ラーヴァナの滝を訪ねます。エッラ・ギャップと谷のパノラマが楽しめます。',
          },
          {
            type: '宿泊',
            title: 'La Ella Breeze Hotel（5つ星ホテル）',
            description: 'エッラで、La Ella Breeze Hotel（5つ星ホテル）または同等クラスのホテルに宿泊します。2食付きです。',
            extra: ['5つ星ホテル（プレミアム）', '専用バスルーム', '朝食', '夕食付き'],
          },
        ],
      },
      {
        title: 'エッラからミリッサへ',
        activities: [
          {
            type: 'リトル・アダムスピークの展望台',
            title: 'リトル・アダムスピークの展望台',
            description: 'エッラの、気軽に登れる景色のよい展望台、リトル・アダムスピークへハイキングします。茶畑の間を抜ける緩やかな道で、頂上まで約30分から45分です。頂上からは、エッラ・ギャップ、山々、谷、茶畑のパノラマが広がります。早朝か夕方は、撮影に特におすすめです。',
          },
          {
            type: 'ラーヴァナ・エッラの滝',
            title: 'ラーヴァナ・エッラの滝',
            description: 'エッラ近くの道沿いにある、スリランカで最も幅の広い滝の一つ、ラーヴァナ・エッラの滝に立ち寄ります。高さは約25メートルです。地元の伝説では、ラーマーヤナの物語に登場するラーヴァナ王が、シータ姫を近くの洞窟に隠したとされています。',
          },
          {
            type: 'ビーチ',
            title: 'ミリッサ・ビーチ',
            description: 'ミリッサ・ビーチでくつろぐか、オプションのホエールウォッチングと海岸の景色を楽しみます。',
          },
          {
            type: '宿泊',
            title: 'Randiya Sea View Hotel Mirissa（4つ星ホテル）',
            description: 'ミリッサで、Randiya Sea View Hotel Mirissa（4つ星ホテル）または同等クラスのホテルに宿泊します。2食付きです。',
            extra: ['4つ星ホテル（プレミアム）', '専用バスルーム', '朝食', '夕食付き'],
          },
        ],
      },
      {
        title: 'ミリッサ・ビーチ',
        activities: [
          {
            type: 'ビーチ',
            title: 'ミリッサ・ビーチ',
            description: 'ミリッサ・ビーチでくつろぐか、オプションのホエールウォッチングと海岸の景色を楽しみます。',
          },
          {
            type: '宿泊',
            title: 'Randiya Sea View Hotel Mirissa（4つ星ホテル）',
            description: 'ミリッサで、Randiya Sea View Hotel Mirissa（4つ星ホテル）または同等クラスのホテルに宿泊します。2食付きです。',
            extra: ['4つ星ホテル（プレミアム）', '専用バスルーム', '朝食', '夕食付き'],
          },
        ],
      },
      {
        title: 'ウォーターアクティビティとカルタラへ',
        activities: [
          {
            type: 'ガイド付きツアー',
            title: 'ペラリヤ津波記念碑',
            description: '2004年の津波の犠牲者を追悼する記念碑です。スリランカで最大の津波災害が起きた場所の近くに、平和と追悼を象徴する大きな仏像が立っています。',
          },
          {
            type: '野生動物の保護',
            title: 'コッガラのウミガメ孵化場の見学',
            description: '絶滅危惧種のウミガメを保護し、回復させる、コッガラのウミガメ孵化場と保護センターを訪ねます。スリランカの海洋保護の取り組みを学び、孵化場のプールで子ガメを観察し、保護されたウミガメがインド洋へ戻される様子を知ります。',
          },
          {
            type: 'ボートサファリ',
            title: 'マドゥ川のボートサファリ',
            description: 'マドゥ川のマングローブの森と小さな島々を、ボートで巡ります。伝統的なシナモン農園を訪ね、スリランカで最も美しい湿地の生態系の一つを探検します。',
          },
          {
            type: '宿泊',
            title: 'Mermaid HotelまたはClub Waskaduwa（または同等のホテル）、2食付き',
            description: 'Mermaid HotelまたはClub Waskaduwaまたは同等クラスのホテルに宿泊。2食付き。',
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
            description: '2004年の津波の犠牲者を追悼する記念碑です。スリランカで最大の津波災害が起きた場所の近くに、平和と追悼を象徴する大きな仏像が立っています。',
          },
          {
            type: 'ガイド付きツアー',
            title: '独立記念館',
            description: 'コロンボの独立記念広場は、スリランカの独立を記念して造られた歴史的な名所です。壮麗な植民地時代の建築と、緑の庭園、穏やかな雰囲気があります。',
          },
          {
            type: 'ガイド付きツアー',
            title: 'ガンガラーマ寺院',
            description: 'コロンボのガンガラーマ寺院は、スリランカ、タイ、中国の建築様式が混ざる美しい仏教寺院です。仏像や聖遺物があり、湖畔の静かな環境にあります。',
          },
          {
            type: 'ガイド付きツアー',
            title: 'ゴール・フェイス・グリーン',
            description: 'コロンボの、海沿いの景色のよい遊歩道です。散歩、夕日、屋台の食べ歩きを楽しめ、インド洋のそばの活気ある雰囲気があります。',
          },
          {
            type: 'ガイド付きツアー',
            title: 'ペター・マーケット',
            description: 'コロンボ・フォートのマーケットは、地元の品物、衣料品、スパイス、屋台料理が並ぶ、にぎやかな中心地です。街の中心で、活気ある買い物を体験できます。',
          },
          {
            type: 'ガイド付きツアー',
            title: '赤いモスク（ジャミ・ウル・アルファー・モスク）',
            description: 'コロンボの赤いモスクと呼ばれるジャミ・ウル・アルファー・モスクは、赤と白の目を引く建築で、スリランカのイスラム文化の豊かさを伝える名所です。',
          },
        ],
      },
    ],
  },
  zh: {
    altPlan: {
      labels: ['方案A：威爾帕圖、錫吉里耶、康提、艾拉、米瑞莎、卡盧塔拉', '方案B：阿努拉德普勒、波隆納魯瓦、康提、艾拉、亞拉、卡盧塔拉、可倫坡'],
      note: '請選擇路線。兩個方案皆為10天，價格相同。',
      days: [
        {
          title: '機場、阿努拉德普勒、錫吉里耶',
          activities: [
            {
              type: '接送',
              title: '機場接機與前往阿努拉德普勒',
              description: '英語司機在班達拉奈克國際機場迎接您，接著搭乘私人冷氣車北上前往阿努拉德普勒。',
            },
            { type: '宗教參訪', title: '斯里瑪哈菩提寺', description: '參觀阿努拉德普勒神聖的斯里瑪哈菩提樹。' },
            { type: '歷史參訪', title: '魯萬維利大塔', description: '探索斯里蘭卡最神聖的佛教建築之一。' },
            {
              type: '文化體驗',
              title: '伊蘇魯穆尼亞寺',
              description: '參觀以石雕聞名的古老岩寺伊蘇魯穆尼亞寺，並在聖城欣賞三昧佛像與祗陀林寺大佛塔，之後前往錫吉里耶。',
            },
            {
              type: '住宿',
              title: 'Kassapa Lions Rock（4星級飯店）',
              description: '入住Kassapa Lions Rock（4星級飯店）或同等級飯店，含早餐與晚餐。',
              extra: ['含早餐與晚餐'],
            },
          ],
        },
        {
          title: '錫吉里耶、波隆納魯瓦',
          activities: [
            { type: '村莊體驗', title: '希里瓦杜納村之旅', description: '體驗道地的斯里蘭卡鄉村生活。' },
            {
              type: '文化體驗',
              title: '波隆納魯瓦古城',
              description: '探索世界遺產古都：帕拉克拉瑪巴忽王宮遺址、圓形佛塔殿、加爾寺佛像群、蘭科特佛塔與基里佛塔。',
            },
            {
              type: '野生動物',
              title: '米內里亞、考杜拉或胡魯魯生態公園吉普車之旅',
              description: '依當天大象聚集情況，選擇米內里亞、考杜拉或胡魯魯生態公園進行四輪傳動吉普車野生動物之旅。無法保證一定看到野生動物。',
            },
            {
              type: '住宿',
              title: 'Kassapa Lions Rock（4星級飯店）',
              description: '入住Kassapa Lions Rock（4星級飯店）或同等級飯店，含早餐與晚餐。',
              extra: ['含早餐與晚餐'],
            },
          ],
        },
        {
          title: '錫吉里耶至康提',
          activities: [
            {
              type: '文化體驗',
              title: '攀登錫吉里耶獅子岩',
              description: '攀登聯合國教科文組織世界遺產錫吉里耶岩城。途經水上花園、欣賞壁畫並穿過獅爪入口，最後登上山頂，約需3小時。',
            },
            { type: '文化體驗', title: '丹布拉石窟寺', description: '前往康提途中，參觀世界遺產丹布拉石窟寺，內有彩繪天花板與眾多佛像。' },
            {
              type: '文化體驗',
              title: '馬塔萊香料園',
              description: '在馬塔萊香料園停留，認識肉桂、小荳蔻、胡椒與丁香，了解它們在斯里蘭卡料理中的用途，約需1小時。',
            },
            { type: '世界遺產', title: '康提佛牙寺', description: '參觀康提斯里蘭卡最神聖的佛教寺廟。' },
            { type: '文化體驗', title: '康提傳統舞蹈表演', description: '傍晚欣賞康提傳統舞蹈、鼓樂與色彩繽紛的服飾，表演約1小時。' },
            { type: '自然', title: '康提觀景台', description: '在康提觀景台俯瞰城市、綠色山丘與康提湖的景色，之後前往飯店辦理入住。' },
            {
              type: '住宿',
              title: 'Thilanka Hotel Kandy（4星級飯店）',
              description: '入住Thilanka Hotel Kandy（4星級飯店）或同等級飯店，含早餐與晚餐。',
              extra: ['含早餐與晚餐'],
            },
          ],
        },
        {
          title: '康提至努沃勒埃利耶',
          activities: [
            {
              type: '文化參訪',
              title: '安布盧瓦瓦塔',
              description: '參觀甘波拉的安布盧瓦瓦塔，這是位於山頂的獨特多宗教聖地與生物多樣性園區，擁有360度的壯麗景色。參觀重點是螺旋狀的白色高塔，可環視周圍的群山、河流與山谷。旅客可以沿著狹窄的螺旋樓梯爬上塔頂，體驗刺激又難忘的冒險。從塔頂望出去，中部高地的景色壯麗，遠山連綿，綠意盎然。安布盧瓦瓦園區也設有佛教、印度教、伊斯蘭教與基督教的象徵，反映斯里蘭卡的宗教和諧。這個景點兼具輕度冒險、風景之美與文化內涵。',
            },
            {
              type: '文化體驗',
              title: '寶石博物館',
              description: '認識斯里蘭卡著名的藍寶石與各種寶石，從開採、切割到珠寶製作。是否購買由您自行決定，約需1小時。',
            },
            { type: '自然', title: '蘭博達瀑布', description: '在斯里蘭卡最高瀑布之一的蘭博達瀑布停留，四周是綠色山丘。附近可享用山景午餐。' },
            {
              type: '自然',
              title: '茶園與製茶工廠參觀',
              description: '漫步翠綠茶園，了解錫蘭紅茶的製作過程，並品嚐現泡茶（視工廠情況而定）。之後前往有「小英格蘭」之稱的努沃勒埃利耶。',
            },
            {
              type: '住宿',
              title: 'Oak Ray Summer Hill Breeze Hotel（4星級飯店）',
              description: '入住Oak Ray Summer Hill Breeze Hotel（4星級飯店）或同等級飯店，含早餐與晚餐。',
              extra: ['含早餐與晚餐'],
            },
          ],
        },
        {
          title: '努沃勒埃利耶至艾拉',
          activities: [
            {
              type: '火車之旅',
              title: '納努奧亞至艾拉景觀火車',
              description: '早餐後接送至納努奧亞車站，搭乘著名的高地火車前往艾拉，約3小時，沿途經過茶園、隧道與村莊。此段火車免費贈送，需視車票供應與確認而定。司機將在艾拉車站與您會合。',
            },
            { type: '文化體驗', title: '九孔橋', description: '參觀被茶園山丘與叢林環繞的殖民時期鐵路橋九孔橋，漫步其間並拍攝美景。' },
            { type: '健行', title: '小亞當峰', description: '沿著茶園輕鬆健行至小亞當峰，眺望艾拉群山。行程視天氣與日照時間而定。' },
            {
              type: '冒險活動',
              title: 'Flying Ravana Zipline滑索（自選）',
              description: '在艾拉翠綠的山谷上空滑行，體驗Flying Ravana Zipline滑索。這是為想要多一點刺激的旅客準備的自選活動，若您決定參加，滑索門票於當地現場支付。',
            },
            {
              type: '城市導覽',
              title: '艾拉夜間城市導覽',
              description: '欣賞艾拉的風景城市導覽，艾拉是斯里蘭卡高地最迷人的小鎮之一。四周是蒼翠的茶園、起伏的山丘與令人屏息的山景，自然與放鬆兼具。行程中，旅客會造訪知名景點，包括著名的九孔橋、小亞當峰觀景點，以及羅波那瀑布（視時間而定）。您可以欣賞艾拉隘口與周圍山谷的全景，感受這座山城的寧靜氣氛。這趟導覽有絕佳的攝影機會與輕度冒險體驗，讓艾拉成為高地之旅的亮點之一。',
            },
            {
              type: '住宿',
              title: 'La Ella Breeze Hotel（5星級飯店）',
              description: '入住La Ella Breeze Hotel（5星級飯店）或同等級飯店，含早餐與晚餐。',
              extra: ['含早餐與晚餐'],
            },
          ],
        },
        {
          title: '艾拉、亞拉、米瑞莎',
          activities: [
            { type: '自然', title: '拉瓦納瀑布', description: '在艾拉用過早餐後，前往拉瓦納瀑布欣賞水流沿岩壁傾瀉而下並拍照，接著向南前往亞拉。' },
            {
              type: '野生動物',
              title: '亞拉國家公園吉普車野生動物之旅',
              description: '在亞拉附近享用午餐後，搭乘四輪傳動吉普車進行3至4小時的野生動物之旅，尋找豹、大象、鱷魚、鹿與鳥類。無法保證一定看到野生動物。之後前往南部海岸，車程約2至3小時。',
            },
            {
              type: '住宿',
              title: 'Randiya Sea View Hotel Mirissa（4星級飯店）',
              description: '入住米瑞莎的Randiya Sea View Hotel Mirissa（4星級飯店）或同等級飯店，含早餐與晚餐。',
              extra: ['4星級飯店（高級）', '私人浴室', '早餐', '含晚餐'],
            },
          ],
        },
        {
          title: '米瑞莎至卡盧塔拉',
          activities: [
            {
              type: '自然',
              title: '米瑞莎賞鯨',
              description: '清晨（約早上6點）在米瑞莎登上賞鯨船，於印度洋尋找藍鯨、抹香鯨與海豚。無法保證一定看到鯨魚。',
            },
            { type: '文化體驗', title: '加勒古堡', description: '漫步世界遺產荷蘭古堡加勒古堡的城牆與街巷，欣賞燈塔、古教堂與海景。' },
            {
              type: '乘船遊覽',
              title: '馬杜河遊船',
              description: '搭船穿越馬杜河的紅樹林與小島，欣賞沿途風光。造訪傳統肉桂種植園，探索斯里蘭卡最美的濕地生態系之一。',
            },
            { type: '自然', title: '科斯戈達海龜保育中心', description: '參觀科斯戈達海龜保育中心，觀察不同年齡的海龜，並了解如何保護海龜卵。' },
            {
              type: '住宿',
              title: 'Mermaid Hotel 或 Club Waskaduwa（或同等級飯店），含早餐與晚餐',
              description: '入住Mermaid Hotel 或 Club Waskaduwa（或同等級飯店），含早餐與晚餐。',
              extra: ['4星級飯店（高級）', '私人浴室', '早餐', '含晚餐'],
            },
          ],
        },
        {
          title: '卡盧塔拉船釣與海灘',
          activities: [
            {
              type: '自然',
              title: '卡盧塔拉船釣（自選）',
              description: '如有需要，可於早晨與卡盧塔拉當地漁夫一同出海釣魚。也可選擇在海灘飯店悠閒度過。',
            },
            { type: '自然', title: '海灘度假', description: '在海灘放鬆、游泳或使用飯店設施。當天沒有固定行程，可依自己的步調休息。' },
            {
              type: '住宿',
              title: 'Mermaid Hotel 或 Club Waskaduwa（或同等級飯店），含早餐與晚餐',
              description: '入住Mermaid Hotel 或 Club Waskaduwa（或同等級飯店），含早餐與晚餐。',
              extra: ['4星級飯店（高級）', '私人浴室', '早餐', '含晚餐'],
            },
          ],
        },
        {
          title: '卡盧塔拉海灘度假',
          activities: [
            { type: '自然', title: '海灘度假', description: '在海灘放鬆、游泳或使用飯店設施。當天沒有固定行程，可依自己的步調休息。' },
            {
              type: '住宿',
              title: 'Mermaid Hotel 或 Club Waskaduwa（或同等級飯店），含早餐與晚餐',
              description: '入住Mermaid Hotel 或 Club Waskaduwa（或同等級飯店），含早餐與晚餐。',
              extra: ['4星級飯店（高級）', '私人浴室', '早餐', '含晚餐'],
            },
          ],
        },
        {
          title: '可倫坡與離境',
          activities: [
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
            { type: '文化體驗', title: '可倫坡蓮花塔', description: '參觀南亞最高的可倫坡蓮花塔，欣賞城市與海岸景色。' },
            {
              type: '導覽行程',
              title: '紅清真寺（Jami Ul Alfar清真寺）',
              description: '可倫坡的Jami Ul Alfar清真寺又稱紅清真寺，是紅白相間建築鮮明的代表性地標，讓您一窺斯里蘭卡豐富的伊斯蘭文化遺產。',
            },
            { type: '離境', title: '機場送機', description: '由可倫坡專車送往班達拉奈克國際機場搭乘回程班機，時間依您的航班安排。' },
          ],
        },
      ],
    },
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
      '十天的行程讓您以適合人的步調體驗斯里蘭卡：從威爾帕圖的豹之國度與阿努拉德普勒的神聖菩提樹，經過錫吉里耶、康提、艾拉九孔橋與延長的南部海岸海灘日，最後以可倫坡城市之旅作結。這趟專屬環島行程包含兩次野生動物遊、阿育吠陀養生、茶鄉瀑布，以及米瑞莎悠閒海灘時光，還有馬杜河紅樹林、海龜孵化場，以及甘嘉拉瑪亞寺與加勒費斯綠地等首都地標。Sundown Tours包含9晚含早餐與晚餐的4星級飯店住宿、機場接送，以及乘坐有空調專屬車輛的英語司機。門票與午餐保持彈性，讓您自行決定是否加入選擇性景點。比一週行程多出的幾天，代表每個亮點的車程更短，也有餘裕臨時加入香料園參觀，並有足夠的海灘早晨讓您真正放鬆，而不是只拍幾張海景就離開。',
    highlights: [
      '威爾帕圖與明尼里亞吉普車野生動物遊，加上南部的亞拉式野生動物體驗',
      '阿努拉德普勒聖地、錫吉里耶獅子岩與康提佛牙寺',
      '艾拉九孔橋、茶廠、藍博達瀑布與高地風光',
      '延長的米瑞莎海灘住宿，並參觀海龜保育場',
      '可倫坡城市之旅：獨立廣場、甘嘉拉瑪亞寺、加勒費斯綠地與彼得市集',
    ],
    whoIsFor: '最適合有完整一週假期外加緩衝天數、想要深度勝過速度的旅客，例如帶青少年的家庭、攝影愛好者，以及想在經典南部路線之外加入中北部文化遺產的重遊旅客。',
    bestTimeNote: '12月至4月適合西海岸與南海岸的海灘，也適合前往威爾帕圖。5月至9月若以文化三角區為優先，也很適合，只是高地偶爾會有午後陣雨。',
    faq: [
      {
        q: '10天行程與你們的7天或8天行程有何不同？',
        a: '您多了開頭的威爾帕圖與阿努拉德普勒、米瑞莎一帶多兩晚海灘住宿，結尾還有完整的可倫坡觀光日，也不必把數小時的長途車程擠在同一天。',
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
            title: 'Thimbiri Wewa Resort、Eagle Wilpattu Resort或Silimir Hotel，4星級飯店（威爾帕圖）',
            description: '入住威爾帕圖Thimbiri Wewa Resort、Eagle Wilpattu Resort或Silimir Hotel，4星級飯店（或同等級飯店），含早餐與晚餐。',
            extra: ['含晚餐', '星級飯店'],
          },
        ],
      },
      {
        title: '威爾帕圖、阿努拉德普勒、錫吉里耶',
        activities: [
          { type: '宗教參訪', title: '斯里瑪哈菩提寺', description: '參觀阿努拉德普勒神聖的斯里瑪哈菩提樹。' },
          { type: '歷史參訪', title: '魯萬維利大塔', description: '探索斯里蘭卡最神聖的佛教建築之一。' },
          { type: '景觀健行', title: '皮杜朗加拉岩日落', description: '攀登皮杜朗加拉岩，欣賞令人屏息的日落景色。' },
          {
            type: '住宿',
            title: 'Kassapa Lions Rock，4星級飯店',
            description: '入住Kassapa Lions Rock，4星級飯店（或同等級飯店）。',
            extra: ['含早餐與晚餐', '4星級飯店'],
          },
        ],
      },
      {
        title: '錫吉里耶文化三角區',
        activities: [
          { type: '世界遺產', title: '錫吉里耶獅子岩堡壘', description: '攀登聯合國教科文組織列為世界遺產的錫吉里耶岩石堡壘。' },
          { type: '村莊體驗', title: '希里瓦杜納村之旅', description: '體驗道地的斯里蘭卡鄉村生活。' },
          { type: '野生動物遊', title: '明尼里亞野生動物遊', description: '搭乘4x4吉普車，欣賞以大象聚集聞名的野生動物遊。' },
          { type: '養生', title: '阿育吠陀按摩', description: '享受傳統草本精油按摩，放鬆身心。' },
          {
            type: '住宿',
            title: 'Kassapa Lions Rock，4星級飯店',
            description: '入住Kassapa Lions Rock，4星級飯店（或同等級飯店）。',
            extra: ['含早餐與晚餐', '4星級飯店'],
          },
        ],
      },
      {
        title: '錫吉里耶，前往康提',
        activities: [
          { type: '文化參訪', title: '馬塔萊香料園', description: '認識斯里蘭卡著名的香料與草本。' },
          { type: '世界遺產', title: '康提佛牙寺', description: '參觀康提斯里蘭卡最神聖的佛教寺廟。' },
          { type: '文化表演', title: '康提文化舞蹈表演', description: '欣賞傳統康提舞蹈表演。' },
          {
            type: '住宿',
            title: 'Thilanka Hotel Kandy，4星級飯店',
            description: '入住康提Thilanka Hotel Kandy，4星級飯店（或同等級飯店），含早餐與晚餐。',
            extra: ['4星級飯店（高級）', '私人浴室', '早餐', '含晚餐'],
          },
        ],
      },
      {
        title: '康提、努沃勒埃利耶',
        activities: [
          { type: '茶葉體驗', title: 'Blue Field茶廠', description: '認識舉世聞名的錫蘭茶如何製成。' },
          { type: '自然', title: '藍博達瀑布', description: '參觀斯里蘭卡最高的瀑布之一。' },
          {
            type: '住宿',
            title: 'Oak Ray Summer Hill Breeze Hotel（4星級）或Oak Ray Misty Hills（5星級）',
            description: '入住努沃勒埃利耶的Oak Ray Summer Hill Breeze Hotel（4星級飯店）或Oak Ray Misty Hills（5星級飯店），或同等級飯店，含早餐與晚餐。',
            extra: ['4至5星級飯店（高級）', '私人浴室', '早餐', '含晚餐'],
          },
        ],
      },
      {
        title: '努沃勒埃利耶，前往艾拉',
        activities: [
          {
            type: '艾拉火車之旅',
            title: '納努奧亞至艾拉的風景火車之旅',
            description: '旅客將體驗著名的艾拉火車之旅，這是世界上最具風景的鐵路旅程之一。沿途經過蒼翠的茶園、雲霧繚繞的山巒、隧道、瀑布與如畫的村莊，欣賞斯里蘭卡高地令人屏息的景色。旅客可以放鬆心情欣賞壯麗風景，並在火車上拍下難忘的照片。這段具代表性的鐵路旅程讓您體驗當地文化、絕美的自然景觀，以及斯里蘭卡歷史鐵路系統的魅力，是行程的亮點之一。',
          },
          { type: '地標', title: '九孔橋', description: '參觀著名的殖民時期鐵路橋。' },
          {
            type: '冒險活動',
            title: 'Flying Ravana Zipline滑索（自選）',
            description: '在艾拉翠綠的山谷上空滑行，體驗Flying Ravana Zipline滑索。這是為想要多一點刺激的旅客準備的自選活動，若您決定參加，滑索門票於當地現場支付。',
          },
          {
            type: '城市導覽',
            title: '艾拉夜間城市導覽',
            description: '欣賞艾拉的風景城市導覽，艾拉是斯里蘭卡高地最迷人的小鎮之一。四周是蒼翠的茶園、起伏的山丘與令人屏息的山景，自然與放鬆兼具。行程中，旅客會造訪知名景點，包括著名的九孔橋、小亞當峰觀景點，以及羅波那瀑布（視時間而定）。您可以欣賞艾拉隘口與周圍山谷的全景，感受這座山城的寧靜氣氛。這趟導覽有絕佳的攝影機會與輕度冒險體驗，讓艾拉成為高地之旅的亮點之一。',
          },
          {
            type: '住宿',
            title: 'La Ella Breeze Hotel（5星級飯店）',
            description: '入住艾拉的La Ella Breeze Hotel（5星級飯店）或同等級飯店，含早餐與晚餐。',
            extra: ['5星級飯店（高級）', '私人浴室', '早餐', '含晚餐'],
          },
        ],
      },
      {
        title: '艾拉，前往米瑞莎',
        activities: [
          {
            type: '小亞當峰觀景點',
            title: '小亞當峰觀景點',
            description: '健行前往艾拉的小亞當峰，這是斯里蘭卡高地最值得一去、也最容易抵達的觀景點之一。這段輕鬆的步道穿過蒼翠的茶園與風景優美的小徑，沿途景色令人屏息。健行適合大多數體能程度，登頂通常約需30至45分鐘。山頂上，旅客可以欣賞艾拉隘口、周圍群山、山谷與起伏茶園的全景。這項體驗結合輕度冒險與壯麗自然風光，是造訪艾拉的亮點之一，也是絕佳的攝影地點，尤其是清晨或傍晚。',
          },
          {
            type: '羅波那艾拉瀑布',
            title: '羅波那艾拉瀑布',
            description: '停靠羅波那艾拉瀑布，這是斯里蘭卡最寬闊、最壯觀的瀑布之一，位於艾拉附近的風景公路旁。瀑布周圍是蒼翠綠意與壯觀的岩層，從約25公尺的高度傾瀉而下。根據當地傳說，這座瀑布與古老的《羅摩衍那》故事有關，相傳羅波那王曾把悉多公主藏在附近的洞穴裡。司機兼導遊會簡單說明這一帶的文化與歷史意義。旅客可以呼吸清新的山間空氣、拍照留念，並欣賞這個高地熱門景點的自然之美。這一站讓您在艾拉之旅中輕鬆休息並欣賞風景。',
          },
          { type: '海灘參訪', title: '米瑞莎海灘', description: '在米瑞莎海灘放鬆，或體驗選擇性的賞鯨與海岸風光。' },
          {
            type: '住宿',
            title: 'Randiya Sea View Hotel Mirissa（4星級飯店）',
            description: '入住米瑞莎的Randiya Sea View Hotel Mirissa（4星級飯店）或同等級飯店，含早餐與晚餐。',
            extra: ['4星級飯店（高級）', '私人浴室', '早餐', '含晚餐'],
          },
        ],
      },
      {
        title: '米瑞莎海灘',
        activities: [
          { type: '海灘參訪', title: '米瑞莎海灘', description: '在米瑞莎海灘放鬆，或體驗選擇性的賞鯨與海岸風光。' },
          {
            type: '住宿',
            title: 'Randiya Sea View Hotel Mirissa（4星級飯店）',
            description: '入住米瑞莎的Randiya Sea View Hotel Mirissa（4星級飯店）或同等級飯店，含早餐與晚餐。',
            extra: ['4星級飯店（高級）', '私人浴室', '早餐', '含晚餐'],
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
            title: 'Mermaid Hotel 或 Club Waskaduwa（或同等級飯店），含早餐與晚餐',
            description: '入住Mermaid Hotel 或 Club Waskaduwa（或同等級飯店），含早餐與晚餐。',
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
