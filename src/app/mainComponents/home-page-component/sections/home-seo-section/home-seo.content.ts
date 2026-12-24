import type { Locale } from '../../../../i18n/locales';

/**
 * Structured, per locale content for the homepage SEO guide section.
 * Kept as typed data (not the constrained i18n Dict) so the section can be
 * rendered generically with locale correct internal links built via
 * `LocaleService.path(pageId)`no hard coded English URLs.
 *
 * Paragraph strings may contain simple <strong>/<em> markup (rendered with
 * innerHTML). Internal links live in `seeAlso`/card `linkPageId` as page ids so
 * the correct localized, language prefixed URL is generated at runtime.
 */
export interface SeoLink {
  pageId: string;
  label: string;
}

export interface SeoCard {
  icon: string;
  title?: string;
  meta?: string;
  text: string;
  linkPageId?: string;
  linkLabel?: string;
}

export interface SeoSubsection {
  heading: string;
  paras?: string[];
  list?: string[];
}

export interface SeoSection {
  anchor?: string;
  eyebrow?: string;
  heading: string;
  intro?: string[];
  cards?: SeoCard[];
  cardCols?: number;
  subsections?: SeoSubsection[];
  list?: string[];
  seeAlso?: SeoLink[];
}

export interface HomeSeoFaq {
  q: string;
  a: string;
  links?: SeoLink[];
}

export interface HomeSeoContent {
  tag: string;
  title: string;
  subtitle: string;
  tocLabel: string;
  toc: { label: string; anchor: string }[];
  seeAlsoLabel: string;
  sections: SeoSection[];
  faqEyebrow: string;
  faqHeading: string;
  faqs: HomeSeoFaq[];
}

const en: HomeSeoContent = {
  tag: 'TRAVEL GUIDE',
  title: 'Tours in Sri Lanka with a Private Driver and Chauffeur Guide',
  subtitle:
    'How to plan a Sri Lanka tour: private guided tours, day tours, safari tours, luxury tours and holiday packages for travellers from Europe, India and Australia, planned by local experts since 1992.',
  tocLabel: 'On this page',
  seeAlsoLabel: 'See also',
  toc: [
    { label: 'Why Visit Sri Lanka', anchor: 'why-sri-lanka' },
    { label: 'Best Time to Visit', anchor: 'best-time' },
    { label: 'Private Tours', anchor: 'chauffeur-tours' },
    { label: 'Tour Packages', anchor: 'tour-packages' },
    { label: 'Wildlife Safaris', anchor: 'wildlife-safaris' },
    { label: 'Most Beautiful Places', anchor: 'destinations-cards' },
    { label: 'Cultural Triangle', anchor: 'cultural-triangle' },
    { label: 'Tea Country', anchor: 'tea-country' },
    { label: 'Beaches', anchor: 'beaches' },
    { label: 'Family Holidays', anchor: 'family-tours' },
    { label: 'Honeymoon Tours', anchor: 'honeymoon' },
    { label: 'Why Choose Us', anchor: 'why-choose-us' },
    { label: 'FAQs', anchor: 'faq-heading' },
  ],
  sections: [
    {
      anchor: 'why-sri-lanka',
      heading: 'Why Visit Sri Lanka?',
      intro: [
        'Sri Lanka is one of the most rewarding island destinations in Asia for UK and European travellers who want variety without long internal flights. In a single <strong>Sri Lanka holiday</strong> you can climb <strong>Sigiriya</strong> (Lion Rock) at sunrise, visit <strong>Kandy</strong>, ride the <strong>Kandy to Ella train</strong>, join a <strong>Sri Lanka safari</strong> and finish on a south coast beach.',
        'Because the island is compact, a well planned <strong>private Sri Lanka tour</strong> covers the Cultural Triangle, hill country, national parks and the south coast in seven to fourteen days at a comfortable pace that is never rushed and always flexible.',
        'Sri Lanka is also very good value. Boutique hotels, excellent food and world class wildlife are available at prices that suit both mid range and <strong>luxury Sri Lanka tours</strong>, and warm local hospitality makes first time visitors feel welcome from the moment they land.',
      ],
      subsections: [
        {
          heading: 'What Makes Sri Lanka Different from Other Asian Destinations?',
        },
      ],
      cards: [
        { icon: 'fa-landmark', text: 'Eight UNESCO World Heritage Sites including Sigiriya, Kandy and Galle Fort.' },
        { icon: 'fa-globe', text: 'Year round travel: with two monsoon seasons, there is always a sunny coast.' },
        { icon: 'fa-route', text: 'Compact size: most highlights are within three to five hours by road.' },
        { icon: 'fa-paw', text: 'Exceptional wildlife, from elephants and leopards to blue whales and tropical birds.' },
        { icon: 'fa-utensils', text: 'Authentic cuisine blending spices, coconut, seafood and hill country vegetables.' },
        { icon: 'fa-car', text: 'Private tours with a dedicated driver guide and no crowded group coaches.' },
      ],
      cardCols: 2,
      seeAlso: [
        { pageId: 'destinations', label: 'Sri Lanka destinations guide' },
        { pageId: 'tours', label: 'Sri Lanka tour packages' },
        { pageId: 'guidePrivateDriver', label: 'Sri Lanka private driver guide' },
      ],
    },
    {
      anchor: 'best-time',
      heading: 'Best Time to Visit Sri Lanka',
      intro: [
        'Sri Lanka is a year round destination. Because two monsoons affect different coasts at different times, there is almost always a region with excellent weather. The key is matching your itinerary to the right coast for your travel dates.',
      ],
      cards: [
        { icon: 'fa-umbrella-beach', title: 'West and South Coast', meta: 'November to April', text: 'Peak season for Europeans escaping winter. Colombo, Galle, Mirissa, Bentota and Hikkaduwa enjoy calm seas and sunny days.' },
        { icon: 'fa-water', title: 'East Coast', meta: 'May to September', text: 'Trincomalee, Pasikudah and Arugam Bay enjoy their finest weather while the southwest monsoon brings rain elsewhere.' },
        { icon: 'fa-mountain', title: 'Hill Country', meta: 'Year round', text: 'Kandy, Ella, Nuwara Eliya, Sigiriya and Dambulla can be visited all year, with clear mornings for sightseeing.' },
      ],
      cardCols: 3,
      subsections: [
        {
          heading: 'West and South Coast (November to April)',
          paras: [
            'This is peak season for winter sun travellers. The south coast is ideal for beach stays, whale watching and combining a Galle day trip with southern wildlife. Most 7 and 10 day tours follow this window because it links the Cultural Triangle, hill country, Yala and the south coast in one logical loop.',
          ],
        },
        {
          heading: 'East Coast (May to September)',
          paras: [
            'While the southwest monsoon brings rain to Colombo and Galle, the east coast enjoys its best weather. European families with July and August school holidays often add an east coast beach extension.',
          ],
        },
        {
          heading: 'Hill Country and Cultural Triangle',
          paras: [
            'Kandy, Ella, Nuwara Eliya, Sigiriya and Dambulla work all year. Mornings are usually clear for climbing Sigiriya; brief afternoon showers rarely disrupt a full day of sightseeing.',
          ],
        },
      ],
      seeAlso: [
        { pageId: 'galleDay', label: 'Galle day tour' },
        { pageId: 'ellaDay', label: 'Ella day tour' },
        { pageId: 'kandyDay', label: 'Kandy day tour' },
      ],
    },
    {
      anchor: 'chauffeur-tours',
      heading: 'Sri Lanka Private Driver and Chauffeur Tours',
      intro: [
        'A <strong>Sri Lanka private driver</strong> is more than a taxi. Travellers who want a driver in Sri Lanka usually need a licensed chauffeur guide: daily planner, cultural interpreter and safety net on unfamiliar roads. Every Sundown Tours private tour includes an experienced chauffeur guide who speaks clear English, with German, Polish and Russian speaking guides on request.',
        'European travellers value air conditioned comfort, flexible departure times and the freedom to stop for photographs, a tea plantation or a spontaneous temple visit. You are never bound to a group schedule.',
      ],
      subsections: [{ heading: 'What Is Included in a Private Chauffeur Tour?' }],
      list: [
        'Dedicated vehicle and licensed chauffeur guide for the full itinerary',
        'Airport pickup and drop off at Colombo (CMB) or other airports',
        'Fuel, parking and driver accommodation, all quoted clearly upfront',
        'Local knowledge of roads, attractions, restaurants and seasonal conditions',
        'Help with hotel check in, safari jeep bookings and train tickets',
        'A flexible daily schedule, so you set the pace',
      ],
      seeAlso: [
        { pageId: 'about', label: 'About Sundown Tours' },
        { pageId: 'services', label: 'Our Sri Lanka travel services' },
      ],
    },
    {
      anchor: 'tour-packages',
      heading: 'Sri Lanka Tour Packages: 4 to 10 Day Private Tours',
      intro: [
        'The right length for your <strong>Sri Lanka tour</strong> depends on how deeply you want to explore. Day tours suit a tight schedule, while longer Sri Lanka tour packages combine culture, wildlife and beach time without rushing. Every package is a private guided tour, not a large group coach.',
      ],
      cards: [
        { icon: 'fa-clock', title: 'Short Private Tours', meta: '4 to 6 Days', text: 'Focused loops covering Sigiriya, Kandy, Ella and Yala in a compact route.', linkPageId: 'tour4', linkLabel: '4 day Sri Lanka tour' },
        { icon: 'fa-calendar-alt', title: 'One Week Itineraries', meta: '7 to 8 Days', text: 'Our most popular option: Cultural Triangle, tea country, Yala safari and south coast beaches.', linkPageId: 'tour7', linkLabel: '7 day Sri Lanka tour' },
        { icon: 'fa-calendar-alt', title: 'Extended Island Tours', meta: '10+ Days', text: 'Ancient cities in the north central plains, several safari drives, hill country walks and unhurried beach days.', linkPageId: 'tour10', linkLabel: '10 day Sri Lanka tour' },
      ],
      cardCols: 3,
      subsections: [
        {
          heading: 'Short Private Tours (4 to 6 Days)',
          paras: [
            'Ideal for short breaks or a focused trip. The 4 day tour covers Sigiriya, Kandy, Ella and Yala in a compact loop; the 5 day tour adds time for temple visits and a scenic train segment; families often prefer the gentler pace of the 6 day private tour.',
          ],
        },
        {
          heading: 'One Week Itineraries (7 to 8 Days)',
          paras: [
            'The 7 day tour is our most popular option for first time visitors with one week off, balancing culture, tea country, Yala safari and beaches. The 8 day private tour adds more safari time and extra nights on the south coast.',
          ],
        },
        {
          heading: 'Extended Island Tours (10+ Days)',
          paras: [
            'A 10 day tour allows time for the ancient cities of the north central plains, several safari drives, hill country walks and unhurried beach days. It is popular with French and Italian honeymooners and with families of three generations travelling together.',
          ],
        },
      ],
      seeAlso: [
        { pageId: 'tour5', label: '5 day Sri Lanka tour' },
        { pageId: 'tour6', label: '6 day Sri Lanka private tour' },
        { pageId: 'tour8', label: '8 day Sri Lanka private tour' },
        { pageId: 'tours', label: 'All Sri Lanka tour packages' },
      ],
    },
    {
      anchor: 'wildlife-safaris',
      heading: 'Sri Lanka Safari Tours and Wildlife Parks',
      intro: [
        '<strong>Sri Lanka safari tours</strong> are a highlight for European nature lovers. The island’s national parks are compact compared with African reserves, so meaningful sightings of leopards, sloth bears, elephants, crocodiles and hundreds of bird species are possible on a half day jeep safari.',
      ],
      subsections: [
        {
          heading: 'Yala Safari: Leopard Country',
          paras: [
            'Yala National Park (Block 1) offers one of the highest leopard densities in the world. Morning drives deliver the best light and animal activity. Our Ella and Yala safari tour pairs hill country scenery with a game drive, a favourite with British and Polish wildlife photographers.',
          ],
        },
        {
          heading: 'Other Notable Safari Parks',
          list: [
            '<strong>Udawalawe</strong>: reliable elephant herds, ideal for families with children',
            '<strong>Wilpattu National Park</strong>: quieter leopard territory, featured on our 7 day route',
            '<strong>Minneriya and Kaudulla</strong>: seasonal elephant gatherings (July to October)',
            '<strong>Madu River</strong>: mangrove boat safari near Balapitiya and Bentota',
            '<strong>Bundala</strong>: wetlands and migratory birds for keen birdwatchers',
          ],
        },
      ],
      seeAlso: [
        { pageId: 'destYala', label: 'Yala National Park safari' },
        { pageId: 'guideSafari', label: 'Sri Lanka safari guide' },
        { pageId: 'tour2ey', label: '2 day Ella and Yala safari tour' },
      ],
    },
    {
      anchor: 'destinations-cards',
      eyebrow: 'TRAVEL PLACES',
      heading: 'Things to Do in Sri Lanka: Top Places on a Private Tour',
      intro: [
        'These are the top 10 places to visit in Sri Lanka on almost every first time private tour. Each destination page below explains how to visit with a chauffeur guide, not a crowded coach.',
      ],
      cards: [
        { icon: 'fa-landmark', title: 'Sigiriya Rock Fortress', text: 'UNESCO listed rock fortress and one of the most beautiful places in Sri Lanka. Climb at sunrise on a private day tour.', linkPageId: 'destSigiriya', linkLabel: 'Sigiriya guide' },
        { icon: 'fa-place-of-worship', title: 'Kandy Temple of the Tooth', text: 'Sri Dalada Maligawa, the sacred tooth relic temple beside Kandy Lake, with daily ceremonies and Peradeniya Gardens nearby.', linkPageId: 'destKandy', linkLabel: 'Temple of the Tooth guide' },
        { icon: 'fa-train', title: 'Ella and Nine Arch Bridge', text: 'Hill country views, the Nine Arch Bridge and the Kandy to Ella train ride through tea estates.', linkPageId: 'destElla', linkLabel: 'Ella and Nine Arch guide' },
        { icon: 'fa-paw', title: 'Yala National Park Safari', text: 'The classic Sri Lanka safari for leopards, elephants and birds on a morning jeep game drive.', linkPageId: 'destYala', linkLabel: 'Yala safari guide' },
        { icon: 'fa-ship', title: 'Galle Fort', text: 'UNESCO listed Dutch ramparts, lighthouse and south coast beaches after culture and safari days.', linkPageId: 'destGalle', linkLabel: 'Galle Fort guide' },
        { icon: 'fa-subway', title: 'Kandy to Ella Train', text: 'Sri Lanka’s most famous train ride, timed with reserved seats and a private driver for luggage.', linkPageId: 'guideTrainJourneys', linkLabel: 'Train ride guide' },
      ],
      cardCols: 3,
      seeAlso: [
        { pageId: 'destinations', label: 'All Sri Lanka travel places' },
        { pageId: 'tours', label: 'Sri Lanka private tour packages' },
      ],
    },
    {
      anchor: 'cultural-triangle',
      heading: 'The Cultural Triangle: Sigiriya, Kandy and Ancient Capitals',
      intro: [
        'The Cultural Triangle is the historic heart of Sri Lanka and essential on any first visit. Within the triangle formed by Kandy, Anuradhapura and Polonnaruwa you will find rock fortresses, cave temples, royal palaces and living Buddhist traditions that go back more than two thousand years.',
      ],
      subsections: [
        {
          heading: 'Sigiriya Rock Fortress',
          paras: [
            'Rising 200 metres above the plains, Sigiriya (Lion Rock) is the island’s most iconic landmark. Climb in the cool early morning for the frescoes, the lion’s paw gateway, the water gardens and the summit views. Pidurangala Rock, close by, is the best place to photograph the fortress at sunset.',
          ],
        },
        {
          heading: 'Kandy and the Temple of the Tooth',
          paras: [
            'Kandy, the last royal capital, sits beside Kandy Lake. The Temple of the Sacred Tooth Relic is a living pilgrimage site with daily puja ceremonies, often combined with a visit to Peradeniya Gardens. From Kandy, the journey continues south on the Kandy to Ella train.',
          ],
        },
        {
          heading: 'Anuradhapura and Polonnaruwa',
          paras: [
            'These ancient cities feature enormous stupas, stone sculptures and monastery ruins. On longer itineraries we include a bicycle tour of the ancient city of Polonnaruwa, a highlight for travellers who love history. Mihintale pairs well with Anuradhapura.',
          ],
        },
      ],
      seeAlso: [
        { pageId: 'destSigiriya', label: 'Sigiriya rock fortress' },
        { pageId: 'destKandy', label: 'Kandy Temple of the Tooth' },
        { pageId: 'sigiriyaDay', label: 'Sigiriya day tour' },
        { pageId: 'kandyDay', label: 'Kandy day tour' },
      ],
    },
    {
      anchor: 'tea-country',
      heading: 'Tea Country and Ella Hill Station',
      intro: [
        'The hill country around Nuwara Eliya offers cooler temperatures, tea trails and one of the world’s great train journeys. Ella is the hub for walks, cafes and the Nine Arch Bridge.',
        'The Kandy to Ella train, and the shorter Nanu Oya to Ella section, is among the most beautiful rail routes on earth. We reserve seats where possible and coordinate private transfers when schedules do not align with your plan.',
      ],
      seeAlso: [
        { pageId: 'destElla', label: 'Ella and Nine Arch Bridge' },
        { pageId: 'guideTrainJourneys', label: 'Kandy to Ella train ride' },
        { pageId: 'ellaDay', label: 'Ella day tour' },
        { pageId: 'tour2ek', label: '2 day Ella and Kandy private tour' },
      ],
    },
    {
      anchor: 'beaches',
      heading: 'Sri Lanka Beaches and the Southern Coast',
      intro: [
        'After culture and safari, most <strong>Sri Lanka holidays</strong> finish with beach time. The south coast combines historic Galle Fort, surf at Weligama and Hiriketiya, calm swimming at Unawatuna and whale watching from Mirissa (November to April).',
        'Galle Fort is a UNESCO listed walled city with Dutch colonial buildings, boutique shops and sunset ramparts. Hikkaduwa and Bentota offer resort hotels for <strong>luxury Sri Lanka tours</strong>, while Tangalle, Mirissa and Hiriketiya suit quieter boutique stays.',
      ],
      seeAlso: [
        { pageId: 'galleDay', label: 'Galle Fort day tour' },
        { pageId: 'destHiriketiya', label: 'Hiriketiya beach guide' },
        { pageId: 'destMirissa', label: 'Mirissa guide' },
      ],
    },
    {
      anchor: 'luxury-tours',
      heading: 'Luxury Sri Lanka Tours and Bespoke Holidays',
      intro: [
        '<strong>Luxury Sri Lanka tours</strong> are about privacy, space and carefully chosen experiences: boutique villas in the hills, beachfront suites near Galle, private safari jeeps and chauffeur guides who anticipate your preferences from day one.',
        'We design <strong>tailor made Sri Lanka holidays</strong> with trusted hotel partners and clear pricing, with no hidden commissions and no forced shopping stops.',
      ],
      list: [
        'Five star and boutique hotel reservations at the best available rates',
        'Private guides for archaeology, birding or photography interests',
        'Spacious air conditioned SUVs and vans for couples, families and groups',
        'Special occasion planning for anniversaries, proposals and milestone birthdays',
      ],
    },
    {
      anchor: 'family-tours',
      heading: 'Sri Lanka Family Tours',
      intro: [
        'Sri Lanka is exceptionally family friendly. Distances are manageable, hotels offer connecting rooms and pools, and children love elephant orphanages, turtle hatcheries, spice gardens and beach days. Our <strong>Sri Lanka family tours</strong> build in rest days and shorter drives so parents relax too.',
        'We recommend seven to ten days for families from Europe with school age children. A typical route mixes Sigiriya, a jeep safari, the Kandy to Ella train and two or three beach days.',
      ],
      seeAlso: [
        { pageId: 'tours', label: 'Family friendly tour packages' },
        { pageId: 'guides', label: 'Sri Lanka travel guides' },
      ],
    },
    {
      anchor: 'honeymoon',
      heading: 'Sri Lanka Honeymoon Tours and Romantic Escapes',
      intro: [
        'For couples from Italy, France, Spain and the UK, <strong>Sri Lanka honeymoon tours</strong> combine adventure and romance: sunrise from Sigiriya, a candlelit dinner at a tea estate bungalow, a south coast catamaran cruise and a plunge pool villa by the ocean.',
        'We arrange flowers, cake surprises, couples’ spa treatments and photography on request. Honeymoon routes usually run eight to fourteen days, with relaxed stays of two nights or more in each place.',
      ],
      seeAlso: [{ pageId: 'tour7', label: '7 day honeymoon idea' }],
    },
    {
      anchor: 'why-choose-us',
      eyebrow: 'WHY CHOOSE US',
      heading: 'Trusted Local Experts Since 1992',
      cards: [
        { icon: 'fa-clock', title: 'Since 1992', text: 'More than three decades of trusted service to international travellers.' },
        { icon: 'fa-user', title: 'Licensed Guides', text: 'Licensed chauffeur guides with deep local knowledge.' },
        { icon: 'fa-heart', title: 'Happy Travellers', text: 'Thousands of happy travellers from across Europe and beyond.' },
        { icon: 'fa-map-marker-alt', title: 'Tailor Made', text: 'Every itinerary is tailor made. We do not run one size fits all coach tours.' },
      ],
      cardCols: 4,
      seeAlso: [
        { pageId: 'contact', label: 'Speak with our team' },
        { pageId: 'about', label: 'Our story' },
      ],
    },
    {
      anchor: 'europe-travellers',
      heading: 'Planning Your Sri Lanka Holiday from Europe',
      intro: [
        'Direct and one stop flights connect Colombo with many European cities. Most European travellers arrive overnight and begin their tour the next morning. Your chauffeur guide meets you at Bandaranaike International Airport (CMB).',
      ],
      subsections: [
        {
          heading: 'Essential Sri Lanka Travel Tips',
          list: [
            'Pack light, breathable clothing plus a layer for hill country mornings',
            'Remove shoes and cover shoulders and knees at Buddhist temples',
            'Book Sigiriya and Yala safari slots early in peak season',
            'Try hoppers, kottu roti and fresh fish curry, because the food is a highlight',
            'Carry sunscreen and insect repellent for safari and evening dining',
            'Keep photocopies of your passport and ETA visa approval',
          ],
        },
        {
          heading: 'Sri Lanka Visa and ETA for UK, European, Australian and US Citizens',
          paras: [
            'Most visitors need an Electronic Travel Authorisation (ETA) before arrival. Since 25 May 2026 the tourist ETA is free for 30 days with double entry for citizens of 40 countries, including the UK, Australia, the USA and most of Europe. Apply online at eta.gov.lk before departure, and keep your approval and reference number to show at immigration. Children need their own ETA.',
          ],
        },
        {
          heading: 'Is Sri Lanka Safe for Tourists?',
          paras: [
            'Sri Lanka is generally safe and welcoming, and millions of visitors travel here each year. Touring with a licensed chauffeur guide from an established operator removes most worries about transport, pricing and route planning.',
          ],
        },
      ],
      seeAlso: [
        { pageId: 'guides', label: 'Sri Lanka travel guides' },
        { pageId: 'restaurants', label: 'Restaurants in Sri Lanka' },
      ],
    },
  ],
  faqEyebrow: 'FAQ',
  faqHeading: 'Frequently Asked Questions About Sri Lanka Tours',
  faqs: [
    {
      q: 'How many days do I need for a Sri Lanka tour?',
      a: 'Seven to ten days suits most first time visitors from Europe. A 7 day tour covers culture, hills, safari and beaches, while fourteen days allows time for the north, the east coast and a longer south coast stay.',
    },
    {
      q: 'What is the difference between a group tour and a private Sri Lanka tour?',
      a: 'A private tour gives you a dedicated vehicle and chauffeur guide, and you choose departure times, stops and hotels. Group coach tours follow fixed schedules. Sundown Tours specialises in private, tailor made travel.',
    },
    {
      q: 'Is a Sri Lanka chauffeur guide worth the cost?',
      a: 'Yes. Road conditions, unmarked turns and busy town traffic make self driving stressful. A licensed chauffeur guide saves time, explains the culture at each site, helps with tickets and adapts the day when the weather changes.',
    },
    {
      q: 'When is the best time for a Yala safari?',
      a: 'Yala is usually open all year apart from a short annual closure, often around September. The dry season from May to September generally improves leopard sightings as animals gather near water. Check current park notices before booking.',
    },
    {
      q: 'Are Sri Lanka tours suitable for families with children?',
      a: 'Yes. Shorter drives, hotel pools, elephant orphanages, turtle hatcheries and beach days keep children engaged. We plan family tours at a flexible pace with child friendly restaurants.',
    },
    {
      q: 'Do I need a visa to visit Sri Lanka from the UK or Europe?',
      a: 'Yes, you need an ETA (Electronic Travel Authorisation), which you obtain online at eta.gov.lk before travel. Since 25 May 2026 the tourist ETA is free for 30 days with double entry for 40 countries, including the UK, Australia, the USA and most of Europe. Children need their own ETA.',
      links: [{ pageId: 'guideVisa', label: 'Sri Lanka visa and ETA' }],
    },
    {
      q: 'Where is Sri Lanka located?',
      a: 'Sri Lanka is an island in the Indian Ocean, south of India. Its standard time is UTC+5:30, and most international visitors arrive through Bandaranaike International Airport near Colombo.',
      links: [
        { pageId: 'marketUK', label: 'Sri Lanka holidays from the UK' },
        { pageId: 'marketAustraliaNZ', label: 'Sri Lanka tours from Australia and New Zealand' },
      ],
    },
    {
      q: 'Can you tailor a Sri Lanka honeymoon or luxury tour?',
      a: 'Every Sundown Tours itinerary is tailor made. We arrange boutique hotels, private dining, spa treatments and special surprises for honeymoons and luxury holidays.',
    },
    {
      q: 'What are the most beautiful places in Sri Lanka?',
      a: 'First time private tours usually include Sigiriya Rock Fortress, the Kandy Temple of the Tooth, Ella’s Nine Arch Bridge and hill country train, a Yala safari, and a south coast stay near Galle or Mirissa.',
      links: [
        { pageId: 'destinations', label: 'Sri Lanka travel places' },
        { pageId: 'destSigiriya', label: 'Sigiriya' },
        { pageId: 'destElla', label: 'Ella and Nine Arch' },
      ],
    },
    {
      q: 'How do I book a private tour with Sundown Tours?',
      a: 'Browse our tour packages, choose a duration and submit an enquiry via the contact form or WhatsApp. We reply within 24 hours with a tailor made proposal and transparent pricing.',
      links: [{ pageId: 'contact', label: 'Contact us' }],
    },
    {
      q: 'What is included in a Sri Lanka holiday package?',
      a: 'A typical private package includes your chauffeur guide, air conditioned vehicle, fuel and driver costs. Hotels, national park jeeps and attraction tickets can be included in the price or booked by you. We quote both options clearly.',
    },
    {
      q: 'Is a 7 day or 10 day Sri Lanka itinerary better?',
      a: 'Seven days covers Sigiriya, Kandy, Ella, a safari and a beach finish without rushing. Ten days adds slower hill country time, a second wildlife drive and more time in the Cultural Triangle, which is better if you have a two week vacation including flights.',
      links: [
        { pageId: 'tour7', label: '7 day tour' },
        { pageId: 'tour10', label: '10 day tour' },
      ],
    },
    {
      q: 'Can I hire a private driver in Sri Lanka without a full tour package?',
      a: 'Yes. Many guests book a chauffeur only itinerary and arrange their own hotels. You still get a licensed local driver guide, airport pickup and a flexible daily plan.',
      links: [{ pageId: 'guidePrivateDriver', label: 'Private driver guide' }],
    },
    {
      q: 'Do you offer Sri Lanka tours from India or Australia?',
      a: 'Yes. We plan tours to Sri Lanka after you land in Colombo: private guided tours, day tours and multi day packages. We do not sell flights. Guests travelling from India or Australia receive a chauffeur guided itinerary and optional hotels.',
      links: [{ pageId: 'tours', label: 'Sri Lanka tour packages' }],
    },
  ],
};

