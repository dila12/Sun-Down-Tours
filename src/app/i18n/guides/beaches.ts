import type { ArticleContent } from '../articles/types';

/**
 * Sri Lanka beaches guide (pageId: guideBeaches).
 * English is the full BaseArticle; other locales overlay text by index.
 */
export const BEACHES_GUIDE: ArticleContent = {
  en: {
    h1: 'Sri Lanka Beaches Guide: Seasons, Best Bays and Swimming Safely',
    lead: 'Sri Lanka’s two monsoons mean the “best beach” shifts coasts through the year: December sun on Unawatuna does not guarantee the same conditions in Arugam Bay. Match your beach days to the season, understand rip currents, and you can combine a week of culture and hills with genuinely good swimming.',
    heroImage: 'assets/img/onedayTour/Galle/1.webp',
    heroAlt: 'Palm lined golden beach on the Sri Lankan coast',
    sections: [
      {
        id: 'twoCoasts',
        title: 'West and south vs east coast seasons',
        body: 'From roughly December to March, the west and south coasts (Bentota, Hikkaduwa, Unawatuna, Mirissa) are in their dry, swimmable window, with calm mornings, busy resorts and the highest hotel rates of the year. April to November flips the advantage to the east: Trincomalee’s Nilaveli and Uppuveli beaches and surf town Arugam Bay stay drier while the southwest monsoon hits Galle and Colombo.\n\nTrying to force a south coast beach finale in July often means rain and rough seas; a flexible itinerary routes you to whichever coast is having its turn in the sun.',
      },
      {
        id: 'southWestBeaches',
        title: 'Mirissa, Hiriketiya, Unawatuna, Bentota and the southwest',
        body: 'Mirissa pairs whale watching (November to April) with a curved bay and a relaxed restaurant strip, popular but not as hectic as some Thai beaches. Hiriketiya, further east, is a compact horseshoe surf bay with cafes; it suits travellers who want a smaller, quieter finish than Mirissa. Unawatuna offers sheltered swimming close to Galle Fort, though erosion and crowds in peak season have changed the bay’s character over the years. Bentota suits families wanting wide sand and resort infrastructure with easy access from Colombo.\n\nHikkaduwa draws surfers and snorkellers on the reef; nightlife is livelier than Mirissa. None of these are remote wilderness beaches. They are well served bases at the end of a round tour.',
      },
      {
        id: 'eastCoast',
        title: 'Arugam Bay, Trincomalee and the east',
        body: 'Arugam Bay is Sri Lanka’s surf capital from roughly April to October, with a laid back village feel and long right hand points. It sits far from the Cultural Triangle and works best when the east coast is dry. Forcing it into a standard winter south coast trip means long drives and often wet weather.\n\nTrincomalee (Nilaveli, Uppuveli) offers pale sand, snorkelling on Pigeon Island in season and a quieter pace than the south. The north east monsoon can bring heavy rain from November onward; check forecasts before committing to an east coast only holiday.',
      },
      {
        id: 'swimmingSafety',
        title: 'Swimming safety, rips and flags',
        body: 'Many Sri Lankan beaches have no lifeguards; red flags mean do not swim, full stop. Rip currents are common on open bays. If pulled seaward, swim parallel to the shore until out of the current, then angle back in. Do not fight a rip by swimming straight to the beach.\n\nRock pools and calm mornings are safer than afternoon surf when winds pick up. Alcohol and swimming do not mix; neither do swimming after dusk when visibility and boat traffic increase. Ask your hotel which section of the bay is safest that day.',
      },
      {
        id: 'combiningTours',
        title: 'Combining beaches with a round tour',
        body: 'The classic pattern is culture and hills first (Sigiriya, Kandy, Ella), then drop to the coast for two or three beach nights before the airport. Colombo is close to the west coast and Mattala serves the south. Trying to beach hop both coasts in one week usually costs more driving time than beach time.\n\nA private driver lets you shift the beach finale if weather turns, and swapping Unawatuna for Negombo near the airport is a common rainy season adjustment without missing your flight.',
      },
      {
        id: 'choosingBase',
        title: 'Choosing your beach base and expectations',
        body: 'Pick one coast for your dates, not the “best beach on Instagram.” Luxury villas in Tangalle and Weligama offer space and surf; mid range guesthouses in Mirissa and Unawatuna suit most round tour endings. East coast stays need more lead time for logistics but reward surfers and snorkellers in the right months.\n\nPlastic pollution and seasonal seaweed appear on any coast; manage expectations and focus on water quality, access and how the beach fits your wider itinerary rather than a single perfect photo.',
      },
    ],
    faq: [
      {
        q: 'Which is the best beach in Sri Lanka?',
        a: 'It depends on the month: west and south coasts are best December to March; east coast (Arugam Bay, Trincomalee) shines April to October. There is no single winner year round.',
      },
      {
        q: 'Is it safe to swim in Sri Lanka?',
        a: 'Many bays are safe in calm season when flags allow swimming, but rips exist and lifeguard cover is limited. Follow local advice, avoid red flag days and do not swim alone at remote beaches.',
      },
      {
        q: 'When is Arugam Bay in season?',
        a: 'Roughly April to October for surf and dry east coast weather. Outside that window the southwest coast or Trincomalee’s shoulder months may be better choices.',
      },
      {
        q: 'Can I visit beaches and cultural sites in one week?',
        a: 'Yes, most private round tours finish with two or three nights on the coast after Sigiriya, Kandy and Ella. One coast per trip keeps driving realistic.',
      },
      {
        q: 'Is Mirissa or Unawatuna better?',
        a: 'Mirissa suits whale season and a quieter bay feel; Unawatuna is closer to Galle Fort with sheltered swimming but more crowded in peak months. Both work December to March.',
      },
      {
        q: 'How do I book a Sri Lanka tour that ends on the beach?',
        a: 'Tell us your travel month and we place beach nights on the coast that is dry in your dates. You book directly with our local team and receive a free quote with the driver, hotels and beach stay included.',
      },
    ],
    ctaTitle: 'End your tour on the right coast',
    ctaBody: 'Share your travel month and pace and we will place beach nights where the weather and seas actually cooperate, built into a private chauffeur itinerary. Book direct with our local team: free quote, English speaking chauffeur guide, no middlemen.',
    ctaLabel: 'Get a free quote',
    relatedTours: [
      { pageId: 'tour5', label: '5 Day Sri Lanka Tour' },
      { pageId: 'tour7', label: '7 Day Sri Lanka Private Tour' },
      { pageId: 'galleDay', label: 'Galle Day Tour' },
      { pageId: 'tours', label: 'All Sri Lanka private tour packages' },
    ],
    relatedDestinations: [
      { pageId: 'destGalle', label: 'Galle' },
      { pageId: 'destMirissa', label: 'Mirissa' },
      { pageId: 'destHiriketiya', label: 'Hiriketiya' },
    ],
    relatedGuides: [
      { pageId: 'guideBestTime', label: 'Best Time to Visit Sri Lanka' },
      { pageId: 'guideSafety', label: 'Sri Lanka Safety Guide' },
      { pageId: 'guidePrivateDriver', label: 'Private Driver Guide' },
      { pageId: 'guidePrivateDriver', label: 'Private driver guide' },
    ],
  },

  de: {
    h1: 'Sri Lanka Strände: Beste Zeit, schönste Buchten und sicher baden',
    lead: 'Wegen der zwei Monsune wechselt der beste Strand im Lauf des Jahres die Küste. Dezembersonne in Unawatuna bedeutet nicht dieselben Bedingungen in der Arugam Bay. Wählen Sie Ihre Strandtage passend zur Jahreszeit und kennen Sie die Strömungen, dann verbinden Sie eine Woche Kultur und Hochland mit wirklich gutem Baden.',
    heroAlt: 'Sandstrand mit Palmen an der Küste von Sri Lanka',
    sections: [
      {
        title: 'West und Südküste gegen die Ostküste nach Jahreszeit',
        body: 'Von etwa Dezember bis März sind die West und Südküste (Bentota, Hikkaduwa, Unawatuna, Mirissa) im trockenen Fenster mit guten Badebedingungen, mit ruhigen Vormittagen, belebten Resorts und den höchsten Hotelpreisen des Jahres. Von April bis November liegt der Vorteil im Osten. Nilaveli und Uppuveli bei Trincomalee und der Surfort Arugam Bay bleiben trockener, während der Südwestmonsun Galle und Colombo trifft.\n\nEin Strandfinale an der Südküste im Juli zu erzwingen bringt oft Regen und raue See. Eine flexible Route führt Sie zu der Küste, die gerade ihre Sonnenzeit hat.',
      },
      {
        title: 'Mirissa, Hiriketiya, Unawatuna, Bentota und der Südwesten',
        body: 'Mirissa verbindet Walbeobachtung (November bis April) mit einer geschwungenen Bucht und einer entspannten Restaurantmeile, beliebt, aber weniger hektisch als manche Strände in Thailand. Hiriketiya weiter östlich ist eine kompakte Hufeisenbucht zum Surfen mit Cafés. Sie passt zu Reisenden, die ein kleineres, ruhigeres Ende als in Mirissa suchen. Unawatuna bietet geschütztes Baden nahe dem Galle Fort, auch wenn Erosion und Andrang in der Hochsaison den Charakter der Bucht über die Jahre verändert haben. Bentota eignet sich für Familien, die breiten Sand und Resort Infrastruktur mit guter Anbindung an Colombo wollen.\n\nHikkaduwa zieht Surfer und Schnorchler am Riff an, das Nachtleben ist lebhafter als in Mirissa. Keiner dieser Orte ist ein abgelegener Wildnisstrand. Es sind gut erschlossene Basen am Ende einer Rundreise.',
      },
      {
        title: 'Arugam Bay, Trincomalee und der Osten',
        body: 'Die Arugam Bay ist von etwa April bis Oktober die Surfhauptstadt Sri Lankas, mit entspanntem Dorfflair und langen Rechtswellen. Sie liegt weit vom Kulturdreieck entfernt und passt am besten, wenn die Ostküste trocken ist. Wer sie in eine übliche Winterreise an die Südküste presst, hat lange Fahrten und oft nasses Wetter.\n\nTrincomalee (Nilaveli, Uppuveli) bietet hellen Sand, Schnorcheln an der Pigeon Island in der Saison und ein ruhigeres Tempo als der Süden. Der Nordostmonsun kann ab November kräftigen Regen bringen. Prüfen Sie die Vorhersage, bevor Sie sich auf einen reinen Urlaub an der Ostküste festlegen.',
      },
      {
        title: 'Sicher baden: Strömungen, Flaggen und Regeln',
        body: 'Viele Strände in Sri Lanka haben keine Rettungsschwimmer. Rote Flaggen bedeuten: nicht ins Wasser, ohne Ausnahme. In offenen Buchten gibt es häufig Rippströmungen. Wenn Sie aufs Meer hinausgezogen werden, schwimmen Sie parallel zum Ufer, bis Sie aus der Strömung sind, und dann schräg zurück. Kämpfen Sie nicht gegen die Strömung, indem Sie geradeaus zum Strand schwimmen.\n\nFelsbecken und ruhige Vormittage sind sicherer als die Brandung am Nachmittag, wenn der Wind auffrischt. Alkohol und Baden passen nicht zusammen, ebenso wenig Baden nach Einbruch der Dunkelheit, wenn Sicht und Bootsverkehr schwieriger werden. Fragen Sie Ihr Hotel, welcher Abschnitt der Bucht an diesem Tag am sichersten ist.',
      },
      {
        title: 'Strände mit einer Rundreise verbinden',
        body: 'Das klassische Muster: erst Kultur und Hochland (Sigiriya, Kandy, Ella), dann runter an die Küste für zwei oder drei Strandnächte vor dem Flughafen. Colombo liegt nah an der Westküste, und Mattala bedient den Süden. Wer in einer Woche beide Küsten abklappern will, verliert meist mehr Zeit im Auto als am Strand.\n\nEin privater Fahrer verschiebt das Strandfinale, wenn das Wetter umschlägt. Unawatuna gegen Negombo in Flughafennähe zu tauschen ist in der Regenzeit eine gängige Anpassung, ohne den Flug zu gefährden.',
      },
      {
        title: 'Strandbasis wählen und Erwartungen klären',
        body: 'Wählen Sie für Ihre Reisedaten eine Küste und nicht den „besten Strand auf Instagram“. Luxusvillen in Tangalle und Weligama bieten Platz und Wellen. Gästehäuser der mittleren Klasse in Mirissa und Unawatuna passen zu den meisten Rundreisen als Abschluss. Aufenthalte an der Ostküste brauchen mehr Vorlauf für die Logistik, belohnen Surfer und Schnorchler aber in den richtigen Monaten.\n\nPlastikmüll und saisonale Algen gibt es an jeder Küste. Haben Sie realistische Erwartungen und achten Sie auf Wasserqualität, Zugang und darauf, wie der Strand zu Ihrer Gesamtreise passt, nicht auf ein einziges perfektes Foto.',
      },
    ],
    faq: [
      {
        q: 'Welcher ist der beste Strand in Sri Lanka?',
        a: 'Das hängt vom Monat ab. Die West und Südküste sind von Dezember bis März am besten, die Ostküste (Arugam Bay, Trincomalee) glänzt von April bis Oktober. Einen Sieger für das ganze Jahr gibt es nicht.',
      },
      {
        q: 'Ist Baden in Sri Lanka sicher?',
        a: 'Viele Buchten sind in der ruhigen Saison sicher, wenn die Flaggen Baden erlauben. Es gibt aber Strömungen, und Rettungsschwimmer sind selten. Folgen Sie dem Rat vor Ort, meiden Sie Tage mit roter Flagge und schwimmen Sie an abgelegenen Stränden nicht allein.',
      },
      {
        q: 'Wann ist in der Arugam Bay Saison?',
        a: 'Etwa von April bis Oktober für Surfen und trockenes Wetter an der Ostküste. Außerhalb dieses Fensters sind die Südwestküste oder Trincomalee in den Randmonaten oft die bessere Wahl.',
      },
      {
        q: 'Kann ich Strände und Kulturstätten in einer Woche verbinden?',
        a: 'Ja. Die meisten privaten Rundreisen enden mit zwei oder drei Nächten an der Küste nach Sigiriya, Kandy und Ella. Eine Küste pro Reise hält die Fahrzeiten realistisch.',
      },
      {
        q: 'Ist Mirissa oder Unawatuna besser?',
        a: 'Mirissa passt zur Walsaison und bietet eine ruhigere Bucht. Unawatuna liegt näher am Galle Fort und hat geschütztes Wasser, ist in der Hochsaison aber voller. Beide funktionieren von Dezember bis März.',
      },
      {
        q: 'Wie buche ich eine Sri Lanka Rundreise, die am Strand endet?',
        a: 'Nennen Sie uns Ihren Reisemonat, und wir legen die Strandnächte an die Küste, die in Ihrem Zeitraum trocken ist. Sie buchen direkt bei unserem lokalen Team und erhalten ein kostenloses Angebot mit Fahrer, Hotels und Strandaufenthalt.',
      },
    ],
    ctaTitle: 'Beenden Sie die Rundreise an der richtigen Küste',
    ctaBody: 'Nennen Sie uns Reisemonat und Tempo, und wir legen die Strandnächte dorthin, wo Wetter und Meer wirklich mitspielen, eingebaut in eine private Rundreise mit Fahrer. Buchen Sie direkt bei unserem lokalen Team: kostenloses Angebot, Fahrer und Guide in einem, keine Zwischenhändler.',
    ctaLabel: 'Kostenloses Angebot anfordern',
    relatedTours: [
      { pageId: 'tour5', label: '5 Tage Sri Lanka Rundreise' },
      { pageId: 'tour7', label: '7 Tage Sri Lanka Rundreise' },
      { pageId: 'galleDay', label: 'Galle Tagestour' },
      { pageId: 'tours', label: 'Alle privaten Sri Lanka Rundreisen' },
    ],
    relatedDestinations: [
      { pageId: 'destGalle', label: 'Galle' },
      { pageId: 'destMirissa', label: 'Mirissa' },
      { pageId: 'destHiriketiya', label: 'Hiriketiya' },
    ],
    relatedGuides: [
      { pageId: 'guideBestTime', label: 'Beste Reisezeit für Sri Lanka' },
      { pageId: 'guideSafety', label: 'Ist Sri Lanka sicher?' },
      { pageId: 'guidePrivateDriver', label: 'Privater Fahrer in Sri Lanka' },
    ],
  },

  fr: {
    h1: 'Plages du Sri Lanka : saisons, meilleures baies et baignade en sécurité',
    lead: 'Avec deux moussons, la meilleure plage change de côte au fil de l’année : le soleil de décembre à Unawatuna ne garantit pas les mêmes conditions à Arugam Bay. Accordez vos journées de plage à la saison, comprenez les courants d’arrachement, et vous pourrez combiner une semaine de culture et de hautes terres avec de vraies belles baignades.',
    heroAlt: 'Plage de sable doré bordée de palmiers sur la côte sud du Sri Lanka',
    sections: [
      {
        title: 'Saisons de la côte ouest et sud face à la côte est',
        body: 'De décembre à mars environ, les côtes ouest et sud (Bentota, Hikkaduwa, Unawatuna, Mirissa) sont dans leur fenêtre sèche et propice à la baignade, avec des matins calmes, des hôtels animés et les tarifs les plus élevés de l’année. D’avril à novembre, l’avantage passe à l’est : les plages de Nilaveli et d’Uppuveli à Trincomalee et la ville de surf d’Arugam Bay restent plus sèches pendant que la mousson du sud ouest frappe Galle et Colombo.\n\nVouloir terminer sur une plage de la côte sud en juillet signifie souvent pluie et mer agitée. Un itinéraire flexible vous envoie sur la côte qui profite du soleil à ce moment là.',
      },
      {
        title: 'Mirissa, Hiriketiya, Unawatuna, Bentota et le sud ouest',
        body: 'Mirissa associe l’observation des baleines (de novembre à avril) à une baie en arc de cercle et une rue de restaurants détendue, populaire mais moins agitée que certaines plages de Thaïlande. Hiriketiya, plus à l’est, est une petite baie de surf en fer à cheval avec des cafés. Elle convient à ceux qui veulent une fin de voyage plus calme que Mirissa. Unawatuna offre une baignade abritée près de Galle Fort, même si l’érosion et la foule en haute saison ont changé le caractère de la baie au fil des ans. Bentota convient aux familles qui veulent une large plage de sable et des infrastructures hôtelières, avec un accès facile depuis Colombo.\n\nHikkaduwa attire surfeurs et amateurs de snorkeling sur le récif, avec une vie nocturne plus animée qu’à Mirissa. Aucune de ces plages n’est un coin sauvage isolé. Ce sont des bases bien desservies pour la fin d’un circuit.',
      },
      {
        title: 'Arugam Bay, Trincomalee et la côte est',
        body: 'Arugam Bay est la capitale du surf au Sri Lanka d’avril à octobre environ, avec une ambiance de village décontractée et de longues vagues vers la droite. Elle est loin du Triangle culturel et fonctionne mieux quand la côte est est sèche. L’imposer dans un voyage classique d’hiver sur la côte sud signifie de longs trajets et souvent du mauvais temps.\n\nTrincomalee (Nilaveli, Uppuveli) offre un sable clair, du snorkeling à Pigeon Island en saison et un rythme plus calme que le sud. La mousson du nord est peut apporter de fortes pluies dès novembre : consultez les prévisions avant de réserver des vacances uniquement sur la côte est.',
      },
      {
        title: 'Sécurité en baignade, courants et drapeaux',
        body: 'De nombreuses plages du Sri Lanka n’ont pas de maîtres nageurs. Un drapeau rouge signifie ne pas se baigner, sans exception. Les courants d’arrachement sont fréquents dans les baies ouvertes. Si vous êtes entraîné vers le large, nagez parallèlement à la plage jusqu’à sortir du courant, puis revenez en biais. Ne luttez pas contre un courant en nageant droit vers la plage.\n\nLes piscines naturelles et les matins calmes sont plus sûrs que les vagues de l’après midi quand le vent se lève. L’alcool et la baignade ne vont pas ensemble, pas plus que la baignade après la tombée de la nuit, quand la visibilité baisse et que le trafic de bateaux augmente. Demandez à votre hôtel quelle partie de la baie est la plus sûre ce jour là.',
      },
      {
        title: 'Combiner plages et circuit culturel',
        body: 'Le schéma classique consiste à commencer par la culture et les hautes terres (Sigiriya, Kandy, Ella), puis à descendre sur la côte pour deux ou trois nuits de plage avant l’aéroport. Colombo est proche de la côte ouest, et Mattala dessert le sud. Vouloir enchaîner les plages des deux côtes en une semaine coûte généralement plus de temps de route que de temps de plage.\n\nUn chauffeur privé vous permet de déplacer la fin de plage si le temps tourne. Remplacer Unawatuna par Negombo, près de l’aéroport, est un ajustement courant en saison des pluies, sans manquer votre vol.',
      },
      {
        title: 'Choisir sa base de plage et ses attentes',
        body: 'Choisissez une seule côte pour vos dates, pas la plage la plus photographiée sur Instagram. Les villas de luxe de Tangalle et de Weligama offrent de l’espace et du surf. Les maisons d’hôtes de gamme moyenne à Mirissa et Unawatuna conviennent à la plupart des fins de circuit. Les séjours sur la côte est demandent plus de préparation logistique, mais récompensent surfeurs et amateurs de snorkeling aux bons mois.\n\nLa pollution plastique et les algues saisonnières existent sur toutes les côtes. Gardez des attentes réalistes et regardez la qualité de l’eau, l’accès et la place de la plage dans l’ensemble de votre itinéraire plutôt que la photo parfaite.',
      },
    ],
    faq: [
      {
        q: 'Quelle est la meilleure plage du Sri Lanka ?',
        a: 'Cela dépend du mois : les côtes ouest et sud sont les meilleures de décembre à mars, la côte est (Arugam Bay, Trincomalee) brille d’avril à octobre. Il n’y a pas de gagnante toute l’année.',
      },
      {
        q: 'Peut on se baigner en sécurité au Sri Lanka ?',
        a: 'De nombreuses baies sont sûres en saison calme quand les drapeaux autorisent la baignade, mais les courants existent et les maîtres nageurs sont peu nombreux. Suivez les conseils locaux, évitez les jours de drapeau rouge et ne vous baignez pas seul sur les plages isolées.',
      },
      {
        q: 'Quand est la saison à Arugam Bay ?',
        a: 'D’avril à octobre environ pour le surf et le temps sec sur la côte est. En dehors de cette période, la côte sud ouest ou Trincomalee en intersaison peuvent être de meilleurs choix.',
      },
      {
        q: 'Peut on visiter plages et sites culturels en une semaine ?',
        a: 'Oui, la plupart des circuits privés se terminent par deux ou trois nuits sur la côte après Sigiriya, Kandy et Ella. Une seule côte par voyage garde les trajets réalistes.',
      },
      {
        q: 'Mirissa ou Unawatuna, laquelle choisir ?',
        a: 'Mirissa convient à la saison des baleines et à une ambiance de baie plus calme. Unawatuna est plus proche de Galle Fort avec une baignade abritée, mais plus fréquentée en haute saison. Les deux fonctionnent de décembre à mars.',
      },
      {
        q: 'Comment réserver un circuit au Sri Lanka qui se termine à la plage ?',
        a: 'Indiquez votre mois de voyage et nous plaçons les nuits de plage sur la côte qui est sèche à vos dates. Vous réservez en direct avec notre équipe locale et recevez un devis gratuit avec chauffeur, hôtels et séjour balnéaire inclus.',
      },
    ],
    ctaTitle: 'Terminez votre circuit sur la bonne côte',
    ctaBody: 'Indiquez votre mois de voyage et votre rythme : nous plaçons les nuits de plage là où le temps et la mer coopèrent vraiment, dans un itinéraire privé avec chauffeur. Réservez en direct avec notre équipe locale : devis gratuit, chauffeur guide anglophone, sans intermédiaire.',
    ctaLabel: 'Demander un devis gratuit',
    relatedTours: [
      { pageId: 'tour5', label: 'Circuit de 5 jours au Sri Lanka' },
      { pageId: 'tour7', label: 'Circuit de 7 jours au Sri Lanka' },
      { pageId: 'galleDay', label: 'Excursion d’une journée à Galle' },
      { pageId: 'tours', label: 'Tous nos circuits privés au Sri Lanka' },
    ],
    relatedDestinations: [
      { pageId: 'destGalle', label: 'Galle' },
      { pageId: 'destMirissa', label: 'Mirissa' },
      { pageId: 'destHiriketiya', label: 'Hiriketiya' },
    ],
    relatedGuides: [
      { pageId: 'guideBestTime', label: 'Quand partir au Sri Lanka' },
      { pageId: 'guideSafety', label: 'Sécurité au Sri Lanka' },
      { pageId: 'guidePrivateDriver', label: 'Chauffeur privé au Sri Lanka' },
    ],
  },

  it: {
    h1: 'Spiagge dello Sri Lanka: stagioni, baie migliori e bagno in sicurezza',
    lead: 'Con due monsoni, la spiaggia migliore cambia costa durante l’anno: il sole di dicembre a Unawatuna non garantisce le stesse condizioni ad Arugam Bay. Abbinate i giorni di mare alla stagione, capite le correnti di risacca e potrete unire una settimana di cultura e altopiani con bagni davvero belli.',
    heroAlt: 'Spiaggia di sabbia dorata con palme sulla costa sud dello Sri Lanka',
    sections: [
      {
        title: 'Stagioni di costa ovest e sud rispetto alla costa est',
        body: 'Da dicembre a marzo circa, le coste ovest e sud (Bentota, Hikkaduwa, Unawatuna, Mirissa) sono nella loro finestra secca e adatta al bagno, con mattine calme, resort affollati e le tariffe più alte dell’anno. Da aprile a novembre il vantaggio passa all’est: le spiagge di Nilaveli e Uppuveli a Trincomalee e la località di surf Arugam Bay restano più asciutte mentre il monsone di sud ovest colpisce Galle e Colombo.\n\nVoler chiudere con una spiaggia della costa sud a luglio significa spesso pioggia e mare mosso. Un itinerario flessibile vi manda sulla costa che in quel momento ha il sole.',
      },
      {
        title: 'Mirissa, Hiriketiya, Unawatuna, Bentota e il sud ovest',
        body: 'Mirissa unisce l’avvistamento delle balene (da novembre ad aprile) a una baia curva e a una via di ristoranti rilassata, popolare ma meno frenetica di certe spiagge thailandesi. Hiriketiya, più a est, è una piccola baia a ferro di cavallo per il surf con caffè. Adatta a chi vuole un finale più piccolo e tranquillo di Mirissa. Unawatuna offre un bagno riparato vicino a Galle Fort, anche se erosione e folla in alta stagione hanno cambiato il carattere della baia negli anni. Bentota è adatta alle famiglie che vogliono spiaggia ampia e strutture da resort con accesso facile da Colombo.\n\nHikkaduwa attira surfisti e appassionati di snorkeling sulla barriera, con una vita notturna più vivace di Mirissa. Nessuna di queste è una spiaggia selvaggia e isolata. Sono basi ben servite per la fine di un tour.',
      },
      {
        title: 'Arugam Bay, Trincomalee e la costa est',
        body: 'Arugam Bay è la capitale del surf dello Sri Lanka da aprile a ottobre circa, con atmosfera da villaggio rilassato e lunghe onde da destra. È lontana dal Triangolo Culturale e funziona meglio quando la costa est è asciutta. Inserirla in un classico viaggio invernale sulla costa sud significa lunghi trasferimenti e spesso brutto tempo.\n\nTrincomalee (Nilaveli, Uppuveli) offre sabbia chiara, snorkeling a Pigeon Island in stagione e un ritmo più calmo del sud. Il monsone di nord est può portare forti piogge da novembre: controllate le previsioni prima di prenotare una vacanza solo sulla costa est.',
      },
      {
        title: 'Sicurezza in acqua, correnti e bandiere',
        body: 'Molte spiagge dello Sri Lanka non hanno bagnini. Bandiera rossa significa non fare il bagno, senza eccezioni. Le correnti di risacca sono comuni nelle baie aperte. Se vi trascina al largo, nuotate parallelamente alla riva finché siete fuori dalla corrente, poi rientrate in diagonale. Non lottate contro la corrente nuotando dritti verso la spiaggia.\n\nPiscine naturali e mattine calme sono più sicure delle onde del pomeriggio quando si alza il vento. Alcol e nuoto non vanno insieme, e nemmeno il bagno dopo il tramonto, quando calano la visibilità e aumenta il traffico di barche. Chiedete al vostro hotel quale tratto della baia è più sicuro quel giorno.',
      },
      {
        title: 'Unire spiagge e tour culturale',
        body: 'Lo schema classico prevede prima cultura e altopiani (Sigiriya, Kandy, Ella), poi la discesa verso la costa per due o tre notti di mare prima dell’aeroporto. Colombo è vicina alla costa ovest e Mattala serve il sud. Voler saltare tra le spiagge di entrambe le coste in una settimana costa di solito più tempo di strada che di spiaggia.\n\nUn autista privato permette di spostare il finale al mare se il tempo cambia. Sostituire Unawatuna con Negombo, vicino all’aeroporto, è un aggiustamento frequente nella stagione delle piogge, senza perdere il volo.',
      },
      {
        title: 'Scegliere la base al mare e le aspettative',
        body: 'Scegliete una sola costa per le vostre date, non la spiaggia più fotografata su Instagram. Le ville di lusso a Tangalle e Weligama offrono spazio e surf. Le guesthouse di fascia media a Mirissa e Unawatuna vanno bene per la maggior parte dei finali di tour. I soggiorni sulla costa est richiedono più preparazione logistica, ma premiano surfisti e appassionati di snorkeling nei mesi giusti.\n\nInquinamento da plastica e alghe stagionali esistono su ogni costa. Mantenete aspettative realistiche e guardate qualità dell’acqua, accesso e come la spiaggia si inserisce nell’itinerario, più che la foto perfetta.',
      },
    ],
    faq: [
      {
        q: 'Qual è la spiaggia migliore dello Sri Lanka?',
        a: 'Dipende dal mese: le coste ovest e sud sono migliori da dicembre a marzo, la costa est (Arugam Bay, Trincomalee) brilla da aprile a ottobre. Non c’è una vincitrice per tutto l’anno.',
      },
      {
        q: 'È sicuro fare il bagno in Sri Lanka?',
        a: 'Molte baie sono sicure nella stagione calma quando le bandiere lo permettono, ma le correnti esistono e i bagnini sono pochi. Seguite i consigli locali, evitate i giorni di bandiera rossa e non nuotate da soli nelle spiagge isolate.',
      },
      {
        q: 'Quando è la stagione di Arugam Bay?',
        a: 'Da aprile a ottobre circa per il surf e il tempo asciutto sulla costa est. Fuori da questa finestra, la costa sud ovest o Trincomalee nella bassa stagione possono essere scelte migliori.',
      },
      {
        q: 'Si possono visitare spiagge e siti culturali in una settimana?',
        a: 'Sì, la maggior parte dei tour privati termina con due o tre notti sulla costa dopo Sigiriya, Kandy e Ella. Una sola costa per viaggio mantiene realistici i tempi di guida.',
      },
      {
        q: 'Meglio Mirissa o Unawatuna?',
        a: 'Mirissa è adatta alla stagione delle balene e a una baia più tranquilla. Unawatuna è più vicina a Galle Fort con bagno riparato, ma più affollata in alta stagione. Funzionano entrambe da dicembre a marzo.',
      },
      {
        q: 'Come prenoto un tour in Sri Lanka che finisce al mare?',
        a: 'Indicateci il mese di viaggio e collochiamo le notti al mare sulla costa asciutta nelle vostre date. Prenotate direttamente con il nostro team locale e ricevete un preventivo gratuito con autista, hotel e soggiorno al mare inclusi.',
      },
    ],
    ctaTitle: 'Finite il tour sulla costa giusta',
    ctaBody: 'Indicateci il mese di viaggio e il ritmo: collochiamo le notti al mare dove tempo e onde collaborano davvero, dentro un itinerario privato con autista. Prenotate direttamente con il nostro team locale: preventivo gratuito, autista guida che parla inglese, nessun intermediario.',
    ctaLabel: 'Richiedi un preventivo gratuito',
    relatedTours: [
      { pageId: 'tour5', label: 'Tour di 5 giorni in Sri Lanka' },
      { pageId: 'tour7', label: 'Tour di 7 giorni in Sri Lanka' },
      { pageId: 'galleDay', label: 'Escursione di un giorno a Galle' },
      { pageId: 'tours', label: 'Tutti i tour privati in Sri Lanka' },
    ],
    relatedDestinations: [
      { pageId: 'destGalle', label: 'Galle' },
      { pageId: 'destMirissa', label: 'Mirissa' },
      { pageId: 'destHiriketiya', label: 'Hiriketiya' },
    ],
    relatedGuides: [
      { pageId: 'guideBestTime', label: 'Quando andare in Sri Lanka' },
      { pageId: 'guideSafety', label: 'Sicurezza in Sri Lanka' },
      { pageId: 'guidePrivateDriver', label: 'Autista privato in Sri Lanka' },
    ],
  },

  es: {
    h1: 'Playas de Sri Lanka: temporadas, mejores bahías y baño seguro',
    lead: 'Con dos monzones, la mejor playa cambia de costa a lo largo del año: el sol de diciembre en Unawatuna no garantiza las mismas condiciones en Arugam Bay. Si ajustas los días de playa a la temporada y entiendes las corrientes de resaca, puedes combinar una semana de cultura y tierras altas con baños realmente buenos.',
    heroAlt: 'Playa de arena dorada con palmeras en la costa sur de Sri Lanka',
    sections: [
      {
        title: 'Temporadas de la costa oeste y sur frente a la costa este',
        body: 'De diciembre a marzo aproximadamente, las costas oeste y sur (Bentota, Hikkaduwa, Unawatuna, Mirissa) están en su ventana seca y apta para el baño, con mañanas tranquilas, resorts llenos y las tarifas más altas del año. De abril a noviembre la ventaja pasa al este: las playas de Nilaveli y Uppuveli en Trincomalee y el enclave de surf de Arugam Bay se mantienen más secas mientras el monzón del suroeste golpea Galle y Colombo.\n\nQuerer cerrar el viaje en una playa de la costa sur en julio suele significar lluvia y mar agitado. Un itinerario flexible te lleva a la costa que en ese momento tiene sol.',
      },
      {
        title: 'Mirissa, Hiriketiya, Unawatuna, Bentota y el suroeste',
        body: 'Mirissa combina el avistamiento de ballenas (de noviembre a abril) con una bahía curva y una calle de restaurantes relajada, popular pero menos frenética que algunas playas tailandesas. Hiriketiya, más al este, es una pequeña bahía en herradura para el surf con cafeterías. Encaja con quien busca un final más pequeño y tranquilo que Mirissa. Unawatuna ofrece un baño resguardado cerca de Galle Fort, aunque la erosión y la multitud en temporada alta han cambiado el carácter de la bahía con los años. Bentota va bien para familias que quieren playa amplia e instalaciones de resort con fácil acceso desde Colombo.\n\nHikkaduwa atrae a surfistas y aficionados al snorkel en el arrecife, con una vida nocturna más animada que Mirissa. Ninguna de ellas es una playa salvaje y aislada. Son bases bien equipadas para el final de un tour.',
      },
      {
        title: 'Arugam Bay, Trincomalee y la costa este',
        body: 'Arugam Bay es la capital del surf de Sri Lanka de abril a octubre aproximadamente, con ambiente de pueblo relajado y largas olas de derecha. Queda lejos del Triángulo Cultural y funciona mejor cuando la costa este está seca. Incluirla en un clásico viaje de invierno por la costa sur supone largos traslados y a menudo mal tiempo.\n\nTrincomalee (Nilaveli, Uppuveli) ofrece arena clara, snorkel en Pigeon Island en temporada y un ritmo más calmado que el sur. El monzón del noreste puede traer fuertes lluvias desde noviembre: consulta la previsión antes de reservar unas vacaciones solo en la costa este.',
      },
      {
        title: 'Seguridad en el agua, corrientes y banderas',
        body: 'Muchas playas de Sri Lanka no tienen socorristas. Bandera roja significa no bañarse, sin excepciones. Las corrientes de resaca son comunes en las bahías abiertas. Si te arrastra mar adentro, nada en paralelo a la orilla hasta salir de la corriente y luego vuelve en diagonal. No luches contra la corriente nadando directo hacia la playa.\n\nLas piscinas naturales y las mañanas tranquilas son más seguras que las olas de la tarde, cuando sube el viento. El alcohol y el baño no combinan, ni tampoco bañarse después del atardecer, cuando baja la visibilidad y aumenta el tráfico de barcas. Pregunta en tu hotel qué tramo de la bahía es más seguro ese día.',
      },
      {
        title: 'Combinar playas y tour cultural',
        body: 'El esquema clásico es primero cultura y tierras altas (Sigiriya, Kandy, Ella), luego el descenso a la costa para dos o tres noches de mar antes del aeropuerto. Colombo está cerca de la costa oeste y Mattala sirve al sur. Querer saltar entre las playas de ambas costas en una semana cuesta normalmente más tiempo de carretera que de playa.\n\nUn conductor privado permite mover el final de playa si cambia el tiempo. Sustituir Unawatuna por Negombo, cerca del aeropuerto, es un ajuste frecuente en la temporada de lluvias, sin perder el vuelo.',
      },
      {
        title: 'Elegir la base de playa y las expectativas',
        body: 'Elige una sola costa para tus fechas, no la playa más fotografiada de Instagram. Las villas de lujo en Tangalle y Weligama ofrecen espacio y surf. Las guesthouses de gama media en Mirissa y Unawatuna sirven para la mayoría de los finales de tour. Las estancias en la costa este requieren más preparación logística, pero recompensan a surfistas y aficionados al snorkel en los meses adecuados.\n\nLa contaminación por plástico y las algas estacionales existen en todas las costas. Mantén expectativas realistas y fíjate en la calidad del agua, el acceso y cómo encaja la playa en el itinerario, más que en la foto perfecta.',
      },
    ],
    faq: [
      {
        q: '¿Cuál es la mejor playa de Sri Lanka?',
        a: 'Depende del mes: las costas oeste y sur son mejores de diciembre a marzo, y la costa este (Arugam Bay, Trincomalee) brilla de abril a octubre. No hay una ganadora para todo el año.',
      },
      {
        q: '¿Es seguro bañarse en Sri Lanka?',
        a: 'Muchas bahías son seguras en la temporada tranquila cuando las banderas lo permiten, pero existen corrientes y hay pocos socorristas. Sigue los consejos locales, evita los días de bandera roja y no nades solo en playas aisladas.',
      },
      {
        q: '¿Cuándo es la temporada de Arugam Bay?',
        a: 'De abril a octubre aproximadamente para el surf y el tiempo seco en la costa este. Fuera de esa ventana, la costa suroeste o Trincomalee en temporada baja pueden ser mejores opciones.',
      },
      {
        q: '¿Se pueden visitar playas y sitios culturales en una semana?',
        a: 'Sí, la mayoría de los tours privados termina con dos o tres noches en la costa tras Sigiriya, Kandy y Ella. Una sola costa por viaje mantiene realistas los tiempos de conducción.',
      },
      {
        q: '¿Mejor Mirissa o Unawatuna?',
        a: 'Mirissa encaja con la temporada de ballenas y una bahía más tranquila. Unawatuna está más cerca de Galle Fort con baño resguardado, pero está más llena en temporada alta. Ambas funcionan de diciembre a marzo.',
      },
      {
        q: '¿Cómo reservo un tour por Sri Lanka que termine en la playa?',
        a: 'Indícanos el mes de viaje y colocamos las noches de playa en la costa seca para tus fechas. Reserva directamente con nuestro equipo local y recibe un presupuesto gratuito con conductor, hoteles y estancia en la playa incluidos.',
      },
    ],
    ctaTitle: 'Termina el tour en la costa adecuada',
    ctaBody: 'Indícanos el mes de viaje y el ritmo: colocamos las noches de playa donde tiempo y olas colaboran de verdad, dentro de un itinerario privado con conductor. Reserva directamente con nuestro equipo local: presupuesto gratuito, conductor guía que habla inglés, sin intermediarios.',
    ctaLabel: 'Solicita un presupuesto gratuito',
    relatedTours: [
      { pageId: 'tour5', label: 'Tour de 5 días por Sri Lanka' },
      { pageId: 'tour7', label: 'Tour de 7 días por Sri Lanka' },
      { pageId: 'galleDay', label: 'Excursión de un día a Galle' },
      { pageId: 'tours', label: 'Todos los tours privados por Sri Lanka' },
    ],
    relatedDestinations: [
      { pageId: 'destGalle', label: 'Galle' },
      { pageId: 'destMirissa', label: 'Mirissa' },
      { pageId: 'destHiriketiya', label: 'Hiriketiya' },
    ],
    relatedGuides: [
      { pageId: 'guideBestTime', label: 'Cuándo viajar a Sri Lanka' },
      { pageId: 'guideSafety', label: 'Seguridad en Sri Lanka' },
      { pageId: 'guidePrivateDriver', label: 'Conductor privado en Sri Lanka' },
    ],
  },

  pl: {
    h1: 'Plaże na Sri Lance: pory roku, najlepsze zatoki i bezpieczne kąpiele',
    lead: 'Przy dwóch monsunach najlepsza plaża zmienia wybrzeże w ciągu roku: grudniowe słońce w Unawatunie nie gwarantuje tych samych warunków w Arugam Bay. Jeśli dopasujesz dni nad morzem do pory roku i zrozumiesz prądy wsteczne, możesz połączyć tydzień kultury i wyżyn z naprawdę dobrymi kąpielami.',
    heroAlt: 'Plaża ze złotym piaskiem i palmami na południowym wybrzeżu Sri Lanki',
    sections: [
      {
        title: 'Sezony zachodniego i południowego wybrzeża oraz wschodniego',
        body: 'Mniej więcej od grudnia do marca zachodnie i południowe wybrzeże (Bentota, Hikkaduwa, Unawatuna, Mirissa) ma suche okno sprzyjające kąpielom, ze spokojnymi porankami, pełnymi kurortami i najwyższymi cenami w roku. Od kwietnia do listopada przewaga przechodzi na wschód: plaże Nilaveli i Uppuveli koło Trincomalee oraz surfingowa Arugam Bay są wtedy suchsze, podczas gdy monsun południowo zachodni uderza w Galle i Kolombo.\n\nPlanowanie finału na plaży południowego wybrzeża w lipcu często oznacza deszcz i wzburzone morze. Elastyczna trasa kieruje Cię na wybrzeże, które w danym momencie ma słońce.',
      },
      {
        title: 'Mirissa, Hiriketiya, Unawatuna, Bentota i południowy zachód',
        body: 'Mirissa łączy obserwację wielorybów (od listopada do kwietnia) z zakrzywioną zatoką i spokojną ulicą restauracji, popularną, ale mniej gorączkową niż niektóre plaże w Tajlandii. Hiriketiya, dalej na wschód, to mała podkowiasta zatoka dla surferów z kawiarniami. Pasuje do tych, którzy szukają mniejszego i cichszego finału niż Mirissa. Unawatuna oferuje osłonięte kąpiele blisko Fortu Galle, choć erozja i tłumy w wysokim sezonie zmieniły charakter zatoki na przestrzeni lat. Bentota jest dobra dla rodzin, które chcą szerokiej plaży i zaplecza kurortowego z łatwym dojazdem z Kolombo.\n\nHikkaduwa przyciąga surferów i miłośników snorkelingu na rafie, z żywszym życiem nocnym niż Mirissa. Żadna z nich nie jest dziką, odosobnioną plażą. To dobrze obsłużone bazy na zakończenie wycieczki.',
      },
      {
        title: 'Arugam Bay, Trincomalee i wschodnie wybrzeże',
        body: 'Arugam Bay to surfingowa stolica Sri Lanki mniej więcej od kwietnia do października, z luźną atmosferą wioski i długimi falami prawymi. Leży daleko od Trójkąta Kulturowego i sprawdza się najlepiej, gdy wschodnie wybrzeże jest suche. Wpisanie jej w klasyczną zimową podróż południowym wybrzeżem oznacza długie przejazdy i często złą pogodę.\n\nTrincomalee (Nilaveli, Uppuveli) oferuje jasny piasek, snorkeling na Pigeon Island w sezonie i spokojniejsze tempo niż południe. Monsun północno wschodni może przynieść silne deszcze od listopada: sprawdź prognozę, zanim zarezerwujesz wakacje wyłącznie na wschodnim wybrzeżu.',
      },
      {
        title: 'Bezpieczeństwo w wodzie, prądy i flagi',
        body: 'Na wielu plażach Sri Lanki nie ma ratowników. Czerwona flaga oznacza zakaz kąpieli, bez wyjątków. Prądy wsteczne są powszechne w otwartych zatokach. Jeśli porwie Cię na otwarte morze, płyń równolegle do brzegu, aż wyjdziesz z prądu, a potem wracaj ukośnie. Nie walcz z prądem, płynąc prosto w stronę plaży.\n\nNaturalne baseny i spokojne poranki są bezpieczniejsze niż popołudniowe fale, gdy wzmaga się wiatr. Alkohol i pływanie nie idą w parze, podobnie jak kąpiel po zachodzie słońca, gdy spada widoczność i rośnie ruch łodzi. Zapytaj w hotelu, który odcinek zatoki jest danego dnia najbezpieczniejszy.',
      },
      {
        title: 'Łączenie plaż z wycieczką kulturową',
        body: 'Klasyczny schemat to najpierw kultura i wyżyny (Sigiriya, Kandy, Ella), potem zjazd na wybrzeże na dwie lub trzy noce nad morzem przed lotniskiem. Kolombo leży blisko zachodniego wybrzeża, a Mattala obsługuje południe. Skakanie między plażami obu wybrzeży w ciągu tygodnia zwykle kosztuje więcej czasu na drodze niż na plaży.\n\nPrywatny kierowca pozwala przesunąć plażowy finał, jeśli zmieni się pogoda. Zamiana Unawatuny na Negombo, blisko lotniska, to częsta korekta w porze deszczowej, bez ryzyka spóźnienia na lot.',
      },
      {
        title: 'Wybór bazy plażowej i oczekiwania',
        body: 'Wybierz jedno wybrzeże na swoje daty, a nie plażę najczęściej fotografowaną na Instagramie. Luksusowe wille w Tangalle i Weligamie dają przestrzeń i surfing. Pensjonaty średniej klasy w Mirissie i Unawatunie wystarczają na większość finałów wycieczek. Pobyty na wschodnim wybrzeżu wymagają więcej przygotowań logistycznych, ale nagradzają surferów i miłośników snorkelingu w odpowiednich miesiącach.\n\nZanieczyszczenie plastikiem i sezonowe wodorosty występują na każdym wybrzeżu. Miej realistyczne oczekiwania i patrz na jakość wody, dostęp i to, jak plaża wpisuje się w trasę, a nie tylko na idealne zdjęcie.',
      },
    ],
    faq: [
      {
        q: 'Jaka jest najlepsza plaża na Sri Lance?',
        a: 'To zależy od miesiąca: zachodnie i południowe wybrzeże są najlepsze od grudnia do marca, a wschodnie (Arugam Bay, Trincomalee) błyszczy od kwietnia do października. Nie ma jednej zwyciężczyni na cały rok.',
      },
      {
        q: 'Czy kąpiel na Sri Lance jest bezpieczna?',
        a: 'Wiele zatok jest bezpiecznych w spokojnym sezonie, gdy flagi na to pozwalają, ale prądy istnieją, a ratowników jest mało. Stosuj się do lokalnych rad, unikaj dni z czerwoną flagą i nie pływaj sam na odludnych plażach.',
      },
      {
        q: 'Kiedy jest sezon w Arugam Bay?',
        a: 'Mniej więcej od kwietnia do października dla surfingu i suchej pogody na wschodnim wybrzeżu. Poza tym oknem lepszym wyborem mogą być południowo zachodnie wybrzeże lub Trincomalee w niskim sezonie.',
      },
      {
        q: 'Czy w tydzień można zobaczyć plaże i zabytki kultury?',
        a: 'Tak, większość prywatnych wycieczek kończy się dwiema lub trzema nocami na wybrzeżu po Sigiriyi, Kandy i Elli. Jedno wybrzeże na podróż utrzymuje realistyczne czasy jazdy.',
      },
      {
        q: 'Co lepsze, Mirissa czy Unawatuna?',
        a: 'Mirissa pasuje do sezonu wielorybów i spokojniejszej zatoki. Unawatuna jest bliżej Fortu Galle z osłoniętą kąpielą, ale w wysokim sezonie bardziej zatłoczona. Obie sprawdzają się od grudnia do marca.',
      },
      {
        q: 'Jak zarezerwować wycieczkę po Sri Lance, która kończy się nad morzem?',
        a: 'Podaj miesiąc podróży, a umieścimy noce nad morzem na suchym wybrzeżu w Twoich terminach. Rezerwuj bezpośrednio u naszego lokalnego zespołu i otrzymaj bezpłatną wycenę z kierowcą, hotelami i pobytem na plaży.',
      },
    ],
    ctaTitle: 'Zakończ wycieczkę na właściwym wybrzeżu',
    ctaBody: 'Podaj miesiąc podróży i preferowane tempo: umieszczamy noce nad morzem tam, gdzie pogoda i fale naprawdę współpracują, w ramach prywatnej trasy z kierowcą. Rezerwuj bezpośrednio u naszego lokalnego zespołu: bezpłatna wycena, kierowca przewodnik mówiący po angielsku, bez pośredników.',
    ctaLabel: 'Poproś o bezpłatną wycenę',
    relatedTours: [
      { pageId: 'tour5', label: 'Wycieczka 5 dni po Sri Lance' },
      { pageId: 'tour7', label: 'Wycieczka 7 dni po Sri Lance' },
      { pageId: 'galleDay', label: 'Wycieczka jednodniowa do Galle' },
      { pageId: 'tours', label: 'Wszystkie prywatne wycieczki po Sri Lance' },
    ],
    relatedDestinations: [
      { pageId: 'destGalle', label: 'Galle' },
      { pageId: 'destMirissa', label: 'Mirissa' },
      { pageId: 'destHiriketiya', label: 'Hiriketiya' },
    ],
    relatedGuides: [
      { pageId: 'guideBestTime', label: 'Kiedy jechać na Sri Lankę' },
      { pageId: 'guideSafety', label: 'Bezpieczeństwo na Sri Lance' },
      { pageId: 'guidePrivateDriver', label: 'Prywatny kierowca na Sri Lance' },
    ],
  },

  ru: {
    h1: 'Пляжи Шри Ланки: сезоны, лучшие бухты и безопасное купание',
    lead: 'Из за двух муссонов лучший пляж в течение года меняет побережье: декабрьское солнце в Унаватуне не гарантирует тех же условий в Аругам Бэй. Если подобрать дни у моря под сезон и понимать обратные течения, можно соединить неделю культуры и гор с по настоящему хорошим купанием.',
    heroAlt: 'Пляж с золотистым песком и пальмами на южном побережье Шри Ланки',
    sections: [
      {
        title: 'Сезоны западного и южного побережья и восточного',
        body: 'Примерно с декабря по март западное и южное побережье (Бентота, Хиккадува, Унаватуна, Мирисса) попадает в сухое окно, благоприятное для купания, со спокойным утром, заполненными курортами и самыми высокими ценами года. С апреля по ноябрь преимущество переходит к востоку: пляжи Нилавели и Уппувели возле Тринкомали и сёрфинговая Аругам Бэй становятся суше, а юго западный муссон бьёт по Галле и Коломбо.\n\nЕсли запланировать пляжный финал на южном побережье в июле, часто получатся дождь и неспокойное море. Гибкий маршрут направляет вас на то побережье, где в данный момент солнце.',
      },
      {
        title: 'Мирисса, Хиритикия, Унаватуна, Бентота и юго запад',
        body: 'Мирисса сочетает наблюдение за китами (с ноября по апрель) с изогнутой бухтой и спокойной улицей ресторанов, популярна, но менее суетлива, чем некоторые пляжи Таиланда. Хиритикия, дальше на восток, это небольшая подковообразная бухта для сёрферов с кафе. Она подходит тем, кто хочет более маленького и тихого финала, чем Мирисса. Унаватуна предлагает защищённое купание рядом с фортом Галле, хотя эрозия и толпы в высокий сезон со временем изменили характер бухты. Бентота хороша для семей, которым нужен широкий пляж и курортная инфраструктура с лёгкой дорогой из Коломбо.\n\nХиккадува привлекает сёрферов и любителей снорклинга на рифе, с более оживлённой ночной жизнью, чем в Мириссе. Ни один из этих пляжей не дикий и не уединённый. Это хорошо обслуживаемые базы для завершения тура.',
      },
      {
        title: 'Аругам Бэй, Тринкомали и восточное побережье',
        body: 'Аругам Бэй это сёрфинговая столица Шри Ланки примерно с апреля по октябрь, с расслабленной атмосферой деревни и длинными правыми волнами. Она далеко от Культурного треугольника и подходит лучше всего, когда восточное побережье сухое. Если вписать её в классическую зимнюю поездку по южному побережью, получатся длинные переезды и часто плохая погода.\n\nТринкомали (Нилавели, Уппувели) предлагает светлый песок, снорклинг на острове Пиджен в сезон и более спокойный темп, чем юг. Северо восточный муссон может принести сильные дожди с ноября: проверьте прогноз, прежде чем бронировать отпуск только на восточном побережье.',
      },
      {
        title: 'Безопасность в воде, течения и флаги',
        body: 'На многих пляжах Шри Ланки нет спасателей. Красный флаг означает запрет купания, без исключений. Обратные течения обычны в открытых бухтах. Если вас уносит в открытое море, плывите параллельно берегу, пока не выйдете из течения, а затем возвращайтесь по диагонали. Не боритесь с течением, плывя прямо к пляжу.\n\nПриродные бассейны и спокойные утра безопаснее, чем послеполуденные волны, когда усиливается ветер. Алкоголь и плавание несовместимы, как и купание после заката, когда падает видимость и растёт движение лодок. Спросите в отеле, какой участок бухты в этот день самый безопасный.',
      },
      {
        title: 'Как сочетать пляжи с культурным туром',
        body: 'Классическая схема: сначала культура и горы (Сигирия, Канди, Элла), затем спуск на побережье на две или три ночи у моря перед аэропортом. Коломбо лежит рядом с западным побережьем, а Маттала обслуживает юг. Перескакивать между пляжами обоих побережий за неделю обычно значит терять больше времени в дороге, чем на пляже.\n\nЧастный водитель позволяет сдвинуть пляжный финал, если изменится погода. Замена Унаватуны на Негомбо возле аэропорта это частая корректировка в дождливый сезон, без риска опоздать на рейс.',
      },
      {
        title: 'Как выбрать пляжную базу и чего ожидать',
        body: 'Выбирайте одно побережье под свои даты, а не пляж, который чаще всего фотографируют для Инстаграма. Роскошные виллы в Тангалле и Велигаме дают простор и сёрфинг. Гостевые дома среднего класса в Мириссе и Унаватуне подходят для большинства финалов поездок. Остановки на восточном побережье требуют больше организации, но вознаграждают сёрферов и любителей снорклинга в нужные месяцы.\n\nЗагрязнение пластиком и сезонные водоросли встречаются на любом побережье. Сохраняйте реалистичные ожидания и смотрите на качество воды, доступность и то, как пляж вписывается в маршрут, а не только на идеальное фото.',
      },
    ],
    faq: [
      {
        q: 'Какой самый лучший пляж на Шри Ланке?',
        a: 'Зависит от месяца: западное и южное побережья лучше всего с декабря по март, а восточное (Аругам Бэй, Тринкомали) блистает с апреля по октябрь. Одного победителя на весь год нет.',
      },
      {
        q: 'Безопасно ли купаться на Шри Ланке?',
        a: 'Многие бухты безопасны в спокойный сезон, когда флаги это позволяют, но течения существуют, а спасателей мало. Следуйте местным советам, избегайте дней с красным флагом и не плавайте в одиночку на безлюдных пляжах.',
      },
      {
        q: 'Когда сезон в Аругам Бэй?',
        a: 'Примерно с апреля по октябрь для сёрфинга и сухой погоды на восточном побережье. Вне этого окна лучшим выбором могут стать юго западное побережье или Тринкомали в низкий сезон.',
      },
      {
        q: 'Можно ли за неделю увидеть и пляжи, и культурные достопримечательности?',
        a: 'Да, большинство частных туров заканчивается двумя или тремя ночами на побережье после Сигирии, Канди и Эллы. Одно побережье за поездку сохраняет реалистичное время в пути.',
      },
      {
        q: 'Что лучше: Мирисса или Унаватуна?',
        a: 'Мирисса подходит для сезона китов и более спокойной бухты. Унаватуна ближе к форту Галле с защищённым купанием, но в высокий сезон более людная. Обе хороши с декабря по март.',
      },
      {
        q: 'Как забронировать тур по Шри Ланке, который заканчивается у моря?',
        a: 'Укажите месяц поездки, и мы разместим ночи у моря на сухом побережье в ваши даты. Бронируйте напрямую у нашей местной команды и получите бесплатный расчёт с водителем, отелями и пляжным отдыхом.',
      },
    ],
    ctaTitle: 'Завершите тур на правильном побережье',
    ctaBody: 'Укажите месяц поездки и предпочитаемый темп: мы разместим ночи у моря там, где погода и волны действительно подходят, в рамках частного маршрута с водителем. Бронируйте напрямую у нашей местной команды: бесплатный расчёт, водитель гид говорит по английски, без посредников.',
    ctaLabel: 'Получить бесплатный расчёт',
    relatedTours: [
      { pageId: 'tour5', label: '5 дневный частный тур' },
      { pageId: 'tour7', label: '7 дневный частный тур' },
      { pageId: 'galleDay', label: 'Однодневная экскурсия в Галле' },
      { pageId: 'tours', label: 'Все частные туры по Шри Ланке' },
    ],
    relatedDestinations: [
      { pageId: 'destGalle', label: 'Галле' },
      { pageId: 'destMirissa', label: 'Мирисса' },
      { pageId: 'destHiriketiya', label: 'Хиритикия' },
    ],
    relatedGuides: [
      { pageId: 'guideBestTime', label: 'Когда лучше ехать' },
      { pageId: 'guideSafety', label: 'Безопасность на Шри Ланке' },
      { pageId: 'guidePrivateDriver', label: 'Частный водитель гид' },
    ],
  },

  nl: {
    h1: 'Stranden op Sri Lanka: seizoenen, de mooiste baaien en veilig zwemmen',
    lead: 'Door de twee moessons wisselt het beste strand in de loop van het jaar van kust: de decemberzon in Unawatuna garandeert niet dezelfde omstandigheden in Arugam Bay. Als u uw dagen aan zee op het seizoen afstemt en de onderstromen begrijpt, combineert u een week cultuur en hoogland met echt goed zwemwater.',
    heroAlt: 'Strand met gouden zand en palmbomen aan de zuidkust van Sri Lanka',
    sections: [
      {
        title: 'Seizoenen aan de west en zuidkust en aan de oostkust',
        body: 'Ongeveer van december tot maart heeft de west en zuidkust (Bentota, Hikkaduwa, Unawatuna, Mirissa) een droog venster dat gunstig is om te zwemmen, met rustige ochtenden, volle resorts en de hoogste prijzen van het jaar. Van april tot november verschuift het voordeel naar het oosten: de stranden van Nilaveli en Uppuveli bij Trincomalee en het surfstrand Arugam Bay zijn dan droger, terwijl de zuidwestmoesson Galle en Colombo treft.\n\nEen strandafsluiting aan de zuidkust in juli betekent vaak regen en een ruwe zee. Een flexibele route stuurt u naar de kust waar op dat moment de zon schijnt.',
      },
      {
        title: 'Mirissa, Hiriketiya, Unawatuna, Bentota en het zuidwesten',
        body: 'Mirissa combineert walvissen spotten (november tot april) met een gebogen baai en een rustige straat vol restaurants, populair maar minder hectisch dan sommige stranden in Thailand. Hiriketiya, verder naar het oosten, is een kleine hoefijzervormige baai voor surfers met cafés. Het past bij wie een kleinere en rustigere afsluiting zoekt dan Mirissa. Unawatuna biedt beschut zwemmen vlak bij Galle Fort, al hebben erosie en drukte in het hoogseizoen het karakter van de baai in de loop der jaren veranderd. Bentota is goed voor gezinnen die een breed strand en resortvoorzieningen willen met een makkelijke rit vanuit Colombo.\n\nHikkaduwa trekt surfers en snorkelaars aan het rif, met een levendiger uitgaansleven dan Mirissa. Geen van deze stranden is wild of afgelegen. Het zijn goed verzorgde uitvalsbases om een rondreis af te sluiten.',
      },
      {
        title: 'Arugam Bay, Trincomalee en de oostkust',
        body: 'Arugam Bay is de surfhoofdstad van Sri Lanka ongeveer van april tot oktober, met een ontspannen dorpssfeer en lange rechtse golven. Het ligt ver van de Culturele Driehoek en werkt het best als de oostkust droog is. Wie het in een klassieke winterreis langs de zuidkust inpast, krijgt lange ritten en vaak slecht weer.\n\nTrincomalee (Nilaveli, Uppuveli) biedt licht zand, snorkelen bij Pigeon Island in het seizoen en een rustiger tempo dan het zuiden. De noordoostmoesson kan vanaf november zware regen brengen: controleer de voorspelling voordat u een vakantie alleen aan de oostkust boekt.',
      },
      {
        title: 'Veiligheid in het water, stromingen en vlaggen',
        body: 'Op veel stranden van Sri Lanka zijn geen strandwachten. Een rode vlag betekent verbod om te zwemmen, zonder uitzondering. Onderstromen zijn gebruikelijk in open baaien. Als u naar open zee wordt getrokken, zwem dan evenwijdig aan de kust tot u uit de stroming bent en keer dan schuin terug. Vecht niet tegen de stroming door recht naar het strand te zwemmen.\n\nNatuurlijke zwembaden en rustige ochtenden zijn veiliger dan golven in de middag, als de wind opsteekt. Alcohol en zwemmen gaan niet samen, net zomin als zwemmen na zonsondergang, als het zicht afneemt en het bootverkeer toeneemt. Vraag uw hotel welk deel van de baai die dag het veiligst is.',
      },
      {
        title: 'Stranden combineren met een cultuurrondreis',
        body: 'Het klassieke schema is eerst cultuur en hoogland (Sigiriya, Kandy, Ella), daarna afdalen naar de kust voor twee of drie nachten aan zee vóór het vliegveld. Colombo ligt dicht bij de westkust en Mattala bedient het zuiden. Binnen een week tussen stranden van beide kusten springen kost meestal meer tijd op de weg dan op het strand.\n\nEen privéchauffeur laat u de strandafsluiting verschuiven als het weer verandert. Unawatuna verruilen voor Negombo vlak bij het vliegveld is in het regenseizoen een gebruikelijke aanpassing, zonder risico uw vlucht te missen.',
      },
      {
        title: 'Een strandbasis kiezen en wat u kunt verwachten',
        body: 'Kies één kust voor uw data en niet het strand dat het vaakst op Instagram staat. Luxe villa\'s in Tangalle en Weligama bieden ruimte en surfmogelijkheden. Gastenverblijven in het middensegment in Mirissa en Unawatuna volstaan voor de meeste reisafsluitingen. Verblijven aan de oostkust vragen meer logistiek, maar belonen surfers en snorkelaars in de juiste maanden.\n\nPlasticvervuiling en seizoenswier komen aan elke kust voor. Houd realistische verwachtingen en kijk naar waterkwaliteit, bereikbaarheid en hoe het strand in de route past, niet alleen naar de perfecte foto.',
      },
    ],
    faq: [
      {
        q: 'Wat is het beste strand op Sri Lanka?',
        a: 'Dat hangt van de maand af: de west en zuidkust zijn het best van december tot maart, en de oostkust (Arugam Bay, Trincomalee) schittert van april tot oktober. Er is geen enkele winnaar voor het hele jaar.',
      },
      {
        q: 'Is zwemmen op Sri Lanka veilig?',
        a: 'Veel baaien zijn veilig in het rustige seizoen, als de vlaggen het toelaten, maar er zijn stromingen en weinig strandwachten. Volg het lokale advies, mijd dagen met een rode vlag en zwem niet alleen op verlaten stranden.',
      },
      {
        q: 'Wanneer is het seizoen in Arugam Bay?',
        a: 'Ongeveer van april tot oktober voor surfen en droog weer aan de oostkust. Buiten dat venster kunnen de zuidwestkust of Trincomalee in het laagseizoen een betere keuze zijn.',
      },
      {
        q: 'Kan ik in een week zowel stranden als culturele bezienswaardigheden zien?',
        a: 'Ja, de meeste privérondreizen eindigen met twee of drie nachten aan de kust na Sigiriya, Kandy en Ella. Eén kust per reis houdt de rijtijden realistisch.',
      },
      {
        q: 'Wat is beter, Mirissa of Unawatuna?',
        a: 'Mirissa past bij het walvisseizoen en een rustigere baai. Unawatuna ligt dichter bij Galle Fort met beschut zwemmen, maar is in het hoogseizoen drukker. Beide werken goed van december tot maart.',
      },
      {
        q: 'Hoe boek ik een rondreis door Sri Lanka die aan zee eindigt?',
        a: 'Geef uw reismaand door en wij plaatsen de nachten aan zee aan de droge kust in uw periode. Boek rechtstreeks bij ons lokale team en ontvang een gratis offerte met chauffeur, hotels en strandverblijf.',
      },
    ],
    ctaTitle: 'Sluit uw rondreis af aan de juiste kust',
    ctaBody: 'Geef uw reismaand en gewenste tempo door: wij plaatsen de nachten aan zee waar weer en golven echt meewerken, binnen een privéroute met chauffeur. Boek rechtstreeks bij ons lokale team: gratis offerte, Engels sprekende chauffeur gids, geen tussenpersonen.',
    ctaLabel: 'Vraag een gratis offerte aan',
    relatedTours: [
      { pageId: 'tour5', label: '5 daagse privérondreis' },
      { pageId: 'tour7', label: '7 daagse privérondreis' },
      { pageId: 'galleDay', label: 'Dagtrip naar Galle' },
      { pageId: 'tours', label: 'Alle privérondreizen Sri Lanka' },
    ],
    relatedDestinations: [
      { pageId: 'destGalle', label: 'Galle' },
      { pageId: 'destMirissa', label: 'Mirissa' },
      { pageId: 'destHiriketiya', label: 'Hiriketiya' },
    ],
    relatedGuides: [
      { pageId: 'guideBestTime', label: 'Beste reistijd' },
      { pageId: 'guideSafety', label: 'Veiligheid op Sri Lanka' },
      { pageId: 'guidePrivateDriver', label: 'Privéchauffeur' },
    ],
  },
  ja: {
    h1: 'スリランカのビーチガイド：季節、おすすめの湾、安全な泳ぎ方',
    lead:
      'スリランカの二つのモンスーンのため、「最高のビーチ」は一年を通じて海岸を移り変わります。12月のウナワトゥナの日差しが、アルガム湾でも同じ条件とは限りません。ビーチの日を季節に合わせ、離岸流を理解すれば、1週間の文化と高原地帯の旅を、本当によい海水浴と組み合わせられます。',
    heroAlt: 'スリランカの海岸の、ヤシの木が並ぶ黄金のビーチ',
    sections: [
      {
        title: '西海岸と南海岸、東海岸の季節',
        body: 'およそ12月から3月は、西海岸と南海岸（ベントタ、ヒッカドゥワ、ウナワトゥナ、ミリッサ）が、穏やかな朝、混雑するリゾート、一年で最も高いホテル料金とともに、乾いて泳げる時期に入ります。4月から11月は、有利さが東に移り、南西モンスーンがゴールとコロンボを襲う間も、トリンコマリーのニラヴェリとウップヴェリのビーチと、サーフィンの町アルガム湾は、より乾いています。\n\n7月に南海岸のビーチを無理に最後に入れると、雨と荒れた海になることが多く、柔軟な旅程なら、晴れる順番の来た海岸へ、ルートを組めます。',
      },
      {
        title: 'ミリッサ、ヒリケティヤ、ウナワトゥナ、ベントタと、南西部',
        body: 'ミリッサは、ホエールウォッチング（11月から4月）と、湾曲した湾とのんびりしたレストラン街を組み合わせ、人気ですが、一部のタイのビーチほど慌ただしくありません。さらに東のヒリケティヤは、カフェのある、コンパクトな馬蹄形のサーフィンの湾で、ミリッサより小さく静かな締めくくりを求める旅行者に向いています。ウナワトゥナは、ゴール要塞に近い、守られた海水浴ができますが、浸食とピークシーズンの混雑で、湾の雰囲気は、長年の間に変わりました。ベントタは、広い砂浜とリゾートの設備、コロンボからの便利なアクセスを求める、ご家族に向いています。\n\nヒッカドゥワは、サーファーと、サンゴ礁でシュノーケリングをする人を引き寄せ、ミリッサより夜の賑わいがあります。どれも、人里離れた自然のビーチではなく、周遊ツアーの最後に、よく整った拠点になります。',
      },
      {
        title: 'アルガム湾、トリンコマリー、東部',
        body: 'アルガム湾は、およそ4月から10月の、スリランカのサーフィンの中心で、のんびりした村の雰囲気と、長い右向きのポイントがあります。文化三角地帯から遠く、東海岸が乾いているときに最適です。標準的な冬の南海岸の旅に無理に入れると、長い運転と雨の天気になることが多いです。\n\nトリンコマリー（ニラヴェリ、ウップヴェリ）は、淡い色の砂、時期によるピジョン島のシュノーケリング、南部より静かなペースを提供します。北東モンスーンは、11月から強い雨をもたらすことがあるため、東海岸のみの休暇を決める前に、予報を確認してください。',
      },
      {
        title: '海水浴の安全、離岸流、旗',
        body: 'スリランカの多くのビーチには、ライフガードがおらず、赤い旗は、泳がないという意味で、例外はありません。離岸流は、開けた湾でよく起こります。沖に流された場合は、流れを出るまで岸と平行に泳ぎ、それから斜めに戻ってください。岸へまっすぐ泳いで、離岸流に逆らわないでください。\n\n風が強まる午後の波より、岩の潮だまりと穏やかな朝のほうが安全です。飲酒と海水浴は相性が悪く、視界が悪くボートの往来が増える日没後の海水浴も同様です。その日に湾のどの区画が最も安全か、ホテルに尋ねてください。',
      },
      {
        title: 'ビーチと周遊ツアーの組み合わせ',
        body: '典型的なパターンは、まず文化と高原地帯（シーギリヤ、キャンディ、エッラ）、それから、海岸へ下り、空港の前に2泊か3泊のビーチです。コロンボは西海岸に近く、マッタラは南部の空港です。1週間で両方の海岸のビーチを巡ろうとすると、通常、ビーチの時間より運転時間が増えます。\n\n専用車のドライバーなら、天気が崩れた場合にビーチの最後を移せます。ウナワトゥナを空港近くのニゴンボに替えるのは、フライトを逃さない、雨季の一般的な調整です。',
      },
      {
        title: 'ビーチの拠点の選び方と期待',
        body: '「インスタで最高のビーチ」ではなく、日程に合う海岸を一つ選んでください。タンガッラとウェリガマの高級ヴィラは、広さとサーフィンを提供し、ミリッサとウナワトゥナの中級のゲストハウスは、ほとんどの周遊ツアーの締めくくりに向いています。東海岸の滞在は、手配により多くの準備期間が必要ですが、適切な月には、サーファーとシュノーケリングをする人に報いてくれます。\n\nプラスチックごみと季節の海藻は、どの海岸にも現れます。期待を調整し、一枚の完璧な写真ではなく、水質、アクセス、ビーチが全体の旅程にどう合うかに注目してください。',
      },
    ],
    faq: [
      {
        q: 'スリランカで、最高のビーチはどこですか？',
        a: '月によります。西海岸と南海岸は、12月から3月が最高で、東海岸（アルガム湾、トリンコマリー）は、4月から10月に輝きます。一年を通じた単独の勝者は、ありません。',
      },
      {
        q: 'スリランカで、泳いでも安全ですか？',
        a: '旗が海水浴を許す、穏やかな季節には、多くの湾が安全ですが、離岸流があり、ライフガードの体制も限られます。現地の助言に従い、赤い旗の日は避け、人里離れたビーチでは、一人で泳がないでください。',
      },
      {
        q: 'アルガム湾のシーズンは、いつですか？',
        a: 'サーフィンと東海岸の乾いた天気は、およそ4月から10月です。その時期以外は、南西海岸またはトリンコマリーのシーズンの前後の月のほうが、よい選択のことがあります。',
      },
      {
        q: '1週間で、ビーチと文化遺跡を訪れられますか？',
        a: 'はい。ほとんどの貸切周遊ツアーは、シーギリヤ、キャンディ、エッラの後に、海岸で2泊か3泊して終わります。1回の旅行で海岸を一つにすると、運転が現実的になります。',
      },
      {
        q: 'ミリッサとウナワトゥナでは、どちらがよいですか？',
        a: 'ミリッサは、クジラのシーズンと、より静かな湾の雰囲気に向き、ウナワトゥナは、ゴール要塞に近く、守られた海水浴ができますが、ピークの月はより混雑します。どちらも、12月から3月に向いています。',
      },
      {
        q: 'ビーチで終わるスリランカのツアーは、どう予約しますか？',
        a: '旅行の月をお知らせください。日程に乾いている海岸に、ビーチの宿泊を組みます。現地チームに直接ご予約いただき、ドライバー、ホテル、ビーチの滞在を含む、無料のお見積もりをお受け取りください。',
      },
    ],
    ctaTitle: 'ツアーを、適切な海岸で締めくくる',
    ctaBody: '旅行の月とペースをお知らせください。天気と海が実際に味方する場所に、ビーチの宿泊を、専用車ドライバーの旅程へ組み込みます。現地チームに直接ご予約ください。無料でお見積もり、英語を話すドライバーガイド、仲介なしです。',
    ctaLabel: '無料でお見積もり',
    relatedTours: [
      { pageId: 'tour5', label: '5日間のスリランカツアー' },
      { pageId: 'tour7', label: '7日間のスリランカ貸切ツアー' },
      { pageId: 'galleDay', label: 'ゴール日帰りツアー' },
      { pageId: 'tours', label: 'スリランカ貸切ツアーの全プラン' },
    ],
    relatedDestinations: [
      { pageId: 'destGalle', label: 'ゴール' },
      { pageId: 'destMirissa', label: 'ミリッサ' },
      { pageId: 'destHiriketiya', label: 'ヒリケティヤ' },
    ],
    relatedGuides: [
      { pageId: 'guideBestTime', label: 'スリランカを訪れるのに最適な時期' },
      { pageId: 'guideSafety', label: 'スリランカの安全ガイド' },
      { pageId: 'guidePrivateDriver', label: '専用車ドライバーガイド' },
      { pageId: 'guidePrivateDriver', label: 'ドライバーガイド' },
    ],
  },
  zh: {
    h1: '斯里蘭卡海灘指南：季節、最佳海灣與安全游泳',
    lead:
      '斯里蘭卡有兩個季風，所以「最佳海灘」會隨一年中的時間在不同海岸之間轉移：12月烏納瓦圖納的陽光，不保證阿魯甘灣也有同樣的條件。讓您的海灘日配合季節，了解離岸流，就能把一週的文化與高地行程，與真正好的游泳結合。',
    heroAlt: '斯里蘭卡海岸排列著棕櫚樹的金色海灘',
    sections: [
      {
        title: '西部與南部對東海岸的季節',
        body:
          '大約從12月至3月，西海岸與南部海岸（本托塔、希卡杜瓦、烏納瓦圖納、米瑞莎）處於乾燥、可游泳的時期，早晨平靜，度假村繁忙，也是一年中飯店房價最高的時候。4月至11月，優勢轉到東邊：亭可馬里的尼拉韋利與烏普韋利海灘，以及衝浪小鎮阿魯甘灣保持較乾燥，而西南季風襲擊加勒與可倫坡。\n\n試圖在7月勉強安排南部海岸的海灘收尾，往往意味著下雨與海況粗糙；彈性的行程，會帶您前往輪到好天氣的那一側海岸。',
      },
      {
        title: '米瑞莎、希里克提亞、烏納瓦圖納、本托塔與西南部',
        body:
          '米瑞莎結合賞鯨（11月至4月）、彎曲的海灣與輕鬆的餐廳街，受歡迎，但不像某些泰國海灘那麼喧鬧。更往東的希里克提亞，是帶咖啡館的緊湊馬蹄形衝浪海灣；適合想要比米瑞莎更小、更安靜收尾的旅客。烏納瓦圖納在加勒古堡附近提供有遮蔽的游泳環境，不過侵蝕與旺季的人潮，多年來改變了海灣的氣質。本托塔適合想要寬廣沙灘與度假村設施、又方便從可倫坡前往的家庭。\n\n希卡杜瓦吸引衝浪者與在珊瑚礁浮潛的人；夜生活比米瑞莎熱鬧。這些都不是偏遠荒野的海灘，而是環島行程結束時服務良好的據點。',
      },
      {
        title: '阿魯甘灣、亭可馬里與東部',
        body:
          '阿魯甘灣從大約4月至10月，是斯里蘭卡的衝浪之都，有悠閒的村莊氛圍與長長的右手浪點。它離文化三角區很遠，在東海岸乾燥時最適合。如果勉強把它塞進標準的冬季南部海岸行程，意味著很長的車程，且往往遇上雨天。\n\n亭可馬里（尼拉韋利、烏普韋利）提供淺色沙灘、季節內在鴿子島的浮潛，以及比南部更安靜的步調。東北季風從11月起可能帶來大雨；在決定只去東海岸的假期之前，請查看天氣預報。',
      },
      {
        title: '游泳安全、離岸流與旗幟',
        body:
          '許多斯里蘭卡的海灘沒有救生員；紅旗代表不要游泳，沒有例外。離岸流在開闊的海灣很常見。如果被拉向海中，請平行於海岸游，直到離開水流，再斜向游回。不要試圖直接游向沙灘來對抗離岸流。\n\n岩石潭與平靜的早晨，比風力增強的午後海浪更安全。酒精與游泳不能混在一起；日落後能見度降低、船隻增加，也不要游泳。請詢問您的飯店，當天海灣哪一段最安全。',
      },
      {
        title: '把海灘與環島行程結合',
        body:
          '經典的模式是先文化與高地（錫吉里耶、康提、艾拉），然後下到海岸，在飛往機場之前，安排兩三晚的海灘住宿。可倫坡靠近西海岸，而馬塔拉服務南部。試圖在一週內跳遍兩側海岸，通常花在車上的時間，多於海灘上的時間。\n\n專屬司機讓您在天氣轉變時，改變海灘收尾的地點，而把烏納瓦圖納換成靠近機場的尼甘布，是雨季常見的調整，不會錯過您的航班。',
      },
      {
        title: '選擇您的海灘據點與期望',
        body:
          '請依您的日期選擇一側海岸，而不是「社群媒體上的最佳海灘」。坦加勒與韋利加馬的豪華別墅，提供空間與衝浪；米瑞莎與烏納瓦圖納的中檔民宿，適合大多數環島行程的收尾。東海岸的住宿需要更多後勤的提前時間，但在合適的月份，會回報衝浪者與浮潛者。\n\n塑膠污染與季節性海藻，在任何海岸都可能出現；請管理好期望，把重點放在水質、交通，以及海灘如何契合您更廣的行程，而不是單一完美的照片。',
      },
    ],
    faq: [
      {
        q: '斯里蘭卡哪個海灘最好？',
        a: '這取決於月份：西海岸與南部海岸，在12月至3月最佳；東海岸（阿魯甘灣、亭可馬里），在4月至10月表現出色。沒有全年通用的單一贏家。',
      },
      {
        q: '在斯里蘭卡游泳安全嗎？',
        a: '在平靜的季節，當旗幟允許游泳時，許多海灣是安全的，但離岸流確實存在，救生員的覆蓋也有限。請遵循當地建議，避開紅旗日，也不要獨自在偏遠海灘游泳。',
      },
      {
        q: '阿魯甘灣什麼時候是旺季？',
        a: '衝浪與乾燥的東海岸天氣，大約在4月至10月。在這個時段之外，西南海岸或亭可馬里的平季月份，可能是更好的選擇。',
      },
      {
        q: '一週內可以同時參觀海灘與文化景點嗎？',
        a: '可以，大多數專屬環島行程，會在錫吉里耶、康提與艾拉之後，以兩三晚的海岸住宿作結。每趟旅行一側海岸，能讓車程保持實際。',
      },
      {
        q: '米瑞莎還是烏納瓦圖納比較好？',
        a: '米瑞莎適合賞鯨季與較安靜的海灣氛圍；烏納瓦圖納離加勒古堡更近，有遮蔽的游泳環境，但在旺季月份更擁擠。兩者在12月至3月都適合。',
      },
      {
        q: '如何預訂以海灘作結的斯里蘭卡行程？',
        a: '告訴我們您旅行的月份，我們會把海灘住宿，安排在您日期內乾燥的那側海岸。您直接向我們的當地團隊預訂，並收到含司機、飯店與海灘住宿的免費報價。',
      },
    ],
    ctaTitle: '在正確的海岸結束您的行程',
    ctaBody:
      '告訴我們您旅行的月份與步調，我們會把海灘住宿，安排在天氣與海況真正配合的地方，並納入專屬司機行程。直接向我們的當地團隊預訂：免費報價、說英語的司機兼導遊，沒有中間商。',
    ctaLabel: '取得免費報價',
    relatedTours: [
      { pageId: 'tour5', label: '5天斯里蘭卡行程' },
      { pageId: 'tour7', label: '7天斯里蘭卡專屬行程' },
      { pageId: 'galleDay', label: '加勒一日遊' },
      { pageId: 'tours', label: '所有斯里蘭卡專屬行程套裝' },
    ],
    relatedDestinations: [
      { pageId: 'destGalle', label: '加勒' },
      { pageId: 'destMirissa', label: '米瑞莎' },
      { pageId: 'destHiriketiya', label: '希里克提亞' },
    ],
    relatedGuides: [
      { pageId: 'guideBestTime', label: '最佳造訪斯里蘭卡時間' },
      { pageId: 'guideSafety', label: '斯里蘭卡安全指南' },
      { pageId: 'guidePrivateDriver', label: '專屬司機兼導遊' },
      { pageId: 'guidePrivateDriver', label: '專屬司機兼導遊' },
    ],
  },
};
