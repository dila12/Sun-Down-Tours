import type { ArticleContent } from '../articles/types';

/**
 * Sri Lanka wildlife guide (pageId: guideWildlife).
 * English is the full BaseArticle; other locales overlay text by index.
 */
export const WILDLIFE_GUIDE: ArticleContent = {
  en: {
    h1: 'Sri Lanka Wildlife Tours: Elephants, Leopards, Whales and Where to See Them',
    lead: 'For an island roughly the size of Ireland, Sri Lanka packs an extraordinary density of wildlife Asian elephants in open grasslands, leopards in dry forest, blue whales off the south coast and endemic birds in rainforest pockets. The trick is matching species to the right park and season, not trying to see everything in one rushed morning.',
    heroImage: 'assets/img/5daysTours/45.webp',
    heroAlt: 'Wild elephants grazing in a Sri Lankan national park',
    sections: [
      {
        id: 'elephants',
        title: 'Elephants: the island’s most reliable wildlife encounter',
        body: 'Sri Lanka holds one of the largest Asian elephant populations in the region, and several parks make sightings almost routine rather than lucky. Udawalawe National Park, in the south central dry zone, is the most dependable choice for families open terrain, a large resident herd and shorter drives than Yala often mean elephants within the first hour.\n\nMinneriya and Kaudulla national parks, near Sigiriya, are famous for “The Gathering” from roughly July to October, when hundreds of elephants converge on the receding tank edges. It is seasonal and weather dependent, but when conditions align it is one of Asia’s great wildlife spectacles.',
      },
      {
        id: 'leopards',
        title: 'Leopards: Yala’s star, Wilpattu’s quieter alternative',
        body: 'Yala Block I holds one of the world’s highest leopard densities, which sounds impressive until you remember leopards are solitary, nocturnal and perfectly camouflaged. A good morning drive with a patient tracker still gives reasonable odds; back to back drives improve them further. Crowds, especially around weekends and public holidays, can reduce the experience start early and accept that a sighting is never guaranteed.\n\nWilpattu National Park, on the north west coast, offers a more forested, less congested setting with leopards, sloth bears and birdlife. It suits travellers who prefer fewer jeeps over the highest headline density.',
      },
      {
        id: 'whalesAndMarine',
        title: 'Whales, dolphins and coastal wildlife',
        body: 'Mirissa and Kalpitiya are the two main whale watching bases. Blue whales and sperm whales appear off Mirissa roughly from November to April, overlapping the south coast’s dry season; boats leave early and conditions are best on calm mornings. Kalpitiya suits a different calendar dolphins year round and sperm whales in deeper offshore windows and works well combined with Wilpattu or the north west coast.\n\nTurtle hatcheries along the south coast are educational rather than wild encounters; if ethics matter to you, favour centres that release hatchlings properly and avoid venues that keep adult turtles in tanks for display.',
      },
      {
        id: 'birdlife',
        title: 'Birds and smaller mammals worth the detour',
        body: 'Bundala National Park, near Hambantota, is an Ramsar wetland stronghold for migratory waders, flamingos and saltwater crocodiles excellent for birders and often overlooked on standard round tours. Sinharaja Forest Reserve, a UNESCO rainforest, holds a high proportion of Sri Lanka’s endemic birds and is best explored on foot with a local guide rather than from a jeep.\n\nSmaller parks like Gal Oya (boat safaris on the reservoir) and Horton Plains (sambar deer and highland birds) reward travellers who want variety beyond the Yala to Udawalawe axis.',
      },
      {
        id: 'parkGuide',
        title: 'Choosing between Yala, Udawalawe, Minneriya and Wilpattu',
        body: 'Yala: best for leopards, varied habitat and combined cultural triangle itineraries, but busy and closed for roughly a month each year (usually September) for maintenance. Udawalawe: best for elephants, especially with children or limited time. Minneriya/Kaudulla: seasonal elephant gatherings near Sigiriya check water levels before booking. Wilpattu: quieter leopard and bear country with a longer, more forested drive.\n\nMost One Week round tours sensibly include one or two parks, not four. Your driver guide can sequence parks by season, driving time and what you have already seen elsewhere in Asia.',
      },
      {
        id: 'ethicsAndSeasons',
        title: 'Ethics, seasons and responsible viewing',
        body: 'Stay inside the jeep unless the park rules explicitly allow otherwise; never encourage drivers to chase animals, block their path or crowd mothers with calves. Flash photography and loud behaviour stress wildlife binoculars and patience beat close ups every time.\n\nDry season months (roughly May to September in the south east parks, November to April for whales) concentrate animals at water and improve visibility. Monsoon rain rarely cancels safaris entirely but can mean muddy tracks and fewer cats on the move. Pair park choice with our best time guide and book jeeps through reputable operators rather than ad hoc touts at the gate.',
      },
    ],
    faq: [
      {
        q: 'Which park is best for seeing elephants in Sri Lanka?',
        a: 'Udawalawe is the most reliable year round; Minneriya and Kaudulla are spectacular for large gatherings from roughly July to October when water levels draw herds to the tank edges.',
      },
      {
        q: 'Can I see leopards on a single Yala safari?',
        a: 'Possible, but not guaranteed leopards are elusive even in Yala. Two drives (morning and evening) on consecutive days give noticeably better odds than one rushed round.',
      },
      {
        q: 'When is whale watching season in Mirissa?',
        a: 'Roughly November to April, with calm seas most common in the morning. Outside that window, focus on parks or the east coast rather than forcing an offshore trip.',
      },
      {
        q: 'Is it ethical to visit elephant orphanages?',
        a: 'Many travellers now prefer wild parks over captive facilities. If you visit a sanctuary, research whether elephants are chained, ridden or used for performances reputable conservation centres do neither.',
      },
      {
        q: 'How many national parks fit in a One Week Sri Lanka trip?',
        a: 'One or two wildlife stops work well alongside culture and hills for example Udawalawe plus a whale trip, or Yala with Minneriya if dates align with the gathering.',
      },
    ],
    ctaTitle: 'Build wildlife into your private itinerary',
    ctaBody: 'Tell us your travel dates and priorities we will slot the right parks, jeep times and driving legs into a chauffeur guided round tour without overloading the week.',
    ctaLabel: 'Plan a wildlife route',
    relatedTours: [
      { pageId: 'tour5', label: '5 Day Sri Lanka Tour' },
      { pageId: 'tour7', label: '7 Day Sri Lanka Private Tour' },
      { pageId: 'tour8', label: '8 Day Sri Lanka Tour' },
    ],
    relatedDestinations: [
      { pageId: 'destYala', label: 'Yala National Park' },
      { pageId: 'destSigiriya', label: 'Sigiriya' },
    ],
    relatedGuides: [
      { pageId: 'guideSafari', label: 'Sri Lanka Safari Guide' },
      { pageId: 'guideBestTime', label: 'Best Time to Visit Sri Lanka' },
      { pageId: 'guidePrivateDriver', label: 'Private Driver Guide' },
    ],
  },

  de: {
    h1: 'Sri Lanka Tierwelt Ratgeber: Elefanten, Leoparden, Wale und wo man sie sieht',
    lead: 'Für eine Insel etwa so gross wie Irland birgt Sri Lanka eine aussergewöhnliche Wildtierdichte asiatische Elefanten in offenen Graslandschaften, Leoparden im Trockenwald, Blauwale vor der Südküste und endemische Vogel in Regenwaldinseln. Entscheidend ist, Art und Saison passend zu wahlen, statt alles in einem hetzigen Vormittag sehen zu wollen.',
    heroAlt: 'Freilebende Elefanten in einem srilankischen Nationalpark',
    sections: [
      {
        title: 'Elefanten: die verlässlichste Wildtierbegegnung der Insel',
        body: 'Sri Lanka beherbergt eine der grössten Asiatischen Elefanten Populationen der Region; in mehreren Parks sind Sichtungen fast Routine. Udawalawe im sudzentralen Trockengebiet ist für Familien am zuverlässigsten offenes Gelände, grosse Herde und kürzere Fahrten als in Yala bedeuten oft Elefanten schon in der ersten Stunde.\n\nMinneriya und Kaudulla nahe Sigiriya sind berühmt für das „Gathering“ von etwa Juli bis Oktober, wenn Hunderte Elefanten an den zurückweichenden Tankufern zusammenkommen. Es ist wetterabhangig, aber bei passenden Bedingungen eines der grossen Naturereignisse Asiens.',
      },
      {
        title: 'Leoparden: Yalas Star, Wilpattus ruhigere Alternative',
        body: 'Yala Block I hat eine der weltweit höchsten Leoparden Dichten beeindruckend, bis man bedenkt, dass Leoparden Einzelgänger, nachtaktiv und perfekt getarnt sind. Eine gute Morgenfahrt mit geduldigem Tracker gibt dennoch vernünftige Chancen; zwei aufeinanderfolgende Drives verbessern sie deutlich. Andrang an Wochenenden mindert das Erlebnis früh starten und akzeptieren, dass nichts garantiert ist.\n\nWilpattu an der Nordwestkuste bietet waldigeres, weniger überfulltes Terrain mit Leoparden, Lippenbären und Vogelwelt ideal, wer weniger Jeeps als maximale Dichte bevorzugt.',
      },
      {
        title: 'Wale, Delfine und Küstenfauna',
        body: 'Mirissa und Kalpitiya sind die Hauptbasen für Walbeobachtung. Blau und Pottwale erscheinen vor Mirissa etwa von November bis April; Boote fahren früh, ruhige Morgen sind am besten. Kalpitiya passt zu einem anderen Kalender Delfine ganzjährig, Pottwale in bestimmten Offshore Fenstern und kombiniert sich gut mit Wilpattu.\n\nschildkröten Aufzuchtstationen an der Südküste sind eher Bildung als Wildnis; wer Ethik wichtig findet, bevorzugt Zentren mit ordentlicher Auswilderung und ohne adulte Tiere in Schauaquarien.',
      },
      {
        title: 'Vogel und kleinere Säugetiere, die Umwege lohnen',
        body: 'Bundala nahe Hambantota ist ein Ramsar Feuchtgebiet für Zugvogel, Flamingos und Salzwasserkrokodile hervorragend für Birding, oft übersehen auf Standardrundreisen. Sinharaja, UNESCO Regenwald, birgt viele endemische Vogel und lohnt sich am besten zu Fuss mit lokalem Guide statt aus dem Jeep.\n\nKleinere Parks wie Gal Oya (Bootssafaris) und Horton Plains (Sambar und Hochlandvogel) belohnen Reisende, die mehr als die Yala bis Udawalawe Achse wollen.',
      },
      {
        title: 'Yala, Udawalawe, Minneriya oder Wilpattu was passt?',
        body: 'Yala: Leoparden, abwechslungsreiches Habitat, gut mit Kulturdreieck kombinierbar, aber voll und etwa einen Monat jährlich geschlossen (meist September). Udawalawe: Elefanten, ideal mit Kindern oder wenig Zeit. Minneriya/Kaudulla: saisonale Versammlungen nahe Sigiriya Wasserstand vor Buchung prüfen. Wilpattu: ruhigeres Leopard und Bärenland mit längeren Waldfahrten.\n\nDie meisten Wochenrundreisen schaffen sinnvoll ein bis zwei Parks, nicht vier. Ihr Fahrer Guide ordnet nach Saison, Fahrzeit und dem, was Sie in Asien schon gesehen haben.',
      },
      {
        title: 'Ethik, Jahreszeiten und verantwortungsvolles Beobachten',
        body: 'Im Jeep bleiben, sofern Parkregeln nichts anderes erlauben; Fahrer nie zum Jagen, Blockieren oder Bedrängen von Muttertieren mit Kälbern ermutigen. Blitzlicht und Lärm stressen Tiere Fernglas und Geduld schlagen Close ups.\n\nTrockenzeit (etwa Mai bis September in Südostparks, November bis April für Wale) konzentriert Tiere an Wasser. Monsunregen stoppt Safaris selten ganz, bedeutet aber matschige Pisten und weniger aktive Katzen. Parkwahl mit unserem Beste Reisezeit Ratgeber abstimmen und Jeeps über seriöse Anbieter buchen.',
      },
    ],
    faq: [
      {
        q: 'Welcher Park ist am besten für Elefanten?',
        a: 'Udawalawe ist ganzjährig am verlässlichsten; Minneriya und Kaudulla sind von etwa Juli bis Oktober spektakulär, wenn Herden an den Tankufern zusammenkommen.',
      },
      {
        q: 'Sieht man Leoparden bei einer einzigen Yala Safari?',
        a: 'Möglich, aber nicht garantiert. Zwei Drives (Morgen und Abend) an aufeinanderfolgenden Tagen geben deutlich bessere Chancen als eine hetzte Runde.',
      },
      {
        q: 'Wann ist Walbeobachtungssaison in Mirissa?',
        a: 'Etwa November bis April, ruhigste See meist am Morgen. Ausserhalb dieses Fensters lieber Parks oder die Ostküste statt einer erzwungenen Bootsfahrt.',
      },
      {
        q: 'Sind Elefanten Waisenhäuser ethisch vertretbar?',
        a: 'Viele Reisende bevorzugen heute Wildparks. Wer ein Sanctuary besucht, sollte prüfen, ob Tiere gefesselt, geritten oder für Shows genutzt werden seriöse Zentren tun das nicht.',
      },
      {
        q: 'Wie viele Nationalparks passen in eine Woche?',
        a: 'Ein bis zwei Wildtierstopps neben Kultur und Bergen z. B. Udawalawe plus Walbeobachtung oder Yala mit Minneriya, wenn das Gathering passt.',
      },
    ],
    ctaTitle: 'Wildtierbeobachtung in Ihre private Route einbauen',
    ctaBody: 'Nennen Sie uns Reisedaten und Prioritäten wir ordnen die passenden Parks, Jeepzeiten und Fährtetappen in eine Rundreise mit Chauffeur ein, ohne die Woche zu überladen.',
    ctaLabel: 'Wildtier Route planen',
    relatedTours: [
      { pageId: 'tour5', label: '5 tägige Sri Lanka Rundreise' },
      { pageId: 'tour7', label: '7 tägige private Sri Lanka Rundreise' },
      { pageId: 'tour8', label: '8 tägige Sri Lanka Rundreise' },
    ],
    relatedDestinations: [
      { pageId: 'destYala', label: 'Yala Nationalpark' },
      { pageId: 'destSigiriya', label: 'Sigiriya' },
    ],
    relatedGuides: [
      { pageId: 'guideSafari', label: 'Sri Lanka Safari Ratgeber' },
      { pageId: 'guideBestTime', label: 'Beste Reisezeit für Sri Lanka' },
      { pageId: 'guidePrivateDriver', label: 'Privatfahrer Ratgeber' },
    ],
  },

  fr: {
    h1: 'Guide faune du Sri Lanka : éléphants, léopards, baleines et où les observer',
    lead: 'Pour une île à peu près de la taille de l’Irlande, le Sri Lanka concentre une densité faunique remarquable éléphants d’Asie en savane, léopards en forêt sèche, rorquals bleus au large du sud et oiseaux endémiques en pockets de foret tropicale. L’essentiel est d’associer espèces, parc et saison, sans vouloir tout voir en une matinée précipitée.',
    heroAlt: 'Éléphants sauvages paissant dans un parc national du Sri Lanka',
    sections: [
      {
        title: 'Éléphants : la rencontre faunique la plus fiable de l’ile',
        body: 'Le Sri Lanka abrite l’une des plus importantes populations d’éléphants d’Asie de la région ; plusieurs parcs rendent les observations quasi routinières. Udawalawe, dans la zone sèche sud centrale, est le choix le plus fiable pour les familles terrain ouvert, grand troupeau résident et trajets plus courts qu’a Yala signifient souvent des éléphants des la première heure.\n\nMinneriya et Kaudulla, près de Sigiriya, sont célèbres pour le « Gathering » d’environ juillet a octobre, quand des centaines d’éléphants convergent vers les berges des réservoirs en retrait. C’est saisonnier et dépendant de l’eau, mais quand les conditions s’alignent, c’est l’un des grands spectacles naturels d’Asie.',
      },
      {
        title: 'Léopards : la star de Yala, l’alternative plus calme de Wilpattu',
        body: 'Le bloc I de Yala affiche l’une des plus fortes densités de léopards au monde impressionnant jusqu’à ce qu’on se rappelle qu’ils sont solitaires, nocturnes et parfaitement camoufles. Une bonne sortie matinale avec un tracker patient offre des chances raisonnables ; deux drives consécutifs les améliorent nettement. La foule, surtout le week end, peut gâcher l’expérience partez tôt et acceptez qu’aucune observation n’est garantie.\n\nWilpattu, sur la côte nord ouest, propose un cadre plus forestier et moins congestionne avec léopards, ours lippus et oiseaux idéal pour qui préfère moins de jeeps à la densité maximale.',
      },
      {
        title: 'Baleines, dauphins et faune côtière',
        body: 'Mirissa et Kalpitiya sont les deux bases principales pour l’observation des baleines. Rorquals bleus et cachalots apparaissent au large de Mirissa environ de novembre a avril ; les bateaux partent tôt, les matins calmes sont les meilleurs. Kalpitiya convient a un autre calendrier dauphins toute l’année et cachalots offshore et se combine bien avec Wilpattu.\n\nLes élevages de tortues sur la côte sud sont éducatifs plutôt que sauvages ; si l’éthique compte, privilégiez les centres qui relâchent correctement les petits et évitent les adultes en bassins d’exposition.',
      },
      {
        title: 'Oiseaux et petits mammifères qui valent le détour',
        body: 'Bundala, près d’Hambantota, est une zone humide Ramsar pour migrateurs, flamants roses et crocodiles excellent pour les ornithologues, souvent négligé sur les circuits standards. Sinharaja, foret tropicale UNESCO, abrite une forte proportion d’oiseaux endémiques et se visite mieux à pied avec un guide local qu’en jeep.\n\nDes parcs plus petits comme Gal Oya (safaris en bateau) et Horton Plains (sambar et oiseaux de montagne) récompensent ceux qui veulent plus que l’axe Yala à Udawalawe.',
      },
      {
        title: 'Choisir entre Yala, Udawalawe, Minneriya et Wilpattu',
        body: 'Yala : léopards, habitats variés, combinable avec le Triangle Culturel, mais fréquente et ferme environ un mois par an (souvent septembre). Udawalawe : éléphants, surtout avec enfants ou peu de temps. Minneriya/Kaudulla : rassemblements saisonniers près de Sigiriya vérifiez le niveau d’eau avant de réserver. Wilpattu : léopards et ours plus au calme, drives plus longs en forêt.\n\nLa plupart des circuits d’une semaine incluent sensement un ou deux parcs, pas quatre. Votre chauffeur guide peut les enchaîner selon la saison, les temps de route et ce que vous avez déjà vu ailleurs en Asie.',
      },
      {
        title: 'Éthique, saisons et observation responsable',
        body: 'Restez dans le jeep sauf règles contraires ; ne encouragez jamais les chauffeurs a poursuivre les animaux, bloquer leur passage ou harceler mères et petits. Flash et bruit stressent la faune jumelles et patience valent mieux que les gros plans.\n\nLa saison sèche (environ mai à septembre dans les parcs du sud est, novembre à avril pour les baleines) concentre les animaux autour de l’eau. La mousson n’annule pas toujours les safaris mais rend les pistes boueuses et les félins moins actifs. Alignez le parc avec notre guide des saisons et réservez les jeeps via des opérateurs sérieux.',
      },
    ],
    faq: [
      {
        q: 'Quel parc est le meilleur pour voir des éléphants ?',
        a: 'Udawalawe est le plus fiable toute l’année ; Minneriya et Kaudulla sont spectaculaires d’environ juillet a octobre quand les troupeaux se regroupent au bord des réservoirs.',
      },
      {
        q: 'Peut on voir un léopard lors d’un seul safari à Yala ?',
        a: 'C’est possible, mais jamais garanti. Deux drives (matin et soir) sur deux jours consécutifs offrent de bien meilleures chances qu’une seule sortie précipitée.',
      },
      {
        q: 'Quand observer les baleines à Mirissa ?',
        a: 'Environ de novembre a avril, mer la plus calme le matin. Hors de cette fenêtre, privilégiez les parcs ou la côte est plutôt qu’une sortie en mer forcée.',
      },
      {
        q: 'Est il éthique de visiter des orphelinats d’éléphants ?',
        a: 'Beaucoup de voyageurs préfèrent désormais les parcs sauvages. Si vous visitez un sanctuaire, renseignez vous sur les chaînes, le montage où les spectacles les bons centres n’en font pas.',
      },
      {
        q: 'Combien de parcs nationaux dans une semaine au Sri Lanka ?',
        a: 'Un ou deux arrêts faune conviennent bien avec culture et montagnes par exemple Udawalawe plus baleines, ou Yala avec Minneriya si le Gathering coïncide.',
      },
    ],
    ctaTitle: 'Intégrez la faune à votre itinéraire privé',
    ctaBody: 'Indiquez vos dates et priorités nous placerons les bons parcs, horaires de jeep et étapes de route dans un circuit avec chauffeur sans surcharger la semaine.',
    ctaLabel: 'Planifier un parcours faune',
    relatedTours: [
      { pageId: 'tour5', label: 'Circuit de 5 jours au Sri Lanka' },
      { pageId: 'tour7', label: 'Circuit privé de 7 jours au Sri Lanka' },
      { pageId: 'tour8', label: 'Circuit de 8 jours au Sri Lanka' },
    ],
    relatedDestinations: [
      { pageId: 'destYala', label: 'Parc national de Yala' },
      { pageId: 'destSigiriya', label: 'Sigiriya' },
    ],
    relatedGuides: [
      { pageId: 'guideSafari', label: 'Guide safari au Sri Lanka' },
      { pageId: 'guideBestTime', label: 'Meilleure période pour le Sri Lanka' },
      { pageId: 'guidePrivateDriver', label: 'Guide du chauffeur privé' },
    ],
  },

  it: {
    h1: 'Guida alla fauna dello Sri Lanka: elefanti, leopardi, balene è dove osservarli',
    lead: 'Per un’isola grossomodo grande quanto l’Irlanda, lo Sri Lanka concentra una densità faunistica straordinaria elefanti asiatici in praterie aperte, leopardi nella foresta secca, balenottere al largo del sud e uccelli endemici in lembi di foresta pluviale. La chiave e abbinare specie, parco e stagione, senza voler vedere tutto in una mattina di corsa.',
    heroAlt: 'Elefanti selvatici al pascolo in un parco nazionale dello Sri Lanka',
    sections: [
      {
        title: 'Elefanti: l’incontro faunistico più affidabile dell’isola',
        body: 'Lo Sri Lanka ospita una delle più grandi popolazioni di elefanti asiatici della regione; in diversi parchi gli avvistamenti sono quasi scontati. Udawalawe, nella zona arida sud centrale, e la scelta più sicura per le famiglie terreno aperto, grande branco residente e drive più brevi di Yala spesso significano elefanti entro la prima ora.\n\nMinneriya e Kaudulla, vicino a Sigiriya, sono famosi per il “Gathering” da circa luglio a ottobre, quando centinaia di elefanti convergono sui bordi dei bacini in ritirata. E stagionale e dipende dall’acqua, ma quando le condizioni coincidono è uno dei grandi spettacoli naturali dell’Asia.',
      },
      {
        title: 'Leopardi: la star di Yala, l’alternativa più tranquilla di Wilpattu',
        body: 'Il Blocco I di Yala ha una delle densità di leopardi più alte al mondo impressionante finché non si ricorda che sono solitari, notturni e perfettamente mimetizzati. Un buon drive mattutino con tracker paziente offre probabilità ragionevoli; due uscite consecutive le migliorano nettamente. La folla, soprattutto nei weekend, può rovinare l’esperienza partite presto e accettate che nulla e garantito.\n\nWilpattu, sulla costa nord occidentale, offre un ambiente più boscoso e meno affollato con leopardi, orsi labiati e uccelli adatto a chi preferisce meno jeep alla massima densità.',
      },
      {
        title: 'Balene, delfini e fauna costiera',
        body: 'Mirissa e Kalpitiya sono le due basi principali per l’osservazione delle balene. Balenottere e capodogli compaiono al largo di Mirissa circa da novembre ad aprile; le barche partono presto, le mattine calme sono le migliori. Kalpitiya segue un calendario diverso delfini tutto l’anno e capodogli offshore e si combina bene con Wilpattu.\n\nLe tartarughe sulla costa sud sono più educative che selvagge; se l’etica conta, preferite centri che rilasciano correttamente i piccoli ed evitano adulti in vasche espositive.',
      },
      {
        title: 'Uccelli e piccoli mammiferi che meritano una deviazione',
        body: 'Bundala, vicino a Hambantota, e una zona umida Ramsar per migratori, fenicotteri e coccodrilli ottimo per birdwatching, spesso trascurato nei tour standard. Sinharaja, foresta pluviale UNESCO, ospita molti uccelli endemici ed è meglio esplorata a piedi con guida locale che in jeep.\n\nParchi più piccoli come Gal Oya (safari in barca) e Horton Plains (sambar e uccelli di montagna) premiano chi vuole varietà oltre l’asse Yala a Udawalawe.',
      },
      {
        title: 'Scegliere tra Yala, Udawalawe, Minneriya e Wilpattu',
        body: 'Yala: leopardi, habitat vario, combinabile col Triangolo Culturale, ma affollato è chiuso circa un mese l’anno (di solito settembre). Udawalawe: elefanti, ideale con bambini o poco tempo. Minneriya/Kaudulla: raduni stagionali vicino Sigiriya verificate il livello dell’acqua prima di prenotare. Wilpattu: leopardi e orsi più tranquilli, drive più lunghi in foresta.\n\nLa maggior parte dei tour settimanali include sensatamente uno o due parchi, non quattro. Il vostro autista guida può sequenziarli per stagione, tempi di guida e ciò che avete già visto altrove in Asia.',
      },
      {
        title: 'Etica, stagioni e osservazione responsabile',
        body: 'Restate in jeep salvo regole diverse; non incoraggiate mai i conducenti a inseguire animali, bloccarne il passaggio o stressare madri con piccoli. Flash e rumore stressano la fauna binocolo e pazienza battono i primi piani.\n\nLa stagione secca (circa maggio a settembre nei parchi sud est, novembre a aprile per le balene) concentra gli animali intorno all’acqua. I monsoni raramente annullano i safari ma significano piste fangose e felini meno attivi. Allineate il parco alla nostra guida sulle stagioni e prenotate jeep tramite operatori affidabili.',
      },
    ],
    faq: [
      {
        q: 'Quale parco e migliore per vedere gli elefanti?',
        a: 'Udawalawe e il più affidabile tutto l’anno; Minneriya e Kaudulla sono spettacolari da circa luglio a ottobre quando i branchi si radunano ai bordi dei bacini.',
      },
      {
        q: 'Si vede un leopardo con un solo safari a Yala?',
        a: 'Possibile, ma non garantito. Due drive (mattina e sera) in giorni consecutivi danno probabilità nettamente migliori di un giro affrettato.',
      },
      {
        q: 'Quando è la stagione delle balene a Mirissa?',
        a: 'Circa da novembre ad aprile, mare più calmo al mattino. Fuori da questa finestra, meglio parchi o costa orientale che un’uscita in mare forzata.',
      },
      {
        q: 'E etico visitare orfanotrofi per elefanti?',
        a: 'Molti viaggiatori preferiscono ora i parchi selvaggi. Se visitate un santuario, informatevi su catene, cavalcature o spettacoli i centri seri non li praticano.',
      },
      {
        q: 'Quanti parchi nazionali in una settimana nello Sri Lanka?',
        a: 'Uno o due stop faunistici vanno bene con cultura e colline ad esempio Udawalawe più balene, o Yala con Minneriya se il Gathering coincide.',
      },
    ],
    ctaTitle: 'Inserite la fauna nel vostro itinerario privato',
    ctaBody: 'Indicate date e priorità inseriremo i parchi giusti, orari jeep e tappe di guida in un tour con autista senza sovraccaricare la settimana.',
    ctaLabel: 'Pianifica un percorso faunistico',
    relatedTours: [
      { pageId: 'tour5', label: 'Tour di 5 giorni in Sri Lanka' },
      { pageId: 'tour7', label: 'Tour privato di 7 giorni in Sri Lanka' },
      { pageId: 'tour8', label: 'Tour di 8 giorni in Sri Lanka' },
    ],
    relatedDestinations: [
      { pageId: 'destYala', label: 'Parco nazionale di Yala' },
      { pageId: 'destSigiriya', label: 'Sigiriya' },
    ],
    relatedGuides: [
      { pageId: 'guideSafari', label: 'Guida safari nello Sri Lanka' },
      { pageId: 'guideBestTime', label: 'Periodo migliore per lo Sri Lanka' },
      { pageId: 'guidePrivateDriver', label: 'Guida all’autista privato' },
    ],
  },

  es: {
    h1: 'Guía de fauna de Sri Lanka: elefantes, leopardos, ballenas y donde verlos',
    lead: 'Para una isla del tamaño aproximado de Irlanda, Sri Lanka concentra una densidad faunistica extraordinaria elefantes asiáticos en praderas abiertas, leopardos en bosque seco, rorcuales azules frente al sur y aves endémicas en fragmentos de selva. La clave es combinar especie, parque y temporada, sin intentar verlo todo en una mañana apresurada.',
    heroAlt: 'Elefantes salvajes pastando en un parque nacional de Sri Lanka',
    sections: [
      {
        title: 'Elefantes: el encuentro faunistico más fiable de la isla',
        body: 'Sri Lanka alberga una de las mayores poblaciones de elefantes asiáticos de la región; en varios parques los avistamientos son casi rutinarios. Udawalawe, en la zona seca sur central, es la opción más fiable para familias terreno abierto, gran manada residente y recorridos más cortos que Yala suelen significar elefantes en la primera hora.\n\nMinneriya y Kaudulla, cerca de Sigiriya, son famosos por el «Gathering» de aproximadamente julio a octubre, cuando cientos de elefantes convergen en los bordes de los embalses en retirada. Es estacional y depende del agua, pero cuando las condiciones coinciden es uno de los grandes espectáculos naturales de Asia.',
      },
      {
        title: 'Leopardos: la estrella de Yala, la alternativa más tranquila de Wilpattu',
        body: 'El bloque I de Yala tiene una de las densidades de leopardos más altas del mundo impresionante hasta que recuerdas que son solitarios, nocturnos y perfectamente camuflados. Un buen drive matutino con rastreador paciente da probabilidades razonables; dos salidas consecutivas las mejoran notablemente. Las multitudes, sobre todo en fines de semana, pueden arruinar la experiencia salgan temprano y acepten que nada está garantizado.\n\nWilpattu, en la costa noroeste, ofrece un entorno más boscoso y menos congestionado con leopardos, osos labiados y aves ideal para quien prefiere menos jeeps a la máxima densidad.',
      },
      {
        title: 'Ballenas, delfines y fauna costera',
        body: 'Mirissa y Kalpitiya son las dos bases principales para avistamiento de ballenas. Rorcuales y cachalotes aparecen frente a Mirissa aproximadamente de noviembre a abril; los barcos salen temprano y las mañanas calmadas son las mejores. Kalpitiya encaja en otro calendario delfines todo el año y cachalotes en ventanas offshore y combina bien con Wilpattu.\n\nLas crías de tortugas en la costa sur son más educativas que salvajes; si la ética importa, prefieran centros que sueltan correctamente a las crías y evitan adultos en estanques de exhibición.',
      },
      {
        title: 'Aves y pequeños mamíferos que merecen un desvío',
        body: 'Bundala, cerca de Hambantota, es un humedal Ramsar para migratorios, flamencos y cocodrilos excelente para birding, a menudo ignorado en tours estándar. Sinharaja, selva tropical UNESCO, alberga muchas aves endémicas y se recorre mejor a pie con guía local que en jeep.\n\nParques más pequeños como Gal Oya (safaris en barca) y Horton Plains (sambar y aves de montaña) premian a quien busca variedad más allá del eje Yala a Udawalawe.',
      },
      {
        title: 'Elegir entre Yala, Udawalawe, Minneriya y Wilpattu',
        body: 'Yala: leopardos, hábitats variados, combinable con el Triángulo Cultural, pero concurrido y cerrado un mes al año (normalmente septiembre). Udawalawe: elefantes, ideal con niños o poco tiempo. Minneriya/Kaudulla: concentraciones estacionales cerca de Sigiriya comprueben el nivel de agua antes de reservar. Wilpattu: leopardos y osos más tranquilos, drives más largos en bosque.\n\nLa mayoría de tours de una semana incluyen sensatamente uno o dos parques, no cuatro. Su chofer guía puede ordenarlos según temporada, tiempos de conducción y lo que ya hayan visto en Asia.',
      },
      {
        title: 'Ética, temporadas y observación responsable',
        body: 'Permanezcan en el jeep salvo reglas distintas; nunca animen a los conductores a perseguir animales, bloquear su paso o acosar madres con crías. Flash y ruido estresan la fauna prismáticos y paciencia superan los primeros planos.\n\nLa temporada seca (aprox. mayo a septiembre en parques del sureste, noviembre a abril para ballenas) concentra animales en el agua. La lluvia monzonica rara vez cancela safaris por completo pero implica pistas embarradas y felinos menos activos. Alineen el parque con nuestra guía de temporadas y reserven jeeps con operadores serios.',
      },
    ],
    faq: [
      {
        q: 'Que parque es mejor para ver elefantes?',
        a: 'Udawalawe es el más fiable todo el año; Minneriya y Kaudulla son espectaculares de aproximadamente julio a octubre cuando las manadas se agrupan en los bordes de los embalses.',
      },
      {
        q: 'Se puede ver un leopardo en un solo safari en Yala?',
        a: 'Es posible, pero no garantizado. Dos drives (mañana y tarde) en días consecutivos dan mucho mejores probabilidades que una vuelta apresurada.',
      },
      {
        q: 'Cuando es la temporada de ballenas en Mirissa?',
        a: 'Aproximadamente de noviembre a abril, con mar más calmado por la mañana. Fuera de esa ventana, mejor parques o costa este que forzar una salida en barco.',
      },
      {
        q: 'Es ético visitar orfanatos de elefantes?',
        a: 'Muchos viajeros prefieren ahora parques salvajes. Si visitan un santuario, investiguen cadenas, monta o espectáculos los centros serios no lo permiten.',
      },
      {
        q: 'Cuantos parques nacionales caben en una semana?',
        a: 'Uno o dos paradas faunisticas encajan bien con cultura y montañas por ejemplo Udawalawe más ballenas, o Yala con Minneriya si coincide el Gathering.',
      },
    ],
    ctaTitle: 'Integre la fauna en su itinerario privado',
    ctaBody: 'Indiquenos fechas y prioridades encajaremos los parques, horarios de jeep y tramos de conducción en un tour con chofer sin sobrecargar la semana.',
    ctaLabel: 'Planificar ruta faunistica',
    relatedTours: [
      { pageId: 'tour5', label: 'Tour de 5 días por Sri Lanka' },
      { pageId: 'tour7', label: 'Tour privado de 7 días por Sri Lanka' },
      { pageId: 'tour8', label: 'Tour de 8 días por Sri Lanka' },
    ],
    relatedDestinations: [
      { pageId: 'destYala', label: 'Parque Nacional de Yala' },
      { pageId: 'destSigiriya', label: 'Sigiriya' },
    ],
    relatedGuides: [
      { pageId: 'guideSafari', label: 'Guía de safari en Sri Lanka' },
      { pageId: 'guideBestTime', label: 'Mejor época para visitar Sri Lanka' },
      { pageId: 'guidePrivateDriver', label: 'Guía del chofer privado' },
    ],
  },

  pl: {
    h1: 'Przewodnik po dzikiej przyrodzie Sri Lanki: słonie, lamparty, wieloryby i gdzie je zobaczyć',
    lead: 'Jak na wyspę wielkości Irlandii Sri Lanka ma niezwykła koncentrację fauny azjatyckie słonie na otwartych łąkach, lamparty w suchym lesie, wieloryby u południowego wybrzeża i endemiczne ptaki w fragmentach lasu deszczowego. Kluczem jest dopasowanie gatunku, parku i sezonu, a nie próba zobaczenia wszystkiego w jeden pospieszny poranek.',
    heroAlt: 'Dzikie słonie pasace się w parku narodowym na Sri Lance',
    sections: [
      {
        title: 'Słonie: najpewniejsze spotkanie z dzika natura wyspy',
        body: 'Sri Lanka ma jedna z największych populacji słoni azjatyckich w regionie; w kilku parkach obserwacje są niemal rutynowe. Udawalawe w suchej strefie południowo centralnej to najpewniejszy wybór dla rodzin otwarty teren, duże stado i krótsze trasy niż w Yali często dają słonie w pierwszej godzinie.\n\nMinneriya i Kaudulla koło Sigiriyi słyną z „Gathering” od około lipca do października, gdy setki słoni schodzą się na brzegach opadających zbiorników. To sezonowe i zależne od wody, ale przy dobrych warunkach to jedno z wielkich widowisk natury w Azji.',
      },
      {
        title: 'Lamparty: gwiazda Yali, spokojniejsza alternatywa Wilpattu',
        body: 'Blok I Yali ma jedna z najwyższych gęstości lampartow na świecie imponujące, dopóki nie przypomnimy sobie, ze są samotnicze, nocne i doskonale zamaskowane. Dobry poranny drive z cierpliwym trackerem daje rozsądne szanse; dwa kolejne wyjazdy je wyraźnie poprawiają. Tłumy, zwłaszcza w weekendy, psują wrażenia zacznijcie wcześnie i zaakceptujcie brak gwarancji.\n\nWilpattu na północno zachodnim wybrzeżu oferuje bardziej leśne, mniej zatłoczone tereny z lampartami, niedźwiedziami wargowatymi i ptakami dla tych, którzy wola mniej jeepow niż maksymalna gęstość.',
      },
      {
        title: 'Wieloryby, delfiny i fauna wybrzeża',
        body: 'Mirissa i Kalpitiya to główne bazy obserwacji wielorybów. Błękitne wieloryby i kaszaloty pojawiają się u Mirissy od listopada do kwietnia; lodzie wypływają wcześnie, spokojne ranki są najlepsze. Kalpitiya ma inny kalendarz delfiny przez cały rok i kaszaloty offshore i dobrze łączy się z Wilpattu.\n\nHodowle żółwi na południu są raczej edukacyjne niż dzikie; jeśli liczy się etyka, wybierajcie ośrodki z prawidłowym wypuszczaniem młodych i bez dorosłych w basenach wystawowych.',
      },
      {
        title: 'Ptaki i mniejsze ssaki warte objazdu',
        body: 'Bundala koło Hambantoty to mokrada Ramsar dla ptaków przelotnych, flamingow i krokodyli świetne dla birderow, często pomijane w standardowych trasach. Sinharaja, las deszczowy UNESCO, ma wiele endemicznych ptaków i najlepiej zwiedza się ja pieszo z lokalnym przewodnikiem niż z jeepa.\n\nMniejsze parki jak Gal Oya (safari łodzią) i Horton Plains (sambar i ptaki górskie) nagradzaja tych, którzy chcą więcej niż os Yala to Udawalawe.',
      },
      {
        title: 'Yala, Udawalawe, Minneriya czy Wilpattu co wybrać?',
        body: 'Yala: lamparty, zróżnicowane siedliska, dobrze z Trójkątem Kulturowym, ale tłoczno i zamknięta około miesiąca rocznie (zwykle wrzesień). Udawalawe: słonie, idealnie z dziećmi lub mała ilością czasu. Minneriya/Kaudulla: sezonowe zgromadzenia koło Sigiriyi sprawdźcie poziom wody przed rezerwacja. Wilpattu: spokojniejsze lamparty i niedźwiedzie, dłuższe trasy w lesie.\n\nWiekszosc tygodniowych tras sensownie obejmuje jeden to dwa parki, nie cztery. Kierowca przewodnik ułoży je według sezonu, czasu jazdy i tego, co widzieliście już gdzie indziej w Azji.',
      },
      {
        title: 'Etyka, sezony i odpowiedzialna obserwacja',
        body: 'Zostańcie w jeepie, o ile regulamin nie stanowi inaczej; nie zachecajcie kierowców do pogonii, blokowania drogi ani zaczepiania matek z młodymi. Lampy blyskowe i hałas stresują zwierzęta lornetka i cierpliwość są lepsze od zbliżeń.\n\nSezon suchy (mniej więcej od maja do września na południowym wschodzie, od listopada do kwietnia dla wielorybów) skupia zwierzęta przy wodzie. Monsun rzadko całkowicie odwołuje safari, ale oznacza blotniste drogi i mniej aktywne koty. Dopasujcie park do naszego przewodnika po sezonach i rezerwujcie jeepy u rzetelnych operatorów.',
      },
    ],
    faq: [
      {
        q: 'Który park jest najlepszy na słonie?',
        a: 'Udawalawe jest najpewniejsze przez cały rok; Minneriya i Kaudulla są spektakularne od lipca do października, gdy stada schodzą się na brzegach zbiorników.',
      },
      {
        q: 'Czy widać lamparta podczas jednego safari w Yali?',
        a: 'Możliwe, ale nie gwarantowane. Dwa wyjazdy (rano i wieczorem) w kolejnych dniach dają wyraźnie lepsze szanse niż jedna pospieszna trasa.',
      },
      {
        q: 'Kiedy jest sezon wielorybów w Mirissie?',
        a: 'Od listopada do kwietnia, najspokojniejsza morze zwykle rano. Poza tym oknem lepiej parki lub wschodnie wybrzeże niż wymuszony rejs.',
      },
      {
        q: 'Czy sierocince słoni są etyczne?',
        a: 'Wielu podróżnych woli dziś parki dzikie. Jeśli odwiedzacie schronisko, sprawdźcie łańcuchy, jazdę i pokazy rzetelne ośrodki tego nie robią.',
      },
      {
        q: 'Ile parków narodowych w tygodniu na Sri Lance?',
        a: 'Jeden to dwa przystanki przyrodnicze dobrze łączą się z kultura i górami np. Udawalawe plus wieloryby albo Yala z Minneriya, gdy Gathering się zgadza.',
      },
    ],
    ctaTitle: 'Włącz dzika przyrodę do prywatnej trasy',
    ctaBody: 'Podajcie daty i priorytety dopasujemy parki, godziny jeepow i odcinki jazdy w tourze z kierowca bez przeładowania tygodnia.',
    ctaLabel: 'Zaplanuj trasę przyrodnicza',
    relatedTours: [
      { pageId: 'tour5', label: '5 dniowa wycieczka po Sri Lance' },
      { pageId: 'tour7', label: '7 dniowa prywatna wycieczka po Sri Lance' },
      { pageId: 'tour8', label: '8 dniowa wycieczka po Sri Lance' },
    ],
    relatedDestinations: [
      { pageId: 'destYala', label: 'Park Narodowy Yala' },
      { pageId: 'destSigiriya', label: 'Sigiriya' },
    ],
    relatedGuides: [
      { pageId: 'guideSafari', label: 'Przewodnik safari po Sri Lance' },
      { pageId: 'guideBestTime', label: 'Najlepszy czas na Sri Lankę' },
      { pageId: 'guidePrivateDriver', label: 'Przewodnik po prywatnym kierowcy' },
    ],
  },

  ru: {
    h1: 'Гид по дикой природе Шри Ланки: слоны, леопарды, киты и где их увидеть',
    lead: 'Для острова размером примерно с Ирландию Шри Ланка поражает плотностью фауны азиатские слоны на открытых лугах, леопарды в сухом лесу, синие киты у южного побережья и эндемичные птицы в клочках тропического леса. Главное сочетать вид, парк и сезон, а не пытаться увидеть всё за один спешный утренний выезд.',
    heroAlt: 'Дикие слоны на пастбище в национальном парке Шри Ланки',
    sections: [
      {
        title: 'Слоны: самая надёжная встреча с дикой природой острова',
        body: 'На Шри Ланке одна из крупнейших в регионе популяций азиатских слонов; в нескольких парках наблюдения почти гарантированы. Удавалаве в южно центральной сухой зоне самый надёжный выбор для семей: открытая местность, большое стадо и более короткие маршруты, чем в Яле, часто дают слонов уже в первый час.\n\nМиннерия и Каудулла у Сигирии знамениты «Gathering» примерно с июля по октябрь, когда сотни слонов сходятся к отступающим берегам водохранилищ. Это сезонно и зависит от воды, но при удачных условиях одно из великих природных зрелищ Азии.',
      },
      {
        title: 'Леопарды: звезда Ялы, более спокойная альтернатива Вилпатту',
        body: 'Блок I Ялы имеет одну из самых высоких плотностей леопардов в мире впечатляет, пока не вспомнишь, что они одиночны, ночны и идеально замаскированы. Хороший утренний выезд с терпеливым трекером даёт разумные шансы; два выезда подряд заметно их улучшают. Толпы, особенно в выходные, портят впечатление выезжайте рано и принимайте отсутствие гарантий.\n\nВилпатту на северо западном побережье предлагает более лесистую, менее перегруженную среду с леопардами, медведями губачами и птицами для тех, кто предпочитает меньше джипов, а не максимальную плотность.',
      },
      {
        title: 'Киты, дельфины и прибрежная фауна',
        body: 'Мирисса и Калпития две основные базы для наблюдения за китами. Синие киты и кашалоты появляются у Мириссы примерно с ноября по апрель; лодки уходят рано, спокойнее всего утром. Калпития подходит к другому календарю дельфины круглый год и кашалоты в открытом море и хорошо сочетается с Вилпатту.\n\nПитомники черепах на юге скорее познавательные, чем дикие; если важна этика, выбирайте центры с правильным выпуском молоди и без взрослых в выставочных бассейнах.',
      },
      {
        title: 'Птицы и мелкие млекопитающие, ради которых стоит свернуть',
        body: 'Бундала у Хамбантоты зона Рамсар для перелётных птиц, фламинго и крокодилов; отлично для наблюдения за птицами, часто пропускается в стандартных турах. Синхараджа, тропический лес ЮНЕСКО, хранит множество эндемичных птиц и лучше исследуется пешком с местным гидом, а не из джипа.\n\nМеньшие парки вроде Gal Oya (сафари на лодке) и Horton Plains (самбар и горные птицы) награждают тех, кто хочет больше, чем ось Яла и Удавалаве.',
      },
      {
        title: 'Выбор между Ялой, Удавалаве, Миннерией и Вилпатту',
        body: 'Яла: леопарды, разнообразные ландшафты, удобно с Культурным треугольником, но многолюдно и закрыта примерно месяц в год (обычно сентябрь). Удавалаве: слоны, идеально с детьми или малым временем. Миннерия/Каудулла: сезонные скопления у Сигирии. Проверьте уровень воды перед бронированием. Вилпатту: более спокойные леопарды и медведи, более длинные лесные маршруты.\n\nБольшинство недельных маршрутов разумно включает один или два парка, не четыре. Водитель гид выстроит их по сезону, времени в пути и тому, что вы уже видели в Азии.',
      },
      {
        title: 'Этика, сезоны и ответственное наблюдение',
        body: 'Оставайтесь в джипе, если правила не разрешают иное; не поощряйте погоню, перекрытие пути или преследование матерей с детёнышами. Вспышки и шум стрессируют животных. Бинокль и терпение лучше крупных планов.\n\nСухой сезон (примерно с мая по сентябрь на юго востоке, с ноября по апрель для китов) концентрирует животных у воды. Муссон редко отменяет сафари полностью, но означает грязные дороги и менее активных кошек. Согласуйте парк с нашим гидом по сезонам и бронируйте джипы у проверенных операторов.',
      },
    ],
    faq: [
      {
        q: 'Какой парк лучше для слонов?',
        a: 'Удавалаве надёжен круглый год; Миннерия и Каудулла впечатляют примерно с июля по октябрь, когда стада собираются у водохранилищ.',
      },
      {
        q: 'Увидеть леопарда за одно сафари в Яле?',
        a: 'Возможно, но не гарантировано. Два выезда (утро и вечер) в соседние дни дают заметно лучшие шансы, чем один спешный круг.',
      },
      {
        q: 'Когда сезон китов в Мириссе?',
        a: 'Примерно с ноября по апрель, спокойнее всего утром. Вне этого окна лучше парки или восточное побережье, чем насильственный морской рейс.',
      },
      {
        q: 'Этично ли посещать слоновьи приюты?',
        a: 'Многие теперь предпочитают дикие парки. Если идёте в sanctuary, узнайте о цепях, верховой езде и шоу серьёзные центры этого не делают.',
      },
      {
        q: 'Сколько парков вместить за неделю?',
        a: 'Один или два природных стопа хорошо сочетаются с культурой и горами например Удавалаве плюс киты или Яла с Миннерией при совпадении Gathering.',
      },
    ],
    ctaTitle: 'Встроим дикую природу в ваш частный маршрут',
    ctaBody: 'Назовите даты и приоритеты впишем нужные парки, время джипов и переезды в тур с водителем без перегрузки недели.',
    ctaLabel: 'Спланировать маршрут по природе',
    relatedTours: [
      { pageId: 'tour5', label: '5 дневный тур по Шри Ланке' },
      { pageId: 'tour7', label: '7 дневный частный тур по Шри Ланке' },
      { pageId: 'tour8', label: '8 дневный тур по Шри Ланке' },
    ],
    relatedDestinations: [
      { pageId: 'destYala', label: 'Национальный парк Яла' },
      { pageId: 'destSigiriya', label: 'Сигирия' },
    ],
    relatedGuides: [
      { pageId: 'guideSafari', label: 'Гид по сафари на Шри Ланке' },
      { pageId: 'guideBestTime', label: 'Лучшее время для Шри Ланки' },
      { pageId: 'guidePrivateDriver', label: 'Гид по частному водителю' },
    ],
  },
  nl: {
    h1: 'Wilde dieren in Sri Lanka: olifanten, luipaarden, walvissen en waar u ze ziet',
    lead: 'Voor een eiland ongeveer zo groot als Ierland heeft Sri Lanka een bijzonder hoge dichtheid aan wilde dieren: Aziatische olifanten in open grasland, luipaarden in droog bos, blauwe walvissen voor de zuidkust en endemische vogels in stukjes regenwoud. De kunst is elke soort aan het juiste park en het juiste seizoen te koppelen, in plaats van alles op één gehaaste ochtend te willen zien.',
    heroAlt: 'Wilde olifanten die grazen in een nationaal park in Sri Lanka',
    sections: [
      {
        id: 'elephants',
        title: 'Olifanten: de meest betrouwbare ontmoeting met wilde dieren op het eiland',
        body: 'Sri Lanka heeft een van de grootste populaties Aziatische olifanten in de regio, en in verschillende parken zijn waarnemingen bijna vanzelfsprekend in plaats van een kwestie van geluk. Nationaal park Udawalawe, in de zuidcentrale droge zone, is de meest betrouwbare keuze voor gezinnen. Open terrein, een grote vaste kudde en kortere ritten dan in Yala betekenen vaak olifanten binnen het eerste uur.\n\nDe nationale parken Minneriya en Kaudulla, bij Sigiriya, zijn beroemd om The Gathering, ruwweg van juli tot oktober, wanneer honderden olifanten samenkomen aan de terugwijkende oevers van de tanks, de oude waterbekkens. Het is seizoensgebonden en afhankelijk van het weer, maar als de omstandigheden kloppen, is het een van de grote natuurspektakels van Azië.',
      },
      {
        id: 'leopards',
        title: 'Luipaarden: de ster van Yala, het rustigere alternatief Wilpattu',
        body: 'Yala Block I heeft een van de hoogste luipaarddichtheden ter wereld. Dat klinkt indrukwekkend, tot u bedenkt dat luipaarden solitair, nachtactief en perfect gecamoufleerd zijn. Een goede ochtendrit met een geduldige tracker geeft nog steeds een redelijke kans. Twee ritten direct na elkaar verbeteren die kans verder. Drukte, vooral in weekenden en op feestdagen, kan de ervaring minder maken. Vertrek vroeg en accepteer dat een waarneming nooit gegarandeerd is.\n\nNationaal park Wilpattu, aan de noordwestkust, biedt een bosrijkere en minder drukke omgeving met luipaarden, lippenberen en vogels. Het past bij reizigers die liever minder jeeps zien dan de hoogste dichtheid waarmee het park bekendstaat.',
      },
      {
        id: 'whalesAndMarine',
        title: 'Walvissen, dolfijnen en dieren aan de kust',
        body: 'Mirissa en Kalpitiya zijn de twee belangrijkste bases voor walvissen kijken. Blauwe walvissen en potvissen verschijnen voor Mirissa ruwweg van november tot april, in dezelfde periode als het droge seizoen aan de zuidkust. De boten vertrekken vroeg en de omstandigheden zijn het best op kalme ochtenden. Kalpitiya past bij een andere kalender: dolfijnen het hele jaar en potvissen in bepaalde periodes verder op zee, in dieper water. Het laat zich goed combineren met Wilpattu of de noordwestkust.\n\nSchildpaddenkwekerijen langs de zuidkust zijn leerzaam, maar geen ontmoeting met wilde dieren. Als ethiek voor u telt, kies dan centra die jonge schildpadden op de juiste manier vrijlaten en vermijd locaties die volwassen schildpadden in bassins houden om ze te tonen.',
      },
      {
        id: 'birdlife',
        title: 'Vogels en kleinere zoogdieren die de omweg waard zijn',
        body: 'Nationaal park Bundala, bij Hambantota, is een Ramsar watergebied dat een bolwerk is voor trekkende steltlopers, flamingo’s en zoutwaterkrokodillen. Het is uitstekend voor vogelaars en wordt op standaard rondreizen vaak overgeslagen. Het bosreservaat Sinharaja, een regenwoud van UNESCO, herbergt een groot deel van de endemische vogels van Sri Lanka. De beste manier is te voet met een lokale gids, niet vanuit een jeep.\n\nKleinere parken zoals Gal Oya (bootsafari’s op het stuwmeer) en Horton Plains (sambarherten en vogels van het hoogland) belonen reizigers die meer variatie willen dan alleen de lijn van Yala naar Udawalawe.',
      },
      {
        id: 'parkGuide',
        title: 'Kiezen tussen Yala, Udawalawe, Minneriya en Wilpattu',
        body: 'Yala: het best voor luipaarden, een gevarieerd leefgebied en combinatie met de culturele driehoek, maar druk en ongeveer een maand per jaar gesloten (meestal in september) voor onderhoud. Udawalawe: het best voor olifanten, vooral met kinderen of weinig tijd. Minneriya en Kaudulla: seizoensgebonden samenkomsten van olifanten bij Sigiriya. Controleer het waterpeil voor u boekt. Wilpattu: rustiger gebied voor luipaarden en beren, met een langere en bosrijkere rit.\n\nDe meeste rondreizen van een week nemen verstandig één of twee parken op, niet vier. Uw privéchauffeur kan de parken ordenen op seizoen, rijtijd en wat u elders in Azië al hebt gezien.',
      },
      {
        id: 'ethicsAndSeasons',
        title: 'Ethiek, seizoenen en verantwoord kijken',
        body: 'Blijf in de jeep, tenzij de parkregels uitdrukkelijk iets anders toestaan. Moedig chauffeurs nooit aan om dieren te achtervolgen, hun pad te blokkeren of moeders met kalveren te verdringen. Flitsfotografie en luid gedrag belasten wilde dieren. Een verrekijker en geduld zijn elke keer beter dan een foto van dichtbij.\n\nIn de droge maanden (ruwweg mei tot september in de parken in het zuidoosten, november tot april voor walvissen) verzamelen dieren zich bij het water en is het zicht beter. Moessonregen legt safariritten zelden helemaal stil, maar kan modderige paden en minder katachtigen onderweg betekenen. Stem de parkkeuze af op onze gids over de beste reistijd en boek jeeps via betrouwbare aanbieders, niet via losse lokkers bij de poort.',
      },
    ],
    faq: [
      {
        q: 'Welk park is het best om olifanten te zien in Sri Lanka?',
        a: 'Udawalawe is het hele jaar het meest betrouwbaar. Minneriya en Kaudulla zijn spectaculair voor grote samenkomsten, ruwweg van juli tot oktober, wanneer het waterpeil de kuddes naar de oevers van de tanks trekt.',
      },
      {
        q: 'Kan ik luipaarden zien tijdens één safari in Yala?',
        a: 'Dat kan, maar het is niet gegarandeerd. Luipaarden blijven schuw, ook in Yala. Twee ritten (ochtend en avond) op opeenvolgende dagen geven een duidelijk betere kans dan één gehaaste ronde.',
      },
      {
        q: 'Wanneer is het seizoen voor walvissen bij Mirissa?',
        a: 'Ruwweg van november tot april, met de kalmste zee meestal in de ochtend. Buiten die periode richt u zich beter op parken of de oostkust dan op een geforceerde tocht op zee.',
      },
      {
        q: 'Is een bezoek aan een olifantenweeshuis ethisch?',
        a: 'Veel reizigers geven nu de voorkeur aan wilde parken boven locaties met dieren in gevangenschap. Bezoekt u een opvang, zoek dan uit of olifanten worden vastgeketend, bereden of gebruikt voor voorstellingen. Serieuze natuurbeschermingscentra doen geen van die dingen.',
      },
      {
        q: 'Hoeveel nationale parken passen in een reis van een week door Sri Lanka?',
        a: 'Eén of twee stops voor wilde dieren werken goed naast cultuur en heuvels, bijvoorbeeld Udawalawe plus een walvistocht, of Yala met Minneriya als uw data samenvallen met The Gathering.',
      },
    ],
    ctaTitle: 'Neem wilde dieren op in uw privérondreis',
    ctaBody: 'Vertel ons uw reisdata en prioriteiten. We passen de juiste parken, jeeptijden en ritten in een rondreis met privéchauffeur in, zonder de week te overladen.',
    ctaLabel: 'Plan een route met wilde dieren',
    relatedTours: [
      { pageId: 'tour5', label: 'Sri Lanka rondreis van 5 dagen' },
      { pageId: 'tour7', label: 'Privérondreis van 7 dagen door Sri Lanka' },
      { pageId: 'tour8', label: 'Sri Lanka rondreis van 8 dagen' },
    ],
    relatedDestinations: [
      { pageId: 'destYala', label: 'Nationaal park Yala' },
      { pageId: 'destSigiriya', label: 'Sigiriya' },
    ],
    relatedGuides: [
      { pageId: 'guideSafari', label: 'Safarigids voor Sri Lanka' },
      { pageId: 'guideBestTime', label: 'Beste reistijd voor Sri Lanka' },
      { pageId: 'guidePrivateDriver', label: 'Gids voor privéchauffeurs' },
    ],
  },
  ja: {
    h1: 'スリランカの野生動物ツアー：ゾウ、ヒョウ、クジラと、見られる場所',
    lead:
      'アイルランドほどの大きさの島に、スリランカは、開けた草原のアジアゾウ、乾燥林のヒョウ、南海岸沖のシロナガスクジラ、熱帯雨林の一角の固有種の鳥と、並外れた密度の野生動物を詰め込んでいます。コツは、1回の慌ただしい朝にすべてを見ようとするのではなく、種を、適切な公園と季節に合わせることです。',
    heroAlt: 'スリランカの国立公園で草を食べる、野生のゾウ',
    sections: [
      {
        title: 'ゾウ：島で最も確実に出会える野生動物',
        body: 'スリランカは、地域でも最大級のアジアゾウの生息数を持ち、いくつかの公園では、運に頼らず、ほぼ日常的に見られます。南中部の乾燥地帯にあるウダワラウェ国立公園は、開けた地形、大きな定住の群れ、ヤーラより短い運転時間のため、最初の1時間以内にゾウに会えることが多く、ご家族に最も確実な選択です。\n\nシーギリヤ近くのミンネリヤとカウドゥッラの国立公園は、およそ7月から10月の「ザ・ギャザリング」で有名で、数百頭のゾウが、水が引いた貯水池の縁に集まります。季節と天候に左右されますが、条件が揃えば、アジア屈指の野生動物の壮観の一つです。',
      },
      {
        title: 'ヒョウ：ヤーラの主役と、ウィルパットゥの静かな代わり',
        body: 'ヤーラのブロック1は、世界でも屈指のヒョウの密度を誇りますが、ヒョウは単独で、夜行性で、完璧に保護色であることを思い出すと、その印象は変わります。忍耐強いトラッカーとの、よい朝のドライブでも、妥当な確率があり、続けて行くとさらに上がります。特に週末と祝日の混雑が、体験を損ねることがあるため、早く出発し、見られるとは限らないと受け入れてください。\n\n北西海岸のウィルパットゥ国立公園は、より森が多く、混雑の少ない環境で、ヒョウ、ナマケグマ、鳥類を見られます。最高の見出しの密度より、ジープの少なさを好む旅行者に向いています。',
      },
      {
        title: 'クジラ、イルカ、海岸の野生動物',
        body: 'ミリッサとカルピティヤが、二つの主なホエールウォッチングの拠点です。シロナガスクジラとマッコウクジラは、およそ11月から4月に、南海岸の乾季と重なって、ミリッサ沖に現れます。ボートは早朝に出発し、穏やかな朝が最適です。カルピティヤは、異なる暦に向いており、イルカは一年中、マッコウクジラは沖合の深い海の時期で、ウィルパットゥまたは北西海岸と組み合わせるとよいでしょう。\n\n南海岸のウミガメの孵化場は、野生との出会いではなく、学びの場です。倫理が気になる方は、子ガメを適切に放流するセンターを選び、成体のウミガメを水槽で展示する施設は避けてください。',
      },
      {
        title: '足を延ばす価値のある、鳥と小型の哺乳類',
        body: 'ハンバントタ近くのブンダラ国立公園は、渡り鳥のシギ・チドリ類、フラミンゴ、イリエワニの、ラムサール条約の湿地の拠点で、バードウォッチャーに最適ですが、標準的な周遊では見過ごされがちです。ユネスコの熱帯雨林、シンハラージャ森林保護区は、スリランカの固有種の鳥の高い割合が生息し、ジープよりも、現地のガイドと歩いて探索するのが最適です。\n\nガル・オヤ（貯水池のボートサファリ）やホートン・プレインズ（サンバーと高原の鳥）などの小さな公園は、ヤーラからウダワラウェの軸を超えた多様性を求める旅行者に、報いてくれます。',
      },
      {
        title: 'ヤーラ、ウダワラウェ、ミンネリヤ、ウィルパットゥの選び方',
        body: 'ヤーラ：ヒョウ、多様な環境、文化三角地帯との組み合わせの旅程に最適ですが、混雑し、毎年約1か月（通常は9月）、メンテナンスのため閉鎖されます。ウダワラウェ：特にお子様連れや時間が限られる場合の、ゾウに最適です。ミンネリヤとカウドゥッラ：シーギリヤ近くの、季節限定のゾウの集まりで、予約の前に水位を確認してください。ウィルパットゥ：より静かなヒョウとクマの生息地で、より長く、森の多い運転です。\n\nほとんどの1週間の周遊ツアーは、4つではなく、1つか2つの公園を含めるのが賢明です。ドライバーガイドは、季節、運転時間、アジアの他の場所でお客様がすでに見たものに合わせて、公園の順番を決められます。',
      },
      {
        title: '倫理、季節、責任ある観察',
        body: '公園の規則で明示的に認められていない限り、ジープから出ないでください。ドライバーに動物を追いかけさせたり、行く手を遮ったり、子連れの母親を取り囲んだりするよう、促さないでください。フラッシュ撮影と大きな音は、野生動物にストレスを与えます。双眼鏡と忍耐は、いつでも接近した撮影より勝ります。\n\n乾季の月（南東の公園はおよそ5月から9月、クジラは11月から4月）は、動物が水場に集まり、視界がよくなります。モンスーンの雨が、サファリを完全に中止させることはまれですが、道がぬかるみ、動き回るネコ科の動物が減ることがあります。公園選びは、最適な時期のガイドと組み合わせ、ジープは、ゲートの場当たり的な客引きではなく、信頼できる会社を通じて予約してください。',
      },
    ],
    faq: [
      {
        q: 'スリランカで、ゾウを見るのに最も良い公園はどこですか？',
        a: 'ウダワラウェが、一年を通して最も確実です。ミンネリヤとカウドゥッラは、水位が群れを貯水池の縁に引き寄せる、およそ7月から10月に、大きな集まりで壮観です。',
      },
      {
        q: 'ヤーラのサファリ1回で、ヒョウを見られますか？',
        a: '可能ですが、保証はありません。ヒョウは、ヤーラでも見つけにくいです。連続する日の2回のドライブ（朝と夕方）は、慌ただしい1回より、明らかによい確率を与えます。',
      },
      {
        q: 'ミリッサのホエールウォッチングの季節は、いつですか？',
        a: 'およそ11月から4月で、穏やかな海は、朝が最も多いです。その時期以外は、無理に沖合へ出ず、公園や東海岸に注目してください。',
      },
      {
        q: 'ゾウの孤児院を訪れるのは、倫理的ですか？',
        a: '多くの旅行者は、現在、飼育施設より野生の公園を好みます。保護施設を訪れる場合は、ゾウが鎖でつながれていないか、乗られていないか、ショーに使われていないかを調べてください。信頼できる保全センターは、そのどれも行いません。',
      },
      {
        q: '1週間のスリランカ旅行に、国立公園はいくつ入りますか？',
        a: '1つか2つの野生動物の立ち寄りが、文化と高原地帯とうまく合います。たとえば、ウダワラウェとホエールウォッチング、または日程が「ザ・ギャザリング」に合えば、ヤーラとミンネリヤです。',
      },
    ],
    ctaTitle: '専用車の旅程に、野生動物を組み込む',
    ctaBody: '旅行の日程と優先事項をお知らせください。1週間を詰め込みすぎず、適切な公園、ジープの時間、運転区間を、ドライバーガイド付きの周遊ツアーに組み込みます。',
    ctaLabel: '野生動物のルートを計画する',
    relatedTours: [
      { pageId: 'tour5', label: '5日間のスリランカツアー' },
      { pageId: 'tour7', label: '7日間のスリランカ貸切ツアー' },
      { pageId: 'tour8', label: '8日間のスリランカツアー' },
    ],
    relatedDestinations: [
      { pageId: 'destYala', label: 'ヤーラ国立公園' },
      { pageId: 'destSigiriya', label: 'シーギリヤ' },
    ],
    relatedGuides: [
      { pageId: 'guideSafari', label: 'スリランカのサファリガイド' },
      { pageId: 'guideBestTime', label: 'スリランカを訪れるのに最適な時期' },
      { pageId: 'guidePrivateDriver', label: '専用車ドライバーガイド' },
    ],
  },
  zh: {
    h1: '斯里蘭卡野生動物之旅：大象、豹、鯨魚與觀察地點',
    lead:
      '對一座大約和愛爾蘭差不多大的島嶼來說，斯里蘭卡擁有驚人密度的野生動物：開闊草原上的亞洲象、乾燥森林中的豹、南部海岸外的藍鯨，以及雨林角落的特有鳥類。訣竅是把物種與正確的公園和季節配對，而不是想在匆忙的一個早上看遍一切。',
    heroAlt: '在斯里蘭卡國家公園吃草的野生大象',
    sections: [
      {
        title: '大象：島上最穩定的野生動物相遇',
        body:
          '斯里蘭卡擁有該地區最大的亞洲象族群之一，幾個公園使目擊幾乎成為常態，而不是靠運氣。位於中南部乾燥地帶的烏達瓦拉韋國家公園，是最適合家庭的可靠選擇：開闊的地形、龐大的常駐象群，以及比亞拉更短的車程，往往讓您在第一個小時內就看到大象。\n\n錫吉里耶附近的明尼里亞與考杜拉國家公園，以大約7月至10月的「大象聚集」聞名，這時數百頭大象聚集在逐漸退去的水庫邊緣。這是季節性的，也取決於天氣，但當條件吻合時，它是亞洲最偉大的野生動物奇觀之一。',
      },
      {
        title: '豹：亞拉的明星，威爾帕圖是較安靜的選擇',
        body:
          '亞拉第1區擁有世界上最高的豹密度之一，這聽起來令人印象深刻，直到您想起豹是獨居、夜行，而且偽裝得完美。有耐心的追蹤員陪同的一次好的早晨巡遊，仍然有合理的機會；連續的巡遊更能提高機會。人潮，特別是週末與公共假期前後，可能降低體驗：請早點出發，並接受目擊永遠無法保證。\n\n位於西北海岸的威爾帕圖國家公園，提供更多森林、較不擁擠的環境，有豹、懶熊與鳥類。它適合偏好較少吉普車、而不是最高知名密度的旅客。',
      },
      {
        title: '鯨魚、海豚與海岸野生動物',
        body:
          '米瑞莎與卡爾皮蒂亞是兩個主要的賞鯨基地。藍鯨與抹香鯨大約在11月至4月出現在米瑞莎外海，與南部海岸的乾季重疊；船很早出發，平靜的早晨條件最佳。卡爾皮蒂亞適合不同的時間表：全年有海豚，在較深的外海時段有抹香鯨，很適合與威爾帕圖或西北海岸結合。\n\n南部海岸的海龜孵化場，是教育性質，而不是野生相遇；如果倫理對您很重要，請選擇正確釋放幼龜的中心，並避免把成年海龜關在水槽中展示的場所。',
      },
      {
        title: '值得繞道的鳥類與小型哺乳動物',
        body:
          '漢班托塔附近的本達拉國家公園，是拉姆薩爾濕地，是遷徙涉禽、紅鶴與鹹水鱷的據點，非常適合賞鳥者，卻常被標準環島行程忽略。辛哈拉亞森林保護區是世界遺產雨林，擁有斯里蘭卡很高比例的特有鳥類，最適合與當地導遊步行探索，而不是乘坐吉普車。\n\n像加爾奧亞（水庫上的船上野生動物遊）與霍頓平原（水鹿與高地鳥類）這類較小的公園，會回報想在亞拉到烏達瓦拉韋這條軸線之外尋求多樣性的旅客。',
      },
      {
        title: '在亞拉、烏達瓦拉韋、明尼里亞與威爾帕圖之間選擇',
        body:
          '亞拉：最適合看豹、多樣的棲地，以及與文化三角區結合的行程，但人多，且每年約關閉一個月（通常是9月）進行維護。烏達瓦拉韋：最適合看大象，尤其是帶孩子或時間有限時。明尼里亞與考杜拉：錫吉里耶附近季節性的象群聚集，預訂前請確認水位。威爾帕圖：較安靜的豹與熊的地區，車程較長、森林較多。\n\n大多數一週的環島行程，明智的做法是安排一到兩個公園，而不是四個。您的司機兼導遊，可以依季節、車程時間，以及您在亞洲其他地方已經看過什麼，來安排公園的順序。',
      },
      {
        title: '倫理、季節與負責任的觀察',
        body:
          '除非公園規定明確允許，否則請留在吉普車內；絕不要鼓勵司機追趕動物、擋住牠們的去路，或圍住帶著幼崽的母獸。閃光燈與喧鬧的行為會讓野生動物緊張：望遠鏡與耐心，永遠勝過特寫。\n\n乾季（東南部公園大約5月至9月，賞鯨則是11月至4月）讓動物集中在水邊，也改善能見度。季風雨很少完全取消野生動物遊，但可能代表泥濘的小徑與較少活動的貓科動物。請把公園的選擇與我們的最佳造訪時間指南搭配，並透過信譽良好的業者預訂吉普車，而不是在入口處向臨時攬客的人預訂。',
      },
    ],
    faq: [
      {
        q: '在斯里蘭卡，哪個公園最適合看大象？',
        a: '烏達瓦拉韋全年最可靠；明尼里亞與考杜拉大約在7月至10月，水位把象群吸引到水庫邊緣時，有壯觀的大型聚集。',
      },
      {
        q: '一次亞拉野生動物遊就能看到豹嗎？',
        a: '有可能，但無法保證：即使在亞拉，豹也很難捉摸。連續兩天各安排兩次巡遊（早晨與傍晚），機會明顯優於一次匆忙的行程。',
      },
      {
        q: '米瑞莎的賞鯨季是什麼時候？',
        a: '大約11月至4月，平靜的海面多出現在早晨。在這個時段之外，請把重點放在公園或東海岸，而不是勉強出海。',
      },
      {
        q: '造訪大象孤兒院符合倫理嗎？',
        a: '現在許多旅客偏好野生公園，而不是圈養的設施。如果您造訪保護區，請查證大象是否被鎖鏈拴住、被騎乘或被用於表演；信譽良好的保育中心兩者都不會做。',
      },
      {
        q: '一週的斯里蘭卡行程可以安排幾個國家公園？',
        a: '一到兩個野生動物停留點，與文化和高地搭配得很好，例如烏達瓦拉韋加上賞鯨，或是日期吻合大象聚集時，亞拉搭配明尼里亞。',
      },
    ],
    ctaTitle: '把野生動物加入您的專屬行程',
    ctaBody: '告訴我們您的旅行日期與優先事項，我們會把合適的公園、吉普車時段與車程路段，排進附司機導覽的環島行程，而不會讓一週的行程過載。',
    ctaLabel: '規劃野生動物路線',
    relatedTours: [
      { pageId: 'tour5', label: '5天斯里蘭卡行程' },
      { pageId: 'tour7', label: '7天斯里蘭卡專屬行程' },
      { pageId: 'tour8', label: '8天斯里蘭卡行程' },
    ],
    relatedDestinations: [
      { pageId: 'destYala', label: '亞拉國家公園' },
      { pageId: 'destSigiriya', label: '錫吉里耶' },
    ],
    relatedGuides: [
      { pageId: 'guideSafari', label: '斯里蘭卡野生動物遊指南' },
      { pageId: 'guideBestTime', label: '最佳造訪斯里蘭卡時間' },
      { pageId: 'guidePrivateDriver', label: '專屬司機兼導遊' },
    ],
  },
};