const de: HomeSeoContent = {
  tag: 'REISEFÜHRER',
  title: 'Sri Lanka Rundreise privat mit Fahrer für Reisende aus Deutschland',
  subtitle:
    'So planen Sie Ihre Sri Lanka Rundreise: private Touren, Tagesausflüge, Safaris und Reisepakete mit Fahrer für Reisende aus Deutschland, Österreich und der Schweiz, geplant von lokalen Experten seit 1992.',
  tocLabel: 'Auf dieser Seite',
  seeAlsoLabel: 'Siehe auch',
  toc: [
    { label: 'Warum Sri Lanka', anchor: 'why-sri-lanka' },
    { label: 'Beste Reisezeit', anchor: 'best-time' },
    { label: 'Privatreisen', anchor: 'chauffeur-tours' },
    { label: 'Reisepakete', anchor: 'tour-packages' },
    { label: 'Safaris', anchor: 'wildlife-safaris' },
    { label: 'Kulturdreieck', anchor: 'cultural-triangle' },
    { label: 'Teeland', anchor: 'tea-country' },
    { label: 'Strände', anchor: 'beaches' },
    { label: 'Familienurlaub', anchor: 'family-tours' },
    { label: 'Flitterwochen', anchor: 'honeymoon' },
    { label: 'Warum wir', anchor: 'why-choose-us' },
    { label: 'FAQ', anchor: 'faq-heading' },
  ],
  sections: [
    {
      anchor: 'why-sri-lanka',
      heading: 'Warum eine Reise nach Sri Lanka?',
      intro: [
        'Sri Lanka ist für europäische Reisende eines der lohnendsten Inselziele Asiens, mit enormer Vielfalt und ohne lange Inlandsflüge. In einem einzigen <strong>Sri Lanka Urlaub</strong> erklimmen Sie im Morgengrauen die Felsenfestung Sigiriya, fahren mit dem Zug von Kandy nach Ella durch nebelverhangene Teeplantagen, gehen in Yala auf Leoparden Safari und lassen die Woche an einem palmengesäumten Strand ausklingen.',
        'Da die Insel kompakt ist, verbindet eine gut geplante <strong>private Sri Lanka Rundreise</strong> das Kulturdreieck, das Bergland, die Nationalparks und die Südküste in sieben bis vierzehn Tagen in angenehmem Tempo, ohne Hektik und jederzeit flexibel.',
        'Sri Lanka bietet zudem ein hervorragendes Preisleistungsverhältnis. Boutiquehotels, gutes Essen und erstklassige Tierbeobachtungen sind zu Preisen möglich, die sowohl zur Mittelklasse als auch zu <strong>Luxusreisen nach Sri Lanka</strong> passen. Die herzliche Gastfreundschaft gibt Erstbesuchern sofort das Gefühl, willkommen zu sein.',
      ],
      subsections: [{ heading: 'Was unterscheidet Sri Lanka von anderen Zielen in Asien?' }],
      cards: [
        { icon: 'fa-landmark', text: 'Acht UNESCO Welterbestätten, darunter Sigiriya, Kandy und das Fort von Galle.' },
        { icon: 'fa-globe', text: 'Ganzjährig bereisbar: Dank zweier Monsune gibt es immer eine sonnige Küste.' },
        { icon: 'fa-route', text: 'Kompakt: Die meisten Höhepunkte liegen drei bis fünf Fahrstunden auseinander.' },
        { icon: 'fa-paw', text: 'Außergewöhnliche Tierwelt: Elefanten, Leoparden, Blauwale und tropische Vögel.' },
        { icon: 'fa-utensils', text: 'Authentische Küche aus Gewürzen, Kokos, Meeresfrüchten und Berglandgemüse.' },
        { icon: 'fa-car', text: 'Privatreisen mit eigenem Fahrerguide und ohne überfüllte Reisebusse.' },
      ],
      cardCols: 2,
      seeAlso: [
        { pageId: 'destinations', label: 'Reiseziele in Sri Lanka' },
        { pageId: 'tours', label: 'Sri Lanka Reisepakete' },
        { pageId: 'marketGermany', label: 'Rundreise aus Deutschland' },
      ],
    },
    {
      anchor: 'best-time',
      heading: 'Beste Reisezeit Sri Lanka und Wetter',
      intro: [
        'Die beste Reisezeit für Sri Lanka hängt von der Küste ab: Zwei Monsune sorgen dafür, dass fast immer eine Region sonnig ist. Entscheidend ist, dass die Route zu Ihrem Reisemonat passt, nicht ein einzelner Monat.',
      ],
      cards: [
        { icon: 'fa-umbrella-beach', title: 'West und Südküste', meta: 'November bis April', text: 'Hauptsaison für Wintersonne. Colombo, Galle, Mirissa, Bentota und Hikkaduwa bieten ruhige See und Sonne.' },
        { icon: 'fa-water', title: 'Ostküste', meta: 'Mai bis September', text: 'Trincomalee, Pasikudah und Arugam Bay zeigen ihr bestes Wetter, während anderswo der Südwestmonsun Regen bringt.' },
        { icon: 'fa-mountain', title: 'Bergland', meta: 'Ganzjährig', text: 'Kandy, Ella, Nuwara Eliya, Sigiriya und Dambulla sind das ganze Jahr über bereisbar, morgens meist klar.' },
      ],
      cardCols: 3,
      subsections: [
        {
          heading: 'West und Südküste (November bis April)',
          paras: [
            'Hauptsaison für Reisende, die dem Winter entfliehen. Die Südküste ist ideal für Strandtage, Whale Watching und die Kombination eines Galle Ausflugs mit der Tierwelt im Süden. Die meisten Reisen von 7 bis 10 Tagen folgen diesem Zeitraum.',
          ],
        },
        {
          heading: 'Ostküste (Mai bis September)',
          paras: [
            'Während der Südwestmonsun Colombo und Galle Regen bringt, zeigt sich die Ostküste von ihrer besten Seite. Familien mit Sommerferien im Juli und August verlängern hier gern am Strand.',
          ],
        },
        {
          heading: 'Bergland und Kulturdreieck',
          paras: [
            'Kandy, Ella, Nuwara Eliya, Sigiriya und Dambulla funktionieren ganzjährig. Morgens ist es meist klar für den Aufstieg auf Sigiriya; kurze Nachmittagsschauer stören selten.',
          ],
        },
      ],
      seeAlso: [
        { pageId: 'galleDay', label: 'Galle Tagestour' },
        { pageId: 'ellaDay', label: 'Ella Tagestour' },
        { pageId: 'kandyDay', label: 'Kandy Tagestour' },
      ],
    },
    {
      anchor: 'chauffeur-tours',
      heading: 'Privater Fahrer Sri Lanka und Rundreise mit Chauffeur',
      intro: [
        'Ein <strong>Fahrerguide in Sri Lanka</strong> ist weit mehr als ein Fahrer. Er ist Ihr täglicher Planer, kultureller Dolmetscher und Sicherheitsnetz auf fremden Straßen. Jede private Sundown Tours Reise umfasst einen lizenzierten, erfahrenen Fahrerguide, der klar Englisch spricht (weitere Sprachen auf Anfrage).',
        'Europäische Reisende schätzen klimatisierten Komfort, flexible Startzeiten und die Freiheit, für Fotos, eine Teeplantage oder einen spontanen Tempelbesuch anzuhalten. Sie sind an keinen Gruppenplan gebunden.',
      ],
      subsections: [{ heading: 'Was ist in einer privaten Rundreise mit Fahrer enthalten?' }],
      list: [
        'Eigenes Fahrzeug und lizenzierter Fahrerguide für die gesamte Route',
        'Flughafenabholung und Rückfahrt zum Flughafen in Colombo (CMB) oder an einem anderen Flughafen',
        'Kraftstoff, Parkgebühren und Fahrerunterkunft, alles klar im Voraus kalkuliert',
        'Ortskenntnis zu Straßen, Sehenswürdigkeiten, Restaurants und Saison',
        'Hilfe bei Hotel Check in, Safari Jeep Buchungen und Zugtickets',
        'Ein flexibler Tagesablauf, bei dem Sie das Tempo bestimmen',
      ],
      seeAlso: [
        { pageId: 'about', label: 'Über Sundown Tours' },
        { pageId: 'services', label: 'Unsere Reiseleistungen' },
      ],
    },
    {
      anchor: 'tour-packages',
      heading: 'Sri Lanka Reisepakete für jede Reisedauer',
      intro: [
        'Die passende Länge Ihres <strong>Sri Lanka Reisepakets</strong> hängt davon ab, wie tief Sie eintauchen möchten. Kurze Routen eignen sich für Wiederkehrer oder Strandurlaub; längere Routen verbinden Kultur, Tierwelt und Erholung ohne Hektik. Jedes Paket ist eine private Rundreise mit Fahrer und kein großer Gruppenbus.',
      ],
      cards: [
        { icon: 'fa-clock', title: 'Kurze Privatreisen', meta: '4 bis 6 Tage', text: 'Kompakte Routen mit Sigiriya, Kandy, Ella und Yala.', linkPageId: 'tour4', linkLabel: '4 Tage Sri Lanka Rundreise' },
        { icon: 'fa-calendar-alt', title: 'Eine Woche', meta: '7 bis 8 Tage', text: 'Unsere beliebteste Wahl. Kulturdreieck, Teeland, Yala Safari und Südküste.', linkPageId: 'tour7', linkLabel: '7 Tage Sri Lanka Rundreise' },
        { icon: 'fa-calendar-alt', title: 'Ausführliche Inselreisen', meta: 'Ab 10 Tagen', text: 'Alte Königsstädte im Norden, mehrere Safaris, Wanderungen im Bergland und entspannte Strandtage.', linkPageId: 'tour10', linkLabel: '10 Tage Sri Lanka Rundreise' },
      ],
      cardCols: 3,
      subsections: [
        {
          heading: 'Kurze Privatreisen (4 bis 6 Tage)',
          paras: [
            'Ideal als Verlängerung oder für fokussierte Reisen. Die 4 Tage Reise umfasst Sigiriya, Kandy, Ella und Yala; die 5 Tage Reise bietet mehr Zeit für Tempel und eine Zugfahrt; Familien bevorzugen oft das ruhigere Tempo der 6 Tage Privatreise.',
          ],
        },
        {
          heading: 'Eine Woche (7 bis 8 Tage)',
          paras: [
            'Die 7 Tage Reise ist bei deutschen und britischen Reisenden mit einer Woche Urlaub am beliebtesten und verbindet Kultur, Teeland, Safari und Strände. Die 8 Tage Privatreise bietet mehr Safarizeit und zusätzliche Nächte an der Südküste.',
          ],
        },
        {
          heading: 'Ausführliche Inselreisen (ab 10 Tagen)',
          paras: [
            'Auf einer Reise von 10 Tagen bleibt Zeit für die alten Königsstädte im Norden, mehrere Safaris, Wanderungen im Bergland und entspannte Strandtage. Sie ist beliebt bei Paaren und bei Familien mit drei Generationen.',
          ],
        },
      ],
      seeAlso: [
        { pageId: 'tour5', label: '5 Tage Sri Lanka Rundreise' },
        { pageId: 'tour6', label: '6 Tage Sri Lanka Privatreise' },
        { pageId: 'tour8', label: '8 Tage Sri Lanka Privatreise' },
        { pageId: 'tours', label: 'Alle Sri Lanka Reisepakete' },
      ],
    },
    {
      anchor: 'wildlife-safaris',
      heading: 'Safaris und Yala Nationalpark',
      intro: [
        '<strong>Safari Touren in Sri Lanka</strong> sind ein Höhepunkt für Naturliebhaber. Die Nationalparks sind im Vergleich zu afrikanischen Reservaten kompakt, sodass Leoparden, Lippenbären, Elefanten, Krokodile und Hunderte Vogelarten schon bei einer halbtägigen Jeep Safari zu sehen sind.',
      ],
      subsections: [
        {
          heading: 'Yala Safari: Land der Leoparden',
          paras: [
            'Der Yala Nationalpark (Block 1) hat eine der höchsten Leopardendichten weltweit. Morgens sind Licht und Tieraktivität am besten. Unsere Safari in Ella und Yala verbindet Berglandschaft mit einer Pirschfahrt, beliebt bei Fotografen aus Großbritannien und Polen.',
          ],
        },
        {
          heading: 'Weitere bekannte Safariparks',
          list: [
            '<strong>Udawalawe</strong>: zuverlässige Elefantenherden, ideal für Familien',
            '<strong>Wilpattu</strong>: ruhigeres Leopardengebiet, Teil unserer 7 Tage Route',
            '<strong>Minneriya und Kaudulla</strong>: saisonale Elefantentreffen (Juli bis Oktober)',
            '<strong>Bundala</strong>: Feuchtgebiete und Zugvögel für Vogelbeobachter',
          ],
        },
      ],
      seeAlso: [
        { pageId: 'tour2ey', label: '2 Tage Ella und Yala Safari' },
        { pageId: 'tours', label: 'Safari Reisepakete' },
      ],
    },
    {
      anchor: 'destinations-cards',
      eyebrow: 'REISEZIELE',
      heading: 'Beliebte Reiseziele in Sri Lanka',
      cards: [
        { icon: 'fa-landmark', title: 'Sigiriya', text: 'Sri Lankas berühmteste Felsenfestung, 200 Meter über der Ebene.', linkPageId: 'sigiriyaDay', linkLabel: 'Sigiriya Tour' },
        { icon: 'fa-place-of-worship', title: 'Kandy', text: 'Die letzte Königsstadt und Heimat des Zahntempels.', linkPageId: 'kandyDay', linkLabel: 'Kandy Tour' },
        { icon: 'fa-train', title: 'Ella', text: 'Zentrum im Bergland für Wanderungen, Cafés und die Nine Arch Bridge.', linkPageId: 'ellaDay', linkLabel: 'Ella Tour' },
        { icon: 'fa-ship', title: 'Galle', text: 'UNESCO Festung mit niederländischen Kolonialgassen und Sonnenuntergängen.', linkPageId: 'galleDay', linkLabel: 'Galle Tour' },
      ],
      cardCols: 4,
    },
    {
      anchor: 'cultural-triangle',
      heading: 'Das Kulturdreieck: Sigiriya, Kandy und antike Königsstädte',
      intro: [
        'Das Kulturdreieck ist das historische Herz Sri Lankas und bei jedem Erstbesuch ein Muss. Zwischen Kandy, Anuradhapura und Polonnaruwa finden Sie Felsenfestungen, Höhlentempel, Königspaläste und lebendige buddhistische Traditionen, die über zwei Jahrtausende zurückreichen.',
      ],
      subsections: [
        {
          heading: 'Felsenfestung Sigiriya',
          paras: [
            'Sigiriya erhebt sich 200 Meter über die Ebene und ist Sri Lankas bekanntestes Wahrzeichen. Steigen Sie am kühlen frühen Morgen zu den Fresken, der Spiegelwand und dem Gipfel mit Blick über das Dschungeldach auf.',
          ],
        },
        {
          heading: 'Kandy und der Zahntempel',
          paras: [
            'Kandy, die letzte Königsstadt, liegt an einem See zwischen Hügeln. Der Zahntempel ist eine lebendige Pilgerstätte mit täglichen Puja Zeremonien. Oft wird der Besuch mit dem Königlichen Botanischen Garten und einer Tanzshow verbunden.',
          ],
        },
        {
          heading: 'Anuradhapura und Polonnaruwa',
          paras: [
            'Diese antiken Städte bieten riesige Stupas, Steinskulpturen und Klosterruinen. Auf längeren Reisen bauen wir eine Fahrradtour durch Polonnaruwa ein, ein Höhepunkt für geschichtsinteressierte Reisende.',
          ],
        },
      ],
      seeAlso: [
        { pageId: 'sigiriyaDay', label: 'Sigiriya Tagestour' },
        { pageId: 'kandyDay', label: 'Kandy Tagestour' },
      ],
    },
    {
      anchor: 'tea-country',
      heading: 'Teeland und Bergstation Ella',
      intro: [
        'Sri Lankas Bergland, das historische Ceylon Teeland, bietet kühlere Temperaturen, spektakuläre Aussichtspunkte und eine der schönsten Zugfahrten der Welt. Ceylon ist der frühere Name von Sri Lanka, und Ceylontee trinken Sie in Nuwara Eliya und Ella. Nuwara Eliya wirkt überraschend europäisch, Ella ist das Zentrum für Wanderungen, Cafes und die Nine Arch Bridge.',
        'Die Zugfahrt von Kandy nach Ella gehört zu den schönsten Bahnstrecken der Welt. Wir reservieren nach Möglichkeit Sitzplätze und organisieren private Transfers, wenn die Fahrpläne nicht zu Ihrer Route passen.',
      ],
      seeAlso: [
        { pageId: 'ellaDay', label: 'Ella Tagestour' },
        { pageId: 'tour2ek', label: '2 Tage Ella und Kandy Privatreise' },
      ],
    },
    {
      anchor: 'beaches',
      heading: 'Strände und Südküste Sri Lankas',
      intro: [
        'Nach Kultur und Safari klingen die meisten <strong>Sri Lanka Urlaube</strong> am Strand aus. Die Südküste verbindet das historische Galle Fort, Surfen in Weligama und Mirissa, ruhiges Baden in Unawatuna und Whale Watching ab Mirissa (November bis April).',
        'Galle Fort ist eine UNESCO Welterbestätte, eine Festungsstadt mit niederländischen Kolonialbauten und Boutiquen. Hikkaduwa und Bentota bieten Resorthotels für <strong>Luxusreisen</strong>, während Tangalle und Mirissa für ruhigere Aufenthalte in Boutiquehotels passen.',
      ],
      seeAlso: [
        { pageId: 'galleDay', label: 'Galle Fort Tagestour' },
        { pageId: 'testimonials', label: 'Reisebewertungen lesen' },
      ],
    },
    {
      anchor: 'luxury-tours',
      heading: 'Luxusreisen und maßgeschneiderte Sri Lanka Ferien',
      intro: [
        'Bei <strong>Luxusreisen nach Sri Lanka</strong> geht es um Privatsphäre, Raum und sorgfältig ausgewählte Erlebnisse: Boutiquevillen im Bergland, Strandsuiten bei Galle, private Safarijeeps und Fahrerguides, die Ihre Wünsche vorausahnen.',
        'Wir gestalten <strong>maßgeschneiderte Sri Lanka Ferien</strong> mit vertrauten Hotelpartnern und klaren Preisen, ohne versteckte Provisionen oder erzwungene Einkaufsstopps.',
      ],
      list: [
        'Fünf Sterne Hotels und Boutiquehotels zu den besten verfügbaren Preisen',
        'Private Guides für Archäologie, Vogelbeobachtung oder Fotografie',
        'Geräumige klimatisierte SUVs und Vans für Paare, Familien und Gruppen',
        'Planung besonderer Anlässe wie Jubiläen, Heiratsanträge und runde Geburtstage',
      ],
    },
    {
      anchor: 'family-tours',
      heading: 'Sri Lanka Familienreisen',
      intro: [
        'Sri Lanka ist außergewöhnlich familienfreundlich. Die Wege sind überschaubar, Hotels bieten Verbindungszimmer und Pools, und Kinder lieben Elefantenwaisenhäuser, Schildkrötenstationen, Gewürzgärten und Strandtage. Bei unseren <strong>Familienreisen</strong> planen wir Ruhetage und kürzere Fahrten ein, damit auch die Eltern entspannen.',
        'Für Familien aus Europa mit Schulkindern empfehlen wir sieben bis zehn Tage. Eine typische Route verbindet Sigiriya, eine Jeep Safari, die Zugfahrt von Kandy nach Ella und zwei bis drei Strandtage.',
      ],
      seeAlso: [
        { pageId: 'tours', label: 'Familienfreundliche Reisepakete' },
        { pageId: 'guides', label: 'Sri Lanka Reiseführer' },
      ],
    },
    {
      anchor: 'honeymoon',
      heading: 'Flitterwochen und romantische Reisen in Sri Lanka',
      intro: [
        'Für Paare aus Deutschland, Italien, Frankreich und der Schweiz verbinden <strong>Flitterwochen in Sri Lanka</strong> Abenteuer und Romantik: Sonnenaufgang auf Sigiriya, ein Abendessen bei Kerzenschein in einem Bungalow auf einer Teeplantage, eine Katamaranfahrt an der Südküste und eine Villa mit Pool am Meer.',
        'Auf Wunsch organisieren wir Blumen, Überraschungstorten, Spa Behandlungen für Paare und Fotoshootings. Routen für die Flitterwochen dauern meist acht bis vierzehn Tage, mit entspannten Aufenthalten von mindestens zwei Nächten.',
      ],
      seeAlso: [{ pageId: 'tour7', label: '7 Tage Flitterwochen Idee' }],
    },
    {
      anchor: 'why-choose-us',
      eyebrow: 'WARUM WIR',
      heading: 'Vertrauenswürdige lokale Experten seit 1992',
      cards: [
        { icon: 'fa-clock', title: 'Seit 1992', text: 'Über drei Jahrzehnte verlässlicher Service für internationale Reisende.' },
        { icon: 'fa-user', title: 'Lizenzierte Guides', text: 'Lizenzierte Fahrerguides mit fundierter Ortskenntnis.' },
        { icon: 'fa-heart', title: 'Zufriedene Reisende', text: 'Tausende zufriedene Reisende aus ganz Europa und darüber hinaus.' },
        { icon: 'fa-map-marker-alt', title: 'Maßgeschneidert', text: 'Jede Route ist individuell, wir fahren keine Bustouren von der Stange.' },
      ],
      cardCols: 4,
      seeAlso: [
        { pageId: 'contact', label: 'Mit unserem Team sprechen' },
        { pageId: 'about', label: 'Unsere Geschichte' },
      ],
    },
    {
      anchor: 'europe-travellers',
      heading: 'Ihre Sri Lanka Reise aus Europa planen',
      intro: [
        'Direkt und Umsteigeverbindungen verbinden Colombo mit vielen europäischen Städten. Die meisten europäischen Reisenden landen über Nacht und beginnen ihre Reise am nächsten Morgen. Ihr Fahrerguide erwartet Sie am Flughafen Bandaranaike (CMB).',
      ],
      subsections: [
        {
          heading: 'Wichtige Reisetipps für Sri Lanka',
          list: [
            'Leichte, atmungsaktive Kleidung plus eine Schicht für kühle Morgen im Bergland',
            'In buddhistischen Tempeln Schuhe ausziehen, Schultern und Knie bedecken',
            'Zeiten für Sigiriya und die Yala Safari in der Hauptsaison früh buchen',
            'Hoppers, Kottu Roti und frisches Fischcurry probieren, denn die Küche ist ein Highlight',
            'Sonnencreme und Insektenschutz für Safari und Abende einpacken',
            'Kopien von Reisepass und ETA Visum bereithalten',
          ],
        },
        {
          heading: 'Sri Lanka Visum und ETA für europäische Bürger',
          paras: [
            'Die meisten europäischen Passinhaber benötigen vor der Einreise eine elektronische Reisegenehmigung (ETA). Für Reisende aus Deutschland, Österreich und vielen weiteren Ländern ist die ETA seit dem 25. Mai 2026 für 30 Tage kostenlos. Beantragen Sie sie online vor dem Abflug und halten Sie Genehmigung und Referenznummer für die Einreise bereit. Kinder benötigen eine eigene ETA.',
          ],
        },
        {
          heading: 'Ist Sri Lanka für Touristen sicher?',
          paras: [
            'Sri Lanka ist grundsätzlich sicher und gastfreundlich, und Millionen Besucher reisen jedes Jahr dorthin. Eine Reise mit einem seriösen Fahrerguide eines etablierten Veranstalters nimmt Ihnen die meisten praktischen Sorgen rund um Transport, Preise und Routenplanung ab.',
          ],
        },
      ],
      seeAlso: [
        { pageId: 'guides', label: 'Sri Lanka Reiseführer' },
        { pageId: 'restaurants', label: 'Restaurants in Sri Lanka' },
      ],
    },
  ],
  faqEyebrow: 'FAQ',
  faqHeading: 'Häufige Fragen zu Sri Lanka Reisen',
  faqs: [
    {
      q: 'Wie viele Tage benötige ich für eine Sri Lanka Reise?',
      a: 'Sieben bis zehn Tage passen für die meisten Erstbesucher aus Europa. Eine 7 Tage Reise deckt Kultur, Bergland, Safari und Strände ab; vierzehn Tage lassen Zeit für den Norden, die Ostküste und einen längeren Aufenthalt an der Südküste.',
    },
    {
      q: 'Was ist der Unterschied zwischen einer Gruppenreise und einer privaten Rundreise?',
      a: 'Eine Privatreise bietet Ihnen ein eigenes Fahrzeug und einen Fahrerguide, und Sie wählen Abfahrtszeiten, Stopps und Hotels. Gruppenbusreisen folgen festen Plänen. Sundown Tours ist ausschließlich auf private, maßgeschneiderte Reisen spezialisiert.',
    },
    {
      q: 'Lohnt sich ein Fahrerguide in Sri Lanka?',
      a: 'Ja. Straßenverhältnisse, unbeschilderte Abzweigungen und dichter Stadtverkehr machen Selbstfahren stressig. Ein lizenzierter Guide spart Zeit, erklärt die Kultur, kümmert sich um Tickets und passt die Route bei Wetteränderungen an.',
    },
    {
      q: 'Wann ist die beste Zeit für eine Yala Safari?',
      a: 'Yala ist normalerweise außerhalb der geplanten jährlichen Schließzeit geöffnet, die oft um den September liegt. In der Trockenzeit von Mai bis September sammeln sich Tiere häufiger an Wasserstellen, was Leopardensichtungen erleichtern kann. Prüfen Sie vor der Buchung die aktuellen Parkmeldungen.',
    },
    {
      q: 'Sind Sri Lanka Reisen für Familien mit Kindern geeignet?',
      a: 'Absolut. Kürzere Fahrten, Hotelpools, Elefantenwaisenhäuser, Schildkrötenstationen und Strandtage begeistern Kinder. Wir planen Familienreisen mit flexiblem Tempo und kinderfreundlichen Restaurants.',
    },
    {
      q: 'Brauche ich ein Visum für Sri Lanka?',
      a: 'Ja, Sie brauchen vorab eine ETA (elektronische Reisegenehmigung), die Sie online beantragen. Für Deutschland, Österreich und viele weitere Länder ist die ETA seit dem 25. Mai 2026 für 30 Tage kostenlos. Beantragen Sie sie rechtzeitig vor dem Abflug. Kinder benötigen eine eigene ETA.',
    },
    {
      q: 'Wie lange dauert der Flug von Frankfurt nach Sri Lanka?',
      a: 'In der Luft typischerweise etwa 9,5 bis 11 Stunden, plus Umsteigen. Ob an Ihrem Reisetermin ein Direktflug besteht, zeigt der aktuelle Flugplan der Airline. Wir verkaufen keine Tickets, planen aber die erste Nacht um Ihre Ankunft.',
      links: [{ pageId: 'marketGermany', label: 'Rundreise aus Deutschland' }],
    },
    {
      q: 'Was gilt bei der Einreise Sri Lanka aus Deutschland?',
      a: 'Beantragen Sie die ETA vorab auf eta.gov.lk. Seit dem 25. Mai 2026 ist die touristische ETA für deutsche Pässe kostenlos, gilt 30 Tage und erlaubt eine doppelte Einreise. Die Genehmigung brauchen Sie trotzdem vor dem Flug.',
      links: [{ pageId: 'guideVisa', label: 'Einreise und ETA' }],
    },
    {
      q: 'Wie plane ich eine Rundreise Sri Lanka 2 Wochen?',
      a: 'Zehn bis vierzehn Tage vor Ort (plus Flugtage) erlauben Kulturdreieck, Teeland, Safari und Strand ohne Hektik. Unsere 10 Tage Route ist der Kern; den Rest passen wir an Saison und Ost- oder Südküste an.',
      links: [{ pageId: 'tour10', label: '10 Tage Rundreise' }],
    },
    {
      q: 'Können Sie Flitterwochen- oder Luxusreisen individuell gestalten?',
      a: 'Jede Sundown Tours Route ist maßgeschneidert. Wir organisieren Boutiquehotels, private Abendessen, Spa Behandlungen und besondere Überraschungen für Flitterwochen und Luxusurlaube.',
    },
    {
      q: 'Wie buche ich eine Privatreise bei Sundown Tours?',
      a: 'Wählen Sie ein Reisepaket und eine Dauer und senden Sie eine Anfrage über das Kontaktformular oder WhatsApp. Wir antworten innerhalb von 24 Stunden mit einem maßgeschneiderten Vorschlag und transparenten Preisen.',
      links: [{ pageId: 'contact', label: 'Kontakt' }],
    },
  ],
};

