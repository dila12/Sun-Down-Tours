import type { ArticleContent } from '../articles/types';

/**
 * Best time to visit Sri Lanka guide (pageId: guideBestTime).
 * English is the full BaseArticle; other locales overlay text by index.
 */
export const BEST_TIME_GUIDE: ArticleContent = {
  en: {
    h1: 'Best Time to Visit Sri Lanka: A Month by Month Guide',
    lead: 'Sri Lanka has two monsoons hitting opposite coasts at different times of year, which means there is almost always a dry, sunny region somewhere on the island. The real skill is matching your itinerary to the season, not finding a single "best" month.',
    heroImage: 'assets/img/mainpage/1.webp',
    heroAlt: 'Sunny beach and palm trees on the Sri Lankan coast',
    sections: [
      {
        id: 'twoMonsoons',
        title: 'Why Sri Lanka has two dry seasons, not one',
        body: 'The Yala monsoon brings rain to the southwest coast and hill country roughly from May to September, while the Maha monsoon brings rain to the north east and Cultural Triangle roughly from October to January. This means the west and south coasts, the hill country and the Cultural Triangle rarely have their wet season at the same time.\n\nFor a single region beach holiday this matters enormously; for a multi day round tour that moves between regions, it matters less, since your itinerary can be built around whichever areas are driest during your travel dates.',
      },
      {
        id: 'decToMarch',
        title: 'December to March: peak season for the west and south',
        body: 'This is the driest, sunniest window for Colombo, the southwest beaches (Bentota, Mirissa, Unawatuna), Galle and the hill country, and consequently the busiest and most expensive time to travel. Whale watching off Mirissa also peaks in this window.\n\nBook accommodation and any scenic train seats well ahead if travelling in this period, particularly around Christmas, New Year and the Sinhala and Tamil New Year in April.',
      },
      {
        id: 'aprToSep',
        title: 'April to September: the east coast’s turn',
        body: 'As the southwest monsoon arrives, the east coast around Trincomalee and Arugam Bay dries out and becomes the better beach choice, while surfers in particular favour Arugam Bay’s waves from around April to October.\n\nThis period also brings excellent conditions for Cultural Triangle sightseeing (Sigiriya, Dambulla, Polonnaruwa, Anuradhapura), since that region sits largely outside both monsoon belts and stays comfortably dry.',
      },
      {
        id: 'wildlifeTiming',
        title: 'Timing wildlife and safari trips',
        body: 'Yala National Park is generally best from May to September, when the dry season concentrates animals around remaining waterholes; the park also closes for about a month, usually in September, for habitat management. Minneriya and Kaudulla’s elephant "gathering" peaks from July to October.\n\nWhale watching from Mirissa runs roughly November to April, overlapping neatly with the south coast’s dry season.',
      },
      {
        id: 'festivalTiming',
        title: 'Festivals worth timing a trip around',
        body: 'Kandy’s Esala Perahera, one of Asia’s great religious processions, runs for ten nights in July or August on the lunar calendar; book accommodation months ahead if this is a priority. The Sinhala and Tamil New Year in mid April is a major national holiday with widespread closures, worth planning around rather than through.\n\nVesak Poya in May, marking the Buddha’s birth, enlightenment and death, brings citywide lantern displays and free food stalls (dansal) that are worth experiencing if your dates align.',
      },
      {
        id: 'shoulderSeasons',
        title: 'The case for shoulder season travel',
        body: 'Late April to early June and September to early November sit between the two monsoon peaks and often deliver a good mix of manageable rain, lower prices and thinner crowds at major sites like Sigiriya and the Temple of the Tooth. Short, intense afternoon showers rather than day long rain are typical in these windows.\n\nA private driver guide who can adjust the day’s plan around weather in real time is particularly valuable in shoulder season, when conditions can change from region to region within the same week.',
      },
    ],
    faq: [
      {
        q: 'What is the single best month to visit Sri Lanka?',
        a: 'There isn’t one. It depends entirely on which regions you plan to visit. February is a reasonably safe all round choice since it falls in the dry season for both the west/south coast and the Cultural Triangle, but a well planned itinerary can work in almost any month.',
      },
      {
        q: 'When is the rainy season in Sri Lanka?',
        a: 'The southwest monsoon runs roughly May to September and affects the west coast, south coast and hill country; the north east monsoon runs roughly October to January and affects the east coast and parts of the Cultural Triangle. The two rarely overlap.',
      },
      {
        q: 'Is Sri Lanka worth visiting in the off season?',
        a: 'Yes, especially for value and smaller crowds. Rain in the tropics is usually a heavy afternoon shower rather than an all day washout, and a flexible, private driver itinerary can route around the wettest regions on any given date.',
      },
      {
        q: 'When should I book a Yala safari for the best chance of sightings?',
        a: 'May to September generally gives the best odds, as the dry season concentrates wildlife around fewer waterholes. The park closes for roughly a month each year, usually in September, for habitat management.',
      },
      {
        q: 'What is the weather in Sri Lanka like?',
        a: 'It depends which coast you visit. Two monsoons mean the west and south are typically driest December to March, while the east is often better April to September. The Cultural Triangle is visitable most of the year. See our August guide if you are travelling in UK school summer holidays.',
      },
      {
        q: 'Is Sri Lanka in August a good idea?',
        a: 'Yes, for the Cultural Triangle, Kandy (Perahera timing permitting) and the east coast. It is a weaker month for Galle, Mirissa and Hiriketiya beach weather because of the southwest monsoon.',
      },
      {
        q: 'Does Sri Lanka have a hurricane or cyclone season?',
        a: 'Sri Lanka sits south of the main cyclone belt and is rarely hit directly, though monsoon depressions can bring heavy, sustained rain, particularly to the east coast around November.',
      },
      {
        q: 'How do I book a Sri Lanka tour for the best weather?',
        a: 'Send your travel dates and we build the route around the monsoons, so you spend each day in the driest region. You book directly with our local team and receive a free quote.',
      },
    ],
    ctaTitle: 'Let us build your itinerary around the weather',
    ctaBody: 'Our private, chauffeur driven tours are planned month by month around Sri Lanka’s two monsoons, routing you toward whichever regions are driest on your travel dates. Book direct with our local team: free quote, English speaking chauffeur guide, no middlemen.',
    ctaLabel: 'Get a free quote',
    relatedTours: [
      { pageId: 'tour7', label: '7 Day Sri Lanka Private Tour' },
      { pageId: 'tour5', label: '5 Day Sri Lanka Tour' },
      { pageId: 'tours', label: 'All Sri Lanka private tour packages' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: 'Sigiriya' },
      { pageId: 'destElla', label: 'Ella' },
      { pageId: 'destYala', label: 'Yala National Park' },
    ],
    relatedGuides: [
      { pageId: 'guideWildlife', label: 'Sri Lanka Wildlife Guide' },
      { pageId: 'guidePacking', label: 'Sri Lanka Packing Guide' },
      { pageId: 'monthAugust', label: 'Sri Lanka in August' },
      { pageId: 'guidePrivateDriver', label: 'Private driver guide' },
    ],
  },

  de: {
    h1: 'Beste Reisezeit Sri Lanka: Wetter und Klima Monat für Monat',
    lead: 'Sri Lanka hat zwei Monsune, die zu unterschiedlichen Zeiten auf gegenüberliegende Küsten treffen. Deshalb scheint fast immer irgendwo auf der Insel die Sonne. Entscheidend ist nicht der eine beste Monat, sondern die passende Route zur Jahreszeit. Dieser Ratgeber zeigt Reisezeit, Regenzeit und Wetter pro Region für Ihre Sri Lanka Rundreise.',
    heroAlt: 'Sri Lanka Landschaft bei gutem Wetter zur besten Reisezeit',
    sections: [
      {
        title: 'Warum Sri Lanka zwei Trockenzeiten hat und nicht nur eine',
        body: 'Der Südwestmonsun (in Sri Lanka Yala Saison genannt) bringt der Südwestküste und dem Hochland etwa von Mai bis September Regen. Der Nordostmonsun (Maha Saison) bringt dem Nordosten und dem Kulturdreieck etwa von Oktober bis Januar Regen. Die West und Südküste, das Hochland und das Kulturdreieck haben ihre Regenzeit also selten gleichzeitig.\n\nFür einen Strandurlaub in einer einzigen Region ist das enorm wichtig. Für eine mehrtägige Rundreise durch verschiedene Regionen zählt es weniger, denn die Route lässt sich um die Gebiete planen, die zu Ihren Reisedaten am trockensten sind.',
      },
      {
        title: 'Dezember bis März: Hochsaison für Westen und Süden',
        body: 'Das ist das trockenste und sonnigste Zeitfenster für Colombo, die Strände der Südwestküste (Bentota, Mirissa, Unawatuna), Galle und das Hochland. Entsprechend ist es die geschäftigste und teuerste Reisezeit. Auch die Walbeobachtung vor Mirissa hat in dieser Zeit ihren Höhepunkt.\n\nBuchen Sie Unterkünfte und Plätze in den Panoramazügen rechtzeitig, wenn Sie in dieser Zeit reisen, besonders rund um Weihnachten, Neujahr und das singhalesisch tamilische Neujahr im April.',
      },
      {
        title: 'April bis September: die Ostküste ist an der Reihe',
        body: 'Wenn der Südwestmonsun einsetzt, trocknet die Ostküste rund um Trincomalee und Arugam Bay ab und wird zur besseren Strandwahl. Surfer schätzen die Wellen der Arugam Bay besonders von etwa April bis Oktober.\n\nIn dieser Zeit herrschen auch hervorragende Bedingungen für Besichtigungen im Kulturdreieck mit Sigiriya, Dambulla, Polonnaruwa und Anuradhapura. Die Region liegt weitgehend außerhalb beider Monsungebiete und bleibt angenehm trocken.',
      },
      {
        title: 'Beste Zeit für Safari und Tierbeobachtung',
        body: 'Der Yala Nationalpark ist meist von Mai bis September am besten, wenn die Trockenzeit die Tiere an den verbleibenden Wasserstellen sammelt. Der Park schließt außerdem für etwa einen Monat, meist im September, zur Pflege des Lebensraums. Das Elefantentreffen („Gathering“) in Minneriya und Kaudulla erreicht von Juli bis Oktober seinen Höhepunkt.\n\nDie Walbeobachtung ab Mirissa läuft etwa von November bis April und deckt sich genau mit der Trockenzeit der Südküste.',
      },
      {
        title: 'Feste, für die sich eine Reise lohnt',
        body: 'Kandys Esala Perahera, eine der großen religiösen Prozessionen Asiens, dauert zehn Nächte im Juli oder August und folgt dem Mondkalender. Buchen Sie Unterkünfte Monate im Voraus, wenn Ihnen das wichtig ist. Das singhalesisch tamilische Neujahr Mitte April ist ein bedeutender Feiertag mit vielen Schließungen, den man besser einplant, als ihm in die Quere zu kommen.\n\nVesak Poya im Mai erinnert an Geburt, Erleuchtung und Tod Buddhas und bringt Laternenschauen in den Städten und kostenlose Essensstände (Dansal). Es lohnt sich, wenn Ihre Reisedaten passen.',
      },
      {
        title: 'Warum sich die Nebensaison lohnt',
        body: 'Ende April bis Anfang Juni und September bis Anfang November liegen zwischen den beiden Monsunhöhepunkten. Oft bieten sie eine gute Mischung aus überschaubarem Regen, niedrigeren Preisen und weniger Andrang an großen Sehenswürdigkeiten wie Sigiriya und dem Zahntempel. Typisch sind kurze, kräftige Nachmittagsschauer statt Regen den ganzen Tag.\n\nEin privater Fahrer mit Guide, der den Tagesplan in Echtzeit dem Wetter anpassen kann, ist in der Nebensaison besonders wertvoll, wenn sich die Bedingungen innerhalb einer Woche von Region zu Region ändern.',
      },
    ],
    faq: [
      {
        q: 'Was ist der beste Monat für eine Sri Lanka Reise?',
        a: 'Den einen besten Monat gibt es nicht, es hängt davon ab, welche Regionen Sie besuchen. Der Februar ist eine recht sichere Wahl, weil sowohl die West und Südküste als auch das Kulturdreieck in der Trockenzeit liegen. Mit guter Planung funktioniert die Rundreise aber in fast jedem Monat.',
      },
      {
        q: 'Wann ist Regenzeit in Sri Lanka?',
        a: 'Der Südwestmonsun dauert etwa von Mai bis September und betrifft die Westküste, die Südküste und das Hochland. Der Nordostmonsun dauert etwa von Oktober bis Januar und betrifft die Ostküste und Teile des Kulturdreiecks. Beide überschneiden sich selten.',
      },
      {
        q: 'Wie ist das Wetter in Sri Lanka im November und Dezember?',
        a: 'Im November werden die Süd und Westküste oft trockener, im Dezember beginnt dort die Hochsaison. Die Ostküste kann um diese Zeit nasser sein. Eine Rundreise wechselt deshalb gezielt die Küste.',
      },
      {
        q: 'Wann ist die beste Reisezeit für eine Sri Lanka Rundreise?',
        a: 'Von Dezember bis März bieten sich die Klassiker mit Baden im Süden an, von Mai bis September oft die Ostküste und das Kulturdreieck. Wir legen die Route auf Ihre Reisedaten.',
      },
      {
        q: 'Lohnt sich Sri Lanka in der Nebensaison?',
        a: 'Ja, besonders wegen der Preise und der geringeren Besucherzahlen. Regen in den Tropen ist meist ein kräftiger Nachmittagsschauer und kein Regentag ohne Pause. Eine flexible Route mit privatem Fahrer umgeht die nassesten Regionen an jedem Tag.',
      },
      {
        q: 'Wann sollte ich eine Yala Safari für die besten Sichtungschancen buchen?',
        a: 'Von Mai bis September sind die Chancen allgemein am besten, weil die Trockenzeit die Tiere an wenigen Wasserstellen sammelt. Der Park schließt jedes Jahr für etwa einen Monat, meist im September, zur Pflege des Lebensraums.',
      },
      {
        q: 'Wie ist das Wetter in Sri Lanka im August?',
        a: 'Der August ist gut für das Kulturdreieck, Kandy (je nach Termin der Perahera) und die Ostküste. Für Galle, Mirissa und Hiriketiya ist er wegen des Südwestmonsuns schwächer. Mehr dazu lesen Sie in unserem Ratgeber zum August, besonders wenn Sie in den Sommerferien reisen.',
      },
      {
        q: 'Gibt es in Sri Lanka eine Hurrikan oder Zyklonsaison?',
        a: 'Sri Lanka liegt südlich des Hauptzyklongürtels und wird selten direkt getroffen. Monsuntiefs können aber vor allem der Ostküste um den November starken, anhaltenden Regen bringen.',
      },
      {
        q: 'Wie buche ich eine Sri Lanka Rundreise für das beste Wetter?',
        a: 'Schicken Sie uns Ihre Reisedaten, und wir bauen die Route um die Monsune herum, damit Sie jeden Tag in der trockensten Region verbringen. Sie buchen direkt bei unserem lokalen Team und erhalten ein kostenloses Angebot.',
      },
    ],
    ctaTitle: 'Wir planen Ihre Route rund ums Wetter',
    ctaBody: 'Unsere privaten Rundreisen mit Fahrer planen wir Monat für Monat um die zwei Monsune Sri Lankas und führen Sie in die Regionen, die zu Ihren Reisedaten am trockensten sind. Buchen Sie direkt bei unserem lokalen Team: kostenloses Angebot, Fahrer und Guide in einem, keine Zwischenhändler.',
    ctaLabel: 'Kostenloses Angebot anfordern',
    relatedTours: [
      { pageId: 'tour7', label: '7 Tage Sri Lanka Rundreise' },
      { pageId: 'tour5', label: '5 Tage Sri Lanka Rundreise' },
      { pageId: 'tours', label: 'Alle privaten Sri Lanka Rundreisen' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: 'Sigiriya Löwenfelsen' },
      { pageId: 'destElla', label: 'Ella' },
      { pageId: 'destYala', label: 'Yala Nationalpark' },
    ],
    relatedGuides: [
      { pageId: 'guideWildlife', label: 'Tierwelt in Sri Lanka' },
      { pageId: 'guidePacking', label: 'Sri Lanka Packliste' },
      { pageId: 'monthAugust', label: 'Sri Lanka im August' },
      { pageId: 'guidePrivateDriver', label: 'Privater Fahrer in Sri Lanka' },
    ],
  },

  fr: {
    h1: 'Quand partir au Sri Lanka : météo, saisons et meilleure période mois par mois',
    lead: 'Le Sri Lanka connaît deux moussons qui frappent des côtes opposées à des moments différents de l’année. Il y a donc presque toujours une région sèche et ensoleillée quelque part sur l’île. L’essentiel n’est pas de trouver un seul meilleur mois, mais d’adapter l’itinéraire à la saison. Ce guide présente la meilleure période, la saison des pluies et la météo par région pour votre circuit au Sri Lanka.',
    heroAlt: 'Paysage du Sri Lanka par beau temps pendant la meilleure période pour voyager',
    sections: [
      {
        title: 'Pourquoi le Sri Lanka a deux saisons sèches et non une seule',
        body: 'La mousson du sud ouest (appelée Yala au Sri Lanka) apporte la pluie à la côte sud ouest et aux hautes terres environ de mai à septembre. La mousson du nord est (appelée Maha) apporte la pluie au nord est et au Triangle culturel environ d’octobre à janvier. Les côtes ouest et sud, les hautes terres et le Triangle culturel ont donc rarement leur saison des pluies en même temps.\n\nPour des vacances à la plage dans une seule région, c’est très important. Pour un circuit de plusieurs jours entre différentes régions, cela compte moins, car l’itinéraire peut s’organiser autour des zones les plus sèches à vos dates de voyage.',
      },
      {
        title: 'De décembre à mars : haute saison pour l’ouest et le sud',
        body: 'C’est la période la plus sèche et la plus ensoleillée pour Colombo, les plages du sud ouest (Bentota, Mirissa, Unawatuna), Galle et les hautes terres. C’est donc aussi la période la plus fréquentée et la plus chère. L’observation des baleines depuis Mirissa atteint également son pic à ce moment.\n\nRéservez hébergements et places dans les trains panoramiques bien à l’avance si vous voyagez durant cette période, surtout autour de Noël, du Nouvel An et du Nouvel An cinghalais et tamoul en avril.',
      },
      {
        title: 'D’avril à septembre : c’est le tour de la côte est',
        body: 'Quand la mousson du sud ouest arrive, la côte est autour de Trincomalee et d’Arugam Bay s’assèche et devient le meilleur choix balnéaire. Les surfeurs apprécient particulièrement les vagues d’Arugam Bay d’avril à octobre environ.\n\nCette période offre aussi d’excellentes conditions pour visiter le Triangle culturel (Sigiriya, Dambulla, Polonnaruwa, Anuradhapura). La région se trouve en grande partie hors des deux zones de mousson et reste agréablement sèche.',
      },
      {
        title: 'Choisir la bonne période pour le safari et la faune',
        body: 'Le parc national de Yala est généralement meilleur de mai à septembre, quand la saison sèche rassemble les animaux autour des points d’eau restants. Le parc ferme aussi environ un mois, le plus souvent en septembre, pour l’entretien de l’habitat. Le rassemblement des éléphants à Minneriya et Kaudulla atteint son pic de juillet à octobre.\n\nL’observation des baleines depuis Mirissa se déroule environ de novembre à avril, ce qui recouvre bien la saison sèche de la côte sud.',
      },
      {
        title: 'Des fêtes qui valent la peine d’organiser le voyage autour',
        body: 'L’Esala Perahera de Kandy, l’une des grandes processions religieuses d’Asie, dure dix nuits en juillet ou août selon le calendrier lunaire. Réservez l’hébergement des mois à l’avance si c’est une priorité. Le Nouvel An cinghalais et tamoul à la mi avril est un grand jour férié national avec de nombreuses fermetures : mieux vaut le prévoir que le subir.\n\nLe Vesak Poya, en mai, célèbre la naissance, l’éveil et la mort du Bouddha. Il apporte des lanternes dans toute la ville et des stands de nourriture gratuite (dansal) à vivre si vos dates coïncident.',
      },
      {
        title: 'Les atouts de l’intersaison',
        body: 'De fin avril à début juin et de septembre à début novembre, on se situe entre les deux pics de mousson. On y trouve souvent un bon compromis entre pluie supportable, prix plus bas et foules moins denses sur les grands sites comme Sigiriya et le temple de la Dent. Ce sont généralement des averses courtes et intenses en fin de journée plutôt qu’une pluie continue toute la journée.\n\nUn chauffeur guide privé capable d’ajuster le programme du jour selon la météo en temps réel est particulièrement précieux en intersaison, quand les conditions peuvent changer d’une région à l’autre au cours de la même semaine.',
      },
    ],
    faq: [
      {
        q: 'Quel est le meilleur mois pour partir au Sri Lanka ?',
        a: 'Il n’y en a pas un seul : tout dépend des régions que vous voulez visiter. Février est un choix assez sûr dans l’ensemble, car il tombe en saison sèche à la fois pour la côte ouest et sud et pour le Triangle culturel. Mais un itinéraire bien conçu peut fonctionner presque tous les mois.',
      },
      {
        q: 'Quand est la saison des pluies au Sri Lanka ?',
        a: 'La mousson du sud ouest dure environ de mai à septembre et touche la côte ouest, la côte sud et les hautes terres. La mousson du nord est dure environ d’octobre à janvier et touche la côte est et certaines parties du Triangle culturel. Les deux se chevauchent rarement.',
      },
      {
        q: 'Le Sri Lanka vaut il le voyage en basse saison ?',
        a: 'Oui, surtout pour le rapport qualité prix et la fréquentation réduite. La pluie tropicale est le plus souvent une forte averse en fin de journée plutôt qu’une journée entière sous l’eau. Un itinéraire flexible avec chauffeur privé permet de contourner les régions les plus humides à n’importe quelle date.',
      },
      {
        q: 'Quand réserver un safari à Yala pour avoir le plus de chances d’observer des animaux ?',
        a: 'De mai à septembre, les chances sont en général les meilleures, car la saison sèche concentre la faune autour de moins de points d’eau. Le parc ferme environ un mois par an, le plus souvent en septembre, pour l’entretien de l’habitat.',
      },
      {
        q: 'Quel temps fait il au Sri Lanka ?',
        a: 'Cela dépend de la côte. Avec deux moussons, l’ouest et le sud sont en général les plus secs de décembre à mars, tandis que l’est est souvent meilleur d’avril à septembre. Le Triangle culturel se visite presque toute l’année. Consultez notre guide du mois d’août si vous voyagez pendant les vacances d’été.',
      },
      {
        q: 'Le Sri Lanka en août est une bonne idée ?',
        a: 'Oui, pour le Triangle culturel, Kandy (selon les dates de la Perahera) et la côte est. C’est un mois plus faible pour la météo des plages de Galle, Mirissa et Hiriketiya à cause de la mousson du sud ouest.',
      },
      {
        q: 'Le Sri Lanka a t il une saison des cyclones ?',
        a: 'Le Sri Lanka se situe au sud de la principale zone cyclonique et n’est que rarement touché directement. Des dépressions de mousson peuvent toutefois apporter des pluies fortes et prolongées, notamment sur la côte est vers novembre.',
      },
      {
        q: 'Comment réserver un circuit au Sri Lanka pour avoir le meilleur temps ?',
        a: 'Envoyez vos dates de voyage et nous construisons l’itinéraire autour des moussons, pour que vous passiez chaque jour dans la région la plus sèche. Vous réservez en direct avec notre équipe locale et recevez un devis gratuit.',
      },
    ],
    ctaTitle: 'Laissez nous organiser votre itinéraire autour de la météo',
    ctaBody: 'Nos circuits privés avec chauffeur sont planifiés mois par mois autour des deux moussons du Sri Lanka, pour vous orienter vers les régions les plus sèches à vos dates. Réservez en direct avec notre équipe locale : devis gratuit, chauffeur guide anglophone, sans intermédiaire.',
    ctaLabel: 'Demander un devis gratuit',
    relatedTours: [
      { pageId: 'tour7', label: 'Circuit de 7 jours au Sri Lanka' },
      { pageId: 'tour5', label: 'Circuit de 5 jours au Sri Lanka' },
      { pageId: 'tours', label: 'Tous nos circuits privés au Sri Lanka' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: 'Sigiriya, le rocher du Lion' },
      { pageId: 'destElla', label: 'Ella' },
      { pageId: 'destYala', label: 'Parc national de Yala' },
    ],
    relatedGuides: [
      { pageId: 'guideWildlife', label: 'Faune du Sri Lanka' },
      { pageId: 'guidePacking', label: 'Que mettre dans sa valise pour le Sri Lanka' },
      { pageId: 'monthAugust', label: 'Sri Lanka en août' },
      { pageId: 'guidePrivateDriver', label: 'Chauffeur privé au Sri Lanka' },
    ],
  },

  it: {
    h1: 'Quando andare in Sri Lanka: meteo, stagioni e periodo migliore mese per mese',
    lead: 'Lo Sri Lanka ha due monsoni che colpiscono coste opposte in momenti diversi dell’anno. Per questo c’è quasi sempre una regione secca e soleggiata da qualche parte sull’isola. Conta adattare l’itinerario alla stagione, non cercare un solo mese migliore. Questa guida spiega periodo migliore, stagione delle piogge e meteo per regione per il vostro tour in Sri Lanka.',
    heroAlt: 'Paesaggio dello Sri Lanka con bel tempo nel periodo migliore per viaggiare',
    sections: [
      {
        title: 'Perché lo Sri Lanka ha due stagioni secche e non una',
        body: 'Il monsone di sud ovest (in Sri Lanka detto Yala) porta pioggia alla costa sud occidentale e agli altopiani circa da maggio a settembre. Il monsone di nord est (detto Maha) porta pioggia al nord est e al Triangolo Culturale circa da ottobre a gennaio. Le coste ovest e sud, gli altopiani e il Triangolo Culturale hanno quindi raramente la stagione delle piogge nello stesso momento.\n\nPer una vacanza al mare in una sola regione è molto importante. Per un tour di più giorni tra regioni diverse conta meno, perché l’itinerario si può costruire attorno alle zone più asciutte nelle vostre date.',
      },
      {
        title: 'Da dicembre a marzo: alta stagione per ovest e sud',
        body: 'È la finestra più asciutta e soleggiata per Colombo, le spiagge del sud ovest (Bentota, Mirissa, Unawatuna), Galle e gli altopiani, e quindi anche il periodo più affollato e caro. Anche l’avvistamento delle balene da Mirissa ha il suo picco in questo periodo.\n\nPrenotate alloggi e posti sui treni panoramici con largo anticipo se viaggiate in questo periodo, soprattutto attorno a Natale, Capodanno e al Capodanno singalese e tamil di aprile.',
      },
      {
        title: 'Da aprile a settembre: tocca alla costa est',
        body: 'Quando arriva il monsone di sud ovest, la costa est attorno a Trincomalee e Arugam Bay si asciuga e diventa la scelta migliore per il mare. I surfisti apprezzano in particolare le onde di Arugam Bay da aprile a ottobre circa.\n\nQuesto periodo offre anche condizioni eccellenti per visitare il Triangolo Culturale (Sigiriya, Dambulla, Polonnaruwa, Anuradhapura). La regione si trova in gran parte fuori dalle due fasce di monsone e resta piacevolmente asciutta.',
      },
      {
        title: 'Scegliere il momento giusto per safari e fauna',
        body: 'Il parco nazionale di Yala è di solito migliore da maggio a settembre, quando la stagione secca concentra gli animali attorno ai punti d’acqua rimasti. Il parco chiude anche per circa un mese, di solito a settembre, per la gestione dell’habitat. Il raduno degli elefanti a Minneriya e Kaudulla raggiunge il picco da luglio a ottobre.\n\nL’avvistamento delle balene da Mirissa va circa da novembre ad aprile, e coincide bene con la stagione secca della costa sud.',
      },
      {
        title: 'Feste per cui vale la pena organizzare il viaggio',
        body: 'L’Esala Perahera di Kandy, una delle grandi processioni religiose dell’Asia, dura dieci notti tra luglio e agosto secondo il calendario lunare. Prenotate l’alloggio con mesi di anticipo se è una priorità. Il Capodanno singalese e tamil a metà aprile è una grande festa nazionale con molte chiusure: meglio pianificarlo che subirlo.\n\nIl Vesak Poya, a maggio, celebra nascita, illuminazione e morte del Buddha e porta lanterne in tutta la città e bancarelle di cibo gratuito (dansal) che vale la pena vivere se le date coincidono.',
      },
      {
        title: 'I vantaggi della bassa stagione',
        body: 'Da fine aprile a inizio giugno e da settembre a inizio novembre si è tra i due picchi del monsone. Spesso si trova un buon compromesso tra pioggia sopportabile, prezzi più bassi e meno folla nei grandi siti come Sigiriya e il Tempio del Dente. In genere si tratta di rovesci brevi e intensi nel pomeriggio, non di pioggia continua per tutto il giorno.\n\nUn autista guida privato che sa adattare il programma al meteo in tempo reale è particolarmente prezioso nella bassa stagione, quando le condizioni possono cambiare da una regione all’altra nella stessa settimana.',
      },
    ],
    faq: [
      {
        q: 'Qual è il mese migliore per visitare lo Sri Lanka?',
        a: 'Non ce n’è uno solo: dipende interamente dalle regioni che volete visitare. Febbraio è una scelta abbastanza sicura in generale, perché cade nella stagione secca sia per la costa ovest e sud sia per il Triangolo Culturale. Ma un itinerario ben progettato funziona quasi in ogni mese.',
      },
      {
        q: 'Quando è la stagione delle piogge in Sri Lanka?',
        a: 'Il monsone di sud ovest dura circa da maggio a settembre e interessa la costa ovest, la costa sud e gli altopiani. Il monsone di nord est dura circa da ottobre a gennaio e interessa la costa est e parti del Triangolo Culturale. I due si sovrappongono raramente.',
      },
      {
        q: 'Vale la pena andare in Sri Lanka in bassa stagione?',
        a: 'Sì, soprattutto per il rapporto qualità prezzo e la minore affluenza. La pioggia tropicale è di solito un forte acquazzone pomeridiano e non un’intera giornata di maltempo. Un itinerario flessibile con autista privato permette di aggirare le regioni più umide in qualsiasi data.',
      },
      {
        q: 'Quando prenotare un safari a Yala per le migliori probabilità di avvistamento?',
        a: 'Da maggio a settembre le probabilità sono in genere le migliori, perché la stagione secca concentra la fauna attorno a pochi punti d’acqua. Il parco chiude per circa un mese ogni anno, di solito a settembre, per la gestione dell’habitat.',
      },
      {
        q: 'Che tempo fa in Sri Lanka?',
        a: 'Dipende dalla costa. Con due monsoni, ovest e sud sono di solito più asciutti da dicembre a marzo, mentre l’est è spesso migliore da aprile a settembre. Il Triangolo Culturale si visita quasi tutto l’anno. Leggete la nostra guida di agosto se viaggiate durante le vacanze estive.',
      },
      {
        q: 'Lo Sri Lanka ad agosto è una buona idea?',
        a: 'Sì, per il Triangolo Culturale, Kandy (secondo le date della Perahera) e la costa est. È un mese più debole per il meteo delle spiagge di Galle, Mirissa e Hiriketiya a causa del monsone di sud ovest.',
      },
      {
        q: 'In Sri Lanka c’è una stagione dei cicloni?',
        a: 'Lo Sri Lanka si trova a sud della principale fascia ciclonica ed è colpito direttamente solo raramente. Le depressioni monsoniche possono però portare piogge forti e prolungate, soprattutto sulla costa est verso novembre.',
      },
      {
        q: 'Come prenoto un tour in Sri Lanka per avere il tempo migliore?',
        a: 'Inviateci le date di viaggio e costruiamo l’itinerario attorno ai monsoni, così trascorrete ogni giorno nella regione più asciutta. Prenotate direttamente con il nostro team locale e ricevete un preventivo gratuito.',
      },
    ],
    ctaTitle: 'Costruiamo il vostro itinerario attorno al meteo',
    ctaBody: 'I nostri tour privati con autista sono pianificati mese per mese attorno ai due monsoni dello Sri Lanka, per portarvi nelle regioni più asciutte nelle vostre date. Prenotate direttamente con il nostro team locale: preventivo gratuito, autista guida che parla inglese, nessun intermediario.',
    ctaLabel: 'Richiedi un preventivo gratuito',
    relatedTours: [
      { pageId: 'tour7', label: 'Tour di 7 giorni in Sri Lanka' },
      { pageId: 'tour5', label: 'Tour di 5 giorni in Sri Lanka' },
      { pageId: 'tours', label: 'Tutti i tour privati in Sri Lanka' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: 'Sigiriya, la Roccia del Leone' },
      { pageId: 'destElla', label: 'Ella' },
      { pageId: 'destYala', label: 'Parco nazionale di Yala' },
    ],
    relatedGuides: [
      { pageId: 'guideWildlife', label: 'Fauna dello Sri Lanka' },
      { pageId: 'guidePacking', label: 'Cosa mettere in valigia per lo Sri Lanka' },
      { pageId: 'monthAugust', label: 'Sri Lanka ad agosto' },
      { pageId: 'guidePrivateDriver', label: 'Autista privato in Sri Lanka' },
    ],
  },

  es: {
    h1: 'Cuándo viajar a Sri Lanka: clima, temporadas y mejor época mes a mes',
    lead: 'Sri Lanka tiene dos monzones que golpean costas opuestas en momentos distintos del año. Por eso casi siempre hay una región seca y soleada en algún punto de la isla. Lo importante es adaptar el itinerario a la temporada, no buscar un único mejor mes. Esta guía explica la mejor época, la temporada de lluvias y el clima por regiones para tu viaje a Sri Lanka.',
    heroAlt: 'Paisaje de Sri Lanka con buen tiempo en la mejor época para viajar',
    sections: [
      {
        title: 'Por qué Sri Lanka tiene dos temporadas secas y no una',
        body: 'El monzón del suroeste (en Sri Lanka llamado Yala) trae lluvia a la costa suroccidental y a las tierras altas aproximadamente de mayo a septiembre. El monzón del noreste (llamado Maha) trae lluvia al noreste y al Triángulo Cultural aproximadamente de octubre a enero. Las costas oeste y sur, las tierras altas y el Triángulo Cultural rara vez tienen la temporada de lluvias al mismo tiempo.\n\nPara unas vacaciones de playa en una sola región esto importa mucho. Para un tour de varios días entre regiones distintas importa menos, porque el itinerario se puede construir alrededor de las zonas más secas en tus fechas.',
      },
      {
        title: 'De diciembre a marzo: temporada alta en el oeste y el sur',
        body: 'Es la ventana más seca y soleada para Colombo, las playas del suroeste (Bentota, Mirissa, Unawatuna), Galle y las tierras altas, y por tanto también el periodo más concurrido y caro. El avistamiento de ballenas desde Mirissa también alcanza su pico en estas fechas.\n\nReserva alojamiento y plazas en los trenes panorámicos con mucha antelación si viajas en este periodo, sobre todo alrededor de Navidad, Año Nuevo y el Año Nuevo cingalés y tamil de abril.',
      },
      {
        title: 'De abril a septiembre: le toca a la costa este',
        body: 'Cuando llega el monzón del suroeste, la costa este en torno a Trincomalee y Arugam Bay se seca y se convierte en la mejor opción para la playa. A los surfistas les gustan especialmente las olas de Arugam Bay de abril a octubre aproximadamente.\n\nEste periodo ofrece además condiciones excelentes para visitar el Triángulo Cultural (Sigiriya, Dambulla, Polonnaruwa, Anuradhapura). La región queda en gran parte fuera de las dos franjas de monzón y se mantiene agradablemente seca.',
      },
      {
        title: 'Elegir el momento adecuado para safari y fauna',
        body: 'El parque nacional de Yala suele ser mejor de mayo a septiembre, cuando la estación seca concentra a los animales alrededor de los puntos de agua que quedan. El parque también cierra aproximadamente un mes, normalmente en septiembre, para la gestión del hábitat. La concentración de elefantes en Minneriya y Kaudulla alcanza su pico de julio a octubre.\n\nEl avistamiento de ballenas desde Mirissa va aproximadamente de noviembre a abril, y coincide bien con la temporada seca de la costa sur.',
      },
      {
        title: 'Fiestas por las que merece la pena organizar el viaje',
        body: 'La Esala Perahera de Kandy, una de las grandes procesiones religiosas de Asia, dura diez noches entre julio y agosto según el calendario lunar. Reserva alojamiento con meses de antelación si es una prioridad. El Año Nuevo cingalés y tamil a mediados de abril es una gran fiesta nacional con muchos cierres: mejor planificarlo que sufrirlo.\n\nEl Vesak Poya, en mayo, celebra el nacimiento, la iluminación y la muerte de Buda y trae linternas por toda la ciudad y puestos de comida gratuita (dansal) que merece la pena vivir si las fechas coinciden.',
      },
      {
        title: 'Las ventajas de la temporada baja',
        body: 'De finales de abril a principios de junio y de septiembre a principios de noviembre se está entre los dos picos del monzón. A menudo se encuentra un buen equilibrio entre lluvia soportable, precios más bajos y menos gente en los grandes sitios como Sigiriya y el Templo del Diente. Suelen ser chubascos breves e intensos por la tarde, no lluvia continua todo el día.\n\nUn conductor guía privado que sepa adaptar el programa al tiempo real es especialmente valioso en temporada baja, cuando las condiciones pueden cambiar de una región a otra en la misma semana.',
      },
    ],
    faq: [
      {
        q: '¿Cuál es el mejor mes para visitar Sri Lanka?',
        a: 'No hay uno solo: depende por completo de las regiones que quieras visitar. Febrero es una opción bastante segura en general, porque cae en la temporada seca tanto de la costa oeste y sur como del Triángulo Cultural. Pero un itinerario bien diseñado funciona casi en cualquier mes.',
      },
      {
        q: '¿Cuándo es la temporada de lluvias en Sri Lanka?',
        a: 'El monzón del suroeste dura aproximadamente de mayo a septiembre y afecta a la costa oeste, la costa sur y las tierras altas. El monzón del noreste dura aproximadamente de octubre a enero y afecta a la costa este y a partes del Triángulo Cultural. Rara vez coinciden.',
      },
      {
        q: '¿Merece la pena viajar a Sri Lanka en temporada baja?',
        a: 'Sí, sobre todo por la relación calidad precio y la menor afluencia. La lluvia tropical suele ser un fuerte chubasco por la tarde y no un día entero de mal tiempo. Un itinerario flexible con conductor privado permite esquivar las regiones más húmedas en cualquier fecha.',
      },
      {
        q: '¿Cuándo reservar un safari en Yala para tener las mejores probabilidades de avistamiento?',
        a: 'De mayo a septiembre las probabilidades suelen ser las mejores, porque la estación seca concentra la fauna alrededor de pocos puntos de agua. El parque cierra aproximadamente un mes cada año, normalmente en septiembre, para la gestión del hábitat.',
      },
      {
        q: '¿Qué tiempo hace en Sri Lanka?',
        a: 'Depende de la costa. Con dos monzones, el oeste y el sur suelen estar más secos de diciembre a marzo, mientras que el este suele ser mejor de abril a septiembre. El Triángulo Cultural se visita casi todo el año. Lee nuestra guía de agosto si viajas en las vacaciones de verano.',
      },
      {
        q: '¿Es buena idea ir a Sri Lanka en agosto?',
        a: 'Sí, para el Triángulo Cultural, Kandy (según las fechas de la Perahera) y la costa este. Es un mes más flojo para el clima de las playas de Galle, Mirissa e Hiriketiya por el monzón del suroeste.',
      },
      {
        q: '¿Hay temporada de ciclones en Sri Lanka?',
        a: 'Sri Lanka está al sur de la principal franja ciclónica y solo rara vez recibe un impacto directo. Las depresiones monzónicas sí pueden traer lluvias fuertes y prolongadas, sobre todo en la costa este hacia noviembre.',
      },
      {
        q: '¿Cómo reservo un tour por Sri Lanka para tener el mejor tiempo?',
        a: 'Envíanos tus fechas de viaje y construimos el itinerario alrededor de los monzones, para que pases cada día en la región más seca. Reserva directamente con nuestro equipo local y recibe un presupuesto gratuito.',
      },
    ],
    ctaTitle: 'Construimos tu itinerario alrededor del clima',
    ctaBody: 'Nuestros tours privados con conductor se planifican mes a mes en torno a los dos monzones de Sri Lanka, para llevarte a las regiones más secas en tus fechas. Reserva directamente con nuestro equipo local: presupuesto gratuito, conductor guía que habla inglés, sin intermediarios.',
    ctaLabel: 'Solicita un presupuesto gratuito',
    relatedTours: [
      { pageId: 'tour7', label: 'Tour de 7 días por Sri Lanka' },
      { pageId: 'tour5', label: 'Tour de 5 días por Sri Lanka' },
      { pageId: 'tours', label: 'Todos los tours privados por Sri Lanka' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: 'Sigiriya, la Roca del León' },
      { pageId: 'destElla', label: 'Ella' },
      { pageId: 'destYala', label: 'Parque nacional de Yala' },
    ],
    relatedGuides: [
      { pageId: 'guideWildlife', label: 'Fauna de Sri Lanka' },
      { pageId: 'guidePacking', label: 'Qué llevar en la maleta a Sri Lanka' },
      { pageId: 'monthAugust', label: 'Sri Lanka en agosto' },
      { pageId: 'guidePrivateDriver', label: 'Conductor privado en Sri Lanka' },
    ],
  },

  pl: {
    h1: 'Kiedy jechać na Sri Lankę: pogoda, pory roku i najlepszy termin miesiąc po miesiącu',
    lead: 'Sri Lanka ma dwa monsuny, które uderzają w przeciwne wybrzeża w różnych porach roku. Dlatego prawie zawsze gdzieś na wyspie jest sucho i słonecznie. Liczy się dopasowanie trasy do pory roku, a nie szukanie jednego najlepszego miesiąca. Ten przewodnik wyjaśnia najlepszy termin, porę deszczową i pogodę w regionach na Twoją wycieczkę na Sri Lankę.',
    heroAlt: 'Krajobraz Sri Lanki przy pięknej pogodzie w najlepszym terminie na podróż',
    sections: [
      {
        title: 'Dlaczego Sri Lanka ma dwa suche sezony, a nie jeden',
        body: 'Monsun południowo zachodni (na Sri Lance zwany Yala) przynosi deszcz na południowo zachodnie wybrzeże i w wyżyny mniej więcej od maja do września. Monsun północno wschodni (zwany Maha) przynosi deszcz na północny wschód i do Trójkąta Kulturowego mniej więcej od października do stycznia. Wybrzeża zachodnie i południowe, wyżyny i Trójkąt Kulturowy rzadko mają porę deszczową w tym samym czasie.\n\nPrzy wakacjach plażowych w jednym regionie ma to duże znaczenie. Przy wielodniowej wycieczce przez różne regiony znaczy mniej, bo trasę można zbudować wokół najsuchszych stref w Twoich terminach.',
      },
      {
        title: 'Od grudnia do marca: wysoki sezon na zachodzie i południu',
        body: 'To najsuchsze i najsłoneczniejsze okno dla Kolombo, plaż południowego zachodu (Bentota, Mirissa, Unawatuna), Galle i wyżyn, a więc także najbardziej zatłoczony i najdroższy okres. Obserwacja wielorybów z Mirissy też osiąga w tym czasie szczyt.\n\nRezerwuj noclegi i miejsca w widokowych pociągach z dużym wyprzedzeniem, jeśli jedziesz w tym okresie, zwłaszcza wokół Bożego Narodzenia, Nowego Roku i kwietniowego syngaleskiego i tamilskiego Nowego Roku.',
      },
      {
        title: 'Od kwietnia do września: kolej na wschodnie wybrzeże',
        body: 'Gdy nadchodzi monsun południowo zachodni, wschodnie wybrzeże wokół Trincomalee i Arugam Bay wysycha i staje się najlepszym wyborem na plażę. Surferzy cenią szczególnie fale w Arugam Bay mniej więcej od kwietnia do października.\n\nTen okres daje też doskonałe warunki do zwiedzania Trójkąta Kulturowego (Sigiriya, Dambulla, Polonnaruwa, Anuradhapura). Region leży w dużej mierze poza obydwoma pasami monsunowymi i pozostaje przyjemnie suchy.',
      },
      {
        title: 'Wybór właściwego momentu na safari i dziką przyrodę',
        body: 'Park Narodowy Yala jest zwykle najlepszy od maja do września, gdy pora sucha koncentruje zwierzęta wokół pozostałych wodopojów. Park zamyka się też na około miesiąc, zwykle we wrześniu, ze względu na zarządzanie siedliskami. Zgromadzenie słoni w Minneriya i Kaudulla osiąga szczyt od lipca do października.\n\nObserwacja wielorybów z Mirissy trwa mniej więcej od listopada do kwietnia i dobrze zbiega się z suchym sezonem na południowym wybrzeżu.',
      },
      {
        title: 'Święta, dla których warto zaplanować podróż',
        body: 'Esala Perahera w Kandy, jedna z wielkich procesji religijnych Azji, trwa dziesięć nocy między lipcem a sierpniem, zależnie od kalendarza księżycowego. Zarezerwuj nocleg z wielomiesięcznym wyprzedzeniem, jeśli to dla Ciebie priorytet. Syngaleski i tamilski Nowy Rok w połowie kwietnia to wielkie święto narodowe z wieloma zamknięciami: lepiej go zaplanować, niż się na nim przejechać.\n\nVesak Poya w maju świętuje narodziny, oświecenie i śmierć Buddy i przynosi lampiony w całym mieście oraz darmowe stoiska z jedzeniem (dansal), które warto przeżyć, jeśli terminy się zgrają.',
      },
      {
        title: 'Zalety niskiego sezonu',
        body: 'Od końca kwietnia do początku czerwca oraz od września do początku listopada jesteśmy między dwoma szczytami monsunu. Często można znaleźć dobry kompromis między znośnym deszczem, niższymi cenami i mniejszym tłumem w wielkich miejscach, takich jak Sigiriya i Świątynia Zęba. Zwykle to krótkie, intensywne popołudniowe ulewy, a nie ciągły deszcz przez cały dzień.\n\nPrywatny kierowca przewodnik, który potrafi dostosować program do pogody na bieżąco, jest szczególnie cenny w niskim sezonie, gdy warunki mogą się zmieniać z regionu na region w tym samym tygodniu.',
      },
    ],
    faq: [
      {
        q: 'Jaki jest najlepszy miesiąc na wizytę na Sri Lance?',
        a: 'Nie ma jednego: wszystko zależy od regionów, które chcesz odwiedzić. Luty jest dość bezpiecznym wyborem ogólnym, bo przypada na suchy sezon zarówno na zachodnim i południowym wybrzeżu, jak i w Trójkącie Kulturowym. Dobrze zaprojektowana trasa działa jednak w prawie każdym miesiącu.',
      },
      {
        q: 'Kiedy jest pora deszczowa na Sri Lance?',
        a: 'Monsun południowo zachodni trwa mniej więcej od maja do września i dotyczy zachodniego i południowego wybrzeża oraz wyżyn. Monsun północno wschodni trwa mniej więcej od października do stycznia i dotyczy wschodniego wybrzeża oraz części Trójkąta Kulturowego. Rzadko się pokrywają.',
      },
      {
        q: 'Czy warto jechać na Sri Lankę w niskim sezonie?',
        a: 'Tak, szczególnie ze względu na stosunek ceny do jakości i mniejszy tłum. Tropikalny deszcz to zwykle silna popołudniowa ulewa, a nie cały dzień złej pogody. Elastyczna trasa z prywatnym kierowcą pozwala omijać najbardziej mokre regiony w dowolnym terminie.',
      },
      {
        q: 'Kiedy zarezerwować safari w Yali, żeby mieć największe szanse na obserwacje?',
        a: 'Od maja do września szanse są zwykle najlepsze, bo pora sucha koncentruje zwierzęta wokół nielicznych wodopojów. Park zamyka się na około miesiąc w roku, zwykle we wrześniu, ze względu na zarządzanie siedliskami.',
      },
      {
        q: 'Jaka jest pogoda na Sri Lance?',
        a: 'Zależy od wybrzeża. Przy dwóch monsunach zachód i południe są zwykle najsuchsze od grudnia do marca, a wschód często lepszy od kwietnia do września. Trójkąt Kulturowy można zwiedzać prawie przez cały rok. Przeczytaj nasz przewodnik po sierpniu, jeśli jedziesz w wakacje.',
      },
      {
        q: 'Czy Sri Lanka w sierpniu to dobry pomysł?',
        a: 'Tak, dla Trójkąta Kulturowego, Kandy (zależnie od terminów Perahery) i wschodniego wybrzeża. To słabszy miesiąc pod względem pogody na plażach Galle, Mirissy i Hiriketiyi z powodu monsunu południowo zachodniego.',
      },
      {
        q: 'Czy na Sri Lance jest sezon cyklonów?',
        a: 'Sri Lanka leży na południe od głównego pasa cyklonów i tylko rzadko jest uderzana bezpośrednio. Depresje monsunowe mogą jednak przynosić silne i długotrwałe opady, szczególnie na wschodnim wybrzeżu około listopada.',
      },
      {
        q: 'Jak zarezerwować wycieczkę po Sri Lance z najlepszą pogodą?',
        a: 'Wyślij nam terminy podróży, a zbudujemy trasę wokół monsunów, tak żebyś każdy dzień spędzał w najsuchszym regionie. Rezerwuj bezpośrednio u naszego lokalnego zespołu i otrzymaj bezpłatną wycenę.',
      },
    ],
    ctaTitle: 'Zbudujemy Twoją trasę wokół pogody',
    ctaBody: 'Nasze prywatne wycieczki z kierowcą są planowane miesiąc po miesiącu wokół dwóch monsunów Sri Lanki, żeby w Twoich terminach zawieźć Cię do najsuchszych regionów. Rezerwuj bezpośrednio u naszego lokalnego zespołu: bezpłatna wycena, kierowca przewodnik mówiący po angielsku, bez pośredników.',
    ctaLabel: 'Poproś o bezpłatną wycenę',
    relatedTours: [
      { pageId: 'tour7', label: 'Wycieczka 7 dni po Sri Lance' },
      { pageId: 'tour5', label: 'Wycieczka 5 dni po Sri Lance' },
      { pageId: 'tours', label: 'Wszystkie prywatne wycieczki po Sri Lance' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: 'Sigiriya, Lwia Skała' },
      { pageId: 'destElla', label: 'Ella' },
      { pageId: 'destYala', label: 'Park Narodowy Yala' },
    ],
    relatedGuides: [
      { pageId: 'guideWildlife', label: 'Dzika przyroda Sri Lanki' },
      { pageId: 'guidePacking', label: 'Co spakować na Sri Lankę' },
      { pageId: 'monthAugust', label: 'Sri Lanka w sierpniu' },
      { pageId: 'guidePrivateDriver', label: 'Prywatny kierowca na Sri Lance' },
    ],
  },

  ru: {
    h1: 'Когда ехать на Шри Ланку: погода, сезоны и лучшее время месяц за месяцем',
    lead: 'На Шри Ланке два муссона, которые обрушиваются на противоположные побережья в разное время года. Поэтому почти всегда где нибудь на острове сухо и солнечно. Важно подобрать маршрут под сезон, а не искать один лучший месяц. Это руководство объясняет лучшее время, сезон дождей и погоду по регионам для вашей поездки на Шри Ланку.',
    heroAlt: 'Пейзаж Шри Ланки в хорошую погоду в лучшее время для поездки',
    sections: [
      {
        title: 'Почему на Шри Ланке два сухих сезона, а не один',
        body: 'Юго западный муссон (на Шри Ланке его называют Яла) приносит дожди на юго западное побережье и в горы примерно с мая по сентябрь. Северо восточный муссон (Маха) приносит дожди на северо восток и в Культурный треугольник примерно с октября по январь. Западное и южное побережья, горы и Культурный треугольник редко имеют сезон дождей одновременно.\n\nДля пляжного отдыха в одном регионе это очень важно. Для многодневного тура по разным регионам это значит меньше, потому что маршрут можно построить вокруг самых сухих зон в ваши даты.',
      },
      {
        title: 'С декабря по март: высокий сезон на западе и юге',
        body: 'Это самое сухое и солнечное окно для Коломбо, пляжей юго запада (Бентота, Мирисса, Унаватуна), Галле и гор, а значит, и самый многолюдный и дорогой период. Наблюдение за китами из Мириссы тоже достигает пика в это время.\n\nБронируйте проживание и места в панорамных поездах заранее, если едете в этот период, особенно вокруг Рождества, Нового года и апрельского сингальского и тамильского Нового года.',
      },
      {
        title: 'С апреля по сентябрь: очередь восточного побережья',
        body: 'Когда приходит юго западный муссон, восточное побережье вокруг Тринкомали и Аругам Бэй высыхает и становится лучшим выбором для пляжа. Сёрферы особенно ценят волны в Аругам Бэй примерно с апреля по октябрь.\n\nЭтот период также даёт отличные условия для осмотра Культурного треугольника (Сигирия, Дамбулла, Полоннарува, Анурадхапура). Регион в основном лежит вне обоих муссонных поясов и остаётся приятно сухим.',
      },
      {
        title: 'Как выбрать время для сафари и дикой природы',
        body: 'Национальный парк Яла обычно лучше всего с мая по сентябрь, когда сухой сезон собирает животных у оставшихся водопоев. Парк также закрывается примерно на месяц, обычно в сентябре, для управления средой обитания. Сбор слонов в Миннерии и Каудулле достигает пика с июля по октябрь.\n\nНаблюдение за китами из Мириссы идёт примерно с ноября по апрель и хорошо совпадает с сухим сезоном на южном побережье.',
      },
      {
        title: 'Праздники, ради которых стоит планировать поездку',
        body: 'Эсала Перахера в Канди, одна из великих религиозных процессий Азии, длится десять ночей между июлем и августом, в зависимости от лунного календаря. Бронируйте проживание за несколько месяцев, если это для вас приоритет. Сингальский и тамильский Новый год в середине апреля это большой национальный праздник с множеством закрытых заведений: лучше его запланировать, чем на него наткнуться.\n\nВесак Поя в мае отмечает рождение, просветление и смерть Будды и приносит фонари по всему городу и бесплатные пункты питания (дансал), которые стоит увидеть, если даты совпадают.',
      },
      {
        title: 'Преимущества низкого сезона',
        body: 'С конца апреля до начала июня и с сентября до начала ноября мы находимся между двумя пиками муссона. Часто можно найти хороший компромисс между терпимым дождём, более низкими ценами и меньшим количеством людей в крупных местах, таких как Сигирия и храм Зуба. Обычно это короткие, сильные послеполуденные ливни, а не непрерывный дождь весь день.\n\nЧастный водитель гид, который умеет подстраивать программу под погоду на ходу, особенно ценен в низкий сезон, когда условия могут меняться от региона к региону в течение одной недели.',
      },
    ],
    faq: [
      {
        q: 'Какой месяц лучший для поездки на Шри Ланку?',
        a: 'Единого нет: всё зависит от регионов, которые вы хотите посетить. Февраль довольно надёжный общий выбор, так как он приходится на сухой сезон и на западном и южном побережье, и в Культурном треугольнике. Но хорошо спланированный маршрут работает почти в любой месяц.',
      },
      {
        q: 'Когда на Шри Ланке сезон дождей?',
        a: 'Юго западный муссон идёт примерно с мая по сентябрь и касается западного и южного побережья и гор. Северо восточный муссон идёт примерно с октября по январь и касается восточного побережья и части Культурного треугольника. Они редко совпадают.',
      },
      {
        q: 'Стоит ли ехать на Шри Ланку в низкий сезон?',
        a: 'Да, особенно из за соотношения цены и качества и меньшего количества людей. Тропический дождь обычно это сильный ливень после полудня, а не целый день плохой погоды. Гибкий маршрут с частным водителем позволяет обходить самые мокрые регионы в любой срок.',
      },
      {
        q: 'Когда бронировать сафари в Яле, чтобы шансов увидеть животных было больше всего?',
        a: 'С мая по сентябрь шансы обычно лучше всего, потому что сухой сезон собирает животных вокруг немногих водопоев. Парк закрывается примерно на месяц в году, обычно в сентябре, для управления средой обитания.',
      },
      {
        q: 'Какая погода на Шри Ланке?',
        a: 'Зависит от побережья. При двух муссонах запад и юг обычно самые сухие с декабря по март, а восток чаще лучше с апреля по сентябрь. Культурный треугольник можно осматривать почти круглый год. Прочитайте наше руководство по августу, если едете в летние каникулы.',
      },
      {
        q: 'Хорошая ли идея Шри Ланка в августе?',
        a: 'Да, для Культурного треугольника, Канди (в зависимости от дат Перахеры) и восточного побережья. Это более слабый месяц по погоде на пляжах Галле, Мириссы и Хиритикии из за юго западного муссона.',
      },
      {
        q: 'Есть ли на Шри Ланке сезон циклонов?',
        a: 'Шри Ланка лежит к югу от основного пояса циклонов, и прямой удар случается редко. Муссонные депрессии всё же могут приносить сильные и затяжные осадки, особенно на восточном побережье около ноября.',
      },
      {
        q: 'Как забронировать тур по Шри Ланке с лучшей погодой?',
        a: 'Пришлите даты поездки, и мы построим маршрут вокруг муссонов, чтобы каждый день вы проводили в самом сухом регионе. Бронируйте напрямую у нашей местной команды и получите бесплатный расчёт.',
      },
    ],
    ctaTitle: 'Построим ваш маршрут вокруг погоды',
    ctaBody: 'Наши частные туры с водителем планируются месяц за месяцем вокруг двух муссонов Шри Ланки, чтобы в ваши даты довезти вас до самых сухих регионов. Бронируйте напрямую у нашей местной команды: бесплатный расчёт, водитель гид говорит по английски, без посредников.',
    ctaLabel: 'Получить бесплатный расчёт',
    relatedTours: [
      { pageId: 'tour7', label: '7 дневный частный тур' },
      { pageId: 'tour5', label: '5 дневный частный тур' },
      { pageId: 'tours', label: 'Все частные туры по Шри Ланке' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: 'Сигирия, Львиная скала' },
      { pageId: 'destElla', label: 'Элла' },
      { pageId: 'destYala', label: 'Национальный парк Яла' },
    ],
    relatedGuides: [
      { pageId: 'guideWildlife', label: 'Дикая природа' },
      { pageId: 'guidePacking', label: 'Что взять с собой' },
      { pageId: 'monthAugust', label: 'Шри Ланка в августе' },
      { pageId: 'guidePrivateDriver', label: 'Частный водитель гид' },
    ],
  },

  nl: {
    h1: 'Beste reistijd voor Sri Lanka: weer, seizoenen en de beste periode per maand',
    lead: 'Sri Lanka heeft twee moessons die in verschillende periodes van het jaar tegenovergestelde kusten treffen. Daarom is het bijna altijd ergens op het eiland droog en zonnig. Het gaat erom uw route aan het seizoen aan te passen, niet om de ene beste maand te zoeken. Deze gids legt uit wat de beste reistijd is, wanneer het regenseizoen valt en hoe het weer per regio is voor uw reis naar Sri Lanka.',
    heroAlt: 'Landschap van Sri Lanka bij mooi weer in de beste reistijd',
    sections: [
      {
        title: 'Waarom Sri Lanka twee droge seizoenen heeft en niet één',
        body: 'De zuidwestmoesson (op Sri Lanka Yala genoemd) brengt ongeveer van mei tot september regen naar de zuidwestkust en het hoogland. De noordoostmoesson (Maha) brengt ongeveer van oktober tot januari regen naar het noordoosten en de Culturele Driehoek. De west en zuidkust, het hoogland en de Culturele Driehoek hebben zelden tegelijk regenseizoen.\n\nBij een strandvakantie in één regio is dat erg belangrijk. Bij een rondreis van meerdere dagen door verschillende regio\'s betekent het minder, omdat u de route kunt opbouwen rond de droogste zones in uw periode.',
      },
      {
        title: 'December tot maart: hoogseizoen aan de west en zuidkust',
        body: 'Dit is het droogste en zonnigste venster voor Colombo, de stranden van het zuidwesten (Bentota, Mirissa, Unawatuna), Galle en het hoogland, en dus ook de drukste en duurste periode. Het walvissen spotten vanuit Mirissa bereikt dan ook zijn hoogtepunt.\n\nBoek verblijven en plaatsen in de panoramatreinen ruim van tevoren als u in deze periode reist, vooral rond Kerstmis, Nieuwjaar en het Singalese en Tamil Nieuwjaar in april.',
      },
      {
        title: 'April tot september: de beurt aan de oostkust',
        body: 'Zodra de zuidwestmoesson aanbreekt, droogt de oostkust rond Trincomalee en Arugam Bay op en wordt die de beste keuze voor het strand. Surfers waarderen vooral de golven in Arugam Bay ongeveer van april tot oktober.\n\nDeze periode biedt ook uitstekende omstandigheden voor de Culturele Driehoek (Sigiriya, Dambulla, Polonnaruwa, Anuradhapura). De regio ligt grotendeels buiten beide moessongordels en blijft aangenaam droog.',
      },
      {
        title: 'Het juiste moment kiezen voor safari en wilde dieren',
        body: 'Yala National Park is meestal het best van mei tot september, als het droge seizoen dieren rond de overgebleven drinkplaatsen samenbrengt. Het park sluit ook ongeveer een maand, meestal in september, voor habitatbeheer. De bijeenkomst van olifanten in Minneriya en Kaudulla piekt van juli tot oktober.\n\nHet walvissen spotten vanuit Mirissa loopt ongeveer van november tot april en valt goed samen met het droge seizoen aan de zuidkust.',
      },
      {
        title: 'Feesten om uw reis omheen te plannen',
        body: 'De Esala Perahera in Kandy, een van de grote religieuze optochten van Azië, duurt tien nachten tussen juli en augustus, afhankelijk van de maankalender. Boek maanden van tevoren een verblijf als dit uw prioriteit is. Het Singalese en Tamil Nieuwjaar half april is een groot nationaal feest met veel gesloten plekken: plan het liever in dan ertegenaan te lopen.\n\nVesak Poya in mei viert de geboorte, verlichting en dood van Boeddha en brengt lantaarns door de hele stad en gratis eetstandjes (dansal), die u zeker moet meemaken als de data kloppen.',
      },
      {
        title: 'Voordelen van het laagseizoen',
        body: 'Van eind april tot begin juni en van september tot begin november zitten we tussen twee moessonpieken. Vaak vindt u een goed compromis tussen draaglijke regen, lagere prijzen en minder mensen bij grote bezienswaardigheden zoals Sigiriya en de Tempel van de Tand. Meestal zijn het korte, hevige regenbuien in de middag en geen aanhoudende regen de hele dag.\n\nEen privéchauffeur gids die het programma onderweg aan het weer kan aanpassen, is in het laagseizoen extra waardevol, wanneer de omstandigheden in dezelfde week van regio tot regio kunnen verschillen.',
      },
    ],
    faq: [
      {
        q: 'Wat is de beste maand om Sri Lanka te bezoeken?',
        a: 'Er is er geen enkele: alles hangt af van de regio\'s die u wilt bezoeken. Februari is een vrij veilige algemene keuze, omdat het zowel aan de west en zuidkust als in de Culturele Driehoek droog seizoen is. Een goed ontworpen route werkt echter in bijna elke maand.',
      },
      {
        q: 'Wanneer is het regenseizoen op Sri Lanka?',
        a: 'De zuidwestmoesson loopt ongeveer van mei tot september en treft de west en zuidkust en het hoogland. De noordoostmoesson loopt ongeveer van oktober tot januari en treft de oostkust en een deel van de Culturele Driehoek. Ze vallen zelden samen.',
      },
      {
        q: 'Is het de moeite waard om in het laagseizoen naar Sri Lanka te gaan?',
        a: 'Ja, vooral vanwege de verhouding tussen prijs en kwaliteit en de rustigere plekken. Tropische regen is meestal een hevige bui in de middag en geen hele dag slecht weer. Met een flexibele route en een privéchauffeur mijdt u in elke periode de natste regio\'s.',
      },
      {
        q: 'Wanneer boek ik een safari in Yala voor de meeste kans op waarnemingen?',
        a: 'Van mei tot september zijn de kansen meestal het grootst, omdat het droge seizoen dieren rond de weinige drinkplaatsen samenbrengt. Het park sluit ongeveer een maand per jaar, meestal in september, voor habitatbeheer.',
      },
      {
        q: 'Hoe is het weer op Sri Lanka?',
        a: 'Het hangt van de kust af. Met twee moessons zijn west en zuid meestal het droogst van december tot maart en is het oosten vaak beter van april tot september. De Culturele Driehoek kunt u bijna het hele jaar bezoeken. Lees onze gids over augustus als u in de zomervakantie reist.',
      },
      {
        q: 'Is Sri Lanka in augustus een goed idee?',
        a: 'Ja, voor de Culturele Driehoek, Kandy (afhankelijk van de data van de Perahera) en de oostkust. Het is een zwakkere maand qua weer op de stranden van Galle, Mirissa en Hiriketiya door de zuidwestmoesson.',
      },
      {
        q: 'Is er op Sri Lanka een cyclonenseizoen?',
        a: 'Sri Lanka ligt ten zuiden van de belangrijkste cyclonengordel en wordt zelden rechtstreeks getroffen. Moessondepressies kunnen echter hevige en langdurige regen brengen, vooral aan de oostkust rond november.',
      },
      {
        q: 'Hoe boek ik een rondreis door Sri Lanka met het beste weer?',
        a: 'Stuur ons uw reisdata en wij bouwen de route rond de moessons zodat u elke dag in de droogste regio doorbrengt. Boek rechtstreeks bij ons lokale team en ontvang een gratis offerte.',
      },
    ],
    ctaTitle: 'Wij bouwen uw route rond het weer',
    ctaBody: 'Onze privérondreizen met chauffeur worden maand voor maand gepland rond de twee moessons van Sri Lanka, zodat wij u in uw periode naar de droogste regio\'s brengen. Boek rechtstreeks bij ons lokale team: gratis offerte, Engels sprekende chauffeur gids, geen tussenpersonen.',
    ctaLabel: 'Vraag een gratis offerte aan',
    relatedTours: [
      { pageId: 'tour7', label: '7 daagse privérondreis' },
      { pageId: 'tour5', label: '5 daagse privérondreis' },
      { pageId: 'tours', label: 'Alle privérondreizen Sri Lanka' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: 'Sigiriya, de Leeuwenrots' },
      { pageId: 'destElla', label: 'Ella' },
      { pageId: 'destYala', label: 'Yala National Park' },
    ],
    relatedGuides: [
      { pageId: 'guideWildlife', label: 'Wilde dieren' },
      { pageId: 'guidePacking', label: 'Paklijst' },
      { pageId: 'monthAugust', label: 'Sri Lanka in augustus' },
      { pageId: 'guidePrivateDriver', label: 'Privéchauffeur' },
    ],
  },
  ja: {
    h1: 'スリランカを訪れるのに最適な時期：月別ガイド',
    lead:
      'スリランカには、異なる時期に反対側の海岸を襲う二つのモンスーンがあり、島のどこかには、ほぼ必ず乾いて晴れた地域があります。本当に大切なのは、一つの「最高の」月を探すことではなく、旅程を季節に合わせることです。',
    heroAlt: 'スリランカの海岸の、日が差すビーチとヤシの木',
    sections: [
      {
        title: 'スリランカの乾季が、一つではなく二つある理由',
        body: 'ヤラ・モンスーンは、およそ5月から9月に、南西海岸と高原地帯に雨をもたらし、マハ・モンスーンは、およそ10月から1月に、北東部と文化三角地帯に雨をもたらします。つまり、西海岸と南海岸、高原地帯、文化三角地帯が、同時に雨季になることは、まれです。\n\n一つの地域のビーチ休暇では、これが非常に大切ですが、地域間を移動する複数日の周遊では、旅行の日程に最も乾いている地域を中心に旅程を組めるため、重要度は下がります。',
      },
      {
        title: '12月から3月：西海岸と南海岸のピークシーズン',
        body: 'コロンボ、南西のビーチ（ベントタ、ミリッサ、ウナワトゥナ）、ゴール、高原地帯にとって、最も乾燥して晴れる時期で、そのため、最も混み、料金も最も高くなります。ミリッサ沖のホエールウォッチングも、この時期がピークです。\n\nこの時期の旅行は、特にクリスマス、年末年始、4月のシンハラ・タミル新年の前後は、宿泊と景色のよい列車の座席を、かなり前に予約してください。',
      },
      {
        title: '4月から9月：東海岸の出番',
        body: '南西モンスーンが来ると、トリンコマリーとアルガム湾周辺の東海岸が乾き、ビーチの、よりよい選択肢になり、特にサーファーは、およそ4月から10月に、アルガム湾の波を好みます。\n\nこの時期は、文化三角地帯（シーギリヤ、ダンブッラ、ポロンナルワ、アヌラーダプラ）の観光にも、非常によい条件です。この地域は、二つのモンスーン地帯の大部分の外にあり、心地よく乾燥した状態が続きます。',
      },
      {
        title: '野生動物とサファリの時期の選び方',
        body: 'ヤーラ国立公園は、一般的に、乾季に動物が残った水場の周りに集まる、5月から9月が最適で、公園は、生息地の管理のため、約1か月、通常は9月に閉鎖されます。ミンネリヤとカウドゥッラのゾウの「集まり」は、7月から10月がピークです。\n\nミリッサのホエールウォッチングは、およそ11月から4月で、南海岸の乾季とうまく重なります。',
      },
      {
        title: '旅行の時期を合わせる価値のある祭り',
        body: 'アジア屈指の宗教行列の一つ、キャンディのエサラ・ペラヘラ祭は、太陰暦に従い、7月または8月の10夜にわたって行われ、優先する場合は、宿泊を数か月前に予約してください。4月中旬のシンハラ・タミル新年は、広範囲で店が閉まる国民の大きな休日で、避けるのではなく、それに合わせて計画する価値があります。\n\n釈迦の誕生、悟り、入滅を記念する5月のウェサック・ポーヤは、街じゅうの提灯の飾りと、無料の屋台（ダンサラ）をもたらし、日程が合えば、体験する価値があります。',
      },
      {
        title: 'シーズンの前後に旅行する利点',
        body: '4月下旬から6月上旬と、9月から11月上旬は、二つのモンスーンのピークの間にあたり、扱いやすい雨、低めの料金、シーギリヤや仏歯寺などの主要な遺跡の、より少ない混雑を、バランスよく得られることが多いです。この時期は、一日中の雨ではなく、短く激しい午後のにわか雨が典型です。\n\n天気に応じて、その日の計画をリアルタイムで調整できる専用車のドライバーガイドは、同じ週の中でも地域ごとに状況が変わるシーズンの前後に、特に頼りになります。',
      },
    ],
    faq: [
      {
        q: 'スリランカを訪れるのに、一番よい月はどれですか？',
        a: '一つに決められません。訪れる地域によって、すべて変わります。2月は、西海岸と南海岸、文化三角地帯の両方が乾季に入るため、比較的安全な万能の選択ですが、よく計画された旅程なら、ほぼどの月でも成り立ちます。',
      },
      {
        q: 'スリランカの雨季は、いつですか？',
        a: '南西モンスーンは、およそ5月から9月で、西海岸、南海岸、高原地帯に影響します。北東モンスーンは、およそ10月から1月で、東海岸と文化三角地帯の一部に影響します。二つが重なることは、まれです。',
      },
      {
        q: 'スリランカは、オフシーズンでも訪れる価値がありますか？',
        a: 'はい、特にお得さと少ない混雑の点で。熱帯の雨は、通常、一日中ではなく、激しい午後のにわか雨で、柔軟な専用車の旅程なら、その日に最も雨の多い地域を避けて回れます。',
      },
      {
        q: 'ヤーラのサファリは、最もよく見つかるよう、いつ予約すべきですか？',
        a: '一般的に、5月から9月が、乾季に野生動物が少ない水場に集まるため、最もよい確率です。公園は、生息地の管理のため、毎年約1か月、通常は9月に閉鎖されます。',
      },
      {
        q: 'スリランカの天気は、どのようなものですか？',
        a: '訪れる海岸によって異なります。二つのモンスーンのため、西と南は、通常12月から3月が最も乾燥し、東は、4月から9月のほうがよいことが多いです。文化三角地帯は、一年のほとんどで訪れられます。夏休みに旅行する場合は、8月のガイドをご覧ください。',
      },
      {
        q: '8月のスリランカは、良い選択ですか？',
        a: 'はい、文化三角地帯、キャンディ（ペラヘラ祭の時期が合えば）、東海岸には向いています。南西モンスーンのため、ゴール、ミリッサ、ヒリケティヤのビーチの天気には、弱い月です。',
      },
      {
        q: 'スリランカには、ハリケーンまたはサイクロンのシーズンがありますか？',
        a: 'スリランカは、主なサイクロンの帯の南にあり、直撃はまれですが、モンスーンの低気圧が、特に11月ごろの東海岸に、強く長引く雨をもたらすことがあります。',
      },
      {
        q: '最もよい天気のスリランカツアーは、どう予約しますか？',
        a: '旅行の日程をお知らせください。モンスーンを考慮してルートを組み、毎日、最も乾燥した地域で過ごせるようにします。現地チームに直接ご予約いただき、無料でお見積もりを受け取れます。',
      },
    ],
    ctaTitle: '天気に合わせて、旅程を組みます',
    ctaBody: '専用車ドライバー付きのツアーを、スリランカの二つのモンスーンに合わせ、月ごとに計画し、旅行の日程に最も乾燥している地域へ導きます。現地チームに直接ご予約ください。無料でお見積もり、英語を話すドライバーガイド、仲介なしです。',
    ctaLabel: '無料でお見積もり',
    relatedTours: [
      { pageId: 'tour7', label: '7日間のスリランカ貸切ツアー' },
      { pageId: 'tour5', label: '5日間のスリランカツアー' },
      { pageId: 'tours', label: 'スリランカ貸切ツアーの全プラン' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: 'シーギリヤ' },
      { pageId: 'destElla', label: 'エッラ' },
      { pageId: 'destYala', label: 'ヤーラ国立公園' },
    ],
    relatedGuides: [
      { pageId: 'guideWildlife', label: 'スリランカの野生動物ガイド' },
      { pageId: 'guidePacking', label: 'スリランカの持ち物ガイド' },
      { pageId: 'monthAugust', label: '8月のスリランカ' },
      { pageId: 'guidePrivateDriver', label: 'ドライバーガイド' },
    ],
  },
  zh: {
    h1: '最佳造訪斯里蘭卡時間：逐月指南',
    lead: '斯里蘭卡有兩個季風，在一年中的不同時間吹向相反的海岸，所以島上幾乎總有某個地方是乾燥而晴朗的。真正的技巧是讓您的行程配合季節，而不是尋找唯一的「最佳」月份。',
    heroAlt: '斯里蘭卡海岸的陽光沙灘與棕櫚樹',
    sections: [
      {
        title: '為什麼斯里蘭卡有兩個乾季，而不是一個',
        body:
          '西南季風大約在5月至9月為西南海岸與高地帶來降雨，而東北季風大約在10月至1月為東北部與文化三角區帶來降雨。這代表西海岸與南部海岸、高地與文化三角區，很少在同一時間進入雨季。\n\n對於只待在單一地區的海灘假期，這一點非常重要；但對於在各區域之間移動的多日環島行程，影響較小，因為行程可以依旅行日期，安排在最乾燥的地區。',
      },
      {
        title: '12月至3月：西部與南部的旺季',
        body:
          '這是可倫坡、西南部海灘（本托塔、米瑞莎、烏納瓦圖納）、加勒與高地最乾燥、最晴朗的時期，因此也是最繁忙、最昂貴的旅行時段。米瑞莎外海的賞鯨也在這段期間達到高峰。\n\n如果在這段期間旅行，請提早預訂住宿與風景火車座位，特別是聖誕節、新年前後，以及4月的僧伽羅與泰米爾新年。',
      },
      {
        title: '4月至9月：輪到東海岸',
        body:
          '當西南季風到來時，亭可馬里與阿魯甘灣一帶的東海岸轉為乾燥，成為較佳的海灘選擇，衝浪者尤其偏愛阿魯甘灣大約4月至10月的浪況。\n\n這段時期也很適合遊覽文化三角區（錫吉里耶、丹布勒、波隆納魯瓦、阿努拉德普勒），因為該區大致位於兩個季風帶之外，天氣乾燥舒適。',
      },
      {
        title: '安排野生動物與野生動物遊的時間',
        body:
          '亞拉國家公園通常在5月至9月最佳，這時乾季讓動物集中在剩餘的水坑周圍；公園每年也會關閉約一個月，通常在9月，進行棲地管理。明尼里亞與考杜拉的大象「聚集」在7月至10月達到高峰。\n\n從米瑞莎出發的賞鯨，大約從11月進行到4月，與南部海岸的乾季完美重疊。',
      },
      {
        title: '值得配合安排旅行的節慶',
        body:
          '康提的埃薩拉佩拉赫拉，是亞洲最盛大的宗教遊行之一，依農曆在7月或8月舉行十個夜晚；如果這是您的重點，請提前數月預訂住宿。4月中旬的僧伽羅與泰米爾新年是重要的全國假期，許多地方會休息，值得事先規劃，而不是臨時碰上。\n\n5月的衛塞波雅日紀念佛陀誕生、成道與涅槃，全城會有燈籠展示與免費食物攤（dansal），如果日期吻合，非常值得體驗。',
      },
      {
        title: '選擇平季旅行的理由',
        body:
          '4月下旬至6月初，以及9月至11月初，位於兩個季風高峰之間，通常能帶來可接受的降雨、較低的價格，以及錫吉里耶與佛牙寺等主要景點較少的人潮。這些時期的典型情況是短暫而強烈的午後陣雨，而不是整日下雨。\n\n在平季，天氣可能在同一週內因地區而異，這時能隨天氣即時調整當天計畫的專屬司機兼導遊，特別有價值。',
      },
    ],
    faq: [
      {
        q: '造訪斯里蘭卡最好的單一月份是哪個月？',
        a: '沒有單一答案，完全取決於您打算去哪些地區。2月是相對穩妥的全方位選擇，因為它同時落在西南海岸與文化三角區的乾季，但規劃良好的行程幾乎在任何月份都行得通。',
      },
      {
        q: '斯里蘭卡的雨季是什麼時候？',
        a: '西南季風大約在5月至9月，影響西海岸、南部海岸與高地；東北季風大約在10月至1月，影響東海岸與部分文化三角區。兩者很少重疊。',
      },
      {
        q: '斯里蘭卡在淡季值得去嗎？',
        a: '值得，尤其是看重性價比與較少人潮的話。熱帶的雨通常是午後的強陣雨，而不是整天泡湯，彈性的專屬司機行程也能在任何日期繞開最潮濕的地區。',
      },
      {
        q: '什麼時候預訂亞拉野生動物遊，看到動物的機會最好？',
        a: '5月至9月通常機會最好，因為乾季讓野生動物集中在較少的水坑周圍。公園每年關閉約一個月，通常在9月，進行棲地管理。',
      },
      {
        q: '斯里蘭卡的天氣如何？',
        a:
          '這取決於您去哪一側海岸。兩個季風代表西部與南部通常在12月至3月最乾燥，而東部往往在4月至9月較好。文化三角區大部分時間都適合造訪。如果您在暑假期間旅行，請參考我們的8月指南。',
      },
      {
        q: '8月去斯里蘭卡是好主意嗎？',
        a: '適合，如果是去文化三角區、康提（在佩拉赫拉的時間允許下）與東海岸。由於西南季風，加勒、米瑞莎與希里克提亞的海灘天氣在這個月較弱。',
      },
      {
        q: '斯里蘭卡有颶風或氣旋季嗎？',
        a: '斯里蘭卡位於主要氣旋帶以南，很少被直接襲擊，不過季風低壓可能帶來嚴重而持續的降雨，特別是11月前後的東海岸。',
      },
      {
        q: '如何預訂天氣最好的斯里蘭卡行程？',
        a: '告訴我們您的旅行日期，我們會依季風規劃路線，讓您每天都待在最乾燥的地區。您直接向我們的當地團隊預訂，並收到免費報價。',
      },
    ],
    ctaTitle: '讓我們依天氣為您規劃行程',
    ctaBody: '我們的專屬司機行程，依照斯里蘭卡兩個季風逐月規劃，把您帶往旅行日期最乾燥的地區。直接向我們的當地團隊預訂：免費報價、說英語的司機兼導遊，沒有中間商。',
    ctaLabel: '取得免費報價',
    relatedTours: [
      { pageId: 'tour7', label: '7天斯里蘭卡專屬行程' },
      { pageId: 'tour5', label: '5天斯里蘭卡行程' },
      { pageId: 'tours', label: '所有斯里蘭卡專屬行程套裝' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: '錫吉里耶' },
      { pageId: 'destElla', label: '艾拉' },
      { pageId: 'destYala', label: '亞拉國家公園' },
    ],
    relatedGuides: [
      { pageId: 'guideWildlife', label: '斯里蘭卡野生動物指南' },
      { pageId: 'guidePacking', label: '斯里蘭卡行李打包指南' },
      { pageId: 'monthAugust', label: '8月的斯里蘭卡' },
      { pageId: 'guidePrivateDriver', label: '專屬司機兼導遊' },
    ],
  },
};
