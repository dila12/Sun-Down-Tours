import type { ArticleContent } from '../articles/types';

/**
 * Sri Lanka food guide (pageId: guideFood).
 * English is the full BaseArticle; other locales overlay text by index.
 */
export const FOOD_GUIDE: ArticleContent = {
  en: {
    h1: 'Sri Lanka Food Tours and What to Eat on a Private Holiday',
    lead: 'Sri Lankan cuisine is built around rice, coconut, spice and the sea, from a simple rice and curry lunch to late night kottu on a Colombo street corner. Knowing a few dishes, how heat is handled and where hygiene matters most helps you eat confidently without missing the island’s best flavours.',
    heroImage: 'assets/img/5daysTours/9.webp',
    heroAlt: 'Colourful Sri Lankan rice and curry spread with sambols and side dishes',
    sections: [
      {
        id: 'riceAndCurry',
        title: 'Rice and curry: the meal that defines the island',
        body: 'The everyday Sri Lankan meal is a mound of rice surrounded by several curries (dhal, jackfruit, beetroot, fish or chicken) plus sambols, papadam and sometimes a mallung of lightly stir fried greens. Portions are generous and meant to be shared; a “rice and curry” lunch at a local restaurant or guesthouse is often the best value and most authentic introduction.\n\nCurries vary sharply by region: coconut milk is heavier in the south, while the hill country and Kandy area lean toward drier, spicier preparations. Ask for a “small portion” if you want to sample without over ordering, and expect the table to refill rice once without charge at many family run places.',
      },
      {
        id: 'hoppersAndShortEats',
        title: 'Hoppers, string hoppers and short eats',
        body: 'Appa (hoppers) are bowl shaped pancakes made from fermented rice batter, crisp at the edges and soft in the centre; egg hoppers add a runny yolk at the bottom and are a classic breakfast or light dinner. String hoppers, steamed nests of rice noodles, arrive with a mild coconut sambol and curry, especially popular in the morning.\n\nShort eats are the island’s answer to snacks: vegetable roti, fish buns (maalu paan), cutlets and vada sold from glass cases at bakeries and train stations. They are inexpensive and filling, though quality varies, so look for busy counters with high turnover rather than items sitting for hours.',
      },
      {
        id: 'kottuAndStreetFood',
        title: 'Kottu, roti and street food rhythm',
        body: 'Kottu roti is Sri Lanka’s signature street dish: chopped godamba roti tossed on a hot griddle with vegetables, egg, chicken or cheese, rhythmically shredded with metal blades, and you will hear it before you see it. It is best eaten fresh, late afternoon through evening, at dedicated kottu shops rather than generic tourist buffets.\n\nOther street staples include isso wade (lentil fritters topped with prawns), achcharu (pickled fruit) and corn roasted over charcoal. Hygiene improves when you choose stalls with a steady queue of locals, visible cooking and food prepared to order rather than pre plated in the heat.',
      },
      {
        id: 'coastalSeafood',
        title: 'Seafood on the coasts: Galle, Mirissa and beyond',
        body: 'The south and west coasts excel at fresh fish, prawns, crab and lobster, often simply grilled with lime, chilli and garlic butter at beachside shacks in Unawatuna, Mirissa and Tangalle. Galle Fort’s restaurants blend Sri Lankan spice with international technique; prices rise inside the fort walls but quality is generally reliable.\n\nAlways confirm whether seafood is priced per kilo or per portion before ordering whole fish or crab, a common source of bill shock. Lagoon crab from Negombo and jumbo prawns from the east coast are seasonal highlights worth asking your driver about when dates align.',
      },
      {
        id: 'spiceVegetarian',
        title: 'Spice levels, vegetarian eating and allergies',
        body: 'Sri Lankan food can be fiercely hot, but heat is usually layered through sambols and curries rather than hidden everywhere, so you can ask for “less chilli” (podi miris) or eat around the sambol. Coconut milk often softens spice in southern curries; hill country versions may feel sharper.\n\nVegetarian and vegan options are widespread thanks to Buddhist traditions: dhal, jackfruit curry, gotu kola mallung and vegetable roti are reliably meat free. Temple towns and Ayurveda retreats often serve fully vegetarian meals. Nut allergies are less commonly accommodated in kitchens, so mention them clearly, and carry medication if severe.',
      },
      {
        id: 'drinksAndHygiene',
        title: 'What to drink and practical hygiene tips',
        body: 'King coconut (thambili) sold from roadside stalls is a safe, refreshing choice when the vendor cuts it fresh in front of you. Ceylon tea needs no introduction: drink it plain, with milk or as iced tea in the heat. Lion beer and arrack (coconut spirit) are local staples; bottled water should be your default for drinking and brushing teeth outside upscale hotels.\n\nSpice gardens show real Ceylon cinnamon growing on the plant.\n\nEat cooked food hot where possible, peel fruit yourself and use hand sanitiser before short eats. Upscale hotels and established restaurants in tourist towns generally meet international hygiene standards; on long driving days, your chauffeur guide often knows dependable lunch stops that balance authenticity with cleanliness.',
      },
    ],
    faq: [
      {
        q: 'Is street food safe to eat in Sri Lanka?',
        a: 'Often yes, if you choose busy stalls with high turnover, food cooked to order and sealed bottled drinks. Avoid pre cut fruit sitting in the sun and unrefrigerated seafood. Many travellers mix street snacks with sit down rice and curry lunches at reputable local restaurants.',
      },
      {
        q: 'How spicy is Sri Lankan food for Western visitors?',
        a: 'It can be very hot, especially sambols and certain fish curries, but restaurants can usually reduce chilli on request. Coconut based curries in the south tend to be milder; start with dhal and vegetable curries if you are sensitive to heat.',
      },
      {
        q: 'Can vegetarians eat well in Sri Lanka?',
        a: 'Yes, Buddhist dining culture means most kitchens offer multiple vegetable curries, dhal, hoppers and roti without meat. Confirm that dishes are cooked without fish or shrimp paste (Maldive fish) if you are strictly vegetarian.',
      },
      {
        q: 'What should I definitely try on a first visit?',
        a: 'A full rice and curry lunch, egg hopper with sambol, kottu roti after dark and fresh grilled fish on the south coast cover the essentials. Add a king coconut and a cup of Ceylon tea at a plantation stop in the hill country.',
      },
      {
        q: 'Is tap water safe in Sri Lanka?',
        a: 'No. Stick to sealed bottled or filtered water for drinking and tooth brushing outside trusted hotels. Ice in established restaurants and hotels is usually fine; be cautious with ice from unknown street vendors.',
      },
      {
        q: 'What Sri Lankan food should I try first?',
        a: 'Start with rice and curry, then try hoppers, kottu roti and short eats. Your chauffeur guide can suggest trusted local lunch stops along your route.',
      },
      {
        q: 'Can you include food experiences in a private Sri Lanka tour?',
        a: 'Yes. We add cooking classes, spice garden visits and trusted local lunch stops to your route on request. You book directly with our local team and get a free quote.',
      },
    ],
    ctaTitle: 'Taste the island on a private round tour',
    ctaBody: 'Our chauffeur guided itineraries build in trusted local lunch stops, coastal seafood evenings and hill country tea breaks. Tell us your dietary preferences when you request a quote. Book direct with our local team: free quote, English speaking chauffeur guide, no middlemen.',
    ctaLabel: 'Get a free quote',
    relatedTours: [
      { pageId: 'tour5', label: '5 Day Sri Lanka Tour' },
      { pageId: 'tour7', label: '7 Day Sri Lanka Private Tour' },
      { pageId: 'tour8', label: '8 Day Sri Lanka Tour' },
      { pageId: 'tours', label: 'All Sri Lanka private tour packages' },
    ],
    relatedDestinations: [
      { pageId: 'destGalle', label: 'Galle' },
      { pageId: 'destKandy', label: 'Kandy' },
      { pageId: 'destElla', label: 'Ella' },
    ],
    relatedGuides: [
      { pageId: 'guideBudget', label: 'Sri Lanka Budget Travel Guide' },
      { pageId: 'guideBeaches', label: 'Sri Lanka Beaches Guide' },
      { pageId: 'guidePacking', label: 'Sri Lanka Packing Guide' },
    ],
  },

  de: {
    h1: 'Sri Lanka Essen: Küche, Spezialitäten und Genuss auf einer privaten Reise',
    lead: 'Die Küche Sri Lankas dreht sich um Reis, Kokos, Gewürze und das Meer, vom einfachen Mittagessen mit Reis und Curry bis zum späten Kottu an einer Straßenecke in Colombo. Wer ein paar Gerichte kennt, weiß, wie mit Schärfe umgegangen wird und wo Hygiene am wichtigsten ist, isst mit gutem Gefühl und verpasst nichts von den besten Aromen der Insel.',
    heroAlt: 'Reis und Curry mit Beilagen auf einer Rundreise durch Sri Lanka',
    sections: [
      {
        title: 'Reis und Curry: das Gericht, das die Insel prägt',
        body: 'Die Alltagsmahlzeit in Sri Lanka ist ein Berg Reis, umgeben von mehreren Currys (Dhal, Jackfrucht, Rote Bete, Fisch oder Huhn) sowie Sambols, Papadam und manchmal einem Mallung aus kurz gebratenem Blattgemüse. Die Portionen sind großzügig und zum Teilen gedacht. Ein Mittagessen mit Reis und Curry in einem lokalen Restaurant oder Gästehaus ist oft der günstigste und ehrlichste Einstieg.\n\nDie Currys unterscheiden sich stark nach Region. Im Süden ist die Kokosmilch kräftiger, im Hochland und rund um Kandy sind sie trockener und schärfer. Bitten Sie um eine „kleine Portion“, wenn Sie nur probieren wollen, ohne zu viel zu bestellen. In vielen Familienbetrieben wird der Reis einmal kostenlos nachgefüllt.',
      },
      {
        title: 'Hoppers, String Hoppers und Short Eats',
        body: 'Appa (Hoppers) sind schalenförmige Pfannkuchen aus fermentiertem Reisteig, am Rand knusprig und in der Mitte weich. Egg Hoppers haben unten ein weiches Eigelb und sind ein klassisches Frühstück oder leichtes Abendessen. String Hoppers, gedämpfte Nester aus Reisnudeln, kommen mit milder Kokos Sambol und Curry auf den Tisch, besonders beliebt am Morgen.\n\nShort Eats sind Sri Lankas Antwort auf den Snack: Gemüse Roti, Fischbrötchen (Maalu Paan), Cutlets und Vada aus Glasvitrinen in Bäckereien und an Bahnhöfen. Sie sind günstig und sättigend. Die Qualität schwankt aber, achten Sie daher auf Theken mit viel Betrieb und nicht auf Ware, die stundenlang liegt.',
      },
      {
        title: 'Kottu, Roti und Straßenessen im Takt',
        body: 'Kottu Roti ist das Markenzeichen unter den Straßengerichten Sri Lankas: gehacktes Godamba Roti, auf heißer Platte mit Gemüse, Ei, Huhn oder Käse gewendet und im Rhythmus mit Metallklingen zerkleinert. Man hört es, bevor man es sieht. Am besten frisch gegessen, vom späten Nachmittag bis in den Abend, in echten Kottu Läden und nicht an allgemeinen Touristenbuffets.\n\nWeitere Klassiker der Straße sind Isso Wade (Linsenkrapfen mit Garnelen), Achcharu (eingelegte Früchte) und über Holzkohle gerösteter Mais. Hygiene stimmt eher, wenn Sie Stände mit stetigem Strom an Einheimischen wählen, sichtbarem Kochen und Essen, das frisch zubereitet wird und nicht vorgefertigt in der Hitze steht.',
      },
      {
        title: 'Meeresfrüchte an den Küsten: Galle, Mirissa und mehr',
        body: 'Die Süd und Westküste punkten mit frischem Fisch, Garnelen, Krabben und Hummer, oft einfach gegrillt mit Limette, Chili und Knoblauchbutter in Strandhütten in Unawatuna, Mirissa und Tangalle. Die Restaurants im Galle Fort verbinden die Gewürze Sri Lankas mit internationaler Technik. Innerhalb der Fortmauern sind die Preise höher, die Qualität ist aber meist verlässlich.\n\nKlären Sie vor dem Bestellen eines ganzen Fisches oder einer Krabbe immer, ob nach Kilo oder pro Portion abgerechnet wird, eine häufige Quelle für Rechnungsschocks. Lagunenkrabben aus Negombo und große Garnelen von der Ostküste sind saisonale Höhepunkte, nach denen Sie Ihren Fahrer fragen können, wenn die Reisedaten passen.',
      },
      {
        title: 'Schärfe, vegetarisch essen und Allergien',
        body: 'Das Essen in Sri Lanka kann sehr scharf sein. Die Schärfe steckt aber meist in Sambols und Currys und nicht überall versteckt. Sie können daher um „weniger Chili“ (podi miris) bitten oder um die Sambol herumessen. Kokosmilch mildert die Schärfe in den Currys des Südens, im Hochland können sie schärfer wirken.\n\nVegetarische und vegane Gerichte sind dank der buddhistischen Tradition weit verbreitet: Dhal, Jackfruchtcurry, Gotu Kola Mallung und Gemüse Roti sind verlässlich fleischfrei. Tempelstädte und Ayurveda Retreats servieren oft rein vegetarische Mahlzeiten. Auf Nussallergien sind Küchen seltener eingestellt, erwähnen Sie sie daher deutlich und tragen Sie bei schweren Allergien Medikamente bei sich.',
      },
      {
        title: 'Was Sie trinken sollten und praktische Hygienetipps',
        body: 'Königskokosnuss (Thambili) vom Straßenstand ist eine sichere, erfrischende Wahl, wenn der Verkäufer sie vor Ihren Augen frisch aufschlägt. Ceylon Tee braucht keine Vorstellung: Trinken Sie ihn pur, mit Milch oder als Eistee in der Hitze. Lion Bier und Arrak (Kokosschnaps) sind lokale Klassiker. Außerhalb gehobener Hotels sollte abgefülltes Wasser Ihre Standardwahl zum Trinken und Zähneputzen sein.\n\nIn Gewürzgärten sehen Sie echten Ceylon Zimt an der Pflanze wachsen.\n\nEssen Sie Gekochtes möglichst heiß, schälen Sie Obst selbst und desinfizieren Sie die Hände vor den Short Eats. Gehobene Hotels und etablierte Restaurants in Touristenorten erfüllen in der Regel internationale Hygienestandards. An langen Fahrtagen kennt Ihr Fahrer und Guide oft verlässliche Mittagsstopps, die Echtheit und Sauberkeit verbinden.',
      },
    ],
    faq: [
      {
        q: 'Ist Straßenessen in Sri Lanka sicher?',
        a: 'Oft ja, wenn Sie volle Stände mit hohem Umsatz wählen, Essen, das frisch zubereitet wird, und verschlossene Getränke. Meiden Sie vorgeschnittenes Obst in der Sonne und ungekühlte Meeresfrüchte. Viele Reisende mischen Straßensnacks mit Mittagessen aus Reis und Curry in verlässlichen lokalen Restaurants.',
      },
      {
        q: 'Wie scharf ist das Essen in Sri Lanka für Gäste aus Europa?',
        a: 'Es kann sehr scharf sein, vor allem Sambols und manche Fischcurrys. Restaurants reduzieren das Chili aber meist auf Wunsch. Currys auf Kokosbasis im Süden sind eher milder. Beginnen Sie mit Dhal und Gemüsecurrys, wenn Sie empfindlich auf Schärfe sind.',
      },
      {
        q: 'Können sich Vegetarier in Sri Lanka gut ernähren?',
        a: 'Ja. Dank der buddhistischen Esskultur bieten die meisten Küchen mehrere Gemüsecurrys, Dhal, Hoppers und Roti ohne Fleisch. Klären Sie bei strikt vegetarischer Ernährung, dass die Gerichte ohne Fisch oder Garnelenpaste (Maldive Fisch) gekocht werden.',
      },
      {
        q: 'Was sollte ich bei meinem ersten Besuch unbedingt probieren?',
        a: 'Ein volles Mittagessen mit Reis und Curry, Egg Hopper mit Sambol, Kottu Roti nach Einbruch der Dunkelheit und frisch gegrillter Fisch an der Südküste decken das Wichtigste ab. Dazu eine Königskokosnuss und eine Tasse Ceylon Tee an einem Plantagenstopp im Hochland.',
      },
      {
        q: 'Ist Leitungswasser in Sri Lanka sicher?',
        a: 'Nein. Trinken und putzen Sie die Zähne außerhalb vertrauenswürdiger Hotels nur mit verschlossenem oder gefiltertem Wasser. Eis in etablierten Restaurants und Hotels ist meist in Ordnung, bei Eis von unbekannten Straßenverkäufern ist Vorsicht angebracht.',
      },
      {
        q: 'Welche Gerichte aus Sri Lanka sollte ich zuerst probieren?',
        a: 'Beginnen Sie mit Reis und Curry, probieren Sie dann Hoppers, Kottu Roti und Short Eats. Ihr Fahrer und Guide empfiehlt gern vertrauenswürdige Mittagsstopps entlang der Route.',
      },
      {
        q: 'Kann ich Genusserlebnisse in eine private Rundreise einbauen?',
        a: 'Ja. Auf Wunsch ergänzen wir Kochkurse, Besuche in Gewürzgärten und verlässliche lokale Mittagsstopps in Ihrer Route. Sie buchen direkt bei unserem lokalen Team und erhalten ein kostenloses Angebot.',
      },
    ],
    ctaTitle: 'Die Insel auf einer privaten Rundreise schmecken',
    ctaBody: 'Unsere Routen mit Fahrer und Guide enthalten verlässliche lokale Mittagsstopps, Meeresfrüchteabende an der Küste und Teepausen im Hochland. Nennen Sie uns bei der Anfrage Ihre Ernährungswünsche. Buchen Sie direkt bei unserem lokalen Team: kostenloses Angebot, Fahrer und Guide in einem, keine Zwischenhändler.',
    ctaLabel: 'Kostenloses Angebot anfordern',
    relatedTours: [
      { pageId: 'tour5', label: '5 Tage Sri Lanka Rundreise' },
      { pageId: 'tour7', label: '7 Tage Sri Lanka Rundreise' },
      { pageId: 'tour8', label: '8 Tage Sri Lanka Privatreise' },
      { pageId: 'tours', label: 'Alle privaten Sri Lanka Rundreisen' },
    ],
    relatedDestinations: [
      { pageId: 'destGalle', label: 'Galle' },
      { pageId: 'destKandy', label: 'Kandy' },
      { pageId: 'destElla', label: 'Ella' },
    ],
    relatedGuides: [
      { pageId: 'guideBudget', label: 'Sri Lanka Reisekosten und Budget' },
      { pageId: 'guideBeaches', label: 'Strände nach Jahreszeit' },
      { pageId: 'guidePacking', label: 'Sri Lanka Packliste' },
    ],
  },

  fr: {
    h1: 'Cuisine du Sri Lanka : que manger pendant un voyage privé',
    lead: 'La cuisine srilankaise repose sur le riz, la noix de coco, les épices et la mer, du simple déjeuner riz et curry au kottu de fin de soirée dans un coin de rue de Colombo. Connaître quelques plats, la gestion du piment et les endroits où l’hygiène compte le plus vous aide à manger en confiance sans passer à côté des meilleures saveurs de l’île.',
    heroAlt: 'Repas traditionnel de riz et curry servi au Sri Lanka avec plusieurs currys et sambols',
    sections: [
      {
        title: 'Riz et curry : le repas qui définit l’île',
        body: 'Le repas quotidien srilankais est un monticule de riz entouré de plusieurs currys (dhal, jacquier, betterave, poisson ou poulet), avec des sambols, du papadam et parfois un mallung de légumes verts sautés légèrement. Les portions sont généreuses et faites pour être partagées. Un déjeuner « riz et curry » dans un restaurant local ou une maison d’hôtes est souvent la meilleure affaire et l’introduction la plus authentique.\n\nLes currys varient fortement selon la région : le lait de coco est plus présent dans le sud, tandis que les hautes terres et la région de Kandy penchent vers des préparations plus sèches et plus épicées. Demandez une « petite portion » si vous voulez goûter sans trop commander, et attendez vous à ce que le riz soit resservi une fois sans supplément dans de nombreux établissements familiaux.',
      },
      {
        title: 'Hoppers, string hoppers et petites bouchées',
        body: 'Les appa (hoppers) sont des crêpes en forme de bol faites d’une pâte de riz fermentée, croustillantes sur les bords et moelleuses au centre. Les egg hoppers ajoutent un jaune coulant au fond et sont un classique du petit déjeuner ou du dîner léger. Les string hoppers, nids de vermicelles de riz cuits à la vapeur, arrivent avec un sambol de coco doux et un curry, surtout appréciés le matin.\n\nLes « short eats » sont la réponse de l’île au grignotage : roti aux légumes, petits pains au poisson (maalu paan), croquettes et vada vendus dans des vitrines de boulangeries et de gares. Ils sont bon marché et nourrissants, mais la qualité varie : choisissez les comptoirs animés où la rotation est rapide plutôt que des produits restés des heures à l’air.',
      },
      {
        title: 'Kottu, roti et rythme de la cuisine de rue',
        body: 'Le kottu roti est le plat de rue emblématique du Sri Lanka : du roti godamba haché et sauté sur une plaque chaude avec des légumes, de l’œuf, du poulet ou du fromage, tranché en rythme avec des lames métalliques. Vous l’entendez avant de le voir. Il se mange frais, de la fin d’après midi à la soirée, dans de vrais restaurants de kottu plutôt que dans des buffets touristiques génériques.\n\nParmi les autres classiques de rue : l’isso wade (beignets de lentilles garnis de crevettes), l’achcharu (fruits marinés) et le maïs grillé au charbon. L’hygiène est meilleure quand vous choisissez des stands avec une file régulière d’habitants, une cuisson visible et des plats préparés à la commande plutôt que dressés d’avance à la chaleur.',
      },
      {
        title: 'Fruits de mer sur la côte : Galle, Mirissa et au delà',
        body: 'Les côtes sud et ouest excellent pour le poisson frais, les crevettes, le crabe et le homard, souvent simplement grillés avec citron vert, piment et beurre à l’ail dans des paillotes de plage à Unawatuna, Mirissa et Tangalle. Les restaurants de Galle Fort mêlent épices srilankaises et technique internationale. Les prix montent à l’intérieur des remparts, mais la qualité est généralement fiable.\n\nVérifiez toujours si les fruits de mer sont facturés au kilo ou à la portion avant de commander un poisson entier ou un crabe : c’est une source fréquente de mauvaise surprise à l’addition. Le crabe de lagune de Negombo et les grosses crevettes de la côte est sont des spécialités de saison à demander à votre chauffeur quand vos dates s’y prêtent.',
      },
      {
        title: 'Niveau de piment, repas végétariens et allergies',
        body: 'La cuisine srilankaise peut être très pimentée, mais la chaleur est en général répartie dans les sambols et les currys plutôt que cachée partout : vous pouvez demander « moins de piment » (podi miris) ou éviter le sambol. Le lait de coco adoucit souvent les currys du sud, alors que les versions des hautes terres peuvent paraître plus vives.\n\nLes options végétariennes et véganes sont courantes grâce aux traditions bouddhistes : dhal, curry de jacquier, mallung de gotu kola et roti aux légumes sont fiablement sans viande. Les villes de temples et les retraites ayurvédiques servent souvent des repas entièrement végétariens. Les allergies aux fruits à coque sont moins souvent prises en compte en cuisine : signalez les clairement et emportez vos médicaments en cas d’allergie sévère.',
      },
      {
        title: 'Que boire et conseils d’hygiène pratiques',
        body: 'La noix de coco king coconut (thambili) vendue sur les stands au bord de la route est un choix sûr et rafraîchissant quand le vendeur la coupe devant vous. Le thé de Ceylan n’a pas besoin d’être présenté : buvez le nature, avec du lait ou en thé glacé quand il fait chaud. La bière Lion et l’arak (alcool de coco) sont des classiques locaux. L’eau en bouteille doit être votre choix par défaut pour boire et vous brosser les dents en dehors des hôtels haut de gamme.\n\nLes jardins d’épices montrent la vraie cannelle de Ceylan en train de pousser.\n\nMangez chaud quand c’est possible, épluchez vous même les fruits et utilisez du gel hydroalcoolique avant les short eats. Les hôtels haut de gamme et les restaurants établis des villes touristiques respectent en général les normes internationales d’hygiène. Lors des longues journées de route, votre chauffeur guide connaît souvent des étapes déjeuner fiables qui concilient authenticité et propreté.',
      },
    ],
    faq: [
      {
        q: 'La cuisine de rue est elle sûre au Sri Lanka ?',
        a: 'Souvent oui, si vous choisissez des stands animés avec une forte rotation, des plats cuits à la commande et des boissons en bouteille fermée. Évitez les fruits déjà découpés laissés au soleil et les fruits de mer non réfrigérés. Beaucoup de voyageurs alternent snacks de rue et déjeuners riz et curry assis dans de bons restaurants locaux.',
      },
      {
        q: 'Quel est le niveau de piment de la cuisine srilankaise pour les visiteurs occidentaux ?',
        a: 'Il peut être très élevé, surtout dans les sambols et certains currys de poisson, mais les restaurants peuvent généralement réduire le piment sur demande. Les currys à base de coco du sud sont plus doux : commencez par le dhal et les currys de légumes si vous supportez mal le piment.',
      },
      {
        q: 'Les végétariens mangent ils bien au Sri Lanka ?',
        a: 'Oui, la culture culinaire bouddhiste fait que la plupart des cuisines proposent plusieurs currys de légumes, du dhal, des hoppers et du roti sans viande. Vérifiez que les plats sont cuisinés sans poisson ni pâte de crevettes (Maldive fish) si vous êtes strictement végétarien.',
      },
      {
        q: 'Que goûter absolument lors d’une première visite ?',
        a: 'Un vrai déjeuner riz et curry, un egg hopper avec sambol, un kottu roti après la tombée de la nuit et du poisson grillé frais sur la côte sud couvrent l’essentiel. Ajoutez une noix de coco king coconut et une tasse de thé de Ceylan lors d’une halte en plantation dans les hautes terres.',
      },
      {
        q: 'L’eau du robinet est elle potable au Sri Lanka ?',
        a: 'Non. Buvez de l’eau en bouteille scellée ou filtrée, y compris pour vous brosser les dents, en dehors des hôtels de confiance. Les glaçons des restaurants et hôtels établis sont généralement corrects : méfiez vous de ceux des vendeurs de rue inconnus.',
      },
      {
        q: 'Par quel plat srilankais commencer ?',
        a: 'Commencez par le riz et curry, puis essayez les hoppers, le kottu roti et les short eats. Votre chauffeur guide peut vous conseiller des étapes déjeuner locales de confiance sur votre trajet.',
      },
      {
        q: 'Pouvez vous inclure des expériences culinaires dans un circuit privé au Sri Lanka ?',
        a: 'Oui. Nous ajoutons des cours de cuisine, des visites de jardins d’épices et des déjeuners locaux de confiance à votre itinéraire sur demande. Vous réservez en direct avec notre équipe locale et recevez un devis gratuit.',
      },
    ],
    ctaTitle: 'Goûtez l’île lors d’un circuit privé',
    ctaBody: 'Nos itinéraires avec chauffeur guide intègrent des déjeuners locaux de confiance, des soirées fruits de mer sur la côte et des pauses thé dans les hautes terres. Indiquez vos préférences alimentaires en demandant un devis. Réservez en direct avec notre équipe locale : devis gratuit, chauffeur guide anglophone, sans intermédiaire.',
    ctaLabel: 'Demander un devis gratuit',
    relatedTours: [
      { pageId: 'tour5', label: 'Circuit de 5 jours au Sri Lanka' },
      { pageId: 'tour7', label: 'Circuit de 7 jours au Sri Lanka' },
      { pageId: 'tour8', label: 'Circuit privé de 8 jours au Sri Lanka' },
      { pageId: 'tours', label: 'Tous nos circuits privés au Sri Lanka' },
    ],
    relatedDestinations: [
      { pageId: 'destGalle', label: 'Galle' },
      { pageId: 'destKandy', label: 'Kandy' },
      { pageId: 'destElla', label: 'Ella' },
    ],
    relatedGuides: [
      { pageId: 'guideBudget', label: 'Budget voyage au Sri Lanka' },
      { pageId: 'guideBeaches', label: 'Plages du Sri Lanka selon la saison' },
      { pageId: 'guidePacking', label: 'Que mettre dans sa valise pour le Sri Lanka' },
    ],
  },

  it: {
    h1: 'Cucina dello Sri Lanka: cosa mangiare durante una vacanza privata',
    lead: 'La cucina dello Sri Lanka si basa su riso, cocco, spezie e mare, dal semplice pranzo riso e curry al kottu a notte fonda in un angolo di strada di Colombo. Conoscere qualche piatto, come si gestisce il piccante e dove l’igiene conta di più vi aiuta a mangiare con fiducia senza perdere i sapori migliori dell’isola.',
    heroAlt: 'Pasto tradizionale riso e curry servito in Sri Lanka con diversi curry e sambol',
    sections: [
      {
        title: 'Riso e curry: il pasto che definisce l’isola',
        body: 'Il pasto quotidiano singalese è un monticello di riso circondato da più curry (dhal, giaca, barbabietola, pesce o pollo), con sambol, papadam e a volte un mallung di verdure saltate leggermente. Le porzioni sono abbondanti e pensate per essere condivise. Un pranzo “riso e curry” in un locale o in una guesthouse è spesso l’affare migliore e l’introduzione più autentica.\n\nI curry variano molto da regione a regione: il latte di cocco è più presente al sud, mentre gli altopiani e la zona di Kandy tendono a preparazioni più asciutte e piccanti. Chiedete una “porzione piccola” se volete assaggiare senza ordinare troppo, e aspettatevi che in molti locali a conduzione familiare il riso venga rabboccato una volta senza costi.',
      },
      {
        title: 'Hopper, string hopper e snack',
        body: 'Gli appa (hopper) sono frittelle a forma di ciotola fatte con pastella di riso fermentata, croccanti ai bordi e morbide al centro. Gli egg hopper aggiungono un tuorlo morbido sul fondo e sono un classico per colazione o cena leggera. Gli string hopper, nidi di vermicelli di riso cotti al vapore, arrivano con un sambol di cocco delicato e un curry, molto apprezzati al mattino.\n\nGli “short eats” sono la risposta dell’isola agli spuntini: roti alle verdure, panini al pesce (maalu paan), crocchette e vada venduti dalle vetrine di panifici e stazioni. Costano poco e saziano, ma la qualità varia: cercate banchi affollati con ricambio rapido invece di prodotti fermi da ore.',
      },
      {
        title: 'Kottu, roti e il ritmo del cibo di strada',
        body: 'Il kottu roti è il piatto di strada simbolo dello Sri Lanka: roti godamba tritato e saltato su una piastra rovente con verdure, uovo, pollo o formaggio, tagliato a ritmo con lame di metallo. Lo si sente prima di vederlo. Va mangiato fresco, dal tardo pomeriggio alla sera, in veri locali di kottu e non in buffet turistici generici.\n\nAltri classici di strada: isso wade (frittelle di lenticchie con gamberi), achcharu (frutta sottaceto) e mais arrostito sulla brace. L’igiene migliora quando scegliete banchi con una fila costante di abitanti del posto, cottura visibile e piatti preparati al momento invece che già impiattati al caldo.',
      },
      {
        title: 'Pesce sulle coste: Galle, Mirissa e oltre',
        body: 'Le coste sud e ovest eccellono per pesce fresco, gamberi, granchio e aragosta, spesso semplicemente grigliati con lime, peperoncino e burro all’aglio in chioschi sulla spiaggia a Unawatuna, Mirissa e Tangalle. I ristoranti di Galle Fort uniscono spezie singalesi e tecnica internazionale. I prezzi salgono dentro le mura, ma la qualità è in genere affidabile.\n\nVerificate sempre se il pesce è calcolato al chilo o a porzione prima di ordinare un pesce intero o un granchio: è una fonte frequente di sorprese sul conto. Il granchio di laguna di Negombo e i gamberoni della costa est sono specialità stagionali da chiedere al vostro autista quando le date coincidono.',
      },
      {
        title: 'Livello di piccante, cucina vegetariana e allergie',
        body: 'La cucina singalese può essere molto piccante, ma il calore è di solito distribuito tra sambol e curry e non nascosto ovunque: potete chiedere “meno peperoncino” (podi miris) o evitare il sambol. Il latte di cocco spesso addolcisce i curry del sud, mentre le versioni degli altopiani possono risultare più decise.\n\nLe opzioni vegetariane e vegane sono diffuse grazie alle tradizioni buddhiste: dhal, curry di giaca, mallung di gotu kola e roti alle verdure sono affidabilmente senza carne. Le città con templi e i ritiri ayurvedici servono spesso pasti interamente vegetariani. Le allergie alla frutta secca sono meno spesso gestite nelle cucine: segnalatele chiaramente e portate i farmaci in caso di allergia grave.',
      },
      {
        title: 'Cosa bere e consigli pratici di igiene',
        body: 'Il king coconut (thambili) venduto ai chioschi lungo la strada è una scelta sicura e rinfrescante quando il venditore lo taglia davanti a voi. Il tè di Ceylon non ha bisogno di presentazioni: bevetelo semplice, con latte o come tè freddo quando fa caldo. La birra Lion e l’arrack (distillato di cocco) sono classici locali. L’acqua in bottiglia dovrebbe essere la vostra scelta predefinita per bere e lavarvi i denti fuori dagli hotel di alto livello.\n\nI giardini delle spezie mostrano la vera cannella di Ceylon mentre cresce.\n\nMangiate caldo quando possibile, sbucciate voi stessi la frutta e usate gel igienizzante prima degli short eats. Hotel di alto livello e ristoranti affermati nelle località turistiche rispettano in genere gli standard internazionali di igiene. Nei lunghi giorni di strada, il vostro autista guida conosce spesso soste pranzo affidabili che uniscono autenticità e pulizia.',
      },
    ],
    faq: [
      {
        q: 'Il cibo di strada è sicuro in Sri Lanka?',
        a: 'Spesso sì, se scegliete banchi affollati con alto ricambio, piatti cucinati al momento e bevande in bottiglia sigillata. Evitate la frutta già tagliata lasciata al sole e il pesce non refrigerato. Molti viaggiatori alternano spuntini di strada e pranzi riso e curry seduti in buoni locali.',
      },
      {
        q: 'Quanto è piccante la cucina dello Sri Lanka per i visitatori occidentali?',
        a: 'Può essere molto piccante, soprattutto nei sambol e in certi curry di pesce, ma i ristoranti di solito possono ridurre il peperoncino su richiesta. I curry a base di cocco al sud sono più delicati: iniziate con dhal e curry di verdure se soffrite il piccante.',
      },
      {
        q: 'I vegetariani mangiano bene in Sri Lanka?',
        a: 'Sì, la cultura gastronomica buddhista fa sì che la maggior parte delle cucine offra diversi curry di verdure, dhal, hopper e roti senza carne. Verificate che i piatti siano cucinati senza pesce né pasta di gamberi (Maldive fish) se siete rigorosamente vegetariani.',
      },
      {
        q: 'Cosa assaggiare assolutamente alla prima visita?',
        a: 'Un vero pranzo riso e curry, un egg hopper con sambol, un kottu roti dopo il tramonto e pesce fresco grigliato sulla costa sud coprono l’essenziale. Aggiungete un king coconut e una tazza di tè di Ceylon in una sosta in piantagione negli altopiani.',
      },
      {
        q: 'L’acqua del rubinetto è potabile in Sri Lanka?',
        a: 'No. Bevete acqua in bottiglia sigillata o filtrata, anche per lavarvi i denti, fuori dagli hotel affidabili. Il ghiaccio di ristoranti e hotel affermati va in genere bene: diffidate di quello dei venditori ambulanti sconosciuti.',
      },
      {
        q: 'Da quale piatto dello Sri Lanka iniziare?',
        a: 'Iniziate con riso e curry, poi provate hopper, kottu roti e short eats. Il vostro autista guida può consigliarvi soste pranzo locali di fiducia lungo il percorso.',
      },
      {
        q: 'Potete includere esperienze gastronomiche in un tour privato in Sri Lanka?',
        a: 'Sì. Su richiesta aggiungiamo corsi di cucina, visite ai giardini delle spezie e pranzi locali di fiducia al vostro itinerario. Prenotate direttamente con il nostro team locale e ricevete un preventivo gratuito.',
      },
    ],
    ctaTitle: 'Assaggiate l’isola con un tour privato',
    ctaBody: 'I nostri itinerari con autista guida includono pranzi locali di fiducia, serate di pesce sulla costa e pause tè negli altopiani. Indicate le vostre preferenze alimentari quando richiedete il preventivo. Prenotate direttamente con il nostro team locale: preventivo gratuito, autista guida che parla inglese, nessun intermediario.',
    ctaLabel: 'Richiedi un preventivo gratuito',
    relatedTours: [
      { pageId: 'tour5', label: 'Tour di 5 giorni in Sri Lanka' },
      { pageId: 'tour7', label: 'Tour di 7 giorni in Sri Lanka' },
      { pageId: 'tour8', label: 'Tour privato di 8 giorni in Sri Lanka' },
      { pageId: 'tours', label: 'Tutti i tour privati in Sri Lanka' },
    ],
    relatedDestinations: [
      { pageId: 'destGalle', label: 'Galle' },
      { pageId: 'destKandy', label: 'Kandy' },
      { pageId: 'destElla', label: 'Ella' },
    ],
    relatedGuides: [
      { pageId: 'guideBudget', label: 'Budget per un viaggio in Sri Lanka' },
      { pageId: 'guideBeaches', label: 'Spiagge dello Sri Lanka per stagione' },
      { pageId: 'guidePacking', label: 'Cosa mettere in valigia per lo Sri Lanka' },
    ],
  },

  es: {
    h1: 'Gastronomía de Sri Lanka: qué comer en unas vacaciones privadas',
    lead: 'La cocina de Sri Lanka se basa en arroz, coco, especias y mar, desde el sencillo almuerzo de arroz con curry hasta el kottu a medianoche en una esquina de Colombo. Conocer algunos platos, cómo se gestiona el picante y dónde importa más la higiene te ayuda a comer con confianza sin perderte los mejores sabores de la isla.',
    heroAlt: 'Comida tradicional de arroz con curry servida en Sri Lanka con varios currys y sambol',
    sections: [
      {
        title: 'Arroz con curry: la comida que define la isla',
        body: 'La comida diaria cingalesa es un montículo de arroz rodeado de varios currys (dhal, yaca, remolacha, pescado o pollo), con sambol, papadam y a veces un mallung de verduras salteadas ligeramente. Las raciones son abundantes y pensadas para compartir. Un almuerzo de «arroz con curry» en un local o en una guesthouse suele ser el mejor trato y la introducción más auténtica.\n\nLos currys varían mucho de una región a otra: la leche de coco está más presente en el sur, mientras que las tierras altas y la zona de Kandy tienden a preparaciones más secas y picantes. Pide una «ración pequeña» si quieres probar sin pedir demasiado, y cuenta con que en muchos locales familiares el arroz se rellena una vez sin coste.',
      },
      {
        title: 'Hoppers, string hoppers y snacks',
        body: 'Los appa (hoppers) son tortitas en forma de cuenco hechas con masa fermentada de arroz, crujientes en los bordes y suaves en el centro. Los egg hoppers añaden una yema blanda en el fondo y son un clásico para el desayuno o una cena ligera. Los string hoppers, nidos de fideos de arroz cocidos al vapor, llegan con un sambol de coco suave y un curry, muy apreciados por la mañana.\n\nLos «short eats» son la respuesta de la isla a los tentempiés: rotis de verduras, bollos de pescado (maalu paan), croquetas y vada vendidos desde los escaparates de panaderías y estaciones. Cuestan poco y llenan, pero la calidad varía: busca puestos concurridos con rotación rápida en lugar de productos parados desde hace horas.',
      },
      {
        title: 'Kottu, roti y el ritmo de la comida callejera',
        body: 'El kottu roti es el plato callejero emblemático de Sri Lanka: roti godamba troceado y salteado en una plancha ardiente con verduras, huevo, pollo o queso, cortado al ritmo de cuchillas metálicas. Se oye antes de verlo. Conviene comerlo recién hecho, desde última hora de la tarde hasta la noche, en auténticos locales de kottu y no en bufés turísticos genéricos.\n\nOtros clásicos callejeros: isso wade (buñuelos de lentejas con gambas), achcharu (fruta encurtida) y maíz asado a las brasas. La higiene mejora cuando eliges puestos con una cola constante de gente del lugar, cocción a la vista y platos preparados al momento en lugar de ya emplatados y mantenidos calientes.',
      },
      {
        title: 'Pescado en las costas: Galle, Mirissa y más allá',
        body: 'Las costas sur y oeste destacan por el pescado fresco, las gambas, el cangrejo y la langosta, a menudo simplemente a la parrilla con lima, chile y mantequilla de ajo en chiringuitos de playa de Unawatuna, Mirissa y Tangalle. Los restaurantes de Galle Fort combinan especias cingalesas y técnica internacional. Los precios suben dentro de las murallas, pero la calidad suele ser fiable.\n\nComprueba siempre si el pescado se cobra por kilo o por ración antes de pedir un pescado entero o un cangrejo: es una fuente frecuente de sorpresas en la cuenta. El cangrejo de laguna de Negombo y las gambas grandes de la costa este son especialidades de temporada que conviene preguntar a tu conductor cuando las fechas coinciden.',
      },
      {
        title: 'Nivel de picante, cocina vegetariana y alergias',
        body: 'La cocina cingalesa puede ser muy picante, pero el calor suele repartirse entre sambol y currys y no está escondido en todas partes: puedes pedir «menos chile» (podi miris) o evitar el sambol. La leche de coco suele suavizar los currys del sur, mientras que las versiones de las tierras altas pueden resultar más contundentes.\n\nLas opciones vegetarianas y veganas abundan gracias a las tradiciones budistas: dhal, curry de yaca, mallung de gotu kola y rotis de verduras no llevan carne en ningún caso. Las ciudades con templos y los retiros ayurvédicos sirven a menudo comidas totalmente vegetarianas. Las alergias a los frutos secos se gestionan con menos frecuencia en las cocinas: indícalas con claridad y lleva la medicación en caso de alergia grave.',
      },
      {
        title: 'Qué beber y consejos prácticos de higiene',
        body: 'El king coconut (thambili) vendido en los puestos junto a la carretera es una opción segura y refrescante cuando el vendedor lo corta delante de ti. El té de Ceilán no necesita presentación: tómalo solo, con leche o como té frío cuando hace calor. La cerveza Lion y el arrack (destilado de coco) son clásicos locales. El agua embotellada debería ser tu opción por defecto para beber y lavarte los dientes fuera de los hoteles de alto nivel.\n\nLos jardines de especias muestran la auténtica canela de Ceilán mientras crece.\n\nCome caliente cuando sea posible, pela tú mismo la fruta y usa gel higienizante antes de los short eats. Los hoteles de alto nivel y los restaurantes consolidados de los enclaves turísticos suelen cumplir los estándares internacionales de higiene. En los largos días de carretera, tu conductor guía conoce a menudo paradas fiables para comer que unen autenticidad y limpieza.',
      },
    ],
    faq: [
      {
        q: '¿Es seguro el street food en Sri Lanka?',
        a: 'A menudo sí, si eliges puestos concurridos con mucha rotación, platos cocinados al momento y bebidas en botella sellada. Evita la fruta ya cortada y dejada al sol y el pescado sin refrigerar. Muchos viajeros alternan snacks callejeros y almuerzos de arroz con curry sentados en buenos locales.',
      },
      {
        q: '¿Cuánto pica la cocina de Sri Lanka para los visitantes occidentales?',
        a: 'Puede picar mucho, sobre todo en los sambol y en algunos currys de pescado, pero los restaurantes suelen poder reducir el chile a petición. Los currys a base de coco del sur son más suaves: empieza por dhal y curry de verduras si el picante te cuesta.',
      },
      {
        q: '¿Comen bien los vegetarianos en Sri Lanka?',
        a: 'Sí, la cultura gastronómica budista hace que la mayoría de las cocinas ofrezcan varios currys de verduras, dhal, hoppers y rotis sin carne. Comprueba que los platos se cocinen sin pescado ni pasta de gambas (pescado seco de Maldivas) si eres estrictamente vegetariano.',
      },
      {
        q: '¿Qué hay que probar sí o sí en la primera visita?',
        a: 'Un auténtico almuerzo de arroz con curry, un egg hopper con sambol, un kottu roti después del atardecer y pescado fresco a la parrilla en la costa sur cubren lo esencial. Añade un king coconut y una taza de té de Ceilán en una parada en una plantación de las tierras altas.',
      },
      {
        q: '¿Se puede beber agua del grifo en Sri Lanka?',
        a: 'No. Bebe agua embotellada sellada o filtrada, también para lavarte los dientes, fuera de los hoteles fiables. El hielo de restaurantes y hoteles consolidados suele estar bien: desconfía del de vendedores ambulantes desconocidos.',
      },
      {
        q: '¿Con qué plato de Sri Lanka empezar?',
        a: 'Empieza por arroz con curry, y luego prueba hoppers, kottu roti y short eats. Tu conductor guía puede aconsejarte paradas locales de confianza para comer a lo largo del recorrido.',
      },
      {
        q: '¿Se pueden incluir experiencias gastronómicas en un tour privado por Sri Lanka?',
        a: 'Sí. A petición añadimos clases de cocina, visitas a jardines de especias y almuerzos locales de confianza a tu itinerario. Reserva directamente con nuestro equipo local y recibe un presupuesto gratuito.',
      },
    ],
    ctaTitle: 'Prueba la isla con un tour privado',
    ctaBody: 'Nuestros itinerarios con conductor guía incluyen almuerzos locales de confianza, cenas de pescado en la costa y pausas para el té en las tierras altas. Indica tus preferencias alimentarias al solicitar el presupuesto. Reserva directamente con nuestro equipo local: presupuesto gratuito, conductor guía que habla inglés, sin intermediarios.',
    ctaLabel: 'Solicita un presupuesto gratuito',
    relatedTours: [
      { pageId: 'tour5', label: 'Tour de 5 días por Sri Lanka' },
      { pageId: 'tour7', label: 'Tour de 7 días por Sri Lanka' },
      { pageId: 'tour8', label: 'Tour privado de 8 días por Sri Lanka' },
      { pageId: 'tours', label: 'Todos los tours privados por Sri Lanka' },
    ],
    relatedDestinations: [
      { pageId: 'destGalle', label: 'Galle' },
      { pageId: 'destKandy', label: 'Kandy' },
      { pageId: 'destElla', label: 'Ella' },
    ],
    relatedGuides: [
      { pageId: 'guideBudget', label: 'Presupuesto para viajar a Sri Lanka' },
      { pageId: 'guideBeaches', label: 'Playas de Sri Lanka por temporada' },
      { pageId: 'guidePacking', label: 'Qué llevar en la maleta a Sri Lanka' },
    ],
  },

  pl: {
    h1: 'Kuchnia Sri Lanki: co jeść podczas prywatnych wakacji',
    lead: 'Kuchnia Sri Lanki opiera się na ryżu, kokosie, przyprawach i morzu, od prostego lunchu z ryżem i curry po nocne kottu na rogu ulicy w Kolombo. Znajomość kilku dań, sposobu radzenia sobie z ostrością i miejsc, gdzie higiena ma największe znaczenie, pomaga jeść z pewnością siebie, nie tracąc najlepszych smaków wyspy.',
    heroAlt: 'Tradycyjny posiłek z ryżem i curry podany na Sri Lance z kilkoma curry i sambolem',
    sections: [
      {
        title: 'Ryż i curry: posiłek, który definiuje wyspę',
        body: 'Codzienny syngaleski posiłek to kopiec ryżu otoczony kilkoma curry (dhal, jackfruit, burak, ryba lub kurczak), z sambolem, papadamem, a czasem mallungiem z lekko podsmażonych warzyw. Porcje są obfite i przeznaczone do dzielenia. Lunch „ryż z curry” w lokalnej knajpce lub pensjonacie to często najlepsza okazja i najbardziej autentyczne wprowadzenie.\n\nCurry bardzo się różnią między regionami: mleko kokosowe jest bardziej obecne na południu, a wyżyny i okolice Kandy skłaniają się ku bardziej suchym, ostrym przygotowaniom. Poproś o „małą porcję”, jeśli chcesz spróbować bez zamawiania zbyt dużo, i licz na to, że w wielu rodzinnych lokalach ryż jest dokładany raz bez dopłaty.',
      },
      {
        title: 'Hoppery, string hoppery i przekąski',
        body: 'Appa (hoppery) to naleśniki w kształcie miseczki z fermentowanego ciasta ryżowego, chrupiące na brzegach i miękkie w środku. Egg hoppery mają na dnie miękki żółtek i są klasykiem na śniadanie lub lekką kolację. String hoppery, parowane gniazda z makaronu ryżowego, podawane są z delikatnym sambolem kokosowym i curry, bardzo cenione rano.\n\n„Short eats” to wyspiarska odpowiedź na przekąski: roti z warzywami, bułki z rybą (maalu paan), krokiety i vada sprzedawane z witryn piekarni i dworców. Są tanie i sycące, ale jakość bywa różna: szukaj zatłoczonych stoisk z szybką rotacją zamiast produktów leżących od godzin.',
      },
      {
        title: 'Kottu, roti i rytm ulicznego jedzenia',
        body: 'Kottu roti to kultowe uliczne danie Sri Lanki: posiekane roti godamba smażone na rozgrzanej płycie z warzywami, jajkiem, kurczakiem lub serem, krojone w rytmie metalowych ostrzy. Słychać je, zanim się je zobaczy. Najlepiej jeść je świeże, od późnego popołudnia do wieczora, w prawdziwych lokalach z kottu, a nie w ogólnych turystycznych bufetach.\n\nInne uliczne klasyki: isso wade (placki z soczewicy z krewetkami), achcharu (owoce w marynacie) i kukurydza pieczona na żarze. Higiena jest lepsza, gdy wybierasz stoiska ze stałą kolejką miejscowych, widocznym gotowaniem i daniami przygotowywanymi na bieżąco, a nie wcześniej nałożonymi i trzymanymi w cieple.',
      },
      {
        title: 'Ryby na wybrzeżach: Galle, Mirissa i dalej',
        body: 'Wybrzeża południowe i zachodnie błyszczą świeżymi rybami, krewetkami, krabami i homarem, często po prostu grillowanymi z limonką, chili i masłem czosnkowym w budkach na plażach Unawatuny, Mirissy i Tangalle. Restauracje w Forcie Galle łączą syngaleskie przyprawy i międzynarodową technikę. Ceny rosną w obrębie murów, ale jakość jest zwykle pewna.\n\nZawsze sprawdź, czy ryba jest liczona na kilogramy czy na porcję, zanim zamówisz całą rybę lub kraba: to częste źródło niespodzianek na rachunku. Krab lagunowy z Negombo i duże krewetki ze wschodniego wybrzeża to sezonowe specjały, o które warto zapytać kierowcę, gdy terminy się zgrają.',
      },
      {
        title: 'Poziom ostrości, kuchnia wegetariańska i alergie',
        body: 'Kuchnia syngaleska bywa bardzo ostra, ale ostrość jest zwykle rozłożona między sambol a curry, a nie ukryta wszędzie: możesz poprosić o „mniej chili” (podi miris) lub pominąć sambol. Mleko kokosowe często łagodzi curry na południu, podczas gdy wersje z wyżyn mogą być bardziej wyraziste.\n\nOpcje wegetariańskie i wegańskie są powszechne dzięki tradycjom buddyjskim: dhal, curry z jackfruita, mallung z gotu koli i roti z warzywami to dania z pewnością bez mięsa. Miasta ze świątyniami i ośrodki ajurwedyjskie często serwują posiłki w całości wegetariańskie. Alergie na orzechy są rzadziej obsługiwane w kuchniach: zgłoś je jasno i miej przy sobie leki w razie ciężkiej alergii.',
      },
      {
        title: 'Co pić i praktyczne wskazówki higieniczne',
        body: 'King coconut (thambili) sprzedawany w przydrożnych budkach to bezpieczny i orzeźwiający wybór, gdy sprzedawca otwiera go na Twoich oczach. Herbata cejlońska nie wymaga przedstawiania: pij ją czarną, z mlekiem lub jako mrożoną, gdy jest gorąco. Piwo Lion i arrack (destylat kokosowy) to lokalne klasyki. Woda butelkowana powinna być Twoim domyślnym wyborem do picia i mycia zębów poza hotelami wysokiej klasy.\n\nOgrody przypraw pokazują prawdziwy cynamon cejloński w trakcie wzrostu.\n\nJedz na gorąco, kiedy to możliwe, obieraj owoce samodzielnie i używaj żelu dezynfekującego przed short eats. Hotele wysokiej klasy i uznane restauracje w miejscowościach turystycznych na ogół spełniają międzynarodowe standardy higieny. W długie dni na drodze Twój kierowca przewodnik często zna sprawdzone przystanki na lunch, które łączą autentyczność z czystością.',
      },
    ],
    faq: [
      {
        q: 'Czy jedzenie uliczne na Sri Lance jest bezpieczne?',
        a: 'Często tak, jeśli wybierasz zatłoczone stoiska z dużą rotacją, dania gotowane na bieżąco i napoje w zapieczętowanych butelkach. Unikaj pokrojonych owoców leżących na słońcu i niechłodzonych ryb. Wielu podróżnych łączy uliczne przekąski z lunchami z ryżem i curry w dobrych lokalach.',
      },
      {
        q: 'Jak ostra jest kuchnia Sri Lanki dla zachodnich gości?',
        a: 'Może być bardzo ostra, szczególnie w sambolach i niektórych curry rybnych, ale restauracje zwykle mogą zmniejszyć chili na życzenie. Curry kokosowe na południu są łagodniejsze: zacznij od dhalu i curry warzywnego, jeśli ostrość Ci przeszkadza.',
      },
      {
        q: 'Czy wegetarianie jedzą dobrze na Sri Lance?',
        a: 'Tak, buddyjska kultura kulinarna sprawia, że większość kuchni oferuje kilka curry warzywnych, dhal, hoppery i roti bez mięsa. Sprawdź, czy dania są gotowane bez ryby i pasty krewetkowej (suszona ryba z Malediwów), jeśli jesteś ścisłym wegetarianinem.',
      },
      {
        q: 'Czego koniecznie spróbować podczas pierwszej wizyty?',
        a: 'Prawdziwy lunch z ryżem i curry, egg hopper z sambolem, kottu roti po zachodzie słońca i świeża ryba z grilla na południowym wybrzeżu obejmują to, co najważniejsze. Dodaj king coconut i filiżankę herbaty cejlońskiej na przystanku na plantacji w wyżynach.',
      },
      {
        q: 'Czy wodę z kranu na Sri Lance można pić?',
        a: 'Nie. Pij zapieczętowaną lub filtrowaną wodę butelkowaną, także do mycia zębów, poza sprawdzonymi hotelami. Lód w restauracjach i uznanych hotelach jest zwykle w porządku: bądź ostrożny wobec lodu od nieznanych sprzedawców ulicznych.',
      },
      {
        q: 'Od jakiego dania zacząć na Sri Lance?',
        a: 'Zacznij od ryżu z curry, a potem spróbuj hopperów, kottu roti i short eats. Twój kierowca przewodnik może polecić sprawdzone lokalne przystanki na lunch wzdłuż trasy.',
      },
      {
        q: 'Czy w prywatnej wycieczce po Sri Lance można uwzględnić doświadczenia kulinarne?',
        a: 'Tak. Na życzenie dodajemy do trasy kursy gotowania, wizyty w ogrodach przypraw i sprawdzone lokalne lunche. Rezerwuj bezpośrednio u naszego lokalnego zespołu i otrzymaj bezpłatną wycenę.',
      },
    ],
    ctaTitle: 'Posmakuj wyspy na prywatnej wycieczce',
    ctaBody: 'Nasze trasy z kierowcą przewodnikiem obejmują sprawdzone lokalne lunche, kolacje z rybą na wybrzeżu i przerwy na herbatę w wyżynach. Podaj preferencje żywieniowe przy prośbie o wycenę. Rezerwuj bezpośrednio u naszego lokalnego zespołu: bezpłatna wycena, kierowca przewodnik mówiący po angielsku, bez pośredników.',
    ctaLabel: 'Poproś o bezpłatną wycenę',
    relatedTours: [
      { pageId: 'tour5', label: 'Wycieczka 5 dni po Sri Lance' },
      { pageId: 'tour7', label: 'Wycieczka 7 dni po Sri Lance' },
      { pageId: 'tour8', label: 'Prywatna wycieczka 8 dni po Sri Lance' },
      { pageId: 'tours', label: 'Wszystkie prywatne wycieczki po Sri Lance' },
    ],
    relatedDestinations: [
      { pageId: 'destGalle', label: 'Galle' },
      { pageId: 'destKandy', label: 'Kandy' },
      { pageId: 'destElla', label: 'Ella' },
    ],
    relatedGuides: [
      { pageId: 'guideBudget', label: 'Budżet na podróż na Sri Lankę' },
      { pageId: 'guideBeaches', label: 'Plaże Sri Lanki według pory roku' },
      { pageId: 'guidePacking', label: 'Co spakować na Sri Lankę' },
    ],
  },

  ru: {
    h1: 'Кухня Шри Ланки: что попробовать во время частного отпуска',
    lead: 'Кухня Шри Ланки строится на рисе, кокосе, специях и море: от простого обеда с рисом и карри до ночного коттху на углу улицы в Коломбо. Знание нескольких блюд, умение справляться с остротой и понимание того, где гигиена важнее всего, помогают есть уверенно и не упустить лучшие вкусы острова.',
    heroAlt: 'Традиционный обед с рисом и карри на Шри Ланке с несколькими карри и самболом',
    sections: [
      {
        title: 'Рис и карри: блюдо, определяющее остров',
        body: 'Ежедневный сингальский обед это горка риса в окружении нескольких карри (дал, джекфрут, свёкла, рыба или курица), с самболом, папададом, а иногда и маллунгом из слегка обжаренных овощей. Порции большие и рассчитаны на то, чтобы делиться. Обед «рис с карри» в местном заведении или гостевом доме часто лучшее предложение и самое аутентичное знакомство.\n\nКарри сильно различаются по регионам: кокосовое молоко больше представлено на юге, а нагорье и окрестности Канди склоняются к более сухим и острым блюдам. Просите «маленькую порцию», если хотите попробовать, не заказывая слишком много, и рассчитывайте, что во многих семейных заведениях рис докладывают один раз без доплаты.',
      },
      {
        title: 'Хопперы, стринг хопперы и закуски',
        body: 'Аппа (хопперы) это блинчики в форме чаши из ферментированного рисового теста, хрустящие по краям и мягкие в центре. Яичные хопперы с мягким желтком на дне это классика для завтрака или лёгкого ужина. Стринг хопперы, паровые гнёзда из рисовой лапши, подают с нежным кокосовым самболом и карри, и утром они очень ценятся.\n\n«Short eats» это островной ответ на закуски: роти с овощами, булочки с рыбой (маалу паан), крокеты и вада, которые продают с витрин пекарен и на вокзалах. Они дёшевы и сытны, но качество бывает разным: ищите людные лотки с быстрым оборотом, а не продукты, лежащие часами.',
      },
      {
        title: 'Коттху, роти и ритм уличной еды',
        body: 'Коттху роти это культовое уличное блюдо Шри Ланки: рубленые роти годамба, обжаренные на раскалённой плите с овощами, яйцом, курицей или сыром, нарезаемые в ритме металлических лезвий. Вы услышите его раньше, чем увидите. Лучше всего есть его свежим, с позднего дня до вечера, в настоящих заведениях с коттху, а не в обычных туристических буфетах.\n\nДругая уличная классика: исо вада (лепёшки из чечевицы с креветками), ачару (маринованные фрукты) и кукуруза, запечённая на углях. Гигиена лучше, когда вы выбираете лотки с постоянной очередью местных, видимым приготовлением и блюдами, готовящимися на ваших глазах, а не заранее разложенными и подогреваемыми.',
      },
      {
        title: 'Рыба на побережьях: Галле, Мирисса и дальше',
        body: 'Южное и западное побережья славятся свежей рыбой, креветками, крабами и омаром, часто просто на гриле с лаймом, чили и чесночным маслом в пляжных заведениях Унаватуны, Мириссы и Тангалле. Рестораны в форте Галле сочетают сингальские специи и международную технику. Цены внутри стен выше, но качество обычно надёжное.\n\nВсегда проверяйте, считается ли рыба на килограммы или на порцию, прежде чем заказать целую рыбу или краба: это частый источник сюрпризов в счёте. Лагунный краб из Негомбо и крупные креветки с восточного побережья это сезонные деликатесы, о которых стоит спросить водителя, когда даты совпадают.',
      },
      {
        title: 'Острота, вегетарианская кухня и аллергии',
        body: 'Сингальская кухня бывает очень острой, но острота обычно распределена между самболом и карри, а не спрятана везде: можно попросить «меньше чили» (поди мирис) или пропустить самбол. Кокосовое молоко часто смягчает карри на юге, а версии нагорья могут быть выразительнее.\n\nВегетарианские и веганские варианты распространены благодаря буддийским традициям: дал, карри из джекфрута, маллунг из готу колы и роти с овощами это блюда без мяса. Города с храмами и аюрведические центры часто подают полностью вегетарианские обеды. С аллергией на орехи на кухнях справляются реже: сообщите о ней чётко и держите при себе лекарства на случай тяжёлой аллергии.',
      },
      {
        title: 'Что пить и практические советы по гигиене',
        body: 'Королевский кокос (тамбили), который продают в придорожных лавках, безопасный и освежающий выбор, если продавец открывает его на ваших глазах. Цейлонский чай в представлении не нуждается: пейте его чёрным, с молоком или холодным, когда жарко. Пиво Lion и арак (кокосовый дистиллят) местная классика. Бутилированная вода должна быть вашим выбором по умолчанию для питья и чистки зубов вне отелей высокого уровня.\n\nСады специй показывают настоящую цейлонскую корицу в процессе роста.\n\nЕшьте горячее, когда это возможно, чистите фрукты сами и используйте дезинфицирующий гель перед short eats. Отели высокого уровня и признанные рестораны в туристических местах в целом соответствуют международным гигиеническим стандартам. В долгие дни в пути ваш водитель гид часто знает проверенные остановки на обед, сочетающие аутентичность и чистоту.',
      },
    ],
    faq: [
      {
        q: 'Безопасна ли уличная еда на Шри Ланке?',
        a: 'Часто да, если выбирать людные лотки с быстрым оборотом, блюда, приготовленные на месте, и напитки в запечатанных бутылках. Избегайте нарезанных фруктов, лежащих на солнце, и нехолодной рыбы. Многие путешественники сочетают уличные закуски с обедами из риса и карри в хороших заведениях.',
      },
      {
        q: 'Насколько остра кухня Шри Ланки для западных гостей?',
        a: 'Она может быть очень острой, особенно в самболах и некоторых рыбных карри, но рестораны обычно могут уменьшить чили по просьбе. Кокосовые карри на юге мягче: начните с дала и овощного карри, если острота вам мешает.',
      },
      {
        q: 'Хорошо ли питаются вегетарианцы на Шри Ланке?',
        a: 'Да, буддийская кулинарная культура делает так, что большинство кухонь предлагают несколько овощных карри, дал, хопперы и роти без мяса. Проверьте, что блюда готовятся без рыбы и пасты из креветок (сушёная рыба с Мальдив), если вы строгий вегетарианец.',
      },
      {
        q: 'Что обязательно попробовать при первом посещении?',
        a: 'Настоящий обед с рисом и карри, яичный хоппер с самболом, коттху роти после заката и свежая рыба на гриле на южном побережье охватывают самое главное. Добавьте королевский кокос и чашку цейлонского чая на остановке на плантации в нагорье.',
      },
      {
        q: 'Можно ли пить воду из под крана на Шри Ланке?',
        a: 'Нет. Пейте запечатанную или фильтрованную бутилированную воду, в том числе для чистки зубов, вне проверенных отелей. Лёд в ресторанах и признанных отелях обычно нормальный: будьте осторожны со льдом у неизвестных уличных торговцев.',
      },
      {
        q: 'С какого блюда начать на Шри Ланке?',
        a: 'Начните с риса с карри, затем попробуйте хопперы, коттху роти и short eats. Ваш водитель гид может порекомендовать проверенные местные остановки на обед по маршруту.',
      },
      {
        q: 'Можно ли включить гастрономические впечатления в частный тур по Шри Ланке?',
        a: 'Да. По запросу мы добавляем в маршрут кулинарные мастер классы, посещение садов специй и проверенные местные обеды. Бронируйте напрямую у нашей местной команды и получите бесплатный расчёт.',
      },
    ],
    ctaTitle: 'Попробуйте остров на вкус в частном туре',
    ctaBody: 'Наши маршруты с водителем гидом включают проверенные местные обеды, ужины с рыбой на побережье и остановки на чай в нагорье. Укажите пищевые предпочтения в запросе расчёта. Бронируйте напрямую у нашей местной команды: бесплатный расчёт, водитель гид говорит по английски, без посредников.',
    ctaLabel: 'Получить бесплатный расчёт',
    relatedTours: [
      { pageId: 'tour5', label: '5 дневный частный тур' },
      { pageId: 'tour7', label: '7 дневный частный тур' },
      { pageId: 'tour8', label: '8 дневный частный тур' },
      { pageId: 'tours', label: 'Все частные туры по Шри Ланке' },
    ],
    relatedDestinations: [
      { pageId: 'destGalle', label: 'Галле' },
      { pageId: 'destKandy', label: 'Канди' },
      { pageId: 'destElla', label: 'Элла' },
    ],
    relatedGuides: [
      { pageId: 'guideBudget', label: 'Бюджет поездки' },
      { pageId: 'guideBeaches', label: 'Лучшие пляжи по сезонам' },
      { pageId: 'guidePacking', label: 'Что взять с собой' },
    ],
  },

  nl: {
    h1: 'Eten op Sri Lanka: wat u moet proeven tijdens uw privévakantie',
    lead: 'De keuken van Sri Lanka draait om rijst, kokos, kruiden en de zee, van een eenvoudige lunch met rijst en curry tot nachtelijke kottu op een straathoek in Colombo. Als u een paar gerechten kent, weet hoe u met pittigheid omgaat en begrijpt waar hygiëne het meest telt, eet u met vertrouwen en mist u de beste smaken van het eiland niet.',
    heroAlt: 'Traditionele maaltijd met rijst en curry op Sri Lanka met meerdere curry\'s en sambol',
    sections: [
      {
        title: 'Rijst en curry: de maaltijd die het eiland bepaalt',
        body: 'De dagelijkse Singalese maaltijd is een berg rijst omringd door meerdere curry\'s (dhal, jackfruit, rode biet, vis of kip), met sambol, papadum en soms mallung van licht gebakken groenten. De porties zijn groot en bedoeld om te delen. Een lunch rijst met curry in een lokaal eethuisje of gastenverblijf is vaak de beste deal en de meest authentieke kennismaking.\n\nDe curry\'s verschillen sterk per regio: kokosmelk komt meer voor in het zuiden, terwijl het hoogland en de omgeving van Kandy neigen naar drogere, pittigere bereidingen. Vraag om een kleine portie als u wilt proeven zonder te veel te bestellen, en reken erop dat in veel familiebedrijven de rijst één keer gratis wordt bijgevuld.',
      },
      {
        title: 'Hoppers, string hoppers en snacks',
        body: 'Appa (hoppers) zijn kommetjesvormige pannenkoekjes van gefermenteerd rijstbeslag, knapperig aan de rand en zacht in het midden. Egg hoppers met een zachte dooier onderin zijn een klassieker voor het ontbijt of een lichte avondmaaltijd. String hoppers, gestoomde nestjes van rijstnoedels, worden geserveerd met milde kokossambol en curry en zijn in de ochtend zeer geliefd.\n\nShort eats zijn het antwoord van het eiland op snacks: roti met groenten, broodjes met vis (maalu paan), kroketten en vada die in bakkerijvitrines en op stations worden verkocht. Ze zijn goedkoop en verzadigend, maar de kwaliteit verschilt: zoek drukke kraampjes met snelle omloop in plaats van producten die uren liggen.',
      },
      {
        title: 'Kottu, roti en het ritme van streetfood',
        body: 'Kottu roti is het iconische straatgerecht van Sri Lanka: gehakte godamba roti gebakken op een hete plaat met groenten, ei, kip of kaas, in stukken gehakt op het ritme van metalen messen. U hoort het voordat u het ziet. Het smaakt het best vers, van de late middag tot in de avond, bij echte kottuzaken en niet bij algemene toeristische buffetten.\n\nAndere straatklassiekers: isso wade (linzenkoekjes met garnalen), achcharu (gemarineerd fruit) en maïs gegrild op houtskool. De hygiëne is beter als u kraampjes kiest met een vaste rij lokale klanten, zichtbaar koken en gerechten die ter plekke worden bereid, niet van tevoren opgeschept en warm gehouden.',
      },
      {
        title: 'Vis aan de kusten: Galle, Mirissa en verder',
        body: 'De zuid en westkust blinken uit in verse vis, garnalen, krab en kreeft, vaak eenvoudig gegrild met limoen, chili en knoflookboter in strandtentjes in Unawatuna, Mirissa en Tangalle. Restaurants in Galle Fort combineren Singalese kruiden en internationale techniek. Binnen de muren liggen de prijzen hoger, maar de kwaliteit is meestal zeker.\n\nControleer altijd of vis per kilo of per portie wordt gerekend voordat u een hele vis of krab bestelt: dat is een veelvoorkomende bron van verrassingen op de rekening. Lagunekrab uit Negombo en grote garnalen van de oostkust zijn seizoensspecialiteiten waar u uw chauffeur naar kunt vragen als de data kloppen.',
      },
      {
        title: 'Pittigheid, vegetarisch eten en allergieën',
        body: 'De Singalese keuken kan erg pittig zijn, maar de pit is meestal verdeeld over de sambol en de curry in plaats van overal verstopt: u kunt vragen om minder chili (podi miris) of de sambol laten staan. Kokosmelk temt de curry\'s in het zuiden vaak, terwijl de varianten uit het hoogland krachtiger kunnen zijn.\n\nVegetarische en veganistische opties zijn gewoon dankzij boeddhistische tradities: dhal, jackfruitcurry, mallung van gotu kola en roti met groenten zijn zeker vleesvrij. Tempelsteden en ayurvedische centra serveren vaak volledig vegetarische maaltijden. Notenallergieën worden in keukens minder vaak goed begrepen: geef ze duidelijk door en houd medicatie bij u voor ernstige allergie.',
      },
      {
        title: 'Wat u drinkt en praktische hygiënetips',
        body: 'Koningskokosnoot (thambili), verkocht bij kraampjes langs de weg, is een veilige en verfrissende keuze als de verkoper hem voor uw ogen opent. Ceylonthee hoeft geen introductie: drink hem zwart, met melk of als ijsthee als het warm is. Lion bier en arrack (kokosdestillaat) zijn lokale klassiekers. Flessenwater moet uw standaardkeuze zijn voor drinken en tandenpoetsen buiten hotels van hoog niveau.\n\nKruidentuinen tonen echte Ceylonkaneel tijdens de groei.\n\nEet warm waar mogelijk, schil fruit zelf en gebruik ontsmettingsgel vóór short eats. Hotels van hoog niveau en erkende restaurants in toeristische plaatsen voldoen over het algemeen aan internationale hygiënenormen. Op lange reisdagen kent uw chauffeur gids vaak bewezen lunchstops die authenticiteit en properheid combineren.',
      },
    ],
    faq: [
      {
        q: 'Is straatvoedsel op Sri Lanka veilig?',
        a: 'Vaak wel, als u drukke kraampjes met snelle omloop kiest, gerechten die ter plekke worden bereid en dranken in verzegelde flessen. Vermijd gesneden fruit dat in de zon ligt en niet gekoelde vis. Veel reizigers combineren straatsnacks met lunches van rijst en curry in goede eethuisjes.',
      },
      {
        q: 'Hoe pittig is de keuken van Sri Lanka voor westerse gasten?',
        a: 'Ze kan erg pittig zijn, vooral in sambols en sommige viscurry\'s, maar restaurants kunnen de chili op verzoek meestal verminderen. Kokoscurry\'s in het zuiden zijn milder: begin met dhal en groentecurry als de pit u hindert.',
      },
      {
        q: 'Eten vegetariërs goed op Sri Lanka?',
        a: 'Ja, de boeddhistische eetcultuur zorgt ervoor dat de meeste keukens meerdere groentecurry\'s, dhal, hoppers en roti zonder vlees aanbieden. Controleer of gerechten zonder vis en garnalenpasta (gedroogde Maldivische vis) zijn bereid als u strikt vegetarisch eet.',
      },
      {
        q: 'Wat moet ik bij een eerste bezoek zeker proeven?',
        a: 'Een echte lunch met rijst en curry, een egg hopper met sambol, kottu roti na zonsondergang en verse gegrilde vis aan de zuidkust dekken de essentie. Voeg een koningskokosnoot toe en een kop Ceylonthee tijdens een stop op een plantage in het hoogland.',
      },
      {
        q: 'Kan ik kraanwater op Sri Lanka drinken?',
        a: 'Nee. Drink verzegeld of gefilterd flessenwater, ook om tanden te poetsen, buiten gecontroleerde hotels. IJs in restaurants en erkende hotels is meestal goed: wees voorzichtig met ijs van onbekende straatverkopers.',
      },
      {
        q: 'Met welk gerecht begin ik op Sri Lanka?',
        a: 'Begin met rijst en curry en probeer daarna hoppers, kottu roti en short eats. Uw chauffeur gids kan bewezen lokale lunchstops langs de route aanbevelen.',
      },
      {
        q: 'Kan ik culinaire ervaringen opnemen in een privérondreis door Sri Lanka?',
        a: 'Ja. Op verzoek voegen wij kookcursussen, bezoeken aan kruidentuinen en bewezen lokale lunches aan de route toe. Boek rechtstreeks bij ons lokale team en ontvang een gratis offerte.',
      },
    ],
    ctaTitle: 'Proef het eiland tijdens een privérondreis',
    ctaBody: 'Onze routes met chauffeur gids bevatten bewezen lokale lunches, visdiners aan de kust en theepauzes in het hoogland. Geef uw eetvoorkeuren door bij de offerteaanvraag. Boek rechtstreeks bij ons lokale team: gratis offerte, Engels sprekende chauffeur gids, geen tussenpersonen.',
    ctaLabel: 'Vraag een gratis offerte aan',
    relatedTours: [
      { pageId: 'tour5', label: '5 daagse privérondreis' },
      { pageId: 'tour7', label: '7 daagse privérondreis' },
      { pageId: 'tour8', label: '8 daagse privérondreis' },
      { pageId: 'tours', label: 'Alle privérondreizen Sri Lanka' },
    ],
    relatedDestinations: [
      { pageId: 'destGalle', label: 'Galle' },
      { pageId: 'destKandy', label: 'Kandy' },
      { pageId: 'destElla', label: 'Ella' },
    ],
    relatedGuides: [
      { pageId: 'guideBudget', label: 'Reisbudget' },
      { pageId: 'guideBeaches', label: 'Beste stranden per seizoen' },
      { pageId: 'guidePacking', label: 'Paklijst' },
    ],
  },
  ja: {
    h1: 'スリランカのグルメツアーと、貸切の休暇で食べるもの',
    lead:
      'スリランカ料理は、米、ココナッツ、スパイス、海を中心に作られ、シンプルなライスアンドカリーの昼食から、コロンボの街角の夜遅いコットゥまであります。いくつかの料理、辛さの扱い方、衛生が特に大切な場所を知れば、島で最高の味を逃さず、安心して食べられます。',
    heroAlt: 'サンボルと副菜が並ぶ、色鮮やかなスリランカのライスアンドカリー',
    sections: [
      {
        title: 'ライスアンドカリー：島を象徴する食事',
        body: 'スリランカの日常の食事は、盛られたご飯を、複数のカレー（ダール、ジャックフルーツ、ビーツ、魚、鶏肉）、サンボル、パパダム、時には軽く炒めた青菜のマルンが囲みます。量は多く、分け合うためのもので、地元のレストランやゲストハウスの「ライスアンドカリー」の昼食は、最も価値が高く、最も本格的な入門であることが多いです。\n\nカレーは地域で大きく異なり、ココナッツミルクは南部でより濃く、高原地帯とキャンディ周辺は、より水気の少ない、辛い料理に傾きます。注文しすぎず味見をしたい場合は、「少なめ」をお願いしてください。多くの家族経営の店では、ご飯のおかわりが一度は無料です。',
      },
      {
        title: 'ホッパー、ストリングホッパー、軽食',
        body: 'アッパ（ホッパー）は、発酵させた米の生地で作る、お椀の形のパンケーキで、縁はパリッと、中心は柔らかく、エッグホッパーは、底にとろりとした黄身が加わり、朝食や軽い夕食の定番です。蒸した米麺の巣、ストリングホッパーは、マイルドなココナッツのサンボルとカレーが付き、特に朝に人気です。\n\nショートイーツは、島のスナックで、野菜のロティ、魚のパン（マールパン）、カツレツ、ヴァダが、パン屋や駅のガラスケースで売られます。安くて満腹になりますが、質はまちまちのため、何時間も置かれたものより、客の入れ替わりが多い、混んだカウンターを選んでください。',
      },
      {
        title: 'コットゥ、ロティ、屋台料理のリズム',
        body: 'コットゥロティは、スリランカを代表する屋台料理で、刻んだゴダンバロティを、熱い鉄板で、野菜、卵、鶏肉、チーズと炒め、金属の刃でリズミカルに刻みます。見る前に音が聞こえます。一般的な観光客向けのビュッフェではなく、コットゥ専門店で、午後遅くから夜の、作りたてが最高です。\n\nほかの屋台の定番は、イッソ・ワデ（エビをのせたレンズ豆の揚げ物）、アッチャール（果物のピクルス）、炭火で焼いたトウモロコシです。地元の人の行列が絶えず、調理が見え、暑さの中の作り置きではなく、注文を受けて作る屋台を選ぶと、衛生面が向上します。',
      },
      {
        title: '海岸のシーフード：ゴール、ミリッサなど',
        body: '南海岸と西海岸は、新鮮な魚、エビ、カニ、ロブスターが得意で、ウナワトゥナ、ミリッサ、タンガッラのビーチ沿いの小屋で、ライム、唐辛子、ガーリックバターで、シンプルに焼くことが多いです。ゴール要塞のレストランは、スリランカのスパイスと国際的な技法を融合させ、要塞の壁の内側は、価格が上がりますが、質は概ね確かです。\n\n丸ごとの魚やカニを注文する前に、シーフードがキロ単位か一皿単位かを必ず確認してください。請求額に驚く、よくある原因です。ニゴンボのラグーンクラブと、東海岸の大きなエビは、旬のおすすめで、日程が合えば、ドライバーに尋ねる価値があります。',
      },
      {
        title: '辛さのレベル、ベジタリアン、アレルギー',
        body: 'スリランカ料理は非常に辛いことがありますが、辛さは、通常、あらゆる所に隠れているのではなく、サンボルとカレーに重なっているため、「辛さ控えめ」（ポディ・ミリス）をお願いしたり、サンボルを避けて食べたりできます。南部のカレーは、ココナッツミルクが辛さをやわらげることが多く、高原地帯のものは、より鋭く感じることがあります。\n\n仏教の伝統のおかげで、ベジタリアンとヴィーガンの選択肢は広く、ダール、ジャックフルーツのカレー、ゴトゥコラのマルン、野菜のロティは、確実に肉を使いません。寺院の町やアーユルヴェーダのリトリートは、完全なベジタリアン食を出すことが多いです。ナッツアレルギーは、厨房で対応されることが少ないため、はっきり伝え、重い場合は薬を携帯してください。',
      },
      {
        title: '飲み物と、実用的な衛生のヒント',
        body: '路傍の屋台で売られるキングココナッツ（タンビリ）は、店の人が目の前で切るなら、安全でさっぱりした選択です。セイロンティーは説明不要で、ストレート、ミルク入り、暑い日のアイスティーでお楽しみください。ライオンビールとアラック（ココナッツの蒸留酒）は、地元の定番です。高級ホテル以外では、飲用と歯磨きに、ペットボトルの水を基本にしてください。\n\nスパイスガーデンでは、本物のセイロンシナモンが、木に育つ様子を見られます。\n\n可能なら、加熱した料理を熱いうちに食べ、果物は自分で皮をむき、ショートイーツの前に手の消毒をしてください。高級ホテルと、観光地の老舗のレストランは、おおむね国際的な衛生基準を満たしています。長い運転の日は、ドライバーガイドが、本格さと清潔さを両立した、信頼できる昼食の場所を知っていることが多いです。',
      },
    ],
    faq: [
      {
        q: 'スリランカの屋台料理は、食べても安全ですか？',
        a: '客の入れ替わりが多い混んだ屋台、注文を受けて調理された料理、密封されたペットボトルの飲み物を選べば、多くの場合、安全です。日なたに置かれたカット済みの果物と、冷蔵されていないシーフードは避けてください。多くの旅行者は、屋台のスナックと、信頼できる地元レストランの、座って食べるライスアンドカリーの昼食を組み合わせます。',
      },
      {
        q: 'スリランカ料理は、西洋の訪問者にとって、どのくらい辛いですか？',
        a: '特にサンボルと一部の魚のカレーは、とても辛いことがありますが、レストランは、通常、ご要望で唐辛子を減らせます。南部のココナッツベースのカレーは、おおむねマイルドです。辛さに敏感な場合は、ダールと野菜のカレーから始めてください。',
      },
      {
        q: 'ベジタリアンも、スリランカでよく食べられますか？',
        a: 'はい。仏教の食文化のため、ほとんどの厨房が、複数の野菜のカレー、ダール、ホッパー、肉なしのロティを提供します。厳格なベジタリアンの場合は、魚やエビのペースト（モルディブフィッシュ）を使わずに調理されているか、確認してください。',
      },
      {
        q: '初めての訪問で、ぜひ試すべきものは何ですか？',
        a: 'ライスアンドカリーのフルの昼食、サンボル添えのエッグホッパー、日が暮れてからのコットゥロティ、南海岸の新鮮な焼き魚で、基本をカバーできます。高原地帯の農園の立ち寄りで、キングココナッツと、セイロンティーを一杯、加えてください。',
      },
      {
        q: 'スリランカの水道水は、安全ですか？',
        a: 'いいえ。信頼できるホテル以外では、飲用と歯磨きに、密封されたペットボトルまたは濾過された水を使ってください。老舗のレストランとホテルの氷は、通常問題ありませんが、素性の分からない屋台の氷には、注意してください。',
      },
      {
        q: 'スリランカ料理は、まず何を食べるべきですか？',
        a: 'まずライスアンドカリー、それからホッパー、コットゥロティ、ショートイーツをお試しください。ドライバーガイドが、ルート沿いの、信頼できる地元の昼食の場所を教えられます。',
      },
      {
        q: 'スリランカの貸切ツアーに、食の体験を含められますか？',
        a: 'はい。ご要望に応じて、料理教室、スパイスガーデンの訪問、信頼できる地元の昼食の場所を、ルートに加えます。現地チームに直接ご予約いただき、無料でお見積もりを受け取れます。',
      },
    ],
    ctaTitle: '貸切の周遊ツアーで、島の味を楽しむ',
    ctaBody: 'ドライバーガイド付きの旅程には、信頼できる地元の昼食の場所、海岸のシーフードの夜、高原地帯の紅茶の休憩が組み込まれます。お見積もりのご依頼の際に、食事の希望をお知らせください。現地チームに直接ご予約ください。無料でお見積もり、英語を話すドライバーガイド、仲介なしです。',
    ctaLabel: '無料でお見積もり',
    relatedTours: [
      { pageId: 'tour5', label: '5日間のスリランカツアー' },
      { pageId: 'tour7', label: '7日間のスリランカ貸切ツアー' },
      { pageId: 'tour8', label: '8日間のスリランカツアー' },
      { pageId: 'tours', label: 'スリランカ貸切ツアーの全プラン' },
    ],
    relatedDestinations: [
      { pageId: 'destGalle', label: 'ゴール' },
      { pageId: 'destKandy', label: 'キャンディ' },
      { pageId: 'destElla', label: 'エッラ' },
    ],
    relatedGuides: [
      { pageId: 'guideBudget', label: 'スリランカの低予算旅行ガイド' },
      { pageId: 'guideBeaches', label: 'スリランカのビーチガイド' },
      { pageId: 'guidePacking', label: 'スリランカの持ち物ガイド' },
    ],
  },
  zh: {
    h1: '斯里蘭卡美食之旅與專屬假期該吃什麼',
    lead:
      '斯里蘭卡料理以米飯、椰子、香料與海洋為基礎，從簡單的飯咖哩午餐，到可倫坡街角深夜的科圖羅提。認識幾道菜、了解辣度如何處理，以及衛生最需要留意的地方，能幫助您自信地用餐，同時不錯過島上最棒的風味。',
    heroAlt: '色彩繽紛的斯里蘭卡飯咖哩，配上各種香辣醬與小菜',
    sections: [
      {
        title: '飯咖哩：定義這座島嶼的一餐',
        body:
          '斯里蘭卡的日常餐點，是一堆米飯，周圍有幾道咖哩（扁豆、波羅蜜、甜菜根、魚或雞肉），加上香辣醬、脆餅，有時還有輕炒青菜。分量豐盛，適合分享；在當地餐廳或民宿吃一頓「飯咖哩」午餐，往往是最划算也最道地的入門。\n\n咖哩因地區而差異很大：南部的椰奶更濃，而高地與康提一帶偏向更乾、更辣的做法。如果您想試吃又不想點太多，請要「小份」，在許多家庭經營的地方，也可以預期桌上的米飯可免費續一次。',
      },
      {
        title: '碗狀煎餅、米線餅與小吃',
        body:
          '阿帕煎餅（碗狀煎餅）是以發酵米漿製成的碗形薄餅，邊緣酥脆、中心柔軟；蛋煎餅則在底部加入流心蛋黃，是經典的早餐或輕食晚餐。米線餅是蒸成鳥巢狀的米線，搭配溫和的椰子辣醬與咖哩，早上特別受歡迎。\n\n小吃是島上的點心：蔬菜羅提、魚包、炸肉餅與炸豆餅，在麵包店與火車站的玻璃櫃裡販售。它們便宜又填飽肚子，不過品質參差，所以請找人潮多、週轉率高的櫃檯，而不是放了好幾個小時的商品。',
      },
      {
        title: '科圖羅提、羅提與街頭美食的節奏',
        body:
          '科圖羅提是斯里蘭卡代表性的街頭料理：切碎的羅提餅在熱鐵板上與蔬菜、蛋、雞肉或起司一起翻炒，用金屬刀片有節奏地剁碎，您會先聽到聲音才看到它。最好是新鮮現吃，在下午晚些時候到傍晚，到專門的科圖羅提店，而不是一般的觀光自助餐。\n\n其他街頭主食包括蝦仁扁豆餅、酸漬水果，以及炭烤玉米。選擇有穩定當地人排隊、能看到烹調過程、並且現點現做，而不是在熱天裡預先擺盤的攤位，衛生會更有保障。',
      },
      {
        title: '海岸的海鮮：加勒、米瑞莎及其他地方',
        body:
          '南部與西部海岸擅長新鮮的魚、蝦、螃蟹與龍蝦，通常在烏納瓦圖納、米瑞莎與坦加勒的海灘小屋，簡單地以萊姆、辣椒與蒜香奶油烤製。加勒古堡內的餐廳，把斯里蘭卡香料與國際技法融合；古堡牆內價格較高，但品質通常可靠。\n\n在點整條魚或螃蟹之前，請務必確認海鮮是按公斤還是按份計價，這是帳單驚嚇的常見來源。尼甘布的潟湖螃蟹與東海岸的大蝦，是季節性的亮點，日期吻合時值得詢問您的司機。',
      },
      {
        title: '辣度、素食與過敏',
        body:
          '斯里蘭卡食物可能非常辣，但辣度通常是層層疊加在香辣醬與咖哩中，而不是無處不在，所以您可以要求「少放辣椒」，或避開香辣醬來吃。椰奶通常讓南部咖哩的辣度變柔和；高地的版本可能感覺更尖銳。\n\n由於佛教傳統，素食與純素選擇很普遍：扁豆、波羅蜜咖哩、金錢草炒青菜與蔬菜羅提，可靠地不含肉。寺廟城鎮與阿育吠陀靜修處，常提供全素餐點。廚房較少照顧堅果過敏，所以請清楚說明，如果很嚴重，請隨身攜帶藥物。',
      },
      {
        title: '該喝什麼與實用的衛生提醒',
        body:
          '路邊攤販在您面前現切的王椰子（thambili），是安全又清爽的選擇。錫蘭紅茶不需要介紹：可以清飲、加牛奶，或在炎熱中做成冰茶。獅牌啤酒與椰子烈酒（arrack）是當地的常見飲品；在高級飯店之外，飲用與刷牙請以瓶裝水為預設。\n\n香料園裡能看到真正的錫蘭肉桂生長在植株上。\n\n可能的話，請趁熱吃煮熟的食物，水果自己剝皮，吃小吃前使用手部消毒液。高級飯店與觀光城鎮裡的老牌餐廳，通常符合國際衛生標準；在長途車程的日子裡，您的司機兼導遊，往往知道可靠的午餐停靠點，兼顧道地與清潔。',
      },
    ],
    faq: [
      {
        q: '在斯里蘭卡吃街頭美食安全嗎？',
        a:
          '通常安全，如果您選擇人潮多、週轉率高、現點現做，以及密封瓶裝飲料的攤位。請避開在太陽下放置的預切水果，以及沒有冷藏的海鮮。許多旅客把街頭小吃，與在信譽良好的當地餐廳坐下來吃的飯咖哩午餐搭配。',
      },
      {
        q: '斯里蘭卡食物對外國遊客來說有多辣？',
        a: '可能非常辣，特別是香辣醬與某些魚咖哩，但餐廳通常可以應要求減少辣椒。南部以椰奶為基底的咖哩往往較溫和；如果您對辣敏感，請從扁豆與蔬菜咖哩開始。',
      },
      {
        q: '吃素的人在斯里蘭卡能吃得好嗎？',
        a: '可以，佛教的飲食文化，意味著大多數廚房提供多種蔬菜咖哩、扁豆、碗狀煎餅與不含肉的羅提。如果您嚴格吃素，請確認菜餚不含魚或蝦醬（馬爾地夫魚）。',
      },
      {
        q: '第一次造訪一定要試什麼？',
        a: '一頓完整的飯咖哩午餐、搭配香辣醬的蛋煎餅、天黑後的科圖羅提，以及南部海岸新鮮的烤魚，涵蓋了基本款。再加上王椰子，以及在高地茶園停靠點喝一杯錫蘭紅茶。',
      },
      {
        q: '斯里蘭卡的自來水安全嗎？',
        a: '不安全。在值得信賴的飯店之外，飲用與刷牙請堅持使用密封的瓶裝水或過濾水。老牌餐廳與飯店的冰塊通常沒問題；對來歷不明的街頭攤販的冰塊，請保持謹慎。',
      },
      {
        q: '應該先試哪些斯里蘭卡食物？',
        a: '先從飯咖哩開始，然後試試碗狀煎餅、科圖羅提與小吃。您的司機兼導遊，可以推薦路線上值得信賴的當地午餐停靠點。',
      },
      {
        q: '專屬斯里蘭卡行程可以包含美食體驗嗎？',
        a: '可以。我們可應要求，把烹飪課、香料園參觀與值得信賴的當地午餐停靠點，加入您的路線。您直接向我們的當地團隊預訂，並獲得免費報價。',
      },
    ],
    ctaTitle: '在專屬環島行程中品嚐全島風味',
    ctaBody:
      '我們的司機導覽行程，安排了值得信賴的當地午餐停靠點、海岸的海鮮晚餐，以及高地的茶歇。請在索取報價時，告訴我們您的飲食偏好。直接向我們的當地團隊預訂：免費報價、說英語的司機兼導遊，沒有中間商。',
    ctaLabel: '取得免費報價',
    relatedTours: [
      { pageId: 'tour5', label: '5天斯里蘭卡行程' },
      { pageId: 'tour7', label: '7天斯里蘭卡專屬行程' },
      { pageId: 'tour8', label: '8天斯里蘭卡行程' },
      { pageId: 'tours', label: '所有斯里蘭卡專屬行程套裝' },
    ],
    relatedDestinations: [
      { pageId: 'destGalle', label: '加勒' },
      { pageId: 'destKandy', label: '康提' },
      { pageId: 'destElla', label: '艾拉' },
    ],
    relatedGuides: [
      { pageId: 'guideBudget', label: '斯里蘭卡預算旅行指南' },
      { pageId: 'guideBeaches', label: '斯里蘭卡海灘指南' },
      { pageId: 'guidePacking', label: '斯里蘭卡行李打包指南' },
    ],
  },
};