const fr: HomeSeoContent = {
  tag: 'GUIDE DE VOYAGE',
  title: 'Circuit privé au Sri Lanka avec chauffeur guide',
  subtitle:
    'Comment préparer votre circuit au Sri Lanka : circuits privés, excursions à la journée, safaris, séjours de luxe et voyages sur mesure pour les voyageurs de France, de Belgique, de Suisse et de toute l’Europe, organisés par des experts locaux depuis 1992.',
  tocLabel: 'Sur cette page',
  seeAlsoLabel: 'À voir aussi',
  toc: [
    { label: 'Pourquoi le Sri Lanka', anchor: 'why-sri-lanka' },
    { label: 'Quand partir', anchor: 'best-time' },
    { label: 'Circuits privés', anchor: 'chauffeur-tours' },
    { label: 'Nos circuits', anchor: 'tour-packages' },
    { label: 'Safaris', anchor: 'wildlife-safaris' },
    { label: 'Triangle culturel', anchor: 'cultural-triangle' },
    { label: 'Pays du thé', anchor: 'tea-country' },
    { label: 'Plages', anchor: 'beaches' },
    { label: 'En famille', anchor: 'family-tours' },
    { label: 'Lune de miel', anchor: 'honeymoon' },
    { label: 'Pourquoi nous', anchor: 'why-choose-us' },
    { label: 'FAQ', anchor: 'faq-heading' },
  ],
  sections: [
    {
      anchor: 'why-sri-lanka',
      heading: 'Pourquoi visiter le Sri Lanka ?',
      intro: [
        'Le Sri Lanka est l’une des destinations insulaires les plus riches d’Asie pour les voyageurs européens qui veulent de la diversité sans longs vols intérieurs. Pendant un seul <strong>voyage au Sri Lanka</strong>, vous gravissez Sigiriya (le rocher du Lion) au lever du jour, visitez <strong>Kandy</strong>, traversez en train les plantations de thé entre Kandy et Ella, partez en safari à Yala et terminez la semaine sur une plage de la côte sud.',
        'L’île est compacte : un <strong>circuit privé au Sri Lanka</strong> bien préparé relie le triangle culturel, les montagnes, les parcs nationaux et la côte sud en sept à quatorze jours, à un rythme agréable, sans précipitation et toujours flexible.',
        'Le Sri Lanka offre aussi un excellent rapport qualité prix. Hôtels de charme, cuisine savoureuse et faune d’exception restent accessibles, que vous cherchiez un voyage de milieu de gamme ou des <strong>circuits de luxe au Sri Lanka</strong>, et la chaleur de l’accueil met les nouveaux venus à l’aise dès leur arrivée.',
      ],
      subsections: [{ heading: 'Ce qui distingue le Sri Lanka des autres destinations asiatiques' }],
      cards: [
        { icon: 'fa-landmark', text: 'Huit sites classés à l’UNESCO, dont Sigiriya, Kandy et le fort de Galle.' },
        { icon: 'fa-globe', text: 'Voyage possible toute l’année : avec deux moussons, une côte est toujours ensoleillée.' },
        { icon: 'fa-route', text: 'Île compacte : la plupart des sites sont à trois à cinq heures de route.' },
        { icon: 'fa-paw', text: 'Faune exceptionnelle : éléphants, léopards, baleines bleues et oiseaux tropicaux.' },
        { icon: 'fa-utensils', text: 'Cuisine authentique aux épices, à la noix de coco, aux fruits de mer et aux légumes des montagnes.' },
        { icon: 'fa-car', text: 'Circuits privés avec un chauffeur guide dédié et sans autocars bondés.' },
      ],
      cardCols: 2,
      seeAlso: [
        { pageId: 'destinations', label: 'Guide des destinations du Sri Lanka' },
        { pageId: 'tours', label: 'Nos circuits au Sri Lanka' },
        { pageId: 'marketFrance', label: 'Voyage au Sri Lanka depuis la France' },
      ],
    },
    {
      anchor: 'best-time',
      heading: 'Quand partir au Sri Lanka ?',
      intro: [
        'Le Sri Lanka se visite toute l’année. Deux moussons touchent des côtes différentes à des périodes différentes, si bien qu’une région profite presque toujours d’un temps idéal. L’essentiel est d’adapter l’itinéraire à vos dates.',
      ],
      cards: [
        { icon: 'fa-umbrella-beach', title: 'Côtes ouest et sud', meta: 'De novembre à avril', text: 'Haute saison pour fuir l’hiver. Colombo, Galle, Mirissa, Bentota et Hikkaduwa offrent une mer calme et du soleil.' },
        { icon: 'fa-water', title: 'Côte est', meta: 'De mai à septembre', text: 'Trincomalee, Pasikudah et Arugam Bay ont leur meilleur temps pendant que la mousson apporte la pluie à l’ouest et au sud.' },
        { icon: 'fa-mountain', title: 'Montagnes', meta: 'Toute l’année', text: 'Kandy, Ella, Nuwara Eliya, Sigiriya et Dambulla se visitent toute l’année, avec des matinées dégagées.' },
      ],
      cardCols: 3,
      subsections: [
        {
          heading: 'Côtes ouest et sud (de novembre à avril)',
          paras: [
            'C’est la haute saison pour le soleil d’hiver. La côte sud est idéale pour les plages, l’observation des baleines et une visite de Galle associée à la faune du sud. La plupart des circuits de 7 à 10 jours suivent cette période.',
          ],
        },
        {
          heading: 'Côte est (de mai à septembre)',
          paras: [
            'Quand la mousson apporte la pluie à Colombo et à Galle, la côte est profite de son meilleur climat. Les familles en vacances en juillet et en août y prolongent souvent leur séjour à la plage.',
          ],
        },
        {
          heading: 'Montagnes et triangle culturel',
          paras: [
            'Kandy, Ella, Nuwara Eliya, Sigiriya et Dambulla se visitent toute l’année. Les matinées sont généralement dégagées pour gravir Sigiriya, et les averses de fin de journée perturbent rarement une journée de visites.',
          ],
        },
      ],
      seeAlso: [
        { pageId: 'galleDay', label: 'Excursion à Galle' },
        { pageId: 'ellaDay', label: 'Excursion à Ella' },
        { pageId: 'guideBestTime', label: 'Quand partir au Sri Lanka' },
      ],
    },
    {
      anchor: 'chauffeur-tours',
      heading: 'Chauffeur privé au Sri Lanka et circuits avec agence locale',
      intro: [
        'Un <strong>chauffeur guide au Sri Lanka</strong> est bien plus qu’un conducteur : il organise vos journées, vous explique la culture et vous rassure sur des routes inconnues. Chaque circuit privé Sundown Tours inclut un chauffeur guide agréé et expérimenté, qui parle un anglais clair (d’autres langues sur demande).',
        'Les voyageurs européens apprécient le confort de la climatisation, la souplesse des horaires et la liberté de s’arrêter pour une photo, une plantation de thé ou un temple. Vous n’êtes jamais lié à un programme de groupe.',
      ],
      subsections: [{ heading: 'Que comprend un circuit privé avec chauffeur ?' }],
      list: [
        'Un véhicule dédié et un chauffeur guide agréé pour tout l’itinéraire',
        'Transferts à l’aéroport de Colombo (CMB) ou à un autre aéroport',
        'Carburant, parking et hébergement du chauffeur, avec un prix clair dès le départ',
        'Une bonne connaissance des routes, des sites, des restaurants et des saisons',
        'Aide pour l’enregistrement à l’hôtel, les jeeps de safari et les billets de train',
        'Un programme quotidien flexible, où c’est vous qui donnez le rythme',
      ],
      seeAlso: [
        { pageId: 'about', label: 'À propos de Sundown Tours' },
        { pageId: 'services', label: 'Nos services' },
      ],
    },
    {
      anchor: 'tour-packages',
      heading: 'Des circuits privés au Sri Lanka pour toutes les durées',
      intro: [
        'La bonne durée pour votre <strong>circuit au Sri Lanka</strong> dépend de votre envie d’explorer. Les itinéraires courts conviennent à un séjour concentré ou aux voyageurs qui reviennent, les plus longs associent culture, faune et détente sans se presser. Chaque circuit est un circuit privé, adaptable à vos envies, et non un autocar de groupe.',
      ],
      cards: [
        { icon: 'fa-clock', title: 'Circuits courts', meta: 'De 4 à 6 jours', text: 'Des boucles ciblées avec Sigiriya, Kandy, Ella et Yala.', linkPageId: 'tour4', linkLabel: 'Circuit de 4 jours' },
        { icon: 'fa-calendar-alt', title: 'Une semaine', meta: 'De 7 à 8 jours', text: 'Notre formule la plus demandée : triangle culturel, pays du thé, safari à Yala et plages de la côte sud.', linkPageId: 'tour7', linkLabel: 'Circuit de 7 jours' },
        { icon: 'fa-calendar-alt', title: 'Grands circuits', meta: '10 jours et plus', text: 'Cités antiques du nord, plusieurs safaris, randonnées en montagne et plages tranquilles.', linkPageId: 'tour10', linkLabel: 'Circuit de 10 jours' },
      ],
      cardCols: 3,
      subsections: [
        {
          heading: 'Circuits courts (de 4 à 6 jours)',
          paras: [
            'Idéaux pour un court séjour ou un voyage ciblé. Le circuit de 4 jours couvre Sigiriya, Kandy, Ella et Yala. Celui de 5 jours laisse plus de temps aux temples et au train panoramique, et les familles préfèrent souvent le rythme plus doux du circuit privé de 6 jours.',
          ],
        },
        {
          heading: 'Une semaine (de 7 à 8 jours)',
          paras: [
            'Le circuit de 7 jours est le plus apprécié des voyageurs français et britanniques qui disposent d’une semaine : il associe culture, pays du thé, safari et plages. Le circuit privé de 8 jours ajoute du temps de safari et des nuits supplémentaires sur la côte sud.',
          ],
        },
        {
          heading: 'Grands circuits (10 jours et plus)',
          paras: [
            'Un circuit de 10 jours laisse le temps de visiter les cités antiques du nord, de faire plusieurs safaris, de marcher dans les montagnes et de profiter de plages tranquilles. Il plaît aux couples en lune de miel et aux familles de trois générations.',
          ],
        },
      ],
      seeAlso: [
        { pageId: 'tour5', label: 'Circuit de 5 jours' },
        { pageId: 'tour6', label: 'Circuit privé de 6 jours' },
        { pageId: 'tour8', label: 'Circuit privé de 8 jours' },
        { pageId: 'tours', label: 'Tous nos circuits' },
      ],
    },
    {
      anchor: 'wildlife-safaris',
      heading: 'Safaris et parc national de Yala',
      intro: [
        'Les <strong>safaris au Sri Lanka</strong> sont un temps fort pour les amoureux de la nature. Les parcs sont compacts par rapport aux réserves africaines : léopards, ours lippus, éléphants, crocodiles et des centaines d’espèces d’oiseaux s’observent lors d’un safari en jeep d’une demi journée.',
      ],
      subsections: [
        {
          heading: 'Safari à Yala, le pays des léopards',
          paras: [
            'Le parc national de Yala (bloc 1) compte l’une des plus fortes densités de léopards au monde. Les sorties du matin offrent la meilleure lumière et le plus d’animation. Notre circuit Ella et Yala associe paysages de montagne et safari, un favori des photographes britanniques et polonais.',
          ],
        },
        {
          heading: 'Autres parcs de safari',
          list: [
            '<strong>Udawalawe</strong> : des troupeaux d’éléphants fiables, idéal en famille',
            '<strong>Wilpattu</strong> : un territoire de léopards plus calme, sur notre circuit de 7 jours',
            '<strong>Minneriya et Kaudulla</strong> : des rassemblements saisonniers d’éléphants (de juillet à octobre)',
            '<strong>Bundala</strong> : des zones humides et des oiseaux migrateurs',
          ],
        },
      ],
      seeAlso: [
        { pageId: 'tour2ey', label: 'Circuit de 2 jours Ella et Yala' },
        { pageId: 'tours', label: 'Circuits avec safari' },
      ],
    },
    {
      anchor: 'destinations-cards',
      eyebrow: 'DESTINATIONS',
      heading: 'Destinations phares du Sri Lanka',
      cards: [
        { icon: 'fa-landmark', title: 'Sigiriya', text: 'La forteresse rocheuse la plus célèbre du pays, haute de 200 m.', linkPageId: 'sigiriyaDay', linkLabel: 'Excursion à Sigiriya' },
        { icon: 'fa-place-of-worship', title: 'Kandy', text: 'La dernière capitale royale et le temple de la Dent sacrée.', linkPageId: 'kandyDay', linkLabel: 'Excursion à Kandy' },
        { icon: 'fa-train', title: 'Ella', text: 'Le cœur des montagnes : randonnées, cafés et le Nine Arch Bridge.', linkPageId: 'ellaDay', linkLabel: 'Excursion à Ella' },
        { icon: 'fa-ship', title: 'Galle', text: 'Un fort colonial hollandais classé à l’UNESCO et des remparts au coucher du soleil.', linkPageId: 'galleDay', linkLabel: 'Excursion à Galle' },
      ],
      cardCols: 4,
    },
    {
      anchor: 'cultural-triangle',
      heading: 'Le triangle culturel : Sigiriya, Kandy et les cités antiques',
      intro: [
        'Le triangle culturel est le cœur historique du Sri Lanka et un passage obligé lors d’une première visite. Entre Kandy, Anuradhapura et Polonnaruwa, vous trouvez des forteresses, des temples troglodytes, des palais royaux et des traditions bouddhistes qui remontent à plus de deux mille ans.',
      ],
      subsections: [
        {
          heading: 'La forteresse de Sigiriya',
          paras: [
            'Haute de 200 m, Sigiriya (le rocher du Lion) est le site le plus célèbre du pays. Montez tôt le matin, quand il fait frais, pour voir les fresques, le mur miroir et la vue au sommet sur la canopée. Le rocher de Pidurangala, tout proche, offre la meilleure vue sur la forteresse au coucher du soleil.',
          ],
        },
        {
          heading: 'Kandy et le temple de la Dent',
          paras: [
            'Kandy, la dernière capitale royale, borde un lac entouré de collines. Le temple de la Dent sacrée est un lieu de pèlerinage vivant, souvent associé au jardin botanique de Peradeniya et à un spectacle de danse. Presque chaque circuit au Sri Lanka passe par Kandy.',
          ],
        },
        {
          heading: 'Anuradhapura et Polonnaruwa',
          paras: [
            'Ces cités antiques offrent d’immenses stupas, des sculptures et des ruines de monastères. Sur les circuits plus longs, nous incluons une visite à vélo de Polonnaruwa, un temps fort pour les passionnés d’histoire.',
          ],
        },
      ],
      seeAlso: [
        { pageId: 'sigiriyaDay', label: 'Excursion à Sigiriya' },
        { pageId: 'kandyDay', label: 'Excursion à Kandy' },
      ],
    },
    {
      anchor: 'tea-country',
      heading: 'Le pays du thé et la station d’Ella',
      intro: [
        'Les montagnes du Sri Lanka, le pays du thé de Ceylan, offrent de la fraîcheur, des panoramas spectaculaires et l’un des plus beaux trajets en train du monde. Nuwara Eliya paraît étonnamment européenne, et Ella est le centre des randonnées, des cafés et du Nine Arch Bridge.',
        'Le train de Kandy à Ella, tout comme le court trajet de Nanu Oya à Ella, figure parmi les plus belles lignes ferroviaires du monde. Nous réservons les places quand c’est possible et organisons des transferts privés si les horaires ne conviennent pas à votre programme.',
      ],
      seeAlso: [
        { pageId: 'ellaDay', label: 'Excursion à Ella' },
        { pageId: 'tour2ek', label: 'Circuit de 2 jours Ella et Kandy' },
      ],
    },
    {
      anchor: 'beaches',
      heading: 'Les plages et la côte sud du Sri Lanka',
      intro: [
        'Après la culture et le safari, la plupart des <strong>séjours au Sri Lanka</strong> se terminent à la plage. La côte sud réunit le fort de Galle, le surf à Weligama et à Hiriketiya, la baignade paisible à Unawatuna et l’observation des baleines depuis Mirissa (de novembre à avril).',
        'Le fort de Galle est une cité fortifiée classée à l’UNESCO, aux bâtiments coloniaux hollandais et aux boutiques de charme. Hikkaduwa et Bentota proposent des hôtels clubs pour les <strong>circuits de luxe</strong>, tandis que Tangalle et Mirissa conviennent à des séjours plus intimes.',
      ],
      seeAlso: [
        { pageId: 'galleDay', label: 'Excursion au fort de Galle' },
        { pageId: 'testimonials', label: 'Lire les avis des voyageurs' },
      ],
    },
    {
      anchor: 'luxury-tours',
      heading: 'Circuits de luxe et séjours sur mesure',
      intro: [
        'Les <strong>circuits de luxe au Sri Lanka</strong> misent sur l’intimité, l’espace et des expériences soignées : villas de charme en montagne, suites face à la mer près de Galle, jeeps de safari privées et chauffeurs guides attentifs à vos préférences dès le premier jour.',
        'Nous concevons des <strong>séjours sur mesure</strong> avec des hôtels partenaires de confiance et des prix clairs, sans commissions cachées ni arrêts shopping imposés.',
      ],
      list: [
        'Hôtels 5 étoiles et hôtels de charme aux meilleurs tarifs disponibles',
        'Guides privés pour l’archéologie, l’ornithologie ou la photographie',
        'SUV et minibus spacieux et climatisés pour les couples, les familles et les groupes',
        'Organisation d’occasions spéciales : anniversaires, demandes en mariage et grands anniversaires',
      ],
    },
    {
      anchor: 'family-tours',
      heading: 'Voyages en famille au Sri Lanka',
      intro: [
        'Le Sri Lanka est très accueillant pour les familles. Les distances sont raisonnables, les hôtels proposent des chambres communicantes et des piscines, et les enfants adorent les orphelinats d’éléphants, les centres de protection des tortues, les jardins d’épices et les journées à la plage. Pour nos <strong>voyages en famille</strong>, nous prévoyons des jours de repos et des trajets plus courts afin que les parents se reposent aussi.',
        'Pour les familles européennes avec des enfants d’âge scolaire, nous recommandons sept à dix jours. Un itinéraire type associe Sigiriya, un safari en jeep, le train de Kandy à Ella et deux ou trois jours de plage.',
      ],
      seeAlso: [
        { pageId: 'tours', label: 'Circuits adaptés aux familles' },
        { pageId: 'guides', label: 'Guides de voyage du Sri Lanka' },
      ],
    },
    {
      anchor: 'honeymoon',
      heading: 'Lune de miel et escapades romantiques au Sri Lanka',
      intro: [
        'Pour les couples de France, d’Italie et d’Espagne, la <strong>lune de miel au Sri Lanka</strong> associe aventure et romantisme : lever de soleil à Sigiriya, dîner aux chandelles dans un bungalow de plantation de thé, croisière en catamaran sur la côte sud et villa avec piscine face à l’océan.',
        'Sur demande, nous organisons fleurs, gâteaux surprises, soins spa en duo et séances photo. Les itinéraires de lune de miel durent généralement de huit à quatorze jours, avec des séjours détendus de deux nuits ou plus.',
      ],
      seeAlso: [{ pageId: 'tour7', label: 'Idée de lune de miel en 7 jours' }],
    },
    {
      anchor: 'why-choose-us',
      eyebrow: 'POURQUOI NOUS',
      heading: 'Des experts locaux de confiance depuis 1992',
      cards: [
        { icon: 'fa-clock', title: 'Depuis 1992', text: 'Plus de trois décennies de service fiable auprès des voyageurs du monde entier.' },
        { icon: 'fa-user', title: 'Guides agréés', text: 'Des chauffeurs guides agréés, qui connaissent très bien le pays.' },
        { icon: 'fa-heart', title: 'Voyageurs satisfaits', text: 'Des milliers de voyageurs satisfaits venus de toute l’Europe.' },
        { icon: 'fa-map-marker-alt', title: 'Sur mesure', text: 'Chaque itinéraire est personnalisé, sans autocar standardisé.' },
      ],
      cardCols: 4,
      seeAlso: [
        { pageId: 'contact', label: 'Parler à notre équipe' },
        { pageId: 'about', label: 'Notre histoire' },
      ],
    },
    {
      anchor: 'europe-travellers',
      heading: 'Préparer votre voyage au Sri Lanka depuis l’Europe',
      intro: [
        'Des vols directs et avec escale relient Colombo à de nombreuses villes d’Europe. La plupart des voyageurs européens arrivent de nuit et commencent leur circuit le lendemain matin. Votre chauffeur guide vous accueille à l’aéroport Bandaranaike (CMB).',
      ],
      subsections: [
        {
          heading: 'Conseils essentiels pour voyager au Sri Lanka',
          list: [
            'Prévoir des vêtements légers et respirants, plus une couche pour les matinées en montagne',
            'Retirer ses chaussures et couvrir épaules et genoux dans les temples bouddhistes',
            'Réserver tôt les créneaux de Sigiriya et du safari de Yala en haute saison',
            'Goûter les hoppers, le kottu roti et le curry de poisson frais, car la cuisine est un point fort',
            'Emporter de la crème solaire et un répulsif contre les moustiques pour le safari et les dîners',
            'Garder des copies du passeport et de l’autorisation ETA',
          ],
        },
        {
          heading: 'Visa et ETA pour les citoyens européens',
          paras: [
            'La plupart des ressortissants européens ont besoin d’une autorisation électronique de voyage (ETA) avant leur arrivée. Pour les voyageurs de France, de Belgique et de nombreux autres pays, l’ETA touristique est gratuite depuis le 25 mai 2026 et valable 30 jours. Faites la demande en ligne avant le départ et conservez l’approbation et le numéro de référence pour l’immigration. Les enfants ont besoin de leur propre ETA.',
          ],
        },
        {
          heading: 'Le Sri Lanka est sûr pour les touristes ?',
          paras: [
            'Le Sri Lanka est globalement sûr et accueillant, et des millions de visiteurs s’y rendent chaque année. Voyager avec un chauffeur guide agréé d’une agence établie supprime la plupart des soucis liés au transport, aux prix et à l’organisation.',
          ],
        },
      ],
      seeAlso: [
        { pageId: 'guides', label: 'Guides de voyage du Sri Lanka' },
        { pageId: 'restaurants', label: 'Restaurants au Sri Lanka' },
      ],
    },
  ],
  faqEyebrow: 'FAQ',
  faqHeading: 'Questions fréquentes sur les circuits au Sri Lanka',
  faqs: [
    {
      q: 'Combien de jours prévoir pour un circuit au Sri Lanka ?',
      a: 'Sept à dix jours conviennent à la plupart des voyageurs européens qui viennent pour la première fois. Un circuit de 7 jours couvre la culture, les montagnes, un safari et les plages, et quatorze jours laissent le temps de visiter le nord, la côte est et de prolonger le séjour sur la côte sud.',
    },
    {
      q: 'Quelle différence entre un circuit en groupe et un circuit privé ?',
      a: 'Un circuit privé vous offre un véhicule et un chauffeur guide dédiés, et vous choisissez les horaires, les arrêts et les hôtels. Les circuits en autocar suivent des programmes fixes. Sundown Tours se consacre aux voyages privés sur mesure.',
    },
    {
      q: 'Un chauffeur guide au Sri Lanka, ça vaut la peine ?',
      a: 'Oui. L’état des routes, les virages mal signalés et la circulation dense rendent la conduite stressante. Un chauffeur guide agréé fait gagner du temps, explique la culture, s’occupe des billets et adapte l’itinéraire selon la météo.',
    },
    {
      q: 'Quelle est la meilleure période pour un safari à Yala ?',
      a: 'Yala est généralement ouvert toute l’année, à part une courte fermeture annuelle, souvent vers septembre. La saison sèche, de mai à septembre, facilite l’observation des léopards, car les animaux se regroupent près de l’eau. Vérifiez les avis du parc avant de réserver, et préférez les safaris du matin pour la fraîcheur et la lumière.',
    },
    {
      q: 'Les circuits conviennent aux familles avec enfants ?',
      a: 'Oui. Des trajets plus courts, des piscines, les orphelinats d’éléphants, les centres de protection des tortues et les plages ravissent les enfants. Nous planifions les circuits en famille à un rythme souple, avec des restaurants adaptés aux enfants.',
    },
    {
      q: 'Un visa est nécessaire pour le Sri Lanka ?',
      a: 'Les voyageurs français ont besoin d’une ETA avant le vol, à demander uniquement sur eta.gov.lk. Depuis le 25 mai 2026, l’ETA touristique est gratuite pour 30 jours avec double entrée. Les recherches « arrival card » concernent cette démarche officielle, pas un site tiers.',
      links: [{ pageId: 'guideVisa', label: 'Visa, ETA et arrival card' }],
    },
    {
      q: 'Combien de temps dure le vol de Paris au Sri Lanka ?',
      a: 'Environ 10 à 12 heures en l’air. Des vols directs existent selon les dates, et beaucoup d’itinéraires font escale dans le Golfe. Nous ne vendons pas de billets d’avion, mais nous organisons la première nuit selon votre arrivée réelle à CMB.',
      links: [{ pageId: 'marketFrance', label: 'Voyage depuis la France' }],
    },
    {
      q: 'Quand partir et que visiter au Sri Lanka ?',
      a: 'Le sud et l’ouest se visitent de décembre à mars. Parmi les incontournables, on compte Sigiriya (le rocher du Lion), Kandy, le train de Kandy à Ella, un safari et la plage. Le meilleur moment dépend de la côte que vous choisissez.',
      links: [{ pageId: 'guideBestTime', label: 'Quand partir' }],
    },
    {
      q: 'Où se trouve le Sri Lanka et quelle est sa monnaie ?',
      a: 'Le Sri Lanka est une île de l’océan Indien, au sud de l’Inde. Sa monnaie est la roupie sri lankaise. Le taux de change varie chaque jour, vérifiez le cours avant votre voyage.',
      links: [{ pageId: 'marketFrance', label: 'Voyage depuis la France' }],
    },
    {
      q: 'Vous pouvez personnaliser une lune de miel ou un circuit de luxe ?',
      a: 'Chaque itinéraire Sundown Tours est sur mesure. Nous organisons hôtels de charme, dîners privés, soins spa et surprises pour les lunes de miel et les séjours de luxe.',
    },
    {
      q: 'Comment réserver un circuit privé avec Sundown Tours ?',
      a: 'Parcourez nos circuits, choisissez une durée et envoyez une demande par le formulaire de contact ou par WhatsApp. Nous répondons sous 24 heures avec une proposition sur mesure et des prix clairs.',
      links: [{ pageId: 'contact', label: 'Nous contacter' }],
    },
  ],
};

