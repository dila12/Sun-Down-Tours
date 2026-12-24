import type { ArticleContent } from '../articles/types';

/**
 * Kandy destination guide (pageId: destKandy).
 * English is the full BaseArticle; other locales overlay text by index.
 */
export const KANDY_DEST: ArticleContent = {
  en: {
    h1: 'Kandy Sri Lanka: Temple of the Sacred Tooth Relic and Lake',
    lead: 'The Kandy Temple of the Tooth (Sri Dalada Maligawa) is the spiritual heart of Sri Lanka: a lakeside shrine for one of Buddhism’s most sacred relics, ringed by hills, botanical gardens and the tea estates beyond.',
    heroImage: 'assets/img/destination-4.webp',
    heroAlt: 'Temple of the Sacred Tooth Relic reflected in Kandy Lake',
    sections: [
      {
        id: 'history',
        title: 'The last independent kingdom',
        body: 'Kandy became the capital of Sri Lanka’s central kingdom in the 16th century and, through sheer terrain and strategy, held out against Portuguese and Dutch invasions for over 250 years, longer than any other regional power. It finally fell to the British in 1815, ending nearly 2,400 years of unbroken Sri Lankan monarchy.\n\nThat late fall means Kandy’s royal architecture, courtly rituals and temple traditions survived largely intact into the modern era, giving the city a continuity with the pre colonial past that is harder to find elsewhere on the island.',
      },
      {
        id: 'culture',
        title: 'Home to the Temple of the Sacred Tooth Relic',
        body: 'The Sri Dalada Maligawa houses what Buddhists believe is a tooth relic of the Buddha, brought to Sri Lanka in the 4th century and moved to Kandy when the kingdom relocated its capital here. The relic itself is rarely shown, but the twice daily drumming ceremonies and the flow of devotees are reason enough to visit.\n\nEach August, the Esala Perahera festival parades a replica casket through the streets on a decorated elephant, accompanied by fire dancers, drummers and Kandyan dancers in full costume. It is one of Asia’s great religious processions and worth planning a trip around if your dates align.',
      },
      {
        id: 'thingsToDo',
        title: 'What to do in Kandy',
        body: 'Beyond the Temple of the Tooth, the Royal Botanical Gardens at Peradeniya, a short drive from the centre, hold one of Asia’s finest orchid collections and an avenue of towering palms planted by royalty and visiting heads of state. The Kandy Lake walk at dusk, with fruit bats streaming overhead, is a simple free pleasure most visitors underrate.\n\nA Kandyan dance performance in the evening is worth seeing for its drumming, fire walking and acrobatic masked dance rooted in ritual exorcism traditions. It makes useful context before or after the temple visit, and the nearby hills above the lake offer quiet viewpoints over the whole city.',
      },
      {
        id: 'travelTips',
        title: 'Practical tips for visiting',
        body: 'Dress modestly for the Temple of the Tooth: shoulders and knees covered, shoes removed at the entrance, and be prepared to walk part of the site barefoot. Ceremony times (roughly 5:30 to 6:45 am, 9:30 to 11 am and 6:30 to 8 pm) are worth timing your visit around if you want to hear the drummers.\n\nKandy’s traffic can be dense and slow, especially around the lake at peak times, so build in extra time between activities rather than a tight schedule if you are moving around independently.',
      },
      {
        id: 'weather',
        title: 'Weather in Kandy',
        body: 'At around 500 metres elevation, Kandy is noticeably cooler than the coast but warmer and less misty than Ella or Nuwara Eliya, making it comfortable for walking year round. The wetter months tend to fall around October to November and again in April to May, linked to the island’s two monsoon systems overlapping in the central highlands.\n\nJanuary to March generally offers the most reliably dry, clear conditions for sightseeing and the evening lake walk.',
      },
      {
        id: 'nearby',
        title: 'Nearby attractions worth combining',
        body: 'Sigiriya and Dambulla are both roughly 1.5 to 2 hours north, making Kandy a natural overnight stop between the Cultural Triangle and the hill country. Pinnawala Elephant Orphanage, about 45 minutes away, is a popular half day add on, though independent travellers increasingly favour the more naturalistic elephant encounters near Udawalawe or Minneriya instead.\n\nEla and the tea country begin roughly two to three hours south east by road or a scenic train ride, making Kandy the classic starting point for the hill country rail journey.',
      },
      {
        id: 'hotels',
        title: 'Where to stay in Kandy',
        body: 'Lakeside hotels put you within walking distance of the Temple of the Tooth and the evening lake walk, generally the most convenient base for a short stay. Hillside properties above the town trade a little convenience for sweeping views over the lake and rooftops, especially pleasant at sunset.\n\nBudget guesthouses cluster in the streets just back from the lake, an easy walk from restaurants, the temple and the railway station.',
      },
      {
        id: 'restaurants',
        title: 'Eating in Kandy',
        body: 'Kandy has some of the country’s best rice and curry buffets, often built around a central kitchen serving twenty or more small dishes at once, an excellent introduction to the range of Sri Lankan vegetable and lentil cooking. The city’s size also supports a reasonable spread of Indian, Chinese and Western options for travellers wanting variety.\n\nA short walk from the lake, a handful of simple local cafes serve kottu roti cooked to order on a hot griddle, and worth trying at least once for the theatre of it as much as the food.',
      },
    ],
    faq: [
      {
        q: 'How long should I spend in Kandy?',
        a: 'One full day covers the Temple of the Tooth, the botanical gardens and an evening lake walk comfortably; two days allow a more relaxed pace with time for a Kandyan dance show and the surrounding hills.',
      },
      {
        q: 'What should I wear to visit the Temple of the Sacred Tooth Relic?',
        a: 'Modest dress covering shoulders and knees, and shoes off before entering the inner temple areas. Sarongs and shawls are sold near the entrance for visitors who arrive underdressed.',
      },
      {
        q: 'When is the Esala Perahera festival in Kandy?',
        a: 'It runs over ten nights in July or August, timed to the lunar calendar and varying slightly each year, so check the current dates before booking if this is a priority, as accommodation sells out well in advance.',
      },
      {
        q: 'Is Kandy a good base for exploring the hill country?',
        a: 'Yes. Kandy sits at the northern end of the scenic hill country railway to Ella and Nuwara Eliya, and is roughly equidistant from the Cultural Triangle and the highlands, making it a practical hub on multi day itineraries.',
      },
      {
        q: 'Is Pinnawala Elephant Orphanage worth visiting?',
        a: 'Opinions vary. Pinnawala is convenient and easy to reach from Kandy, but many independent travellers now prefer wild elephant sightings at Minneriya, Kaudulla or Udawalawe National Park for a more naturalistic experience.',
      },
      {
        q: 'What are the best things to do in Kandy?',
        a: 'Visit the Temple of the Sacred Tooth Relic, walk around Kandy Lake, see the Royal Botanical Gardens at Peradeniya and watch a Kandyan dance show in the evening. From Kandy you can continue to Ella by scenic train or private car.',
      },
      {
        q: 'How far is Kandy from Colombo?',
        a: 'About 3 to 4 hours by road, depending on traffic. Many private tours reach Kandy after the Cultural Triangle, which is about 2 hours north.',
      },
    ],
    ctaTitle: 'Book your private Kandy tour direct',
    ctaBody: 'Every one of our multi day private tours passes through Kandy, timed around the Temple of the Tooth ceremonies and the Royal Botanical Gardens, with your chauffeur guide handling traffic and logistics. Book direct with our local team.',
    ctaLabel: 'Get a free quote',
    relatedTours: [
      { pageId: 'kandyDay', label: 'Kandy Day Tour' },
      { pageId: 'tour2ek', label: '2 Day Ella and Kandy Tour' },
      { pageId: 'tour7', label: '7 Day Sri Lanka Private Tour' },
      { pageId: 'tours', label: 'All private Sri Lanka tour packages' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: 'Sigiriya' },
      { pageId: 'destDambulla', label: 'Dambulla' },
    ],
    relatedGuides: [
      { pageId: 'guideTeaCountry', label: 'Sri Lanka Tea Country Guide' },
      { pageId: 'guideBestTime', label: 'Best Time to Visit Sri Lanka' },
    ],
  },

  de: {
    h1: 'Kandy, Sri Lanka: die heilige Bergstadt des letzten Königreichs',
    lead: 'Als letzte Hauptstadt, die der Kolonialherrschaft unterlag, fühlt sich Kandy noch immer wie das spirituelle Herz Sri Lankas an, eine Stadt am See, gebaut um einen Tempel mit einer der heiligsten Reliquien des Buddhismus, umgeben von Hügeln, botanischen Garten und Teeplantagen.',
    heroAlt: 'Der Zahntempel spiegelt sich im Kandy See',
    sections: [
      {
        title: 'Das letzte unabhängige Königreich',
        body: 'Kandy wurde im 16. Jahrhundert Hauptstadt des zentralen Königreichs Sri Lankas und hielt dank seines Geländes und kluger Strategie über 250 Jahre lang portugiesischen und niederländischen Invasionen stand, länger als jede andere Regionalmacht. Erst 1815 fiel es an die Briten und beendete damit fast 2.400 Jahre ununterbrochener Monarchie auf Sri Lanka.\n\nDieser späte Fall bedeutet, dass Kandys königliche Architektur, höfische Rituale und Tempeltraditionen bis in die Moderne weitgehend intakt überlebten, eine Kontinuität zur vorkolonialen Vergangenheit, die man anderswo auf der Insel kaum findet.',
      },
      {
        title: 'Heimat des Zahntempels',
        body: 'Die Sri Dalada Maligawa beherbergt, was Buddhisten als Zahnreliquie Buddhas verehren, im 4. Jahrhundert nach Sri Lanka gebracht und nach Kandy verlegt, als das Königreich seine Hauptstadt hierher verlegte. Die Reliquie selbst wird selten gezeigt, doch die zweimal täglichen Trommelzeremonien und der stete Zustrom von Gläubigen sind Grund genug für einen Besuch.\n\nJeden August zieht das Esala Perahera Festival eine Nachbildung des Reliquienschreins auf einem geschmückten Elefanten durch die Straßen, begleitet von Feuertänzern, Trommlern und Tänzern aus Kandy in voller Tracht, eine der großen religiösen Prozessionen Asiens, um die sich eine Reise durchaus planen lässt, wenn die Termine passen.',
      },
      {
        title: 'Was man in Kandy unternehmen sollte',
        body: 'Neben dem Zahntempel beherbergt der Königliche Botanische Garten in Peradeniya, kurz vom Zentrum entfernt, eine der schönsten Orchideensammlungen Asiens und eine Allee hoher Palmen, gepflanzt von Königen und Staatsgästen. Der Spaziergang am Kandy See in der Abenddämmerung, mit Fruchtfledermäusen über dem Kopf, ist ein einfaches, kostenloses Vergnügen, das viele Besucher unterschätzen.\n\nEine abendliche Kandy Tanzvorführung. Trommeln, Feuerlauf und akrobatischer Maskentanz mit Wurzeln in rituellen Exorzismustraditionen, liefert nützlichen Kontext vor oder nach dem Tempelbesuch, und die Hügel über dem See bieten ruhige Ausblicke über die ganze Stadt.',
      },
      {
        title: 'Praktische Tipps für den Besuch',
        body: 'Kleiden Sie sich für den Zahntempel dezent: Schultern und Knie bedeckt, Schuhe am Eingang ausziehen, und rechnen Sie damit, einen Teil des Geländes barfuß zu gehen. Die Zeremonienzeiten (etwa 5:30 bis 6:45 Uhr, 9:30 bis 11 Uhr und 18:30 bis 20 Uhr) lohnen sich für die Planung, wenn Sie die Trommler hören möchten.\n\nDer Verkehr in Kandy kann dicht und langsam sein, besonders rund um den See zu Stoßzeiten, planen Sie daher lieber zusätzliche Zeit zwischen den Aktivitäten ein, statt einen engen Zeitplan, wenn Sie sich selbstständig fortbewegen.',
      },
      {
        title: 'Wetter in Kandy',
        body: 'Auf rund 500 Metern Höhe ist Kandy deutlich kühler als die Küste, aber wärmer und weniger nebelig als Ella oder Nuwara Eliya, was es das ganze Jahr über angenehm zum Erkunden macht. Die feuchteren Monate liegen meist um Oktober bis November und erneut im April bis Mai, bedingt durch die Überlagerung der beiden Monsunsysteme der Insel im zentralen Bergland.\n\nJanuar bis März bietet meist die zuverlässigsten trockenen, klaren Bedingungen für Besichtigungen und den abendlichen Seespaziergang.',
      },
      {
        title: 'Sehenswertes in der Umgebung',
        body: 'Sigiriya und Dambulla liegen beide etwa 1,5 bis 2 Stunden nördlich, sodass Kandy ein natürlicher Übernachtungsstopp zwischen Kulturdreieck und Bergland ist. Das Elefantenwaisenhaus Pinnawala, etwa 45 Minuten entfernt, ist ein beliebter Halbtagesausflug, obwohl unabhängige Reisende zunehmend die naturnäheren Elefantenbegegnungen bei Udawalawe oder Minneriya bevorzugen.\n\nElla und das Teeland beginnen etwa zwei bis drei Stunden südöstlich per Straße oder mit einer malerischen Zugfahrt, was Kandy zum klassischen Ausgangspunkt für die Berglandbahnreise macht.',
      },
      {
        title: 'Wo man in Kandy übernachten kann',
        body: 'Hotels am See bringen Sie in Gehweite zum Zahntempel und zum abendlichen Seespaziergang und sind meist die praktischste Basis für einen kurzen Aufenthalt. Unterkünfte am Hügel über der Stadt bieten dafür weite Ausblicke über See und Dächer, besonders schon zum Sonnenuntergang.\n\nGünstige Gästehäuser konzentrieren sich in den Straßen etwas hinter dem See, mit kurzem Fußweg zu Restaurants, Tempel und Bahnhof.',
      },
      {
        title: 'Essen in Kandy',
        body: 'Kandy bietet einige der besten Reis und Curry Buffets des Landes, oft rund um eine zentrale Küche mit zwanzig oder mehr kleinen Gerichten gleichzeitig, eine ausgezeichnete Einführung in die Vielfalt der Gemüse und Linsenküche Sri Lankas. Die Größe der Stadt unterstützt auch ein ordentliches Angebot an indischen, chinesischen und westlichen Optionen für Reisende, die Abwechslung suchen.\n\nEinen kurzen Fußweg vom See entfernt servieren einige einfache lokale Cafés Kottu Roti, frisch auf der heißen Platte zubereitet, mindestens einmal probieren, allein schon wegen des Schauspiels.',
      },
    ],
    faq: [
      {
        q: 'Wie viel Zeit sollte ich in Kandy einplanen?',
        a: 'Ein voller Tag reicht bequem für den Zahntempel, den botanischen Garten und einen abendlichen Seespaziergang; zwei Tage erlauben ein entspannteres Tempo mit Zeit für eine Kandy Tanzvorführung und die umliegenden Hügel.',
      },
      {
        q: 'Was sollte ich für den Besuch des Zahntempels anziehen?',
        a: 'Dezente Kleidung, die Schultern und Knie bedeckt, sowie Schuhe aus vor den inneren Tempelbereichen. Sarongs und Schals werden nahe dem Eingang für Besucher verkauft, die zu leicht bekleidet ankommen.',
      },
      {
        q: 'Wann findet das Esala Perahera Festival in Kandy statt?',
        a: 'Es dauert zehn Nächte im Juli oder August, ausgerichtet am Mondkalender und daher jedes Jahr leicht verschoben, prüfen Sie die aktuellen Termine vor der Buchung, falls dies für Sie wichtig ist, da Unterkünfte lange vorher ausgebucht sind.',
      },
      {
        q: 'Ist Kandy eine gute Basis, um das Bergland zu erkunden?',
        a: 'Ja. Kandy liegt am nördlichen Ende der malerischen Berglandbahnstrecke nach Ella und Nuwara Eliya und ist etwa gleich weit vom Kulturdreieck und vom Hochland entfernt, was es zu einem praktischen Knotenpunkt für mehrtägige Rundreisen macht.',
      },
      {
        q: 'Lohnt sich ein Besuch im Elefantenwaisenhaus Pinnawala?',
        a: 'Die Meinungen gehen auseinander. Pinnawala ist praktisch und leicht von Kandy erreichbar, doch viele unabhängige Reisende bevorzugen heute Wildelefanten Sichtungen in Minneriya, Kaudulla oder im Udawalawe Nationalpark für ein naturnäheres Erlebnis.',
      },
      {
        q: 'Was sollte man in Kandy unternehmen?',
        a: 'Tempel der Zahnreliquie, ein Spaziergang am See, die Gärten von Peradeniya und auf Wunsch eine Tanzvorstellung. Danach geht es per Zug oder Straße nach Ella.',
      },
      {
        q: 'Wie weit ist Kandy von Colombo entfernt?',
        a: 'Etwa 3 bis 4 Stunden mit dem Auto, je nach Verkehr. Viele private Rundreisen erreichen Kandy nach dem Kulturdreieck, etwa 2 Stunden nördlich.',
      },
      {
        q: 'Wie buche ich eine private Tour mit Kandy direkt?',
        a: 'Schreiben Sie uns Ihre Reisedaten über das Formular oder per WhatsApp. Unser lokales Team in Sri Lanka plant Route, Fahrer und Hotels und schickt Ihnen ein kostenloses Angebot. Sie buchen direkt bei uns, ohne Zwischenhändler.',
      },
    ],
    ctaTitle: 'Kandy in Ihrer privaten Sri Lanka Tour direkt buchen',
    ctaBody: 'Jede unserer mehrtägigen privaten Rundreisen führt durch Kandy, zeitlich abgestimmt auf die Zeremonien im Zahntempel und den Königlichen Botanischen Garten. Ihr Fahrer und Guide übernimmt Verkehr und Logistik. Direkt beim lokalen Team buchen: kostenloses Angebot, Chauffeur und Guide ohne Zwischenhändler.',
    ctaLabel: 'Kostenloses Angebot anfordern',
    relatedTours: [
      { pageId: 'kandyDay', label: 'Kandy Tagestour' },
      { pageId: 'tour2ek', label: '2 Tage Ella und Kandy Tour' },
      { pageId: 'tour7', label: '7 Tage private Sri Lanka Rundreise' },
      { pageId: 'tours', label: 'Alle privaten Sri Lanka Rundreisen' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: 'Sigiriya' },
      { pageId: 'destDambulla', label: 'Dambulla' },
    ],
    relatedGuides: [
      { pageId: 'guideTeaCountry', label: 'Sri Lanka Teeland Ratgeber' },
      { pageId: 'guideBestTime', label: 'Beste Reisezeit für Sri Lanka' },
    ],
  },

  fr: {
    h1: 'Kandy Sri Lanka : Temple de la Dent et capitale sacrée des collines',
    lead: 'Dernière capitale à tomber sous domination coloniale, Kandy reste le cœur spirituel du Sri Lanka : une ville au bord d’un lac construite autour d’un temple qui abrite l’une des reliques les plus sacrées du bouddhisme, entourée de collines, de jardins botaniques et de plantations de thé.',
    heroAlt: 'Le temple de la Dent sacrée se reflétant dans le lac de Kandy',
    sections: [
      {
        title: 'Le dernier royaume indépendant',
        body: 'Kandy devint la capitale du royaume central du Sri Lanka au XVIe siècle et, grâce à son terrain et à sa stratégie, résista aux invasions portugaises et néerlandaises pendant plus de 250 ans, plus longtemps que toute autre puissance régionale. Elle finit par tomber aux mains des Britanniques en 1815, mettant fin à près de 2 400 ans de monarchie sri lankaise ininterrompue.\n\nCette chute tardive explique que l’architecture royale, les rituels de cour et les traditions religieuses de Kandy aient survécu largement intactes jusqu’à l’ère moderne, offrant à la ville une continuité avec le passé précolonial, plus rare ailleurs sur l’île.',
      },
      {
        title: 'La demeure du temple de la Dent sacrée',
        body: 'Le Sri Dalada Maligawa abrite ce que les bouddhistes considèrent comme une relique de la dent de Bouddha, apportée au Sri Lanka au IVe siècle et transférée à Kandy lorsque le royaume y installa sa capitale. La relique elle même est rarement montrée, mais les cérémonies de tambours deux fois par jour et le flux constant de fidèles suffisent à justifier la visite.\n\nChaque mois d’août, le festival Esala Perahera fait défiler un reliquaire de réplique dans les rues sur un éléphant décoré, accompagné de danseurs de feu, de percussionnistes et de danseurs kandyens en costume complet : l’une des grandes processions religieuses d’Asie, qui mérite qu’on organise son voyage autour, si les dates coïncident.',
      },
      {
        title: 'Que faire à Kandy',
        body: 'Au delà du temple de la Dent, le Jardin botanique royal de Peradeniya, à quelques minutes du centre, abrite une des plus belles collections d’orchidées d’Asie et une allée de palmiers imposants plantés par des membres de la royauté et des chefs d’État en visite. La promenade au bord du lac de Kandy au crépuscule, avec des renards volants filant au dessus des têtes, est un plaisir simple et gratuit souvent sous estimé.\n\nUn spectacle de danse kandyenne en soirée : percussions, marche sur le feu et danse acrobatique masquée enracinée dans des rituels d’exorcisme. Elle apporte un contexte utile avant ou après la visite du temple, et les collines au dessus du lac offrent des points de vue tranquilles sur toute la ville.',
      },
      {
        title: 'Conseils pratiques pour la visite',
        body: 'Portez une tenue modeste pour le temple de la Dent : épaules et genoux couverts, chaussures retirées à l’entrée, et prévoyez de marcher pieds nus sur une partie du site. Les horaires des cérémonies (environ 5 h 30 à 6 h 45, 9 h 30 à 11 h et 18 h 30 à 20 h) valent la peine d’organiser votre visite autour, si vous souhaitez entendre les tambours.\n\nLa circulation à Kandy peut être dense et lente, surtout autour du lac aux heures de pointe : prévoyez donc du temps supplémentaire entre les activités plutôt qu’un programme serre si vous vous déplacez de façon indépendante.',
      },
      {
        title: 'Météo à Kandy',
        body: 'À environ 500 mètres d’altitude, Kandy est nettement plus fraîche que la côte, mais plus chaude et moins brumeuse qu’Ella ou Nuwara Eliya, ce qui la rend agréable à parcourir à pied toute l’année. Les mois les plus humides se situent généralement autour d’octobre et novembre puis à nouveau en avril et mai, en raison du chevauchement des deux systèmes de mousson de l’île dans les hautes terres centrales.\n\nJanvier à mars offre en général les conditions sèches et claires les plus fiables pour les visites et la promenade du soir au bord du lac.',
      },
      {
        title: 'Sites à combiner aux alentours',
        body: 'Sigiriya et Dambulla sont toutes deux à environ 1 h 30 à 2 h au nord, faisant de Kandy une étape nocturne naturelle entre le Triangle Culturel et les hautes terres. L’orphelinat d’éléphants de Pinnawala, à environ 45 minutes, est un ajout d’une demi journée populaire, bien que les voyageurs indépendants privilégient de plus en plus les rencontres plus naturelles avec les éléphants près d’Udawalawe ou de Minneriya.\n\nElla et le pays du thé commencent à environ deux à trois heures au sud est par la route ou par un trajet en train panoramique, ce qui fait de Kandy le point de départ classique pour le voyage ferroviaire dans les hautes terres.',
      },
      {
        title: 'Ou loger à Kandy',
        body: 'Les hôtels au bord du lac vous placent à distance de marche du temple de la Dent et de la promenade nocturne, généralement la base la plus pratique pour un court séjour. Les établissements sur les collines au dessus de la ville offrent en échange de larges vues sur le lac et les toits, particulièrement agréables au coucher du soleil.\n\nLes pensions économiques se regroupent dans les rues juste en retrait du lac, à deux pas des restaurants, du temple et de la gare.',
      },
      {
        title: 'Se restaurer à Kandy',
        body: 'Kandy propose certains des meilleurs buffets de riz et curry du pays, souvent organisés autour d’une cuisine centrale servant vingt plats ou plus à la fois, une excellente introduction à la diversité de la cuisine sri lankaise à base de légumes et de lentilles. La taille de la ville permet aussi une offre raisonnable de cuisine indienne, chinoise et occidentale pour les voyageurs en quête de variété.\n\nÀ quelques pas du lac, quelques cafés locaux simples préparent le kottu rôti à la commande sur une plaque chaude, à essayer au moins une fois, pour le spectacle autant que pour le plat.',
      },
    ],
    faq: [
      {
        q: 'Combien de temps passer à Kandy ?',
        a: 'Une journée complète permet de voir confortablement le temple de la Dent, le jardin botanique et une promenade en soirée au bord du lac ; deux jours offrent un rythme plus détendu avec le temps pour un spectacle de danse kandyenne et les collines environnantes.',
      },
      {
        q: 'Comment s’habiller pour visiter le temple de la Dent sacrée ?',
        a: 'Une tenue modeste couvrant épaules et genoux, et des chaussures retirées avant d’entrer dans les zones intérieures du temple. Sarongs et châles sont vendus près de l’entrée pour les visiteurs arrivés trop légèrement vêtus.',
      },
      {
        q: 'Quand a lieu le festival Esala Perahera à Kandy ?',
        a: 'Il se déroule sur dix nuits en juillet ou août, calé sur le calendrier lunaire et variant légèrement chaque année : vérifiez les dates actuelles avant de réserver si c’est une priorité, car les hébergements se remplissent bien à l’avance.',
      },
      {
        q: 'Kandy est une bonne base pour explorer les hautes terres ?',
        a: 'Oui. Kandy se trouve à l’extrémité nord de la ligne ferroviaire panoramique des hautes terres vers Ella et Nuwara Eliya, et se situe à peu près à égale distance du Triangle Culturel et des hauts plateaux, ce qui en fait un point de départ pratique pour des circuits de plusieurs jours.',
      },
      {
        q: 'Pourquoi visiter kandy sri lanka sur un circuit ?',
        a: 'Kandy est l’étape classique entre Sigiriya et Ella : Temple de la Dent, lac, jardins. Presque tous nos circuits au Sri Lanka y passent une nuit.',
      },
      {
        q: 'L’orphelinat d’éléphants de Pinnawala vaut la visite ?',
        a: 'Les avis divergent. Pinnawala est pratique et facile d’accès depuis Kandy, mais de nombreux voyageurs indépendants préfèrent désormais les observations d’éléphants sauvages à Minneriya, Kaudulla ou dans le parc national d’Udawalawe pour une expérience plus naturelle.',
      },
      {
        q: 'Comment réserver directement un circuit privé avec Kandy ?',
        a: 'Envoyez vos dates par le formulaire ou par WhatsApp. Notre équipe locale au Sri Lanka prépare l’itinéraire, le chauffeur et les hôtels, puis vous envoie un devis gratuit. Vous réservez directement chez nous, sans intermédiaire.',
      },
    ],
    ctaTitle: 'Réservez directement votre circuit privé : Kandy',
    ctaBody: 'Chacun de nos circuits privés de plusieurs jours passe par Kandy, programme autour des cérémonies du temple de la Dent et du Jardin botanique royal, votre chauffeur guide se chargeant de la circulation et de la logistique. Réservez directement auprès de notre équipe locale : devis gratuit, chauffeur et guide, sans intermédiaire.',
    ctaLabel: 'Demander un devis gratuit',
    relatedTours: [
      { pageId: 'kandyDay', label: 'Excursion d’une journée à Kandy' },
      { pageId: 'tour2ek', label: 'Circuit de 2 jours Ella et Kandy' },
      { pageId: 'tour7', label: 'Circuit privé de 7 jours au Sri Lanka' },
      { pageId: 'tours', label: 'Tous nos circuits privés au Sri Lanka' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: 'Sigiriya' },
      { pageId: 'destDambulla', label: 'Dambulla' },
    ],
    relatedGuides: [
      { pageId: 'guideTeaCountry', label: 'Guide du pays du thé au Sri Lanka' },
      { pageId: 'guideBestTime', label: 'Meilleure période pour visiter le Sri Lanka' },
    ],
  },

  it: {
    h1: 'Kandy, Sri Lanka: la sacra capitale collinare dell’ultimo regno',
    lead: 'Ultima capitale a cadere sotto il dominio coloniale, Kandy sembra ancora il cuore spirituale dello Sri Lanka: una città sul lago costruita attorno a un tempio che custodisce una delle reliquie più sacre del buddhismo, circondata da colline, giardini botanici e piantagioni di tè.',
    heroAlt: 'Il Tempio del Sacro Dente riflesso nel lago di Kandy',
    sections: [
      {
        title: 'L’ultimo regno indipendente',
        body: 'Kandy divenne la capitale del regno centrale dello Sri Lanka nel XVI secolo e, grazie al terreno e alla strategia, resistette alle invasioni portoghesi e olandesi per oltre 250 anni più a lungo di qualsiasi altra potenza regionale. Cadde infine ai britannici nel 1815, ponendo fine a quasi 2.400 anni di monarchia singalese ininterrotta.\n\nQuesta caduta tardiva significa che l’architettura reale, i rituali di corte e le tradizioni templari di Kandy sono sopravvissuti in gran parte intatti fino all’epoca moderna, offrendo alla città una continuità con il passato precoloniale più difficile da trovare altrove sull’isola.',
      },
      {
        title: 'La casa del Tempio del Sacro Dente',
        body: 'Il Sri Dalada Maligawa custodisce ciò che i buddhisti credono essere una reliquia del dente del Buddha, portata in Sri Lanka nel IV secolo e trasferita a Kandy quando il regno vi spostò la capitale. La reliquia stessa è raramente mostrata, ma le cerimonie con i tamburi due volte al giorno e il flusso costante di devoti bastano da soli a giustificare la visita.\n\nOgni anno, tra luglio e agosto, il festival Esala Perahera fa sfilare per le strade una teca reliquiario replica su un elefante decorato, accompagnato da danzatori del fuoco, percussionisti e danzatori kandyani in costume completo: una delle grandi processioni religiose dell’Asia, attorno alla quale vale la pena organizzare un viaggio se le date coincidono.',
      },
      {
        title: 'Cosa fare a Kandy',
        body: 'Oltre al Tempio del Dente, il Giardino Botanico Reale di Peradeniya, a pochi minuti dal centro, ospita una delle migliori collezioni di orchidee dell’Asia e un viale di palme imponenti piantate da reali e capi di stato in visita. La passeggiata al lago di Kandy al tramonto, con le volpi volanti che sfrecciano sopra la testa, e un piacere semplice, gratuito e spesso sottovalutato.\n\nUno spettacolo di danza kandyana in serata, con tamburi, camminata sul fuoco e danza acrobatica mascherata radicata in antiche tradizioni rituali di esorcismo, offre un contesto utile prima o dopo la visita al tempio, e le colline sopra il lago offrono punti panoramici tranquilli su tutta la città.',
      },
      {
        title: 'Consigli pratici per la visita',
        body: 'Vestitevi in modo modesto per il Tempio del Dente: spalle e ginocchia coperte, scarpe tolte all’ingresso, e preparatevi a camminare scalzi in parte del sito. Gli orari delle cerimonie (circa 5:30 a 6:45, 9:30 a 11 e 18:30 a 20) valgono la pena di essere considerati se volete sentire i tamburi.\n\nIl traffico a Kandy può essere intenso e lento, specialmente intorno al lago nelle ore di punta, quindi prevedete tempo extra tra le attività piuttosto che un programma serrato se vi muovete in autonomia.',
      },
      {
        title: 'Clima a Kandy',
        body: 'A circa 500 metri di altitudine, Kandy è notevolmente più fresca della costa, ma più calda e meno nebbiosa di Ella o Nuwara Eliya, il che la rende comoda da visitare a piedi tutto l’anno. I mesi più piovosi tendono a cadere intorno a ottobre e novembre e di nuovo tra aprile e maggio, legati alla sovrapposizione dei due sistemi monsonici dell’isola sull’altopiano centrale.\n\nDa gennaio a marzo si hanno generalmente le condizioni più affidabili, secche e limpide per le visite e la passeggiata serale al lago.',
      },
      {
        title: 'Attrazioni nei dintorni da abbinare',
        body: 'Sigiriya e Dambulla si trovano entrambe a circa 1,5 a 2 ore a nord, rendendo Kandy una naturale tappa notturna tra il Triangolo Culturale e l’entroterra collinare. L’orfanotrofio degli elefanti di Pinnawala, a circa 45 minuti, è un’aggiunta di mezza giornata popolare, sebbene i viaggiatori indipendenti preferiscano sempre più gli incontri più naturalistici con gli elefanti vicino a Udawalawe o Minneriya.\n\nElla e il paese del tè si trovano a circa due o tre ore a sud est per strada o con un viaggio panoramico in treno, il che rende Kandy il classico punto di partenza per il viaggio ferroviario nell’entroterra collinare.',
      },
      {
        title: 'Dove alloggiare a Kandy',
        body: 'Gli hotel sul lago vi collocano a distanza a piedi dal Tempio del Dente e dalla passeggiata serale, generalmente la base più comoda per un breve soggiorno. Le strutture sulle colline sopra la città offrono in cambio ampie vedute sul lago e sui tetti, particolarmente piacevoli al tramonto.\n\nLe guesthouse economiche si concentrano nelle strade appena dietro al lago, a due passi da ristoranti, tempio e stazione ferroviaria.',
      },
      {
        title: 'Dove mangiare a Kandy',
        body: 'Kandy offre alcuni dei migliori buffet di riso e curry del paese, spesso organizzati attorno a una cucina centrale che serve venti o più piccoli piatti contemporaneamente: un’ottima introduzione alla varietà della cucina singalese a base di verdure e legumi. Le dimensioni della città permettono anche una discreta offerta di cucina indiana, cinese e occidentale per chi cerca varietà.\n\nA pochi passi dal lago, alcuni semplici caffè locali servono kottu roti preparato al momento su una piastra calda: da provare almeno una volta, tanto per lo spettacolo quanto per il piatto.',
      },
    ],
    faq: [
      {
        q: 'Quanto tempo dedicare a Kandy?',
        a: 'Una giornata intera copre comodamente il Tempio del Dente, il giardino botanico e una passeggiata serale al lago; due giorni permettono un ritmo più rilassato con tempo per uno spettacolo di danza kandyana e le colline circostanti.',
      },
      {
        q: 'Come vestirsi per visitare il Tempio del Sacro Dente?',
        a: 'Abbigliamento modesto che copra spalle e ginocchia, e scarpe tolte prima di entrare nelle aree interne del tempio. Sarong e scialli sono venduti vicino all’ingresso per i visitatori arrivati troppo scoperti.',
      },
      {
        q: 'Quando si svolge il festival Esala Perahera a Kandy?',
        a: 'Si svolge per dieci notti a luglio o agosto, secondo il calendario lunare e con variazioni ogni anno: controllate le date attuali prima di prenotare se è una priorità, poiché gli alloggi si esauriscono con largo anticipo.',
      },
      {
        q: 'Kandy è una buona base per esplorare l’entroterra collinare?',
        a: 'Sì, Kandy si trova all’estremità nord della panoramica ferrovia dell’entroterra verso Ella e Nuwara Eliya, ed è più o meno equidistante dal Triangolo Culturale e dall’altopiano, il che la rende un punto di partenza pratico per itinerari di più giorni.',
      },
      {
        q: 'Vale la pena visitare l’orfanotrofio degli elefanti di Pinnawala?',
        a: 'Le opinioni variano. Pinnawala è comoda e facile da raggiungere da Kandy, ma molti viaggiatori indipendenti preferiscono ora gli avvistamenti di elefanti selvatici a Minneriya, Kaudulla o nel parco nazionale di Udawalawe per un’esperienza più naturalistica.',
      },
      {
        q: 'Cosa fare a Kandy?',
        a: 'Il Tempio della Reliquia del Dente, una passeggiata sul lago, i giardini di Peradeniya e, se volete, uno spettacolo di danza. Poi si prosegue verso Ella in treno o su strada.',
      },
      {
        q: 'Come posso prenotare direttamente un tour privato che include Kandy?',
        a: 'Inviateci le date dal modulo o su WhatsApp. Il nostro team locale in Sri Lanka prepara itinerario, autista e hotel e vi manda un preventivo gratuito. Prenotate direttamente con noi, senza intermediari.',
      },
    ],
    ctaTitle: 'Prenotate direttamente il vostro tour privato: Kandy',
    ctaBody: 'Ognuno dei nostri tour privati di più giorni passa per Kandy, programmato attorno alle cerimonie del Tempio del Dente e al Giardino Botanico Reale, con il vostro autista guida che gestisce traffico e logistica. Prenotate direttamente con il nostro team locale: preventivo gratuito, autista e guida, senza intermediari.',
    ctaLabel: 'Richiedi un preventivo gratuito',
    relatedTours: [
      { pageId: 'kandyDay', label: 'Tour di un giorno a Kandy' },
      { pageId: 'tour2ek', label: 'Tour di 2 giorni Ella e Kandy' },
      { pageId: 'tour7', label: 'Tour privato di 7 giorni in Sri Lanka' },
      { pageId: 'tours', label: 'Tutti i nostri tour privati in Sri Lanka' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: 'Sigiriya' },
      { pageId: 'destDambulla', label: 'Dambulla' },
    ],
    relatedGuides: [
      { pageId: 'guideTeaCountry', label: 'Guida al paese del tè in Sri Lanka' },
      { pageId: 'guideBestTime', label: 'Periodo migliore per visitare lo Sri Lanka' },
    ],
  },

  es: {
    h1: 'Kandy Sri Lanka: Templo del Diente y capital sagrada de las colinas',
    lead: 'Última capital en caer bajo el dominio colonial, Kandy sigue sintiéndose como el corazón espiritual de Sri Lanka: una ciudad junto a un lago construida alrededor de un templo que guarda una de las reliquias más sagradas del budismo, rodeada de colinas, jardines botánicos y plantaciones de té.',
    heroAlt: 'El Templo del Diente Sagrado reflejado en el lago de Kandy',
    sections: [
      {
        title: 'El último reino independiente',
        body: 'Kandy se convirtió en la capital del reino central de Sri Lanka en el siglo XVI y, gracias a su terreno y su estrategia, resistió las invasiones portuguesas y holandesas durante más de 250 años, más tiempo que cualquier otra potencia regional. Finalmente cayó ante los británicos en 1815, poniendo fin a casi 2.400 años de monarquía cingalesa ininterrumpida.\n\nEsa caída tardía significa que la arquitectura real, los rituales de corte y las tradiciones religiosas de Kandy sobrevivieron en gran parte intactos hasta la era moderna, dando a la ciudad una continuidad con el pasado precolonial más difícil de encontrar en otras partes de la isla.',
      },
      {
        title: 'Sede del Templo del Diente Sagrado',
        body: 'El Sri Dalada Maligawa alberga lo que los budistas consideran una reliquia del diente de Buda, traída a Sri Lanka en el siglo IV y trasladada a Kandy cuando el reino trasladó aquí su capital. La reliquia en sí rara vez se muestra, pero las ceremonias de tambores dos veces al día y el flujo constante de devotos son motivo suficiente para visitarla.\n\nCada agosto, el festival Esala Perahera hace desfilar por las calles un relicario réplica sobre un elefante decorado, acompañado de bailarines de fuego, percusionistas y bailarines candianos con trajes completos: una de las grandes procesiones religiosas de Asia, en torno a la que merece la pena planificar un viaje si las fechas coinciden.',
      },
      {
        title: 'Qué hacer en Kandy',
        body: 'Más allá del Templo del Diente, el Jardín Botánico Real de Peradeniya, a pocos minutos del centro, alberga una de las mejores colecciones de orquídeas de Asia y una avenida de palmeras imponentes plantadas por realeza y jefes de estado visitantes. El paseo por el lago de Kandy al atardecer, con zorros voladores surcando el cielo, es un placer sencillo y gratuito que muchos visitantes subestiman.\n\nUn espectáculo de danza candiana por la noche, con tambores, caminata sobre fuego y danza acrobática enmascarada con raíces en rituales de exorcismo, aporta un contexto útil antes o después de la visita al templo, y las colinas sobre el lago ofrecen miradores tranquilos sobre toda la ciudad.',
      },
      {
        title: 'Consejos prácticos para la visita',
        body: 'Vista con recato para el Templo del Diente: hombros y rodillas cubiertos, calzado retirado en la entrada, y prepárese para caminar descalzo por parte del recinto. Los horarios de las ceremonias (aproximadamente 5:30 a 6:45, 9:30 a 11 y 18:30 a 20) merecen tenerse en cuenta si quiere escuchar a los tamborileros.\n\nEl tráfico en Kandy puede ser denso y lento, especialmente alrededor del lago en horas punta, así que reserve tiempo adicional entre actividades en lugar de un horario ajustado si se mueve de forma independiente.',
      },
      {
        title: 'Clima en Kandy',
        body: 'A unos 500 metros de altitud, Kandy es notablemente más fresca que la costa, pero más cálida y menos brumosa que Ella o Nuwara Eliya, lo que la hace agradable para caminar durante todo el año. Los meses más húmedos suelen darse alrededor de octubre y noviembre y de nuevo entre abril y mayo, debido a la superposición de los dos sistemas monzónicos de la isla en las tierras altas centrales.\n\nEnero a marzo suele ofrecer las condiciones secas y despejadas más fiables para las visitas y el paseo nocturno junto al lago.',
      },
      {
        title: 'Atracciones cercanas para combinar',
        body: 'Sigiriya y Dambulla están ambas a entre 1,5 y 2 horas al norte, lo que convierte a Kandy en una parada nocturna natural entre el Triángulo Cultural y las tierras altas. El orfanato de elefantes de Pinnawala, a unos 45 minutos, es un popular complemento de medio día, aunque los viajeros independientes cada vez prefieren más los encuentros más naturales con elefantes cerca de Udawalawe o Minneriya.\n\nElla y el país del té comienzan a unas dos o tres horas al sureste por carretera o con un trayecto panorámico en tren, lo que convierte a Kandy en el punto de partida clásico para el viaje ferroviario por las tierras altas.',
      },
      {
        title: 'Dónde alojarse en Kandy',
        body: 'Los hoteles junto al lago le sitúan a poca distancia a pie del Templo del Diente y del paseo nocturno, generalmente la base más práctica para una estancia corta. Los alojamientos en las colinas sobre la ciudad ofrecen a cambio amplias vistas sobre el lago y los tejados, especialmente agradables al atardecer.\n\nLas casas de huéspedes económicas se concentran en las calles justo detrás del lago, a poca distancia de restaurantes, el templo y la estación de tren.',
      },
      {
        title: 'Dónde comer en Kandy',
        body: 'Kandy tiene algunos de los mejores bufes de arroz con curry del país, a menudo organizados en torno a una cocina central que sirve veinte o más platos pequeños a la vez, una excelente introducción a la variedad de la cocina cingalesa a base de verduras y legumbres. El tamaño de la ciudad también sostiene una oferta razonable de cocina india, china y occidental para quienes buscan variedad.\n\nA pocos pasos del lago, algunos cafés locales sencillos sirven kottu roti preparado al momento en una plancha caliente: vale la pena probarlo al menos una vez, tanto por el espectáculo como por el plato.',
      },
    ],
    faq: [
      {
        q: '¿Cuánto tiempo dedicar a Kandy?',
        a: 'Un día completo cubre cómodamente el Templo del Diente, el jardín botánico y un paseo nocturno junto al lago; dos días permiten un ritmo más relajado con tiempo para un espectáculo de danza candiana y las colinas circundantes.',
      },
      {
        q: '¿Cómo vestirse para visitar el Templo del Diente Sagrado?',
        a: 'Ropa recatada que cubra hombros y rodillas, y calzado retirado antes de entrar en las zonas interiores del templo. Cerca de la entrada se venden pareos y chales para los visitantes que llegan demasiado ligeros de ropa.',
      },
      {
        q: '¿Cuándo se celebra el festival Esala Perahera en Kandy?',
        a: 'Se celebra durante diez noches en julio o agosto, según el calendario lunar y con ligeras variaciones cada año; conviene comprobar las fechas actuales antes de reservar si es una prioridad, ya que el alojamiento se agota con mucha antelación.',
      },
      {
        q: '¿Es Kandy una buena base para explorar las tierras altas?',
        a: 'Sí: Kandy se encuentra en el extremo norte de la panorámica línea ferroviaria de las tierras altas hacia Ella y Nuwara Eliya, y está a una distancia similar del Triángulo Cultural y del altiplano, lo que la convierte en un punto de partida práctico para itinerarios de varios días.',
      },
      {
        q: '¿Por qué incluir Kandy en el circuito?',
        a: 'Kandy es la parada clásica entre Sigiriya y Ella: Templo del Diente, lago y jardines. Casi todos nuestros viajes por Sri Lanka duermen aquí una noche.',
      },
      {
        q: '¿Merece la pena visitar el orfanato de elefantes de Pinnawala?',
        a: 'Las opiniones varían: Pinnawala es práctico y fácil de alcanzar desde Kandy, pero muchos viajeros independientes prefieren ahora los avistamientos de elefantes salvajes en Minneriya, Kaudulla o el Parque Nacional de Udawalawe para una experiencia más natural.',
      },
      {
        q: '¿Cómo reservo directamente un circuito privado que incluya Kandy?',
        a: 'Envíenos sus fechas desde el formulario o por WhatsApp. Nuestro equipo local en Sri Lanka prepara itinerario, chófer y hoteles y le envía un presupuesto gratuito. Reserve directamente con nosotros, sin intermediarios.',
      },
    ],
    ctaTitle: 'Reserve directamente su circuito privado: Kandy',
    ctaBody: 'Todos nuestros tours privados de varios días pasan por Kandy, programados en torno a las ceremonias del Templo del Diente y el Jardín Botánico Real, con su chofer guía encargándose del tráfico y la logística. Reserve directamente con nuestro equipo local: presupuesto gratuito, chófer y guía, sin intermediarios.',
    ctaLabel: 'Solicitar presupuesto gratuito',
    relatedTours: [
      { pageId: 'kandyDay', label: 'Tour de un día a Kandy' },
      { pageId: 'tour2ek', label: 'Tour de 2 días Ella y Kandy' },
      { pageId: 'tour7', label: 'Tour privado de 7 días por Sri Lanka' },
      { pageId: 'tours', label: 'Todos nuestros circuitos privados por Sri Lanka' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: 'Sigiriya' },
      { pageId: 'destDambulla', label: 'Dambulla' },
    ],
    relatedGuides: [
      { pageId: 'guideTeaCountry', label: 'Guía del país del té de Sri Lanka' },
      { pageId: 'guideBestTime', label: 'Mejor época para visitar Sri Lanka' },
    ],
  },

  pl: {
    h1: 'Kandy, Sri Lanka: święta górska stolica ostatniego królestwa',
    lead: 'Jako ostatnia stolica, która poddała się władzy kolonialnej, Kandy wciąż wydaje się duchowym sercem Sri Lanki, miasto nad jeziorem zbudowane wokół świątyni przechowującej jedną z najświętszych relikwii buddyzmu, otoczone wzgórzami, ogrodami botanicznymi i plantacjami herbaty.',
    heroAlt: 'Świątynia Świętego Zęba Buddy odbita w jeziorze Kandy',
    sections: [
      {
        title: 'Ostatnie niezależne królestwo',
        body: 'Kandy stało się stolicą centralnego królestwa Sri Lanki w XVI wieku i, dzięki terenowi oraz strategii, przez ponad 250 lat opierało się inwazjom portugalskim i holenderskim, dłużej niż jakakolwiek inna regionalna potęga. Ostatecznie padło pod władzą Brytyjczyków w 1815 roku, kończąc niemal 2400 lat nieprzerwanej monarchii lankijskiej.\n\nTo późne upadnięcie oznacza, że królewska architektura, dworskie rytuały i tradycje świątynne Kandy przetrwały w dużej mierze nienaruszone do epoki nowoczesnej, dając miastu ciągłość z przedkolonialną przeszłością, jakiej trudniej szukać gdzie indziej na wyspie.',
      },
      {
        title: 'Dom Świątyni Świętego Zęba Buddy',
        body: 'Sri Dalada Maligawa przechowuje to, co buddyści uznają za relikwię zęba Buddy, przywiezioną na Sri Lankę w IV wieku i przeniesiona do Kandy, gdy królestwo przeniosło tu swoją stolicę. Sama relikwia jest rzadko pokazywana, ale odbywające się dwa razy dziennie ceremonie z bębnami oraz nieprzerwany napływ wiernych są wystarczającym powodem do wizyty.\n\nKażdego sierpnia festiwal Esala Perahera prowadzi replikę relikwiarza ulicami na ozdobionym słoniu, w towarzystwie tancerzy ognia, bębniarzy i tancerzy kandyjskich w pełnych kostiumach, jedna z wielkich religijnych procesji Azji, wokół której warto zaplanować podróż, jeśli terminy się zgadzają.',
      },
      {
        title: 'Co robić w Kandy',
        body: 'Poza Świątynią Zęba, Królewski Ogród Botaniczny w Peradeniya, kilka minut od centrum, mieści jedną z najlepszych kolekcji orchidei w Azji oraz alejkę wysokich palm posadzonych przez rodzinę królewską i odwiedzających głów państw. Wieczorny spacer wokół jeziora Kandy, z nietoperzami owocożernymi przelatującymi nad głową, to prosta, darmowa przyjemność, która wielu odwiedzających nie docenia.\n\nWieczorny spektakl tańca kandyjskiego (bębny, chodzenie po ogniu i akrobatyczny taniec w maskach zakorzeniony w rytualnych tradycjach egzorcyzmu) daje przydatny kontekst przed lub po wizycie w świątyni, a wzgórza nad jeziorem oferują spokojne punkty widokowe na całe miasto.',
      },
      {
        title: 'Praktyczne wskazówki dla zwiedzających',
        body: 'Ubierz się skromnie do Świątyni Zęba: zakryte ramiona i kolana, buty zdjęte przy wejściu, i przygotuj się na przejście części terenu na bosaka. Godziny ceremonii (około 5:30 do 6:45, 9:30 do 11 i 18:30 do 20:00) warto uwzględnić w planie wizyty, jeśli chcesz usłyszeć bębniarzy.\n\nRuch w Kandy bywa gęsty i wolny, szczególnie wokół jeziora w godzinach szczytu, więc zaplanuj dodatkowy czas między atrakcjami, a nie napięty harmonogram, jeśli poruszasz się samodzielnie.',
      },
      {
        title: 'Pogoda w Kandy',
        body: 'Na wysokości około 500 metrów Kandy jest wyraźnie chłodniejsze niż wybrzeże, ale cieplejsze i mniej mgliste niż Ella czy Nuwara Eliya, co czyni je przyjemnym do zwiedzania pieszo przez cały rok. Wilgotniejsze miesiące przypadają zwykle od października do listopada oraz ponownie od kwietnia do maja, co wiąże się z nakładaniem się dwóch monsunowych systemów wyspy na centralnej wyżynie.\n\nOd stycznia do marca zwykle zapewnia najbardziej niezawodnie suche i przejrzyste warunki do zwiedzania i wieczornego spaceru wokół jeziora.',
      },
      {
        title: 'Atrakcje w okolicy warte połączenia',
        body: 'Sigiriya i Dambulla leżą obie około 1,5 do 2 godzin na północ, co czyni Kandy naturalnym przystankiem noclegowym między Trójkątem Kulturowym a górzystym wnętrzem wyspy. Sierociniec dla słoni w Pinnawali, około 45 minut stąd, to popularny dodatek na pół dnia, choć niezależni podróżni coraz częściej wolą bardziej naturalne spotkania ze słoniami w okolicach Udawalawe czy Minneriya.\n\nElla i kraina herbaty zaczynają się około dwie do trzech godzin na południowy wschód droga lub widokową podróżą kolejowa, co czyni Kandy klasycznym punktem wyjścia do kolejowej podróży po górach.',
      },
      {
        title: 'Gdzie się zatrzymać w Kandy',
        body: 'Hotele nad jeziorem umieszczają Cię w zasięgu marszu od Świątyni Zęba i wieczornego spaceru, generalnie to najwygodniejsza baza na krótki pobyt. Obiekty na wzgórzach nad miastem oferują w zamian rozległe widoki na jezioro i dachy, szczególnie piękne o zachodzie słońca.\n\nBudżetowe pensjonaty skupiają się na ulicach tuż za jeziorem, blisko restauracji, świątyni i stacji kolejowej.',
      },
      {
        title: 'Gdzie zjeść w Kandy',
        body: 'Kandy ma niektóre z najlepszych bufetów z ryżem i curry w kraju, często zorganizowanych wokół centralnej kuchni serwującej dwadzieścia lub więcej małych dań jednocześnie, doskonałe wprowadzenie do bogactwa lankijskiej kuchni warzywnej i strączkowej. Wielkość miasta wspiera też rozsądny wybór kuchni indyjskiej, chińskiej i zachodniej dla podróżnych szukających odmiany.\n\nKilka minut od jeziora, garstka prostych lokalnych kawiarni serwuje kottu roti przygotowywane na zamówienie na gorącej płycie, warto spróbować przynajmniej raz, choćby dla samego widowiska.',
      },
    ],
    faq: [
      {
        q: 'Ile czasu warto poświęcić na Kandy?',
        a: 'Jeden pełny dzień wystarczy na Świątynię Zęba, ogród botaniczny i wieczorny spacer wokół jeziora; dwa dni pozwalają na spokojniejsze tempo z czasem na spektakl tańca kandyjskiego i okoliczne wzgórza.',
      },
      {
        q: 'Jak się ubrać do wizyty w Świątyni Świętego Zęba Buddy?',
        a: 'Skromny strój zakrywający ramiona i kolana, buty zdjęte przed wejściem do wewnętrznych części świątyni. Sarongi i szale są sprzedawane blisko wejścia dla zwiedzających, którzy przyjechali w zbyt odkrytym ubraniu.',
      },
      {
        q: 'Kiedy odbywa się festiwal Esala Perahera w Kandy?',
        a: 'Trwa dziesięć nocy w lipcu lub sierpniu, zgodnie z kalendarzem księżycowym, co powoduje niewielkie zmiany terminu każdego roku, sprawdź aktualne daty przed rezerwacją, jeśli to dla Ciebie priorytet, bo noclegi wyprzedają się z dużym wyprzedzeniem.',
      },
      {
        q: 'Czy Kandy to dobra baza do zwiedzania gór?',
        a: 'Tak, Kandy leży na północnym końcu widokowej górskiej linii kolejowej do Elli i Nuwara Eliya i znajduje się w zbliżonej odległości od Trójkąta Kulturowego i wyżyny, co czyni je praktycznym węzłem na wielodniowych trasach.',
      },
      {
        q: 'Czy warto odwiedzić sierociniec dla słoni w Pinnawali?',
        a: 'Opinie są podzielone, Pinnawala jest wygodna i łatwo dostępna z Kandy, ale wielu niezależnych podróżnych obecnie preferuje bardziej naturalne spotkania z dzikimi słoniami w Minneriya, Kaudulli czy Parku Narodowym Udawalawe.',
      },
      {
        q: 'Co warto zobaczyć w Kandy?',
        a: 'Świątynię Relikwii Zęba, spacer wokół jeziora, ogrody Peradeniya i opcjonalny pokaz tańca. Dalej jedzie się do Elli pociągiem albo samochodem.',
      },
      {
        q: 'Jak bezpośrednio zarezerwować prywatną wycieczkę, która obejmuje Kandy?',
        a: 'Wyślij nam terminy przez formularz lub WhatsApp. Nasz lokalny zespół na Sri Lance przygotuje trasę, kierowcę i hotele oraz wyśle bezpłatną wycenę. Rezerwujesz bezpośrednio z nami, bez pośredników.',
      },
    ],
    ctaTitle: 'Zarezerwuj bezpośrednio prywatną wycieczkę: Kandy',
    ctaBody: 'Każda z naszych wielodniowych prywatnych wycieczek przejeżdża przez Kandy, zaplanowana wokół ceremonii w Świątyni Zęba i Królewskiego Ogrodu Botanicznego, a Twój kierowca przewodnik zajmuje się ruchem i logistyką. Rezerwuj bezpośrednio z naszym lokalnym zespołem: bezpłatna wycena, kierowca i przewodnik, bez pośredników.',
    ctaLabel: 'Poproś o bezpłatną wycenę',
    relatedTours: [
      { pageId: 'kandyDay', label: 'Jednodniowa wycieczka do Kandy' },
      { pageId: 'tour2ek', label: '2 dniowa wycieczka Ella i Kandy' },
      { pageId: 'tour7', label: '7 dniowa prywatna wycieczka po Sri Lance' },
      { pageId: 'tours', label: 'Wszystkie nasze prywatne wycieczki po Sri Lance' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: 'Sigiriya' },
      { pageId: 'destDambulla', label: 'Dambulla' },
    ],
    relatedGuides: [
      { pageId: 'guideTeaCountry', label: 'Przewodnik po krainie herbaty na Sri Lance' },
      { pageId: 'guideBestTime', label: 'Najlepszy czas na wizytę na Sri Lance' },
    ],
  },

  ru: {
    h1: 'Канди, Шри Ланка: священная горная столица последнего королевства',
    lead: 'Канди, последняя столица острова, павшая под колониальным правлением, до сих пор ощущается духовным сердцем Шри Ланки: город у озера построен вокруг храма с одной из самых священных реликвий буддизма и окружён холмами, ботаническими садами и чайными плантациями.',
    heroAlt: 'Храм Священного Зуба Будды отражается в озере Канди',
    sections: [
      {
        title: 'Последнее независимое королевство',
        body: 'Канди стал столицей центрального королевства Шри Ланки в XVI веке и благодаря рельефу и стратегии более 250 лет сопротивлялся португальским и голландским завоеваниям дольше, чем любая другая региональная власть. В итоге в 1815 году он пал под властью британцев, положив конец ланкийской монархии, которая непрерывно существовала почти 2400 лет.\n\nЭто позднее падение означает, что королевская архитектура, придворные ритуалы и храмовые традиции Канди в значительной степени сохранились в неприкосновенности до наших дней, придавая городу связь с доколониальным прошлым, которую сложнее найти в других частях острова.',
      },
      {
        title: 'Дом Храма Священного Зуба Будды',
        body: 'Шри Далада Малигава хранит то, что буддисты считают реликвией зуба Будды, привезённой в Шри Ланку в IV веке и перенесённой в Канди, когда королевство перенесло сюда свою столицу. Сама реликвия показывается редко, но церемонии барабанного боя, проходящие дважды в день, и непрерывный поток паломников: достаточная причина для визита.\n\nКаждый август фестиваль Эсала Перахера проводит по улицам копию раки с реликвией на украшенном слоне в сопровождении танцоров огня, барабанщиков и кандийских танцоров в полных костюмах. Это одна из великих религиозных процессий Азии, вокруг которой стоит спланировать поездку, если даты совпадают.',
      },
      {
        title: 'Что посмотреть и сделать в Канди',
        body: 'Помимо Храма Зуба, Королевский ботанический сад в Перадении, в нескольких минутах от центра, хранит одну из лучших коллекций орхидей в Азии и аллею величественных пальм, посаженных членами королевской семьи и главами государств. Вечерняя прогулка вдоль озера Канди с летучими лисицами над головой это простое бесплатное удовольствие, которое многие посетители недооценивают.\n\nВечернее представление кандийского танца с барабанами, хождением по огню и акробатическим танцем в масках, уходящим корнями в ритуальные традиции изгнания духов, даёт полезный контекст до или после посещения храма, а холмы над озером предлагают спокойные виды на весь город.',
      },
      {
        title: 'Практические советы для посещения',
        body: 'Оденьтесь скромно для Храма Зуба: плечи и колени закрыты, обувь снимается при входе, будьте готовы пройти часть территории босиком. Время церемоний (примерно с 5:30 до 6:45, с 9:30 до 11:00 и с 18:30 до 20:00) стоит учесть при планировании визита, если хотите услышать барабанщиков.\n\nДвижение в Канди может быть плотным и медленным, особенно вокруг озера в часы пик, поэтому закладывайте дополнительное время между мероприятиями, а не плотный график, если передвигаетесь самостоятельно.',
      },
      {
        title: 'Погода в Канди',
        body: 'На высоте около 500 метров Канди заметно прохладнее побережья, но теплее и менее туманно, чем Элла или Нувара Элия, что делает город удобным для прогулок весь год. Более влажные месяцы обычно приходятся на период с октября по ноябрь и снова на период с апреля по май, что связано с перекрытием двух муссонных систем острова в центральном нагорье.\n\nС января по март обычно наблюдаются самые надёжно сухие и ясные условия для осмотра достопримечательностей и вечерней прогулки у озера.',
      },
      {
        title: 'Что посмотреть в окрестностях',
        body: 'Сигирия и Дамбулла находятся в пределах от 1,5 до 2 часов езды на север, что делает Канди естественной остановкой с ночёвкой между Культурным треугольником и горной местностью. Приют для слонов в Пиннавале, примерно в 45 минутах езды, это популярное дополнение на полдня, хотя самостоятельные путешественники всё чаще предпочитают более естественные встречи со слонами возле Удавалаве или Миннерии.\n\nЧайный край и Элла начинаются примерно в двух или трёх часах езды от Канди по дороге или в живописной поездке на поезде, что делает Канди классической отправной точкой для железнодорожного путешествия по горной местности.',
      },
      {
        title: 'Где остановиться в Канди',
        body: 'Отели у озера ставят вас в шаговой доступности от Храма Зуба и вечерней прогулки; обычно это самая удобная база для короткого визита. Отели на холмах над городом предлагают взамен широкие виды на озеро и крыши, особенно приятные на закате.\n\nБюджетные гостевые дома сосредоточены на улицах чуть в стороне от озера, в двух шагах от ресторанов, храма и железнодорожной станции.',
      },
      {
        title: 'Где поесть в Канди',
        body: 'В Канди одни из лучших в стране буфетов с рисом и карри, часто организованных вокруг центральной кухни, подающей одновременно двадцать и более маленьких блюд: отличное знакомство с разнообразием ланкийской овощной и бобовой кухни. Размер города также поддерживает неплохой выбор индийской, китайской и западной кухни для тех, кто хочет разнообразия.\n\nВ нескольких минутах от озера несколько простых местных кафе готовят котту роти на заказ на горячей сковороде; стоит попробовать хотя бы раз, ради самого зрелища не меньше, чем ради блюда.',
      },
    ],
    faq: [
      {
        q: 'Сколько времени провести в Канди?',
        a: 'Одного полного дня достаточно, чтобы спокойно осмотреть Храм Зуба, ботанический сад и совершить вечернюю прогулку у озера; два дня позволяют более расслабленный темп с представлением кандийского танца и окрестными холмами.',
      },
      {
        q: 'Как одеться для посещения Храма Священного Зуба Будды?',
        a: 'Скромная одежда, закрывающая плечи и колени, обувь снимается перед входом во внутренние помещения храма. Возле входа продаются саронги и шали для посетителей, одетых слишком легко.',
      },
      {
        q: 'Когда проходит фестиваль Эсала Перахера в Канди?',
        a: 'Он длится десять ночей в июле или августе, приурочен к лунному календарю и немного смещается каждый год, поэтому проверьте актуальные даты перед бронированием, если это важно для вас, поскольку жильё раскупается заранее.',
      },
      {
        q: 'Хорошая ли Канди база для изучения горной местности?',
        a: 'Да, Канди находится на северном конце живописной горной железной дороги в Эллу и Нувара Элию и примерно равноудалён от Культурного треугольника и нагорья, что делает его практичным узлом для многодневных маршрутов.',
      },
      {
        q: 'Стоит ли посещать приют для слонов в Пиннавале?',
        a: 'Мнения расходятся: Пиннавала удобна и легко доступна из Канди, но многие самостоятельные путешественники теперь предпочитают наблюдение за дикими слонами в Миннерии, Каудулле или национальном парке Удавалаве для более естественного опыта.',
      },
      {
        q: 'Что посмотреть в Канди?',
        a: 'Храм Зуба Будды, прогулку вокруг озера, сады Перадении и по желанию танцевальное шоу. Дальше путь в Эллу на поезде или по дороге.',
      },
      {
        q: 'Как далеко Канди от Коломбо?',
        a: 'Примерно от 3 до 4 часов езды, в зависимости от трафика. Многие частные маршруты приезжают в Канди после Культурного треугольника, примерно в двух часах езды к югу.',
      },
      {
        q: 'Как напрямую забронировать частный тур, включающий Канди?',
        a: 'Отправьте нам даты через форму на сайте или в WhatsApp. Наша местная команда на Шри Ланке подготовит маршрут, водителя и отели и пришлёт бесплатный расчёт. Вы бронируете напрямую у нас, без посредников.',
      },
    ],
    ctaTitle: 'Забронируйте частный тур напрямую: Канди',
    ctaBody: 'Каждый из наших многодневных частных туров проходит через Канди, приурочен к церемониям в Храме Зуба и Королевскому ботаническому саду, а водитель, он же гид, берёт на себя движение и логистику. Бронируйте напрямую у нашей местной команды: бесплатный расчёт, водитель и гид, без посредников.',
    ctaLabel: 'Получить бесплатный расчёт',
    relatedTours: [
      { pageId: 'kandyDay', label: 'Однодневный тур в Канди' },
      { pageId: 'tour2ek', label: 'Тур на 2 дня: Элла и Канди' },
      { pageId: 'tour7', label: 'Частный тур по Шри Ланке на 7 дней' },
      { pageId: 'tours', label: 'Все наши частные туры по Шри Ланке' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: 'Сигирия' },
      { pageId: 'destDambulla', label: 'Дамбулла' },
    ],
    relatedGuides: [
      { pageId: 'guideTeaCountry', label: 'Гид по чайному краю Шри Ланки' },
      { pageId: 'guideBestTime', label: 'Лучшее время для поездки в Шри Ланку' },
    ],
  },
  nl: {
    h1: 'Kandy, Sri Lanka: Tempel van de Heilige Tandrelikwie en het meer',
    lead: 'De Tempel van de Tand in Kandy (Sri Dalada Maligawa) is het spirituele hart van Sri Lanka: een heiligdom aan het meer voor een van de heiligste relikwieën van het boeddhisme, omringd door heuvels, botanische tuinen en verderop de theeplantages.',
    heroAlt: 'Tempel van de Heilige Tandrelikwie, weerspiegeld in het meer van Kandy',
    sections: [
      {
        id: 'history',
        title: 'Het laatste onafhankelijke koninkrijk',
        body: 'Kandy werd in de 16e eeuw de hoofdstad van het centrale koninkrijk van Sri Lanka en hield, door het terrein en door strategie, meer dan 250 jaar stand tegen Portugese en Nederlandse invallen, langer dan enige andere regionale macht. In 1815 viel het ten slotte aan de Britten, waarmee bijna 2.400 jaar ononderbroken Sri Lankaanse monarchie eindigde.\n\nDoor die late val bleven de koninklijke architectuur, de hofrituelen en de tempeltradities van Kandy tot in de moderne tijd grotendeels intact. De stad houdt daardoor een lijn met het prekoloniale verleden die elders op het eiland moeilijker te vinden is.',
      },
      {
        id: 'culture',
        title: 'Thuisbasis van de Tempel van de Heilige Tandrelikwie',
        body: 'De Sri Dalada Maligawa bewaart wat boeddhisten zien als een tandrelikwie van de Boeddha, in de 4e eeuw naar Sri Lanka gebracht en naar Kandy verplaatst toen het koninkrijk zijn hoofdstad hierheen bracht. De relikwie zelf wordt zelden getoond, maar de trommelceremonies twee keer per dag en de stroom gelovigen zijn reden genoeg voor een bezoek.\n\nElke augustus trekt het festival Esala Perahera een nagebouwde reliekkist door de straten op een versierde olifant, begeleid door vuurdansers, trommelaars en dansers uit Kandy in volledig kostuum. Het is een van de grote religieuze processies van Azië, en het loont om een reis eromheen te plannen als uw reisdata samenvallen.',
      },
      {
        id: 'thingsToDo',
        title: 'Wat u in Kandy kunt doen',
        body: 'Naast de Tempel van de Tand herbergen de Koninklijke Botanische Tuinen van Peradeniya, een korte rit vanuit het centrum, een van de mooiste orchideeëncollecties van Azië en een laan van hoge palmen, geplant door vorsten en bezoekende staatshoofden. De wandeling rond het meer van Kandy in de schemering, met vleerhonden boven u, is een eenvoudig gratis genoegen dat de meeste bezoekers onderschatten.\n\nEen dansvoorstelling uit Kandy in de avond, met trommels, lopen over vuur en acrobatische dans met maskers, geworteld in rituele tradities van uitdrijving, geeft nuttige context vóór of na het tempelbezoek. De heuvels boven het meer bieden rustige uitzichtpunten over de hele stad.',
      },
      {
        id: 'travelTips',
        title: 'Praktische tips voor uw bezoek',
        body: 'Kleed u bescheiden voor de Tempel van de Tand: schouders en knieën bedekt, schoenen uit bij de ingang, en reken erop dat u een deel van het terrein op blote voeten loopt. De ceremonietijden, ongeveer 5.30 tot 6.45 uur, 9.30 tot 11.00 uur en 18.30 tot 20.00 uur, zijn het plannen waard als u de trommelaars wilt horen.\n\nHet verkeer in Kandy kan druk en traag zijn, vooral rond het meer op piekmomenten. Bouw extra tijd in tussen de activiteiten als u zelfstandig onderweg bent.',
      },
      {
        id: 'weather',
        title: 'Het weer in Kandy',
        body: 'Op ongeveer 500 meter hoogte is Kandy merkbaar koeler dan de kust, maar warmer en minder mistig dan Ella of Nuwara Eliya, waardoor u er het hele jaar prettig kunt lopen. De nattere maanden vallen meestal van oktober tot november en opnieuw van april tot mei, doordat de twee moessonsystemen van het eiland elkaar in het centrale hoogland overlappen.\n\nJanuari tot maart biedt meestal de betrouwbaarste droge, heldere omstandigheden voor bezienswaardigheden en de avondwandeling langs het meer.',
      },
      {
        id: 'nearby',
        title: 'Bezienswaardigheden in de buurt die u kunt combineren',
        body: 'Sigiriya en Dambulla liggen allebei ongeveer 1,5 tot 2 uur naar het noorden, waardoor Kandy een natuurlijke overnachting is tussen de Culturele Driehoek en het heuvelland. Het olifantenweeshuis van Pinnawala, ongeveer 45 minuten verderop, is een populaire extra van een halve dag. Zelfstandige reizigers geven steeds vaker de voorkeur aan natuurlijkere ontmoetingen met olifanten bij Udawalawe of Minneriya.\n\nElla en het theegebied beginnen ongeveer twee tot drie uur naar het zuidoosten, over de weg of met een schilderachtige treinrit. Kandy is daardoor het klassieke vertrekpunt voor de treinreis door het heuvelland.',
      },
      {
        id: 'hotels',
        title: 'Waar u in Kandy kunt overnachten',
        body: 'Hotels aan het meer liggen op loopafstand van de Tempel van de Tand en de avondwandeling langs het meer, meestal de handigste basis voor een kort verblijf. Adressen op de heuvel boven de stad ruilen wat gemak in voor weidse uitzichten over het meer en de daken, vooral prettig bij zonsondergang.\n\nBetaalbare pensions liggen in de straten net achter het meer, een korte wandeling van restaurants, de tempel en het station.',
      },
      {
        id: 'restaurants',
        title: 'Eten in Kandy',
        body: 'Kandy heeft enkele van de beste buffetten met rijst en curry van het land, vaak rond een centrale keuken die twintig of meer kleine gerechten tegelijk serveert. Het is een uitstekende kennismaking met de variatie in Sri Lankaanse groentegerechten en linzengerechten. Door de omvang van de stad is er ook een redelijk aanbod van Indiase, Chinese en westerse keukens voor reizigers die afwisseling zoeken.\n\nOp een korte wandeling van het meer serveren enkele eenvoudige lokale cafés kottu roti, op bestelling bereid op een hete plaat. Probeer het minstens één keer, evenzeer voor het schouwspel als voor het eten.',
      },
    ],
    faq: [
      {
        q: 'Hoe lang moet ik in Kandy blijven?',
        a: 'Eén volle dag is genoeg voor de Tempel van de Tand, de botanische tuinen en een avondwandeling langs het meer, in een rustig tempo. Twee dagen geven een ontspannender ritme, met tijd voor een dansvoorstelling uit Kandy en de omliggende heuvels.',
      },
      {
        q: 'Wat trek ik aan voor de Tempel van de Heilige Tandrelikwie?',
        a: 'Bescheiden kleding die schouders en knieën bedekt, en schoenen uit vóór de binnenste tempelruimten. Bij de ingang worden sarongs en sjaals verkocht voor bezoekers die te luchtig gekleed aankomen.',
      },
      {
        q: 'Wanneer is het festival Esala Perahera in Kandy?',
        a: 'Het duurt tien nachten in juli of augustus, afgestemd op de maankalender, en verschuift elk jaar licht. Controleer de actuele data vóór u boekt als dit voor u belangrijk is, want de overnachtingen zijn ruim van tevoren volgeboekt.',
      },
      {
        q: 'Is Kandy een goede basis om het heuvelland te verkennen?',
        a: 'Ja. Kandy ligt aan het noordelijke einde van de schilderachtige spoorlijn door het heuvelland naar Ella en Nuwara Eliya, en ongeveer even ver van de Culturele Driehoek als van het hoogland. Daardoor is het een praktische basis op routes van meerdere dagen.',
      },
      {
        q: 'Is het olifantenweeshuis van Pinnawala een bezoek waard?',
        a: 'De meningen lopen uiteen. Pinnawala is praktisch en vanuit Kandy makkelijk te bereiken, maar veel zelfstandige reizigers geven nu de voorkeur aan wilde olifanten in Minneriya, Kaudulla of het nationaal park Udawalawe, voor een natuurlijkere ervaring.',
      },
      {
        q: 'Wat kunt u in Kandy doen?',
        a: 'De Tempel van de Heilige Tandrelikwie, een wandeling langs het meer van Kandy, de tuinen van Peradeniya en desgewenst een dansvoorstelling. Daarna reist u van Kandy naar Ella per trein of over de weg.',
      },
      {
        q: 'Hoe ver is Kandy van Colombo?',
        a: 'Ongeveer 3 tot 4 uur rijden, afhankelijk van het verkeer. Veel privéroutes bereiken Kandy na de Culturele Driehoek, ongeveer twee uur naar het noorden.',
      },
      {
        q: 'Hoe boek ik rechtstreeks een privétour met Kandy?',
        a: 'Stuur ons uw reisdata via het formulier op de website of via WhatsApp. Ons lokale team in Sri Lanka stelt een route met chauffeur en hotels samen en stuurt u een gratis offerte. U boekt rechtstreeks bij ons, zonder tussenpersonen.',
      },
    ],
    ctaTitle: 'Boek rechtstreeks uw privétour: Kandy',
    ctaBody: 'Elke privérondreis van meerdere dagen komt door Kandy, afgestemd op de ceremonies in de Tempel van de Tand en de Koninklijke Botanische Tuinen. Uw chauffeurgids regelt het verkeer en de logistiek. Boek rechtstreeks bij ons lokale team: gratis offerte, chauffeur en gids, zonder tussenpersonen.',
    ctaLabel: 'Vraag een gratis offerte aan',
    relatedTours: [
      { pageId: 'kandyDay', label: 'Dagtocht naar Kandy' },
      { pageId: 'tour2ek', label: 'Rondreis van 2 dagen Ella en Kandy' },
      { pageId: 'tour7', label: 'Privérondreis van 7 dagen door Sri Lanka' },
      { pageId: 'tours', label: 'Al onze privétours door Sri Lanka' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: 'Sigiriya' },
      { pageId: 'destDambulla', label: 'Dambulla' },
    ],
    relatedGuides: [
      { pageId: 'guideTeaCountry', label: 'Gids voor het theegebied van Sri Lanka' },
      { pageId: 'guideBestTime', label: 'Beste reistijd voor Sri Lanka' },
    ],
  },
  ja: {
    h1: 'スリランカのキャンディ：仏歯寺と湖',
    lead:
      'キャンディの仏歯寺（スリ・ダラダ・マーリガーワ）は、スリランカの精神的な中心です。仏教で最も神聖な遺物の一つを祀る湖畔の寺院で、丘、植物園、その先の茶畑に囲まれています。',
    heroAlt: 'キャンディ湖に映る仏歯寺',
    sections: [
      {
        title: '最後の独立王国',
        body: 'キャンディは、16世紀にスリランカ中部の王国の首都となり、険しい地形と戦略によって、250年以上、ポルトガルとオランダの侵略に耐え、ほかのどの地方の勢力よりも長く持ちこたえました。1815年にイギリスに陥落し、約2,400年続いたスリランカの王制が終わりました。\n\n遅い陥落のおかげで、キャンディの王宮の建築、宮廷の儀式、寺院の伝統は、ほぼそのまま現代まで生き残り、島のほかの場所では見つけにくい、植民地化以前の過去との連続性を、街に与えています。',
      },
      {
        title: '仏歯寺がある街',
        body: 'スリ・ダラダ・マーリガーワには、仏教徒が釈迦の歯の遺物だと信じるものが祀られ、4世紀にスリランカへもたらされ、王国が首都をここへ移した際にキャンディへ移されました。遺物自体はめったに公開されませんが、1日2回の太鼓の儀式と、信者の流れだけでも、訪れる価値があります。\n\n毎年8月には、エサラ・ペラヘラ祭が、飾られたゾウに載せた複製の箱を街中で行進させ、火の踊り手、太鼓奏者、正装のキャンディ舞踊の踊り手が付き添います。アジアの偉大な宗教行列の一つで、日程が合えば、旅行をそれに合わせる価値があります。',
      },
      {
        title: 'キャンディでの過ごし方',
        body: '仏歯寺のほか、中心から少しの距離にあるペラデニヤの王立植物園には、アジア屈指のランのコレクションと、王族や来訪した国家元首が植えた、そびえるヤシの並木があります。夕暮れのキャンディ湖の散歩では、頭上をオオコウモリが流れ、多くの旅行者が過小評価する、素朴で無料の楽しみです。\n\n夕方のキャンディ舞踊の公演は、儀礼的な悪魔払いの伝統に根ざした、太鼓、火渡り、アクロバティックな仮面の舞踊が見応えがあります。寺院の見学の前後の背景理解に役立ち、湖の上の近くの丘には、街全体を望む静かな展望台があります。',
      },
      {
        title: '訪れる際の実用的なヒント',
        body: '仏歯寺では控えめな服装を心がけ、肩と膝を隠し、入口で靴を脱ぎ、敷地の一部を素足で歩く心構えをしてください。太鼓を聞きたい場合は、儀式の時間（およそ午前5:30から6:45、午前9:30から11時、午後6:30から8時）に合わせて訪れる価値があります。\n\nキャンディの交通は、特に湖周辺のピーク時に、混雑して遅くなることがあるため、個人で動く場合は、詰め込んだ予定より、活動の間に余裕を持たせてください。',
      },
      {
        title: 'キャンディの天気',
        body: '標高約500メートルのキャンディは、海岸より明らかに涼しく、エッラやヌワラエリヤより暖かく霧も少ないため、一年を通して歩くのに快適です。雨の多い月は、中部高地で島の二つのモンスーンが重なることから、10月から11月と、4月から5月ごろに当たる傾向があります。\n\n1月から3月は、一般的に、観光と夕方の湖の散歩に、最も確実に乾燥して澄んだ条件です。',
      },
      {
        title: '組み合わせたい近くの見どころ',
        body: 'シーギリヤとダンブッラは、どちらも北へ約1.5時間から2時間で、キャンディは、文化三角地帯と高原地帯の間の自然な宿泊地になります。約45分のピンナワラの象の孤児院は、人気の半日の追加ですが、個人旅行者は、ウダワラウェやミンネリヤ近くの、より自然に近いゾウとの出会いを好む傾向が強まっています。\n\nエッラと紅茶の産地は、道路で南東におよそ2時間から3時間、または景色のよい列車の旅で、キャンディは、高原地帯の鉄道の旅の定番の出発点です。',
      },
      {
        title: 'キャンディの宿泊先',
        body: '湖畔のホテルは、仏歯寺と夕方の湖の散歩へ歩いて行ける距離で、一般的に、短い滞在に最も便利な拠点です。町の上の丘の斜面にある宿は、少しの便利さと引き換えに、湖と屋根の広い景色が得られ、特に夕日の時間が心地よいです。\n\n低予算のゲストハウスは、湖の少し裏の通りに集まり、レストラン、寺院、駅へ歩いて行けます。',
      },
      {
        title: 'キャンディでの食事',
        body: 'キャンディには、国内で最高のライスカレーのビュッフェがあり、20品以上の小皿を一度に出す中央の厨房を中心にしていることが多く、スリランカの野菜と豆の料理の幅を知るのに最適です。街の規模のおかげで、変化を求める旅行者に向けた、インド、中華、西洋の選択肢もほどよく揃います。\n\n湖から少し歩くと、熱い鉄板で注文ごとに作るコットゥ・ロティを出す、素朴な地元のカフェがいくつかあり、味と同じくらいその見せ方を、一度は試す価値があります。',
      },
    ],
    faq: [
      {
        q: 'キャンディには、どのくらい滞在すべきですか？',
        a: '丸1日あれば、仏歯寺、植物園、夕方の湖の散歩を楽に回れます。2日あれば、キャンディ舞踊のショーと周囲の丘の時間も加えて、ゆったり過ごせます。',
      },
      {
        q: '仏歯寺を訪れるとき、どんな服装がよいですか？',
        a: '肩と膝を隠す控えめな服装で、寺院の内部の区域に入る前に靴を脱いでください。服装が足りない方向けに、入口近くでサロンとショールが売られています。',
      },
      {
        q: 'キャンディのエサラ・ペラヘラ祭は、いつですか？',
        a: '7月または8月の10夜にわたり、太陰暦に合わせて毎年少し変わるため、優先する場合は、予約前に最新の日程を確認してください。宿泊は、かなり前から満室になります。',
      },
      {
        q: 'キャンディは、高原地帯を巡る拠点に向いていますか？',
        a: 'はい。キャンディは、エッラとヌワラエリヤへの景色のよい高原地帯の鉄道の北の端にあり、文化三角地帯と高原のほぼ中間に位置するため、複数日の旅程の実用的な拠点です。',
      },
      {
        q: 'ピンナワラの象の孤児院は、訪れる価値がありますか？',
        a: '意見が分かれます。ピンナワラは、キャンディから便利で行きやすいですが、多くの個人旅行者は、より自然に近い体験として、ミンネリヤ、カウドゥッラ、ウダワラウェ国立公園での野生のゾウを好むようになっています。',
      },
      {
        q: 'キャンディでおすすめの過ごし方は何ですか？',
        a: '仏歯寺を訪ね、キャンディ湖を歩き、ペラデニヤの王立植物園を見て、夕方にキャンディ舞踊のショーを観ます。キャンディからは、景色のよい列車または専用車で、エッラへ続けられます。',
      },
      {
        q: 'キャンディは、コロンボからどのくらいですか？',
        a: '交通状況によりますが、道路で約3時間から4時間です。多くの貸切ツアーは、約2時間北の文化三角地帯の後に、キャンディへ着きます。',
      },
    ],
    ctaTitle: 'キャンディの貸切ツアーを直接予約',
    ctaBody: '複数日の貸切ツアーはすべてキャンディを通り、仏歯寺の儀式と王立植物園に合わせて、ドライバーガイドが交通と段取りを担当します。現地チームに直接ご予約ください。',
    ctaLabel: '無料でお見積もり',
    relatedTours: [
      { pageId: 'kandyDay', label: 'キャンディ日帰りツアー' },
      { pageId: 'tour2ek', label: '2日間のエッラとキャンディのツアー' },
      { pageId: 'tour7', label: '7日間のスリランカ貸切ツアー' },
      { pageId: 'tours', label: 'スリランカ貸切ツアーの全プラン' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: 'シーギリヤ' },
      { pageId: 'destDambulla', label: 'ダンブッラ' },
    ],
    relatedGuides: [
      { pageId: 'guideTeaCountry', label: 'スリランカの紅茶の産地ガイド' },
      { pageId: 'guideBestTime', label: 'スリランカを訪れるのに最適な時期' },
    ],
  },
  zh: {
    h1: '斯里蘭卡康提：佛牙寺與康提湖',
    lead: '康提佛牙寺（斯里達拉達馬里加瓦）是斯里蘭卡的精神中心：一座位於湖畔的聖殿，供奉佛教最神聖的聖物之一，四周環繞著山丘、植物園與遠處的茶園。',
    heroAlt: '倒映在康提湖中的佛牙寺',
    sections: [
      {
        title: '最後一個獨立王國',
        body:
          '康提在16世紀成為斯里蘭卡中部王國的首都，憑藉地形與策略，抵擋葡萄牙與荷蘭的入侵超過250年，比其他任何地方勢力都久。它最終在1815年落入英國手中，結束了近2,400年不間斷的斯里蘭卡君主制。\n\n這個較晚的淪陷，讓康提的皇家建築、宮廷儀式與寺廟傳統大致完整地保存到現代，使這座城市與殖民前的過往保持著島上其他地方很難找到的延續性。',
      },
      {
        title: '佛牙寺的所在地',
        body:
          '斯里達拉達馬里加瓦供奉著佛教徒相信是佛陀的牙齒舍利，於4世紀傳入斯里蘭卡，並在王國遷都至此時移往康提。舍利本身很少展示，但每天兩次的擊鼓儀式與絡繹不絕的信徒，已是造訪的充分理由。\n\n每年8月，埃薩拉大遊行會讓一個複製的聖匣由裝飾華麗的大象載著，在街頭遊行，伴隨火舞者、鼓手與穿著全套服裝的康提舞者。這是亞洲最盛大的宗教遊行之一，如果日期吻合，值得專程安排行程。',
      },
      {
        title: '在康提可以做什麼',
        body:
          '除了佛牙寺，離市中心短程車程的佩拉德尼亞皇家植物園，擁有亞洲最優美的蘭花收藏之一，以及由王室與來訪國家元首種植的高聳棕櫚大道。黃昏時沿康提湖散步，頭頂有成群果蝠飛過，是多數遊客低估的簡單免費樂趣。\n\n晚上觀賞康提舞蹈表演，其擊鼓、踩火與源自驅魔儀式傳統的雜技面具舞都值得一看。它可以為參觀寺廟之前或之後提供有用的背景，湖上方附近的山丘也有安靜的觀景點，可俯瞰整座城市。',
      },
      {
        title: '參觀實用提醒',
        body:
          '參觀佛牙寺請穿著端莊：遮蓋肩膀與膝蓋、在入口處脫鞋，並做好在部分區域赤腳行走的準備。如果想聽鼓手演奏，值得配合儀式時間安排參觀（大約早上5:30至6:45、9:30至11:00，以及晚上6:30至8:00）。\n\n康提的交通可能密集而緩慢，尤其是尖峰時段的湖邊一帶，所以如果您自行移動，請在活動之間預留額外時間，而不要把行程排得太緊。',
      },
      {
        title: '康提的天氣',
        body:
          '康提海拔約500公尺，明顯比海岸涼爽，但比艾拉或努沃勒埃利耶更溫暖、霧氣更少，適合全年散步。較潮濕的月份大約在10月至11月，以及4月至5月，與島上兩個季風系統在中部高地重疊有關。\n\n1月至3月通常是最穩定乾燥、晴朗的觀光條件，也最適合傍晚的湖邊散步。',
      },
      {
        title: '值得搭配的附近景點',
        body:
          '錫吉里耶與丹布勒都在北方約1.5至2小時車程，使康提成為文化三角區與高地之間自然的過夜停留點。約45分鐘車程外的品納瓦拉大象孤兒院是熱門的半日加碼景點，不過自助旅行者越來越偏好烏達瓦拉韋或明尼里亞附近更貼近自然的大象體驗。\n\n艾拉與茶鄉在東南方，陸路或風景火車約兩至三小時，使康提成為高地鐵路之旅的經典起點。',
      },
      {
        title: '住在康提哪裡',
        body:
          '湖畔飯店讓您可以步行到佛牙寺與傍晚湖邊散步，通常是短期停留最方便的據點。鎮上方山坡上的住宿，用一點便利換取湖面與屋頂的遼闊景色，在日落時特別宜人。\n\n預算有限的民宿集中在湖後方的街道，步行即可到餐廳、寺廟與火車站。',
      },
      {
        title: '在康提用餐',
        body:
          '康提有全國最好的幾家飯咖哩自助餐，往往以中央廚房一次供應二十道以上的小菜為核心，是認識斯里蘭卡蔬菜與扁豆烹飪多樣性的絕佳入門。這座城市的規模也能支撐相當多的印度、中式與西式選擇，供想要變化的旅客選擇。\n\n離湖邊短程步行，有幾家簡單的當地咖啡館，在熱鐵板上現做庫圖羅提，值得至少嘗試一次，不僅為了美味，也為了現場烹煮的看頭。',
      },
    ],
    faq: [
      {
        q: '應該在康提待多久？',
        a: '一整天可以輕鬆涵蓋佛牙寺、植物園與傍晚的湖邊散步；兩天則能以較悠閒的步調，加上康提舞蹈表演與周圍山丘。',
      },
      {
        q: '參觀佛牙寺應該穿什麼？',
        a: '請穿著遮蓋肩膀與膝蓋的端莊衣物，並在進入寺廟內殿區域前脫鞋。入口附近有販售紗龍與披肩，供穿著不夠得體的訪客使用。',
      },
      {
        q: '康提的埃薩拉大遊行是什麼時候？',
        a: '在7月或8月持續十個夜晚，依據陰曆而定，每年略有不同，所以若這是您的優先事項，預訂前請確認當年日期，因為住宿會提早很久就訂滿。',
      },
      {
        q: '康提適合作為探索高地的據點嗎？',
        a: '適合。康提位於前往艾拉與努沃勒埃利耶的風景高地鐵路北端，與文化三角區和高地的距離大致相等，是多日行程中實用的樞紐。',
      },
      {
        q: '品納瓦拉大象孤兒院值得去嗎？',
        a: '看法不一。品納瓦拉從康提出發方便又容易抵達，但許多自助旅行者現在更偏好在明尼里亞、考杜拉或烏達瓦拉韋國家公園看野生大象，體驗更貼近自然。',
      },
      {
        q: '康提最值得做的事有哪些？',
        a: '參觀佛牙寺、環繞康提湖散步、參觀佩拉德尼亞皇家植物園，並在晚上欣賞康提舞蹈表演。從康提出發，可以搭風景火車或專屬汽車繼續前往艾拉。',
      },
      {
        q: '康提離可倫坡多遠？',
        a: '陸路約3至4小時，視交通而定。許多專屬行程是在文化三角區之後前往康提，文化三角區在北方約2小時車程。',
      },
    ],
    ctaTitle: '直接預訂您的康提專屬行程',
    ctaBody: '我們每一條多日專屬行程都會經過康提，並配合佛牙寺儀式與皇家植物園的時間，由您的司機兼導遊處理交通與後勤。直接向我們的當地團隊預訂。',
    ctaLabel: '免費報價',
    relatedTours: [
      { pageId: 'kandyDay', label: '康提一日遊' },
      { pageId: 'tour2ek', label: '2天艾拉與康提行程' },
      { pageId: 'tour7', label: '7天斯里蘭卡專屬包車之旅' },
      { pageId: 'tours', label: '所有斯里蘭卡專屬包車行程方案' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: '錫吉里耶' },
      { pageId: 'destDambulla', label: '丹布勒' },
    ],
    relatedGuides: [
      { pageId: 'guideTeaCountry', label: '斯里蘭卡茶鄉指南' },
      { pageId: 'guideBestTime', label: '斯里蘭卡最佳造訪時間' },
    ],
  },
};
