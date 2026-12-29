import type { Dict } from './types';

/**
 * English is the master dictionary and defines the full key surface. Every
 * other locale mirrors these keys; any missing key falls back to English at
 * runtime.
 */
export const en: Dict = {
  common: {
    brand: { name: 'Sundown Tours Sri Lanka', short: 'Sundown Tours' },
    nav: {
      home: 'Home',
      tours: 'Tour Packages',
      services: 'Services',
      about: 'About',
      contact: 'Contact',
    },
    cta: {
      whatsapp: 'WhatsApp',
      exploreTours: 'Explore Tours',
      viewMore: 'View More',
      loading: 'Loading...',
      planTour: 'Plan Your Sri Lanka Tour',
      bookNow: 'Book Now',
      readMore: 'Read More',
      signUp: 'Sign Up',
      sendMessage: 'Send Message',
      viewTour: 'View Tour',
    },
    footer: {
      tagline:
        'Your trusted travel partner in Sri Lanka, offering guided tours, round trips, and tailor made holiday experiences with reliable service.',
      followUs: 'Follow Us',
      servicesTitle: 'Our Services',
      quickMenuTitle: 'Quick Menu',
      contactTitle: 'Contact Us',
      newsletter: 'Newsletter',
      emailPlaceholder: 'Your Email',
      rights: 'All Rights Reserved.',
      dayTours: 'Sri Lankan Day Tours',
      multiDayTours: 'Multi Day Tours',
      destination: 'Destinations',
      packages: 'Packages',
      travelGuides: 'Travel Guides',
      cancellation: 'Cancellation Policy',
      privacy: 'Privacy Policy',
      designedBy: 'Designed by',
    },
    a11y: {
      facebook: 'Visit our Facebook page',
      tripadvisor: 'Read our TripAdvisor reviews',
      whatsapp: 'Chat with us on WhatsApp',
      navToggle: 'Toggle navigation menu',
      newsletterSubmit: 'Sign up for newsletter',
      whatsappFloat: 'WhatsApp',
      language: 'Language',
    },
    schema: {
      alternateName: 'Sri Lanka Private Tours',
      knowsAbout: [
        'Sri Lanka tours',
        'Sri Lanka tour packages',
        'Sri Lanka holidays',
        'private chauffeur tours',
        'Yala safari',
        'Sigiriya',
        'Ella train journey',
        'Kandy Temple of the Tooth',
        'Galle Fort',
      ],
      touristType: 'Private chauffeur tour',
      jobOwner: 'Owner and Founder',
      jobConsultant: 'Senior Consultant',
    },
    consent: {
      title: 'Your privacy matters',
      subtitle: 'Analytics preferences',
      message:
        'We use optional analytics cookies to understand how visitors use our website and improve our tours and services. You can accept or reject analytics cookies at any time.',
      privacy: 'Privacy policy',
      accept: 'Accept',
      reject: 'Reject',
    },
    loader: {
      title: 'Preparing your journey',
      detail: 'Gathering photos and tour details',
    },
    breadcrumb: { home: 'Home' },
    skipToContent: 'Skip to main content',
    faqTitle: 'Frequently Asked Questions',
    language: 'Language',
    tourUi: {
      duration: 'Duration',
      maxPeople: 'Max People',
      price: 'Price',
      priceBasis: '(based on 2 people)',
      tourType: 'Tour Type',
      overview: 'Tour Overview',
      highlights: 'Tour Highlights',
      whoIsFor: 'Who This Tour Is For',
      bestTimeNote: 'Best Time to Go',
      plan: 'Tour Plan',
      day: 'Day',
      included: 'Included',
      excluded: 'Excluded',
      relatedEyebrow: 'You might also like...',
      relatedTitle: 'Highly Rated Tours',
      exploreGraphTitle: 'Plan this trip',
      exploreGraphLead: 'Continue with destinations, travel guides and dining linked to this tour.',
      exploreDestinations: 'Destinations on this route',
      exploreGuides: 'Helpful travel guides',
      exploreRestaurants: 'Where to eat',
      exploreSimilarTours: 'Similar tours',
      imageAlt: 'Sri Lanka tour photo',
      previewAlt: 'Tour photo preview',
      bookNow: 'Book this tour',
      chatWhatsApp: 'Chat on WhatsApp',
      trustFreeCancel: 'Free cancellation up to 1 day before',
      trustPayLater: 'Pay later',
      trustLocal: 'Local team since 1992',
      directTitle: 'Why book direct with Sundown Tours?',
      direct1: 'You plan your trip with the local team that runs it.',
      direct2: 'Your route, hotels and pace can be changed to suit you.',
      direct3: 'You get the full price in writing before you pay.',
      direct4: 'You can message us on WhatsApp before and during your tour.',
      reviewsTripAdvisor: 'Read TripAdvisor reviews',
      mobileBookBar: 'Ready to book?',
    },
    card: {
      perPerson: '/ person',
      freeCancel: 'Free cancellation up to 1 day before',
      instantConfirm: 'Confirmed within 24 hours',
      payLater: 'Payment Later',
    },
    booking: {
      title: 'Book This Tour',
      freeCancel: 'Free cancellation up to 1 day before',
      payLater: 'Payment Later',
      travelers: 'Travelers',
      travelersWord: 'travellers',
      date: 'Date',
      onlineUpToPre: 'Online booking for up to',
      onlineUpToPost: 'travellers',
      travelersInvalid: 'Required (1\u201320)',
      dateRequired: 'Date required',
      prevMonth: 'Previous month',
      nextMonth: 'Next month',
      groupTitle: 'Group Booking',
      groupText:
        'For groups of 7 or more travellers, online pricing is not available. Our team will prepare a custom itinerary and offer you the best group rate.',
      groupHintPre: 'Need instant booking? Select',
      groupHintPost: 'travellers or fewer above.',
      emailTeam: 'Email Our Team',
      whatsappUs: 'WhatsApp Us',
      firstName: 'First Name',
      firstNamePh: 'John',
      lastName: 'Last Name',
      lastNamePh: 'Doe',
      required: 'Required',
      email: 'Email',
      emailInvalid: 'Valid email required',
      phone: 'Phone',
      phoneInvalid: 'Valid phone required',
      country: 'Country',
      selectCountry: 'Select country',
      countryRequired: 'Country required',
      total: 'Total',
      perReservation: 'per reservation',
      hotelCategory: 'Hotel category',
      hotel3Star: '3 star hotels',
      hotel4Star: '4 star hotels',
      hotel3StarShort: '3 star',
      hotel4StarShort: '4 star',
      guideOption: 'Language guide',
      withGuide: 'With guide',
      withoutGuide: 'Without guide',
      driverAlwaysEnglish: 'Private English speaking driver always included.',
      withoutGuideHintPre: 'Saves',
      withoutGuideHintPost: 'per day (language guide fee). Driver stays included.',
      guideLanguage: 'Guide language',
      guideLang: {
        english: 'English',
        german: 'German',
        russian: 'Russian',
        polish: 'Polish',
      },
      packagePrice: 'Package',
      guideSaving: 'Without guide saving',
      paymentMethod: 'Payment Method',
      payAtDestination: 'Payment Later (Pay at Destination)',
      agreeTerms: 'I agree to the terms and conditions',
      acceptTermsError: 'You must accept terms',
      complete: 'Confirm Reservation',
      bookAheadLead: 'Dates fill fast',
      bookAheadDetail: 'Private tours are limited. Secure your preferred date now.',
      demandWarningLead: 'High demand',
      demandWarningDetail: 'This day books fast. Reserve soon to keep your preferred date. Still available online.',
      oneBookingLeftLead: 'Only 1 booking left',
      oneBookingLeftDetail: 'This date is almost gone. Complete your booking now to secure your spot.',
      bookingsLeftLead1: 'Only 1 booking left',
      bookingsLeftLead2: 'Only 2 bookings left',
      bookingsLeftLead3: 'Only 3 bookings left',
      bookingsLeftDetail1: 'This date is almost gone. Complete your booking now to secure your spot.',
      bookingsLeftDetail2: 'Only a couple of bookings left for this date. Reserve soon to keep it.',
      bookingsLeftDetail3: 'Just a few bookings left for this date. Reserve soon to keep it.',
      fewSpotsLeft: 'Few spots left',
      almostFullLead: 'Almost full',
      almostFullDetail: 'This date is filling fast. Complete your booking now to secure it. Still available online.',
      demandBookSoon: 'Still bookable online. Secure this date before it goes.',
      softUrgencyLead: 'Popular dates fill fast',
      softUrgencyDetail: 'Private tours book out early on busy weekdays.',
      popularDates: 'Popular dates',
      blockedTitle: 'Fully booked',
      blockedText:
        'This departure date is fully booked. Contact our team for a waitlist or another start date.',
      peakTitle: 'High demand day',
      peakText:
        'Saturdays are often fully booked for private multi day tours. Message us to check real time availability.',
      confirmLead: 'Subject to confirmation',
      confirmDetail: 'We will confirm your private driver within 24 hours after booking.',
      tryAnotherDate: 'Or pick another date above to book online.',
      processing: 'Processing...',
      toastProcessing: 'Processing your booking...',
      toastPleaseWait: 'Please wait',
      toastSuccess: 'Your booking has been completed successfully!',
      toastConfirmed: 'Booking Confirmed',
      toastErrorMsg: 'There was an error processing your booking. Please try again later.',
      toastFailed: 'Booking Failed',
    },
  },

  home: {
    hero: {
      title: 'Private Sri Lanka Tours and Holiday Packages with Driver',
      subtitle:
        'Book a private Sri Lanka tour or a tailor made holiday package with your own chauffeur guide. See Sigiriya, Kandy, Ella, Nuwara Eliya, Yala, Mirissa and Galle at your own pace. Local experts since 1992, trusted by travellers from the UK, Germany, France, Italy, Spain, Poland and the rest of Europe.',
      slide2: 'Sri Lanka Tour Packages with a Private Driver',
      slide3: 'Private Chauffeur Tours Across Sri Lanka',
      slide4: 'Sigiriya, Kandy, Ella and Sri Lanka Highlights',
      slide5: 'Yala Safari and Sri Lanka Wildlife Tours',
      slideGuestSigiriya: 'Real Guests with Sundown Tours in Sri Lanka',
      slideGuestSigiriyaAlt:
        'Sundown Tours guests celebrating with our team, holding a banner at Sigiriya, and posing with our private vehicle',
    },
    intro: {
      title: 'Sri Lanka Tours and Vacation Packages with Local Experts',
      subtitle: 'Private Sri Lanka tours with a chauffeur driver and custom itineraries for 2 to 10 day island trips.',
      feature1: 'Private Tours',
      feature2: 'Chauffeur Drivers',
      feature3: 'Tailor Made Packages',
      feature4: 'Trusted Local Guides',
    },
    aeo: {
      heading: 'Sri Lanka tours: places, season and how to book',
      whoQ: 'What are the main places to visit on a Sri Lanka tour?',
      whoA:
        'A first Sri Lanka tour usually includes Sigiriya Rock Fortress, Dambulla Cave Temple, the Temple of the Tooth in Kandy, the Ella train and Nine Arch Bridge, a Yala or Udawalawe safari, and a beach stay in Galle, Mirissa or Bentota. Sundown Tours, a local operator in Waskaduwa since 1992, plans that route as a private tour with your own chauffeur guide.',
      whereQ: 'Where does a private Sri Lanka tour start?',
      whereA:
        'Most private Sri Lanka tours start with pickup at Bandaranaike International Airport (CMB) in Katunayake, or at a hotel in Colombo or Negombo. Your chauffeur guide meets you there. Sundown Tours is based in Waskaduwa, Kalutara, on the west coast, and you do not need to drive.',
      whenQ: 'When is the best time to visit Sri Lanka?',
      whenA:
        'December to April is the best time for the south and west coasts, including Galle, Mirissa and Bentota. May to September is usually better for the east coast, including Trincomalee. The Cultural Triangle and hill country can be visited year round, and we match the route to your travel month.',
      bookQ: 'How do I book a private Sri Lanka tour?',
      bookA:
        'Send your dates, number of travellers and interests on WhatsApp. Sundown Tours replies within 24 hours with a route, driving times and a clear price for a private chauffeur tour. You can also use the contact form on this page.',
      howTitle: 'How to book a private Sri Lanka tour',
      how1: 'Tell us your dates, travellers and interests on WhatsApp or the contact form.',
      how2: 'We send a proposed route, driving times and a transparent price within 24 hours.',
      how3: 'You confirm the dates. We assign a chauffeur guide and meet you at Colombo airport or your hotel.',
    },
    destinations: {
      title: 'Top Sri Lanka Destinations',
      subtitle: 'Handpicked places to visit in Sri Lanka, each easy to reach on a private tour with your own driver.',
      explore: 'Explore destination',
      exploreAria: 'Explore',
      sigiriya: 'Sigiriya',
      sigiriyaAlt: 'Sigiriya Rock Fortress Sri Lanka',
      ella: 'Ella',
      ellaAlt: 'Nine Arch Bridge near Ella Sri Lanka',
      yala: 'Yala Safari',
      yalaAlt: 'Yala National Park safari Sri Lanka',
      kandy: 'Kandy',
      kandyAlt: 'Kandy cultural city Sri Lanka',
      dambulla: 'Dambulla',
      dambullaAlt: 'Dambulla cave temple Sri Lanka',
      galle: 'Galle',
      galleAlt: 'Galle Fort Sri Lanka',
    },
    popular: {
      title: 'Popular Sri Lanka Tours',
      tour7: '7 Day Private Sri Lanka Tour',
      tour8: '8 Day Private Sri Lanka Tour',
      ellaDay: 'Ella Day Tour',
      sigiriyaDay: 'Sigiriya Day Tour',
    },
    packages: {
      tag: 'PACKAGES',
      title: 'Explore Our Best Tours',
      subtitle: 'Choose one of our best selling Sri Lanka tours or ask us to tailor a private route around you.',
      multiDay: 'Multi Day Tours',
      day: 'Day Tours',
    },
    about: {
      tag: 'ABOUT US',
      title: 'Trusted Sri Lanka Tour Company',
      p1: 'Sundown Tours Sri Lanka has planned trusted private tours since 1992. With over three decades of local experience, we specialise in private tours, tailor made holidays and chauffeur driven journeys built around what each traveller wants.',
      p2: 'From the cultural heritage of Sigiriya and Kandy to the tea hills of Ella and Nuwara Eliya and the leopards of Yala National Park, we plan private journeys across the whole island.',
      gallery1Alt: 'Guests holding a Sundown Tours board on a Sri Lanka viewpoint',
      gallery2Alt: 'Sundown Tours guests at Labookellie tea estate',
      gallery3Alt:
        'Two guests holding a Sundown Tours banner with Sigiriya Rock Fortress behind them',
      gallery4Alt:
        'Guests pointing to a Sundown Tours sign on our private vehicle at Sigiriya',
      gallery5Alt:
        'Guests and Sundown Tours hosts celebrating together with framed travel photo collages',
    },
    features: {
      f1Title: 'Affordable Sri Lanka Tour Packages',
      f1Desc: 'Affordable private Sri Lanka tours and tailor made holiday packages for every budget.',
      f2Title: 'Professional Chauffeur Guides and Personalised Service',
      f2Desc: 'Experienced chauffeur guides covering Sigiriya, Kandy, Ella, Yala, and Galle.',
      f3Title: 'Trusted Sri Lanka Travel Experts',
      f3Desc: 'Cultural tours, wildlife safaris, beach holidays, and luxury private round tours.',
    },
    services: {
      eyebrow: 'Sri Lanka Travel Services',
      title: 'Premium Sri Lanka Tours, Travel and Chauffeur Services',
      lead: 'Complete Sri Lanka travel solutions including private tours, chauffeur driven round tours, hotel reservations, train tickets, and customized holiday packages.',
      s1Title: 'Multilingual Private Chauffeur Guides in Sri Lanka',
      s1Desc: 'Professional multilingual chauffeur guides for personalized private tours.',
      s2Title: 'Train Tickets and Attraction Entrance Booking',
      s2Desc: 'Ella train tickets, safari bookings, and entrance tickets arranged for you.',
      s3Title: '4 Star Hotel Accommodation',
      s3Desc: 'Carefully selected 4 star hotels on our private Sri Lanka tour packages.',
    },
    vehicles: {
      tag: 'OUR FLEET',
      title: 'Our Vehicles',
      subtitle:
        'Travel in modern air conditioned SUVs and high roof vans, reserved only for your private group.',
      typeSuv: 'SUV',
      typeKdh: 'High roof KDH',
      suvGrey: 'Grey Honda SUV',
      suvGreyAlt: 'Grey Honda SUV for private Sri Lanka chauffeur tours',
      suvRed: 'Red Honda SUV',
      suvRedAlt: 'Red Honda SUV for private Sri Lanka chauffeur tours',
      kdhWhite: 'White high roof van',
      kdhWhiteAlt: 'White high roof Toyota van for family Sri Lanka tours',
      kdhSilver: 'Silver high roof van',
      kdhSilverAlt: 'Silver high roof Toyota van for group Sri Lanka tours',
      note: 'Air conditioned · Experienced chauffeur · Number plates blurred for privacy',
    },
    faqTitle: 'Frequently Asked Questions',
    faq: [
      {
        q: 'How do I book a private Sri Lanka tour?',
        a: 'You can book directly through WhatsApp or our contact form. We reply within 24 hours with a tailor made itinerary and a transparent quote for your private tour.',
      },
      {
        q: 'Do your Sri Lanka tour packages include a private driver?',
        a: 'Yes. Every Sundown Tours holiday package includes an experienced English speaking chauffeur guide, an air conditioned vehicle, fuel and all driver expenses. You do not share the car with other groups.',
      },
      {
        q: 'Can I customise a Sri Lanka vacation itinerary?',
        a: 'Yes. All Sri Lanka tours are tailor made. Tell us your dates, pace and interests (safari, tea country, beaches, family travel) and we design the route around you.',
      },
      {
        q: 'What are the most beautiful places in Sri Lanka?',
        a: 'On a private tour we usually include Sigiriya Rock Fortress, the Kandy Temple of the Tooth, Ella’s Nine Arch Bridge and hill country train, a Yala National Park safari, and a south coast stay near Galle or Mirissa.',
      },
      {
        q: 'Do you handle Sri Lanka inbound tourism for private groups?',
        a: 'Yes. Sundown Tours is a local inbound tourism operator based in Waskaduwa. We plan Sri Lanka private tours for travellers from the UK and Europe, with a chauffeur guide, hotels and safari bookings.',
      },
      {
        q: 'Where is the best Sri Lanka safari?',
        a: 'Yala National Park is the best known Sri Lanka safari for leopards. Udawalawe is stronger for elephants and families. We book private jeep safaris to match your dates and route.',
      },
      {
        q: 'When is the best time to visit Sri Lanka from Europe?',
        a: 'Sri Lanka is a year round destination. The south and west coasts are best from December to April; the east coast is typically better from May to September. We plan private itineraries around the monsoon that matches your travel month.',
      },
      {
        q: 'Which Sri Lanka tour package is best for first time visitors?',
        a: 'Most first time visitors choose a 7, 8 or 10 day private round tour: Cultural Triangle (Sigiriya, Kandy), hill country (Ella, Nuwara Eliya), a wildlife safari and a beach finish.',
      },
      {
        q: 'Do you offer Sri Lanka holidays for travellers from Europe?',
        a: 'Yes. We specialise in private chauffeur tours for guests from Germany, the UK, France, Italy, Spain, the Netherlands, Switzerland and Poland, with driver guides in English, German, Polish and Russian and WhatsApp planning before you fly.',
      },
      {
        q: 'Can I hire a Sri Lanka private driver or chauffeur?',
        a: 'Yes. You can hire a private driver in Sri Lanka and get an experienced chauffeur guide with your own air conditioned vehicle, not a shared coach. Airport pickup at Colombo is included on multi day tours.',
      },
      {
        q: 'What to see in Sri Lanka in one trip?',
        a: 'Top 10 places to visit in Sri Lanka on our routes include Sigiriya, Dambulla, Kandy, Nuwara Eliya, Ella train, Yala or Wilpattu safari, Galle, Mirissa whale watching in season, Bentota or Madu River, and Colombo if you want a city day.',
      },
      {
        q: 'Do you run Sri Lanka group tours or private tours?',
        a: 'We mainly run private tours for your own family or friends. That is a small private group with your own vehicle and tour guide, not a large group tour coach with strangers. For large groups that need a bus, please contact us personally by WhatsApp or email, because we prepare a custom quotation for each group.',
      },
      {
        q: 'Do you offer Sri Lanka day tours and guided tours from Colombo?',
        a: 'Yes. Sri Lanka day tours include Sigiriya, Kandy, Ella and Galle with an experienced chauffeur tour guide. Multi day tours of Sri Lanka add safari, hill country and beach time.',
      },
      {
        q: 'Where is Sri Lanka and what is the time difference from the UK?',
        a: 'Sri Lanka is an island south of India. Local time is UTC+5:30, which is 5 hours 30 minutes ahead of the UK in winter and 4 hours 30 minutes ahead during British Summer Time. Airport pickup for private tours is at Colombo Bandaranaike (CMB).',
      },
      {
        q: 'Do you run private tours or large coach tours?',
        a: 'Sundown Tours runs private chauffeur tours for your own party, so you travel with your own guide and vehicle, not on a shared coach. For large groups that need a bus, please contact us personally by WhatsApp or email and we will prepare a quotation.',
      },
    ],
  },

  about: {
    header: 'About',
    breadcrumb: 'About',
    eyebrow: 'About Us',
    title: 'Trusted Sri Lanka Tour Company Since 1992',
    p1: 'Sundown Tours Sri Lanka is a locally registered tour operator based in Waskaduwa on the west coast. Since 1992 we have planned private chauffeur driven tours for travellers from Germany, the UK, France, Italy, Spain, Poland and beyond, focusing on clear communication, experienced guides and itineraries that match your pace rather than a fixed group schedule.',
    p2: 'Our routes cover the Cultural Triangle (Sigiriya, Dambulla, Anuradhapura), Kandy and the hill country (Ella, Nuwara Eliya), wildlife parks such as Yala and Udawalawe, and the southwest coast around Galle and Hikkaduwa. Every package includes a private air conditioned vehicle, an English speaking chauffeur guide, fuel and driver expenses. Hotels, entrance tickets and safaris can be arranged with transparent pricing.',
    p3: 'Whether you need a one day Sigiriya excursion or a ten day island circuit finishing at the beach, you speak directly with our planning team on WhatsApp or email. We reply within 24 hours with a proposed route, realistic driving times and a clear quote, with no call centres and no hard sell.',
    whyTitle: 'Why Choose Sundown Tours',
    whyIntro:
      'We are a Waskaduwa based family tour company. You speak with the same local planners who build your route, with no call centre. You travel with a private chauffeur guide who knows the roads, timings and seasonal conditions.',
    why1Title: 'Local expertise since 1992',
    why1Body:
      'Three decades of private chauffeur driven tours for travellers from Germany, the UK, France, Italy, Spain, Poland and beyond, with realistic driving times and transparent quotes.',
    why2Title: 'Named people you can message',
    why2Body:
      'Meet Dilan (Founder) and Yohan (Senior Consultant) on our team and WhatsApp them directly for itinerary questions before you book.',
    why3Title: 'Private vehicle, your pace',
    why3Body:
      'Every package includes a private air conditioned vehicle and chauffeur guide. Hotels, tickets and safaris can be arranged with clear pricing.',
    teamTitle: 'Meet Our Team',
    teamLead:
      'The same local planners who answer your WhatsApp also help shape your route. Photos and roles below match the people you will speak with.',
    founderName: 'Dilan Lakshitha',
    founderRole: 'Owner and Founder',
    founderBio:
      'Founder of Sundown Tours Sri Lanka. Plans private itineraries from Waskaduwa and coordinates chauffeur guides across the Cultural Triangle, hill country, wildlife parks and the southwest coast.',
    consultantName: 'Yohan Malshika',
    consultantRole: 'Senior Consultant',
    consultantBio:
      'Senior consultant supporting Europe bound travellers with day to day planning, WhatsApp updates and adjustments while you are on the road in Sri Lanka.',
    driversTitle: 'Chauffeur guides',
    driversBody:
      'Your journey is with a professional chauffeur guide in a private vehicle. Guides speak fluent English; other European languages can be arranged on request. We do not publish individual driver licence numbers on this website.',
    hqTitle: 'Headquarters',
    hqBody:
      'Our only published office is our headquarters in Waskaduwa, Kalutara North, Sri Lanka. We do not claim regional or international branch offices on this website.',
    successTitle: 'Traveller feedback',
    successBody:
      'Read recent guest experiences on TripAdvisor and the review widget on our homepage. We do not invent testimonials or awards we have not earned.',
    partnershipsTitle: 'Local partnerships',
    partnershipsBody:
      'We work with hotels, safari jeep operators and local restaurants along our routes including Sundown Beach Restaurant in Waskaduwa and disclose booking prices transparently in your quote.',
    credentialsTitle: 'Business registration',
    credentialsBody:
      'Sundown Tours is a registered Sri Lankan business. Ask us on WhatsApp if you would like to see our business registration before you book.',
    features: {
      f1Title: 'Affordable Sri Lanka Tour Packages',
      f1Desc:
        'We provide affordable private Sri Lanka tours, tailor made holiday packages, and chauffeur driven tours designed to fit every budget without compromising comfort, safety, and quality travel experiences.',
      f2Title: 'Professional Chauffeur Guides and Personalized Service',
      f2Desc:
        'Our experienced chauffeur guides and travel experts ensure a safe, comfortable, and personalized Sri Lanka travel experience, covering top destinations like Sigiriya, Kandy, Ella, Yala, and Galle.',
      f3Title: 'Trusted Sri Lanka Travel Experts',
      f3Desc:
        'As a trusted local Sri Lanka tour operator, we welcome travelers worldwide and offer unforgettable experiences including cultural tours, wildlife safaris, beach holidays, and luxury private round tours across Sri Lanka.',
    },
    faqTitle: 'Frequently Asked Questions',
    faq: [
      {
        q: 'How long has Sundown Tours operated in Sri Lanka?',
        a: 'We have been crafting private tours across Sri Lanka since 1992, with more than 30 years of local expertise and thousands of happy travelers from across Europe.',
      },
      {
        q: 'Is Sundown Tours a registered local business?',
        a: 'Yes. Sundown Tours is a registered Sri Lankan business based in Waskaduwa, Kalutara. You plan your trip directly with our local team and travel with an experienced chauffeur guide.',
      },
      {
        q: 'Which languages do your guides speak?',
        a: 'Our chauffeur guides speak fluent English, and we can arrange guides for other European languages on request.',
      },
    ],
  },

  services: {
    header: 'Our Services',
    breadcrumb: 'Services',
    eyebrow: 'What We Offer',
    title: 'Sri Lanka Travel and Chauffeur Services',
    lead: 'From private round tours and day trips to hotel reservations and train tickets, we handle every detail of your Sri Lanka holiday.',
    items: {
      s1Title: 'Private Sri Lanka Round Tours',
      s1Desc:
        'Multi day private round tours with a dedicated chauffeur guide, covering culture, wildlife, hill country and beaches.',
      s2Title: 'Chauffeur Driver Services',
      s2Desc:
        'Comfortable air conditioned vehicles with an experienced English speaking driver for the entire journey.',
      s3Title: 'Tailor Made Holiday Packages',
      s3Desc: 'Fully customized itineraries designed around your dates, interests, pace and budget.',
      s4Title: 'Wildlife Safari Tours',
      s4Desc: 'Jeep safaris in Yala, Udawalawe and Wilpattu to see leopards, elephants and exotic birds.',
      s5Title: 'Hotel and Accommodation Booking',
      s5Desc: 'Handpicked stays from luxury resorts to boutique guesthouses at the best available rates.',
      s6Title: 'Airport Transfers and Day Tours',
      s6Desc: 'Reliable airport pick up and drop off plus flexible private day tours to top attractions.',
    },
    faqTitle: 'Frequently Asked Questions',
    faq: [
      {
        q: 'What is included in your chauffeur service?',
        a: 'Our chauffeur service includes a modern air conditioned vehicle, an experienced English speaking driver guide, fuel, parking and all driver accommodation and meals.',
      },
      {
        q: 'Do you offer airport pick up?',
        a: 'Yes, we provide reliable pick up and drop off at Bandaranaike International Airport (CMB) as part of every tour.',
      },
    ],
  },

  tours: {
    guideT1: 'How to choose a private Sri Lanka tour',
    guideB1: 'Pick your length first. Two to four days suit a first taste of the Cultural Triangle, Kandy, Ella and a safari. Five to seven days add the south coast and the tea country at an easy pace. Eight to ten days leave time for Wilpattu or the east coast, whale watching in season and slow beach days. Every tour is private, with a local chauffeur, and the route is adjusted to your dates.',
    guideT2: 'Day tours from anywhere in Sri Lanka',
    guideB2: 'Short on time? Our private day tours to Sigiriya, Kandy, Ella and Galle start at your hotel and return the same day, with a chauffeur and flexible stops. They also work as add ons to a longer trip.',
    guideT3: 'All Sri Lanka tours',
    guideT4: 'What every tour includes',
    guideB4: 'A private chauffeur and vehicle, hotel pickup and a daily plan that we adjust to weather, park timing and your pace. Meals and entrance fees differ by tour, so check the included and excluded list on each tour page.',
    header: 'Sri Lanka Tour Packages',
    breadcrumb: 'Tour Packages',
    eyebrow: 'Private Round Tours',
    title: 'Sri Lanka Tour Packages and Private Holidays',
    lead: 'Compare private Sri Lanka tour packages from 2 to 10 days, plus one day tours. Every holiday is private, tailor made and led by a local chauffeur guide, with no group coaches.',
    faqTitle: 'Frequently Asked Questions',
    faq: [
      {
        q: 'Are these Sri Lanka tours private?',
        a: 'Yes, every tour is 100% private. You travel only with your own group, your own chauffeur guide and your own vehicle, with the freedom to adjust the itinerary.',
      },
      {
        q: 'How much do Sri Lanka tour packages cost?',
        a: 'Prices depend on travellers, hotel category and season. We quote in a clear package (vehicle, driver guide, fuel) so you can compare private holidays without hidden extras. Message us for a tailored quote.',
      },
      {
        q: 'Which Sri Lanka holiday is best for first time visitors?',
        a: 'Our 7 to 10 day round tours are ideal for first time visitors as they combine culture, wildlife, hill country and beaches in one balanced itinerary.',
      },
      {
        q: 'Can I book a Sri Lanka vacation with a private driver only?',
        a: 'Yes. Choose a full tour package with hotels arranged, or a chauffeur only  itinerary if you prefer to book stays yourself. Both options include an experienced private driver guide.',
      },
    ],
  },

  contact: {
    header: 'Contact Us',
    breadcrumb: 'Contact',
    eyebrow: 'Get In Touch',
    title: 'Plan Your Sri Lanka Tour',
    lead: 'Tell us about your dream Sri Lanka holiday and our local team will reply within 24 hours with a tailor made itinerary.',
    form: {
      name: 'Your Name',
      email: 'Your Email',
      phone: 'Your Phone',
      phonePlaceholder: '712345678',
      countryCode: 'Country code',
      message: 'Your Message',
      submit: 'Send Message',
      sending: 'Sending…',
      success: 'Your message has been sent successfully!',
      successToast: 'Message sent successfully!',
      error: 'There was an error sending your message. Please try again later.',
      errorToast: 'Failed to send message',
      nameRequired: 'Please enter your name',
      emailRequired: 'Please enter a valid email',
      phoneRequired: 'Please enter a valid phone number (7 to 15 digits)',
      messageRequired: 'Please enter your message',
      trustReply: 'Reply within 24h',
      trustPrivate: 'Private enquiry',
    },
    infoTitle: 'Contact Information',
    infoSubtitle: 'Speak directly with our Sri Lanka based planning team.',
    address: 'No 302, Mahawaskaduwa, Waskaduwa, Kalutara North, Sri Lanka',
    responseTime: 'Within 24 hours usually faster on WhatsApp',
    labels: {
      headquarters: 'Headquarters',
      phone: 'Phone',
      whatsapp: 'WhatsApp',
      email: 'Email',
      hours: 'Business hours',
      response: 'Response time',
    },
    cta: {
      whatsapp: 'Chat on WhatsApp',
      tripadvisor: 'Read TripAdvisor Reviews',
      maps: 'Open Google Maps',
    },
    trustTitle: 'Why travellers choose us',
    trust: {
      experts: 'Local Sri Lankan experts',
      tailored: 'tailor made tours',
      response: 'Fast response within 24 hours',
      travelers: 'Happy travelers since 1992',
    },
    faqTitle: 'Frequently Asked Questions',
    faq: [
      {
        q: 'How quickly will you reply to my enquiry?',
        a: 'We reply to all tour enquiries within 24 hours, usually much faster via WhatsApp.',
      },
      {
        q: 'Can I contact you on WhatsApp?',
        a: 'Yes, WhatsApp is the fastest way to reach us. Message us any time and our local team will help plan your trip.',
      },
    ],
  },

  tour7: {
    header: '7 Day Sri Lanka Tour',
    breadcrumb: '7 Day Sri Lanka Tour',
    title: '7 Day Sri Lanka Private Tour',
    lead: 'Experience the best of Sri Lanka in seven days: the Sigiriya rock fortress, the sacred city of Kandy, the scenic hill country of Ella and an unforgettable Yala safari, all with your private chauffeur guide.',
    faqTitle: 'Frequently Asked Questions',
    faq: [
      {
        q: 'What does the 7 day Sri Lanka tour include?',
        a: 'The tour includes a private chauffeur guide, air conditioned vehicle, all transport, and a flexible itinerary covering Sigiriya, Kandy, Ella and Yala National Park. Hotels can be added in your preferred category.',
      },
      {
        q: 'Is 7 days enough to see Sri Lanka?',
        a: 'Seven days is a perfect introduction to Sri Lanka, comfortably combining culture, hill country scenery and a wildlife safari without feeling rushed.',
      },
      {
        q: 'Can I extend the 7 day tour with a beach stay?',
        a: 'Yes. We can easily add extra nights on the south or west coast for a relaxing beach finish to your Sri Lanka holiday.',
      },
    ],
  },

  notFound: {
    title: 'Page Not Found',
    breadcrumb: '404',
    heading: 'We could not find that page',
    body: 'The link may be outdated, mistyped, or the page may have moved. Use the links below to continue planning your private Sri Lanka tour.',
    ctaHome: 'Back to home',
    ctaTours: 'View tour packages',
    ctaContact: 'Contact us',
    helpfulLinks: 'Helpful links',
    linkDriver: 'Private driver guide',
  },

  cancellation: {
    eyebrow: 'Bookings and Changes',
    h1: 'Cancellation Policy',
    heroText:
      'This page explains how Sundown Tours Sri Lanka handles booking changes, deposits and cancellations for private tours and chauffeur driver  services.',
    lastUpdated: 'Last updated: 29 December 2026',
    backLink: 'Back to home',
    summaryTitle: 'At a glance',
    s1: 'Enquiries are free \u2014 no charge before confirmation',
    s2: 'A deposit may be required to hold your dates',
    s3: 'Free cancellation up to 1 day before your tour starts',
    s4: 'Contact us by WhatsApp or email to request changes',
    sec1Title: '1. Before your booking is confirmed',
    sec1P1:
      'Sending an enquiry or receiving a quotation does not commit you to travel. You may withdraw at any time before paying a deposit, at no cost.',
    sec1P2:
      'We will confirm availability, itinerary details and the total price in writing before asking for any payment.',
    sec2Title: '2. Deposits and confirmation',
    sec2P1:
      'To secure your preferred dates, vehicle and driver, we may ask for a deposit. The amount and due date will be stated clearly in your booking confirmation.',
    sec2P2:
      'Your tour is considered confirmed once we receive the agreed deposit and send written confirmation. The remaining balance is typically due before or at the start of your tour, as stated in your confirmation.',
    sec3Title: '3. Cancellation by you',
    sec3Intro:
      'If you need to cancel a confirmed booking, please contact us as soon as possible. Refunds depend on how far in advance you cancel:',
    tier1Label: '1 day or more before the tour start date:',
    tier1Text: 'full refund of any deposit paid',
    tier3Label: 'Less than 1 day before the start date, or no show:',
    tier3Text: 'deposit is non refundable',
    sec3Note:
      'Bank or payment provider fees already incurred may be deducted from any refund. Third party costs we have prepaid on your behalf (park tickets, hotel deposits, safari jeeps, etc.) are refunded only if those suppliers allow a refund.',
    sec4Title: '4. Changes to your booking',
    sec4P1:
      'Date changes, route adjustments and group size updates are often possible if we have enough notice and availability. Minor changes made more than 7 days before travel are usually handled at no extra charge.',
    sec4P2:
      'Major changes close to your start date, or changes that require rebooking prepaid services, may incur additional costs. We will always explain any fees before you confirm the change.',
    sec5Title: '5. Cancellation or changes by Sundown Tours',
    sec5P1:
      'We rarely cancel confirmed tours. If we must do so because of vehicle breakdown, driver illness or another issue within our control, we will offer an alternative driver or vehicle, reschedule your dates, or provide a full refund of amounts paid to us for undelivered services.',
    sec6Title: '6. Force majeure',
    sec6P1:
      'Events beyond our reasonable control \u2014 such as severe weather, natural disasters, civil unrest, public health restrictions, or government travel bans \u2014 may affect your tour or our ability to operate on certain routes.',
    sec6P2:
      'In such cases we will work with you in good faith to reschedule where possible. If travel is not feasible, refunds will be handled fairly based on services already delivered and costs we cannot recover from suppliers.',
    sec7Title: '7. Travel insurance',
    sec7P1:
      'We recommend travel insurance that covers cancellation, medical expenses and trip interruption. Insurance claims are handled directly between you and your insurer; we can provide documentation to support a claim where appropriate.',
    sec8Title: '8. How to request a change or cancellation',
    sec8P1:
      'Please contact us as soon as your plans change. The fastest way to reach us is WhatsApp; email is fine for written records.',
    whatsappLabel: 'WhatsApp:',
    emailLabel: 'Email:',
    locationLabel: 'Location:',
    sec8P2: 'Include your name, tour dates and booking reference (if you have one) so we can respond quickly.',
  },

  testimonials: {
    header: 'Guest Reviews',
    breadcrumb: 'Reviews',
    eyebrow: 'Review Center',
    title: 'Real Guest Reviews for Sundown Tours Sri Lanka',
    intro:
      'Read recent feedback from travellers who booked private chauffeur tours with us. Reviews below are loaded from our live review widget and our TripAdvisor listing we do not invent testimonials or star ratings on this page.',
    attribution:
      'Every review is attributed on the platform where it was published. If review schema is shown in search results elsewhere, it must match visible platform reviews only.',
    ctaTripadvisor: 'Open TripAdvisor reviews',
    ctaWhatsapp: 'Ask us on WhatsApp',
    ctaTours: 'Browse private tour packages',
    topicsHeading: 'Explore related tours and guides',
    widgetHeading: 'Customer reviews',
    widgetLoading: 'Loading reviews…',
    topics: {
      toursTitle: 'Tour package reviews',
      toursBody: 'See multi day private itineraries guests commonly book after reading reviews.',
      toursLink: 'View tour packages',
      safariTitle: 'Safari experiences',
      safariBody: 'Plan Yala and wildlife days with our safari guide, then confirm details on WhatsApp.',
      safariLink: 'Read the safari guide',
      familyTitle: 'Family travellers',
      familyBody: 'Pacing tips for private family tours with children of different ages.',
      familyLink: 'Family tours guide',
      honeymoonTitle: 'Honeymoon and couples',
      honeymoonBody: 'Private routes mixing culture, tea country and beach time for couples.',
      honeymoonLink: 'Honeymoon guide',
      driverTitle: 'Private chauffeur',
      driverBody: 'What a driver guide service includes and how European guests typically use it.',
      driverLink: 'Private driver guide',
      destinationsTitle: 'Destinations',
      destinationsBody: 'Deep dive destination pages for Sigiriya, Ella, Yala, Kandy, Dambulla and Galle.',
      destinationsLink: 'Browse destinations',
    },
    ariaCarousel: 'Guest reviews',
    ariaSlide: 'Review',
  },

  destinationsHub: {
    s1t: 'How to choose your Sri Lanka destinations',
    s1b: 'Sri Lanka is a small island, but road distances are slow. Group places by region: the Cultural Triangle (Sigiriya, Dambulla, Polonnaruwa, Anuradhapura), the hill country (Kandy, Nuwara Eliya, Ella), the south coast (Galle, Mirissa, Weligama, Hiriketiya), the safari parks (Yala, Kalpitiya) and the east coast (Trincomalee, Arugam Bay). Most travellers combine three or four regions.',
    s2t: 'Destinations by season',
    s2b: 'From December to March the west and south coast is at its best. From May to September the east coast, the Cultural Triangle and many safari parks are stronger. The hill country is most pleasant from January to March. Check each destination page and our best time guide before you choose.',
    s3t: 'Visit them with a private driver',
    s3b: 'A private chauffeur links these places on your own schedule, with stops at viewpoints, tea estates and local lunch spots. Browse a destination, then ask for a custom route or choose one of our private tours from 2 to 10 days. Send your dates for a free quote and book direct.',
    faqT: 'Questions about Sri Lanka destinations',
    q1: 'What are the best places to visit in Sri Lanka?',
    a1: 'Sigiriya, Kandy, Ella, Yala National Park, Galle Fort and Mirissa are the most popular places to visit in Sri Lanka, with Nuwara Eliya, Polonnaruwa and Trincomalee as strong additions.',
    q2: 'How many destinations can I visit in 7 days?',
    a2: 'Most travellers comfortably visit four or five, for example Sigiriya, Kandy, Ella, Yala and the south coast, with one longer travel day between regions.',
    h1: 'Best Places to Visit in Sri Lanka',
    breadcrumb: 'Destinations',
    lead: 'From Sigiriya’s rock fortress to Yala’s leopard country and Galle’s colonial fort, explore the best places to visit in Sri Lanka, then book a private driver tour direct with our local team.',
    relatedTitle: 'Related destinations',
  },
  guidesHub: {
    h1: 'Sri Lanka Travel Guides',
    breadcrumb: 'Travel Guides',
    lead: 'Practical Sri Lanka travel guides written by our local team: ETA and visa rules, best time to visit, weather by month, wildlife and safari, beaches, food, safety and how to travel with a private chauffeur guide. Ready to go? Book your private tour directly with Sundown Tours and get a free quote.',
    relatedTitle: 'Related guides',
    cardCta: 'Read guide',
    restaurantsTitle: 'Where to eat',
    restaurantLink: 'Sundown Beach Restaurant',
    foodGuideLink: 'Sri Lanka food guide',
  },

  restaurantsExplore: {
    h1: 'Where to Eat in Sri Lanka: Coast Dining and Sundown Beach Restaurant',
    breadcrumb: 'Restaurants',
    intro:
      'Eating well in Sri Lanka is less about a single “best restaurant” list and more about matching the meal to the coast, the time of day and how far you want to travel after dinner. Rice and curry is the everyday staple inland; grilled seafood defines the south and west coasts; Galle Fort mixes colonial dining rooms with serious coffee. This page explains where travellers actually eat on a private tour, then lists the full menu at Sundown Beach Restaurant in Waskaduwa, our own coastal kitchen between Colombo and Galle.',
    aroundTitle: 'How dining works on a Sri Lanka tour',
    aroundBody:
      'On a chauffeur guided round tour, lunch is usually a set rice and curry house chosen for cleanliness and pace, not a long restaurant stop. Dinner is where you choose: hotel restaurant, a beach grill, or a town you are already sleeping in. Confirm whether seafood is priced per kilo before ordering whole fish or crab, the most common bill surprise on the south coast.\n\nVegetarians eat easily if you ask for vegetable curries without Maldive fish; vegans should say so clearly. Drink sealed water. Tip 5 to 10% only when service is not already included.',
    westTitle: 'West coast: Negombo, Kalutara and Waskaduwa',
    westBody:
      'The west coast is where most European flights land, so the first and last meals of a trip often happen here. Negombo has tourist grills near the beach; Colombo has hotel dining and a few strong local rice and curry rooms. Between Kalutara and Waskaduwa the catch is local, with tuna, seer, prawns and crab cooked the same day.\n\nSundown Beach Restaurant sits on this stretch (No 302, Mahawaskaduwa, Waskaduwa). Guests on our private tours often stop for a seafood lunch or a last dinner before a CMB departure. Opening hours are 8:00 to 22:00 daily; call +94 70 629 3585 to reserve a table.',
    southTitle: 'South coast and Galle Fort',
    southBody:
      'Unawatuna, Mirissa and Tangalle are strongest for simply grilled fish with lime, chilli and garlic butter. Inside Galle Fort, converted Dutch houses serve Sri Lankan spice with international technique; prices rise inside the walls, quality is usually reliable. Combine a morning on the ramparts with lunch in the fort or a later meal back on the Kalutara to Waskaduwa coast if you are heading north.\n\nFor a wider food primer covering hoppers, kottu, hoppers vs string hoppers and spice levels, read our Sri Lanka food guide. The menu below is the working card at Sundown Beach Restaurant, not a generic island wide list.',
    title: 'Explore nearby destinations and tours',
    lead: 'Sundown Beach Restaurant in Waskaduwa pairs easily with southwest coast stops and day tours to Galle Fort, west coast beaches and private chauffeur itineraries.',
    contactCta: 'Plan a private tour',
    faqTitle: 'Restaurants and Sundown Beach FAQ',
    faq: [
      {
        q: 'Is Sundown Beach Restaurant open to non hotel guests?',
        a: 'Yes. It is a coastal restaurant in Waskaduwa, open daily 8:00 to 22:00. You do not need to be on a Sundown Tours package to book a table.',
      },
      {
        q: 'Where should I eat on a first night after landing at CMB?',
        a: 'Most guests stay near Negombo or on the west coast (Kalutara/Waskaduwa) and eat locally rather than driving to Galle the same evening. Sundown Beach Restaurant is a straightforward seafood stop on that stretch.',
      },
      {
        q: 'Is seafood priced per portion or per kilo?',
        a: 'At Sundown Beach Restaurant the listed menu prices are per dish. Elsewhere on the south coast, always confirm per kilo versus per portion pricing before ordering whole fish or crab.',
      },
      {
        q: 'Can you include restaurant stops on a private tour?',
        a: 'Yes. Tell us dietary needs when you book. Lunch stops are planned around driving time; dinner can be at Sundown Beach Restaurant when you sleep on the west coast, or in Galle Fort / a beach town on south coast nights.',
      },
    ],
  },

  bookingSuccess: {
    heroTitle: 'Booking Confirmed!',
    thankYouPrefix: 'Thank you,',
    emailSentTo: 'A confirmation email has been sent to',
    tagline: 'Sri Lanka Private Tours',
    confirmedBadge: 'CONFIRMED',
    issued: 'Issued',
    travelerDetails: 'Traveler Details',
    tourDetails: 'Tour Details',
    paymentSummary: 'Payment Summary',
    name: 'Name',
    email: 'Email',
    phone: 'Phone',
    country: 'Country',
    travelDate: 'Travel Date',
    travelers: 'Travelers',
    personSingular: 'person',
    personPlural: 'persons',
    tour: 'Tour',
    duration: 'Duration',
    tourType: 'Tour Type',
    hotelCategory: 'Hotel category',
    guideOption: 'Guide',
    guideLanguage: 'Guide language',
    payment: 'Payment Method',
    payAtDestination: 'Payment Later (Pay at Destination)',
    description: 'Description',
    qty: 'Qty',
    amount: 'Amount',
    tourPackageFallback: 'Tour Package',
    subtotal: 'Subtotal',
    amountPaid: 'Amount Paid',
    amountDue: 'Amount Due',
    presentInvoice:
      'Please present this invoice on arrival. Our team will contact you if any details are needed.',
    thanks: 'We appreciate your booking enjoy your Sri Lanka adventure!',
    printInvoice: 'Print Invoice',
    backHome: 'Back to Home',
    defaultTravelerName: 'Traveler',
    emptyValue: '—',
  },

  seo: {
    home: {
      title: 'Sri Lanka Private Tours with Driver | 4 to 10 Days',
      description:
        'Private Sri Lanka tours with your own driver and a route made for you. Choose 4 to 10 days and book direct with a local team in Kalutara. Free quote.',
      keywords: 'private Sri Lanka tours, Sri Lanka with driver, chauffeur tour Sri Lanka, 7 day Sri Lanka itinerary, private driver Sri Lanka',
    },
    tours: {
      title: 'Sri Lanka Private Tour Packages with Prices | 2 to 10 Days',
      description:
        'Compare private Sri Lanka tour packages from 2 to 10 days, with clear prices and your own driver. Book direct with the local team. Get a free quote.',
      keywords: 'Sri Lanka tour packages, private Sri Lanka tour, round tour with driver, 7 day Sri Lanka tour, 10 day itinerary',
    },
    services: {
      title: 'Private Chauffeur and Tour Services | Sri Lanka',
      description:
        'Private chauffeur tours, tailor made holidays and day trips across Sri Lanka. Local drivers, flexible pacing, airport meet. Since 1992. Get a free quote.',
      keywords: 'Sri Lanka chauffeur service, private driver Sri Lanka, tailor made tours, day trips Sri Lanka',
    },
    about: {
      title: 'About Sundown Tours | Private Sri Lanka Since 1992',
      description:
        'Sundown Tours has planned private chauffeur holidays in Sri Lanka since 1992. Local team, European travellers, tailor made routes. Get a free quote.',
      keywords: 'Sundown Tours, Sri Lanka tour operator, private tours since 1992, local chauffeur guide',
    },
    contact: {
      title: 'Contact Sundown Tours | Free Quote for Sri Lanka',
      description:
        'Plan a private Sri Lanka tour with chauffeur. Tell us your dates and style; we reply with a free quote, usually within a day. Local team since 1992.',
      keywords: 'contact Sri Lanka tour, free quote Sri Lanka tour, book private chauffeur Sri Lanka',
    },
    tour7: {
      title: '7 Day Sri Lanka Private Tour with Driver | From $788',
      description:
        'Private 7 day Sri Lanka tour with driver: Wilpattu safari, Sigiriya, Kandy, Ella train and Mirissa beach. 4 star hotels, from $788 per person.',
      keywords: '7 day Sri Lanka tour, Wilpattu Mirissa itinerary, private chauffeur tour',
    },
    tour10: {
      title: '10 Day Sri Lanka Private Tour with Driver | From $1,100',
      description:
        'Private 10 day Sri Lanka tour: Wilpattu safari, Anuradhapura, Sigiriya, Kandy, Ella and the south coast. From $1,100 per person. Get a free quote.',
      keywords: '10 day Sri Lanka tour, full island private circuit, Hikkaduwa beach itinerary',
    },
    tour8: {
      title: '8 Day Sri Lanka Private Tour with Driver | From $995',
      description:
        'Private 8 day Sri Lanka tour with driver: Sigiriya, Kandy, the Ella train, a Yala safari and 2 nights in Mirissa. 4 star hotels, from $995 per person.',
      keywords: '8 day Sri Lanka tour, Yala and Mirissa beach, private island itinerary',
    },
    tour6: {
      title: '6 Day Sri Lanka Private Tour with Driver | From $750',
      description:
        'Private 6 day Sri Lanka tour with driver: Sigiriya, Kandy, tea country, a Yala safari and Mirissa beach. 4 star hotels, from $750 per person.',
      keywords: '6 day Sri Lanka tour, Yala safari and beach, private tour with driver',
    },
    tour5: {
      title: '5 Day Sri Lanka Private Tour with Driver | From $700',
      description:
        'Private 5 day Sri Lanka tour with driver: Sigiriya, Kandy, tea country, the Ella train and an Udawalawe safari. 4 star hotels, from $700 per person.',
      keywords: '5 day Sri Lanka tour, Nuwara Eliya tea country, private chauffeur itinerary',
    },
    tour4: {
      title: '4 Day Sri Lanka Private Tour with Driver | From $650',
      description:
        'Private 4 day Sri Lanka tour with driver: Kandy, the Ella train ride, a Yala jeep safari and Galle Fort. Half board hotels, from $650 per person.',
      keywords: '4 day Sri Lanka tour, Kandy Ella Yala, private safari tour with driver',
    },
    tour2ek: {
      title: '2 Day Ella and Kandy Tour | Private Car, From $285',
      description:
        'Private 2 day Ella and Kandy tour with your own driver. See Udawalawe elephants, Nine Arch Bridge and the Temple of the Tooth. From $285 per person.',
      keywords: '2 day Ella Kandy tour, private hill country Sri Lanka, Temple of the Tooth tour',
    },
    tour2ey: {
      title: '2 Day Ella and Yala Safari Tour | Private, From $275',
      description:
        'Private 2 day Ella and Yala safari tour with your own driver. Nine Arch Bridge, Ravana Falls, a morning jeep safari and hotel night. From $275 per person.',
      keywords: '2 day Ella Yala safari, private Yala tour, Ella safari weekend Sri Lanka',
    },
    ellaDay: {
      title: 'Ella Day Tour from Kalutara and Bentota | Private Car',
      description:
        'Private Ella day tour with hotel pickup in Kalutara or Bentota. See Nine Arch Bridge, Ravana Falls and ride the train. $290 for 2 people. Book direct.',
      keywords: 'Ella day tour, Nine Arch Bridge private tour, Little Adams Peak chauffeur',
    },
    galleDay: {
      title: 'Galle Day Tour from Bentota and Colombo | Private Car',
      description:
        'Private Galle day tour with hotel pickup. Visit Galle Fort, a turtle hatchery and the Bentota River with your own driver. $190 for 2 people. Book direct.',
      keywords: 'Galle day tour, Galle Fort private tour, south coast Sri Lanka chauffeur',
    },
    kandyDay: {
      title: 'Kandy Day Tour from Colombo | Private Car and Driver',
      description:
        'Private Kandy day tour from Colombo with hotel pickup. Visit the Temple of the Tooth, a tea factory and Kandy Lake. $250 for 2 people. Book direct.',
      keywords: 'Kandy day tour, Temple of the Tooth private tour, Kandy chauffeur',
    },
    sigiriyaDay: {
      title: 'Sigiriya Day Tour from Colombo or Kandy | Private Car',
      description:
        'Private Sigiriya day tour from Colombo or Kandy. Climb Sigiriya or Pidurangala, see Dambulla Cave Temple and the Temple of the Tooth. $266 for 2 people.',
      keywords: 'Sigiriya day tour, Lion Rock private tour, Dambulla caves day trip',
    },
    destinations: {
      title: 'Sri Lanka Destinations | Best Places to Visit',
      description:
        'Best places to visit in Sri Lanka: Sigiriya, Kandy, Ella, Yala, Galle and Mirissa. Choose your stops, then book a private driver tour direct. Free quote.',
      keywords: 'best places to visit in Sri Lanka, Sri Lanka destinations, Sigiriya Kandy Ella Yala, private tour places',
    },
    guides: {
      title: 'Sri Lanka Travel Guides | Private Tour Tips',
      description:
        'Sri Lanka travel guides from a local tour operator: best time, ETA and visa, safety, wildlife and private driver tips. Book direct for a free quote.',
      keywords: 'Sri Lanka travel guide, best time to visit Sri Lanka, Sri Lanka entry requirements, Sri Lanka ETA visa, is Sri Lanka safe, private driver Sri Lanka, Sri Lanka tour guide',
    },
    destSigiriya: {
      title: 'Sigiriya Rock Sri Lanka | Climb Guide and Day Tours',
      description:
        'Climb Sigiriya Lion Rock with a private English speaking driver guide. Climb times, tickets, best season and Dambulla combined. Book direct, free quote.',
      keywords: 'Sigiriya Sri Lanka, Sigiriya rock climb, Lion Rock, Sigiriya day tour, Dambulla Sigiriya tour',
    },
    destElla: {
      title: 'Ella Sri Lanka | Nine Arch Bridge and Train Guide',
      description:
        'Plan Ella with the Nine Arch Bridge, Little Adams Peak, Ella Rock and the Kandy to Ella train on a private driver tour. Book direct and get a free quote.',
      keywords: 'Ella Sri Lanka, Nine Arch Bridge, Kandy to Ella train, Little Adams Peak, Ella private tour',
    },
    destYala: {
      title: 'Yala National Park Safari | Leopard Tips and Tours',
      description:
        'Book a private Yala National Park safari with a licensed tracker. Leopard odds, best season, jeep timing and Ella or beach combinations. Free quote.',
      keywords: 'Yala National Park, Yala safari, leopard safari Sri Lanka, private Yala safari, Yala tour',
    },
    destKandy: {
      title: 'Kandy Sri Lanka | Temple of the Tooth Guide',
      description:
        'Visit Kandy with a private driver guide: Temple of the Tooth, lake, botanical gardens and the road to Ella. Practical tips. Book direct, free quote.',
      keywords: 'Kandy Sri Lanka, Temple of the Tooth, Kandy tour, Kandy day trip, things to do in Kandy',
    },
    destDambulla: {
      title: 'Dambulla Cave Temple | Golden Temple Visit Guide',
      description:
        'Visit the Dambulla Golden Cave Temple: five caves, murals, dress rules, timing and how to pair it with Sigiriya on a private day tour. Book direct.',
      keywords: 'Dambulla cave temple, Golden Temple Dambulla, Dambulla Sri Lanka, Dambulla Sigiriya day tour',
    },
    destGalle: {
      title: 'Galle Fort Sri Lanka | Things to Do and Day Tours',
      description:
        'Explore Galle Fort ramparts, the lighthouse and nearby beaches on a private day tour or south coast circuit with a driver. Book direct, free quote.',
      keywords: 'Galle Fort, Galle Sri Lanka, things to do in Galle, Galle day trip, south coast private tour',
    },
    guideBestTime: {
      title: 'Best Time to Visit Sri Lanka | Season Guide',
      description:
        'When to visit Sri Lanka by coast and hills: dry windows, monsoon notes and how private tours shift routes by month. Get a free quote for dates.',
      keywords: 'best time to visit Sri Lanka, Sri Lanka weather, monsoon travel, dry season tours',
    },
    guideVisa: {
      title: 'Sri Lanka Visa and ETA Guide for Travellers',
      description:
        'Sri Lanka ETA and entry basics for European travellers: what to prepare before a private tour. Practical notes, not legal advice. Get a free quote.',
      keywords: 'Sri Lanka visa, Sri Lanka ETA, entry requirements Europe, travel documents',
    },
    guidePrivateDriver: {
      title: 'Private Driver Sri Lanka | Chauffeur Guide Tours with Driver',
      description:
        'Hire a private driver in Sri Lanka. Chauffeur guide tours with fuel, tolls and airport pickup included, plus driving times, tipping tips and a free quote.',
      keywords: 'private driver Sri Lanka, private chauffeur guide Sri Lanka, Sri Lanka private tours with driver, driver guide Sri Lanka, private tour with driver',
    },
    guideBudget: {
      title: 'Sri Lanka Budget Travel Guide | Costs and Money Tips',
      description:
        'Daily costs, cash and ATMs, tipping customs, and where your money goes on a private Sri Lanka tour practical budget tips for travellers.',
      keywords: 'Sri Lanka budget travel, Sri Lanka costs, money tips Sri Lanka, travel budget',
    },
    guideWildlife: {
      title: 'Sri Lanka Wildlife Guide | Elephants, Leopards and Whales',
      description:
        'Where to see elephants, leopards, whales and birds in Sri Lanka national parks, seasons and wildlife hotspots explained.',
      keywords: 'Sri Lanka wildlife, elephants Sri Lanka, leopard safari, whale watching Sri Lanka',
    },
    guideSafari: {
      title: 'Sri Lanka Safari Guide | Yala, Udawalawe and Jeep Tips',
      description:
        'Plan a jeep safari in Sri Lanka: Yala vs Udawalawe, booking tips, park fees and what to expect on a morning or afternoon game drive.',
      keywords: 'Sri Lanka safari, safari in Sri Lanka, Yala safari, Wilpattu safari, Udawalawe jeep safari, Sri Lanka safari cost',
    },
    guideBeaches: {
      title: 'Sri Lanka Beaches | Mirissa, Hiriketiya and East Coast',
      description:
        'Choose the right Sri Lanka beach for your dates: Mirissa, Hiriketiya, Galle coast, west coast resorts and east coast bays compared by monsoon season.',
      keywords: 'sri lanka beaches, sri lanka beach, Mirissa, Hiriketiya, Galle beaches, best beaches Sri Lanka',
    },
    guideTeaCountry: {
      title: 'Sri Lanka Tea Country Guide | Hill Country and Plantations',
      description:
        'Explore Nuwara Eliya, Ella and the hill country tea trails plantation visits, scenic trains and highland walks.',
      keywords: 'Sri Lanka tea country, Nuwara Eliya, Ella hill country, tea plantations Sri Lanka',
    },
    guideFood: {
      title: 'Sri Lanka Food Guide | Rice and Curry, Spices and Street Food',
      description:
        'Sri Lankan cuisine explained: rice and curry, hoppers, kottu, spices and street food what to try and how to order with confidence.',
      keywords: 'Sri Lanka food, rice and curry, Sri Lankan street food, Sri Lanka cuisine',
    },
    guidePacking: {
      title: 'What to Pack for Sri Lanka | Clothing and Essentials',
      description:
        'A practical packing list for Sri Lanka clothing for heat and hill country cool, temple dress codes, safari gear and essentials.',
      keywords: 'packing list Sri Lanka, what to pack Sri Lanka, Sri Lanka travel essentials',
    },
    guideSafety: {
      title: 'Is Sri Lanka Safe to Travel? | Safety Guide for Visitors',
      description:
        'Is it safe to travel to Sri Lanka? Practical advice for European visitors: roads, scams, wildlife, health and travelling with a private driver.',
      keywords: 'is sri lanka safe, is it safe to travel to sri lanka, Sri Lanka travel safety',
    },
    cancellation: {
      title: 'Cancellation Policy | Sundown Tours Sri Lanka',
      description:
        'Cancellation terms for private Sri Lanka tours: free cancellation up to 1 day before your tour starts, plus deposits, refunds and date changes explained.',
      keywords: 'Sri Lanka tour cancellation, free cancellation 1 day before, Sundown Tours policy',
    },
    restaurants: {
      title: 'Where to Eat in Sri Lanka | Coast Dining Tips',
      description:
        'Where travellers eat on private Sri Lanka tours: coast seafood, rice and curry stops, plus Sundown Beach Restaurant in Waskaduwa. Get a free quote.',
      keywords: 'Sri Lanka restaurants, Sundown Beach Restaurant, where to eat Sri Lanka tour',
    },
    testimonials: {
      title: 'Guest Reviews | Sundown Tours Sri Lanka',
      description:
        'Read real guest reviews of our private Sri Lanka chauffeur tours from European travellers. Live feedback and TripAdvisor links. Plan with confidence.',
      keywords: 'Sundown Tours reviews, Sri Lanka private tour reviews, chauffeur tour testimonials',
    },
    privacy: {
      title: 'Privacy Policy | Sundown Tours Sri Lanka',
      description: 'Read the privacy and analytics cookie policy of Sundown Tours Sri Lanka.',
      keywords: 'privacy policy',
    },
    destColombo: {
      title: 'Colombo Sri Lanka | Airport, City and First Night',
      description:
        'Landing at Colombo airport CMB? Compare Colombo and Negombo for your first night, plan a city day and book a private airport pickup direct. Free quote.',
      keywords: 'Colombo Sri Lanka, Colombo airport, CMB airport transfer, Colombo city tour, first night Sri Lanka',
    },
    destNegombo: {
      title: 'Negombo Sri Lanka | Beach Stay Near the Airport',
      description:
        'Negombo is 20 to 40 minutes from Colombo airport. Plan a first night, beach and lagoon, then a private tour onward. Book your pickup direct, free quote.',
      keywords: 'Negombo Sri Lanka, Negombo beach, Colombo airport Negombo, Negombo airport transfer',
    },
    destBentota: {
      title: 'Bentota Sri Lanka | West Coast Beach Holidays',
      description:
        'Plan Bentota beach holidays with a private driver: best season, river trips and easy links to Galle, Mirissa and Weligama. Book direct, free quote.',
      keywords: 'Bentota Sri Lanka, Bentota beach, Bentota holiday, west coast beach Sri Lanka',
    },
    destMirissa: {
      title: 'Mirissa Sri Lanka | Whale Watching and Beaches',
      description:
        'Plan Mirissa whale watching season, beach time and Galle Fort day trips on a private south coast tour with a driver. Book direct and get a free quote.',
      keywords: 'Mirissa Sri Lanka, Mirissa whale watching, Mirissa beach, south coast private tour',
    },
    destHiriketiya: {
      title: 'Hiriketiya Sri Lanka | Surf Bay and Cafes Guide',
      description:
        'Hiriketiya is a compact south coast surf bay. Best months, how it compares with Mirissa and Galle, and how to add it to a private holiday. Free quote.',
      keywords: 'Hiriketiya, Hiriketiya Sri Lanka, Hiriketiya beach, Hiri surf, south coast Sri Lanka',
    },
    destWeligama: {
      title: 'Weligama Sri Lanka | Beginner Surf and Beach',
      description:
        'Weligama is the easiest beginner surf bay in Sri Lanka, between Galle and Mirissa. Season, lessons and a private beach finish. Book direct, free quote.',
      keywords: 'Weligama Sri Lanka, Weligama surf, Weligama beach, learn to surf Sri Lanka',
    },
    destNuwaraEliya: {
      title: 'Nuwara Eliya | Tea Country and Horton Plains Guide',
      description:
        'Visit Nuwara Eliya, Little England: tea factories, Horton Plains, World’s End and the road to Ella with a private driver. Book direct, free quote.',
      keywords: 'Nuwara Eliya Sri Lanka, Horton Plains, World’s End, tea country tour, Nuwara Eliya tour',
    },
    destAnuradhapura: {
      title: 'Anuradhapura Sri Lanka | Ancient City Visit Guide',
      description:
        'Visit Anuradhapura, Sri Lanka’s first capital: sacred Bo tree, giant dagobas, dress rules and timing on a private Cultural Triangle tour. Free quote.',
      keywords: 'Anuradhapura Sri Lanka, Anuradhapura tour, Sri Maha Bodhi, Cultural Triangle, ancient city',
    },
    destPolonnaruwa: {
      title: 'Polonnaruwa Sri Lanka | Ancient City and Gal Vihara',
      description:
        'See Polonnaruwa ruins, Gal Vihara and the Minneriya elephant gathering on a private Cultural Triangle tour with a driver guide. Book direct, free quote.',
      keywords: 'Polonnaruwa Sri Lanka, Polonnaruwa ruins, Gal Vihara, Minneriya elephants, Cultural Triangle',
    },
    destTrincomalee: {
      title: 'Trincomalee Sri Lanka | East Coast Beaches Guide',
      description:
        'Trincomalee, Nilaveli and Pigeon Island: when the east coast is dry, what to do and how to add it to a 10 to 14 day private tour. Get a free quote.',
      keywords: 'Trincomalee Sri Lanka, Nilaveli beach, Uppuveli, Pigeon Island, east coast Sri Lanka',
    },
    destArugamBay: {
      title: 'Arugam Bay Sri Lanka | Surf Season and East Coast',
      description:
        'Plan Arugam Bay: surf season from May to September, Kumana wildlife, lagoons and a private driver link from Ella or Yala. Book direct, free quote.',
      keywords: 'Arugam Bay Sri Lanka, Arugam Bay surf, Kumana National Park, east coast Sri Lanka',
    },
    destKalpitiya: {
      title: 'Kalpitiya Sri Lanka | Kitesurf and Dolphin Trips',
      description:
        'Kalpitiya kitesurfing, dolphin trips and lagoon beaches, 2.5 to 3 hours from Negombo. Plan it with a private driver and Wilpattu safari. Free quote.',
      keywords: 'Kalpitiya Sri Lanka, Kalpitiya kitesurf, Kalpitiya dolphins, Wilpattu safari, west coast lagoon',
    },
    guideWhaleWatching: {
      title: "Whale Watching Sri Lanka | Mirissa and Private Tours",
      description:
        'Plan seasonal whale watching from Mirissa or Trincomalee inside a private chauffeur itinerary. Seasons are realistic, with no guaranteed sightings.',
      keywords: "whale watching Sri Lanka, Mirissa whales, private south coast tour",
    },
    guideTrainJourneys: {
      title: "Sri Lanka Train Journeys | Kandy to Ella",
      description:
        "How to ride the scenic Kandy to Ella tea country train with reserved seats and private driver station transfers.",
      keywords: "Sri Lanka train, Kandy Ella train, tea country railway",
    },
    guideHoneymoon: {
      title: "Sri Lanka Honeymoon Tours | Private Couples Travel",
      description:
        "Private honeymoon routes mixing Sigiriya, tea country and beach nights flexible pacing for couples from Europe.",
      keywords: "Sri Lanka honeymoon, private couples tour, romantic Sri Lanka",
    },
    guideFamilyTours: {
      title: "Sri Lanka Family Tours | Private Trips with Kids",
      description:
        'Family friendly private Sri Lanka tours with sensible driving days, wildlife mornings and beach recovery time.',
      keywords: "Sri Lanka family tour, private tour with kids, family safari Sri Lanka",
    },
    guideLuxuryTours: {
      title: "Sri Lanka Luxury Tours | Private Chauffeur Travel",
      description:
        "Luxury private chauffeur tours with boutique hotel options, honest pacing and transparent inclusions.",
      keywords: "Sri Lanka luxury tour, boutique private chauffeur, premium Sri Lanka holiday",
    },
    guideAirportTransfers: {
      title: 'Sri Lanka Airport Transfers | CMB Times and Private Pickup',
      description:
        'Private transfers from Colombo Bandaranaike (CMB): drive times to Negombo, Colombo, Waskaduwa, Kandy, Sigiriya and Galle, night arrivals and fixed quotes.',
      keywords: 'Colombo airport transfer, CMB private pickup, Negombo airport transfer, Kalutara airport transfer',
    },
    marketGermany: {
      title: 'Sri Lanka Tours from Germany | Private Driver',
      description:
        'Private Sri Lanka tours for travellers from Germany: your own driver, flexible days and a local team since 1992. Book direct and get a free quote today.',
      keywords: 'Sri Lanka Rundreise Deutschland, Privatreise mit Fahrer, Sri Lanka Tour Germany',
    },
    marketFrance: {
      title: 'Sri Lanka Tours from France | Private Driver',
      description:
        'Private Sri Lanka tours for travellers from France: your own driver, flexible days and a local team since 1992. Book direct and get a free quote today.',
      keywords: 'circuit Sri Lanka France, voyage prive chauffeur, Sri Lanka tour from France',
    },
    marketItaly: {
      title: 'Sri Lanka Tours from Italy | Private Driver',
      description:
        'Private Sri Lanka tours for travellers from Italy: your own driver, flexible days and a local team since 1992. Book direct and get a free quote today.',
      keywords: 'tour Sri Lanka Italia, viaggio privato con autista, Sri Lanka from Italy',
    },
    marketSpain: {
      title: 'Sri Lanka Tours from Spain | Private Driver',
      description:
        'Private Sri Lanka tours for travellers from Spain: your own driver, flexible days and a local team since 1992. Book direct and get a free quote today.',
      keywords: 'viaje Sri Lanka Espana, circuito privado chofer, Sri Lanka from Spain',
    },
    marketPoland: {
      title: 'Sri Lanka Tours from Poland | Private Driver',
      description:
        'Private Sri Lanka tours for travellers from Poland: your own driver, flexible days and a local team since 1992. Book direct and get a free quote today.',
      keywords: 'wycieczka Sri Lanka Polska, prywatna wycieczka z kierowca, Sri Lanka Poland',
    },
    marketRussia: {
      title: 'Sri Lanka Tours from Russia | Private Driver',
      description:
        'Private Sri Lanka tours for travellers from Russia: with driver, flexible routes, local team since 1992. Get a free quote for your dates. Since 1992.',
      keywords: 'tour Sri Lanka Russia, private driver Sri Lanka, Sri Lanka from Russia',
    },
    marketNetherlands: {
      title: 'Sri Lanka Tours from the Netherlands',
      description:
        'Private Sri Lanka tours for travellers from the Netherlands: chauffeur driven, flexible days, airport meet. Since 1992. Get a free quote today.',
      keywords: 'Sri Lanka vakantie Nederland, prive rondreis Sri Lanka, chauffeur Sri Lanka',
    },
    marketUK: {
      title: 'Sri Lanka Tours from the UK | Private Driver',
      description:
        'Private Sri Lanka tours for UK travellers: chauffeur guided itineraries, flexible days, local team since 1992. Get a free quote for your trip.',
      keywords: 'Sri Lanka holidays UK, private driver Sri Lanka, Sri Lanka tour from UK',
    },
    marketAustraliaNZ: {
      title: "Private Sri Lanka Tours from Australia and NZ",
      description: "Private Sri Lanka tours from Australia and New Zealand: chauffeur guide, free ETA, flights from Melbourne and Sydney. Book direct and get a free quote.",
      keywords: "Sri Lanka tours from Australia, Sri Lanka private tour Australia, Sri Lanka holiday packages Australia, Sri Lanka tours from New Zealand, private driver Sri Lanka",
    },
    marketJapan: {
      title: 'Sri Lanka Tours from Japan | Private Driver, Free ETA',
      description: 'Private Sri Lanka tours from Japan: nonstop Narita flights, free ETA, chauffeur guide. Book direct with our local team and get a free quote today.',
      keywords: 'Sri Lanka tours from Japan, Japan to Sri Lanka flights, Sri Lanka private tour Japan, Sri Lanka ETA Japan, private driver Sri Lanka',
    },
    marketTaiwanHongKong: {
      title: 'Sri Lanka Tours from Taiwan and Hong Kong | Private Driver',
      description: 'Private Sri Lanka tours from Taiwan and Hong Kong: flights, time difference, ETA checks and a chauffeur guide. Book direct and get a free quote today.',
      keywords: 'Sri Lanka tours from Taiwan, Sri Lanka tours from Hong Kong, Sri Lanka private tour, Hong Kong to Colombo flights, private driver Sri Lanka',
    },
    marketAustria: {
      title: 'Sri Lanka Tours from Austria | Private Driver',
      description:
        'Private Sri Lanka tours from Austria: flights, entry basics, best season and round trip ideas with a local chauffeur. Flexible plans, free quote.',
      keywords: 'Sri Lanka tours from Austria, private driver Sri Lanka',
    },
    marketSwitzerland: {
      title: 'Sri Lanka Tours from Switzerland | Private Driver',
      description:
        'Private Sri Lanka tours from Switzerland: flights, entry basics, best season and round trip ideas with a local chauffeur. Flexible plans, free quote.',
      keywords: 'Sri Lanka tours from Switzerland, private driver Sri Lanka',
    },
    monthJanuary: {
      title: 'Sri Lanka in January | Weather and Travel Tips',
      description:
        'Sri Lanka in January: weather by region, festivals, safari and whale season, plus private driver itinerary ideas. Get a free personal quote today.',
      keywords: 'Sri Lanka in January, Sri Lanka weather in January, Sri Lanka holiday in January',
    },
    monthFebruary: {
      title: 'Sri Lanka in February | Weather and Travel Tips',
      description:
        'Sri Lanka in February: weather by region, festivals, safari and whale season, plus private driver itinerary ideas. Get a free personal quote today.',
      keywords: 'Sri Lanka in February, Sri Lanka weather in February, Sri Lanka holiday in February',
    },
    monthMarch: {
      title: 'Sri Lanka in March | Weather and Travel Tips',
      description:
        'Sri Lanka in March: weather by region, festivals, safari and whale season, plus private driver itinerary ideas. Get a free personal quote today.',
      keywords: 'Sri Lanka in March, Sri Lanka weather in March, Sri Lanka holiday in March',
    },
    monthApril: {
      title: 'Sri Lanka in April | Weather and Travel Tips',
      description:
        'Sri Lanka in April: weather by region, festivals, safari and whale season, plus private driver itinerary ideas. Get a free personal quote today.',
      keywords: 'Sri Lanka in April, Sri Lanka weather in April, Sri Lanka holiday in April',
    },
    monthMay: {
      title: 'Sri Lanka in May | Weather and Travel Tips',
      description:
        'Sri Lanka in May: weather by region, festivals, safari and whale season, plus private driver itinerary ideas. Get a free personal quote today.',
      keywords: 'Sri Lanka in May, Sri Lanka weather in May, Sri Lanka holiday in May',
    },
    monthJune: {
      title: 'Sri Lanka in June | Weather and Travel Tips',
      description:
        'Sri Lanka in June: weather by region, festivals, safari and whale season, plus private driver itinerary ideas. Get a free personal quote today.',
      keywords: 'Sri Lanka in June, Sri Lanka weather in June, Sri Lanka holiday in June',
    },
    monthJuly: {
      title: 'Sri Lanka in July | Weather and Travel Tips',
      description:
        'Sri Lanka in July: weather by region, festivals, safari and whale season, plus private driver itinerary ideas. Get a free personal quote today.',
      keywords: 'Sri Lanka in July, Sri Lanka weather in July, Sri Lanka holiday in July',
    },
    monthAugust: {
      title: 'Sri Lanka in August | Weather, East Coast and Triangle',
      description:
        'Sri Lanka in August: southwest monsoon vs east coast, Sigiriya and Kandy Perahera timing, Yala safari notes and private itinerary ideas for European travellers.',
      keywords: 'sri lanka weather august, sri lanka in august, August Sri Lanka holiday, east coast Sri Lanka August',
    },
    monthSeptember: {
      title: 'Sri Lanka in September | Weather and Travel Tips',
      description:
        'Sri Lanka in September: weather by region, festivals, safari and whale season, plus private driver itinerary ideas. Get a free personal quote today.',
      keywords: 'Sri Lanka in September, Sri Lanka weather in September, Sri Lanka holiday in September',
    },
    monthOctober: {
      title: 'Sri Lanka in October | Weather and Travel Tips',
      description:
        'Sri Lanka in October: weather by region, festivals, safari and whale season, plus private driver itinerary ideas. Get a free personal quote today.',
      keywords: 'Sri Lanka in October, Sri Lanka weather in October, Sri Lanka holiday in October',
    },
    monthNovember: {
      title: 'Sri Lanka in November | Weather and Travel Tips',
      description:
        'Sri Lanka in November: weather by region, festivals, safari and whale season, plus private driver itinerary ideas. Get a free personal quote today.',
      keywords: 'Sri Lanka in November, Sri Lanka weather in November, Sri Lanka holiday in November',
    },
    monthDecember: {
      title: 'Sri Lanka in December | Weather and Travel Tips',
      description:
        'Sri Lanka in December: weather by region, festivals, safari and whale season, plus private driver itinerary ideas. Get a free personal quote today.',
      keywords: 'Sri Lanka in December, Sri Lanka weather in December, Sri Lanka holiday in December',
    },
    terms: {
      title: "Terms of Service | Sundown Tours Sri Lanka",
      description: "Terms of service for private tours and chauffeur bookings with Sundown Tours Sri Lanka.",
      keywords: 'terms of service, Sundown Tours terms',
    },
    bookingPolicy: {
      title: "Booking Policy | Sundown Tours Sri Lanka",
      description: "How deposits, confirmations and booking changes work for Sundown Tours private itineraries.",
      keywords: 'booking policy, tour deposit, itinerary changes',
    },
    bookingSuccess: {
      title: 'Booking Received | Sundown Tours Sri Lanka',
      description: 'Thank you for your Sri Lanka tour enquiry. Our team will contact you shortly.',
      keywords: '',
    },
  },
};