const it: HomeSeoContent = {
  tag: 'GUIDA DI VIAGGIO',
  title: 'Tour privato in Sri Lanka con autista e guida',
  subtitle:
    'Come organizzare un tour in Sri Lanka: tour privati, escursioni giornaliere, safari, tour di lusso e viaggi su misura per chi viaggia da Italia, Svizzera e da tutta Europa, curati da esperti locali dal 1992.',
  tocLabel: 'In questa pagina',
  seeAlsoLabel: 'Vedi anche',
  toc: [
    { label: 'Perché lo Sri Lanka', anchor: 'why-sri-lanka' },
    { label: 'Quando andare', anchor: 'best-time' },
    { label: 'Tour privati', anchor: 'chauffeur-tours' },
    { label: 'I nostri tour', anchor: 'tour-packages' },
    { label: 'Safari', anchor: 'wildlife-safaris' },
    { label: 'Triangolo culturale', anchor: 'cultural-triangle' },
    { label: 'Regione del tè', anchor: 'tea-country' },
    { label: 'Spiagge', anchor: 'beaches' },
    { label: 'In famiglia', anchor: 'family-tours' },
    { label: 'Luna di miele', anchor: 'honeymoon' },
    { label: 'Perché noi', anchor: 'why-choose-us' },
    { label: 'FAQ', anchor: 'faq-heading' },
  ],
  sections: [
    {
      anchor: 'why-sri-lanka',
      heading: 'Perché visitare lo Sri Lanka?',
      intro: [
        'Lo Sri Lanka è una delle isole più appaganti dell’Asia per i viaggiatori europei che cercano varietà senza lunghi voli interni. In un solo <strong>viaggio in Sri Lanka</strong> puoi salire a Sigiriya (la Rocca del Leone) all’alba, visitare <strong>Kandy</strong>, attraversare in treno le piantagioni di tè tra Kandy ed Ella, fare un safari a Yala e chiudere la settimana su una spiaggia della costa sud.',
        'L’isola è compatta: un <strong>tour privato in Sri Lanka</strong> ben pianificato collega il triangolo culturale, le montagne, i parchi nazionali e la costa sud in sette o quattordici giorni, a un ritmo piacevole, senza fretta e sempre flessibile.',
        'Lo Sri Lanka offre anche un ottimo rapporto qualità prezzo. Hotel di charme, cucina eccellente e fauna di livello mondiale sono accessibili a prezzi adatti sia alla fascia media sia ai <strong>tour di lusso in Sri Lanka</strong>, e il calore dell’accoglienza fa sentire a proprio agio chi arriva per la prima volta.',
      ],
      subsections: [{ heading: 'Cosa distingue lo Sri Lanka dalle altre mete asiatiche' }],
      cards: [
        { icon: 'fa-landmark', text: 'Otto siti UNESCO, tra cui Sigiriya, Kandy e il Forte di Galle.' },
        { icon: 'fa-globe', text: 'Si viaggia tutto l’anno: con due monsoni c’è sempre una costa soleggiata.' },
        { icon: 'fa-route', text: 'Isola compatta: gran parte delle attrazioni è a tre o cinque ore di strada.' },
        { icon: 'fa-paw', text: 'Fauna eccezionale: elefanti, leopardi, balenottere azzurre e uccelli tropicali.' },
        { icon: 'fa-utensils', text: 'Cucina autentica con spezie, cocco, pesce e verdure di montagna.' },
        { icon: 'fa-car', text: 'Tour privati con autista guida dedicato e senza pullman affollati.' },
      ],
      cardCols: 2,
      seeAlso: [
        { pageId: 'destinations', label: 'Guida alle destinazioni' },
        { pageId: 'tours', label: 'I nostri tour in Sri Lanka' },
        { pageId: 'marketItaly', label: 'Viaggio in Sri Lanka dall’Italia' },
      ],
    },
    {
      anchor: 'best-time',
      heading: 'Quando andare in Sri Lanka',
      intro: [
        'Lo Sri Lanka si visita tutto l’anno. Due monsoni interessano coste diverse in periodi diversi, quindi quasi sempre una regione gode di un clima ideale. L’importante è adattare l’itinerario alle tue date.',
      ],
      cards: [
        { icon: 'fa-umbrella-beach', title: 'Coste ovest e sud', meta: 'Da novembre ad aprile', text: 'Alta stagione per il sole invernale. Colombo, Galle, Mirissa, Bentota e Hikkaduwa offrono mare calmo e sole.' },
        { icon: 'fa-water', title: 'Costa est', meta: 'Da maggio a settembre', text: 'Trincomalee, Pasikudah e Arugam Bay danno il meglio mentre il monsone porta pioggia a ovest e a sud.' },
        { icon: 'fa-mountain', title: 'Montagne', meta: 'Tutto l’anno', text: 'Kandy, Ella, Nuwara Eliya, Sigiriya e Dambulla si visitano tutto l’anno, con mattinate limpide.' },
      ],
      cardCols: 3,
      subsections: [
        {
          heading: 'Coste ovest e sud (da novembre ad aprile)',
          paras: [
            'È l’alta stagione per chi cerca il sole invernale. La costa sud è ideale per spiagge, avvistamento delle balene e per unire una gita a Galle con la fauna del sud. La maggior parte dei tour da 7 a 10 giorni segue questo periodo.',
          ],
        },
        {
          heading: 'Costa est (da maggio a settembre)',
          paras: [
            'Mentre il monsone porta pioggia a Colombo e a Galle, la costa est vive il suo clima migliore. Le famiglie in vacanza a luglio e ad agosto spesso aggiungono qui qualche giorno di mare.',
          ],
        },
        {
          heading: 'Montagne e triangolo culturale',
          paras: [
            'Kandy, Ella, Nuwara Eliya, Sigiriya e Dambulla si visitano tutto l’anno. Le mattine sono di solito limpide per salire a Sigiriya, e i brevi acquazzoni del pomeriggio raramente rovinano la giornata.',
          ],
        },
      ],
      seeAlso: [
        { pageId: 'guideBestTime', label: 'Quando andare e meteo' },
        { pageId: 'monthAugust', label: 'Sri Lanka ad agosto' },
        { pageId: 'galleDay', label: 'Escursione a Galle' },
      ],
    },
    {
      anchor: 'chauffeur-tours',
      heading: 'Autista privato in Sri Lanka e tour organizzato',
      intro: [
        'Un <strong>autista guida in Sri Lanka</strong> è molto più di un conducente: organizza le tue giornate, ti racconta la cultura e ti dà sicurezza su strade sconosciute. Ogni tour privato Sundown Tours include un autista guida autorizzato ed esperto, che parla un inglese chiaro (altre lingue su richiesta).',
        'I viaggiatori europei apprezzano il comfort dell’aria condizionata, gli orari flessibili e la libertà di fermarsi per una foto, una piantagione di tè o un tempio. Non sei mai vincolato a un programma di gruppo.',
      ],
      subsections: [{ heading: 'Cosa include un tour privato con autista?' }],
      list: [
        'Veicolo dedicato e autista guida autorizzato per tutto l’itinerario',
        'Transfer da e per l’aeroporto di Colombo (CMB) o un altro aeroporto',
        'Carburante, parcheggio e alloggio dell’autista, con un prezzo chiaro fin dall’inizio',
        'Conoscenza di strade, attrazioni, ristoranti e condizioni stagionali',
        'Assistenza per il check in in hotel, le jeep per il safari e i biglietti del treno',
        'Un programma giornaliero flessibile, in cui il ritmo lo decidi tu',
      ],
      seeAlso: [
        { pageId: 'about', label: 'Chi siamo' },
        { pageId: 'services', label: 'I nostri servizi' },
      ],
    },
    {
      anchor: 'tour-packages',
      heading: 'Tour privati in Sri Lanka per ogni durata',
      intro: [
        'La durata giusta per il tuo <strong>tour in Sri Lanka</strong> dipende da quanto vuoi esplorare. Gli itinerari brevi vanno bene per chi ha poco tempo o torna per il mare, quelli più lunghi uniscono cultura, fauna e relax senza fretta. Ogni tour è privato e personalizzabile, non un pullman di gruppo.',
      ],
      cards: [
        { icon: 'fa-clock', title: 'Tour brevi', meta: 'Da 4 a 6 giorni', text: 'Percorsi mirati con Sigiriya, Kandy, Ella e Yala.', linkPageId: 'tour4', linkLabel: 'Tour di 4 giorni' },
        { icon: 'fa-calendar-alt', title: 'Una settimana', meta: 'Da 7 a 8 giorni', text: 'La scelta più amata: triangolo culturale, regione del tè, safari a Yala e spiagge della costa sud.', linkPageId: 'tour7', linkLabel: 'Tour di 7 giorni' },
        { icon: 'fa-calendar-alt', title: 'Grandi tour', meta: '10 giorni e più', text: 'Città antiche del nord, più safari, trekking in montagna e giornate di mare rilassate.', linkPageId: 'tour10', linkLabel: 'Tour di 10 giorni' },
      ],
      cardCols: 3,
      subsections: [
        {
          heading: 'Tour brevi (da 4 a 6 giorni)',
          paras: [
            'Ideali per una breve vacanza o un viaggio mirato. Il tour di 4 giorni copre Sigiriya, Kandy, Ella e Yala. Quello di 5 giorni aggiunge tempo per i templi e il treno panoramico, e le famiglie preferiscono spesso il ritmo più tranquillo del tour privato di 6 giorni.',
          ],
        },
        {
          heading: 'Una settimana (da 7 a 8 giorni)',
          paras: [
            'Il tour di 7 giorni è il più amato da chi ha una settimana di ferie: unisce cultura, regione del tè, safari e spiagge. Il tour privato di 8 giorni aggiunge più tempo per il safari e notti in più sulla costa sud.',
          ],
        },
        {
          heading: 'Grandi tour (10 giorni e più)',
          paras: [
            'Un tour di 10 giorni lascia il tempo di visitare le città antiche del nord, fare più safari, camminare in montagna e godersi spiagge tranquille. Piace alle coppie in luna di miele e alle famiglie di tre generazioni.',
          ],
        },
      ],
      seeAlso: [
        { pageId: 'tour5', label: 'Tour di 5 giorni' },
        { pageId: 'tour6', label: 'Tour privato di 6 giorni' },
        { pageId: 'tour8', label: 'Tour privato di 8 giorni' },
        { pageId: 'tours', label: 'Tutti i tour' },
      ],
    },
    {
      anchor: 'wildlife-safaris',
      heading: 'Safari e Parco Nazionale di Yala',
      intro: [
        'I <strong>safari in Sri Lanka</strong> sono un momento clou per gli amanti della natura. I parchi sono compatti rispetto alle riserve africane: leopardi, orsi labiati, elefanti, coccodrilli e centinaia di specie di uccelli si osservano in una mezza giornata di jeep.',
      ],
      subsections: [
        {
          heading: 'Safari a Yala, il regno del leopardo',
          paras: [
            'Il Parco Nazionale di Yala (blocco 1) ha una delle densità di leopardi più alte al mondo. Le uscite del mattino offrono luce e animali più attivi. Il nostro tour Ella e Yala unisce paesaggi di montagna e safari, ed è amato dai fotografi britannici e polacchi.',
          ],
        },
        {
          heading: 'Altri parchi per il safari',
          list: [
            '<strong>Udawalawe</strong>: branchi di elefanti quasi sempre presenti, ideale per le famiglie',
            '<strong>Wilpattu</strong>: territorio di leopardi più tranquillo, nel nostro tour di 7 giorni',
            '<strong>Minneriya e Kaudulla</strong>: raduni stagionali di elefanti (da luglio a ottobre)',
            '<strong>Bundala</strong>: zone umide e uccelli migratori',
          ],
        },
      ],
      seeAlso: [
        { pageId: 'tour2ey', label: 'Tour di 2 giorni Ella e Yala' },
        { pageId: 'tours', label: 'Tour con safari' },
      ],
    },
    {
      anchor: 'destinations-cards',
      eyebrow: 'DESTINAZIONI',
      heading: 'Destinazioni più amate dello Sri Lanka',
      cards: [
        { icon: 'fa-landmark', title: 'Sigiriya', text: 'La fortezza rocciosa più famosa del Paese, alta 200 m.', linkPageId: 'sigiriyaDay', linkLabel: 'Escursione a Sigiriya' },
        { icon: 'fa-place-of-worship', title: 'Kandy', text: 'L’ultima capitale reale e il Tempio del Dente.', linkPageId: 'kandyDay', linkLabel: 'Escursione a Kandy' },
        { icon: 'fa-train', title: 'Ella', text: 'Il cuore delle montagne: trekking, caffè e il Nine Arch Bridge.', linkPageId: 'ellaDay', linkLabel: 'Escursione a Ella' },
        { icon: 'fa-ship', title: 'Galle', text: 'Un forte coloniale olandese UNESCO e le mura al tramonto.', linkPageId: 'galleDay', linkLabel: 'Escursione a Galle' },
      ],
      cardCols: 4,
    },
    {
      anchor: 'cultural-triangle',
      heading: 'Il triangolo culturale: Sigiriya, Kandy e le città antiche',
      intro: [
        'Il triangolo culturale è il cuore storico dello Sri Lanka e una tappa imperdibile alla prima visita. Tra Kandy, Anuradhapura e Polonnaruwa trovi fortezze rocciose, templi rupestri, palazzi reali e tradizioni buddhiste che risalgono a più di duemila anni fa.',
      ],
      subsections: [
        {
          heading: 'La fortezza di Sigiriya',
          paras: [
            'Alta 200 m sulla pianura, Sigiriya (la Rocca del Leone) è il simbolo del Paese. Sali di primo mattino, quando fa fresco, per vedere gli affreschi, il muro a specchio e la vista sulla foresta dalla cima. Il vicino Pidurangala Rock è il posto migliore per fotografare la fortezza al tramonto.',
          ],
        },
        {
          heading: 'Kandy e il Tempio del Dente',
          paras: [
            'Kandy, l’ultima capitale reale, si affaccia su un lago tra le colline. Il Tempio del Dente è un luogo di pellegrinaggio vivo, con puja quotidiane, e spesso si visita insieme al giardino botanico di Peradeniya e a uno spettacolo di danza.',
          ],
        },
        {
          heading: 'Anuradhapura e Polonnaruwa',
          paras: [
            'Queste città antiche offrono enormi stupa, sculture e rovine di monasteri. Nei tour più lunghi includiamo una visita in bici a Polonnaruwa, un piacere per gli appassionati di storia.',
          ],
        },
      ],
      seeAlso: [
        { pageId: 'sigiriyaDay', label: 'Escursione a Sigiriya' },
        { pageId: 'kandyDay', label: 'Escursione a Kandy' },
      ],
    },
    {
      anchor: 'tea-country',
      heading: 'La regione del tè e la stazione di Ella',
      intro: [
        'Le montagne dello Sri Lanka, la storica regione del tè di Ceylon, offrono temperature fresche, panorami spettacolari e uno dei viaggi in treno più belli del mondo. Nuwara Eliya sembra sorprendentemente europea, mentre Ella è il centro del trekking, dei caffè e del Nine Arch Bridge.',
        'Il treno da Kandy a Ella, come il breve tratto da Nanu Oya a Ella, è tra le ferrovie più belle del mondo. Prenotiamo i posti quando possibile e organizziamo transfer privati se gli orari non coincidono con il tuo programma.',
      ],
      seeAlso: [
        { pageId: 'ellaDay', label: 'Escursione a Ella' },
        { pageId: 'tour2ek', label: 'Tour di 2 giorni Ella e Kandy' },
      ],
    },
    {
      anchor: 'beaches',
      heading: 'Le spiagge e la costa sud dello Sri Lanka',
      intro: [
        'Dopo cultura e safari, gran parte delle <strong>vacanze in Sri Lanka</strong> si chiude al mare. La costa sud unisce il Forte di Galle, il surf a Weligama e a Hiriketiya, il nuoto tranquillo a Unawatuna e l’avvistamento delle balene da Mirissa (da novembre ad aprile).',
        'Il Forte di Galle è una città fortificata UNESCO con edifici coloniali olandesi e boutique di charme. Hikkaduwa e Bentota offrono resort per i <strong>tour di lusso</strong>, mentre Tangalle e Mirissa sono ideali per soggiorni più intimi.',
      ],
      seeAlso: [
        { pageId: 'galleDay', label: 'Escursione al Forte di Galle' },
        { pageId: 'testimonials', label: 'Leggi le recensioni dei viaggiatori' },
      ],
    },
    {
      anchor: 'luxury-tours',
      heading: 'Tour di lusso e vacanze su misura',
      intro: [
        'I <strong>tour di lusso in Sri Lanka</strong> puntano su privacy, spazio ed esperienze curate: ville di charme in montagna, suite fronte mare vicino a Galle, jeep private per il safari e autisti guida attenti alle tue preferenze fin dal primo giorno.',
        'Progettiamo <strong>vacanze su misura</strong> con hotel partner di fiducia e prezzi chiari, senza commissioni nascoste e senza soste shopping obbligate.',
      ],
      list: [
        'Hotel 5 stelle e hotel di charme alle migliori tariffe disponibili',
        'Guide private per archeologia, birdwatching o fotografia',
        'SUV e van spaziosi e climatizzati per coppie, famiglie e gruppi',
        'Organizzazione di occasioni speciali, come anniversari, proposte di matrimonio e compleanni importanti',
      ],
    },
    {
      anchor: 'family-tours',
      heading: 'Viaggi in famiglia in Sri Lanka',
      intro: [
        'Lo Sri Lanka è molto adatto alle famiglie. Le distanze sono gestibili, gli hotel offrono camere comunicanti e piscine, e i bambini amano gli orfanotrofi degli elefanti, i centri per le tartarughe, i giardini delle spezie e le giornate al mare. Nei nostri <strong>viaggi in famiglia</strong> prevediamo giorni di riposo e tratte più brevi, così si rilassano anche i genitori.',
        'Per le famiglie europee con bambini in età scolare consigliamo da sette a dieci giorni. Un itinerario tipo unisce Sigiriya, un safari in jeep, il treno da Kandy a Ella e due o tre giorni di mare.',
      ],
      seeAlso: [
        { pageId: 'tours', label: 'Tour adatti alle famiglie' },
        { pageId: 'guides', label: 'Guide di viaggio' },
      ],
    },
    {
      anchor: 'honeymoon',
      heading: 'Luna di miele e fughe romantiche in Sri Lanka',
      intro: [
        'Per le coppie di Italia, Francia e Spagna, la <strong>luna di miele in Sri Lanka</strong> unisce avventura e romanticismo: l’alba a Sigiriya, una cena a lume di candela in un bungalow tra le piantagioni di tè, una crociera in catamarano sulla costa sud e una villa con piscina sull’oceano.',
        'Su richiesta organizziamo fiori, torte a sorpresa, trattamenti spa di coppia e servizi fotografici. Gli itinerari per la luna di miele durano di solito da otto a quattordici giorni, con soggiorni rilassati di almeno due notti.',
      ],
      seeAlso: [{ pageId: 'tour7', label: 'Idea di luna di miele in 7 giorni' }],
    },
    {
      anchor: 'why-choose-us',
      eyebrow: 'PERCHÉ NOI',
      heading: 'Esperti locali di fiducia dal 1992',
      cards: [
        { icon: 'fa-clock', title: 'Dal 1992', text: 'Oltre trent’anni di servizio affidabile per i viaggiatori internazionali.' },
        { icon: 'fa-user', title: 'Guide autorizzate', text: 'Autisti guida autorizzati, con una profonda conoscenza del territorio.' },
        { icon: 'fa-heart', title: 'Viaggiatori felici', text: 'Migliaia di viaggiatori soddisfatti da tutta Europa.' },
        { icon: 'fa-map-marker-alt', title: 'Su misura', text: 'Ogni itinerario è personalizzato, mai un tour in pullman standard.' },
      ],
      cardCols: 4,
      seeAlso: [
        { pageId: 'contact', label: 'Parla con il nostro team' },
        { pageId: 'about', label: 'La nostra storia' },
      ],
    },
    {
      anchor: 'europe-travellers',
      heading: 'Organizzare il viaggio in Sri Lanka dall’Europa',
      intro: [
        'Voli diretti e con scalo collegano Colombo a molte città europee. La maggior parte dei viaggiatori europei arriva di notte e inizia il tour la mattina dopo. Il tuo autista guida ti accoglie all’aeroporto Bandaranaike (CMB).',
      ],
      subsections: [
        {
          heading: 'Consigli utili per viaggiare in Sri Lanka',
          list: [
            'Porta abbigliamento leggero e traspirante, più uno strato per le mattine in montagna',
            'Togli le scarpe e copri spalle e ginocchia nei templi buddhisti',
            'Prenota per tempo Sigiriya e il safari di Yala in alta stagione',
            'Assaggia hoppers, kottu roti e curry di pesce fresco, perché la cucina è un punto forte',
            'Porta crema solare e repellente per le zanzare per il safari e le cene serali',
            'Conserva copie del passaporto e dell’autorizzazione ETA',
          ],
        },
        {
          heading: 'Visto e ETA per i cittadini europei',
          paras: [
            'La maggior parte dei cittadini europei ha bisogno di un’autorizzazione elettronica di viaggio (ETA) prima dell’arrivo. Per chi viaggia da Italia, Svizzera e da molti altri Paesi l’ETA turistica è gratuita dal 25 maggio 2026 e vale 30 giorni. Richiedila online prima della partenza e conserva l’approvazione e il numero di riferimento. I bambini hanno bisogno di una ETA personale.',
          ],
        },
        {
          heading: 'Lo Sri Lanka è sicuro per i turisti?',
          paras: [
            'Lo Sri Lanka è generalmente sicuro e accogliente, e ogni anno milioni di visitatori vi si recano. Viaggiare con un autista guida autorizzato di un operatore affermato elimina gran parte delle preoccupazioni su trasporti, prezzi e organizzazione.',
          ],
        },
      ],
      seeAlso: [
        { pageId: 'guides', label: 'Guide di viaggio' },
        { pageId: 'guideSafety', label: 'Viaggiare sicuri' },
        { pageId: 'marketItaly', label: 'Dall’Italia' },
      ],
    },
  ],
  faqEyebrow: 'FAQ',
  faqHeading: 'Domande frequenti sui tour in Sri Lanka',
  faqs: [
    {
      q: 'Di quanti giorni ho bisogno per un tour in Sri Lanka?',
      a: 'Da sette a dieci giorni vanno bene per la maggior parte di chi viene per la prima volta dall’Europa. Un tour di 7 giorni copre cultura, montagne, safari e spiagge, mentre quattordici giorni lasciano il tempo di visitare il nord, la costa est e di fermarsi più a lungo sulla costa sud.',
    },
    {
      q: 'Che differenza c’è tra un tour di gruppo e un tour privato?',
      a: 'Un tour privato ti offre veicolo e autista guida dedicati, e scegli tu orari, soste e hotel. I tour in pullman seguono programmi fissi. Sundown Tours organizza viaggi privati su misura.',
    },
    {
      q: 'Vale la pena avere un autista guida in Sri Lanka?',
      a: 'Sì. Condizioni stradali, svolte non segnalate e traffico rendono stressante guidare da soli. Un autista guida autorizzato fa risparmiare tempo, racconta la cultura, gestisce i biglietti e adatta l’itinerario al meteo.',
    },
    {
      q: 'Qual è il periodo migliore per un safari a Yala?',
      a: 'Yala di solito è aperto tutto l’anno, tranne una breve chiusura annuale, spesso intorno a settembre. La stagione secca, da maggio a settembre, rende più facile avvistare i leopardi, perché gli animali si radunano vicino all’acqua. Controlla gli avvisi del parco prima di prenotare e preferisci i safari del mattino per il fresco e la luce migliore.',
    },
    {
      q: 'I tour sono adatti alle famiglie con bambini?',
      a: 'Sì. Tratte più brevi, piscine, orfanotrofi degli elefanti, centri per le tartarughe e spiagge tengono impegnati i bambini. Pianifichiamo i tour in famiglia con un ritmo flessibile e ristoranti adatti ai più piccoli.',
    },
    {
      q: 'Serve un visto per lo Sri Lanka?',
      a: 'Chi ha il passaporto italiano deve richiedere una ETA prima del volo, solo su eta.gov.lk. Dal 25 maggio 2026 l’ETA turistica è gratuita per 30 giorni con doppio ingresso, e l’Italia è tra i 40 Paesi inclusi. Va comunque richiesta in anticipo.',
      links: [{ pageId: 'guideVisa', label: 'Visto e ETA' }],
    },
    {
      q: 'Quanto dura il volo da Milano allo Sri Lanka?',
      a: 'Di solito circa 10 o 13 ore in aria, più uno scalo (Doha, Dubai, Abu Dhabi o Istanbul). Non vendiamo biglietti aerei, ma organizziamo la prima notte in base al tuo arrivo reale a CMB.',
      links: [{ pageId: 'marketItaly', label: 'Viaggio dall’Italia' }],
    },
    {
      q: 'Quando andare in Sri Lanka e qual è il periodo migliore?',
      a: 'Da dicembre a marzo per il mare a ovest e a sud. Da maggio a settembre (anche ad agosto) spesso è meglio la costa est, con il Triangolo Culturale e i safari della stagione secca. Con due monsoni, scegli la costa in base alle tue date.',
      links: [{ pageId: 'guideBestTime', label: 'Quando andare e meteo' }],
    },
    {
      q: 'Cosa vedere in Sri Lanka al primo viaggio?',
      a: 'Sigiriya (la Rocca del Leone), Kandy, il treno per Ella, un safari (Yala, Udawalawe, Wilpattu o Minneriya) e il mare a Mirissa, Weligama o Galle. Da sette a dieci giorni di tour privato coprono tutto questo.',
      links: [{ pageId: 'marketItaly', label: 'Itinerario dall’Italia' }],
    },
    {
      q: 'Come viaggiare sicuri in Sri Lanka?',
      a: 'Servono le normali precauzioni su strada e contro le truffe nei siti turistici. Consulta gli avvisi del sito «Viaggiare Sicuri» del Ministero degli Esteri: la nostra guida pratica non lo sostituisce. Un autista guida riduce i rischi legati ai trasporti.',
      links: [{ pageId: 'guideSafety', label: 'Viaggiare sicuri' }],
    },
    {
      q: 'Potete personalizzare una luna di miele o un tour di lusso?',
      a: 'Ogni itinerario Sundown Tours è su misura. Organizziamo hotel di charme, cene private, trattamenti spa e sorprese speciali per lune di miele e vacanze di lusso.',
    },
    {
      q: 'Come prenoto un tour privato con Sundown Tours?',
      a: 'Sfoglia i nostri tour, scegli una durata e invia una richiesta con il modulo di contatto o su WhatsApp. Rispondiamo entro 24 ore con una proposta su misura e prezzi chiari.',
      links: [{ pageId: 'contact', label: 'Contattaci' }],
    },
  ],
};

