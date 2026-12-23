import type { ArticleContent } from '../articles/types';

/**
 * Sri Lanka wildlife guide (pageId: guideWildlife).
 * English is the full BaseArticle; other locales overlay text by index.
 */
export const WILDLIFE_GUIDE: ArticleContent = {
  en: {
    h1: 'Sri Lanka Wildlife Tours: Elephants, Leopards, Whales and Where to See Them',
    lead: 'For an island roughly the size of Ireland, Sri Lanka packs an extraordinary density of wildlife: Asian elephants in open grasslands, leopards in dry forest, blue whales off the south coast and endemic birds in rainforest pockets. The trick is matching species to the right park and season, not trying to see everything in one rushed morning.',
    heroImage: 'assets/img/5daysTours/45.webp',
    heroAlt: 'Wild elephants grazing in a Sri Lankan national park',
    sections: [
      {
        id: 'elephants',
        title: 'Elephants: the island’s most reliable wildlife encounter',
        body: 'Sri Lanka holds one of the largest Asian elephant populations in the region, and several parks make sightings almost routine rather than lucky. Udawalawe National Park, in the south central dry zone, is the most dependable choice for families: open terrain, a large resident herd and shorter drives than Yala often mean elephants within the first hour.\n\nMinneriya and Kaudulla national parks, near Sigiriya, are famous for “The Gathering” from roughly July to October, when hundreds of elephants converge on the receding tank edges. It is seasonal and weather dependent, but when conditions align it is one of Asia’s great wildlife spectacles.',
      },
      {
        id: 'leopards',
        title: 'Leopards: Yala’s star, Wilpattu’s quieter alternative',
        body: 'Yala Block I holds one of the world’s highest leopard densities, which sounds impressive until you remember leopards are solitary, nocturnal and perfectly camouflaged. A good morning drive with a patient tracker still gives reasonable odds; back to back drives improve them further. Crowds, especially around weekends and public holidays, can reduce the experience, so start early and accept that a sighting is never guaranteed.\n\nWilpattu National Park, on the north west coast, offers a more forested, less congested setting with leopards, sloth bears and birdlife. It suits travellers who prefer fewer jeeps over the highest headline density.',
      },
      {
        id: 'whalesAndMarine',
        title: 'Whales, dolphins and coastal wildlife',
        body: 'Mirissa and Kalpitiya are the two main whale watching bases. Blue whales and sperm whales appear off Mirissa roughly from November to April, overlapping the south coast’s dry season; boats leave early and conditions are best on calm mornings. Kalpitiya suits a different calendar: dolphins year round and sperm whales in deeper offshore windows, and it works well combined with Wilpattu or the north west coast.\n\nTurtle hatcheries along the south coast are educational rather than wild encounters; if ethics matter to you, favour centres that release hatchlings properly and avoid venues that keep adult turtles in tanks for display.',
      },
      {
        id: 'birdlife',
        title: 'Birds and smaller mammals worth the detour',
        body: 'Bundala National Park, near Hambantota, is a Ramsar wetland stronghold for migratory waders, flamingos and saltwater crocodiles, excellent for birders and often overlooked on standard round tours. Sinharaja Forest Reserve, a UNESCO rainforest, holds a high proportion of Sri Lanka’s endemic birds and is best explored on foot with a local guide rather than from a jeep.\n\nSmaller parks like Gal Oya (boat safaris on the reservoir) and Horton Plains (sambar deer and highland birds) reward travellers who want variety beyond the Yala to Udawalawe axis.',
      },
      {
        id: 'parkGuide',
        title: 'Choosing between Yala, Udawalawe, Minneriya and Wilpattu',
        body: 'Yala: best for leopards, varied habitat and combined Cultural Triangle itineraries, but busy and closed for roughly a month each year (usually September) for maintenance. Udawalawe: best for elephants, especially with children or limited time. Minneriya/Kaudulla: seasonal elephant gatherings near Sigiriya, so check water levels before booking. Wilpattu: quieter leopard and bear country with a longer, more forested drive.\n\nMost one week round tours sensibly include one or two parks, not four. Your driver guide can sequence parks by season, driving time and what you have already seen elsewhere in Asia.',
      },
      {
        id: 'ethicsAndSeasons',
        title: 'Ethics, seasons and responsible viewing',
        body: 'Stay inside the jeep unless the park rules explicitly allow otherwise; never encourage drivers to chase animals, block their path or crowd mothers with calves. Flash photography and loud behaviour stress wildlife; binoculars and patience beat close ups every time.\n\nDry season months (roughly May to September in the south east parks, November to April for whales) concentrate animals at water and improve visibility. Monsoon rain rarely cancels safaris entirely but can mean muddy tracks and fewer cats on the move. Pair park choice with our best time guide and book jeeps through reputable operators rather than ad hoc touts at the gate.',
      },
    ],
    faq: [
      {
        q: 'Which park is best for seeing elephants in Sri Lanka?',
        a: 'Udawalawe is the most reliable year round; Minneriya and Kaudulla are spectacular for large gatherings from roughly July to October when water levels draw herds to the tank edges.',
      },
      {
        q: 'Can I see leopards on a single Yala safari?',
        a: 'Possible, but not guaranteed: leopards are elusive even in Yala. Two drives (morning and evening) on consecutive days give noticeably better odds than one rushed round.',
      },
      {
        q: 'When is whale watching season in Mirissa?',
        a: 'Roughly November to April, with calm seas most common in the morning. Outside that window, focus on parks or the east coast rather than forcing an offshore trip.',
      },
      {
        q: 'Is it ethical to visit elephant orphanages?',
        a: 'Many travellers now prefer wild parks over captive facilities. If you visit a sanctuary, research whether elephants are chained, ridden or used for performances; reputable conservation centres do neither.',
      },
      {
        q: 'How many national parks fit in a One Week Sri Lanka trip?',
        a: 'One or two wildlife stops work well alongside culture and hills, for example Udawalawe plus a whale trip, or Yala with Minneriya if dates align with the gathering.',
      },
      {
        q: 'How do I book a wildlife tour of Sri Lanka directly?',
        a: 'Tell us your dates and the parks you want. Our local team arranges jeeps, trackers and transfers and sends a free quote. You book directly with us, with no middlemen.',
      },
    ],
    ctaTitle: 'Build wildlife into your private itinerary',
    ctaBody: 'Tell us your travel dates and priorities and we will slot the right parks, jeep times and driving legs into a chauffeur guided round tour without overloading the week. Book direct with our local team: free quote, English speaking chauffeur guide, no middlemen.',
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
      { pageId: 'guideSafari', label: 'Sri Lanka Safari Guide' },
      { pageId: 'guideBestTime', label: 'Best Time to Visit Sri Lanka' },
      { pageId: 'guidePrivateDriver', label: 'Private Driver Guide' },
    ],
  },

  de: {
    h1: 'Sri Lanka Tierwelt: Elefanten, Leoparden, Wale und wo Sie sie sehen',
    lead: 'Für eine Insel von etwa der Größe Irlands bietet Sri Lanka eine außergewöhnliche Dichte an Tierwelt: asiatische Elefanten im offenen Grasland, Leoparden im Trockenwald, Blauwale vor der Südküste und endemische Vögel in Regenwaldinseln. Der Trick besteht darin, die Arten dem richtigen Park und der richtigen Jahreszeit zuzuordnen, und nicht, alles an einem gehetzten Morgen sehen zu wollen.',
    heroAlt: 'Elefantenherde im Nationalpark bei einer Tierreise in Sri Lanka',
    sections: [
      {
        title: 'Elefanten: die verlässlichste Begegnung mit der Tierwelt der Insel',
        body: 'Sri Lanka hat eine der größten Populationen asiatischer Elefanten der Region, und in mehreren Parks sind Sichtungen fast Routine statt Glückssache. Der Udawalawe Nationalpark in der zentralen Trockenzone des Südens ist die verlässlichste Wahl für Familien: offenes Gelände, eine große ansässige Herde und kürzere Fahrten als in Yala bringen oft schon in der ersten Stunde Elefanten.\n\nDie Nationalparks Minneriya und Kaudulla nahe Sigiriya sind von etwa Juli bis Oktober berühmt für „The Gathering“, wenn sich Hunderte Elefanten an den zurückweichenden Ufern der Stauseen versammeln. Es ist saisonal und wetterabhängig, aber wenn die Bedingungen stimmen, ist es eines der großen Naturschauspiele Asiens.',
      },
      {
        title: 'Leoparden: Yala als Star, Wilpattu als ruhigere Alternative',
        body: 'Yala Block I hat eine der höchsten Leopardendichten der Welt. Das klingt beeindruckend, bis man bedenkt, dass Leoparden Einzelgänger, nachtaktiv und perfekt getarnt sind. Eine gute Morgenfahrt mit einem geduldigen Tracker gibt trotzdem vernünftige Chancen, zwei Fahrten hintereinander verbessern sie weiter. Andrang, besonders an Wochenenden und Feiertagen, kann das Erlebnis schmälern. Starten Sie früh und nehmen Sie hin, dass eine Sichtung nie garantiert ist.\n\nDer Wilpattu Nationalpark an der Nordwestküste bietet eine waldigere, weniger überlaufene Umgebung mit Leoparden, Lippenbären und Vogelwelt. Er passt zu Reisenden, die lieber weniger Jeeps haben als die höchste Dichte der Schlagzeilen.',
      },
      {
        title: 'Wale, Delfine und Tiere an der Küste',
        body: 'Mirissa und Kalpitiya sind die zwei wichtigsten Standorte für die Walbeobachtung. Blauwale und Pottwale zeigen sich vor Mirissa etwa von November bis April und decken sich mit der Trockenzeit der Südküste. Die Boote fahren früh los, und die Bedingungen sind an ruhigen Morgen am besten. Kalpitiya hat einen anderen Kalender: Delfine das ganze Jahr und Pottwale in tieferen Zeitfenstern weiter draußen, und es lässt sich gut mit Wilpattu oder der Nordwestküste verbinden.\n\nSchildkrötenstationen an der Südküste sind eher lehrreich als echte Wildbegegnungen. Wenn Ihnen Ethik wichtig ist, bevorzugen Sie Zentren, die Jungtiere sachgemäß freilassen, und meiden Sie Orte, die erwachsene Schildkröten zur Schau in Becken halten.',
      },
      {
        title: 'Vögel und kleinere Säugetiere, die den Abstecher wert sind',
        body: 'Der Bundala Nationalpark bei Hambantota ist ein Ramsar Feuchtgebiet mit Zugvögeln, Flamingos und Salzwasserkrokodilen, hervorragend für Vogelbeobachter und auf üblichen Rundreisen oft übersehen. Das Sinharaja Forest Reserve, ein UNESCO Regenwald, beherbergt einen hohen Anteil der endemischen Vögel Sri Lankas und erkundet man am besten zu Fuß mit einem örtlichen Guide statt vom Jeep aus.\n\nKleinere Parks wie Gal Oya (Bootssafaris auf dem Stausee) und die Horton Plains (Sambarhirsche und Vögel der Höhe) belohnen Reisende, die Abwechslung abseits der Achse von Yala nach Udawalawe wünschen.',
      },
      {
        title: 'Yala, Udawalawe, Minneriya oder Wilpattu wählen',
        body: 'Yala: am besten für Leoparden, vielfältige Lebensräume und die Kombination mit Routen durchs Kulturdreieck, aber voll und für etwa einen Monat im Jahr (meist im September) wegen Wartung geschlossen. Udawalawe: am besten für Elefanten, besonders mit Kindern oder wenig Zeit. Minneriya und Kaudulla: saisonale Elefantentreffen nahe Sigiriya, prüfen Sie vor der Buchung den Wasserstand. Wilpattu: ruhigeres Land der Leoparden und Bären mit längerer, waldigerer Fahrt.\n\nDie meisten einwöchigen Rundreisen enthalten sinnvollerweise einen oder zwei Parks und nicht vier. Ihr Fahrer mit Guide Kenntnissen kann die Parks nach Jahreszeit, Fahrzeit und dem ordnen, was Sie anderswo in Asien schon gesehen haben.',
      },
      {
        title: 'Ethik, Jahreszeiten und verantwortungsvolles Beobachten',
        body: 'Bleiben Sie im Jeep, sofern die Parkregeln nichts anderes ausdrücklich erlauben. Fordern Sie Fahrer nie auf, Tiere zu jagen, ihnen den Weg zu versperren oder Mütter mit Kälbern zu bedrängen. Blitzlicht und lautes Verhalten stressen Wildtiere. Fernglas und Geduld schlagen jede Nahaufnahme.\n\nDie Trockenzeit (etwa Mai bis September in den Parks im Südosten, November bis April für Wale) konzentriert die Tiere am Wasser und verbessert die Sicht. Monsunregen sagt Safaris selten ganz ab, kann aber matschige Pisten und weniger streifende Raubkatzen bedeuten. Verbinden Sie die Parkwahl mit unserem Ratgeber zur besten Reisezeit und buchen Sie Jeeps über seriöse Anbieter statt über Schlepper am Tor.',
      },
    ],
    faq: [
      {
        q: 'Welcher Park ist in Sri Lanka am besten für Elefanten?',
        a: 'Udawalawe ist das ganze Jahr am verlässlichsten. Minneriya und Kaudulla sind von etwa Juli bis Oktober spektakulär, wenn der Wasserstand die Herden an die Ufer der Stauseen lockt und sich große Gruppen versammeln.',
      },
      {
        q: 'Kann ich auf einer einzigen Yala Safari Leoparden sehen?',
        a: 'Möglich, aber nicht garantiert: Leoparden sind auch in Yala schwer zu finden. Zwei Fahrten (morgens und abends) an aufeinanderfolgenden Tagen geben deutlich bessere Chancen als eine gehetzte Runde.',
      },
      {
        q: 'Wann ist die Walsaison in Mirissa?',
        a: 'Etwa von November bis April, mit ruhiger See meist am Morgen. Außerhalb dieses Fensters setzen Sie besser auf Parks oder die Ostküste, statt eine Fahrt aufs Meer zu erzwingen.',
      },
      {
        q: 'Ist der Besuch von Elefantenwaisenhäusern ethisch vertretbar?',
        a: 'Viele Reisende bevorzugen heute wilde Parks gegenüber Einrichtungen mit Tieren in Gefangenschaft. Wenn Sie ein Schutzzentrum besuchen, prüfen Sie, ob Elefanten angekettet, geritten oder für Vorführungen genutzt werden. Seriöse Schutzzentren tun beides nicht.',
      },
      {
        q: 'Wie viele Nationalparks passen in eine einwöchige Sri Lanka Reise?',
        a: 'Ein oder zwei Tierstopps passen gut neben Kultur und Hochland, zum Beispiel Udawalawe plus eine Waltour oder Yala mit Minneriya, wenn die Reisedaten zum Gathering passen.',
      },
      {
        q: 'Wie buche ich eine Tierreise durch Sri Lanka direkt?',
        a: 'Nennen Sie uns Ihre Reisedaten und die gewünschten Parks. Unser lokales Team organisiert Jeeps, Tracker und Transfers und sendet ein kostenloses Angebot. Sie buchen direkt bei uns, ohne Zwischenhändler.',
      },
    ],
    ctaTitle: 'Die Tierwelt in Ihre private Route einbauen',
    ctaBody: 'Nennen Sie uns Reisedaten und Prioritäten, und wir legen die passenden Parks, Jeepzeiten und Fahrtetappen in eine Rundreise mit Fahrer, ohne die Woche zu überladen. Buchen Sie direkt bei unserem lokalen Team: kostenloses Angebot, Fahrer und Guide in einem, keine Zwischenhändler.',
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
      { pageId: 'guideSafari', label: 'Sri Lanka Safari Ratgeber' },
      { pageId: 'guideBestTime', label: 'Beste Reisezeit für Sri Lanka' },
      { pageId: 'guidePrivateDriver', label: 'Privater Fahrer in Sri Lanka' },
    ],
  },

  fr: {
    h1: 'Faune du Sri Lanka : éléphants, léopards, baleines et où les voir',
    lead: 'Pour une île à peu près de la taille de l’Irlande, le Sri Lanka concentre une densité extraordinaire de faune : éléphants d’Asie dans les prairies ouvertes, léopards en forêt sèche, baleines bleues au large de la côte sud et oiseaux endémiques dans des poches de forêt tropicale. L’astuce est d’associer chaque espèce au bon parc et à la bonne saison, pas d’essayer de tout voir en une matinée précipitée.',
    heroAlt: 'Éléphants d’Asie dans un parc national du Sri Lanka lors d’un safari',
    sections: [
      {
        title: 'Éléphants : la rencontre animale la plus fiable de l’île',
        body: 'Le Sri Lanka abrite l’une des plus grandes populations d’éléphants d’Asie de la région, et plusieurs parcs rendent les observations presque routinières plutôt que chanceuses. Le parc national d’Udawalawe, dans la zone sèche du centre sud, est le choix le plus fiable pour les familles : terrain ouvert, grand troupeau résident et sorties plus courtes qu’à Yala signifient souvent des éléphants dès la première heure.\n\nLes parcs nationaux de Minneriya et de Kaudulla, près de Sigiriya, sont célèbres pour « le Rassemblement » de juillet à octobre environ, quand des centaines d’éléphants se retrouvent au bord des réservoirs qui se retirent. C’est saisonnier et dépendant de la météo, mais quand les conditions s’alignent, c’est l’un des grands spectacles animaliers d’Asie.',
      },
      {
        title: 'Léopards : la star de Yala, l’alternative plus calme de Wilpattu',
        body: 'Yala Block I abrite l’une des plus fortes densités de léopards au monde, ce qui impressionne jusqu’à ce qu’on se rappelle que les léopards sont solitaires, nocturnes et parfaitement camouflés. Une bonne sortie du matin avec un pisteur patient donne quand même des chances raisonnables. Deux sorties consécutives les améliorent encore. La foule, surtout les week ends et jours fériés, peut réduire l’expérience : partez tôt et acceptez qu’une observation n’est jamais garantie.\n\nLe parc national de Wilpattu, sur la côte nord ouest, offre un cadre plus boisé et moins fréquenté avec léopards, ours lippus et oiseaux. Il convient à ceux qui préfèrent moins de jeeps à la plus forte densité annoncée.',
      },
      {
        title: 'Baleines, dauphins et faune côtière',
        body: 'Mirissa et Kalpitiya sont les deux principales bases d’observation des baleines. Baleines bleues et cachalots apparaissent au large de Mirissa de novembre à avril environ, ce qui recouvre la saison sèche de la côte sud. Les bateaux partent tôt et les conditions sont meilleures par matin calme. Kalpitiya suit un autre calendrier : dauphins toute l’année et cachalots à certaines périodes plus au large, et se combine bien avec Wilpattu ou la côte nord ouest.\n\nLes centres de protection des tortues le long de la côte sud sont éducatifs plutôt que des rencontres avec des animaux sauvages. Si l’éthique compte pour vous, privilégiez les centres qui relâchent correctement les bébés et évitez ceux qui gardent des tortues adultes en bassin pour les montrer.',
      },
      {
        title: 'Oiseaux et petits mammifères qui valent le détour',
        body: 'Le parc national de Bundala, près de Hambantota, est une zone humide Ramsar importante pour les limicoles migrateurs, les flamants et les crocodiles marins, excellente pour les ornithologues et souvent oubliée dans les circuits classiques. La réserve forestière de Sinharaja, forêt tropicale classée à l’UNESCO, abrite une forte proportion des oiseaux endémiques du Sri Lanka et s’explore mieux à pied avec un guide local qu’en jeep.\n\nLes parcs plus petits comme Gal Oya (safaris en bateau sur le réservoir) et Horton Plains (cerfs sambar et oiseaux de montagne) récompensent les voyageurs qui veulent de la variété au delà de l’axe Yala et Udawalawe.',
      },
      {
        title: 'Choisir entre Yala, Udawalawe, Minneriya et Wilpattu',
        body: 'Yala : le meilleur pour les léopards, les habitats variés et les itinéraires combinés avec le Triangle culturel, mais fréquenté et fermé environ un mois par an (généralement en septembre) pour entretien. Udawalawe : le meilleur pour les éléphants, surtout avec des enfants ou peu de temps. Minneriya et Kaudulla : rassemblements saisonniers d’éléphants près de Sigiriya, donc vérifiez le niveau d’eau avant de réserver. Wilpattu : un pays de léopards et d’ours plus calme avec une sortie plus longue et plus boisée.\n\nLa plupart des circuits d’une semaine incluent judicieusement un ou deux parcs, pas quatre. Votre chauffeur guide peut organiser les parcs selon la saison, la durée de route et ce que vous avez déjà vu ailleurs en Asie.',
      },
      {
        title: 'Éthique, saisons et observation responsable',
        body: 'Restez dans la jeep sauf si le règlement du parc l’autorise explicitement. N’encouragez jamais les chauffeurs à poursuivre les animaux, à leur barrer la route ou à serrer des femelles avec leurs petits. Le flash et le bruit stressent la faune. Des jumelles et de la patience valent toujours mieux que des gros plans.\n\nLes mois de saison sèche (environ mai à septembre dans les parcs du sud est, novembre à avril pour les baleines) concentrent les animaux autour de l’eau et améliorent la visibilité. La pluie de mousson annule rarement un safari entièrement, mais peut signifier des pistes boueuses et moins de félins en mouvement. Associez le choix du parc à notre guide de la meilleure période et réservez les jeeps auprès d’opérateurs sérieux plutôt que de rabatteurs improvisés à l’entrée.',
      },
    ],
    faq: [
      {
        q: 'Quel parc est le meilleur pour voir des éléphants au Sri Lanka ?',
        a: 'Udawalawe est le plus fiable toute l’année. Minneriya et Kaudulla sont spectaculaires pour les grands rassemblements de juillet à octobre environ, quand le niveau d’eau attire les troupeaux au bord des réservoirs.',
      },
      {
        q: 'Peut on voir des léopards en un seul safari à Yala ?',
        a: 'C’est possible, mais pas garanti : les léopards sont insaisissables, même à Yala. Deux sorties (matin et soir) sur des jours consécutifs donnent nettement plus de chances qu’une seule tournée précipitée.',
      },
      {
        q: 'Quand est la saison d’observation des baleines à Mirissa ?',
        a: 'De novembre à avril environ, avec une mer calme surtout le matin. En dehors de cette période, concentrez vous sur les parcs ou la côte est plutôt que de forcer une sortie en mer.',
      },
      {
        q: 'Est il éthique de visiter des orphelinats d’éléphants ?',
        a: 'Beaucoup de voyageurs préfèrent désormais les parcs sauvages aux structures captives. Si vous visitez un sanctuaire, vérifiez si les éléphants sont enchaînés, montés ou utilisés pour des spectacles : les vrais centres de conservation ne font ni l’un ni l’autre.',
      },
      {
        q: 'Combien de parcs nationaux peut on voir en une semaine au Sri Lanka ?',
        a: 'Un ou deux arrêts faune fonctionnent bien avec la culture et les hautes terres, par exemple Udawalawe plus une sortie baleines, ou Yala avec Minneriya si les dates coïncident avec le rassemblement.',
      },
      {
        q: 'Comment réserver directement un circuit faune au Sri Lanka ?',
        a: 'Indiquez vos dates et les parcs souhaités. Notre équipe locale organise les jeeps, les pisteurs et les transferts, puis envoie un devis gratuit. Vous réservez en direct avec nous, sans intermédiaire.',
      },
    ],
    ctaTitle: 'Intégrez la faune à votre itinéraire privé',
    ctaBody: 'Indiquez vos dates de voyage et vos priorités : nous plaçons les bons parcs, horaires de jeep et trajets dans un circuit guidé avec chauffeur sans surcharger la semaine. Réservez en direct avec notre équipe locale : devis gratuit, chauffeur guide anglophone, sans intermédiaire.',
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
      { pageId: 'guideSafari', label: 'Guide du safari au Sri Lanka' },
      { pageId: 'guideBestTime', label: 'Quand partir au Sri Lanka' },
      { pageId: 'guidePrivateDriver', label: 'Chauffeur privé au Sri Lanka' },
    ],
  },

  it: {
    h1: 'Fauna dello Sri Lanka: elefanti, leopardi, balene e dove vederli',
    lead: 'Per un’isola grande più o meno quanto l’Irlanda, lo Sri Lanka concentra una densità straordinaria di fauna: elefanti asiatici nelle praterie aperte, leopardi nella foresta secca, balenottere azzurre al largo della costa sud e uccelli endemici in sacche di foresta pluviale. Il trucco è abbinare ogni specie al parco e alla stagione giusti, non provare a vedere tutto in una mattina frettolosa.',
    heroAlt: 'Elefanti asiatici in un parco nazionale dello Sri Lanka durante un safari',
    sections: [
      {
        title: 'Elefanti: l’incontro con la fauna più affidabile dell’isola',
        body: 'Lo Sri Lanka ospita una delle più grandi popolazioni di elefanti asiatici della regione e diversi parchi rendono gli avvistamenti quasi di routine più che fortunati. Il parco nazionale di Udawalawe, nella zona secca del centro sud, è la scelta più affidabile per le famiglie: terreno aperto, un grande branco residente e uscite più brevi di Yala significano spesso elefanti già nella prima ora.\n\nI parchi nazionali di Minneriya e Kaudulla, vicino a Sigiriya, sono famosi per “il Raduno” da luglio a ottobre circa, quando centinaia di elefanti si riuniscono ai bordi dei bacini che si ritirano. È stagionale e dipende dal meteo, ma quando le condizioni coincidono è uno dei grandi spettacoli faunistici dell’Asia.',
      },
      {
        title: 'Leopardi: la star di Yala, l’alternativa più tranquilla di Wilpattu',
        body: 'Yala Block I ospita una delle più alte densità di leopardi al mondo, il che impressiona finché non si ricorda che i leopardi sono solitari, notturni e perfettamente mimetizzati. Una buona uscita mattutina con un tracker paziente dà comunque probabilità ragionevoli. Due uscite consecutive le migliorano ancora. La folla, soprattutto nei fine settimana e nei giorni festivi, può ridurre l’esperienza: partite presto e accettate che un avvistamento non è mai garantito.\n\nIl parco nazionale di Wilpattu, sulla costa nord occidentale, offre un ambiente più boscoso e meno affollato con leopardi, orsi labiati e uccelli. È adatto a chi preferisce meno jeep alla massima densità dichiarata.',
      },
      {
        title: 'Balene, delfini e fauna costiera',
        body: 'Mirissa e Kalpitiya sono le due principali basi per l’avvistamento delle balene. Balenottere azzurre e capodogli compaiono al largo di Mirissa da novembre ad aprile circa, in sovrapposizione con la stagione secca della costa sud. Le barche partono presto e le condizioni sono migliori nelle mattine calme. Kalpitiya segue un calendario diverso: delfini tutto l’anno e capodogli in finestre più al largo, e si abbina bene a Wilpattu o alla costa nord occidentale.\n\nI centri di protezione delle tartarughe lungo la costa sud sono educativi più che incontri con animali selvatici. Se l’etica conta per voi, preferite i centri che rilasciano correttamente i piccoli ed evitate quelli che tengono tartarughe adulte in vasca a scopo espositivo.',
      },
      {
        title: 'Uccelli e piccoli mammiferi che valgono la deviazione',
        body: 'Il parco nazionale di Bundala, vicino a Hambantota, è una zona umida Ramsar importante per limicoli migratori, fenicotteri e coccodrilli marini, eccellente per gli ornitologi e spesso trascurata nei tour classici. La riserva forestale di Sinharaja, foresta pluviale UNESCO, ospita una grande parte degli uccelli endemici dello Sri Lanka e si esplora meglio a piedi con una guida locale che in jeep.\n\nI parchi più piccoli come Gal Oya (safari in barca sul bacino) e Horton Plains (cervi sambar e uccelli di montagna) premiano chi vuole varietà oltre l’asse Yala Udawalawe.',
      },
      {
        title: 'Scegliere tra Yala, Udawalawe, Minneriya e Wilpattu',
        body: 'Yala: il migliore per i leopardi, la varietà di habitat e gli itinerari combinati con il Triangolo Culturale, ma affollato e chiuso circa un mese all’anno (di solito a settembre) per manutenzione. Udawalawe: il migliore per gli elefanti, soprattutto con bambini o poco tempo. Minneriya e Kaudulla: raduni stagionali di elefanti vicino a Sigiriya, quindi controllate il livello dell’acqua prima di prenotare. Wilpattu: territorio più tranquillo di leopardi e orsi con un percorso più lungo e boscoso.\n\nLa maggior parte dei tour di una settimana include saggiamente uno o due parchi, non quattro. Il vostro autista guida può ordinare i parchi secondo stagione, tempo di guida e ciò che avete già visto altrove in Asia.',
      },
      {
        title: 'Etica, stagioni e osservazione responsabile',
        body: 'Restate nella jeep salvo quando il regolamento del parco lo consente esplicitamente. Non incoraggiate mai gli autisti a inseguire gli animali, a sbarrare loro il passo o a stringere le femmine con i cuccioli. Flash e rumori stressano la fauna. Binocoli e pazienza valgono sempre più dei primi piani.\n\nI mesi della stagione secca (circa da maggio a settembre nei parchi del sud est, da novembre ad aprile per le balene) concentrano gli animali attorno all’acqua e migliorano la visibilità. La pioggia monsonica raramente annulla del tutto i safari, ma può significare piste fangose e meno felini in movimento. Abbinate la scelta del parco alla nostra guida al periodo migliore e prenotate le jeep tramite operatori seri invece di procacciatori improvvisati all’ingresso.',
      },
    ],
    faq: [
      {
        q: 'Quale parco è il migliore per vedere elefanti in Sri Lanka?',
        a: 'Udawalawe è il più affidabile tutto l’anno. Minneriya e Kaudulla sono spettacolari per i grandi raduni da luglio a ottobre circa, quando il livello dell’acqua attira i branchi ai bordi dei bacini.',
      },
      {
        q: 'Si possono vedere leopardi in un solo safari a Yala?',
        a: 'È possibile ma non garantito: i leopardi sono elusivi anche a Yala. Due uscite (mattina e sera) in giorni consecutivi danno probabilità nettamente migliori di un solo giro frettoloso.',
      },
      {
        q: 'Quando è la stagione per l’avvistamento delle balene a Mirissa?',
        a: 'Da novembre ad aprile circa, con mare calmo soprattutto al mattino. Fuori da questa finestra concentratevi su parchi o costa est invece di forzare un’uscita in mare.',
      },
      {
        q: 'È etico visitare gli orfanotrofi di elefanti?',
        a: 'Molti viaggiatori preferiscono ormai i parchi selvatici alle strutture in cattività. Se visitate un santuario, verificate se gli elefanti sono incatenati, cavalcati o usati per spettacoli: i veri centri di conservazione non fanno né l’uno né l’altro.',
      },
      {
        q: 'Quanti parchi nazionali entrano in un viaggio di una settimana in Sri Lanka?',
        a: 'Una o due tappe faunistiche funzionano bene insieme a cultura e altopiani, per esempio Udawalawe più un’uscita per le balene, oppure Yala con Minneriya se le date coincidono con il raduno.',
      },
      {
        q: 'Come prenoto direttamente un tour naturalistico in Sri Lanka?',
        a: 'Indicateci le date e i parchi desiderati. Il nostro team locale organizza jeep, tracker e transfer e invia un preventivo gratuito. Prenotate direttamente con noi, senza intermediari.',
      },
    ],
    ctaTitle: 'Inserite la fauna nel vostro itinerario privato',
    ctaBody: 'Indicateci le date di viaggio e le priorità: collochiamo i parchi giusti, gli orari delle jeep e i tratti di guida in un tour con autista guida senza sovraccaricare la settimana. Prenotate direttamente con il nostro team locale: preventivo gratuito, autista guida che parla inglese, nessun intermediario.',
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
      { pageId: 'guideSafari', label: 'Guida al safari in Sri Lanka' },
      { pageId: 'guideBestTime', label: 'Quando andare in Sri Lanka' },
      { pageId: 'guidePrivateDriver', label: 'Autista privato in Sri Lanka' },
    ],
  },

  es: {
    h1: 'Fauna de Sri Lanka: elefantes, leopardos, ballenas y dónde verlos',
    lead: 'Para una isla del tamaño aproximado de Irlanda, Sri Lanka concentra una densidad extraordinaria de fauna: elefantes asiáticos en las praderas abiertas, leopardos en el bosque seco, ballenas azules frente a la costa sur y aves endémicas en bolsas de selva. El truco es combinar cada especie con el parque y la temporada adecuados, no intentar verlo todo en una mañana apresurada.',
    heroAlt: 'Elefantes asiáticos en un parque nacional de Sri Lanka durante un safari',
    sections: [
      {
        title: 'Elefantes: el encuentro con la fauna más fiable de la isla',
        body: 'Sri Lanka alberga una de las mayores poblaciones de elefantes asiáticos de la región y varios parques hacen que los avistamientos sean casi rutinarios más que cuestión de suerte. El parque nacional de Udawalawe, en la zona seca del centro sur, es la opción más fiable para familias: terreno abierto, una gran manada residente y salidas más cortas que en Yala significan a menudo elefantes ya en la primera hora.\n\nLos parques nacionales de Minneriya y Kaudulla, cerca de Sigiriya, son famosos por «la Concentración» de julio a octubre aproximadamente, cuando cientos de elefantes se reúnen en los bordes de los embalses que se retiran. Es estacional y depende del clima, pero cuando las condiciones coinciden es uno de los grandes espectáculos de fauna de Asia.',
      },
      {
        title: 'Leopardos: la estrella de Yala, la alternativa más tranquila de Wilpattu',
        body: 'Yala Block I alberga una de las mayores densidades de leopardos del mundo, lo que impresiona hasta que se recuerda que los leopardos son solitarios, nocturnos y perfectamente camuflados. Una buena salida matinal con un rastreador paciente da aun así probabilidades razonables. Dos salidas consecutivas las mejoran todavía más. La multitud, sobre todo en fines de semana y festivos, puede reducir la experiencia: sal temprano y acepta que un avistamiento nunca está garantizado.\n\nEl parque nacional de Wilpattu, en la costa noroeste, ofrece un entorno más boscoso y menos concurrido con leopardos, osos bezudos y aves. Encaja con quien prefiere menos jeeps a la máxima densidad declarada.',
      },
      {
        title: 'Ballenas, delfines y fauna costera',
        body: 'Mirissa y Kalpitiya son las dos principales bases para el avistamiento de ballenas. Las ballenas azules y los cachalotes aparecen frente a Mirissa de noviembre a abril aproximadamente, en coincidencia con la temporada seca de la costa sur. Los barcos salen temprano y las condiciones son mejores en las mañanas tranquilas. Kalpitiya sigue un calendario distinto: delfines todo el año y cachalotes en ventanas más lejanas, y combina bien con Wilpattu o con la costa noroeste.\n\nLos centros de protección de tortugas a lo largo de la costa sur son educativos más que encuentros con animales salvajes. Si la ética te importa, prefiere los centros que liberan correctamente a las crías y evita los que mantienen tortugas adultas en tanques con fines de exhibición.',
      },
      {
        title: 'Aves y pequeños mamíferos que merecen el desvío',
        body: 'El parque nacional de Bundala, cerca de Hambantota, es un humedal Ramsar importante para limícolas migratorias, flamencos y cocodrilos marinos, excelente para ornitólogos y a menudo olvidado en los tours clásicos. La reserva forestal de Sinharaja, selva tropical UNESCO, alberga una gran parte de las aves endémicas de Sri Lanka y se explora mejor a pie con un guía local que en jeep.\n\nLos parques más pequeños como Gal Oya (safari en barca por el embalse) y Horton Plains (ciervos sambar y aves de montaña) premian a quien quiere variedad más allá del eje Yala Udawalawe.',
      },
      {
        title: 'Elegir entre Yala, Udawalawe, Minneriya y Wilpattu',
        body: 'Yala: el mejor para los leopardos, la variedad de hábitats y los itinerarios combinados con el Triángulo Cultural, pero concurrido y cerrado aproximadamente un mes al año (normalmente en septiembre) por mantenimiento. Udawalawe: el mejor para los elefantes, sobre todo con niños o poco tiempo. Minneriya y Kaudulla: concentraciones estacionales de elefantes cerca de Sigiriya, así que comprueba el nivel del agua antes de reservar. Wilpattu: territorio más tranquilo de leopardos y osos con un recorrido más largo y boscoso.\n\nLa mayoría de los tours de una semana incluye, con acierto, uno o dos parques, no cuatro. Tu conductor guía puede ordenar los parques según la temporada, el tiempo de conducción y lo que ya hayas visto en otros lugares de Asia.',
      },
      {
        title: 'Ética, temporadas y observación responsable',
        body: 'Permanece en el jeep salvo cuando el reglamento del parque lo permita expresamente. No animes nunca a los conductores a perseguir a los animales, a cerrarles el paso o a acorralar a las hembras con crías. El flash y los ruidos estresan a la fauna. Los prismáticos y la paciencia valen siempre más que los primeros planos.\n\nLos meses de la temporada seca (aproximadamente de mayo a septiembre en los parques del sureste, de noviembre a abril para las ballenas) concentran a los animales alrededor del agua y mejoran la visibilidad. La lluvia monzónica rara vez anula del todo los safaris, pero puede significar pistas embarradas y menos felinos en movimiento. Combina la elección del parque con nuestra guía de la mejor época y reserva los jeeps con operadores serios en lugar de captadores improvisados en la entrada.',
      },
    ],
    faq: [
      {
        q: '¿Qué parque es el mejor para ver elefantes en Sri Lanka?',
        a: 'Udawalawe es el más fiable todo el año. Minneriya y Kaudulla son espectaculares para las grandes concentraciones de julio a octubre aproximadamente, cuando el nivel del agua atrae a las manadas a los bordes de los embalses.',
      },
      {
        q: '¿Se pueden ver leopardos en un solo safari en Yala?',
        a: 'Es posible pero no está garantizado: los leopardos son esquivos incluso en Yala. Dos salidas (mañana y tarde) en días consecutivos dan probabilidades claramente mejores que un solo recorrido apresurado.',
      },
      {
        q: '¿Cuándo es la temporada de avistamiento de ballenas en Mirissa?',
        a: 'De noviembre a abril aproximadamente, con mar tranquilo sobre todo por la mañana. Fuera de esa ventana, concéntrate en parques o en la costa este en lugar de forzar una salida al mar.',
      },
      {
        q: '¿Es ético visitar los orfanatos de elefantes?',
        a: 'Muchos viajeros prefieren ya los parques salvajes a las instalaciones en cautividad. Si visitas un santuario, comprueba si los elefantes están encadenados, se montan o se usan para espectáculos: los verdaderos centros de conservación no hacen ni lo uno ni lo otro.',
      },
      {
        q: '¿Cuántos parques nacionales caben en un viaje de una semana a Sri Lanka?',
        a: 'Una o dos paradas de fauna funcionan bien junto a la cultura y las tierras altas, por ejemplo Udawalawe más una salida de ballenas, o Yala con Minneriya si las fechas coinciden con la concentración.',
      },
      {
        q: '¿Cómo reservo directamente un tour de naturaleza por Sri Lanka?',
        a: 'Indícanos las fechas y los parques deseados. Nuestro equipo local organiza jeeps, rastreadores y traslados y envía un presupuesto gratuito. Reservas directamente con nosotros, sin intermediarios.',
      },
    ],
    ctaTitle: 'Incluye la fauna en tu itinerario privado',
    ctaBody: 'Indícanos las fechas de viaje y las prioridades: colocamos los parques adecuados, los horarios de jeep y los tramos de conducción en un tour con conductor guía sin sobrecargar la semana. Reserva directamente con nuestro equipo local: presupuesto gratuito, conductor guía que habla inglés, sin intermediarios.',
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
      { pageId: 'guideSafari', label: 'Guía de safari en Sri Lanka' },
      { pageId: 'guideBestTime', label: 'Cuándo viajar a Sri Lanka' },
      { pageId: 'guidePrivateDriver', label: 'Conductor privado en Sri Lanka' },
    ],
  },

  pl: {
    h1: 'Dzika przyroda Sri Lanki: słonie, lamparty, wieloryby i gdzie je zobaczyć',
    lead: 'Jak na wyspę mniej więcej wielkości Irlandii Sri Lanka skupia niezwykłą gęstość dzikiej przyrody: słonie azjatyckie na otwartych stepach, lamparty w suchym lesie, płetwale błękitne u wybrzeży południa i endemiczne ptaki w enklawach lasu deszczowego. Sztuka polega na dopasowaniu każdego gatunku do właściwego parku i pory roku, a nie na próbie zobaczenia wszystkiego w jeden pospieszny poranek.',
    heroAlt: 'Słonie azjatyckie w parku narodowym na Sri Lance podczas safari',
    sections: [
      {
        title: 'Słonie: najpewniejsze spotkanie z dziką przyrodą wyspy',
        body: 'Sri Lanka jest domem jednej z największych populacji słoni azjatyckich w regionie, a kilka parków sprawia, że obserwacje są niemal rutynowe, a nie kwestią szczęścia. Park Narodowy Udawalawe w suchej strefie centralno południowej to najpewniejszy wybór dla rodzin: otwarty teren, duże stado stałe i krótsze wyjazdy niż w Yali oznaczają często słonie już w pierwszej godzinie.\n\nParki narodowe Minneriya i Kaudulla koło Sigiriyi słyną z „Zgromadzenia” mniej więcej od lipca do października, gdy setki słoni gromadzą się na brzegach cofających się zbiorników. To zjawisko sezonowe i zależne od pogody, ale gdy warunki się zgrają, to jedno z wielkich widowisk przyrodniczych Azji.',
      },
      {
        title: 'Lamparty: gwiazda Yali, spokojniejsza alternatywa w Wilpattu',
        body: 'Yala Block I ma jedną z najwyższych gęstości lampartów na świecie, co robi wrażenie, dopóki nie pamięta się, że lamparty są samotnikami, nocnymi zwierzętami i doskonale się kamuflują. Dobry poranny wyjazd z cierpliwym trackerem daje mimo to rozsądne szanse. Dwa kolejne wyjazdy jeszcze je poprawiają. Tłum, zwłaszcza w weekendy i święta, może ograniczać doświadczenie: wyjedź wcześnie i zaakceptuj, że obserwacja nigdy nie jest gwarantowana.\n\nPark Narodowy Wilpattu na północno zachodnim wybrzeżu oferuje bardziej zalesione i mniej zatłoczone środowisko z lampartami, niedźwiedziami leniwcami i ptakami. Pasuje do tych, którzy wolą mniej jeepów przy największej deklarowanej gęstości.',
      },
      {
        title: 'Wieloryby, delfiny i dzika przyroda przybrzeżna',
        body: 'Mirissa i Kalpitiya to dwie główne bazy obserwacji wielorybów. Płetwale błękitne i kaszaloty pojawiają się u wybrzeży Mirissy mniej więcej od listopada do kwietnia, co pokrywa się z suchym sezonem południowego wybrzeża. Łodzie wypływają wcześnie, a warunki są lepsze w spokojne poranki. Kalpitiya ma inny kalendarz: delfiny przez cały rok i kaszaloty w dalszych oknach, a dobrze łączy się z Wilpattu lub północno zachodnim wybrzeżem.\n\nOśrodki ochrony żółwi wzdłuż południowego wybrzeża są edukacyjne, a nie są spotkaniami z dzikimi zwierzętami. Jeśli etyka jest dla Ciebie ważna, wybieraj ośrodki, które prawidłowo wypuszczają młode, i unikaj tych, które trzymają dorosłe żółwie w zbiornikach na pokaz.',
      },
      {
        title: 'Ptaki i małe ssaki warte objazdu',
        body: 'Park Narodowy Bundala koło Hambantoty to ważne mokradło Ramsar dla wędrownych siewkowych, flamingów i krokodyli morskich, doskonałe dla ornitologów i często pomijane w klasycznych wycieczkach. Rezerwat leśny Sinharaja, las deszczowy z listy UNESCO, jest domem dla dużej części endemicznych ptaków Sri Lanki i najlepiej eksploruje się go pieszo z lokalnym przewodnikiem, a nie jeepem.\n\nMniejsze parki, takie jak Gal Oya (safari łodzią po zbiorniku) i Horton Plains (jelenie sambar i ptaki górskie), nagradzają tych, którzy chcą różnorodności poza osią Yala Udawalawe.',
      },
      {
        title: 'Wybór między Yalą, Udawalawe, Minneriya i Wilpattu',
        body: 'Yala: najlepsza dla lampartów, różnorodności siedlisk i tras łączonych z Trójkątem Kulturowym, ale zatłoczona i zamknięta na około miesiąc w roku (zwykle we wrześniu) z powodu konserwacji. Udawalawe: najlepsze dla słoni, zwłaszcza z dziećmi lub przy braku czasu. Minneriya i Kaudulla: sezonowe zgromadzenia słoni koło Sigiriyi, więc sprawdź poziom wody przed rezerwacją. Wilpattu: spokojniejsze terytorium lampartów i niedźwiedzi z dłuższą, leśną trasą.\n\nWiększość tygodniowych wycieczek rozsądnie obejmuje jeden lub dwa parki, a nie cztery. Twój kierowca przewodnik może uporządkować parki według sezonu, czasu jazdy i tego, co już widziałeś gdzie indziej w Azji.',
      },
      {
        title: 'Etyka, sezony i odpowiedzialna obserwacja',
        body: 'Zostań w jeepie, chyba że regulamin parku wyraźnie na to pozwala. Nigdy nie zachęcaj kierowców do gonienia zwierząt, zagradzania im drogi lub osaczania samic z młodymi. Flesz i hałas stresują dziką przyrodę. Lornetka i cierpliwość zawsze są warte więcej niż zbliżenia.\n\nMiesiące pory suchej (mniej więcej od maja do września w parkach południowego wschodu, od listopada do kwietnia dla wielorybów) koncentrują zwierzęta wokół wody i poprawiają widoczność. Deszcz monsunowy rzadko całkowicie odwołuje safari, ale może oznaczać błotniste ścieżki i mniej kotów w ruchu. Połącz wybór parku z naszym przewodnikiem po najlepszym terminie i rezerwuj jeepy u poważnych organizatorów, a nie u improwizowanych naganiaczy przy wejściu.',
      },
    ],
    faq: [
      {
        q: 'Który park jest najlepszy do obserwacji słoni na Sri Lance?',
        a: 'Udawalawe jest najpewniejszy przez cały rok. Minneriya i Kaudulla są spektakularne podczas wielkich zgromadzeń mniej więcej od lipca do października, gdy poziom wody przyciąga stada nad brzegi zbiorników.',
      },
      {
        q: 'Czy podczas jednego safari w Yali można zobaczyć lamparta?',
        a: 'To możliwe, ale niegwarantowane: lamparty są nieuchwytne nawet w Yali. Dwa wyjazdy (rano i po południu) w kolejne dni dają wyraźnie lepsze szanse niż jedna pospieszna runda.',
      },
      {
        q: 'Kiedy jest sezon obserwacji wielorybów w Mirissie?',
        a: 'Mniej więcej od listopada do kwietnia, ze spokojnym morzem zwłaszcza rano. Poza tym oknem skup się na parkach lub wschodnim wybrzeżu, zamiast wymuszać rejs.',
      },
      {
        q: 'Czy wizyta w sierocińcach słoni jest etyczna?',
        a: 'Wielu podróżnych woli dziś dzikie parki od obiektów w niewoli. Jeśli odwiedzasz sanktuarium, sprawdź, czy słonie są przykute, jeżdżone lub wykorzystywane w pokazach: prawdziwe ośrodki ochrony nie robią ani jednego, ani drugiego.',
      },
      {
        q: 'Ile parków narodowych zmieści się w tygodniowej podróży na Sri Lankę?',
        a: 'Jeden lub dwa przystanki przyrodnicze dobrze współgrają z kulturą i wyżynami, na przykład Udawalawe plus rejs z wielorybami albo Yala z Minneriya, jeśli terminy pokrywają się ze zgromadzeniem.',
      },
      {
        q: 'Jak bezpośrednio zarezerwować wycieczkę przyrodniczą po Sri Lance?',
        a: 'Podaj terminy i wybrane parki. Nasz lokalny zespół organizuje jeepy, trackerów i transfery oraz wysyła bezpłatną wycenę. Rezerwujesz bezpośrednio u nas, bez pośredników.',
      },
    ],
    ctaTitle: 'Włącz dziką przyrodę do swojej prywatnej trasy',
    ctaBody: 'Podaj terminy podróży i priorytety: umieszczamy właściwe parki, godziny jeepów i odcinki jazdy w wycieczce z kierowcą przewodnikiem, nie przeciążając tygodnia. Rezerwuj bezpośrednio u naszego lokalnego zespołu: bezpłatna wycena, kierowca przewodnik mówiący po angielsku, bez pośredników.',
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
      { pageId: 'guideSafari', label: 'Przewodnik po safari na Sri Lance' },
      { pageId: 'guideBestTime', label: 'Kiedy jechać na Sri Lankę' },
      { pageId: 'guidePrivateDriver', label: 'Prywatny kierowca na Sri Lance' },
    ],
  },

  ru: {
    h1: 'Дикая природа Шри Ланки: слоны, леопарды, киты и где их увидеть',
    lead: 'Для острова размером примерно с Ирландию Шри Ланка собирает необычайно много диких животных: азиатские слоны на открытых равнинах, леопарды в сухих лесах, синие киты у берегов юга и эндемичные птицы в островках дождевого леса. Главное подобрать каждому виду подходящий парк и время года, а не пытаться увидеть всё за одно торопливое утро.',
    heroAlt: 'Азиатские слоны в национальном парке Шри Ланки во время сафари',
    sections: [
      {
        title: 'Слоны: самая надёжная встреча с дикой природой острова',
        body: 'На Шри Ланке одна из крупнейших в регионе популяций азиатских слонов, и в нескольких парках их встреча почти рутина, а не вопрос везения. Национальный парк Удавалаве в центрально южной сухой зоне самый надёжный выбор для семей: открытая местность, большое постоянное стадо и более короткие выезды, чем в Яле, часто означают слонов уже в первый час.\n\nНациональные парки Миннерия и Каудулла возле Сигирии известны «Сбором» примерно с июля по октябрь, когда сотни слонов собираются на берегах мелеющих водохранилищ. Это сезонное и зависящее от погоды явление, но когда условия совпадают, это одно из главных природных зрелищ Азии.',
      },
      {
        title: 'Леопарды: звезда Ялы и более тихая альтернатива Вилпатту',
        body: 'В Яле, блок I, одна из самых высоких в мире плотностей леопардов, что впечатляет, пока не вспомнишь, что леопарды одиночки, ведут ночной образ жизни и отлично маскируются. Хороший утренний выезд с терпеливым трекером всё же даёт разумные шансы. Два выезда повышают их ещё. Толпа, особенно в выходные и праздники, может ограничивать впечатление: выезжайте рано и помните, что встреча никогда не гарантируется.\n\nНациональный парк Вилпатту на северо западном побережье предлагает более лесистую и менее людную среду с леопардами, ленивцами и птицами. Он подойдёт тем, кто предпочитает меньше джипов при высокой заявленной плотности животных.',
      },
      {
        title: 'Киты, дельфины и прибрежная природа',
        body: 'Мирисса и Калпития две главные базы наблюдения за китами. Синие киты и кашалоты появляются у берегов Мириссы примерно с ноября по апрель, что совпадает с сухим сезоном южного побережья. Лодки выходят рано, а условия лучше в спокойные утра. У Калпитии другой календарь: дельфины круглый год и кашалоты в более поздние окна, а ездить туда удобно вместе с Вилпатту или северо западным побережьем.\n\nЦентры охраны черепах вдоль южного побережья образовательные, а не встречи с дикими животными. Если для вас важна этика, выбирайте центры, которые правильно выпускают малышей, и избегайте тех, где взрослых черепах держат в резервуарах на показ.',
      },
      {
        title: 'Птицы и мелкие млекопитающие, ради которых стоит свернуть',
        body: 'Национальный парк Бундала возле Хамбантоты это важное водно болотное угодье по Рамсарской конвенции для перелётных куликов, фламинго и морских крокодилов, отличное для орнитологов и часто выпадающее из классических маршрутов. Заповедный лес Синхараджа, дождевой лес из списка ЮНЕСКО, служит домом для большинства эндемичных птиц Шри Ланки, и лучше всего изучать его пешком с местным гидом, а не на джипе.\n\nНебольшие парки, такие как Гал Ойя (сафари на лодке по водохранилищу) и плато Хортон (олени замбар и горные птицы), вознаграждают тех, кто хочет разнообразия вне оси Яла и Удавалаве.',
      },
      {
        title: 'Как выбрать между Ялой, Удавалаве, Миннерией и Вилпатту',
        body: 'Яла: лучше всего для леопардов, разнообразия местности и маршрутов вместе с Культурным треугольником, но многолюдно и закрыто примерно месяц в году (обычно в сентябре) на обслуживание. Удавалаве: лучше всего для слонов, особенно с детьми или при нехватке времени. Миннерия и Каудулла: сезонные сборы слонов возле Сигирии, поэтому проверьте уровень воды перед бронированием. Вилпатту: более тихая территория леопардов и ленивцев с более долгой дорогой через лес.\n\nВ недельную поездку разумно включить один или два парка, а не четыре. Ваш водитель гид поможет расставить парки по сезону, времени в пути и тому, что вы уже видели в Азии.',
      },
      {
        title: 'Этика, сезоны и ответственное наблюдение',
        body: 'Оставайтесь в джипе, если правила парка прямо не разрешают иное. Никогда не просите водителей гоняться за животными, перегораживать им путь или зажимать самок с детёнышами. Вспышка и шум пугают диких животных. Бинокль и терпение всегда ценнее приближения.\n\nМесяцы сухого сезона (примерно с мая по сентябрь в парках юго востока, с ноября по апрель для китов) собирают животных у воды и улучшают видимость. Муссонные дожди редко полностью отменяют сафари, но могут означать грязные дороги и меньше движущихся кошачьих. Сопоставьте выбор парка с нашим руководством по лучшему времени поездки и бронируйте джипы у надёжных организаторов, а не у случайных зазывал у входа.',
      },
    ],
    faq: [
      {
        q: 'Какой парк лучше всего для наблюдения за слонами на Шри Ланке?',
        a: 'Удавалаве надёжнее всего в течение всего года. Миннерия и Каудулла впечатляют во время большого сбора примерно с июля по октябрь, когда уровень воды привлекает стада к берегам водохранилищ.',
      },
      {
        q: 'Можно ли увидеть леопарда за одно сафари в Яле?',
        a: 'Это возможно, но не гарантировано: леопарды неуловимы даже в Яле. Два выезда (утром и днём) в разные дни дают заметно больше шансов, чем один торопливый круг.',
      },
      {
        q: 'Когда сезон наблюдения за китами в Мириссе?',
        a: 'Примерно с ноября по апрель, при спокойном море, особенно по утрам. Вне этого окна лучше сосредоточиться на парках или восточном побережье, а не форсировать морскую прогулку.',
      },
      {
        q: 'Этично ли посещать слоновьи приюты?',
        a: 'Многие путешественники сегодня предпочитают дикие парки заведениям с содержанием в неволе. Если вы посещаете приют, проверьте, не стоят ли слоны на цепи, не катают ли на них людей и не используют ли их в шоу: настоящие центры охраны не делают ни того, ни другого.',
      },
      {
        q: 'Сколько национальных парков можно включить в недельную поездку на Шри Ланку?',
        a: 'Одна или две остановки на природе хорошо сочетаются с культурой и нагорьем, например Удавалаве плюс прогулка за китами или Яла вместе с Миннерией, если даты совпадают со сбором.',
      },
      {
        q: 'Как напрямую забронировать тур по дикой природе Шри Ланки?',
        a: 'Пришлите даты и выбранные парки. Наша местная команда организует джипы, трекеров и трансферы и отправит бесплатный расчёт. Вы бронируете напрямую у нас, без посредников.',
      },
    ],
    ctaTitle: 'Включите дикую природу в свой частный маршрут',
    ctaBody: 'Укажите даты поездки и приоритеты: мы поставим нужные парки, время джипов и дорожные участки в тур с водителем гидом, не перегружая неделю. Бронируйте напрямую у нашей местной команды: бесплатный расчёт, водитель гид говорит по английски, без посредников.',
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
      { pageId: 'guideSafari', label: 'Сафари на Шри Ланке' },
      { pageId: 'guideBestTime', label: 'Когда лучше ехать' },
      { pageId: 'guidePrivateDriver', label: 'Частный водитель гид' },
    ],
  },

  nl: {
    h1: 'Wilde dieren op Sri Lanka: olifanten, luipaarden, walvissen en waar u ze ziet',
    lead: 'Voor een eiland van ongeveer de grootte van Ierland bundelt Sri Lanka een opmerkelijk aantal wilde dieren: Aziatische olifanten op open grasvlaktes, luipaarden in droog bos, blauwe vinvissen voor de zuidkust en endemische vogels in resten regenwoud. De kunst is elke soort aan het juiste park en seizoen te koppelen, in plaats van alles in één gehaaste ochtend te willen zien.',
    heroAlt: 'Aziatische olifanten in een nationaal park op Sri Lanka tijdens een safari',
    sections: [
      {
        title: 'Olifanten: de meest betrouwbare ontmoeting met wilde dieren op het eiland',
        body: 'Sri Lanka heeft een van de grootste populaties Aziatische olifanten van de regio en in verschillende parken zijn ze bijna routine in plaats van een kwestie van geluk. Udawalawe National Park in de centraal zuidelijke droge zone is de betrouwbaarste keuze voor gezinnen: open terrein, een grote vaste kudde en kortere ritten dan in Yala betekenen vaak olifanten binnen het eerste uur.\n\nMinneriya en Kaudulla National Park bij Sigiriya staan bekend om de Gathering, ongeveer van juli tot oktober, als honderden olifanten zich verzamelen aan de randen van slinkende stuwmeren. Het is seizoensgebonden en weersafhankelijk, maar als de omstandigheden kloppen, is het een van de grote natuurspektakels van Azië.',
      },
      {
        title: 'Luipaarden: de ster van Yala en een rustiger alternatief in Wilpattu',
        body: 'Yala Block I heeft een van de hoogste dichtheden luipaarden ter wereld, wat indrukwekkend is tot u zich realiseert dat luipaarden solitair, nachtactief en perfect gecamoufleerd zijn. Een goede ochtendrit met een geduldige tracker geeft toch redelijke kansen. Twee ritten verhogen die kansen verder. Drukte, vooral in weekenden en vakanties, kan de ervaring beperken: vertrek vroeg en onthoud dat een waarneming nooit gegarandeerd is.\n\nWilpattu National Park aan de noordwestkust biedt een bosrijkere en minder drukke omgeving met luipaarden, lippenberen en vogels. Het past bij wie minder jeeps verkiest, ondanks de hoge opgegeven dichtheid.',
      },
      {
        title: 'Walvissen, dolfijnen en kustnatuur',
        body: 'Mirissa en Kalpitiya zijn de twee belangrijkste uitvalsbases om walvissen te spotten. Blauwe vinvissen en potvissen verschijnen voor de kust van Mirissa ongeveer van november tot april, wat samenvalt met het droge seizoen aan de zuidkust. Boten varen vroeg uit en de omstandigheden zijn beter op rustige ochtenden. Kalpitiya heeft een andere kalender: het hele jaar dolfijnen en potvissen in latere periodes, en het combineert goed met Wilpattu of de noordwestkust.\n\nSchildpaddenopvangcentra langs de zuidkust zijn educatief en geen ontmoetingen met wilde dieren. Als ethiek u raakt, kies dan centra die jongen goed uitzetten en vermijd centra die volwassen schildpadden voor de show in tanks houden.',
      },
      {
        title: 'Vogels en kleine zoogdieren die een omweg waard zijn',
        body: 'Bundala National Park bij Hambantota is een belangrijk Ramsar wetland voor trekkende steltlopers, flamingo\'s en zeekrokodillen, uitstekend voor vogelaars en vaak overgeslagen in klassieke routes. Het regenwoud Sinharaja Forest Reserve, werelderfgoed van UNESCO, is het thuis van een groot deel van de endemische vogels van Sri Lanka en wordt het best te voet met een lokale gids verkend, niet per jeep.\n\nKleinere parken zoals Gal Oya (safari per boot op het stuwmeer) en Horton Plains (sambarherten en bergvogels) belonen wie meer variatie wil buiten de as Yala en Udawalawe.',
      },
      {
        title: 'Kiezen tussen Yala, Udawalawe, Minneriya en Wilpattu',
        body: 'Yala: het beste voor luipaarden, gevarieerd landschap en routes in combinatie met de Culturele Driehoek, maar druk en ongeveer een maand per jaar gesloten (meestal in september) voor onderhoud. Udawalawe: het beste voor olifanten, vooral met kinderen of weinig tijd. Minneriya en Kaudulla: seizoensgebonden olifantenbijeenkomsten bij Sigiriya, controleer dus de waterstand voor u boekt. Wilpattu: rustiger gebied voor luipaarden en lippenberen met een langere route door het bos.\n\nVoor een week reizen zijn een of twee parken verstandig, geen vier. Uw chauffeur gids helpt de parken te ordenen naar seizoen, rijtijd en wat u elders in Azië al hebt gezien.',
      },
      {
        title: 'Ethiek, seizoenen en verantwoord kijken',
        body: 'Blijf in de jeep, tenzij de parkregels duidelijk anders aangeven. Vraag chauffeurs nooit dieren na te jagen, hun pad te blokkeren of vrouwtjes met jongen klem te zetten. Flits en lawaai zetten wilde dieren onder druk. Een verrekijker en geduld zijn altijd meer waard dan dichterbij komen.\n\nDe maanden van het droge seizoen (ongeveer mei tot september in de parken van het zuidoosten, november tot april voor walvissen) brengen dieren samen rond water en verbeteren het zicht. Moessonregen annuleert een safari zelden helemaal, maar kan modderige paden en minder bewegende katachtigen betekenen. Combineer de parkkeuze met onze gids over de beste reistijd en boek jeeps bij serieuze organisatoren, niet bij geïmproviseerde aanbieders bij de ingang.',
      },
    ],
    faq: [
      {
        q: 'Welk park is het beste om olifanten te zien op Sri Lanka?',
        a: 'Udawalawe is het hele jaar het betrouwbaarst. Minneriya en Kaudulla zijn spectaculair tijdens de grote Gathering, ongeveer van juli tot oktober, als het waterpeil de kuddes naar de oevers van de stuwmeren trekt.',
      },
      {
        q: 'Kan ik tijdens één safari in Yala een luipaard zien?',
        a: 'Het kan, maar is niet gegarandeerd: luipaarden zijn schaars, zelfs in Yala. Twee ritten (ochtend en middag) op opeenvolgende dagen geven duidelijk meer kans dan één gehaaste ronde.',
      },
      {
        q: 'Wanneer is het walvisseizoen in Mirissa?',
        a: 'Ongeveer van november tot april, met een rustige zee, vooral in de ochtend. Richt u buiten dat venster op de parken of de oostkust in plaats van een tocht te forceren.',
      },
      {
        q: 'Is het ethisch om olifantenopvangcentra te bezoeken?',
        a: 'Veel reizigers kiezen tegenwoordig liever wilde parken boven gevangenschap. Als u een opvangcentrum bezoekt, controleer dan of de olifanten niet vastgeketend zijn, niet bereden worden en niet in shows optreden: echte opvangcentra doen het een noch het ander.',
      },
      {
        q: 'Hoeveel nationale parken passen in een reis van een week op Sri Lanka?',
        a: 'Een of twee natuurstops combineren goed met cultuur en hoogland, bijvoorbeeld Udawalawe plus een walvistocht, of Yala met Minneriya als de data samenvallen met de Gathering.',
      },
      {
        q: 'Hoe boek ik rechtstreeks een natuurreis op Sri Lanka?',
        a: 'Geef uw data en gekozen parken door. Ons lokale team regelt jeeps, trackers en transfers en stuurt een gratis offerte. U boekt rechtstreeks bij ons, zonder tussenpersonen.',
      },
    ],
    ctaTitle: 'Neem wilde dieren op in uw privéroute',
    ctaBody: 'Geef uw reisdata en prioriteiten door: wij plaatsen de juiste parken, jeeptijden en rijdagen in een rondreis met chauffeur gids, zonder de week te overladen. Boek rechtstreeks bij ons lokale team: gratis offerte, Engels sprekende chauffeur gids, geen tussenpersonen.',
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
      { pageId: 'guideSafari', label: 'Safarigids' },
      { pageId: 'guideBestTime', label: 'Beste reistijd' },
      { pageId: 'guidePrivateDriver', label: 'Privéchauffeur' },
    ],
  },

};
