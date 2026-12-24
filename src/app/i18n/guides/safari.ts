import type { ArticleContent } from '../articles/types';

/**
 * Sri Lanka safari guide (pageId: guideSafari).
 * English is the full BaseArticle; other locales overlay text by index.
 */
export const SAFARI_GUIDE: ArticleContent = {
  en: {
    h1: 'Sri Lanka Safari Tours: Jeeps, National Parks and Game Drives',
    lead: 'A Sri Lanka safari is a jeep game drive through national parks, not the open bush format of East Africa. Understanding how bookings work, which park fits your dates and what a morning drive realistically delivers will save you from disappointment and from paying twice for the same muddy track.',
    heroImage: 'assets/img/5daysTours/33.webp',
    heroAlt: 'Open safari jeep on a game drive in a Sri Lankan national park',
    sections: [
      {
        id: 'howSafarisWork',
        title: 'How safaris actually work in Sri Lanka',
        body: 'Every visitor needs a park entrance ticket, a registered safari jeep and, in most parks, a tracker from the wildlife department who joins the vehicle at the gate. Your driver guide handles timing and driving; the tracker reads tracks and coordinates with other jeeps on sightings. Drives typically last three to four hours; full day options exist in some parks but are tiring and rarely better for leopards.\n\nYou cannot self drive inside major parks. The jeep, driver and tracker are booked as a package, either through your tour operator or directly with a licensed safari company near the park entrance.',
      },
      {
        id: 'jeepBooking',
        title: 'Booking jeeps: through your tour or at the gate',
        body: 'The cleanest approach on a private round tour is to let your chauffeur company reserve the jeep, entrance slots and preferred drive time when they build the itinerary, especially for Yala, where morning entry queues can be long in peak season. Last minute jeeps at the gate are sometimes available but quality varies wildly.\n\nAsk whether the quoted rate includes park fees, tracker tips and VAT. Cheaper online rates often exclude the foreign visitor ticket, which is paid separately at the counter in US dollars or rupees. Shared jeeps (joining strangers) cut cost but remove flexibility on stops and time at sightings.',
      },
      {
        id: 'parkComparison',
        title: 'Yala vs Udawalawe vs Wilpattu vs Minneriya',
        body: 'Yala Block I: leopards, crocodiles, varied scenery, and the busiest park and the one most sensitive to crowds and annual closure (usually around September). Udawalawe: open grassland optimised for elephants; easier with young children and shorter transfers from the south coast. Wilpattu: forest lakes, leopards and sloth bears with fewer jeeps but longer, slower drives. Minneriya/Kaudulla: seasonal elephant gatherings near Sigiriya, superb when water levels are right, quiet otherwise.\n\nOne park per region per trip is enough for most travellers. Stacking Yala and Udawalawe back to back only makes sense if wildlife is the main focus of the holiday.',
      },
      {
        id: 'driveTiming',
        title: 'Morning vs evening drives',
        body: 'Morning drives (entry from roughly 6:00 to 6:30) are cooler, better lit for photography and statistically stronger for leopard movement before midday heat. Evening drives catch elephants heading to water and dramatic light, but dust, lower contrast and tired animals after a hot day can make photography harder.\n\nMany visitors do one morning drive only; two drives on consecutive days beat one marathon session. Full day packages sound comprehensive but involve long idle periods, and leopards are rarely active at noon.',
      },
      {
        id: 'whatToBring',
        title: 'What to pack and wear on a game drive',
        body: 'Neutral colours (khaki, olive, grey) help; bright white and neon stand out and attract dust. Layer up: open jeeps are cold at dawn and hot by 10:00. Binoculars matter more than a long zoom lens; a rain cover for gear helps in sudden showers.\n\nSunscreen, hat, insect repellent and a dust mask or buff are underrated. Toilets are scarce inside parks, so use facilities at the gate before entry. Plastic bags are restricted; carry water in reusable bottles.',
      },
      {
        id: 'expectations',
        title: 'Realistic expectations and etiquette',
        body: 'A safari is not a zoo guarantee. You may see elephants, deer, crocodiles and peacocks on every drive and still miss a leopard. That is normal. Drivers who race between sightings or block animal paths create stress for wildlife and a worse experience for everyone; politely ask to hang back if your jeep is behaving badly.\n\nTip the tracker separately if they added real value. Review your photos and memories, not just checklist species, because Sri Lanka’s parks reward patience over a single Instagram moment.',
      },
    ],
    faq: [
      {
        q: 'Do I need to book Yala safari in advance?',
        a: 'Yes, during peak season (especially December to March and July to August weekends). Your tour operator or a licensed safari company should reserve jeep and entry slot; walk up availability exists off peak but is not reliable.',
      },
      {
        q: 'How much does a safari jeep cost in Sri Lanka?',
        a: 'A half day private jeep at Yala, Wilpattu or Udawalawe usually costs about USD 30 to 70 per jeep (up to 6 guests), plus the foreign visitor park ticket of roughly USD 35 to 45 per adult once taxes and service fees are added. Full day safaris and premium jeeps cost more. Shared jeeps are cheaper per seat; a private jeep gives you full control of timing and stops. On our private tours the jeep and park entry are booked for you as part of the itinerary.',
      },
      {
        q: 'Which is the best national park for a safari in Sri Lanka?',
        a: 'Yala is best for leopards and the classic safari experience, Wilpattu is quieter with fewer jeeps and good leopard and sloth bear odds, Udawalawe is the most reliable park for elephants, and Minneriya or Kaudulla are best for the large elephant gatherings from roughly July to September. Most first visits include one park, chosen to fit the route.',
      },
      {
        q: 'Is Yala or Udawalawe better?',
        a: 'Yala for leopards and habitat variety; Udawalawe for reliable elephant sightings and a gentler, more open landscape. Many itineraries include one, not both, unless wildlife is the primary focus.',
      },
      {
        q: 'Can children join a safari in Sri Lanka?',
        a: 'Yes, Udawalawe and Minneriya are often easier than long, bumpy Yala drives. Bring snacks, sun protection and realistic expectations about early starts and toilet breaks.',
      },
      {
        q: 'What time should we start a morning safari?',
        a: 'Be at the park gate around 5:45 to 6:00 for the first entry wave. Later starts mean more jeeps ahead of you on popular leopard routes.',
      },
      {
        q: 'How do I book a private safari in Sri Lanka directly?',
        a: 'Tell us your dates and which park you want. Our local team arranges the jeep, the tracker and the transfers, and sends a free quote. You book directly with us, with no middlemen.',
      },
    ],
    ctaTitle: 'We handle jeep bookings on your route',
    ctaBody: 'Our private tours include coordinated park entries, reputable jeep partners and sensible drive timing so safari day fits smoothly between culture, hills and coast. Book direct with our local team: free quote, English speaking chauffeur guide, no middlemen.',
    ctaLabel: 'Get a free quote',
    relatedTours: [
      { pageId: 'tour5', label: '5 Day Sri Lanka Tour' },
      { pageId: 'tour7', label: '7 Day Sri Lanka Private Tour' },
      { pageId: 'tour8', label: '8 Day Sri Lanka Tour' },
      { pageId: 'tours', label: 'All Sri Lanka private tour packages' },
    ],
    relatedDestinations: [
      { pageId: 'destYala', label: 'Yala National Park' },
      { pageId: 'destSigiriya', label: 'Sigiriya' },
    ],
    relatedGuides: [
      { pageId: 'guideWildlife', label: 'Sri Lanka Wildlife Guide' },
      { pageId: 'guideBestTime', label: 'Best Time to Visit Sri Lanka' },
      { pageId: 'guidePacking', label: 'Sri Lanka Packing Guide' },
    ],
  },

  de: {
    h1: 'Sri Lanka Safari: Jeep, Nationalparks und Pirschfahrten',
    lead: 'Eine Safari in Sri Lanka ist eine Jeepfahrt durch Nationalparks und nicht das offene Buschformat Ostafrikas. Wer versteht, wie die Buchung funktioniert, welcher Park zu seinen Reisedaten passt und was eine Morgenfahrt realistisch bringt, erspart sich Enttäuschung und Doppelzahlungen für dieselbe staubige Piste.',
    heroAlt: 'Jeepsafari mit Elefanten in einem Nationalpark in Sri Lanka',
    sections: [
      {
        title: 'So funktioniert eine Safari in Sri Lanka wirklich',
        body: 'Jeder Besucher braucht ein Eintrittsticket für den Park, einen zugelassenen Safarijeep und in den meisten Parks einen Tracker der Wildtierbehörde, der am Tor ins Fahrzeug steigt. Ihr Fahrer kümmert sich um Zeit und Fahrt, der Tracker liest Spuren und stimmt sich bei Sichtungen mit anderen Jeeps ab. Die Fahrten dauern meist drei bis vier Stunden. In einigen Parks gibt es Ganztagesoptionen, die aber anstrengend sind und für Leoparden selten besser.\n\nIn den großen Parks können Sie nicht selbst fahren. Jeep, Fahrer und Tracker werden als Paket gebucht, entweder über Ihren Reiseveranstalter oder direkt bei einer lizenzierten Safarifirma am Parkeingang.',
      },
      {
        title: 'Jeeps buchen: über Ihre Rundreise oder am Tor',
        body: 'Der sauberste Weg bei einer privaten Rundreise ist, dass Ihr Anbieter der Rundreise Jeep, Eintrittszeiten und die gewünschte Fahrzeit reserviert, wenn die Route entsteht, besonders für Yala, wo die Warteschlangen am Morgen in der Hochsaison lang sein können. Jeeps in letzter Minute am Tor gibt es manchmal, aber die Qualität schwankt stark.\n\nFragen Sie, ob der genannte Preis Parkgebühren, Trinkgeld für den Tracker und Mehrwertsteuer enthält. Günstigere Onlinepreise lassen oft das Ticket für ausländische Besucher aus, das Sie getrennt an der Kasse in US Dollar oder Rupien zahlen. Geteilte Jeeps (mit fremden Gästen) senken die Kosten, nehmen aber Flexibilität bei Stopps und Zeit an Sichtungen.',
      },
      {
        title: 'Yala, Udawalawe, Wilpattu oder Minneriya',
        body: 'Yala Block I: Leoparden, Krokodile, abwechslungsreiche Landschaft. Der meistbesuchte Park und der, der am empfindlichsten auf Andrang und die jährliche Schließung (meist um den September) reagiert. Udawalawe: offene Grasland Landschaft, ideal für Elefanten, leichter mit kleinen Kindern und mit kürzeren Transfers von der Südküste. Wilpattu: Waldseen, Leoparden und Lippenbären mit weniger Jeeps, aber längeren, langsameren Fahrten. Minneriya und Kaudulla: saisonale Elefantentreffen nahe Sigiriya, großartig bei passendem Wasserstand, sonst ruhig.\n\nEin Park pro Region und Reise genügt den meisten Reisenden. Yala und Udawalawe direkt hintereinander ergibt nur Sinn, wenn die Tierbeobachtung der Hauptgrund des Urlaubs ist.',
      },
      {
        title: 'Morgenfahrt oder Abendfahrt',
        body: 'Morgenfahrten (Einlass etwa von 6:00 bis 6:30 Uhr) sind kühler, besser für Fotos belichtet und statistisch stärker für Leopardenbewegung vor der Mittagshitze. Abendfahrten sehen Elefanten auf dem Weg zum Wasser und dramatisches Licht, aber Staub, geringerer Kontrast und müde Tiere nach einem heißen Tag können das Fotografieren erschweren.\n\nViele Besucher machen nur eine Morgenfahrt. Zwei Fahrten an aufeinanderfolgenden Tagen sind besser als eine Marathonsitzung. Ganztagespakete klingen umfassend, bringen aber lange Leerlaufzeiten, und Leoparden sind mittags selten aktiv.',
      },
      {
        title: 'Was Sie für die Pirschfahrt einpacken und anziehen sollten',
        body: 'Neutrale Farben (Khaki, Oliv, Grau) helfen. Leuchtendes Weiß und Neonfarben fallen auf und ziehen Staub an. Ziehen Sie sich in Schichten an: Offene Jeeps sind bei Sonnenaufgang kalt und um 10:00 Uhr heiß. Ein Fernglas ist wichtiger als ein langes Teleobjektiv, und ein Regenschutz für die Ausrüstung hilft bei plötzlichen Schauern.\n\nSonnencreme, Hut, Insektenschutz und eine Staubmaske oder ein Buff werden unterschätzt. Toiletten sind in den Parks selten, nutzen Sie daher vor dem Einlass die Anlagen am Tor. Plastiktüten sind eingeschränkt, nehmen Sie Wasser in wiederverwendbaren Flaschen mit.',
      },
      {
        title: 'Realistische Erwartungen und Verhalten',
        body: 'Eine Safari ist keine Zoo Garantie. Sie können auf jeder Fahrt Elefanten, Hirsche, Krokodile und Pfauen sehen und trotzdem keinen Leoparden. Das ist normal. Fahrer, die zwischen Sichtungen rasen oder Tieren den Weg versperren, stressen die Wildtiere und verderben allen das Erlebnis. Bitten Sie höflich darum, zurückzubleiben, wenn sich Ihr Jeep schlecht verhält.\n\nGeben Sie dem Tracker gesondert Trinkgeld, wenn er echten Mehrwert geboten hat. Zählen Sie nicht nur Arten ab, sondern behalten Sie Fotos und Erinnerungen, denn die Parks in Sri Lanka belohnen Geduld statt eines einzigen Instagram Moments.',
      },
    ],
    faq: [
      {
        q: 'Muss ich eine Yala Safari im Voraus buchen?',
        a: 'Ja, in der Hochsaison (besonders von Dezember bis März und an Wochenenden im Juli und August). Ihr Reiseveranstalter oder eine lizenzierte Safarifirma sollte Jeep und Einlasszeit reservieren. Außerhalb der Hochsaison gibt es manchmal spontan Plätze, verlässlich ist das aber nicht.',
      },
      {
        q: 'Was kostet ein Safarijeep in Sri Lanka?',
        a: 'Die Preise hängen von Park und Saison ab. Rechnen Sie mit dem Jeep Paket plus einem getrennten Parkticket für ausländische Besucher. Geteilte Jeeps kosten pro Platz weniger, private Jeeps geben Ihnen volle Kontrolle über Zeit und Stopps.',
      },
      {
        q: 'Ist Yala oder Udawalawe besser?',
        a: 'Yala für Leoparden und abwechslungsreiche Lebensräume, Udawalawe für verlässliche Elefantensichtungen und eine sanftere, offenere Landschaft. Viele Routen enthalten einen der beiden Parks, nicht beide, es sei denn, die Tierwelt steht im Mittelpunkt.',
      },
      {
        q: 'Können Kinder in Sri Lanka an einer Safari teilnehmen?',
        a: 'Ja. Udawalawe und Minneriya sind oft leichter als lange, holprige Fahrten in Yala. Nehmen Sie Snacks, Sonnenschutz und realistische Erwartungen an frühe Starts und Toilettenpausen mit.',
      },
      {
        q: 'Wann sollten wir eine Morgensafari beginnen?',
        a: 'Seien Sie gegen 5:45 bis 6:00 Uhr am Parktor für die erste Einlasswelle. Wer später startet, hat mehr Jeeps vor sich auf den beliebten Leopardenrouten.',
      },
      {
        q: 'Wie buche ich eine private Safari in Sri Lanka direkt?',
        a: 'Nennen Sie uns Ihre Reisedaten und den gewünschten Park. Unser lokales Team organisiert Jeep, Tracker und Transfers und sendet ein kostenloses Angebot. Sie buchen direkt bei uns, ohne Zwischenhändler.',
      },
      {
        q: 'Welcher ist der beste Nationalpark für eine Safari in Sri Lanka?',
        a: 'Yala ist am besten für Leoparden und das klassische Safarierlebnis, Wilpattu ist ruhiger mit weniger Jeeps und guten Chancen auf Leoparden und Lippenbären, Udawalawe ist der verlässlichste Park für Elefanten, und Minneriya oder Kaudulla eignen sich am besten für die großen Elefantenversammlungen etwa von Juli bis September. Die meisten ersten Besuche umfassen einen Park, passend zur Route gewählt.',
      },
    ],
    ctaTitle: 'Wir kümmern uns um die Jeepbuchungen auf Ihrer Route',
    ctaBody: 'Unsere privaten Rundreisen enthalten abgestimmte Parkeinlässe, seriöse Jeep Partner und sinnvolle Fahrzeiten, damit der Safaritag zwischen Kultur, Hochland und Küste reibungslos passt. Buchen Sie direkt bei unserem lokalen Team: kostenloses Angebot, Fahrer und Guide in einem, keine Zwischenhändler.',
    ctaLabel: 'Kostenloses Angebot anfordern',
    relatedTours: [
      { pageId: 'tour5', label: '5 Tage Sri Lanka Rundreise' },
      { pageId: 'tour7', label: '7 Tage Sri Lanka Rundreise' },
      { pageId: 'tour8', label: '8 Tage Sri Lanka Privatreise' },
      { pageId: 'tours', label: 'Alle privaten Sri Lanka Rundreisen' },
    ],
    relatedDestinations: [
      { pageId: 'destYala', label: 'Yala Nationalpark' },
      { pageId: 'destSigiriya', label: 'Sigiriya Löwenfelsen' },
    ],
    relatedGuides: [
      { pageId: 'guideWildlife', label: 'Tierwelt in Sri Lanka' },
      { pageId: 'guideBestTime', label: 'Beste Reisezeit für Sri Lanka' },
      { pageId: 'guidePacking', label: 'Sri Lanka Packliste' },
    ],
  },

  fr: {
    h1: 'Safari au Sri Lanka : jeeps, parcs nationaux et observation des animaux',
    lead: 'Un safari au Sri Lanka est une sortie en jeep dans des parcs nationaux, pas le format de brousse ouverte de l’Afrique de l’Est. Comprendre comment fonctionnent les réservations, quel parc convient à vos dates et ce que peut réellement offrir une sortie du matin vous évitera des déceptions et de payer deux fois la même piste boueuse.',
    heroAlt: 'Jeep de safari observant un éléphant dans un parc national du Sri Lanka',
    sections: [
      {
        title: 'Comment fonctionnent vraiment les safaris au Sri Lanka',
        body: 'Chaque visiteur a besoin d’un billet d’entrée au parc, d’une jeep de safari enregistrée et, dans la plupart des parcs, d’un pisteur du département de la faune qui monte dans le véhicule à l’entrée. Votre chauffeur guide gère les horaires et la conduite. Le pisteur lit les traces et se coordonne avec les autres jeeps pour les observations. Les sorties durent généralement trois à quatre heures. Des formules à la journée existent dans certains parcs, mais elles sont fatigantes et rarement meilleures pour voir des léopards.\n\nOn ne peut pas conduire soi même dans les grands parcs. La jeep, le chauffeur et le pisteur se réservent en bloc, soit via votre agence de circuit, soit directement auprès d’une société de safari agréée près de l’entrée du parc.',
      },
      {
        title: 'Réserver les jeeps : via votre circuit ou à l’entrée',
        body: 'Le plus simple lors d’un circuit privé est de laisser votre société de chauffeurs réserver la jeep, les créneaux d’entrée et l’horaire de sortie préféré au moment de construire l’itinéraire, surtout pour Yala où les files d’attente du matin peuvent être longues en haute saison. Des jeeps de dernière minute à l’entrée sont parfois disponibles, mais la qualité varie énormément.\n\nDemandez si le tarif annoncé inclut les droits du parc, le pourboire du pisteur et la TVA. Les tarifs en ligne moins chers excluent souvent le billet pour visiteurs étrangers, payé séparément au guichet en dollars US ou en roupies. Les jeeps partagées (avec des inconnus) coûtent moins cher, mais retirent la flexibilité sur les arrêts et le temps passé lors des observations.',
      },
      {
        title: 'Yala, Udawalawe, Wilpattu ou Minneriya',
        body: 'Yala Block I : léopards, crocodiles, paysages variés, mais aussi le parc le plus fréquenté et le plus sensible à la foule et à la fermeture annuelle (généralement vers septembre). Udawalawe : prairie ouverte idéale pour les éléphants, plus facile avec de jeunes enfants et avec des transferts plus courts depuis la côte sud. Wilpattu : lacs en forêt, léopards et ours lippus avec moins de jeeps mais des sorties plus longues et plus lentes. Minneriya et Kaudulla : rassemblements saisonniers d’éléphants près de Sigiriya, superbes quand le niveau d’eau est bon, calmes sinon.\n\nUn parc par région et par voyage suffit à la plupart des voyageurs. Enchaîner Yala et Udawalawe n’a de sens que si la faune est l’objectif principal des vacances.',
      },
      {
        title: 'Sorties du matin ou du soir',
        body: 'Les sorties du matin (entrée d’environ 6 h à 6 h 30) sont plus fraîches, mieux éclairées pour la photo et statistiquement meilleures pour voir des léopards en mouvement avant la chaleur de la mi journée. Les sorties du soir permettent de voir les éléphants se rendre à l’eau et une lumière spectaculaire, mais la poussière, le contraste plus faible et les animaux fatigués après une journée chaude peuvent compliquer la photo.\n\nBeaucoup de visiteurs ne font qu’une sortie du matin. Deux sorties sur des jours consécutifs valent mieux qu’une seule session marathon. Les formules à la journée semblent complètes, mais comportent de longues périodes creuses, et les léopards sont rarement actifs à midi.',
      },
      {
        title: 'Que mettre et emporter pour une sortie en jeep',
        body: 'Les couleurs neutres (kaki, olive, gris) aident. Le blanc éclatant et les teintes fluo se remarquent et attirent la poussière. Habillez vous en couches : les jeeps ouvertes sont froides à l’aube et chaudes dès 10 h. Les jumelles comptent plus qu’un long téléobjectif. Une housse de pluie pour le matériel aide en cas d’averse soudaine.\n\nCrème solaire, chapeau, répulsif anti moustiques et masque ou tour de cou contre la poussière sont sous estimés. Les toilettes sont rares dans les parcs : utilisez celles de l’entrée avant d’entrer. Les sacs plastique sont restreints : emportez l’eau dans des bouteilles réutilisables.',
      },
      {
        title: 'Attentes réalistes et savoir vivre',
        body: 'Un safari n’est pas une garantie de zoo. Vous pouvez voir des éléphants, des cerfs, des crocodiles et des paons à chaque sortie et pourtant manquer le léopard. C’est normal. Les chauffeurs qui foncent d’une observation à l’autre ou bloquent le passage des animaux stressent la faune et gâchent l’expérience de tous : demandez poliment à rester en retrait si votre jeep se comporte mal.\n\nDonnez un pourboire séparé au pisteur s’il a vraiment apporté de la valeur. Retenez vos photos et vos souvenirs, pas seulement la liste des espèces, car les parcs du Sri Lanka récompensent la patience plus qu’un seul moment pour les réseaux sociaux.',
      },
    ],
    faq: [
      {
        q: 'Faut il réserver un safari à Yala à l’avance ?',
        a: 'Oui, en haute saison (surtout de décembre à mars et les week ends de juillet et août). Votre agence ou une société de safari agréée doit réserver la jeep et le créneau d’entrée. Il existe des disponibilités sans réservation hors saison, mais elles ne sont pas fiables.',
      },
      {
        q: 'Combien coûte une jeep de safari au Sri Lanka ?',
        a: 'Les prix varient selon le parc et la saison. Comptez le forfait jeep plus un billet d’entrée pour visiteurs étrangers payé à part. Les jeeps partagées coûtent moins cher par place. Les jeeps privées donnent un contrôle total des horaires et des arrêts.',
      },
      {
        q: 'Yala ou Udawalawe, lequel choisir ?',
        a: 'Yala pour les léopards et la variété des habitats. Udawalawe pour des observations fiables d’éléphants et un paysage plus ouvert et plus doux. Beaucoup d’itinéraires incluent l’un des deux, pas les deux, sauf si la faune est l’objectif principal.',
      },
      {
        q: 'Les enfants peuvent ils participer à un safari au Sri Lanka ?',
        a: 'Oui. Udawalawe et Minneriya sont souvent plus faciles que les longues sorties cahoteuses de Yala. Emportez des collations, une protection solaire et des attentes réalistes sur les départs matinaux et les pauses toilettes.',
      },
      {
        q: 'À quelle heure commencer un safari du matin ?',
        a: 'Soyez à l’entrée du parc vers 5 h 45 à 6 h pour la première vague d’entrée. Un départ plus tardif signifie plus de jeeps devant vous sur les pistes populaires de léopards.',
      },
      {
        q: 'Comment réserver directement un safari privé au Sri Lanka ?',
        a: 'Indiquez vos dates et le parc souhaité. Notre équipe locale organise la jeep, le pisteur et les transferts, puis envoie un devis gratuit. Vous réservez en direct avec nous, sans intermédiaire.',
      },
      {
        q: 'Quel est le meilleur parc national pour un safari au Sri Lanka ?',
        a: 'Yala est idéal pour les léopards et le safari classique, Wilpattu est plus calme avec moins de jeeps et de bonnes chances de voir léopards et ours lippus, Udawalawe est le parc le plus fiable pour les éléphants, et Minneriya ou Kaudulla conviennent le mieux aux grands rassemblements d’éléphants environ de juillet à septembre. La plupart des premiers séjours incluent un parc, choisi selon l’itinéraire.',
      },
    ],
    ctaTitle: 'Nous nous occupons des réservations de jeep sur votre itinéraire',
    ctaBody: 'Nos circuits privés incluent des entrées de parc coordonnées, des partenaires jeep réputés et des horaires de sortie bien choisis, pour que le jour de safari s’intègre naturellement entre culture, hautes terres et côte. Réservez en direct avec notre équipe locale : devis gratuit, chauffeur guide anglophone, sans intermédiaire.',
    ctaLabel: 'Demander un devis gratuit',
    relatedTours: [
      { pageId: 'tour5', label: 'Circuit de 5 jours au Sri Lanka' },
      { pageId: 'tour7', label: 'Circuit de 7 jours au Sri Lanka' },
      { pageId: 'tour8', label: 'Circuit privé de 8 jours au Sri Lanka' },
      { pageId: 'tours', label: 'Tous nos circuits privés au Sri Lanka' },
    ],
    relatedDestinations: [
      { pageId: 'destYala', label: 'Parc national de Yala' },
      { pageId: 'destSigiriya', label: 'Sigiriya, le rocher du Lion' },
    ],
    relatedGuides: [
      { pageId: 'guideWildlife', label: 'Faune du Sri Lanka' },
      { pageId: 'guideBestTime', label: 'Quand partir au Sri Lanka' },
      { pageId: 'guidePacking', label: 'Que mettre dans sa valise pour le Sri Lanka' },
    ],
  },

  it: {
    h1: 'Safari in Sri Lanka: jeep, parchi nazionali e game drive',
    lead: 'Un safari in Sri Lanka è un’uscita in jeep nei parchi nazionali, non il formato di savana aperta dell’Africa orientale. Capire come funzionano le prenotazioni, quale parco si adatta alle vostre date e cosa può davvero offrire un’uscita mattutina vi eviterà delusioni e di pagare due volte la stessa pista fangosa.',
    heroAlt: 'Jeep da safari che osserva un elefante in un parco nazionale dello Sri Lanka',
    sections: [
      {
        title: 'Come funzionano davvero i safari in Sri Lanka',
        body: 'Ogni visitatore ha bisogno di un biglietto d’ingresso al parco, di una jeep da safari registrata e, nella maggior parte dei parchi, di un tracker del dipartimento della fauna che sale sul veicolo all’ingresso. Il vostro autista guida gestisce orari e guida. Il tracker legge le tracce e si coordina con le altre jeep per gli avvistamenti. Le uscite durano di solito da tre a quattro ore. Esistono formule di una giornata intera in alcuni parchi, ma sono faticose e raramente migliori per vedere i leopardi.\n\nNon si può guidare da soli nei grandi parchi. Jeep, autista e tracker si prenotano insieme, tramite il vostro operatore o direttamente con una società di safari con licenza vicino all’ingresso del parco.',
      },
      {
        title: 'Prenotare le jeep: con il tour o all’ingresso',
        body: 'L’approccio più semplice in un tour privato è lasciare che la vostra società di autisti prenoti la jeep, gli slot d’ingresso e l’orario preferito quando costruisce l’itinerario, soprattutto per Yala, dove le code del mattino possono essere lunghe in alta stagione. Jeep dell’ultimo minuto all’ingresso a volte ci sono, ma la qualità varia moltissimo.\n\nChiedete se la tariffa indicata comprende diritti del parco, mancia al tracker e IVA. Le tariffe online più economiche spesso escludono il biglietto per visitatori stranieri, pagato a parte alla cassa in dollari USA o rupie. Le jeep condivise (con sconosciuti) costano meno, ma tolgono flessibilità su soste e tempo agli avvistamenti.',
      },
      {
        title: 'Yala, Udawalawe, Wilpattu o Minneriya',
        body: 'Yala Block I: leopardi, coccodrilli, paesaggi vari, ma anche il parco più affollato e più sensibile a folla e chiusura annuale (di solito verso settembre). Udawalawe: prateria aperta ideale per gli elefanti, più facile con bambini piccoli e con trasferimenti più brevi dalla costa sud. Wilpattu: laghi nella foresta, leopardi e orsi labiati con meno jeep ma percorsi più lunghi e lenti. Minneriya e Kaudulla: raduni stagionali di elefanti vicino a Sigiriya, splendidi quando il livello dell’acqua è giusto, tranquilli altrimenti.\n\nUn parco per regione e per viaggio basta alla maggior parte dei viaggiatori. Unire Yala e Udawalawe uno dopo l’altro ha senso solo se la fauna è l’obiettivo principale della vacanza.',
      },
      {
        title: 'Uscite al mattino o alla sera',
        body: 'Le uscite del mattino (ingresso da circa le 6:00 alle 6:30) sono più fresche, meglio illuminate per la fotografia e statisticamente migliori per il movimento dei leopardi prima del caldo di mezzogiorno. Le uscite serali colgono gli elefanti che vanno verso l’acqua e una luce spettacolare, ma polvere, minor contrasto e animali stanchi dopo una giornata calda possono rendere più difficile la fotografia.\n\nMolti visitatori fanno una sola uscita al mattino. Due uscite in giorni consecutivi valgono più di una sola sessione maratona. Le formule di una giornata intera sembrano complete, ma comportano lunghi tempi morti, e i leopardi sono raramente attivi a mezzogiorno.',
      },
      {
        title: 'Cosa mettere e portare per un game drive',
        body: 'I colori neutri (cachi, oliva, grigio) aiutano. Bianco acceso e colori fluo si notano e attirano la polvere. Vestitevi a strati: le jeep aperte sono fredde all’alba e calde alle 10:00. I binocoli contano più di un lungo teleobiettivo. Una cover antipioggia per l’attrezzatura aiuta in caso di acquazzone improvviso.\n\nCrema solare, cappello, repellente per insetti e una mascherina o un buff antipolvere sono sottovalutati. I bagni sono rari nei parchi: usate quelli all’ingresso prima di entrare. I sacchetti di plastica sono limitati: portate l’acqua in bottiglie riutilizzabili.',
      },
      {
        title: 'Aspettative realistiche ed etichetta',
        body: 'Un safari non è una garanzia da zoo. Potete vedere elefanti, cervi, coccodrilli e pavoni a ogni uscita e comunque perdere il leopardo. È normale. Gli autisti che corrono da un avvistamento all’altro o bloccano il passaggio agli animali stressano la fauna e rovinano l’esperienza di tutti: chiedete con gentilezza di restare indietro se la vostra jeep si comporta male.\n\nDate una mancia separata al tracker se ha davvero aggiunto valore. Ricordate foto e ricordi, non solo la lista delle specie, perché i parchi dello Sri Lanka premiano la pazienza più di un singolo momento da social.',
      },
    ],
    faq: [
      {
        q: 'Devo prenotare in anticipo un safari a Yala?',
        a: 'Sì, in alta stagione (soprattutto da dicembre a marzo e nei fine settimana di luglio e agosto). Il vostro operatore o una società di safari con licenza deve prenotare jeep e slot d’ingresso. Ci sono disponibilità senza prenotazione fuori stagione, ma non sono affidabili.',
      },
      {
        q: 'Quanto costa una jeep da safari in Sri Lanka?',
        a: 'I prezzi variano secondo parco e stagione. Contate il pacchetto jeep più un biglietto d’ingresso per visitatori stranieri pagato a parte. Le jeep condivise costano meno a posto. Le jeep private danno pieno controllo di orari e soste.',
      },
      {
        q: 'Meglio Yala o Udawalawe?',
        a: 'Yala per i leopardi e la varietà di habitat. Udawalawe per avvistamenti affidabili di elefanti e un paesaggio più aperto e dolce. Molti itinerari includono uno dei due, non entrambi, a meno che la fauna sia l’obiettivo principale.',
      },
      {
        q: 'I bambini possono partecipare a un safari in Sri Lanka?',
        a: 'Sì. Udawalawe e Minneriya sono spesso più facili delle lunghe e sobbalzanti uscite a Yala. Portate merende, protezione solare e aspettative realistiche su partenze all’alba e soste in bagno.',
      },
      {
        q: 'A che ora iniziare un safari del mattino?',
        a: 'Siate all’ingresso del parco verso le 5:45 o 6:00 per la prima ondata di ingressi. Una partenza più tardi significa più jeep davanti a voi sui percorsi più popolari dei leopardi.',
      },
      {
        q: 'Come prenoto direttamente un safari privato in Sri Lanka?',
        a: 'Indicateci le date e il parco desiderato. Il nostro team locale organizza jeep, tracker e transfer, poi invia un preventivo gratuito. Prenotate direttamente con noi, senza intermediari.',
      },
      {
        q: 'Qual è il miglior parco nazionale per un safari in Sri Lanka?',
        a: 'Yala è il migliore per i leopardi e per il safari classico, Wilpattu è più tranquillo con meno jeep e buone possibilità di vedere leopardi e orsi labiati, Udawalawe è il parco più affidabile per gli elefanti, e Minneriya o Kaudulla sono i migliori per i grandi raduni di elefanti più o meno da luglio a settembre. Nella maggior parte dei primi viaggi è incluso un parco, scelto in base all’itinerario.',
      },
    ],
    ctaTitle: 'Ci occupiamo noi delle prenotazioni delle jeep sul vostro itinerario',
    ctaBody: 'I nostri tour privati includono ingressi ai parchi coordinati, partner jeep affidabili e orari di uscita ben scelti, così il giorno del safari si inserisce con naturalezza tra cultura, altopiani e costa. Prenotate direttamente con il nostro team locale: preventivo gratuito, autista guida che parla inglese, nessun intermediario.',
    ctaLabel: 'Richiedi un preventivo gratuito',
    relatedTours: [
      { pageId: 'tour5', label: 'Tour di 5 giorni in Sri Lanka' },
      { pageId: 'tour7', label: 'Tour di 7 giorni in Sri Lanka' },
      { pageId: 'tour8', label: 'Tour privato di 8 giorni in Sri Lanka' },
      { pageId: 'tours', label: 'Tutti i tour privati in Sri Lanka' },
    ],
    relatedDestinations: [
      { pageId: 'destYala', label: 'Parco nazionale di Yala' },
      { pageId: 'destSigiriya', label: 'Sigiriya, la Roccia del Leone' },
    ],
    relatedGuides: [
      { pageId: 'guideWildlife', label: 'Fauna dello Sri Lanka' },
      { pageId: 'guideBestTime', label: 'Quando andare in Sri Lanka' },
      { pageId: 'guidePacking', label: 'Cosa mettere in valigia per lo Sri Lanka' },
    ],
  },

  es: {
    h1: 'Safari en Sri Lanka: jeep, parques nacionales y game drives',
    lead: 'Un safari en Sri Lanka es una salida en jeep por parques nacionales, no el formato de sabana abierta de África oriental. Entender cómo funcionan las reservas, qué parque encaja con tus fechas y qué puede ofrecer de verdad una salida matinal te evitará decepciones y pagar dos veces por la misma pista embarrada.',
    heroAlt: 'Jeep de safari observando un elefante en un parque nacional de Sri Lanka',
    sections: [
      {
        title: 'Cómo funcionan de verdad los safaris en Sri Lanka',
        body: 'Cada visitante necesita una entrada al parque, un jeep de safari registrado y, en la mayoría de los parques, un rastreador del departamento de fauna que sube al vehículo en la entrada. Tu conductor guía se ocupa de horarios y conducción. El rastreador lee las huellas y se coordina con otros jeeps para los avistamientos. Las salidas duran normalmente de tres a cuatro horas. Existen fórmulas de día completo en algunos parques, pero son agotadoras y rara vez mejores para ver leopardos.\n\nNo se puede conducir por cuenta propia en los grandes parques. Jeep, conductor y rastreador se reservan juntos, a través de tu operador o directamente con una empresa de safari con licencia cerca de la entrada del parque.',
      },
      {
        title: 'Reservar los jeeps: con el tour o en la entrada',
        body: 'El enfoque más sencillo en un tour privado es dejar que tu empresa de conductores reserve el jeep, los turnos de entrada y el horario preferido al construir el itinerario, sobre todo para Yala, donde las colas de la mañana pueden ser largas en temporada alta. A veces hay jeeps de última hora en la entrada, pero la calidad varía muchísimo.\n\nPregunta si la tarifa indicada incluye derechos del parque, propina al rastreador e IVA. Las tarifas online más baratas suelen excluir la entrada para visitantes extranjeros, que se paga aparte en taquilla en dólares USD o rupias. Los jeeps compartidos (con desconocidos) cuestan menos, pero quitan flexibilidad en paradas y tiempo de avistamiento.',
      },
      {
        title: 'Yala, Udawalawe, Wilpattu o Minneriya',
        body: 'Yala Block I: leopardos, cocodrilos, paisajes variados, pero también el parque más concurrido y más sensible a las multitudes y al cierre anual (normalmente hacia septiembre). Udawalawe: pradera abierta ideal para elefantes, más fácil con niños pequeños y con traslados más cortos desde la costa sur. Wilpattu: lagos en el bosque, leopardos y osos bezudos con menos jeeps pero recorridos más largos y lentos. Minneriya y Kaudulla: concentraciones estacionales de elefantes cerca de Sigiriya, espléndidas cuando el nivel del agua es el adecuado, tranquilas en caso contrario.\n\nUn parque por región y por viaje basta a la mayoría de los viajeros. Unir Yala y Udawalawe uno tras otro solo tiene sentido si la fauna es el objetivo principal de las vacaciones.',
      },
      {
        title: 'Salidas por la mañana o por la tarde',
        body: 'Las salidas de la mañana (entrada desde las 6:00 o 6:30 aproximadamente) son más frescas, mejor iluminadas para la fotografía y estadísticamente mejores para el movimiento de los leopardos antes del calor del mediodía. Las salidas de la tarde captan a los elefantes yendo hacia el agua y una luz espectacular, pero el polvo, el menor contraste y los animales cansados tras un día caluroso pueden dificultar la fotografía.\n\nMuchos visitantes hacen una sola salida por la mañana. Dos salidas en días consecutivos valen más que una sola sesión maratoniana. Las fórmulas de día completo parecen completas, pero conllevan largos tiempos muertos, y los leopardos rara vez están activos al mediodía.',
      },
      {
        title: 'Qué ponerse y llevar para un game drive',
        body: 'Los colores neutros (caqui, oliva, gris) ayudan. El blanco brillante y los colores fluorescentes se notan y atraen el polvo. Vístete por capas: los jeeps abiertos son fríos al amanecer y cálidos a las 10:00. Los prismáticos importan más que un teleobjetivo largo. Una funda impermeable para el equipo ayuda ante un chubasco repentino.\n\nLa crema solar, el sombrero, el repelente de insectos y una mascarilla o un buff para el polvo están infravalorados. Los baños escasean en los parques: usa los de la entrada antes de pasar. Las bolsas de plástico están limitadas: lleva el agua en botellas reutilizables.',
      },
      {
        title: 'Expectativas realistas y etiqueta',
        body: 'Un safari no es una garantía de zoo. Puedes ver elefantes, ciervos, cocodrilos y pavos reales en cada salida y aun así perderte el leopardo. Es normal. Los conductores que corren de un avistamiento a otro o bloquean el paso a los animales estresan a la fauna y estropean la experiencia de todos: pide con amabilidad quedarte atrás si tu jeep se comporta mal.\n\nDa una propina aparte al rastreador si de verdad ha aportado valor. Recuerda fotos y vivencias, no solo la lista de especies, porque los parques de Sri Lanka premian la paciencia más que un único momento para las redes sociales.',
      },
    ],
    faq: [
      {
        q: '¿Debo reservar con antelación un safari en Yala?',
        a: 'Sí, en temporada alta (sobre todo de diciembre a marzo y los fines de semana de julio y agosto). Tu operador o una empresa de safari con licencia debe reservar jeeps y turnos de entrada. Hay disponibilidad sin reserva fuera de temporada, pero no es fiable.',
      },
      {
        q: '¿Cuánto cuesta un jeep de safari en Sri Lanka?',
        a: 'Los precios varían según parque y temporada. Cuenta el paquete de jeep más una entrada para visitantes extranjeros que se paga aparte. Los jeeps compartidos cuestan menos por plaza. Los jeeps privados dan control total de horarios y paradas.',
      },
      {
        q: '¿Mejor Yala o Udawalawe?',
        a: 'Yala para los leopardos y la variedad de hábitats. Udawalawe para avistamientos fiables de elefantes y un paisaje más abierto y suave. Muchos itinerarios incluyen uno de los dos, no ambos, salvo que la fauna sea el objetivo principal.',
      },
      {
        q: '¿Pueden participar los niños en un safari en Sri Lanka?',
        a: 'Sí. Udawalawe y Minneriya suelen ser más fáciles que las largas salidas a Yala llenas de sacudidas. Lleva meriendas, protección solar y expectativas realistas sobre las salidas al amanecer y las paradas para ir al baño.',
      },
      {
        q: '¿A qué hora empezar un safari de mañana?',
        a: 'Estate en la entrada del parque hacia las 5:45 o las 6:00 para la primera oleada de entradas. Una salida más tarde significa más jeeps delante de ti en las rutas más populares de leopardos.',
      },
      {
        q: '¿Cómo reservo directamente un safari privado en Sri Lanka?',
        a: 'Indícanos las fechas y el parque deseado. Nuestro equipo local organiza jeep, rastreador y traslado, y después envía un presupuesto gratuito. Reservas directamente con nosotros, sin intermediarios.',
      },
      {
        q: '¿Cuál es el mejor parque nacional para un safari en Sri Lanka?',
        a: 'Yala es el mejor para leopardos y la experiencia clásica de safari, Wilpattu es más tranquilo con menos jeeps y buenas opciones de ver leopardos y osos perezosos, Udawalawe es el parque más fiable para elefantes, y Minneriya o Kaudulla son los mejores para las grandes concentraciones de elefantes aproximadamente de julio a septiembre. La mayoría de las primeras visitas incluye un parque, elegido según la ruta.',
      },
    ],
    ctaTitle: 'Nos ocupamos de las reservas de jeep en tu itinerario',
    ctaBody: 'Nuestros tours privados incluyen entradas a los parques coordinadas, socios de jeep fiables y horarios de salida bien elegidos, para que el día de safari encaje con naturalidad entre cultura, tierras altas y costa. Reserva directamente con nuestro equipo local: presupuesto gratuito, conductor guía que habla inglés, sin intermediarios.',
    ctaLabel: 'Solicita un presupuesto gratuito',
    relatedTours: [
      { pageId: 'tour5', label: 'Tour de 5 días por Sri Lanka' },
      { pageId: 'tour7', label: 'Tour de 7 días por Sri Lanka' },
      { pageId: 'tour8', label: 'Tour privado de 8 días por Sri Lanka' },
      { pageId: 'tours', label: 'Todos los tours privados por Sri Lanka' },
    ],
    relatedDestinations: [
      { pageId: 'destYala', label: 'Parque nacional de Yala' },
      { pageId: 'destSigiriya', label: 'Sigiriya, la Roca del León' },
    ],
    relatedGuides: [
      { pageId: 'guideWildlife', label: 'Fauna de Sri Lanka' },
      { pageId: 'guideBestTime', label: 'Cuándo viajar a Sri Lanka' },
      { pageId: 'guidePacking', label: 'Qué llevar en la maleta a Sri Lanka' },
    ],
  },

  pl: {
    h1: 'Safari na Sri Lance: jeep, parki narodowe i game drive',
    lead: 'Safari na Sri Lance to wyjazd jeepem po parkach narodowych, a nie format otwartej sawanny z Afryki Wschodniej. Zrozumienie, jak działają rezerwacje, który park pasuje do Twoich terminów i co naprawdę może dać poranny wyjazd, oszczędzi Ci rozczarowań i płacenia dwa razy za tę samą błotnistą ścieżkę.',
    heroAlt: 'Jeep safari obserwujący słonia w parku narodowym na Sri Lance',
    sections: [
      {
        title: 'Jak naprawdę działają safari na Sri Lance',
        body: 'Każdy odwiedzający potrzebuje biletu wstępu do parku, zarejestrowanego jeepa safari i w większości parków trackera z departamentu dzikiej przyrody, który wsiada do pojazdu przy wejściu. Twój kierowca przewodnik zajmuje się godzinami i prowadzeniem. Tracker odczytuje ślady i koordynuje się z innymi jeepami w sprawie obserwacji. Wyjazdy trwają zwykle od trzech do czterech godzin. W niektórych parkach istnieją formuły całodniowe, ale są męczące i rzadko lepsze do zobaczenia lampartów.\n\nW dużych parkach nie można jechać samemu. Jeep, kierowcę i trackera rezerwuje się razem, przez organizatora lub bezpośrednio w licencjonowanej firmie safari w pobliżu wejścia do parku.',
      },
      {
        title: 'Rezerwacja jeepów: z wycieczką lub przy wejściu',
        body: 'Najprostsze podejście na prywatnej wycieczce to pozwolić, by Twoja firma z kierowcami zarezerwowała jeepa, okna wejścia i preferowaną godzinę przy budowaniu trasy, zwłaszcza w Yali, gdzie poranne kolejki w wysokim sezonie bywają długie. Jeepy na ostatnią chwilę przy wejściu czasem są, ale jakość bardzo się różni.\n\nZapytaj, czy podana stawka obejmuje opłaty parkowe, napiwek dla trackera i VAT. Najtańsze stawki online często pomijają bilet dla zagranicznych odwiedzających, płatny osobno w kasie w dolarach USD lub rupiach. Jeepy współdzielone (z obcymi) kosztują mniej, ale odbierają elastyczność przystanków i czasu na obserwacje.',
      },
      {
        title: 'Yala, Udawalawe, Wilpattu lub Minneriya',
        body: 'Yala Block I: lamparty, krokodyle, zróżnicowane krajobrazy, ale też najbardziej zatłoczony park, najbardziej wrażliwy na tłumy i coroczne zamknięcie (zwykle około września). Udawalawe: otwarty step idealny dla słoni, łatwiejszy z małymi dziećmi i z krótszymi transferami z południowego wybrzeża. Wilpattu: jeziora w lesie, lamparty i niedźwiedzie leniwce przy mniejszej liczbie jeepów, ale dłuższych i wolniejszych trasach. Minneriya i Kaudulla: sezonowe zgromadzenia słoni koło Sigiriyi, wspaniałe przy właściwym poziomie wody, spokojne w innym czasie.\n\nJeden park na region i podróż wystarcza większości podróżnych. Łączenie Yali i Udawalawe jedno po drugim ma sens tylko wtedy, gdy dzika przyroda jest głównym celem wakacji.',
      },
      {
        title: 'Wyjazdy rano czy wieczorem',
        body: 'Poranne wyjazdy (wejście mniej więcej od 6:00 do 6:30) są chłodniejsze, lepiej oświetlone do fotografii i statystycznie lepsze pod kątem ruchu lampartów przed południowym upałem. Wieczorne wyjazdy łapią słonie idące do wody i spektakularne światło, ale kurz, mniejszy kontrast i zmęczone po gorącym dniu zwierzęta mogą utrudnić fotografowanie.\n\nWielu odwiedzających robi tylko jeden wyjazd rano. Dwa wyjazdy w kolejne dni są warte więcej niż jedna maratońska sesja. Formuły całodniowe wyglądają na kompletne, ale wiążą się z długimi przestojami, a lamparty rzadko są aktywne w południe.',
      },
      {
        title: 'Co założyć i zabrać na game drive',
        body: 'Neutralne kolory (khaki, oliwka, szary) pomagają. Jaskrawa biel i kolory fluorescencyjne rzucają się w oczy i przyciągają kurz. Ubierz się warstwowo: otwarte jeepy są zimne o świcie i gorące o 10:00. Lornetka liczy się bardziej niż długi teleobiektyw. Osłona przeciwdeszczowa na sprzęt pomaga przy nagłej ulewie.\n\nKrem przeciwsłoneczny, kapelusz, środek na owady i maseczka lub chusta chroniąca przed kurzem są niedoceniane. Toalet w parkach jest mało: skorzystaj z tych przy wejściu, zanim wjedziesz. Plastikowe torby są ograniczone: zabierz wodę w wielorazowych butelkach.',
      },
      {
        title: 'Realistyczne oczekiwania i etykieta',
        body: 'Safari to nie gwarancja jak w zoo. Możesz zobaczyć słonie, jelenie, krokodyle i pawie na każdym wyjeździe i mimo to nie zobaczyć lamparta. To normalne. Kierowcy, którzy pędzą od jednej obserwacji do drugiej lub zagradzają zwierzętom drogę, stresują dziką przyrodę i psują wrażenia wszystkim: poproś grzecznie, żeby zostać z tyłu, jeśli Twój jeep zachowuje się źle.\n\nDaj osobny napiwek trackerowi, jeśli naprawdę wniósł wartość. Zapamiętaj zdjęcia i przeżycia, a nie tylko listę gatunków, bo parki Sri Lanki nagradzają cierpliwość bardziej niż jeden moment do mediów społecznościowych.',
      },
    ],
    faq: [
      {
        q: 'Czy trzeba rezerwować safari w Yali z wyprzedzeniem?',
        a: 'Tak, w wysokim sezonie (zwłaszcza od grudnia do marca i w weekendy lipca i sierpnia). Twój organizator lub licencjonowana firma safari musi zarezerwować jeepy i okna wejścia. Poza sezonem bywa dostępność bez rezerwacji, ale nie jest niezawodna.',
      },
      {
        q: 'Ile kosztuje jeep safari na Sri Lance?',
        a: 'Ceny różnią się zależnie od parku i sezonu. Licz pakiet z jeepem plus bilet wstępu dla zagranicznych odwiedzających płatny osobno. Jeepy współdzielone kosztują mniej za miejsce. Jeepy prywatne dają pełną kontrolę nad godzinami i przystankami.',
      },
      {
        q: 'Co lepsze, Yala czy Udawalawe?',
        a: 'Yala dla lampartów i różnorodności siedlisk. Udawalawe dla niezawodnych obserwacji słoni i bardziej otwartego, łagodniejszego krajobrazu. Wiele tras obejmuje jeden z nich, a nie oba, chyba że dzika przyroda jest głównym celem.',
      },
      {
        q: 'Czy dzieci mogą uczestniczyć w safari na Sri Lance?',
        a: 'Tak. Udawalawe i Minneriya są często łatwiejsze niż długie, podskakujące wyjazdy w Yali. Zabierz przekąski, ochronę przeciwsłoneczną i realistyczne oczekiwania wobec wyjazdów o świcie i przerw na toaletę.',
      },
      {
        q: 'O której godzinie zacząć poranne safari?',
        a: 'Bądź przy wejściu do parku około 5:45 lub 6:00 na pierwszą falę wjazdów. Późniejszy start oznacza więcej jeepów przed Tobą na najpopularniejszych szlakach lampartów.',
      },
      {
        q: 'Jak bezpośrednio zarezerwować prywatne safari na Sri Lance?',
        a: 'Podaj terminy i wybrany park. Nasz lokalny zespół organizuje jeepa, trackera i transfer, a potem wysyła bezpłatną wycenę. Rezerwujesz bezpośrednio u nas, bez pośredników.',
      },
      {
        q: 'Który park narodowy jest najlepszy na safari na Sri Lance?',
        a: 'Yala jest najlepsza na lamparty i klasyczne safari, Wilpattu jest spokojniejsze, z mniejszą liczbą dżipów i dobrymi szansami na lamparty i niedźwiedzie wargacze, Udawalawe to najpewniejszy park dla słoni, a Minneriya lub Kaudulla są najlepsze na duże zgromadzenia słoni mniej więcej od lipca do września. Większość pierwszych wizyt obejmuje jeden park, dobrany do trasy.',
      },
    ],
    ctaTitle: 'Zajmiemy się rezerwacjami jeepów w Twojej trasie',
    ctaBody: 'Nasze prywatne wycieczki obejmują skoordynowane wejścia do parków, sprawdzonych partnerów jeepów i dobrze dobrane godziny wyjazdów, żeby dzień safari naturalnie wpisał się między kulturę, wyżyny i wybrzeże. Rezerwuj bezpośrednio u naszego lokalnego zespołu: bezpłatna wycena, kierowca przewodnik mówiący po angielsku, bez pośredników.',
    ctaLabel: 'Poproś o bezpłatną wycenę',
    relatedTours: [
      { pageId: 'tour5', label: 'Wycieczka 5 dni po Sri Lance' },
      { pageId: 'tour7', label: 'Wycieczka 7 dni po Sri Lance' },
      { pageId: 'tour8', label: 'Prywatna wycieczka 8 dni po Sri Lance' },
      { pageId: 'tours', label: 'Wszystkie prywatne wycieczki po Sri Lance' },
    ],
    relatedDestinations: [
      { pageId: 'destYala', label: 'Park Narodowy Yala' },
      { pageId: 'destSigiriya', label: 'Sigiriya, Lwia Skała' },
    ],
    relatedGuides: [
      { pageId: 'guideWildlife', label: 'Dzika przyroda Sri Lanki' },
      { pageId: 'guideBestTime', label: 'Kiedy jechać na Sri Lankę' },
      { pageId: 'guidePacking', label: 'Co spakować na Sri Lankę' },
    ],
  },

  ru: {
    h1: 'Сафари на Шри Ланке: джип, национальные парки и game drive',
    lead: 'Сафари на Шри Ланке это поездка на джипе по национальным паркам, а не формат открытой саванны Восточной Африки. Понимание того, как работают бронирования, какой парк подходит вашим датам и что реально может дать утренний выезд, убережёт от разочарований и от двойной оплаты за одну и ту же грязную тропу.',
    heroAlt: 'Джип сафари наблюдает за слоном в национальном парке на Шри Ланке',
    sections: [
      {
        title: 'Как на самом деле работают сафари на Шри Ланке',
        body: 'Каждому гостю нужны входной билет в парк, зарегистрированный джип сафари и в большинстве парков трекер от департамента дикой природы, который садится в автомобиль у входа. Ваш водитель гид занимается временем и ведением. Трекер читает следы и координируется с другими джипами по наблюдениям. Выезды обычно длятся от трёх до четырёх часов. В некоторых парках есть форматы на целый день, но они утомительны и редко лучше для встречи с леопардами.\n\nВ больших парках ехать самостоятельно нельзя. Джип, водитель и трекер бронируются вместе, через организатора или напрямую в лицензированной компании сафари возле входа в парк.',
      },
      {
        title: 'Бронирование джипов: вместе с туром или на входе',
        body: 'Самый простой подход в частном туре: пусть ваша компания с водителями забронирует джип, окно входа и желаемое время при построении маршрута, особенно в Яле, где утренние очереди в высокий сезон бывают длинными. Джипы в последний момент у входа иногда находятся, но качество сильно различается.\n\nСпросите, включает ли названная ставка парковые сборы, чаевые трекеру и НДС. Самые дешёвые ставки в интернете часто не включают билет для иностранных посетителей, который платится отдельно в кассе в долларах США или рупиях. Совместные джипы (с незнакомыми людьми) стоят дешевле, но отнимают гибкость остановок и времени на наблюдения.',
      },
      {
        title: 'Яла, Удавалаве, Вилпатту или Миннерия',
        body: 'Яла, блок I: леопарды, крокодилы, разнообразные ландшафты, но и самый людный парк, самый уязвимый к толпам и ежегодному закрытию (обычно около сентября). Удавалаве: открытая степь, идеальная для слонов, проще с маленькими детьми и с более короткими переездами с южного побережья. Вилпатту: озёра в лесу, леопарды и ленивцы при меньшем числе джипов, но на более длинных и медленных маршрутах. Миннерия и Каудулла: сезонные сборы слонов возле Сигирии, великолепные при правильном уровне воды, спокойные в другое время.\n\nОдного парка на регион и поездку хватает большинству путешественников. Объединять Ялу и Удавалаве подряд имеет смысл только тогда, когда дикая природа главная цель отпуска.',
      },
      {
        title: 'Выезды утром или вечером',
        body: 'Утренние выезды (вход примерно с 6:00 до 6:30) прохладнее, лучше освещены для фотографии и статистически лучше по движению леопардов до полуденной жары. Вечерние выезды ловят слонов, идущих к воде, и эффектный свет, но пыль, меньший контраст и уставшие от жаркого дня животные могут затруднить съёмку.\n\nМногие гости делают только один выезд утром. Два выезда в разные дни стоят больше, чем один марафон. Форматы на целый день выглядят полными, но связаны с долгими простоями, а леопарды редко активны в полдень.',
      },
      {
        title: 'Что надеть и взять на game drive',
        body: 'Нейтральные цвета (хаки, оливковый, серый) помогают. Яркий белый и флуоресцентные цвета бросаются в глаза и привлекают пыль. Одевайтесь слоями: открытые джипы холодные на рассвете и жаркие в 10:00. Бинокль важнее длинного телеобъектива. Дождевой чехол для техники поможет при внезапном ливне.\n\nСолнцезащитный крем, шляпа, средство от насекомых и маска или платок от пыли недооценены. Туалетов в парках мало: воспользуйтесь теми, что у входа, прежде чем заезжать. Пластиковые пакеты ограничены: берите воду в многоразовых бутылках.',
      },
      {
        title: 'Реалистичные ожидания и этикет',
        body: 'Сафари это не гарантия, как в зоопарке. Вы можете увидеть слонов, оленей, крокодилов и павлинов в каждом выезде и всё равно не увидеть леопарда. Это нормально. Водители, которые мчатся от одного наблюдения к другому или перекрывают животным путь, стрессуют дикую природу и портят впечатления всем: вежливо попросите остаться позади, если ваш джип ведёт себя плохо.\n\nОтдельно дайте чаевые трекеру, если он действительно принёс пользу. Запоминайте фотографии и переживания, а не только список видов, потому что парки Шри Ланки вознаграждают терпение больше, чем один момент для соцсетей.',
      },
    ],
    faq: [
      {
        q: 'Нужно ли бронировать сафари в Яле заранее?',
        a: 'Да, в высокий сезон (особенно с декабря по март и в выходные июля и августа). Ваш организатор или лицензированная компания сафари должна забронировать джипы и окна входа. Вне сезона бывает наличие без бронирования, но оно ненадёжно.',
      },
      {
        q: 'Сколько стоит джип сафари на Шри Ланке?',
        a: 'Цены различаются в зависимости от парка и сезона. Считайте пакет с джипом плюс входной билет для иностранных посетителей, оплачиваемый отдельно. Совместные джипы стоят дешевле за место. Частные джипы дают полный контроль над временем и остановками.',
      },
      {
        q: 'Что лучше: Яла или Удавалаве?',
        a: 'Яла для леопардов и разнообразия мест обитания. Удавалаве для надёжных встреч со слонами и более открытого, мягкого ландшафта. Многие маршруты включают один из них, а не оба, если только дикая природа не главная цель.',
      },
      {
        q: 'Могут ли дети участвовать в сафари на Шри Ланке?',
        a: 'Да. Удавалаве и Миннерия часто проще, чем долгие, подскакивающие выезды в Яле. Возьмите перекусы, защиту от солнца и реалистичные ожидания по выездам на рассвете и остановкам в туалет.',
      },
      {
        q: 'Во сколько начинать утреннее сафари?',
        a: 'Будьте у входа в парк около 5:45 или 6:00 на первую волну въезда. Более поздний старт означает больше джипов перед вами на самых популярных леопардовых тропах.',
      },
      {
        q: 'Как напрямую забронировать частное сафари на Шри Ланке?',
        a: 'Укажите даты и выбранный парк. Наша местная команда организует джип, трекера и трансфер, а затем отправит бесплатный расчёт. Вы бронируете напрямую у нас, без посредников.',
      },
      {
        q: 'Какой национальный парк лучше всего подходит для сафари на Шри Ланке?',
        a: 'Яла лучше всего подходит для леопардов и классического сафари, Вилпатту спокойнее, там меньше джипов и хорошие шансы увидеть леопарда и медведя губача, Удавалаве самый надёжный парк для слонов, а Миннерия и Каудулла лучше всего подходят для больших скоплений слонов примерно с июля по сентябрь. В большинстве первых поездок входит один парк, выбранный под маршрут.',
      },
    ],
    ctaTitle: 'Мы возьмём на себя бронирование джипов в вашем маршруте',
    ctaBody: 'Наши частные туры включают согласованные входы в парки, проверенных партнёров по джипам и хорошо подобранное время выездов, чтобы день сафари естественно вписался между культурой, нагорьем и побережьем. Бронируйте напрямую у нашей местной команды: бесплатный расчёт, водитель гид говорит по английски, без посредников.',
    ctaLabel: 'Получить бесплатный расчёт',
    relatedTours: [
      { pageId: 'tour5', label: '5 дневный частный тур' },
      { pageId: 'tour7', label: '7 дневный частный тур' },
      { pageId: 'tour8', label: '8 дневный частный тур' },
      { pageId: 'tours', label: 'Все частные туры по Шри Ланке' },
    ],
    relatedDestinations: [
      { pageId: 'destYala', label: 'Национальный парк Яла' },
      { pageId: 'destSigiriya', label: 'Сигирия, Львиная скала' },
    ],
    relatedGuides: [
      { pageId: 'guideWildlife', label: 'Дикая природа' },
      { pageId: 'guideBestTime', label: 'Когда лучше ехать' },
      { pageId: 'guidePacking', label: 'Что взять с собой' },
    ],
  },

  nl: {
    h1: 'Safari op Sri Lanka: jeep, nationale parken en game drive',
    lead: 'Een safari op Sri Lanka is een rit met de jeep door nationale parken, geen open savanne zoals in Oost Afrika. Als u begrijpt hoe reserveringen werken, welk park bij uw data past en wat een ochtendrit echt kan opleveren, voorkomt u teleurstelling en dubbel betalen voor hetzelfde modderpad.',
    heroAlt: 'Safarijeep kijkt naar een olifant in een nationaal park op Sri Lanka',
    sections: [
      {
        title: 'Hoe safari\'s op Sri Lanka echt werken',
        body: 'Elke bezoeker heeft een toegangsbewijs voor het park nodig, een geregistreerde safarijeep en in de meeste parken een tracker van het departement voor wilde dieren, die bij de ingang in het voertuig stapt. Uw chauffeur gids regelt de tijden en het rijden. De tracker leest sporen en stemt waarnemingen af met andere jeeps. Ritten duren meestal drie tot vier uur. In sommige parken zijn er formules voor een hele dag, maar die zijn vermoeiend en zelden beter om luipaarden te zien.\n\nIn de grote parken kunt u niet zelf rijden. Jeep, chauffeur en tracker worden samen geboekt, via een organisator of rechtstreeks bij een erkend safaribedrijf bij de ingang van het park.',
      },
      {
        title: 'Jeeps boeken: met de rondreis of bij de ingang',
        body: 'De eenvoudigste aanpak bij een privérondreis is uw bedrijf met chauffeurs de jeep, het ingangsvenster en het gewenste tijdstip te laten reserveren bij het opbouwen van de route, vooral in Yala, waar ochtendrijen in het hoogseizoen lang kunnen zijn. Jeeps op het laatste moment bij de ingang zijn soms te vinden, maar de kwaliteit verschilt sterk.\n\nVraag of het genoemde tarief parkkosten, de fooi voor de tracker en btw omvat. De goedkoopste tarieven online laten vaak het toegangsbewijs voor buitenlandse bezoekers weg, dat apart aan de kassa in Amerikaanse dollars of roepies wordt betaald. Gedeelde jeeps (met vreemden) kosten minder, maar nemen flexibiliteit van stops en tijd voor waarnemingen weg.',
      },
      {
        title: 'Yala, Udawalawe, Wilpattu of Minneriya',
        body: 'Yala Block I: luipaarden, krokodillen, gevarieerde landschappen, maar ook het drukste park, het gevoeligst voor drukte en voor de jaarlijkse sluiting (meestal rond september). Udawalawe: open steppe, ideaal voor olifanten, makkelijker met jonge kinderen en met kortere transfers vanaf de zuidkust. Wilpattu: meren in het bos, luipaarden en lippenberen met minder jeeps, maar op langere en tragere routes. Minneriya en Kaudulla: seizoensgebonden bijeenkomsten van olifanten bij Sigiriya, prachtig bij het juiste waterpeil, rustig op andere momenten.\n\nEén park per regio en reis volstaat voor de meeste reizigers. Yala en Udawalawe na elkaar combineren heeft alleen zin als wilde dieren het hoofddoel van de vakantie zijn.',
      },
      {
        title: 'Ritten in de ochtend of de avond',
        body: 'Ochtendritten (ingang ongeveer van 6:00 tot 6:30) zijn koeler, beter belicht voor fotografie en statistisch beter voor bewegende luipaarden vóór de middaghitte. Avondritten vangen olifanten die naar het water lopen en spectaculair licht, maar stof, minder contrast en vermoeide dieren na een hete dag kunnen het fotograferen bemoeilijken.\n\nVeel bezoekers maken maar één rit in de ochtend. Twee ritten op verschillende dagen zijn meer waard dan één marathonsessie. Formules voor een hele dag lijken compleet, maar brengen lange stilstand met zich mee, en luipaarden zijn zelden actief op de middag.',
      },
      {
        title: 'Wat u draagt en meeneemt op een game drive',
        body: 'Neutrale kleuren (kaki, olijf, grijs) helpen. Felwit en fluorescerende kleuren vallen op en trekken stof aan. Kleed u in lagen: open jeeps zijn koud bij zonsopgang en heet om 10:00. Een verrekijker telt zwaarder dan een lange telelens. Een regenhoes voor uw uitrusting helpt bij een plotselinge bui.\n\nZonnebrand, hoed, insectenwerend middel en een mondkapje of sjaal tegen stof worden onderschat. Toiletten in de parken zijn schaars: gebruik die bij de ingang voordat u het park inrijdt. Plastic zakken zijn beperkt: neem water mee in herbruikbare flessen.',
      },
      {
        title: 'Realistische verwachtingen en etiquette',
        body: 'Een safari is geen garantie zoals in een dierentuin. U kunt bij elke rit olifanten, herten, krokodillen en pauwen zien en toch geen luipaard. Dat is normaal. Chauffeurs die van de ene waarneming naar de andere racen of dieren de weg versperren, zetten wilde dieren onder druk en bederven de ervaring voor iedereen: vraag beleefd om achter te blijven als uw jeep zich slecht gedraagt.\n\nGeef de tracker apart een fooi als hij echt waarde heeft toegevoegd. Onthoud foto\'s en belevenissen en niet alleen een lijst van soorten, want de parken van Sri Lanka belonen geduld meer dan één moment voor sociale media.',
      },
    ],
    faq: [
      {
        q: 'Moet ik een safari in Yala vooraf boeken?',
        a: 'Ja, in het hoogseizoen (vooral van december tot maart en in de weekenden van juli en augustus). Uw organisator of een erkend safaribedrijf moet jeeps en ingangsvensters reserveren. Buiten het seizoen is er soms beschikbaarheid zonder reservering, maar die is niet betrouwbaar.',
      },
      {
        q: 'Wat kost een safarijeep op Sri Lanka?',
        a: 'De prijzen verschillen per park en seizoen. Reken op een pakket met jeep plus een toegangsbewijs voor buitenlandse bezoekers dat apart wordt betaald. Gedeelde jeeps kosten minder per plaats. Privéjeeps geven volledige controle over tijden en stops.',
      },
      {
        q: 'Wat is beter, Yala of Udawalawe?',
        a: 'Yala voor luipaarden en gevarieerde habitats. Udawalawe voor betrouwbare olifantenwaarnemingen en een opener, zachter landschap. Veel routes omvatten een van beide, niet beide, tenzij wilde dieren het hoofddoel zijn.',
      },
      {
        q: 'Kunnen kinderen meedoen aan een safari op Sri Lanka?',
        a: 'Ja. Udawalawe en Minneriya zijn vaak makkelijker dan lange, hobbelige ritten in Yala. Neem tussendoortjes, zonbescherming en realistische verwachtingen mee voor ritten bij zonsopgang en plaspauzes.',
      },
      {
        q: 'Hoe laat begin ik aan de ochtendsafari?',
        a: 'Wees rond 5:45 of 6:00 bij de ingang van het park voor de eerste golf toegang. Een latere start betekent meer jeeps voor u op de populairste luipaardroutes.',
      },
      {
        q: 'Hoe boek ik rechtstreeks een privésafari op Sri Lanka?',
        a: 'Geef uw data en gekozen park door. Ons lokale team regelt de jeep, de tracker en het transfer en stuurt daarna een gratis offerte. U boekt rechtstreeks bij ons, zonder tussenpersonen.',
      },
      {
        q: 'Welk nationaal park is het beste voor een safari in Sri Lanka?',
        a: 'Yala is het beste voor luipaarden en de klassieke safari, Wilpattu is rustiger met minder jeeps en goede kansen op luipaarden en lippenberen, Udawalawe is het betrouwbaarste park voor olifanten, en Minneriya of Kaudulla zijn het beste voor de grote olifantenbijeenkomsten van ongeveer juli tot september. De meeste eerste bezoeken omvatten één park, gekozen op basis van de route.',
      },
    ],
    ctaTitle: 'Wij regelen de jeepreserveringen in uw route',
    ctaBody: 'Onze privérondreizen omvatten afgestemde toegang tot parken, bewezen jeeppartners en goed gekozen rittijden, zodat de safaridag vanzelf past tussen cultuur, hoogland en kust. Boek rechtstreeks bij ons lokale team: gratis offerte, Engels sprekende chauffeur gids, geen tussenpersonen.',
    ctaLabel: 'Vraag een gratis offerte aan',
    relatedTours: [
      { pageId: 'tour5', label: '5 daagse privérondreis' },
      { pageId: 'tour7', label: '7 daagse privérondreis' },
      { pageId: 'tour8', label: '8 daagse privérondreis' },
      { pageId: 'tours', label: 'Alle privérondreizen Sri Lanka' },
    ],
    relatedDestinations: [
      { pageId: 'destYala', label: 'Yala National Park' },
      { pageId: 'destSigiriya', label: 'Sigiriya, de Leeuwenrots' },
    ],
    relatedGuides: [
      { pageId: 'guideWildlife', label: 'Wilde dieren' },
      { pageId: 'guideBestTime', label: 'Beste reistijd' },
      { pageId: 'guidePacking', label: 'Paklijst' },
    ],
  },
  ja: {
    h1: 'スリランカのサファリツアー：ジープ、国立公園、ゲームドライブ',
    lead:
      'スリランカのサファリは、東アフリカのような開けた原野ではなく、国立公園を巡るジープのゲームドライブです。予約の仕組み、日程に合う公園、朝のドライブで実際に得られるものを理解すれば、失望と、同じぬかるんだ道への二重払いを避けられます。',
    heroAlt: 'スリランカの国立公園で、ゲームドライブ中の、オープンのサファリジープ',
    sections: [
      {
        title: 'スリランカのサファリの、実際の仕組み',
        body: 'すべての訪問者に、公園の入場券、登録されたサファリジープ、そしてほとんどの公園では、ゲートで同乗する野生生物局のトラッカーが必要です。ドライバーガイドが時間と運転を担当し、トラッカーは足跡を読み、目撃について他のジープと連携します。ドライブは通常3時間から4時間で、一部の公園には終日のオプションがありますが、疲れる割に、ヒョウにはほとんど有利になりません。\n\n主な公園の内部では、自分で運転できません。ジープ、ドライバー、トラッカーは、旅行会社を通じて、または公園の入口近くの認可を受けたサファリ会社と直接、パッケージで予約されます。',
      },
      {
        title: 'ジープの予約：ツアーを通じて、またはゲートで',
        body: '貸切周遊ツアーで最も確実な方法は、旅程を組む際に、ドライバー会社がジープ、入場の枠、希望のドライブ時間を予約することです。特に、ピークシーズンに朝の入場の列が長くなるヤーラで、そうです。ゲートでの直前のジープは、手配できることもありますが、質は大きく異なります。\n\n見積もりの料金に、公園の料金、トラッカーのチップ、税が含まれるか確認してください。安いオンライン料金は、カウンターで米ドルまたはルピーで別に支払う、外国人向けの入場券を含まないことが多いです。相乗りのジープ（他の人との同乗）は、費用を抑えますが、立ち寄りと目撃時の時間の柔軟性が失われます。',
      },
      {
        title: 'ヤーラ、ウダワラウェ、ウィルパットゥ、ミンネリヤの比較',
        body: 'ヤーラのブロック1：ヒョウ、ワニ、多様な景色があり、最も混雑し、混雑と年間の閉鎖（通常9月ごろ）に最も影響を受ける公園です。ウダワラウェ：ゾウに最適な開けた草原で、お子様連れや南海岸からの短い移動に向いています。ウィルパットゥ：森の湖、ヒョウ、ナマケグマがあり、ジープは少なめですが、運転は長くゆっくりです。ミンネリヤとカウドゥッラ：シーギリヤ近くの季節限定のゾウの集まりで、水位が合えば素晴らしく、そうでなければ静かです。\n\nほとんどの旅行者には、1回の旅行で、1つの地域に1つの公園で十分です。ヤーラとウダワラウェを続けて組むのは、野生動物が休暇の主な目的の場合のみ意味があります。',
      },
      {
        title: '朝と夕方のドライブ',
        body: '朝のドライブ（入場はおよそ6時から6時30分）は、より涼しく、撮影の光がよく、日中の暑さの前のヒョウの動きが、統計的に活発です。夕方のドライブは、水へ向かうゾウと劇的な光に出会えますが、砂埃、低いコントラスト、暑い日の後の疲れた動物で、撮影が難しくなることがあります。\n\n多くの訪問者は、朝のドライブを1回だけ行いますが、連続する日の2回のドライブは、1回の長丁場に勝ります。終日のパッケージは、充実して聞こえますが、長い待ち時間があり、ヒョウは、正午にはほとんど活動しません。',
      },
      {
        title: 'ゲームドライブの持ち物と服装',
        body: 'カーキ、オリーブ、グレーなどの落ち着いた色が適しています。明るい白とネオンは目立ち、砂埃も引き寄せます。重ね着してください。オープンのジープは、夜明けは寒く、10時には暑くなります。双眼鏡は、長いズームレンズより重要で、機材の雨よけカバーは、突然のにわか雨に役立ちます。\n\n日焼け止め、帽子、虫除け、防塵マスクまたはバフは、過小評価されがちです。公園の内部はトイレが少ないため、入場前にゲートの設備を使ってください。ビニール袋は制限されており、水は繰り返し使えるボトルで持ち運んでください。',
      },
      {
        title: '現実的な期待とマナー',
        body: 'サファリは、動物園のような保証ではありません。毎回のドライブで、ゾウ、シカ、ワニ、クジャクを見ても、ヒョウを見逃すことがあり、それは普通です。目撃の間を急ぐドライバーや動物の進路を妨げるドライバーは、野生動物にストレスを与え、全員の体験を損ねます。ジープが悪い振る舞いをしている場合は、丁寧に、下がるようお願いしてください。\n\nトラッカーが本当に役立った場合は、別にチップを渡してください。スリランカの公園は、一度のインスタ映えより忍耐に報いるため、リストの種だけでなく、写真と思い出も振り返ってください。',
      },
    ],
    faq: [
      {
        q: 'ヤーラのサファリは、事前に予約する必要がありますか？',
        a: 'はい、ピークシーズン（特に12月から3月と、7月から8月の週末）は、必要です。旅行会社または認可を受けたサファリ会社が、ジープと入場の枠を予約すべきで、オフシーズンは飛び込みも可能ですが、確実ではありません。',
      },
      {
        q: 'スリランカのサファリジープは、いくらかかりますか？',
        a: 'ヤーラ、ウィルパットゥ、ウダワラウェの半日の貸切ジープは、通常、1台（最大6名）あたり約30米ドルから70米ドルで、さらに、外国人向けの公園の入場券が、税とサービス料を加えて、大人1名あたり約35米ドルから45米ドルです。終日のサファリとプレミアムのジープは、より高くなります。相乗りのジープは、1席あたり安く、貸切ジープは、時間と立ち寄りを完全に管理できます。貸切ツアーでは、ジープと公園の入場は、旅程の一部として、お客様のために予約されます。',
      },
      {
        q: 'スリランカのサファリに、最も良い国立公園はどこですか？',
        a: 'ヤーラは、ヒョウと王道のサファリ体験に最適で、ウィルパットゥは、ジープが少なく静かで、ヒョウとナマケグマの確率もよく、ウダワラウェは、ゾウに最も確実な公園で、ミンネリヤとカウドゥッラは、およそ7月から9月の、ゾウの大きな集まりに最適です。初めての訪問のほとんどは、ルートに合わせて選んだ、1つの公園を含みます。',
      },
      {
        q: 'ヤーラとウダワラウェでは、どちらがよいですか？',
        a: 'ヤーラは、ヒョウと環境の多様性に、ウダワラウェは、確実なゾウの目撃と、穏やかで開けた景色に向いています。野生動物が主な目的でない限り、多くの旅程は、両方ではなく、どちらか1つを含みます。',
      },
      {
        q: 'スリランカのサファリに、お子様も参加できますか？',
        a: 'はい。ウダワラウェとミンネリヤは、長くて揺れるヤーラのドライブより、楽なことが多いです。軽食、日よけ、早起きとトイレ休憩についての現実的な期待を、お持ちください。',
      },
      {
        q: '朝のサファリは、何時に始めるべきですか？',
        a: '最初の入場の波のため、5時45分から6時ごろに、公園のゲートへ行ってください。それより遅いと、人気のヒョウのルートで、先を行くジープが増えます。',
      },
      {
        q: 'スリランカで、貸切サファリを直接予約するにはどうすればよいですか？',
        a: '日程と、ご希望の公園をお知らせください。現地チームが、ジープ、トラッカー、送迎を手配し、無料でお見積もりをお送りします。仲介なしで、直接ご予約いただけます。',
      },
    ],
    ctaTitle: 'ルート上のジープの予約を、お任せください',
    ctaBody: '貸切ツアーには、調整された公園の入場、信頼できるジープのパートナー、適切なドライブ時間が含まれ、サファリの日が、文化、高原地帯、海岸の間に、無理なく収まります。現地チームに直接ご予約ください。無料でお見積もり、英語を話すドライバーガイド、仲介なしです。',
    ctaLabel: '無料でお見積もり',
    relatedTours: [
      { pageId: 'tour5', label: '5日間のスリランカツアー' },
      { pageId: 'tour7', label: '7日間のスリランカ貸切ツアー' },
      { pageId: 'tour8', label: '8日間のスリランカツアー' },
      { pageId: 'tours', label: 'スリランカ貸切ツアーの全プラン' },
    ],
    relatedDestinations: [
      { pageId: 'destYala', label: 'ヤーラ国立公園' },
      { pageId: 'destSigiriya', label: 'シーギリヤ' },
    ],
    relatedGuides: [
      { pageId: 'guideWildlife', label: 'スリランカの野生動物ガイド' },
      { pageId: 'guideBestTime', label: 'スリランカを訪れるのに最適な時期' },
      { pageId: 'guidePacking', label: 'スリランカの持ち物ガイド' },
    ],
  },
  zh: {
    h1: '斯里蘭卡野生動物遊：吉普車、國家公園與巡遊',
    lead:
      '斯里蘭卡的野生動物遊，是在國家公園中乘吉普車巡遊，而不是東非那種開闊的野地形式。了解預訂的運作方式、哪個公園適合您的日期，以及早晨巡遊實際能帶來什麼，能讓您免於失望，也避免為同一條泥濘小徑付兩次錢。',
    heroAlt: '在斯里蘭卡國家公園巡遊的開放式野生動物遊吉普車',
    sections: [
      {
        title: '斯里蘭卡的野生動物遊實際上如何運作',
        body:
          '每位訪客都需要公園門票、登記的野生動物遊吉普車，而且在大多數公園，需要一位來自野生動物管理部門的追蹤員，在大門口上車。您的司機兼導遊負責時間與駕駛；追蹤員則辨讀足跡，並與其他吉普車協調目擊。巡遊通常持續三到四小時；部分公園有全日選項，但很累人，對看豹也很少更好。\n\n在主要公園內不能自駕。吉普車、司機與追蹤員是以套裝預訂，可以透過您的旅行社，或直接向公園入口附近有執照的野生動物遊公司預訂。',
      },
      {
        title: '預訂吉普車：透過您的行程或在大門口',
        body:
          '在專屬環島行程中，最乾淨的做法，是讓您的司機公司在規劃行程時，預訂吉普車、入場時段與偏好的巡遊時間，特別是亞拉，旺季早晨的入場排隊可能很長。大門口臨時的吉普車有時買得到，但品質差異極大。\n\n請詢問報價是否包含公園費用、追蹤員小費與稅金。較便宜的網路價格往往不含外國訪客門票，後者需要在櫃檯另外以美元或盧比支付。共乘吉普車（與陌生人同車）能降低費用，但會失去停靠點與在目擊處停留時間的彈性。',
      },
      {
        title: '亞拉、烏達瓦拉韋、威爾帕圖與明尼里亞比較',
        body:
          '亞拉第1區：豹、鱷魚、多樣的景色，是最繁忙的公園，也最容易受人潮與每年關閉（通常在9月前後）的影響。烏達瓦拉韋：為大象而優化的開闊草原；較適合帶幼童，從南部海岸出發的接送也較短。威爾帕圖：森林湖泊、豹與懶熊，吉普車較少，但車程更長、更慢。明尼里亞與考杜拉：錫吉里耶附近季節性的象群聚集，水位合適時非常精彩，否則較安靜。\n\n對大多數旅客來說，每趟旅行每個區域安排一個公園就足夠。只有在野生動物是假期的主要重點時，才適合把亞拉與烏達瓦拉韋連續排在一起。',
      },
      {
        title: '早晨與傍晚的巡遊',
        body:
          '早晨巡遊（約6:00至6:30入場）較涼爽、攝影光線更好，在正午炎熱之前，從統計上也更適合看到豹的活動。傍晚巡遊能遇到大象前往水邊與戲劇性的光線，但灰塵、較低的對比度，以及炎熱一天後疲倦的動物，可能讓攝影更困難。\n\n許多訪客只安排一次早晨巡遊；連續兩天的兩次巡遊，勝過一次馬拉松式的長時段。全日套裝聽起來很完整，但會有很長的空閒時間，而豹在正午很少活動。',
      },
      {
        title: '野生動物遊要帶什麼、穿什麼',
        body:
          '中性色（卡其、橄欖綠、灰色）有幫助；亮白與螢光色很顯眼，也容易沾灰塵。請採用洋蔥式穿法：開放式吉普車在黎明時很冷，到10:00就很熱。望遠鏡比長焦距變焦鏡頭更重要；器材的防雨罩，在突然的陣雨中很有幫助。\n\n防曬乳、帽子、驅蟲劑，以及口罩或頭巾，被低估了。公園內的廁所很少，所以請在入場前使用大門口的設施。塑膠袋受到限制；請用可重複使用的瓶子攜帶水。',
      },
      {
        title: '實際的期望與禮儀',
        body:
          '野生動物遊不像動物園那樣有保證。您可能每次巡遊都看到大象、鹿、鱷魚與孔雀，卻仍然錯過豹，這很正常。在目擊點之間飆車，或擋住動物去路的司機，會對野生動物造成壓力，也讓每個人的體驗變差；如果您的吉普車行為不佳，請禮貌地要求退後。\n\n如果追蹤員真的有所貢獻，請另外給小費。請回顧您的照片與回憶，而不只是打勾的物種清單，因為斯里蘭卡的公園回報的是耐心，而不是單一的社群媒體時刻。',
      },
    ],
    faq: [
      {
        q: '需要提前預訂亞拉野生動物遊嗎？',
        a: '需要，在旺季期間（特別是12月至3月，以及7月至8月的週末）。您的旅行社或有執照的野生動物遊公司，應該預訂吉普車與入場時段；淡季有現場可買的情況，但不可靠。',
      },
      {
        q: '斯里蘭卡的野生動物遊吉普車要多少錢？',
        a:
          '在亞拉、威爾帕圖或烏達瓦拉韋，半日專屬吉普車通常每輛約30至70美元（最多6位客人），外加外國訪客公園門票，加上稅與服務費後，每位成人約35至45美元。全日野生動物遊與高級吉普車費用更高。共乘吉普車每個座位較便宜；專屬吉普車則讓您完全掌控時間與停靠點。在我們的專屬行程中，吉普車與公園入場，會作為行程的一部分為您預訂。',
      },
      {
        q: '斯里蘭卡哪個國家公園最適合野生動物遊？',
        a:
          '亞拉最適合看豹與經典的野生動物遊體驗，威爾帕圖較安靜、吉普車較少，也有不錯的豹與懶熊機會，烏達瓦拉韋是看大象最可靠的公園，而明尼里亞或考杜拉，最適合大約7月至9月的大型象群聚集。大多數初次造訪會安排一個公園，並依路線選擇。',
      },
      {
        q: '亞拉還是烏達瓦拉韋比較好？',
        a: '亞拉適合看豹與多樣的棲地；烏達瓦拉韋適合穩定看到大象，以及較溫和、更開闊的風景。除非野生動物是主要重點，否則許多行程會安排其中之一，而不是兩者都去。',
      },
      {
        q: '孩子可以參加斯里蘭卡的野生動物遊嗎？',
        a: '可以，烏達瓦拉韋與明尼里亞，往往比漫長顛簸的亞拉巡遊更輕鬆。請帶點心、防曬用品，並對早起與上廁所的休息保持現實的期望。',
      },
      {
        q: '早晨野生動物遊應該幾點開始？',
        a: '請在約5:45至6:00抵達公園大門，趕上第一波入場。較晚出發，代表在熱門的豹路線上，前面有更多吉普車。',
      },
      {
        q: '如何直接預訂斯里蘭卡的專屬野生動物遊？',
        a: '告訴我們您的日期與想去的公園。我們的當地團隊會安排吉普車、追蹤員與接送，並寄上免費報價。您直接向我們預訂，沒有中間商。',
      },
    ],
    ctaTitle: '我們負責您路線上的吉普車預訂',
    ctaBody:
      '我們的專屬行程包含協調好的公園入場、信譽良好的吉普車夥伴，以及合理的巡遊時間，讓野生動物遊的一天能順暢地安排在文化、高地與海岸之間。直接向我們的當地團隊預訂：免費報價、說英語的司機兼導遊，沒有中間商。',
    ctaLabel: '取得免費報價',
    relatedTours: [
      { pageId: 'tour5', label: '5天斯里蘭卡行程' },
      { pageId: 'tour7', label: '7天斯里蘭卡專屬行程' },
      { pageId: 'tour8', label: '8天斯里蘭卡行程' },
      { pageId: 'tours', label: '所有斯里蘭卡專屬行程套裝' },
    ],
    relatedDestinations: [
      { pageId: 'destYala', label: '亞拉國家公園' },
      { pageId: 'destSigiriya', label: '錫吉里耶' },
    ],
    relatedGuides: [
      { pageId: 'guideWildlife', label: '斯里蘭卡野生動物指南' },
      { pageId: 'guideBestTime', label: '最佳造訪斯里蘭卡時間' },
      { pageId: 'guidePacking', label: '斯里蘭卡行李打包指南' },
    ],
  },
};