const es: HomeSeoContent = {
  tag: 'GUÍA DE VIAJE',
  title: 'Circuito privado por Sri Lanka con chofer guía y viajes a medida',
  subtitle:
    'Escrita por los expertos locales de Sundown Tours Sri Lanka: choferes guía autorizados, itinerarios a medida y miles de viajeros satisfechos de España, América Latina y toda Europa desde 1992.',
  tocLabel: 'En esta página',
  seeAlsoLabel: 'Ver también',
  toc: [
    { label: 'Por qué Sri Lanka', anchor: 'why-sri-lanka' },
    { label: 'Cuándo viajar', anchor: 'best-time' },
    { label: 'Circuitos privados', anchor: 'chauffeur-tours' },
    { label: 'Nuestros circuitos', anchor: 'tour-packages' },
    { label: 'Safaris', anchor: 'wildlife-safaris' },
    { label: 'Triángulo cultural', anchor: 'cultural-triangle' },
    { label: 'País del té', anchor: 'tea-country' },
    { label: 'Playas', anchor: 'beaches' },
    { label: 'En familia', anchor: 'family-tours' },
    { label: 'Luna de miel', anchor: 'honeymoon' },
    { label: 'Por qué elegirnos', anchor: 'why-choose-us' },
    { label: 'FAQ', anchor: 'faq-heading' },
  ],
  sections: [
    {
      anchor: 'why-sri-lanka',
      heading: '¿Por qué visitar Sri Lanka?',
      intro: [
        'Sri Lanka es uno de los destinos insulares más gratificantes de Asia para los viajeros europeos que buscan variedad sin largos vuelos internos. En un solo <strong>viaje a Sri Lanka</strong> subes a Sigiriya al amanecer, visitas <strong>Kandy</strong> y <strong>Ella</strong>, haces un <strong>safari</strong> y cierras la semana en las <strong>playas de Sri Lanka</strong>.',
        'Como la isla es compacta, un <strong>circuito privado por Sri Lanka</strong> bien planificado une el triángulo cultural, la montaña, los parques nacionales y la costa sur en un viaje de siete a catorce días, a un ritmo cómodo y siempre flexible.',
        'Sri Lanka ofrece además una excelente relación entre calidad y precio. Hoteles con encanto, buena gastronomía y fauna de primer nivel a precios adecuados tanto para viajes de gama media como para <strong>circuitos de lujo por Sri Lanka</strong>, y la calidez de su gente te hace sentir bienvenido desde la llegada.',
      ],
      subsections: [{ heading: '¿Qué diferencia a Sri Lanka de otros destinos asiáticos?' }],
      cards: [
        { icon: 'fa-landmark', text: 'Ocho sitios Patrimonio de la Humanidad, entre ellos Sigiriya, Kandy y el Fuerte de Galle.' },
        { icon: 'fa-globe', text: 'Se viaja todo el año: con dos monzones siempre hay una costa soleada.' },
        { icon: 'fa-route', text: 'Isla compacta: la mayoría de lugares están de tres a cinco horas por carretera.' },
        { icon: 'fa-paw', text: 'Fauna excepcional: elefantes, leopardos, ballenas azules y aves tropicales.' },
        { icon: 'fa-utensils', text: 'Cocina auténtica con especias, coco, marisco y verduras de montaña.' },
        { icon: 'fa-car', text: 'Circuitos privados con chofer guía propio, sin autobuses abarrotados.' },
      ],
      cardCols: 2,
      seeAlso: [
        { pageId: 'destinations', label: 'Guía de destinos de Sri Lanka' },
        { pageId: 'tours', label: 'Nuestros circuitos por Sri Lanka' },
        { pageId: 'marketSpain', label: 'Viajar a Sri Lanka desde España' },
      ],
    },
    {
      anchor: 'best-time',
      heading: 'Cuándo viajar a Sri Lanka',
      intro: [
        'Sri Lanka se visita todo el año. Como dos monzones afectan a costas distintas en momentos distintos, casi siempre hay una región con clima ideal; la clave es adaptar el itinerario a tus fechas.',
      ],
      cards: [
        { icon: 'fa-umbrella-beach', title: 'Costas oeste y sur', meta: 'Noviembre a abril', text: 'Temporada alta para el sol de invierno. Colombo, Galle, Mirissa, Bentota y Hikkaduwa con mar en calma y sol.' },
        { icon: 'fa-water', title: 'Costa este', meta: 'Mayo a septiembre', text: 'Trincomalee, Pasikudah y Arugam Bay dan su mejor clima mientras el monzón del suroeste trae lluvia en otras zonas.' },
        { icon: 'fa-mountain', title: 'Montaña', meta: 'Todo el año', text: 'Kandy, Ella, Nuwara Eliya, Sigiriya y Dambulla se visitan todo el año, con mañanas despejadas.' },
      ],
      cardCols: 3,
      subsections: [
        {
          heading: 'Costas oeste y sur (noviembre a abril)',
          paras: [
            'Temporada alta para el sol de invierno. La costa sur es ideal para playa, avistamiento de ballenas y combinar una visita a Galle con la fauna del sur. La mayoría de los circuitos de 7 y 10 días siguen esta época.',
          ],
        },
        {
          heading: 'Costa este (mayo a septiembre)',
          paras: [
            'Mientras el monzón del suroeste lleva lluvia a Colombo y Galle, la costa este disfruta de su mejor clima. Las familias con vacaciones en julio y agosto suelen ampliar allí su estancia de playa.',
          ],
        },
        {
          heading: 'Montaña y triángulo cultural',
          paras: [
            'Kandy, Ella, Nuwara Eliya, Sigiriya y Dambulla funcionan todo el año. Las mañanas suelen estar despejadas para subir a Sigiriya; los chubascos de tarde rara vez estropean el día.',
          ],
        },
      ],
      seeAlso: [
        { pageId: 'galleDay', label: 'Excursión a Galle' },
        { pageId: 'ellaDay', label: 'Excursión a Ella' },
        { pageId: 'guideBestTime', label: 'Mejor época para viajar a Sri Lanka' },
      ],
    },
    {
      anchor: 'chauffeur-tours',
      heading: 'Circuito privado con chofer guía por Sri Lanka',
      intro: [
        'Un <strong>chofer guía en Sri Lanka</strong> es mucho más que un conductor: es tu organizador diario, intérprete cultural y seguridad en carreteras desconocidas. Cada circuito privado de Sundown Tours incluye un chofer guía autorizado y experimentado que habla un inglés claro (otros idiomas bajo petición).',
        'Los viajeros europeos valoran el confort del aire acondicionado, los horarios flexibles y la libertad de parar para una foto, una plantación de té o un templo; nunca estás atado a un programa de grupo.',
      ],
      subsections: [{ heading: '¿Qué incluye un circuito privado con chofer?' }],
      list: [
        'Vehículo propio y chofer guía autorizado para todo el itinerario',
        'Traslados de aeropuerto en Colombo (CMB) o aeropuertos regionales',
        'Combustible, aparcamiento y alojamiento del chofer, con precio transparente',
        'Conocimiento de carreteras, lugares, restaurantes y condiciones de temporada',
        'Ayuda con la entrada en los hoteles, los jeeps de safari y los billetes de tren',
        'Un programa diario flexible: tú marcas el ritmo',
      ],
      seeAlso: [
        { pageId: 'about', label: 'Sobre Sundown Tours' },
        { pageId: 'services', label: 'Nuestros servicios' },
      ],
    },
    {
      anchor: 'tour-packages',
      heading: 'Circuitos por Sri Lanka para cada duración',
      intro: [
        'La duración ideal de tu <strong>circuito por Sri Lanka</strong> depende de cuánto quieras explorar. Los itinerarios cortos van bien para repetidores o viajes de playa; los más largos combinan cultura, fauna y descanso sin prisas. Todos son personalizables.',
      ],
      cards: [
        { icon: 'fa-clock', title: 'Circuitos cortos', meta: 'De 4 a 6 días', text: 'Rutas centradas: Sigiriya, Kandy, Ella y Yala.', linkPageId: 'tour4', linkLabel: 'Circuito de 4 días' },
        { icon: 'fa-calendar-alt', title: 'Una semana', meta: 'De 7 a 8 días', text: 'La opción más popular: triángulo cultural, país del té, safari en Wilpattu y Yala, y playas.', linkPageId: 'tour7', linkLabel: 'Circuito de 7 días' },
        { icon: 'fa-calendar-alt', title: 'Grandes circuitos', meta: 'Más de 10 días', text: 'Patrimonio del centro norte, varios safaris, senderismo y playas relajadas.', linkPageId: 'tour10', linkLabel: 'Circuito de 10 días' },
      ],
      cardCols: 3,
      subsections: [
        {
          heading: 'Circuitos cortos (4 a 6 días)',
          paras: [
            'Ideales como extensión o para un viaje concreto. El de 4 días cubre Sigiriya, Kandy, Ella y Yala; el de 5 añade tiempo para templos y el tren panorámico; las familias prefieren a menudo el ritmo más tranquilo del de 6 días.',
          ],
        },
        {
          heading: 'Una semana (7 a 8 días)',
          paras: [
            'El circuito de 7 días es el más popular para quienes tienen una semana, con cultura, país del té, safari en Wilpattu y Yala, y playas. El de 8 días suma Hikkaduwa y más tiempo de playa.',
          ],
        },
        {
          heading: 'Grandes circuitos (más de 10 días)',
          paras: [
            'Un circuito de 10 días permite los sitios del centro norte, varios safaris, senderismo de montaña y playas tranquilas; muy popular entre parejas en luna de miel y familias multigeneracionales.',
          ],
        },
      ],
      seeAlso: [
        { pageId: 'tour5', label: 'Circuito de 5 días' },
        { pageId: 'tour6', label: 'Circuito privado de 6 días' },
        { pageId: 'tour8', label: 'Circuito privado de 8 días' },
        { pageId: 'tours', label: 'Todos los circuitos' },
      ],
    },
    {
      anchor: 'wildlife-safaris',
      heading: 'Safaris y Parque Nacional de Yala',
      intro: [
        'Los <strong>safaris en Sri Lanka</strong> son un momento estrella para los amantes de la naturaleza. Los parques son compactos frente a las reservas africanas: leopardos, osos bezudos, elefantes, cocodrilos y cientos de aves se ven en medio día de jeep.',
      ],
      subsections: [
        {
          heading: 'Safari en Yala, el reino del leopardo',
          paras: [
            'El bloque 1 del parque de Yala tiene una de las mayores densidades de leopardos del mundo. Las salidas de la mañana ofrecen mejor luz y actividad animal. Nuestro circuito Ella y Yala combina paisajes de montaña y safari; muy elegido por fotógrafos de naturaleza.',
          ],
        },
        {
          heading: 'Otros parques para safari',
          list: [
            '<strong>Udawalawe</strong>: manadas de elefantes garantizadas; ideal en familia',
            '<strong>Wilpattu</strong>: territorio de leopardos más tranquilo; en el circuito de 7 días',
            '<strong>Minneriya / Kaudulla</strong>: concentraciones de elefantes (julio a octubre)',
            '<strong>Bundala</strong>: aves de humedal y migratorias',
          ],
        },
      ],
      seeAlso: [
        { pageId: 'tour2ey', label: 'Circuito de 2 días a Ella y Yala' },
        { pageId: 'tours', label: 'Circuitos con safari' },
      ],
    },
    {
      anchor: 'destinations-cards',
      eyebrow: 'DESTINOS',
      heading: 'Destinos más populares de Sri Lanka',
      cards: [
        { icon: 'fa-landmark', title: 'Sigiriya', text: 'La fortaleza rocosa más icónica, a 200 m sobre la llanura.', linkPageId: 'sigiriyaDay', linkLabel: 'Excursión a Sigiriya' },
        { icon: 'fa-place-of-worship', title: 'Kandy', text: 'La última capital real y el Templo del Diente.', linkPageId: 'kandyDay', linkLabel: 'Excursión a Kandy' },
        { icon: 'fa-train', title: 'Ella', text: 'Corazón de la montaña: senderismo, cafés y el Nine Arch Bridge.', linkPageId: 'ellaDay', linkLabel: 'Excursión a Ella' },
        { icon: 'fa-ship', title: 'Galle', text: 'Fuerte colonial holandés Patrimonio de la Humanidad y murallas al atardecer.', linkPageId: 'galleDay', linkLabel: 'Excursión a Galle' },
      ],
      cardCols: 4,
    },
    {
      anchor: 'cultural-triangle',
      heading: 'El triángulo cultural: Sigiriya, Kandy y ciudades antiguas',
      intro: [
        'El triángulo cultural es el corazón histórico de Sri Lanka e imprescindible en una primera visita. Entre Kandy, Anuradhapura y Polonnaruwa hay fortalezas rocosas, templos rupestres, palacios reales y tradiciones budistas de más de dos milenios.',
      ],
      subsections: [
        {
          heading: 'Fortaleza de Sigiriya',
          paras: [
            'A 200 m sobre la llanura, Sigiriya es el símbolo del país. Sube temprano para ver los frescos, el muro espejo y las vistas de la selva desde la cima. Para ver Sigiriya al atardecer, sube a Pidurangala.',
          ],
        },
        {
          heading: 'Kandy y el Templo del Diente',
          paras: [
            'Kandy, última capital real, se asoma a un lago rodeado de colinas. El Templo del Diente es un lugar de peregrinación vivo con ceremonias puja diarias, a menudo combinado con el jardín botánico de Peradeniya y un espectáculo de danza. Casi todos los viajes a Sri Lanka incluyen aquí una noche.',
          ],
        },
        {
          heading: 'Anuradhapura y Polonnaruwa',
          paras: [
            'Estas ciudades antiguas ofrecen enormes estupas, esculturas y ruinas de monasterios. En los circuitos más largos incluimos una visita en bici a Polonnaruwa, un placer para los amantes de la historia.',
          ],
        },
      ],
      seeAlso: [
        { pageId: 'sigiriyaDay', label: 'Excursión a Sigiriya' },
        { pageId: 'kandyDay', label: 'Excursión a Kandy' },
      ],
    },
    {
      anchor: 'tea-country',
      heading: 'El país del té y la estación de Ella',
      intro: [
        'La montaña de Sri Lanka, el histórico país del té de Ceilán, ofrece temperaturas frescas, miradores espectaculares y uno de los viajes en tren más bellos del mundo. Nuwara Eliya parece sorprendentemente europea; Ella es el centro de senderismo, cafés y el Nine Arch Bridge.',
        'El tren de Kandy a Ella figura entre las rutas ferroviarias más bonitas del planeta. Reservamos asientos cuando es posible y organizamos traslados privados si los horarios no encajan con tu plan.',
      ],
      seeAlso: [
        { pageId: 'ellaDay', label: 'Excursión a Ella' },
        { pageId: 'tour2ek', label: 'Circuito de 2 días a Ella y Kandy' },
      ],
    },
    {
      anchor: 'beaches',
      heading: 'Las playas y la costa sur de Sri Lanka',
      intro: [
        'Tras la cultura y el safari, la mayoría de las <strong>vacaciones en Sri Lanka</strong> terminan en la playa. La costa sur reúne el Fuerte de Galle, el surf en Weligama y Mirissa, el baño tranquilo en Unawatuna y el avistamiento de ballenas desde Mirissa (noviembre a abril).',
        'El Fuerte de Galle es una ciudad amurallada Patrimonio de la Humanidad con edificios coloniales holandeses. Hikkaduwa y Bentota ofrecen hoteles resort para los <strong>circuitos de lujo</strong>; Tangalle y Mirissa son ideales para estancias más tranquilas.',
      ],
      seeAlso: [
        { pageId: 'galleDay', label: 'Excursión al Fuerte de Galle' },
        { pageId: 'testimonials', label: 'Leer opiniones' },
      ],
    },
    {
      anchor: 'luxury-tours',
      heading: 'Circuitos de lujo y viajes a medida',
      intro: [
        'Los <strong>circuitos de lujo por Sri Lanka</strong> se centran en la privacidad, el espacio y las experiencias cuidadas: villas con encanto en la montaña, suites frente al mar en Galle, jeeps privados de safari y choferes guía atentos a tus preferencias.',
        'Diseñamos <strong>viajes a medida</strong> con socios de lujo verificados y precios transparentes, sin comisiones ocultas ni paradas de compras forzadas.',
      ],
      list: [
        'Hoteles de 5 estrellas y con encanto a las mejores tarifas',
        'Guías privados de arqueología, ornitología o fotografía',
        'Flota de lujo con SUV y furgonetas amplias para familias',
        'Organización de ocasiones especiales: aniversarios y pedidas de mano',
      ],
    },
    {
      anchor: 'family-tours',
      heading: 'Viajes en familia por Sri Lanka',
      intro: [
        'Sri Lanka es muy adecuado para familias. Las distancias son asequibles, los hoteles ofrecen habitaciones comunicadas y piscinas, y a los niños les encantan los orfanatos de elefantes, los criaderos de tortugas, los jardines de especias y las playas. Nuestros <strong>viajes en familia</strong> incluyen días de descanso y trayectos más cortos.',
        'Para familias europeas con niños en edad escolar recomendamos de siete a diez días; una ruta típica combina Sigiriya, un safari en jeep, el tren Kandy a Ella y dos o tres días de playa.',
      ],
      seeAlso: [
        { pageId: 'tours', label: 'Circuitos para familias' },
        { pageId: 'guides', label: 'Guías de viaje' },
      ],
    },
    {
      anchor: 'honeymoon',
      heading: 'Luna de miel y escapadas románticas en Sri Lanka',
      intro: [
        'Para parejas de España y de toda Europa, la <strong>luna de miel en Sri Lanka</strong> combina aventura e intimidad: amanecer en Sigiriya, cena a la luz de las velas en un bungaló de plantación, catamarán por la costa sur y villa con piscina frente al océano.',
        'Bajo petición organizamos flores, tartas sorpresa, spa en pareja y sesiones de fotos. Las rutas de luna de miel duran normalmente de ocho a catorce días, a ritmo relajado.',
      ],
      seeAlso: [{ pageId: 'tour7', label: 'Idea de luna de miel 7 días' }],
    },
    {
      anchor: 'why-choose-us',
      eyebrow: 'POR QUÉ ELEGIRNOS',
      heading: 'Expertos locales de confianza desde 1992',
      cards: [
        { icon: 'fa-clock', title: 'Desde 1992', text: 'Más de tres décadas de servicio fiable a viajeros internacionales.' },
        { icon: 'fa-user', title: 'Guías autorizados', text: 'Choferes guía autorizados con profundo conocimiento local.' },
        { icon: 'fa-heart', title: 'Viajeros felices', text: 'Miles de viajeros satisfechos de toda Europa.' },
        { icon: 'fa-map-marker-alt', title: 'A medida', text: 'Cada itinerario es personalizado, nunca autobuses estándar.' },
      ],
      cardCols: 4,
      seeAlso: [
        { pageId: 'contact', label: 'Habla con nuestro equipo' },
        { pageId: 'about', label: 'Nuestra historia' },
      ],
    },
    {
      anchor: 'europe-travellers',
      heading: 'Planifica tu viaje a Sri Lanka desde Europa',
      intro: [
        'Vuelos con escala conectan Colombo con Madrid, Barcelona y muchas otras ciudades de Europa. La mayoría de los viajeros europeos llegan de noche y empiezan su circuito al día siguiente; tu chofer te recibe en el aeropuerto Bandaranaike (CMB).',
      ],
      subsections: [
        {
          heading: 'Consejos esenciales para Sri Lanka',
          list: [
            'Ropa ligera y transpirable, más una capa para las mañanas de montaña',
            'Quitarse los zapatos y cubrir hombros y rodillas en los templos budistas',
            'Reservar pronto Sigiriya y el safari de Yala en temporada alta',
            'Probar hoppers, kottu roti y curry de pescado fresco',
            'Llevar protector solar y repelente para safaris y cenas',
            'Guardar copias del pasaporte y de la autorización ETA',
          ],
        },
        {
          heading: 'Visado (ETA) para viajeros europeos',
          paras: [
            'Los viajeros españoles necesitan una autorización electrónica de viaje (ETA) antes de llegar. Desde el 25 de mayo de 2026 la ETA turística es gratuita, dura 30 días y permite doble entrada. Solicítala en eta.gov.lk antes de salir y guarda la aprobación y el número de referencia. Los niños necesitan su propia ETA.',
          ],
        },
        {
          heading: '¿Es seguro Sri Lanka para los turistas?',
          paras: [
            'Sri Lanka es en general seguro y acogedor; millones de visitantes viajan cada año sin incidentes. Viajar con un chofer guía de confianza de un operador consolidado elimina la mayoría de las preocupaciones de transporte, precios y organización.',
          ],
        },
      ],
      seeAlso: [
        { pageId: 'guides', label: 'Guías de viaje' },
        { pageId: 'restaurants', label: 'Restaurantes en Sri Lanka' },
      ],
    },
  ],
  faqEyebrow: 'FAQ',
  faqHeading: 'Preguntas frecuentes sobre los circuitos por Sri Lanka',
  faqs: [
    {
      q: '¿Cuántos días necesito para un circuito por Sri Lanka?',
      a: 'De siete a diez días van bien para la mayoría de los viajeros europeos que llegan por primera vez. Un circuito de 7 días cubre cultura, montaña, safari y playas; catorce días permiten norte, este y costa sur de lujo sin prisas.',
    },
    {
      q: '¿Qué diferencia hay entre un circuito en grupo y uno privado?',
      a: 'Un circuito privado te da vehículo y chofer guía propios: tú eliges horarios, paradas y hoteles. Los circuitos en autobús siguen programas fijos. Sundown Tours se dedica en exclusiva al viaje privado a medida.',
    },
    {
      q: '¿Merece la pena un chofer guía en Sri Lanka?',
      a: 'Sí. El estado de las carreteras, los cruces sin señalizar y el tráfico hacen estresante conducir uno mismo. Un guía autorizado ahorra tiempo, explica la cultura, gestiona las entradas y adapta la ruta según el clima.',
    },
    {
      q: '¿Cuál es la mejor época para un safari en Yala?',
      a: 'El bloque 1 de Yala abre todo el año; en los meses secos (febrero a julio) es más fácil ver leopardos, ya que los animales se reúnen cerca del agua. Elige safaris matinales por el fresco y la mejor luz.',
    },
    {
      q: '¿Son adecuados los circuitos para familias con niños?',
      a: 'Por completo. Trayectos más cortos, piscinas, orfanatos de elefantes, criaderos de tortugas y playas mantienen entretenidos a los niños. Planificamos circuitos familiares con ritmo flexible y restaurantes adecuados.',
    },
    {
      q: '¿Necesito visado para Sri Lanka?',
      a: 'Los pasaportes españoles necesitan una ETA antes del vuelo, que se solicita solo en eta.gov.lk. Desde el 25 de mayo de 2026 la ETA turística es gratuita durante 30 días y permite doble entrada, pero hay que pedirla igualmente con antelación.',
      links: [{ pageId: 'guideVisa', label: 'Visado y ETA' }],
    },
    {
      q: '¿Cuánto dura el vuelo de España a Sri Lanka?',
      a: 'Entre 11 y 14 horas de vuelo, con una escala (Doha, Abu Dabi, Dubái o Estambul son habituales). No vendemos billetes; ajustamos la primera noche a tu llegada real a CMB.',
      links: [{ pageId: 'marketSpain', label: 'Viajar desde España' }],
    },
    {
      q: '¿Qué hora es en Sri Lanka y qué ver en un primer viaje?',
      a: 'La hora de Sri Lanka es UTC+5:30, 4 h 30 más que en España en invierno. Para un primer viaje lo esencial es Sigiriya, Kandy, Ella, un safari en Yala y las playas del sur; la mejor época depende de la costa.',
      links: [{ pageId: 'guideBestTime', label: 'Mejor época y clima' }],
    },
    {
      q: '¿Dónde está Sri Lanka y cuál es el cambio de la rupia?',
      a: 'Sri Lanka está al sur de la India y no forma parte de ella. La rupia de Sri Lanka cambia cada día frente al euro. La capital administrativa es Sri Jayawardenepura Kotte, y los viajeros llegan a Colombo. No vendemos vuelos.',
      links: [{ pageId: 'marketSpain', label: 'Viajar desde España' }],
    },
    {
      q: '¿Pueden personalizar una luna de miel o un circuito de lujo?',
      a: 'Cada itinerario de Sundown Tours es a medida. Organizamos hoteles con encanto, cenas privadas, tratamientos de spa y sorpresas especiales para lunas de miel y viajes de lujo.',
    },
    {
      q: '¿Cómo reservo un circuito privado con Sundown Tours?',
      a: 'Explora nuestros circuitos, elige una duración y envía una solicitud por el formulario de contacto o WhatsApp. Respondemos en 24 horas con una propuesta a medida y precios transparentes.',
      links: [{ pageId: 'contact', label: 'Contáctanos' }],
    },
  ],
};

const pl: HomeSeoContent = {
  tag: 'PRZEWODNIK',
  title: 'Prywatne wycieczki po Sri Lance z kierowcą i wakacje na miarę',
  subtitle:
    'Napisany przez lokalnych ekspertów Sundown Tours Sri Lanka: licencjonowani kierowcy przewodnicy, trasy na miarę i tysiące zadowolonych podróżnych z Polski i całej Europy od 1992 roku.',
  tocLabel: 'Na tej stronie',
  seeAlsoLabel: 'Zobacz też',
  toc: [
    { label: 'Dlaczego Sri Lanka', anchor: 'why-sri-lanka' },
    { label: 'Kiedy jechać', anchor: 'best-time' },
    { label: 'Wycieczki prywatne', anchor: 'chauffeur-tours' },
    { label: 'Nasze wycieczki', anchor: 'tour-packages' },
    { label: 'Safari', anchor: 'wildlife-safaris' },
    { label: 'Trójkąt Kulturowy', anchor: 'cultural-triangle' },
    { label: 'Kraina herbaty', anchor: 'tea-country' },
    { label: 'Plaże', anchor: 'beaches' },
    { label: 'Z rodziną', anchor: 'family-tours' },
    { label: 'Podróż poślubna', anchor: 'honeymoon' },
    { label: 'Dlaczego my', anchor: 'why-choose-us' },
    { label: 'FAQ', anchor: 'faq-heading' },
  ],
  sections: [
    {
      anchor: 'why-sri-lanka',
      heading: 'Dlaczego warto odwiedzić Sri Lankę?',
      intro: [
        'Sri Lanka to jeden z najciekawszych kierunków wyspiarskich Azji dla europejskich podróżnych, którzy szukają różnorodności bez długich lotów krajowych. Podczas jednego <strong>wyjazdu na Sri Lankę</strong> wejdziesz o świcie na starożytną twierdzę na skale, przejedziesz pociągiem przez zamglone plantacje herbaty, wybierzesz się na safari z lampartami i zakończysz tydzień na plaży wśród palm.',
        'Ponieważ wyspa jest niewielka, dobrze zaplanowana <strong>prywatna wycieczka po Sri Lance</strong> łączy Trójkąt Kulturowy, góry, parki narodowe i południowe wybrzeże w ciągu od siedmiu do czternastu dni, w wygodnym tempie i zawsze elastycznie.',
        'Sri Lanka oferuje też świetny stosunek jakości do ceny. Butikowe hotele, znakomita kuchnia i przyroda światowej klasy kosztują tyle, że sprawdzają się zarówno przy wyjazdach klasy średniej, jak i przy <strong>luksusowych wycieczkach po Sri Lance</strong>, a serdeczna gościnność sprawia, że od przylotu czujesz się mile widziany.',
      ],
      subsections: [{ heading: 'Czym Sri Lanka różni się od innych kierunków w Azji?' }],
      cards: [
        { icon: 'fa-landmark', text: 'Osiem obiektów z listy UNESCO, w tym Sigiriya, Kandy i Fort Galle.' },
        { icon: 'fa-globe', text: 'Podróże przez cały rok: przy dwóch monsunach zawsze jest słoneczne wybrzeże.' },
        { icon: 'fa-route', text: 'Zwarta wyspa: większość atrakcji leży w zasięgu od trzech do pięciu godzin jazdy.' },
        { icon: 'fa-paw', text: 'Wyjątkowa przyroda: słonie, lamparty, płetwale błękitne i tropikalne ptaki.' },
        { icon: 'fa-utensils', text: 'Autentyczna kuchnia: przyprawy, kokos, owoce morza i warzywa z gór.' },
        { icon: 'fa-car', text: 'Prywatne wycieczki z własnym kierowcą przewodnikiem, bez zatłoczonych autokarów.' },
      ],
      cardCols: 2,
      seeAlso: [
        { pageId: 'destinations', label: 'Przewodnik po kierunkach' },
        { pageId: 'tours', label: 'Nasze wycieczki po Sri Lance' },
        { pageId: 'marketPoland', label: 'Wakacje na Sri Lance z Polski' },
      ],
    },
    {
      anchor: 'best-time',
      heading: 'Kiedy jechać na Sri Lankę',
      intro: [
        'Na Sri Lankę można jechać przez cały rok. Ponieważ dwa monsuny obejmują różne wybrzeża w różnym czasie, prawie zawsze jakiś region ma idealną pogodę, a kluczem jest dopasowanie trasy do terminu wyjazdu.',
      ],
      cards: [
        { icon: 'fa-umbrella-beach', title: 'Zachód i południe', meta: 'Od listopada do kwietnia', text: 'Sezon na zimowe słońce. Kolombo, Galle, Mirissa, Bentota i Hikkaduwa: spokojne morze i słońce.' },
        { icon: 'fa-water', title: 'Wschodnie wybrzeże', meta: 'Od maja do września', text: 'Trincomalee, Pasikudah i Arugam Bay mają najlepszą pogodę, gdy monsun z południowego zachodu przynosi deszcz w innych częściach wyspy.' },
        { icon: 'fa-mountain', title: 'Góry', meta: 'Cały rok', text: 'Kandy, Ella, Nuwara Eliya, Sigiriya i Dambulla można zwiedzać przez cały rok, z pogodnymi porankami.' },
      ],
      cardCols: 3,
      subsections: [
        {
          heading: 'Zachód i południe (od listopada do kwietnia)',
          paras: [
            'Sezon na zimowe słońce. Południowe wybrzeże jest idealne na plażowanie, obserwację wielorybów i połączenie wizyty w Galle z przyrodą południa. Większość wycieczek na 7 i 10 dni przypada na ten okres.',
          ],
        },
        {
          heading: 'Wschodnie wybrzeże (od maja do września)',
          paras: [
            'Gdy monsun z południowego zachodu przynosi deszcz do Kolombo i Galle, wschodnie wybrzeże cieszy się najlepszą pogodą. Rodziny na wakacjach w lipcu i sierpniu często przedłużają tu pobyt na plaży.',
          ],
        },
        {
          heading: 'Góry i Trójkąt Kulturowy',
          paras: [
            'Kandy, Ella, Nuwara Eliya, Sigiriya i Dambulla działają przez cały rok. Poranki są zwykle pogodne, dobre na wejście na Sigiriyę; krótkie popołudniowe opady rzadko psują dzień.',
          ],
        },
      ],
      seeAlso: [
        { pageId: 'galleDay', label: 'Wycieczka do Galle' },
        { pageId: 'ellaDay', label: 'Wycieczka do Elli' },
        { pageId: 'guideBestTime', label: 'Pogoda i kiedy jechać' },
      ],
    },
    {
      anchor: 'chauffeur-tours',
      heading: 'Prywatne wycieczki z kierowcą przewodnikiem',
      intro: [
        '<strong>Kierowca przewodnik na Sri Lance</strong> to znacznie więcej niż kierowca: to Twój codzienny organizator, tłumacz kultury i wsparcie na nieznanych drogach. Każda prywatna wycieczka Sundown Tours obejmuje licencjonowanego, doświadczonego kierowcę przewodnika, który mówi wyraźnie po angielsku (inne języki na życzenie).',
        'Europejscy podróżni cenią klimatyzowany komfort, elastyczne godziny i swobodę zatrzymania się na zdjęcie, w plantacji herbaty czy w świątyni. Nigdy nie jesteś związany planem grupy.',
      ],
      subsections: [{ heading: 'Co obejmuje prywatna wycieczka z kierowcą?' }],
      list: [
        'Dedykowany pojazd i licencjonowany kierowca przewodnik na całą trasę',
        'Transfery z lotniska w Kolombo (CMB) lub z lotnisk regionalnych',
        'Paliwo, parking i nocleg kierowcy, z przejrzystą wyceną z góry',
        'Znajomość dróg, atrakcji, restauracji i warunków sezonowych',
        'Pomoc przy zameldowaniu, rezerwacji jeepów na safari i biletów kolejowych',
        'Elastyczny plan dnia: to Ty nadajesz tempo',
      ],
      seeAlso: [
        { pageId: 'about', label: 'O Sundown Tours' },
        { pageId: 'services', label: 'Nasze usługi' },
      ],
    },
    {
      anchor: 'tour-packages',
      heading: 'Wycieczki po Sri Lance na każdą długość pobytu',
      intro: [
        'Właściwa długość <strong>wycieczki po Sri Lance</strong> zależy od tego, jak głęboko chcesz poznać wyspę. Krótkie trasy pasują osobom wracającym i wyjazdom plażowym; dłuższe łączą kulturę, przyrodę i relaks bez pośpiechu. Każdą można dostosować.',
      ],
      cards: [
        { icon: 'fa-clock', title: 'Krótkie wycieczki', meta: 'Od 4 do 6 dni', text: 'Skoncentrowane trasy: Sigiriya, Kandy, Ella i Yala.', linkPageId: 'tour4', linkLabel: 'Wycieczka na 4 dni' },
        { icon: 'fa-calendar-alt', title: 'Tydzień', meta: 'Od 7 do 8 dni', text: 'Najpopularniejszy wybór: Trójkąt Kulturowy, kraina herbaty, safari w Wilpattu i Yali oraz plaże.', linkPageId: 'tour7', linkLabel: 'Wycieczka na 7 dni' },
        { icon: 'fa-calendar-alt', title: 'Duże wyprawy', meta: 'Ponad 10 dni', text: 'Dziedzictwo środkowej północy, kilka safari, trekking i spokojne dni na plaży.', linkPageId: 'tour10', linkLabel: 'Wycieczka na 10 dni' },
      ],
      cardCols: 3,
      subsections: [
        {
          heading: 'Krótkie wycieczki (od 4 do 6 dni)',
          paras: [
            'Idealne jako przedłużenie pobytu lub skoncentrowany wyjazd. Wycieczka na 4 dni obejmuje Sigiriyę, Kandy, Ellę i Yalę; ta na 5 dni dodaje czas na świątynie i widokowy pociąg; rodziny często wybierają spokojniejsze tempo wycieczki na 6 dni.',
          ],
        },
        {
          heading: 'Tydzień (od 7 do 8 dni)',
          paras: [
            'Wycieczka na 7 dni jest najpopularniejsza dla osób z tygodniem urlopu i łączy kulturę, krainę herbaty, safari w Wilpattu i Yali oraz plażę. Ta na 8 dni dodaje Hikkaduwę i więcej czasu na plaży.',
          ],
        },
        {
          heading: 'Duże wyprawy (ponad 10 dni)',
          paras: [
            'Dziesięć dni pozwala zobaczyć zabytki środkowej północy, kilka safari, trekking w górach i spokojne dni na plaży. Ta trasa jest lubiana przez pary w podróży poślubnej i rodziny wielopokoleniowe.',
          ],
        },
      ],
      seeAlso: [
        { pageId: 'tour5', label: 'Wycieczka na 5 dni' },
        { pageId: 'tour6', label: 'Prywatna wycieczka na 6 dni' },
        { pageId: 'tour8', label: 'Prywatna wycieczka na 8 dni' },
        { pageId: 'tours', label: 'Wszystkie wycieczki' },
      ],
    },
    {
      anchor: 'wildlife-safaris',
      heading: 'Safari i Park Narodowy Yala',
      intro: [
        '<strong>Safari na Sri Lance</strong> to gratka dla miłośników przyrody. Parki są niewielkie w porównaniu z afrykańskimi rezerwatami, więc lamparty, niedźwiedzie wargacze, słonie, krokodyle i setki ptaków można zobaczyć podczas półdniowego safari jeepem.',
      ],
      subsections: [
        {
          heading: 'Safari w Yali: kraina lampartów',
          paras: [
            'Blok 1 w Parku Yala ma jedną z najwyższych na świecie gęstości lampartów. Poranne wyjazdy dają najlepsze światło i największą aktywność zwierząt. Nasza wycieczka Ella i Yala łączy górskie krajobrazy z safari i jest ulubiona przez fotografów przyrody.',
          ],
        },
        {
          heading: 'Inne znane parki safari',
          list: [
            '<strong>Udawalawe</strong>: pewne stada słoni, idealne dla rodzin',
            '<strong>Wilpattu</strong>: spokojniejszy teren lampartów, w trasie na 7 dni',
            '<strong>Minneriya i Kaudulla</strong>: sezonowe zgromadzenia słoni (od lipca do października)',
            '<strong>Bundala</strong>: ptaki mokradeł i wędrowne',
          ],
        },
      ],
      seeAlso: [
        { pageId: 'tour2ey', label: 'Wycieczka na 2 dni Ella i Yala' },
        { pageId: 'tours', label: 'Wycieczki z safari' },
      ],
    },
    {
      anchor: 'destinations-cards',
      eyebrow: 'KIERUNKI',
      heading: 'Najpopularniejsze miejsca na Sri Lance',
      cards: [
        { icon: 'fa-landmark', title: 'Sigiriya', text: 'Najbardziej kultowa twierdza na skale, 200 m nad równiną.', linkPageId: 'sigiriyaDay', linkLabel: 'Wycieczka do Sigiriyi' },
        { icon: 'fa-place-of-worship', title: 'Kandy', text: 'Ostatnia królewska stolica i Świątynia Zęba.', linkPageId: 'kandyDay', linkLabel: 'Wycieczka do Kandy' },
        { icon: 'fa-train', title: 'Ella', text: 'Serce gór: trekking, kawiarnie i Nine Arch Bridge.', linkPageId: 'ellaDay', linkLabel: 'Wycieczka do Elli' },
        { icon: 'fa-ship', title: 'Galle', text: 'Holenderski fort z listy UNESCO i mury o zachodzie słońca.', linkPageId: 'galleDay', linkLabel: 'Wycieczka do Galle' },
      ],
      cardCols: 4,
    },
    {
      anchor: 'cultural-triangle',
      heading: 'Trójkąt Kulturowy: Sigiriya, Kandy i starożytne stolice',
      intro: [
        'Trójkąt Kulturowy to historyczne serce Sri Lanki i punkt obowiązkowy przy pierwszej wizycie. Między Kandy, Anuradhapurą i Polonnaruwą znajdziesz twierdze na skałach, świątynie jaskiniowe, królewskie pałace i żywe tradycje buddyjskie sprzed ponad dwóch tysiącleci.',
      ],
      subsections: [
        {
          heading: 'Twierdza Sigiriya',
          paras: [
            'Sigiriya wznosi się 200 m nad równiną i jest najbardziej kultowym symbolem kraju. Wejdź wczesnym rankiem, by zobaczyć freski, lustrzany mur i widok na dżunglę ze szczytu. Zachód słońca nad Sigiriyą najlepiej oglądać z Pidurangali.',
          ],
        },
        {
          heading: 'Kandy i Świątynia Zęba',
          paras: [
            'Kandy, ostatnia królewska stolica, leży nad jeziorem otoczonym wzgórzami. Świątynia Zęba to żywe miejsce pielgrzymek z codziennymi ceremoniami puja, często łączone z ogrodem botanicznym w Peradeniyi i pokazem tańca.',
          ],
        },
        {
          heading: 'Anuradhapura i Polonnaruwa',
          paras: [
            'Te starożytne miasta to ogromne stupy, kamienne rzeźby i ruiny klasztorów. Na dłuższych trasach dodajemy zwiedzanie Polonnaruwy rowerem, co jest gratką dla miłośników historii.',
          ],
        },
      ],
      seeAlso: [
        { pageId: 'sigiriyaDay', label: 'Wycieczka do Sigiriyi' },
        { pageId: 'kandyDay', label: 'Wycieczka do Kandy' },
      ],
    },
    {
      anchor: 'tea-country',
      heading: 'Kraina herbaty i miasteczko Ella',
      intro: [
        'Góry Sri Lanki, historyczna cejlońska kraina herbaty, oferują chłodniejsze temperatury, spektakularne punkty widokowe i jedną z najpiękniejszych tras kolejowych świata. Nuwara Eliya wygląda zaskakująco europejsko; Ella to centrum trekkingu, kawiarni i Nine Arch Bridge.',
        'Pociąg z Kandy do Elli należy do najpiękniejszych tras kolejowych na świecie. W miarę możliwości rezerwujemy miejsca i organizujemy prywatne transfery, gdy rozkład nie pasuje do planu.',
      ],
      seeAlso: [
        { pageId: 'ellaDay', label: 'Wycieczka do Elli' },
        { pageId: 'tour2ek', label: 'Wycieczka na 2 dni Ella i Kandy' },
      ],
    },
    {
      anchor: 'beaches',
      heading: 'Plaże i południowe wybrzeże Sri Lanki',
      intro: [
        'Po kulturze i safari większość <strong>wakacji na Sri Lance</strong> kończy się na plaży. Południowe wybrzeże łączy historyczny Fort Galle, surfing w Weligamie i Mirissie, spokojne kąpiele w Unawatunie i obserwację wielorybów z Mirissy (od listopada do kwietnia).',
        'Fort Galle to otoczone murami miasto z listy UNESCO z holenderską architekturą kolonialną. Hikkaduwa i Bentota oferują hotele resortowe na <strong>luksusowe wyjazdy</strong>; Tangalle i Mirissa są idealne na spokojniejszy pobyt.',
      ],
      seeAlso: [
        { pageId: 'galleDay', label: 'Wycieczka do Fortu Galle' },
        { pageId: 'testimonials', label: 'Przeczytaj opinie' },
      ],
    },
    {
      anchor: 'luxury-tours',
      heading: 'Luksusowe wycieczki i wyjazdy na miarę',
      intro: [
        '<strong>Luksusowe wycieczki po Sri Lance</strong> stawiają na prywatność, przestrzeń i dopracowane doświadczenia: butikowe wille w górach, apartamenty przy plaży w Galle, prywatne jeepy na safari i kierowców przewodników, którzy przewidują Twoje potrzeby.',
        'Projektujemy <strong>wyjazdy na miarę</strong> ze sprawdzonymi luksusowymi partnerami i przejrzystymi cenami, bez ukrytych prowizji i wymuszonych zakupów.',
      ],
      list: [
        'Hotele pięciogwiazdkowe i butikowe w najlepszych dostępnych cenach',
        'Prywatni przewodnicy do spraw archeologii, ptaków lub fotografii',
        'Luksusowa flota z przestronnymi samochodami SUV i vanami dla rodzin',
        'Organizacja wyjątkowych okazji: rocznic, oświadczyn i okrągłych urodzin',
      ],
    },
    {
      anchor: 'family-tours',
      heading: 'Wyjazdy rodzinne na Sri Lankę',
      intro: [
        'Sri Lanka jest wyjątkowo przyjazna rodzinom. Odległości są rozsądne, hotele oferują pokoje połączone i baseny, a dzieci uwielbiają sierocińce słoni, wylęgarnie żółwi, ogrody przypraw i plaże. Nasze <strong>wyjazdy rodzinne</strong> uwzględniają dni odpoczynku i krótsze przejazdy.',
        'Rodzinom z Europy z dziećmi w wieku szkolnym polecamy od siedmiu do dziesięciu dni; typowa trasa łączy Sigiriyę, safari jeepem, pociąg z Kandy do Elli i od dwóch do trzech dni na plaży.',
      ],
      seeAlso: [
        { pageId: 'tours', label: 'Wycieczki dla rodzin' },
        { pageId: 'guides', label: 'Przewodniki po Sri Lance' },
      ],
    },
    {
      anchor: 'honeymoon',
      heading: 'Podróż poślubna i romantyczne wyjazdy na Sri Lankę',
      intro: [
        'Dla par z Polski i całej Europy <strong>podróż poślubna na Sri Lankę</strong> łączy przygodę i intymność: wschód słońca w Sigiriyi, kolacja przy świecach w bungalowie na plantacji, rejs katamaranem u południowego wybrzeża i willa z basenem nad oceanem.',
        'Na życzenie organizujemy kwiaty, torty niespodzianki, spa dla par i sesje zdjęciowe. Trasy na podróż poślubną trwają zwykle od ośmiu do czternastu dni, w spokojnym tempie.',
      ],
      seeAlso: [{ pageId: 'tour7', label: 'Pomysł na miesiąc miodowy na 7 dni' }],
    },
    {
      anchor: 'why-choose-us',
      eyebrow: 'DLACZEGO MY',
      heading: 'Zaufani lokalni eksperci od 1992 roku',
      cards: [
        { icon: 'fa-clock', title: 'Od 1992', text: 'Ponad trzy dekady rzetelnej obsługi podróżnych z całego świata.' },
        { icon: 'fa-user', title: 'Licencjonowani przewodnicy', text: 'Licencjonowani kierowcy przewodnicy z głęboką wiedzą lokalną.' },
        { icon: 'fa-heart', title: 'Zadowoleni podróżni', text: 'Tysiące zadowolonych podróżnych z całej Europy.' },
        { icon: 'fa-map-marker-alt', title: 'Na miarę', text: 'Każda trasa jest indywidualna, bez standardowych autokarów.' },
      ],
      cardCols: 4,
      seeAlso: [
        { pageId: 'contact', label: 'Porozmawiaj z naszym zespołem' },
        { pageId: 'about', label: 'Nasza historia' },
      ],
    },
    {
      anchor: 'europe-travellers',
      heading: 'Planowanie wyjazdu na Sri Lankę z Europy',
      intro: [
        'Loty z przesiadką łączą Kolombo z Warszawą i wieloma innymi miastami Europy. Większość europejskich podróżnych przylatuje nocą i zaczyna wycieczkę następnego ranka, a kierowca czeka na lotnisku Bandaranaike (CMB).',
      ],
      subsections: [
        {
          heading: 'Niezbędne wskazówki na Sri Lankę',
          list: [
            'Lekka, przewiewna odzież plus warstwa na chłodne górskie poranki',
            'W świątyniach buddyjskich zdejmij buty i zakryj ramiona oraz kolana',
            'W sezonie rezerwuj z wyprzedzeniem Sigiriyę i safari w Yali',
            'Spróbuj hoppers, kottu roti i świeżego curry rybnego',
            'Zabierz krem z filtrem i środek na owady na safari i wieczory',
            'Miej kopie paszportu i zgody ETA',
          ],
        },
        {
          heading: 'Wiza (ETA) dla podróżnych z Europy',
          paras: [
            'Obywatele Polski potrzebują elektronicznej zgody na podróż (ETA) przed przylotem. Od 25 maja 2026 turystyczna ETA jest bezpłatna, ważna 30 dni i uprawnia do podwójnego wjazdu. Złóż wniosek online na eta.gov.lk przed wylotem i zachowaj potwierdzenie oraz numer referencyjny. Dzieci potrzebują własnej ETA.',
          ],
        },
        {
          heading: 'Czy Sri Lanka jest bezpieczna dla turystów?',
          paras: [
            'Sri Lanka jest ogólnie bezpieczna i gościnna; co roku odwiedzają ją miliony turystów bez incydentów. Podróż z rzetelnym kierowcą przewodnikiem uznanego organizatora eliminuje większość kłopotów z transportem, cenami i planowaniem trasy.',
          ],
        },
      ],
      seeAlso: [
        { pageId: 'guides', label: 'Przewodniki po Sri Lance' },
        { pageId: 'restaurants', label: 'Restauracje na Sri Lance' },
      ],
    },
  ],
  faqEyebrow: 'FAQ',
  faqHeading: 'Najczęstsze pytania o wycieczki po Sri Lance',
  faqs: [
    {
      q: 'Ile dni potrzeba na wycieczkę po Sri Lance?',
      a: 'Od siedmiu do dziesięciu dni odpowiada większości podróżnych z Europy odwiedzających wyspę po raz pierwszy. Wycieczka na 7 dni obejmuje kulturę, góry, safari i plażę; czternaście dni pozwala dotrzeć na północ, wschód i luksusowe południe bez pośpiechu.',
    },
    {
      q: 'Czym różni się wycieczka grupowa od prywatnej?',
      a: 'Wycieczka prywatna daje własny pojazd i kierowcę przewodnika, a Ty wybierasz godziny, przystanki i hotele. Wycieczki autokarowe mają sztywny plan. Sundown Tours specjalizuje się wyłącznie w prywatnych podróżach na miarę.',
    },
    {
      q: 'Czy kierowca przewodnik na Sri Lance się opłaca?',
      a: 'Tak. Stan dróg, nieoznakowane zjazdy i ruch w miastach sprawiają, że samodzielna jazda jest stresująca. Licencjonowany przewodnik oszczędza czas, opowiada o kulturze, załatwia bilety i dostosowuje trasę do pogody.',
    },
    {
      q: 'Kiedy jest najlepszy czas na safari w Yali?',
      a: 'Blok 1 w Yali jest otwarty przez cały rok; w suchych miesiącach (od lutego do lipca) łatwiej wypatrzyć lamparty, bo zwierzęta gromadzą się przy wodzie. Wybieraj poranne safari dla chłodu i lepszego światła.',
    },
    {
      q: 'Czy wycieczki są odpowiednie dla rodzin z dziećmi?',
      a: 'Jak najbardziej. Krótsze przejazdy, baseny, sierocińce słoni, wylęgarnie żółwi i plaże zajmują dzieci. Planujemy wycieczki rodzinne w elastycznym tempie i z restauracjami przyjaznymi dzieciom.',
    },
    {
      q: 'Czy potrzebuję wizy na Sri Lankę?',
      a: 'Polacy potrzebują ETA przed lotem, składanej wyłącznie na eta.gov.lk. Od 25 maja 2026 turystyczna ETA jest bezpłatna na 30 dni (podwójny wjazd). Wniosek i tak trzeba złożyć z wyprzedzeniem.',
      links: [{ pageId: 'guideVisa', label: 'Wiza i ETA' }],
    },
    {
      q: 'Ile trwa lot z Warszawy na Sri Lankę?',
      a: 'Zwykle od 10 do 13 godzin w powietrzu plus przesiadka (Dubaj, Doha, Abu Zabi lub Stambuł). Nie sprzedajemy biletów; dopasowujemy pierwszą noc do realnego lądowania na CMB.',
      links: [{ pageId: 'marketPoland', label: 'Wakacje z Polski' }],
    },
    {
      q: 'Jaka jest pogoda i co zobaczyć na Sri Lance?',
      a: 'Na zachód i południe najlepiej jechać od grudnia do kwietnia, a na wschód od maja do września. Na pierwszą wycieczkę polecamy Sigiriyę, Kandy, pociąg do Elli, safari w Yali lub Udawalawe oraz plażę w Bentocie lub Mirissie.',
      links: [{ pageId: 'guideBestTime', label: 'Pogoda na Sri Lance' }],
    },
    {
      q: 'Czy można dopasować podróż poślubną lub wyjazd luksusowy?',
      a: 'Każda trasa Sundown Tours jest na miarę. Organizujemy butikowe hotele, prywatne kolacje, zabiegi spa i specjalne niespodzianki na podróże poślubne i wyjazdy luksusowe.',
    },
    {
      q: 'Jak zarezerwować prywatną wycieczkę w Sundown Tours?',
      a: 'Przejrzyj nasze wycieczki, wybierz długość i wyślij zapytanie przez formularz kontaktowy lub WhatsApp. Odpowiadamy w ciągu 24 godzin z propozycją na miarę i przejrzystymi cenami.',
      links: [{ pageId: 'contact', label: 'Kontakt' }],
    },
  ],
};

const ru: HomeSeoContent = {
  tag: 'ПУТЕВОДИТЕЛЬ',
  title: 'Туры по Шри Ланке: маршруты, погода, виза и поездки с водителем',
  subtitle:
    'Sundown Tours организует частные поездки по Шри Ланке с 1992 года. Помогаем спланировать маршрут, поездки с водителем, сафари и отдых на побережье.',
  tocLabel: 'На этой странице',
  seeAlsoLabel: 'Смотрите также',
  toc: [
    { label: 'Почему Шри Ланка', anchor: 'why-sri-lanka' },
    { label: 'Когда ехать', anchor: 'best-time' },
    { label: 'Частные туры', anchor: 'chauffeur-tours' },
    { label: 'Наши туры', anchor: 'tour-packages' },
    { label: 'Сафари', anchor: 'wildlife-safaris' },
    { label: 'Культурный треугольник', anchor: 'cultural-triangle' },
    { label: 'Чайный край', anchor: 'tea-country' },
    { label: 'Пляжи', anchor: 'beaches' },
    { label: 'С семьёй', anchor: 'family-tours' },
    { label: 'Медовый месяц', anchor: 'honeymoon' },
    { label: 'Почему мы', anchor: 'why-choose-us' },
    { label: 'FAQ', anchor: 'faq-heading' },
  ],
  sections: [
    {
      anchor: 'why-sri-lanka',
      heading: 'Почему стоит поехать на Шри Ланку?',
      intro: [
        'Шри Ланка расположена в Индийском океане к югу от Индии. За одну поездку здесь можно увидеть Сигирию и Канди, проехать на поезде через чайные плантации, отправиться на сафари и отдохнуть у моря.',
        'Остров удобно исследовать на частном автомобиле с водителем. Маршрут от семи до четырнадцати дней обычно сочетает культурные места, горный регион, национальные парки и южное побережье. Местное время: UTC+5:30.',
        'Шри Ланка также отличается прекрасным соотношением цены и качества. Бутиковые отели, отличная кухня и природа мирового класса доступны по ценам, подходящим и для среднего сегмента, и для <strong>люксовых туров по Шри Ланке</strong>, а тёплое гостеприимство создаёт ощущение желанного гостя с первых минут.',
      ],
      subsections: [{ heading: 'Чем Шри Ланка отличается от других направлений Азии?' }],
      cards: [
        { icon: 'fa-landmark', text: 'Восемь объектов ЮНЕСКО, включая Сигирию, Канди и форт Галле.' },
        { icon: 'fa-globe', text: 'Поездки круглый год: при двух муссонах всегда есть солнечное побережье.' },
        { icon: 'fa-route', text: 'Компактный остров: большинство мест в пределах от трёх до пяти часов езды.' },
        { icon: 'fa-paw', text: 'Исключительная природа: слоны, леопарды, синие киты и тропические птицы.' },
        { icon: 'fa-utensils', text: 'Аутентичная кухня: специи, кокос, морепродукты и горные овощи.' },
        { icon: 'fa-car', text: 'Частные туры с личным водителем и гидом, без переполненных автобусов.' },
      ],
      cardCols: 2,
      seeAlso: [
        { pageId: 'destinations', label: 'Гид по направлениям' },
        { pageId: 'tours', label: 'Наши туры по Шри Ланке' },
        { pageId: 'marketRussia', label: 'Туры на Шри Ланку из России' },
      ],
    },
    {
      anchor: 'best-time',
      heading: 'Когда лучше ехать на Шри Ланку',
      intro: [
        'Шри Ланку можно посещать круглый год, но погода зависит от побережья и сезона муссонов. На юге и западе обычно суше с декабря по апрель, а на востоке с мая по сентябрь.',
      ],
      cards: [
        { icon: 'fa-umbrella-beach', title: 'Запад и юг', meta: 'С ноября по апрель', text: 'Высокий сезон для зимнего солнца. Коломбо, Галле, Мирисса, Бентота и Хиккадува: спокойное море и солнце.' },
        { icon: 'fa-water', title: 'Восточное побережье', meta: 'С мая по сентябрь', text: 'Тринкомали, Пасикуда и Аругам Бэй радуют лучшей погодой, пока в других районах идёт сезон дождей.' },
        { icon: 'fa-mountain', title: 'Горы', meta: 'Круглый год', text: 'Канди, Элла, Нувара Элия, Сигирия и Дамбулла доступны круглый год, с ясными утрами.' },
      ],
      cardCols: 3,
      subsections: [
        {
          heading: 'Запад и юг (с ноября по апрель)',
          paras: [
            'Высокий сезон для тех, кто бежит от зимы. Южное побережье идеально для пляжей, наблюдения за китами и сочетания поездки в Галле с природой юга. Большинство туров на 7 и 10 дней приходятся на этот период.',
          ],
        },
        {
          heading: 'Восточное побережье (с мая по сентябрь)',
          paras: [
            'Пока в Коломбо и Галле идёт сезон дождей, восточное побережье радует лучшей погодой. Семьи с летними каникулами в июле и августе часто продлевают здесь пляжный отдых.',
          ],
        },
        {
          heading: 'Горы и культурный треугольник',
          paras: [
            'Канди, Элла, Нувара Элия, Сигирия и Дамбулла хороши круглый год. Утро обычно ясное для подъёма на Сигирию; короткие дневные дожди редко мешают.',
          ],
        },
      ],
      seeAlso: [
        { pageId: 'guideBestTime', label: 'Когда ехать' },
        { pageId: 'guideBeaches', label: 'Пляжи' },
        { pageId: 'galleDay', label: 'Тур в Галле' },
      ],
    },
    {
      anchor: 'chauffeur-tours',
      heading: 'Частные туры с водителем и гидом',
      intro: [
        '<strong>Водитель и гид на Шри Ланке</strong> в одном лице: это ваш ежедневный организатор, переводчик культуры и опора на незнакомых дорогах. Каждый частный тур Sundown Tours включает лицензированного опытного водителя и гида, который ясно говорит на английском (другие языки по запросу).',
        'Европейские путешественники ценят комфорт кондиционера, гибкое время выезда и свободу остановиться ради фото, чайной плантации или храма. Вы не связаны групповым графиком.',
      ],
      subsections: [{ heading: 'Что входит в частный тур с водителем?' }],
      list: [
        'Отдельный автомобиль и лицензированный водитель и гид на весь маршрут',
        'Трансферы из аэропорта Коломбо (CMB) или региональных аэропортов',
        'Топливо, парковка и проживание водителя, всё прозрачно рассчитано заранее',
        'Знание дорог, достопримечательностей, ресторанов и сезонных условий',
        'Помощь с заселением, джипами для сафари и билетами на поезд',
        'Гибкий график дня: темп задаёте вы',
      ],
      seeAlso: [
        { pageId: 'about', label: 'О Sundown Tours' },
        { pageId: 'services', label: 'Наши услуги' },
      ],
    },
    {
      anchor: 'tour-packages',
      heading: 'Туры по Шри Ланке на любую продолжительность',
      intro: [
        'Оптимальная длина <strong>тура по Шри Ланке</strong> зависит от того, насколько глубоко вы хотите узнать остров. Короткие маршруты подходят для повторных визитов или пляжного отдыха; длинные сочетают культуру, природу и релакс без спешки. Любой тур можно адаптировать.',
      ],
      cards: [
        { icon: 'fa-clock', title: 'Короткие туры', meta: 'От 4 до 6 дней', text: 'Сфокусированные маршруты: Сигирия, Канди, Элла и Яла.', linkPageId: 'tour4', linkLabel: 'Тур на 4 дня' },
        { icon: 'fa-calendar-alt', title: 'Неделя', meta: 'От 7 до 8 дней', text: 'Самый популярный вариант: культурный треугольник, чайный край, сафари в Вилпатту и Яле, пляжи.', linkPageId: 'tour7', linkLabel: 'Тур на 7 дней' },
        { icon: 'fa-calendar-alt', title: 'Большие туры', meta: 'Более 10 дней', text: 'Наследие центра севера, несколько сафари, треккинг и спокойные дни на пляже.', linkPageId: 'tour10', linkLabel: 'Тур на 10 дней' },
      ],
      cardCols: 3,
      subsections: [
        {
          heading: 'Короткие туры (от 4 до 6 дней)',
          paras: [
            'Идеальны как продолжение или для целевой поездки. Тур на 4 дня охватывает Сигирию, Канди, Эллу и Ялу; на 5 дней добавляет время на храмы и живописный поезд; семьи часто предпочитают более спокойный темп тура на 6 дней.',
          ],
        },
        {
          heading: 'Неделя (от 7 до 8 дней)',
          paras: [
            'Тур на 7 дней самый популярный у тех, у кого неделя отпуска: он сочетает культуру, чайный край, сафари в Вилпатту и Яле и пляжи. Тур на 8 дней добавляет Хиккадуву и больше времени на пляже.',
          ],
        },
        {
          heading: 'Большие туры (более 10 дней)',
          paras: [
            'Тур на 10 дней позволяет увидеть памятники центра севера, несколько сафари, горный треккинг и спокойные пляжные дни. Популярен у пар в медовый месяц и больших семей.',
          ],
        },
      ],
      seeAlso: [
        { pageId: 'tour5', label: 'Тур на 5 дней' },
        { pageId: 'tour6', label: 'Частный тур на 6 дней' },
        { pageId: 'tour8', label: 'Частный тур на 8 дней' },
        { pageId: 'tours', label: 'Все туры' },
      ],
    },
    {
      anchor: 'wildlife-safaris',
      heading: 'Сафари и национальный парк Яла',
      intro: [
        '<strong>Сафари на Шри Ланке</strong> становится ярким моментом для любителей природы. Парки компактны по сравнению с африканскими заповедниками, поэтому леопардов, ленивых медведей, слонов, крокодилов и сотни птиц можно увидеть за полдня на джипе.',
      ],
      subsections: [
        {
          heading: 'Сафари в Яле: царство леопардов',
          paras: [
            'Блок 1 парка Яла обладает одной из самых высоких в мире плотностей леопардов. Утренние выезды дают лучший свет и активность животных. Наш тур Элла и Яла сочетает горные пейзажи и сафари, и его особенно любят фотографы природы.',
          ],
        },
        {
          heading: 'Другие известные парки для сафари',
          list: [
            '<strong>Удавалаве</strong>: большие стада слонов, идеально для семей',
            '<strong>Вилпатту</strong>: более тихая территория леопардов, входит в тур на 7 дней',
            '<strong>Миннерия и Каудулла</strong>: сезонные скопления слонов (с июля по октябрь)',
            '<strong>Бундала</strong>: птицы заболоченных угодий и перелётные виды',
          ],
        },
      ],
      seeAlso: [
        { pageId: 'tour2ey', label: 'Тур на 2 дня Элла и Яла' },
        { pageId: 'tours', label: 'Туры с сафари' },
      ],
    },
    {
      anchor: 'destinations-cards',
      eyebrow: 'НАПРАВЛЕНИЯ',
      heading: 'Популярные места Шри Ланки',
      cards: [
        { icon: 'fa-landmark', title: 'Сигирия', text: 'Самая известная скальная крепость, 200 м над равниной.', linkPageId: 'sigiriyaDay', linkLabel: 'Тур в Сигирию' },
        { icon: 'fa-place-of-worship', title: 'Канди', text: 'Последняя королевская столица и Храм Зуба Будды.', linkPageId: 'kandyDay', linkLabel: 'Тур в Канди' },
        { icon: 'fa-train', title: 'Элла', text: 'Сердце гор: треккинг, кафе и мост Nine Arch Bridge.', linkPageId: 'ellaDay', linkLabel: 'Тур в Эллу' },
        { icon: 'fa-ship', title: 'Галле', text: 'Голландский форт ЮНЕСКО и стены на закате.', linkPageId: 'galleDay', linkLabel: 'Тур в Галле' },
      ],
      cardCols: 4,
    },
    {
      anchor: 'cultural-triangle',
      heading: 'Культурный треугольник: Сигирия, Канди и древние столицы',
      intro: [
        'Культурный треугольник: историческое сердце Шри Ланки и обязательный пункт первой поездки. Между Канди, Анурадхапурой и Полоннарувой вы найдёте скальные крепости, пещерные храмы, королевские дворцы и живые буддийские традиции возрастом более двух тысячелетий.',
      ],
      subsections: [
        {
          heading: 'Скальная крепость Сигирия',
          paras: [
            'Сигирия возвышается на 200 м над равниной и является самым узнаваемым символом страны. Поднимайтесь ранним прохладным утром ради фресок, зеркальной стены и вида на джунгли с вершины. Закат над Сигирией лучше всего смотреть с горы Пидурангала.',
          ],
        },
        {
          heading: 'Канди и Храм Зуба Будды',
          paras: [
            'Канди, последняя королевская столица, стоит у озера в окружении холмов. Храм Зуба Будды остаётся живым местом паломничества с ежедневными церемониями пуджа, часто в сочетании с ботаническим садом Перадении и танцевальным шоу.',
          ],
        },
        {
          heading: 'Анурадхапура и Полоннарува',
          paras: [
            'Эти древние города: огромные ступы, каменные скульптуры и руины монастырей. В длинных турах мы добавляем осмотр Полоннарувы на велосипеде, а это находка для любителей истории.',
          ],
        },
      ],
      seeAlso: [
        { pageId: 'sigiriyaDay', label: 'Тур в Сигирию' },
        { pageId: 'kandyDay', label: 'Тур в Канди' },
      ],
    },
    {
      anchor: 'tea-country',
      heading: 'Чайный край и горная станция Элла',
      intro: [
        'Горы Шри Ланки, исторический цейлонский чайный край, дарят прохладу, впечатляющие смотровые площадки и одну из красивейших железных дорог мира. Нувара Элия выглядит неожиданно как уголок Европы; Элла это центр треккинга, кафе и моста Nine Arch Bridge.',
        'Поезд из Канди в Эллу неизменно входит в число красивейших маршрутов мира. По возможности мы бронируем места и организуем частные трансферы, если расписание не совпадает с вашим планом.',
      ],
      seeAlso: [
        { pageId: 'ellaDay', label: 'Тур в Эллу' },
        { pageId: 'tour2ek', label: 'Тур на 2 дня Элла и Канди' },
      ],
    },
    {
      anchor: 'beaches',
      heading: 'Пляжи и южное побережье Шри Ланки',
      intro: [
        'После культуры и сафари большинство <strong>отпусков на Шри Ланке</strong> завершается на пляже. Южное побережье сочетает исторический форт Галле, сёрфинг в Велигаме и Мириссе, спокойное купание в Унаватуне и наблюдение за китами из Мириссы (с ноября по апрель).',
        'Форт Галле: окружённый стенами город ЮНЕСКО с голландской колониальной архитектурой. Хиккадува и Бентота предлагают курортные отели для <strong>люксовых туров</strong>; Тангалле и Мирисса подходят для более спокойного отдыха.',
      ],
      seeAlso: [
        { pageId: 'galleDay', label: 'Тур в форт Галле' },
        { pageId: 'testimonials', label: 'Читать отзывы' },
      ],
    },
    {
      anchor: 'luxury-tours',
      heading: 'Люксовые туры и отдых на заказ',
      intro: [
        '<strong>Люксовые туры по Шри Ланке</strong> строятся на приватности, просторе и продуманных впечатлениях: бутиковые виллы в горах, номера у моря в Галле, частные джипы для сафари и водители и гиды, которые предугадывают ваши пожелания.',
        'Мы создаём <strong>индивидуальный отдых</strong> с проверенными люксовыми партнёрами и прозрачными ценами, без скрытых комиссий и навязанных магазинов.',
      ],
      list: [
        'Отели 5 звёзд и бутиковые отели по лучшим доступным ценам',
        'Частные гиды по археологии, орнитологии или фотографии',
        'Люксовый автопарк с просторными внедорожниками и минивэнами для семей',
        'Организация особых событий: годовщины, предложения руки и сердца',
      ],
    },
    {
      anchor: 'family-tours',
      heading: 'Семейные туры по Шри Ланке',
      intro: [
        'Шри Ланка исключительно удобна для семей. Расстояния разумны, в отелях есть смежные номера и бассейны, а дети обожают приюты слонов, черепашьи питомники, сады специй и пляжи. Наши <strong>семейные туры</strong> включают дни отдыха и более короткие переезды.',
        'Семьям из Европы с детьми школьного возраста мы рекомендуем от семи до десяти дней; типичный маршрут сочетает Сигирию, сафари на джипе, поезд из Канди в Эллу и от двух до трёх дней на пляже.',
      ],
      seeAlso: [
        { pageId: 'tours', label: 'Туры для семей' },
        { pageId: 'guides', label: 'Путеводители по Шри Ланке' },
      ],
    },
    {
      anchor: 'honeymoon',
      heading: 'Медовый месяц и романтические поездки на Шри Ланку',
      intro: [
        'Для пар из России и всей Европы <strong>медовый месяц на Шри Ланке</strong> сочетает приключение и уединение: рассвет на Сигирии, ужин при свечах в бунгало на чайной плантации, катамаран у южного побережья и вилла с бассейном у океана.',
        'По запросу мы организуем цветы, праздничные торты, спа для двоих и фотосессии. Маршруты медового месяца обычно длятся от восьми до четырнадцати дней в спокойном темпе.',
      ],
      seeAlso: [{ pageId: 'tour7', label: 'Идея медового месяца на 7 дней' }],
    },
    {
      anchor: 'why-choose-us',
      eyebrow: 'ПОЧЕМУ МЫ',
      heading: 'Надёжные местные эксперты с 1992 года',
      cards: [
        { icon: 'fa-clock', title: 'С 1992 года', text: 'Более трёх десятилетий надёжного сервиса для путешественников со всего мира.' },
        { icon: 'fa-user', title: 'Лицензированные гиды', text: 'Лицензированные водители и гиды с глубоким знанием региона.' },
        { icon: 'fa-heart', title: 'Довольные путешественники', text: 'Тысячи довольных путешественников со всей Европы.' },
        { icon: 'fa-map-marker-alt', title: 'На заказ', text: 'Каждый маршрут индивидуален, без шаблонных автобусных туров.' },
      ],
      cardCols: 4,
      seeAlso: [
        { pageId: 'contact', label: 'Связаться с командой' },
        { pageId: 'about', label: 'Наша история' },
      ],
    },
    {
      anchor: 'europe-travellers',
      heading: 'Планирование поездки на Шри Ланку из Европы',
      intro: [
        'Рейсы с пересадкой связывают Коломбо с Москвой и многими другими городами Европы. Большинство европейских путешественников прилетают ночью и начинают тур на следующее утро, а водитель встречает вас в аэропорту Бандаранаике (CMB).',
      ],
      subsections: [
        {
          heading: 'Полезные советы для поездки на Шри Ланку',
          list: [
            'Лёгкая дышащая одежда плюс слой для прохладного горного утра',
            'В буддийских храмах снимайте обувь и прикрывайте плечи и колени',
            'В высокий сезон заранее бронируйте Сигирию и сафари в Яле',
            'Попробуйте хопперы, котту роти и свежее рыбное карри',
            'Возьмите солнцезащитный крем и репеллент для сафари и вечеров',
            'Держите копии паспорта и разрешения ETA',
          ],
        },
        {
          heading: 'Виза (ETA) для граждан России и Европы',
          paras: [
            'Гражданам России нужна электронная авторизация ETA до прилёта, её оформляют на eta.gov.lk. С 25 мая 2026 туристическая ETA бесплатна, действует 30 дней и даёт право на двойной въезд. Сохраните подтверждение и номер заявки. Детям нужна собственная ETA.',
          ],
        },
        {
          heading: 'Безопасна ли Шри Ланка для туристов?',
          paras: [
            'Шри Ланка в целом безопасна и гостеприимна; миллионы туристов посещают её ежегодно без происшествий. Поездка с надёжным водителем и гидом от проверенного оператора избавляет от большинства хлопот с транспортом, ценами и маршрутом.',
          ],
        },
      ],
      seeAlso: [
        { pageId: 'guides', label: 'Путеводители по Шри Ланке' },
        { pageId: 'guidePrivateDriver', label: 'Авто с водителем' },
        { pageId: 'marketRussia', label: 'Из России' },
      ],
    },
  ],
  faqEyebrow: 'FAQ',
  faqHeading: 'Частые вопросы о турах по Шри Ланке',
  faqs: [
    {
      q: 'Сколько дней нужно для тура по Шри Ланке?',
      a: 'От семи до десяти дней подходит большинству впервые приезжающих европейцев. Тур на 7 дней охватывает культуру, горы, сафари и пляжи; четырнадцать дней позволяют север, восток и люксовый юг без спешки.',
    },
    {
      q: 'В чём разница между групповым и частным туром?',
      a: 'Частный тур даёт вам отдельный автомобиль и водителя и гида, а вы выбираете время, остановки и отели. Автобусные туры следуют фиксированному графику. Sundown Tours занимается исключительно частными турами на заказ.',
    },
    {
      q: 'Стоит ли брать водителя и гида на Шри Ланке?',
      a: 'Да. Состояние дорог, неотмеченные повороты и плотное движение делают самостоятельное вождение стрессовым. Лицензированный гид экономит время, рассказывает о культуре, занимается билетами и корректирует маршрут при смене погоды.',
    },
    {
      q: 'Когда лучшее время для сафари в Яле?',
      a: 'Блок 1 в Яле открыт круглый год; в сухие месяцы (с февраля по июль) леопардов проще заметить, так как животные собираются у воды. Выбирайте утренние сафари ради прохлады и лучшего света.',
    },
    {
      q: 'Подходят ли туры для семей с детьми?',
      a: 'Безусловно. Более короткие переезды, бассейны, приюты слонов, черепашьи питомники и пляжи увлекают детей. Мы планируем семейные туры в гибком темпе и с подходящими ресторанами.',
    },
    {
      q: 'Нужна ли виза на Шри Ланку?',
      a: 'Гражданам России нужна ETA до рейса, оформляется только на eta.gov.lk. С 25 мая 2026 туристическая ETA бесплатна на 30 дней (двойной въезд) для 40 стран, включая Россию. Заявку всё равно нужно подать заранее.',
      links: [{ pageId: 'guideVisa', label: 'Виза и ETA' }],
    },
    {
      q: 'Сколько лететь из Москвы на Шри Ланку?',
      a: 'Перелёт обычно занимает от 8 до 12 часов без учёта пересадки. Мы учитываем время прибытия в аэропорт Коломбо при планировании трансфера и первой ночи.',
      links: [{ pageId: 'marketRussia', label: 'Туры из России' }],
    },
    {
      q: 'Это аренда машины или турпакет с гидом?',
      a: 'Это частный тур с лицензированным водителем и гидом и автомобилем, а не самостоятельное вождение. Мы встречаем вас в аэропорту, возим на осмотры, сафари и на пляж, а отели на западном побережье можем включить в маршрут.',
      links: [{ pageId: 'guidePrivateDriver', label: 'Авто с водителем' }],
    },
    {
      q: 'Что посмотреть и какие пляжи выбрать?',
      a: 'Сигирия (Львиная скала), Канди, поезд до Эллы, сафари в Яле, затем пляжи Хиккадувы, Унаватуны, Мириссы или Бентоты в зависимости от сезона.',
      links: [{ pageId: 'guideBeaches', label: 'Пляжи' }],
    },
    {
      q: 'Какое время и валюта используются на Шри Ланке?',
      a: 'Местное время UTC+5:30 без сезонного перевода часов. Официальная валюта: ланкийская рупия (LKR); актуальный курс можно проверить в банке перед поездкой.',
      links: [{ pageId: 'guideBudget', label: 'Бюджет и деньги' }],
    },
    {
      q: 'Можно ли составить индивидуальный медовый месяц или люксовый тур?',
      a: 'Каждый маршрут Sundown Tours создаётся на заказ. Мы организуем бутиковые отели, приватные ужины, процедуры в спа и особые сюрпризы для медового месяца и люксового отдыха.',
    },
    {
      q: 'Как забронировать частный тур в Sundown Tours?',
      a: 'Выберите тур и продолжительность и отправьте запрос через форму обратной связи или WhatsApp. Мы ответим в течение 24 часов с индивидуальным предложением и прозрачными ценами.',
      links: [{ pageId: 'contact', label: 'Связаться с нами' }],
    },
  ],
};

const nl: HomeSeoContent = {
  tag: 'REISGIDS',
  title: 'Privé rondreis Sri Lanka met chauffeur en vakantie op maat',
  subtitle:
    'Zo plant u een rondreis door Sri Lanka: privé rondreizen, dagtrips, safari’s, luxe rondreizen en vakantiepakketten voor reizigers uit Nederland en België, georganiseerd door lokale experts sinds 1992.',
  tocLabel: 'Op deze pagina',
  seeAlsoLabel: 'Zie ook',
  toc: [
    { label: 'Waarom Sri Lanka', anchor: 'why-sri-lanka' },
    { label: 'Beste reistijd', anchor: 'best-time' },
    { label: 'Privé rondreizen', anchor: 'chauffeur-tours' },
    { label: 'Rondreispakketten', anchor: 'tour-packages' },
    { label: 'Safari’s', anchor: 'wildlife-safaris' },
    { label: 'Mooiste plekken', anchor: 'destinations-cards' },
    { label: 'Culturele Driehoek', anchor: 'cultural-triangle' },
    { label: 'Theeland', anchor: 'tea-country' },
    { label: 'Stranden', anchor: 'beaches' },
    { label: 'Gezinsvakantie', anchor: 'family-tours' },
    { label: 'Huwelijksreis', anchor: 'honeymoon' },
    { label: 'Waarom wij', anchor: 'why-choose-us' },
    { label: 'FAQ', anchor: 'faq-heading' },
  ],
  sections: [
    {
      anchor: 'why-sri-lanka',
      heading: 'Waarom naar Sri Lanka?',
      intro: [
        'Sri Lanka is een van de meest lonende eilandbestemmingen van Azië voor Nederlandse en Belgische reizigers die afwisseling zoeken zonder lange binnenlandse vluchten. Tijdens één <strong>vakantie op Sri Lanka</strong> beklimt u bij zonsopgang <strong>Sigiriya</strong> (Leeuwenrots), bezoekt u <strong>Kandy</strong>, reist u met de <strong>trein van Kandy naar Ella</strong>, maakt u een <strong>safari op Sri Lanka</strong> en sluit u af op een strand aan de zuidkust.',
        'Omdat het eiland compact is, omvat een goed geplande <strong>privé rondreis door Sri Lanka</strong> in zeven tot veertien dagen de Culturele Driehoek, het heuvelland, de nationale parken en de zuidkust, in een rustig tempo dat nooit gehaast en altijd flexibel is.',
        'Sri Lanka biedt ook veel waar voor uw geld. Boetiekhotels, uitstekend eten en wildlife van wereldklasse zijn beschikbaar tegen prijzen die passen bij zowel middenklasse reizen als <strong>luxe rondreizen door Sri Lanka</strong>, en de warme gastvrijheid zorgt ervoor dat u zich vanaf de landing welkom voelt.',
      ],
      subsections: [
        {
          heading: 'Wat maakt Sri Lanka anders dan andere bestemmingen in Azië?',
        },
      ],
      cards: [
        { icon: 'fa-landmark', text: 'Acht UNESCO Werelderfgoedlocaties, waaronder Sigiriya, Kandy en Fort Galle.' },
        { icon: 'fa-globe', text: 'Het hele jaar door te bezoeken: met twee moessons is er altijd een zonnige kust.' },
        { icon: 'fa-route', text: 'Compact formaat: de meeste hoogtepunten liggen op drie tot vijf uur rijden.' },
        { icon: 'fa-paw', text: 'Uitzonderlijke wildlife, van olifanten en luipaarden tot blauwe vinvissen en tropische vogels.' },
        { icon: 'fa-utensils', text: 'Authentieke keuken met kruiden, kokos, zeevruchten en groenten uit het heuvelland.' },
        { icon: 'fa-car', text: 'Privé rondreizen met een eigen chauffeurgids, zonder volle groepsbussen.' },
      ],
      cardCols: 2,
      seeAlso: [
        { pageId: 'destinations', label: 'Bestemmingengids Sri Lanka' },
        { pageId: 'tours', label: 'Rondreizen door Sri Lanka' },
        { pageId: 'guidePrivateDriver', label: 'Privéchauffeur op Sri Lanka' },
      ],
    },
    {
      anchor: 'best-time',
      heading: 'Beste reistijd voor Sri Lanka',
      intro: [
        'Sri Lanka is het hele jaar te bezoeken. Omdat twee moessons verschillende kusten op verschillende momenten raken, is er bijna altijd een regio met uitstekend weer. De kunst is uw route af te stemmen op de juiste kust voor uw reisdata.',
      ],
      cards: [
        { icon: 'fa-umbrella-beach', title: 'West en zuidkust', meta: 'November tot april', text: 'Hoogseizoen voor wie de winter ontvlucht. Colombo, Galle, Mirissa, Bentota en Hikkaduwa hebben rustige zee en zonnige dagen.' },
        { icon: 'fa-water', title: 'Oostkust', meta: 'Mei tot september', text: 'Trincomalee, Pasikudah en Arugam Bay hebben dan hun beste weer, terwijl de zuidwestmoesson elders regen brengt.' },
        { icon: 'fa-mountain', title: 'Heuvelland', meta: 'Het hele jaar', text: 'Kandy, Ella, Nuwara Eliya, Sigiriya en Dambulla kunt u het hele jaar bezoeken, met heldere ochtenden voor bezienswaardigheden.' },
      ],
      cardCols: 3,
      subsections: [
        {
          heading: 'West en zuidkust (november tot april)',
          paras: [
            'Dit is het hoogseizoen voor wintersonreizigers. De zuidkust is ideaal voor een strandverblijf, walvissen kijken en een dagtrip naar Galle in combinatie met wildlife in het zuiden. De meeste rondreizen van 7 en 10 dagen vallen in deze periode, omdat zo de Culturele Driehoek, het heuvelland, Yala en de zuidkust in één logische lus samenkomen.',
          ],
        },
        {
          heading: 'Oostkust (mei tot september)',
          paras: [
            'Terwijl de zuidwestmoesson regen brengt naar Colombo en Galle, heeft de oostkust het beste weer. Gezinnen met schoolvakanties in juli en augustus voegen vaak een strandverlenging aan de oostkust toe.',
          ],
        },
        {
          heading: 'Heuvelland en Culturele Driehoek',
          paras: [
            'Kandy, Ella, Nuwara Eliya, Sigiriya en Dambulla werken het hele jaar. De ochtenden zijn meestal helder om Sigiriya te beklimmen; korte regenbuien in de middag verstoren een dag vol bezienswaardigheden zelden.',
          ],
        },
      ],
      seeAlso: [
        { pageId: 'galleDay', label: 'Dagtrip naar Galle' },
        { pageId: 'ellaDay', label: 'Dagtrip naar Ella' },
        { pageId: 'kandyDay', label: 'Dagtrip naar Kandy' },
      ],
    },
    {
      anchor: 'chauffeur-tours',
      heading: 'Privéchauffeur en chauffeurgids voor rondreizen op Sri Lanka',
      intro: [
        'Een <strong>privéchauffeur op Sri Lanka</strong> is meer dan een taxi. Wie een chauffeur op Sri Lanka zoekt, heeft meestal een erkende chauffeurgids nodig: dagplanner, cultureel tolk en vangnet op onbekende wegen. Elke privé rondreis van Sundown Tours omvat een ervaren chauffeurgids die duidelijk Engels spreekt (andere talen op aanvraag).',
        'Europese reizigers waarderen het comfort van airco, flexibele vertrektijden en de vrijheid om te stoppen voor een foto, een theeplantage of een spontaan tempelbezoek. U zit nooit vast aan een groepsprogramma.',
      ],
      subsections: [{ heading: 'Wat is inbegrepen bij een privé rondreis met chauffeur?' }],
      list: [
        'Eigen voertuig en erkende chauffeurgids voor de hele route',
        'Ophalen en terugbrengen bij de luchthaven van Colombo (CMB) of andere luchthavens',
        'Brandstof, parkeren en verblijf van de chauffeur, alles vooraf duidelijk geprijsd',
        'Kennis van wegen, bezienswaardigheden, restaurants en seizoensomstandigheden',
        'Hulp bij het inchecken in hotels, safarijeeps en treintickets',
        'Een flexibel dagprogramma, zodat u het tempo bepaalt',
      ],
      seeAlso: [
        { pageId: 'about', label: 'Over Sundown Tours' },
        { pageId: 'services', label: 'Onze reisdiensten op Sri Lanka' },
      ],
    },
    {
      anchor: 'tour-packages',
      heading: 'Rondreizen door Sri Lanka van 4 tot 10 dagen',
      intro: [
        'De juiste lengte voor uw <strong>rondreis door Sri Lanka</strong> hangt af van hoe diep u het eiland wilt verkennen. Dagtrips passen bij een krap schema, terwijl langere rondreizen cultuur, wildlife en strandtijd combineren zonder haast. Elke rondreis is een privé rondreis met gids, geen grote groepsbus.',
      ],
      cards: [
        { icon: 'fa-clock', title: 'Korte privé rondreizen', meta: '4 tot 6 dagen', text: 'Compacte routes langs Sigiriya, Kandy, Ella en Yala.', linkPageId: 'tour4', linkLabel: 'Rondreis van 4 dagen' },
        { icon: 'fa-calendar-alt', title: 'Rondreizen van een week', meta: '7 tot 8 dagen', text: 'Onze populairste keuze: Culturele Driehoek, theeland, safari in Wilpattu en Yala en stranden aan de zuidkust.', linkPageId: 'tour7', linkLabel: 'Rondreis van 7 dagen' },
        { icon: 'fa-calendar-alt', title: 'Uitgebreide eilandrondreizen', meta: 'Meer dan 10 dagen', text: 'Oude steden in de noordelijke laagvlakte, meerdere safari’s, wandelingen in het heuvelland en rustige strandtijd.', linkPageId: 'tour10', linkLabel: 'Rondreis van 10 dagen' },
      ],
      cardCols: 3,
      subsections: [
        {
          heading: 'Korte privé rondreizen (4 tot 6 dagen)',
          paras: [
            'Ideaal voor een korte trip of een gerichte reis. De rondreis van 4 dagen omvat Sigiriya, Kandy, Ella en Yala in een compacte lus; die van 5 dagen voegt tijd toe voor tempels en een mooi treintraject; gezinnen kiezen vaak voor het rustiger tempo van de privé rondreis van 6 dagen.',
          ],
        },
        {
          heading: 'Rondreizen van een week (7 tot 8 dagen)',
          paras: [
            'De rondreis van 7 dagen is onze populairste keuze voor eerste bezoekers met een week vakantie, met een mix van cultuur, theeland, safari en stranden. De privé rondreis van 8 dagen voegt meer safaritijd en extra nachten aan de zuidkust toe.',
          ],
        },
        {
          heading: 'Uitgebreide eilandrondreizen (meer dan 10 dagen)',
          paras: [
            'Een rondreis van 10 dagen biedt tijd voor de oude steden in de noordelijke laagvlakte, meerdere safari’s, wandelingen in het heuvelland en rustige strandtijd. Ze is populair bij huwelijksreizigers en bij gezinnen met drie generaties.',
          ],
        },
      ],
      seeAlso: [
        { pageId: 'tour5', label: 'Rondreis van 5 dagen' },
        { pageId: 'tour6', label: 'Privé rondreis van 6 dagen' },
        { pageId: 'tour8', label: 'Privé rondreis van 8 dagen' },
        { pageId: 'tours', label: 'Alle rondreizen door Sri Lanka' },
      ],
    },
    {
      anchor: 'wildlife-safaris',
      heading: 'Safari’s en wildlifeparken op Sri Lanka',
      intro: [
        '<strong>Safari’s op Sri Lanka</strong> zijn een hoogtepunt voor natuurliefhebbers. De nationale parken van het eiland zijn compact vergeleken met Afrikaanse reservaten, dus u ziet luipaarden, lippenberen, olifanten, krokodillen en honderden vogelsoorten al tijdens een jeepsafari van een halve dag.',
      ],
      subsections: [
        {
          heading: 'Safari in Yala: luipaardenland',
          paras: [
            'Nationaal Park Yala (Blok 1) heeft een van de hoogste luipaarddichtheden ter wereld. Ritten in de ochtend bieden het beste licht en de meeste dierenactiviteit. Onze rondreis naar Ella en Yala combineert uitzicht op het heuvelland met een safari en is geliefd bij natuurfotografen.',
          ],
        },
        {
          heading: 'Andere bekende safariparken',
          list: [
            '<strong>Udawalawe</strong>: betrouwbare olifantenkuddes, ideaal voor gezinnen met kinderen',
            '<strong>Nationaal Park Wilpattu</strong>: rustiger luipaardgebied, onderdeel van onze route van 7 dagen',
            '<strong>Minneriya en Kaudulla</strong>: seizoensgebonden olifantenbijeenkomsten (juli tot oktober)',
            '<strong>Madu River</strong>: bootsafari door de mangroven bij Balapitiya en Bentota',
            '<strong>Bundala</strong>: wetlands en trekvogels voor fanatieke vogelaars',
          ],
        },
      ],
      seeAlso: [
        { pageId: 'destYala', label: 'Safari in Nationaal Park Yala' },
        { pageId: 'guideSafari', label: 'Safarigids Sri Lanka' },
        { pageId: 'tour2ey', label: 'Rondreis van 2 dagen Ella en Yala' },
      ],
    },
    {
      anchor: 'destinations-cards',
      eyebrow: 'MOOIE PLEKKEN',
      heading: 'Wat te doen op Sri Lanka: topplekken op een privé rondreis',
      intro: [
        'Dit zijn de topplekken op Sri Lanka die bijna elke eerste privé rondreis omvat. Elke bestemmingspagina hieronder legt uit hoe u de plek bezoekt met een chauffeurgids, niet met een volle bus.',
      ],
      cards: [
        { icon: 'fa-landmark', title: 'Rotsfort Sigiriya', text: 'Rotsfort op de UNESCO Werelderfgoedlijst en een van de mooiste plekken van Sri Lanka. Beklim het bij zonsopgang tijdens een privé dagtrip.', linkPageId: 'destSigiriya', linkLabel: 'Gids Sigiriya' },
        { icon: 'fa-place-of-worship', title: 'Tempel van de Tand in Kandy', text: 'Sri Dalada Maligawa, de tempel met de heilige tandrelikwie aan het Kandymeer, met dagelijkse ceremonies en de tuinen van Peradeniya vlakbij.', linkPageId: 'destKandy', linkLabel: 'Gids Tempel van de Tand' },
        { icon: 'fa-train', title: 'Ella en Nine Arch Bridge', text: 'Uitzicht over het heuvelland, de Nine Arch Bridge en de treinreis van Kandy naar Ella langs theeplantages.', linkPageId: 'destElla', linkLabel: 'Gids Ella en Nine Arch' },
        { icon: 'fa-paw', title: 'Safari in Nationaal Park Yala', text: 'De klassieke safari op Sri Lanka voor luipaarden, olifanten en vogels tijdens een jeeprit in de ochtend.', linkPageId: 'destYala', linkLabel: 'Gids Yala safari' },
        { icon: 'fa-ship', title: 'Fort Galle', text: 'Nederlandse vestingwallen uit de VOC tijd, vuurtoren en stranden aan de zuidkust na dagen vol cultuur en safari. Het fort staat op de UNESCO Werelderfgoedlijst.', linkPageId: 'destGalle', linkLabel: 'Gids Fort Galle' },
        { icon: 'fa-subway', title: 'Trein van Kandy naar Ella', text: 'De beroemdste treinreis van Sri Lanka, met gereserveerde plaatsen en een privéchauffeur die uw bagage vervoert.', linkPageId: 'guideTrainJourneys', linkLabel: 'Gids treinreis' },
      ],
      cardCols: 3,
      seeAlso: [
        { pageId: 'destinations', label: 'Alle reisbestemmingen op Sri Lanka' },
        { pageId: 'tours', label: 'Privé rondreizen door Sri Lanka' },
      ],
    },
    {
      anchor: 'cultural-triangle',
      heading: 'De Culturele Driehoek: Sigiriya, Kandy en oude hoofdsteden',
      intro: [
        'De Culturele Driehoek is het historische hart van Sri Lanka en onmisbaar bij een eerste bezoek. In de driehoek tussen Kandy, Anuradhapura en Polonnaruwa vindt u rotsvestingen, grottempels, koninklijke paleizen en levende boeddhistische tradities van meer dan tweeduizend jaar oud.',
      ],
      subsections: [
        {
          heading: 'Rotsfort Sigiriya',
          paras: [
            'Sigiriya (Leeuwenrots) rijst 200 meter boven de vlakte uit en is het bekendste baken van het eiland. Klim in de koele vroege ochtend voor de fresco’s, de poort met de leeuwenpoten, de watertuinen en het uitzicht vanaf de top. De nabije Pidurangala Rock is de beste plek om het fort bij zonsondergang te fotograferen.',
          ],
        },
        {
          heading: 'Kandy en de Tempel van de Tand',
          paras: [
            'Kandy, de laatste koninklijke hoofdstad, ligt aan het Kandymeer. De tempel van de heilige tandrelikwie is een levende bedevaartsplaats met dagelijkse puja ceremonies, vaak gecombineerd met een bezoek aan de tuinen van Peradeniya. Vanuit Kandy gaat de reis verder naar het zuiden met de trein van Kandy naar Ella.',
          ],
        },
        {
          heading: 'Anuradhapura en Polonnaruwa',
          paras: [
            'Deze oude steden hebben enorme stoepa’s, stenen beelden en kloosterruïnes. Op langere routes nemen wij een fietstocht door de oude stad Polonnaruwa op, een hoogtepunt voor reizigers die van geschiedenis houden. Mihintale past goed bij Anuradhapura.',
          ],
        },
      ],
      seeAlso: [
        { pageId: 'destSigiriya', label: 'Rotsfort Sigiriya' },
        { pageId: 'destKandy', label: 'Tempel van de Tand in Kandy' },
        { pageId: 'sigiriyaDay', label: 'Dagtrip naar Sigiriya' },
        { pageId: 'kandyDay', label: 'Dagtrip naar Kandy' },
      ],
    },
    {
      anchor: 'tea-country',
      heading: 'Theeland en het bergdorp Ella',
      intro: [
        'Het heuvelland rond Nuwara Eliya biedt koelere temperaturen, theeroutes en een van de mooiste treinreizen ter wereld. Ella is het centrum voor wandelingen, cafés en de Nine Arch Bridge.',
        'De trein van Kandy naar Ella, en het kortere traject van Nanu Oya naar Ella, behoort tot de mooiste spoorroutes ter wereld. Wij reserveren plaatsen waar mogelijk en regelen privétransfers wanneer de dienstregeling niet bij uw plan past.',
      ],
      seeAlso: [
        { pageId: 'destElla', label: 'Ella en Nine Arch Bridge' },
        { pageId: 'guideTrainJourneys', label: 'Treinreis van Kandy naar Ella' },
        { pageId: 'ellaDay', label: 'Dagtrip naar Ella' },
        { pageId: 'tour2ek', label: 'Privé rondreis van 2 dagen Ella en Kandy' },
      ],
    },
    {
      anchor: 'beaches',
      heading: 'Stranden en de zuidkust van Sri Lanka',
      intro: [
        'Na cultuur en safari eindigen de meeste <strong>vakanties op Sri Lanka</strong> met strandtijd. De zuidkust combineert het historische Fort Galle, surfen bij Weligama en Hiriketiya, rustig zwemmen bij Unawatuna en walvissen kijken vanuit Mirissa (november tot april).',
        'Fort Galle is een ommuurde stad op de UNESCO Werelderfgoedlijst met Nederlandse koloniale gebouwen, boetiekwinkels en wallen waar u de zon ziet ondergaan. Hikkaduwa en Bentota bieden resorthotels voor <strong>luxe rondreizen door Sri Lanka</strong>, terwijl Tangalle, Mirissa en Hiriketiya passen bij een rustiger verblijf in boetiekhotels.',
      ],
      seeAlso: [
        { pageId: 'galleDay', label: 'Dagtrip naar Fort Galle' },
        { pageId: 'destHiriketiya', label: 'Strandgids Hiriketiya' },
        { pageId: 'destMirissa', label: 'Gids Mirissa' },
      ],
    },
    {
      anchor: 'luxury-tours',
      heading: 'Luxe rondreizen en vakanties op maat op Sri Lanka',
      intro: [
        '<strong>Luxe rondreizen door Sri Lanka</strong> draaien om privacy, ruimte en zorgvuldig gekozen ervaringen: boetiekvilla’s in de heuvels, suites aan het strand bij Galle, privé safarijeeps en chauffeurgidsen die vanaf dag één uw wensen voorzien.',
        'Wij ontwerpen <strong>vakanties op maat voor Sri Lanka</strong> met vertrouwde hotelpartners en heldere prijzen, zonder verborgen commissies en zonder verplichte winkelstops.',
      ],
      list: [
        'Reserveringen in hotels van vijf sterren en boetiekhotels tegen de beste beschikbare tarieven',
        'Privégidsen voor archeologie, vogels kijken of fotografie',
        'Ruime SUV’s en bussen met airco voor stellen, gezinnen en groepen',
        'Planning van bijzondere gelegenheden zoals jubilea, aanzoeken en mijlpaalverjaardagen',
      ],
    },
    {
      anchor: 'family-tours',
      heading: 'Gezinsrondreizen op Sri Lanka',
      intro: [
        'Sri Lanka is bijzonder geschikt voor gezinnen. De afstanden zijn te overzien, hotels bieden aansluitende kamers en zwembaden, en kinderen houden van olifantenweeshuizen, schildpaddenkwekerijen, kruidentuinen en strandtijd. Onze <strong>gezinsrondreizen door Sri Lanka</strong> bevatten rustdagen en kortere ritten, zodat ook ouders ontspannen.',
        'Voor gezinnen uit Europa met schoolgaande kinderen raden wij zeven tot tien dagen aan. Een typische route combineert Sigiriya, een jeepsafari, de trein van Kandy naar Ella en twee of drie dagen aan het strand.',
      ],
      seeAlso: [
        { pageId: 'tours', label: 'Gezinsvriendelijke rondreizen' },
        { pageId: 'guides', label: 'Reisgidsen voor Sri Lanka' },
      ],
    },
    {
      anchor: 'honeymoon',
      heading: 'Huwelijksreis en romantische escapades op Sri Lanka',
      intro: [
        'Voor stellen uit Nederland en België combineert een <strong>huwelijksreis op Sri Lanka</strong> avontuur en romantiek: zonsopgang vanaf Sigiriya, een diner bij kaarslicht in een bungalow op een theeplantage, een catamarantocht langs de zuidkust en een villa met eigen plonsbad aan de oceaan.',
        'Op verzoek regelen wij bloemen, verrassingstaarten, spabehandelingen voor twee en fotografie. Huwelijksroutes duren meestal acht tot veertien dagen, met rustige verblijven van twee nachten of meer op elke plek.',
      ],
      seeAlso: [{ pageId: 'tour7', label: 'Huwelijksreis van 7 dagen' }],
    },
    {
      anchor: 'why-choose-us',
      eyebrow: 'WAAROM WIJ',
      heading: 'Vertrouwde lokale experts sinds 1992',
      cards: [
        { icon: 'fa-clock', title: 'Sinds 1992', text: 'Meer dan drie decennia betrouwbare service aan internationale reizigers.' },
        { icon: 'fa-user', title: 'Erkende gidsen', text: 'Erkende chauffeurgidsen met diepgaande lokale kennis.' },
        { icon: 'fa-heart', title: 'Tevreden reizigers', text: 'Duizenden tevreden reizigers uit heel Europa en daarbuiten.' },
        { icon: 'fa-map-marker-alt', title: 'Op maat', text: 'Elke route is op maat gemaakt. Wij organiseren geen standaard groepsreizen.' },
      ],
      cardCols: 4,
      seeAlso: [
        { pageId: 'contact', label: 'Spreek met ons team' },
        { pageId: 'about', label: 'Ons verhaal' },
      ],
    },
    {
      anchor: 'europe-travellers',
      heading: 'Uw vakantie naar Sri Lanka plannen vanuit Nederland en België',
      intro: [
        'Vluchten met een tussenstop verbinden Colombo met veel Europese steden. De meeste Europese reizigers landen ’s nachts en beginnen hun rondreis de volgende ochtend. Uw chauffeurgids wacht u op bij Bandaranaike International Airport (CMB).',
      ],
      subsections: [
        {
          heading: 'Praktische reistips voor Sri Lanka',
          list: [
            'Neem lichte, ademende kleding mee plus een laagje voor ochtenden in het heuvelland',
            'Doe uw schoenen uit en bedek schouders en knieën bij boeddhistische tempels',
            'Boek Sigiriya en safari’s in Yala vroeg in het hoogseizoen',
            'Probeer hoppers, kottu roti en verse viscurry, want het eten is een hoogtepunt',
            'Neem zonnebrand en insectenspray mee voor safari’s en avondeten buiten',
            'Bewaar kopieën van uw paspoort en uw ETA goedkeuring',
          ],
        },
        {
          heading: 'Visum en ETA voor Nederlanders en Belgen',
          paras: [
            'Reizigers uit Nederland en België hebben een elektronische reisautorisatie (ETA) nodig vóór aankomst. Sinds 25 mei 2026 is de toeristische ETA gratis, geldig voor 30 dagen en met dubbele toegang. Vraag hem online aan via eta.gov.lk vóór vertrek en bewaar de goedkeuring en het referentienummer. Kinderen hebben een eigen ETA nodig.',
          ],
        },
        {
          heading: 'Is Sri Lanka veilig voor toeristen?',
          paras: [
            'Sri Lanka is over het algemeen veilig en gastvrij, en miljoenen bezoekers reizen er elk jaar. Een rondreis met een erkende chauffeurgids van een gevestigde organisator neemt de meeste zorgen over vervoer, prijzen en routeplanning weg.',
          ],
        },
      ],
      seeAlso: [
        { pageId: 'guides', label: 'Reisgidsen voor Sri Lanka' },
        { pageId: 'restaurants', label: 'Restaurants op Sri Lanka' },
      ],
    },
  ],
  faqEyebrow: 'FAQ',
  faqHeading: 'Veelgestelde vragen over rondreizen door Sri Lanka',
  faqs: [
    {
      q: 'Hoeveel dagen heb ik nodig voor een rondreis door Sri Lanka?',
      a: 'Zeven tot tien dagen past bij de meeste eerste bezoekers uit Europa. Een rondreis van 7 dagen omvat cultuur, heuvels, safari en stranden, terwijl veertien dagen ruimte geeft voor het noorden, de oostkust en een langer verblijf aan de zuidkust.',
    },
    {
      q: 'Wat is het verschil tussen een groepsreis en een privé rondreis door Sri Lanka?',
      a: 'Een privé rondreis geeft u een eigen voertuig en chauffeurgids, en u kiest zelf vertrektijden, stops en hotels. Rondreizen per groepsbus volgen vaste schema’s. Sundown Tours is gespecialiseerd in privé reizen op maat.',
    },
    {
      q: 'Is een chauffeurgids op Sri Lanka het geld waard?',
      a: 'Ja. De staat van de wegen, onduidelijke afslagen en druk stadsverkeer maken zelf rijden stressvol. Een erkende chauffeurgids bespaart tijd, legt de cultuur bij elke plek uit, helpt met tickets en past de dag aan als het weer verandert.',
    },
    {
      q: 'Wanneer is de beste tijd voor een safari in Yala?',
      a: 'Yala is meestal het hele jaar open, op een korte jaarlijkse sluiting na, vaak rond september. In het droge seizoen van mei tot september zijn luipaarden meestal beter te zien, omdat dieren zich bij water verzamelen. Controleer de actuele parkberichten voordat u boekt.',
    },
    {
      q: 'Zijn rondreizen door Sri Lanka geschikt voor gezinnen met kinderen?',
      a: 'Ja. Kortere ritten, hotelzwembaden, olifantenweeshuizen, schildpaddenkwekerijen en strandtijd houden kinderen bezig. Wij plannen gezinsrondreizen in een flexibel tempo met kindvriendelijke restaurants.',
    },
    {
      q: 'Heb ik een visum nodig voor Sri Lanka vanuit Nederland of België?',
      a: 'U heeft een ETA nodig, die u vóór de reis online aanvraagt op eta.gov.lk. Sinds 25 mei 2026 is de toeristische ETA gratis voor 30 dagen met dubbele toegang, voor 40 landen waaronder Nederland en België. Aanvragen blijft verplicht en kinderen hebben een eigen ETA nodig.',
      links: [{ pageId: 'guideVisa', label: 'Visum en ETA voor Sri Lanka' }],
    },
    {
      q: 'Waar ligt Sri Lanka?',
      a: 'Sri Lanka is een eiland in de Indische Oceaan, ten zuiden van India. De standaardtijd is UTC+5:30 en de meeste internationale bezoekers komen aan op Bandaranaike International Airport bij Colombo.',
      links: [{ pageId: 'tours', label: 'Rondreizen door Sri Lanka' }],
    },
    {
      q: 'Kunnen jullie een huwelijksreis of luxe rondreis op Sri Lanka op maat maken?',
      a: 'Elke rondreis van Sundown Tours is op maat. Wij regelen boetiekhotels, privédiners, spabehandelingen en bijzondere verrassingen voor huwelijksreizen en luxe vakanties.',
    },
    {
      q: 'Wat zijn de mooiste plekken van Sri Lanka?',
      a: 'Eerste privé rondreizen omvatten meestal het rotsfort Sigiriya, de Tempel van de Tand in Kandy, de Nine Arch Bridge en de bergtrein bij Ella, een safari in Yala en een verblijf aan de zuidkust bij Galle of Mirissa.',
      links: [
        { pageId: 'destinations', label: 'Reisbestemmingen op Sri Lanka' },
        { pageId: 'destSigiriya', label: 'Sigiriya' },
        { pageId: 'destElla', label: 'Ella en Nine Arch' },
      ],
    },
    {
      q: 'Hoe boek ik een privé rondreis bij Sundown Tours?',
      a: 'Bekijk onze rondreizen, kies een duur en stuur een aanvraag via het contactformulier of WhatsApp. Wij antwoorden binnen 24 uur met een voorstel op maat en transparante prijzen.',
      links: [{ pageId: 'contact', label: 'Neem contact op' }],
    },
    {
      q: 'Wat is inbegrepen in een vakantiepakket voor Sri Lanka?',
      a: 'Een typisch privépakket omvat uw chauffeurgids, een auto met airco, brandstof en chauffeurskosten. Hotels, jeeps in nationale parken en toegangskaarten kunnen in de prijs zitten of door u zelf worden geboekt. Wij maken beide opties duidelijk in de offerte.',
    },
    {
      q: 'Is een reisschema van 7 of van 10 dagen beter?',
      a: 'Zeven dagen omvat Sigiriya, Kandy, Ella, een safari en een afsluiting aan het strand zonder haast. Tien dagen voegt rustiger heuvelland, een tweede wildlife rit en meer tijd in de Culturele Driehoek toe, wat beter is bij een vakantie van twee weken inclusief vluchten.',
      links: [
        { pageId: 'tour7', label: 'Rondreis van 7 dagen' },
        { pageId: 'tour10', label: 'Rondreis van 10 dagen' },
      ],
    },
    {
      q: 'Kan ik een privéchauffeur op Sri Lanka huren zonder een volledig reispakket?',
      a: 'Ja. Veel gasten boeken alleen een route met chauffeur en regelen zelf hun hotels. U krijgt nog steeds een erkende lokale chauffeurgids, ophaalservice op de luchthaven en een flexibel dagplan.',
      links: [{ pageId: 'guidePrivateDriver', label: 'Gids privéchauffeur' }],
    },
    {
      q: 'Verkopen jullie ook vliegtickets naar Sri Lanka?',
      a: 'Nee. Wij verkopen geen vliegtickets. Wij verzorgen de rondreis zodra u in Colombo landt: privé rondreizen, dagtrips en meerdaagse pakketten, op wens met hotels.',
      links: [{ pageId: 'tours', label: 'Rondreizen door Sri Lanka' }],
    },
  ],
};

const ja: HomeSeoContent = {
  tag: '旅行ガイド',
  title: '専用車ドライバー付きで巡る、スリランカの貸切ツアー',
  subtitle:
    'スリランカ旅行の計画のしかたを紹介します。貸切ツアー、日帰りツアー、サファリ、ご家族やハネムーンの旅まで、1992年から続く現地の専門チームがご案内します。',
  tocLabel: 'このページの内容',
  seeAlsoLabel: '関連ページ',
  toc: [
    { label: 'スリランカの魅力', anchor: 'why-sri-lanka' },
    { label: 'ベストシーズン', anchor: 'best-time' },
    { label: '専用車ドライバー', anchor: 'chauffeur-tours' },
    { label: 'ツアープラン', anchor: 'tour-packages' },
    { label: '日本から行く方へ', anchor: 'from-japan' },
    { label: '選ばれる理由', anchor: 'why-choose-us' },
    { label: 'よくあるご質問', anchor: 'faq-heading' },
  ],
  sections: [
    {
      anchor: 'why-sri-lanka',
      heading: 'スリランカの魅力',
      intro: [
        'スリランカは、国内線に乗らなくても多様な体験ができる、アジアでも指折りの島です。1回の旅で、<strong>シーギリヤ・ロック</strong>に登り、キャンディの<strong>仏歯寺</strong>を訪ね、高原地帯の茶畑を抜けるエッラの列車に乗り、ヤーラ国立公園でヒョウを探し、最後は南海岸のビーチで過ごせます。',
        '島はコンパクトなので、よく練られた<strong>スリランカの貸切ツアー</strong>なら、文化三角地帯、高原地帯、国立公園、南海岸を、7日から14日の無理のないペースで巡れます。',
        '物価も手頃です。ブティックホテル、おいしい食事、世界水準の野生動物の観察が、お手頃な価格から上質な旅まで、幅広い予算で楽しめます。',
      ],
      cards: [
        { icon: 'fa-landmark', text: 'シーギリヤ、キャンディ、ゴール要塞など、8つのユネスコ世界遺産があります。' },
        { icon: 'fa-globe', text: '一年中旅行できます。2つのモンスーンがあり、晴れた海岸が必ずあります。' },
        { icon: 'fa-route', text: 'コンパクトな島で、主な見どころは車で3時間から5時間以内です。' },
        { icon: 'fa-paw', text: 'ゾウやヒョウ、シロナガスクジラ、熱帯の鳥など、野生動物が豊富です。' },
        { icon: 'fa-utensils', text: 'スパイス、ココナッツ、シーフード、高原の野菜を使った本格的な料理です。' },
        { icon: 'fa-car', text: '専属のドライバーガイドと専用車で、混み合う団体バスはありません。' },
      ],
      cardCols: 2,
      seeAlso: [
        { pageId: 'destinations', label: 'スリランカの観光地ガイド' },
        { pageId: 'tours', label: 'スリランカのツアープラン' },
        { pageId: 'guidePrivateDriver', label: '専用車ドライバーのガイド' },
      ],
    },
    {
      anchor: 'best-time',
      heading: 'スリランカのベストシーズン',
      intro: [
        'スリランカは一年中旅行できます。2つのモンスーンが、それぞれ異なる時期に異なる海岸へ影響するため、天気の良い地域がほぼ必ずあります。大切なのは、旅行の時期に合う海岸を選ぶことです。',
      ],
      cards: [
        { icon: 'fa-umbrella-beach', title: '西海岸と南海岸', meta: '11月から4月', text: '冬に暖かさを求める旅行者の最盛期です。コロンボ、ゴール、ミリッサ、ベントタ、ヒッカドゥワは、穏やかな海と晴れた日が続きます。' },
        { icon: 'fa-water', title: '東海岸', meta: '5月から9月', text: '南西モンスーンが他の地域に雨をもたらす間、トリンコマリー、パシクダ、アルガムベイは最高の天気になります。' },
        { icon: 'fa-mountain', title: '高原地帯', meta: '一年中', text: 'キャンディ、エッラ、ヌワラエリヤ、シーギリヤ、ダンブッラは年間を通して訪ねられ、午前中は晴れる日が多くなります。' },
      ],
      cardCols: 3,
      subsections: [
        {
          heading: '日本の休暇に合わせるには',
          paras: [
            '年末年始や冬の休暇は、西海岸と南海岸が最適です。5月初めのゴールデンウィークや、8月のお盆の休暇は、東海岸と文化三角地帯を組み込むルートが向いています。日程をお知らせいただければ、最も雨の少ない地域にルートを調整します。',
          ],
        },
      ],
      seeAlso: [
        { pageId: 'galleDay', label: 'ゴール日帰りツアー' },
        { pageId: 'ellaDay', label: 'エッラ日帰りツアー' },
        { pageId: 'kandyDay', label: 'キャンディ日帰りツアー' },
      ],
    },
    {
      anchor: 'chauffeur-tours',
      heading: 'スリランカの専用車ドライバー付きツアー',
      intro: [
        '<strong>スリランカの専用車ドライバー</strong>は、単なるタクシーではありません。スリランカでドライバーを手配したい旅行者にとって、免許を持つドライバーガイドは、毎日の計画役であり、文化の通訳であり、慣れない道での安心でもあります。',
        'エアコン付きの快適さ、自由な出発時間、写真、紅茶農園、気になった寺院への立ち寄りができる自由が、貸切ツアーの魅力です。団体のスケジュールに縛られることはありません。',
      ],
      subsections: [{ heading: '貸切ツアーに含まれるもの' }],
      list: [
        '行程全体を通した専用車と、免許を持つドライバーガイド',
        'コロンボ（CMB）などの空港での送迎',
        '燃料、駐車料金、ドライバーの宿泊費は、事前に明確にお見積もり',
        '道路、見どころ、レストラン、季節の状況に関する現地の知識',
        'ホテルのチェックイン、サファリジープ、列車の切符の手配のサポート',
        '自由に調整できる毎日のスケジュール',
      ],
      seeAlso: [
        { pageId: 'about', label: 'Sundown Toursについて' },
        { pageId: 'services', label: 'スリランカの旅行サービス' },
      ],
    },
    {
      anchor: 'tour-packages',
      heading: 'スリランカのツアープラン：4日から10日の貸切ツアー',
      intro: [
        '<strong>スリランカのツアー</strong>の最適な日数は、どれだけ深く巡りたいかで決まります。日帰りは忙しい日程に向き、長めのプランは、文化、野生動物、ビーチを無理なく組み合わせられます。',
      ],
      cards: [
        { icon: 'fa-clock', title: '短めの貸切ツアー', meta: '4日から6日', text: 'シーギリヤ、キャンディ、エッラ、ヤーラを、コンパクトな周遊で巡ります。', linkPageId: 'tour4', linkLabel: '4日間のスリランカツアー' },
        { icon: 'fa-calendar-alt', title: '1週間のプラン', meta: '7日から8日', text: '最も人気のプランです。文化三角地帯、紅茶の産地、ヤーラのサファリ、南海岸のビーチを巡ります。', linkPageId: 'tour7', linkLabel: '7日間のスリランカツアー' },
        { icon: 'fa-calendar-alt', title: '島をじっくり巡るツアー', meta: '10日以上', text: '北中部の古代都市、複数回のサファリ、高原地帯のウォーキング、ゆったりしたビーチの日々を含みます。', linkPageId: 'tour10', linkLabel: '10日間のスリランカツアー' },
      ],
      cardCols: 3,
      seeAlso: [{ pageId: 'tours', label: 'ツアープランをすべて見る' }],
    },
    {
      anchor: 'from-japan',
      heading: '日本からスリランカへ行く方へ',
      intro: [
        'スリランカ航空が、成田とコロンボの間で直行便を運航しており、飛行時間はおよそ9時間から10時間です。時差は日本より3時間30分遅れるだけなので、時差ぼけは軽めです。',
        '観光用の電子渡航認証（ETA）は、日本のパスポートで無料となってきましたが、ルールは変わることがあります。出発前に、必ず公式サイトeta.gov.lkで最新の条件をご確認ください。',
        'ゴールデンウィーク、お盆、年末年始は、航空券もホテルも混み合います。日程が決まったら、早めにご相談ください。',
      ],
      seeAlso: [
        { pageId: 'marketJapan', label: '日本発スリランカ旅行ガイド' },
        { pageId: 'guideVisa', label: 'スリランカの入国条件' },
        { pageId: 'guideBestTime', label: 'ベストシーズンのガイド' },
      ],
    },
    {
      anchor: 'why-choose-us',
      heading: 'Sundown Toursが選ばれる理由',
      intro: [
        'Sundown Toursは、1992年からスリランカで貸切ツアーを運営する、現地の旅行会社です。旅行サイトを通さず、ルートを組む現地チームに、WhatsAppやメールで直接ご相談いただけます。',
      ],
      list: [
        '1992年から続く、現地での貸切ツアーの経験',
        '車両、ドライバーガイド、ホテルを明記した、無料の書面のお見積もり',
        '決まった団体の出発日ではなく、日程と人数に合わせたオーダーメイドの行程',
        '24時間以内のお返事。WhatsAppならさらに早くお返事します',
      ],
    },
  ],
  faqEyebrow: 'ご質問',
  faqHeading: 'よくあるご質問',
  faqs: [
    {
      q: 'スリランカの貸切ツアーはどう予約しますか？',
      a: 'WhatsAppまたはお問い合わせフォームから、日程、人数、ご希望をお知らせください。24時間以内に、行程とお見積もりをお送りします。',
      links: [{ pageId: 'contact', label: 'お問い合わせ' }],
    },
    {
      q: 'スリランカには何日必要ですか？',
      a: '多くの旅行者は、7日間から10日間を選びます。7日間でシーギリヤ、キャンディ、紅茶の産地、ビーチを回れ、10日間ならサファリとエッラを加えられます。',
      links: [{ pageId: 'tour7', label: '7日間のツアー' }],
    },
    {
      q: '日本からスリランカへの飛行時間は？',
      a: 'スリランカ航空の成田とコロンボの直行便で、約9時間から10時間です。最新の時刻表は、航空会社でご確認ください。',
      links: [{ pageId: 'marketJapan', label: '日本発スリランカ旅行ガイド' }],
    },
    {
      q: '日本人はスリランカのビザが必要ですか？',
      a: '出発前に電子渡航認証（ETA）が必要です。観光用のETAは日本のパスポートで無料となってきましたが、ルールは変わることがあるため、公式サイトeta.gov.lkで最新の条件をご確認ください。',
      links: [{ pageId: 'guideVisa', label: '入国条件のガイド' }],
    },
    {
      q: 'スリランカのベストシーズンはいつですか？',
      a: '12月から3月は西海岸と南海岸、4月から9月は東海岸と文化三角地帯が向いています。日程に合わせて、最も雨の少ない地域にルートを調整します。',
      links: [{ pageId: 'guideBestTime', label: 'ベストシーズンのガイド' }],
    },
    {
      q: '専用車ドライバーには何が含まれますか？',
      a: '専用車、免許を持つドライバーガイド、燃料、駐車料金、ドライバーの宿泊費が含まれ、空港での送迎も含みます。',
      links: [{ pageId: 'guidePrivateDriver', label: '専用車ドライバーのガイド' }],
    },
    {
      q: '行程は自由に変更できますか？',
      a: 'はい。すべてのツアーがオーダーメイドです。日程、ペース、ご興味をお知らせいただければ、それに合わせてルートを設計します。',
    },
    {
      q: '日本語を話すガイドはいますか？',
      a: 'ドライバーとガイドは英語を話します。日本語でのサポートが必要な場合は、ご予約の前にお知らせください。ご希望の日程で手配できる内容を確認し、お返事します。',
      links: [{ pageId: 'contact', label: 'お問い合わせ' }],
    },
    {
      q: 'ご家族やハネムーンの旅にも対応していますか？',
      a: 'はい。お子様に合わせたペースのご家族旅行や、ロマンチックな宿泊のハネムーンツアーを、専用車とドライバーガイドで計画します。',
    },
    {
      q: '団体ツアーですか、貸切ツアーですか？',
      a: '主に、ご家族やご友人だけの貸切ツアーです。専用車と専属ガイドが付き、知らない人と乗り合う大型バスのツアーではありません。',
    },
  ],
};

const zh: HomeSeoContent = {
  tag: '旅遊指南',
  title: '斯里蘭卡包車旅遊：專屬司機導遊的私人行程',
  subtitle:
    '這裡整理了規劃斯里蘭卡旅行的重點：專屬包車行程、一日遊、野生動物遊獵，以及家庭與蜜月旅行。由自1992年起深耕當地的團隊為您安排。',
  tocLabel: '本頁內容',
  seeAlsoLabel: '延伸閱讀',
  toc: [
    { label: '為什麼選斯里蘭卡', anchor: 'why-sri-lanka' },
    { label: '最佳旅遊季節', anchor: 'best-time' },
    { label: '專屬司機包車', anchor: 'chauffeur-tours' },
    { label: '行程方案', anchor: 'tour-packages' },
    { label: '台灣與香港旅客須知', anchor: 'from-taiwan-hongkong' },
    { label: '選擇我們的原因', anchor: 'why-choose-us' },
    { label: '常見問題', anchor: 'faq-heading' },
  ],
  sections: [
    {
      anchor: 'why-sri-lanka',
      heading: '為什麼選擇斯里蘭卡',
      intro: [
        '斯里蘭卡是亞洲少數不必搭國內線飛機，就能體驗多種風貌的島嶼。一趟旅程中，您可以攀登<strong>錫吉里耶獅子岩</strong>、參觀康提的<strong>佛牙寺</strong>、搭乘穿越高地茶園的艾拉火車、在亞拉國家公園尋找花豹，最後在南部海岸的海灘放鬆。',
        '島嶼不大，所以一個規劃得宜的<strong>斯里蘭卡包車行程</strong>，可以用輕鬆的步調，在7至14天內走遍文化三角、高地、國家公園與南部海岸。',
        '物價也很親民。精品飯店、美味餐點與世界級的野生動物觀察，從平實到高級的預算都能找到合適的選擇。',
      ],
      cards: [
        { icon: 'fa-landmark', text: '有8處聯合國教科文組織世界遺產，包括錫吉里耶、康提與加勒古堡。' },
        { icon: 'fa-globe', text: '全年都適合旅行。兩個季風各影響不同的海岸，總有天氣晴朗的海岸可去。' },
        { icon: 'fa-route', text: '島嶼緊湊，主要景點之間多半在3至5小時的車程內。' },
        { icon: 'fa-paw', text: '野生動物豐富，有大象、花豹、藍鯨與熱帶鳥類。' },
        { icon: 'fa-utensils', text: '以香料、椰子、海鮮與高地蔬菜入菜的道地料理。' },
        { icon: 'fa-car', text: '專屬司機導遊與專屬車輛，沒有擁擠的團體遊覽車。' },
      ],
      cardCols: 2,
      seeAlso: [
        { pageId: 'destinations', label: '斯里蘭卡景點指南' },
        { pageId: 'tours', label: '斯里蘭卡行程方案' },
        { pageId: 'guidePrivateDriver', label: '專屬司機指南' },
      ],
    },
    {
      anchor: 'best-time',
      heading: '斯里蘭卡最佳旅遊季節',
      intro: [
        '斯里蘭卡全年都可以旅行。兩個季風在不同時期影響不同的海岸，所以幾乎總有天氣好的地區。重點是依照您的旅行時間，選擇合適的海岸。',
      ],
      cards: [
        { icon: 'fa-umbrella-beach', title: '西部與南部海岸', meta: '11月至4月', text: '想在冬季尋找溫暖陽光的旅客，這是最熱門的時期。可倫坡、加勒、米瑞莎、本托塔與希克杜沃海面平靜、晴天多。' },
        { icon: 'fa-water', title: '東部海岸', meta: '5月至9月', text: '西南季風為其他地區帶來雨水時，亭可馬里、帕西庫達與阿魯甘灣的天氣最好。' },
        { icon: 'fa-mountain', title: '高地', meta: '全年', text: '康提、艾拉、努沃勒埃利耶、錫吉里耶與丹布勒全年都可造訪，早晨多半天氣晴朗。' },
      ],
      cardCols: 3,
      subsections: [
        {
          heading: '配合台灣與香港的假期安排',
          paras: [
            '農曆新年與年末假期，適合安排西部與南部海岸。清明連假、暑假等較晚的假期，則適合結合東部海岸與文化三角的路線。告訴我們您的日期，我們會把路線調整到降雨最少的地區。',
          ],
        },
      ],
      seeAlso: [
        { pageId: 'galleDay', label: '加勒一日遊' },
        { pageId: 'ellaDay', label: '艾拉一日遊' },
        { pageId: 'kandyDay', label: '康提一日遊' },
      ],
    },
    {
      anchor: 'chauffeur-tours',
      heading: '斯里蘭卡專屬司機包車旅遊',
      intro: [
        '<strong>斯里蘭卡的專屬司機</strong>不只是計程車。對想在斯里蘭卡找司機的旅客來說，持有執照的司機導遊是每天的行程規劃者、文化的翻譯，也是在陌生道路上的安心保障。',
        '冷氣車輛的舒適、自由的出發時間，以及隨時停下來拍照、參觀茶園或臨時想去的寺廟，就是包車旅遊的魅力。您不必被團體時程綁住。',
      ],
      subsections: [{ heading: '包車行程包含的項目' }],
      list: [
        '全程專屬車輛，以及持有執照的司機導遊',
        '在可倫坡（CMB）等機場接機與送機',
        '燃料、停車費與司機的住宿費，事先清楚報價',
        '對道路、景點、餐廳與季節狀況的在地了解',
        '協助安排飯店入住、野生動物吉普車與火車票',
        '可自由調整的每日行程',
      ],
      seeAlso: [
        { pageId: 'about', label: '關於 Sundown Tours' },
        { pageId: 'services', label: '斯里蘭卡旅遊服務' },
      ],
    },
    {
      anchor: 'tour-packages',
      heading: '斯里蘭卡行程方案：4至10天專屬行程',
      intro: [
        '<strong>斯里蘭卡行程</strong>需要幾天，取決於您想走多深入。一日遊適合時間緊湊的行程，較長的方案則能輕鬆結合文化、野生動物與海灘。',
      ],
      cards: [
        { icon: 'fa-clock', title: '較短的專屬行程', meta: '4至6天', text: '以精簡的環線，走訪錫吉里耶、康提、艾拉與亞拉。', linkPageId: 'tour4', linkLabel: '4天斯里蘭卡行程' },
        { icon: 'fa-calendar-alt', title: '一週行程', meta: '7至8天', text: '最受歡迎的方案。涵蓋文化三角、茶園、亞拉野生動物遊獵與南部海灘。', linkPageId: 'tour7', linkLabel: '7天斯里蘭卡行程' },
        { icon: 'fa-calendar-alt', title: '深度環島行程', meta: '10天以上', text: '包含中北部古城、多次野生動物遊獵、高地健行，以及悠閒的海灘時光。', linkPageId: 'tour10', linkLabel: '10天斯里蘭卡行程' },
      ],
      cardCols: 3,
      seeAlso: [{ pageId: 'tours', label: '查看所有行程方案' }],
    },
    {
      anchor: 'from-taiwan-hongkong',
      heading: '台灣與香港旅客須知',
      intro: [
        '斯里蘭卡的時間比台灣與香港慢2小時30分鐘，時差輕微，抵達後很快就能適應。多數旅客會經由轉機前往可倫坡，航班與班次請向航空公司確認。',
        '入境規定可能隨時調整，且台灣與香港護照的規定不同。出發前，請務必到斯里蘭卡政府的官方網站查詢最新的入境與電子旅行許可規定，也可以向航空公司確認。我們無法代替官方提供入境許可的資訊。',
        '農曆新年與連假期間，機票與飯店都很搶手。確定日期後，請儘早與我們聯絡。',
      ],
      seeAlso: [
        { pageId: 'guideVisa', label: '斯里蘭卡入境須知' },
        { pageId: 'guideBestTime', label: '最佳旅遊季節指南' },
      ],
    },
    {
      anchor: 'why-choose-us',
      heading: '為什麼選擇 Sundown Tours',
      intro: [
        'Sundown Tours 是自1992年起在斯里蘭卡經營專屬行程的當地旅遊公司。您不需要透過旅遊網站，可以直接用 WhatsApp 或電子郵件，與安排路線的當地團隊聯絡。',
      ],
      list: [
        '自1992年起，累積在當地經營專屬行程的經驗',
        '免費書面報價，清楚列出車輛、司機導遊與飯店',
        '依照您的日期與人數量身規劃，而不是固定的團體出發日',
        '24小時內回覆，透過 WhatsApp 通常更快',
      ],
    },
  ],
  faqEyebrow: '常見問題',
  faqHeading: '常見問題',
  faqs: [
    {
      q: '如何預訂斯里蘭卡包車行程？',
      a: '請透過 WhatsApp 或聯絡表單，告訴我們日期、人數與喜好。我們會在24小時內寄上行程與報價。',
      links: [{ pageId: 'contact', label: '聯絡我們' }],
    },
    {
      q: '去斯里蘭卡需要幾天？',
      a: '多數旅客選擇7至10天。7天可以走訪錫吉里耶、康提、茶園與海灘，10天則能再加入野生動物遊獵與艾拉。',
      links: [{ pageId: 'tour7', label: '7天行程' }],
    },
    {
      q: '從台灣或香港到斯里蘭卡要多久？',
      a: '飛行時間依航線與轉機而定，請向航空公司確認最新的航班與時刻。斯里蘭卡比台灣與香港慢2小時30分鐘。',
    },
    {
      q: '台灣或香港旅客去斯里蘭卡需要簽證嗎？',
      a: '入境規定會調整，台灣與香港護照的規定也不同。請在出發前到斯里蘭卡政府官方網站查詢最新規定，並向航空公司確認。',
      links: [{ pageId: 'guideVisa', label: '入境須知指南' }],
    },
    {
      q: '斯里蘭卡最佳旅遊季節是什麼時候？',
      a: '12月至3月適合西部與南部海岸，4月至9月適合東部海岸與文化三角。我們會依您的日期，把路線調整到降雨最少的地區。',
      links: [{ pageId: 'guideBestTime', label: '最佳旅遊季節指南' }],
    },
    {
      q: '專屬司機服務包含哪些項目？',
      a: '包含專屬車輛、持有執照的司機導遊、燃料、停車費與司機的住宿費，並包含機場接送。',
      links: [{ pageId: 'guidePrivateDriver', label: '專屬司機指南' }],
    },
    {
      q: '行程可以自由調整嗎？',
      a: '可以。所有行程都是量身規劃。告訴我們日期、步調與興趣，我們就依此設計路線。',
    },
    {
      q: '有說中文的導遊嗎？',
      a: '我們的司機與導遊說英語，其他歐洲語言可依需求安排。目前不提供說中文的導遊。若您有語言上的需求，請在預訂前告訴我們，我們會確認您的日期可以安排哪些服務。',
      links: [{ pageId: 'contact', label: '聯絡我們' }],
    },
    {
      q: '適合家庭旅行或蜜月旅行嗎？',
      a: '適合。我們會規劃適合孩子步調的家庭行程，或住宿浪漫的蜜月行程，並由專屬車輛與司機導遊陪同。',
    },
    {
      q: '是跟團還是專屬行程？',
      a: '主要是只有您的家人或朋友同行的專屬行程，有專屬車輛與專屬導遊，不是與陌生人共乘的大型遊覽車。',
    },
  ],
};

export const HOME_SEO: Record<Locale, HomeSeoContent> = { en, de, fr, it, es, pl, ru, nl, ja, zh };
