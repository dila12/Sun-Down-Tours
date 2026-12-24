import type { ArticleContent } from '../articles/types';

/**
 * Dambulla destination guide (pageId: destDambulla).
 * English is the full BaseArticle; other locales overlay text by index.
 */
export const DAMBULLA_DEST: ArticleContent = {
  en: {
    h1: 'Dambulla, Sri Lanka: The Golden Cave Temple of the Cultural Triangle',
    lead: 'Five caves carved into a single rock outcrop hold over 2,000 years of continuous Buddhist worship: 153 Buddha statues, painted ceilings covering more than 2,100 square metres, and a working temple that pilgrims still climb to every day.',
    heroImage: 'assets/img/destination-5.webp',
    heroAlt: 'Golden Buddha statue and cave temple murals at Dambulla',
    sections: [
      {
        id: 'history',
        title: 'Over two millennia of continuous worship',
        body: 'Legend holds that King Valagamba took refuge in these caves in the 1st century BC after being driven from Anuradhapura, and vowed to build a temple here if he reclaimed his throne. He did, and Dambulla has functioned as an active place of worship ever since, making it one of the longest unbroken religious sites in South Asia.\n\nSuccessive kings added statues, murals and shrines over the centuries, most notably during the Kandyan period in the 18th century, when much of the vivid painting seen today was completed. UNESCO listed the cave complex as a World Heritage Site in 1991.',
      },
      {
        id: 'culture',
        title: 'Five caves, five distinct atmospheres',
        body: 'Cave 1, the "Cave of the Divine King," centres on a 14 metre reclining Buddha carved directly from the rock. Cave 2, the largest and most visited, holds 56 statues and ceiling paintings depicting key events from the Buddha’s life and Sri Lankan history side by side.\n\nThe smaller caves 3, 4 and 5 are quieter and easy to overlook, but reward a slower visit with more intimate statue groupings and murals in noticeably different styles, reflecting different centuries of royal patronage.',
      },
      {
        id: 'thingsToDo',
        title: 'What to do at Dambulla',
        body: 'The climb from the base to the cave entrance takes 15 to 20 minutes up a paved path and stairway, considerably gentler than Sigiriya, with wide views over the surrounding plains and Sigiriya rock itself visible on a clear day. Removing shoes is required at the entrance and must be carried through all five caves, so a small bag helps.\n\nA new golden Buddha statue, over 30 metres tall, stands at the base near the museum and makes for an easy, air conditioned stop before or after the climb and a useful break for travellers pairing Dambulla with Sigiriya on the same day.',
      },
      {
        id: 'travelTips',
        title: 'Practical tips for visiting',
        body: 'Modest dress is required throughout: shoulders and knees covered, and shoes come off entirely at the cave entrance, so socks are worth wearing since the stone floors can be hot at midday. Photography is generally permitted but flash photography of the statues is not.\n\nDambulla pairs naturally with Sigiriya as a single day, and doing Dambulla first, in the cooler morning, then Sigiriya once the initial rush has cleared, tends to work better than the reverse order.',
      },
      {
        id: 'weather',
        title: 'Weather at Dambulla',
        body: 'Like Sigiriya, Dambulla sits in the dry zone and is comfortable to visit most of the year, with January to April usually the driest and hottest window. The caves themselves stay relatively cool regardless of the weather outside, since the rock overhang provides natural shade and insulation.\n\nAfternoon thunderstorms are more common from October to December; the paved approach path can become slippery, so morning visits are preferable in that period.',
      },
      {
        id: 'nearby',
        title: 'Nearby attractions worth combining',
        body: 'Sigiriya Rock Fortress is just twenty minutes away and is by far the most common pairing for a single day trip. Kandy is roughly two hours south, a natural next stop for travellers heading into the hill country after the Cultural Triangle.\n\nThe wild elephant gathering grounds at Minneriya and Kaudulla National Parks are 30 to 40 minutes north east, particularly rewarding from July to October when large herds congregate along the reservoir shores.',
      },
      {
        id: 'hotels',
        title: 'Where to stay',
        body: 'Dambulla town itself has a practical mix of mid range hotels and guesthouses convenient for an early start on the caves, while the nearby village of Habarana offers a more scenic base with jungle lodges and lake view properties, many oriented towards views of Sigiriya rock in the distance.\n\nEither base works well for a Cultural Triangle itinerary; Habarana generally offers a quieter, greener stay at a similar price point.',
      },
      {
        id: 'restaurants',
        title: 'Eating around Dambulla',
        body: 'Rice and curry buffets aimed at day tour groups are common along the main road between Dambulla and Sigiriya, convenient for a quick, filling lunch between sightseeing stops. Several restaurants here serve a genuinely wide curry spread, since the volume of passing travellers supports more variety than smaller towns can.\n\nFor a quieter dinner, lodges in Habarana often serve open air meals overlooking paddy fields or small lakes, a pleasant contrast to the roadside lunch spots.',
      },
    ],
    faq: [
      {
        q: 'How long does a visit to Dambulla Cave Temple take?',
        a: 'Most visitors need 60 to 90 minutes to see all five caves comfortably, including the walk up from the base. Add extra time if you also want to visit the golden Buddha statue and small museum at the entrance.',
      },
      {
        q: 'Is Dambulla worth visiting if I’m also seeing Sigiriya?',
        a: 'Yes. The two sites are only twenty minutes apart and are almost always visited together. Dambulla offers a gentler, shaded contrast to Sigiriya’s exposed rock climb, and the two together cover both the region’s religious and royal history.',
      },
      {
        q: 'What should I wear to visit Dambulla Cave Temple?',
        a: 'Modest clothing covering shoulders and knees is required, and shoes must be removed at the cave entrance. Bring socks if you are sensitive to hot stone floors, and a small bag to carry your shoes through all five caves.',
      },
      {
        q: 'Is photography allowed inside the caves?',
        a: 'General photography is usually permitted, but flash photography is not allowed near the painted ceilings and statues, both to protect the artwork and out of respect for the active place of worship.',
      },
      {
        q: 'What is the best time of day to visit Dambulla?',
        a: 'Morning visits are cooler and less crowded, especially useful if you plan to continue to Sigiriya the same day. The stone floors inside the caves also stay noticeably cooler underfoot earlier in the day.',
      },
      {
        q: 'How far is Dambulla from Colombo?',
        a: 'Roughly 4 to 5 hours by road, depending on traffic. Most visitors reach Dambulla on the way to Sigiriya or from Kandy, about 2 hours south.',
      },
    ],
    ctaTitle: 'Book a private Dambulla and Sigiriya day tour',
    ctaBody: 'Our Cultural Triangle day tours pair the Golden Cave Temple with Sigiriya Rock Fortress and an optional wild elephant safari. Your driver guide manages timing, tickets and the walking logistics of both sites. Book direct and get a free quote.',
    ctaLabel: 'Get a free quote',
    relatedTours: [
      { pageId: 'sigiriyaDay', label: 'Sigiriya Day Tour' },
      { pageId: 'tour7', label: '7 Day Sri Lanka Private Tour' },
      { pageId: 'tour8', label: '8 Day Sri Lanka Private Tour' },
      { pageId: 'tours', label: 'All private Sri Lanka tour packages' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: 'Sigiriya' },
      { pageId: 'destKandy', label: 'Kandy' },
    ],
    relatedGuides: [
      { pageId: 'guideBestTime', label: 'Best Time to Visit Sri Lanka' },
      { pageId: 'guidePrivateDriver', label: 'Sri Lanka Private Driver Guide' },
    ],
  },

  de: {
    h1: 'Dambulla, Sri Lanka: der Goldene Höhlentempel im Kulturdreieck',
    lead: 'Fünf Höhlen, gehauen in einen einzigen Felsvorsprung, bewahren über 2.000 Jahre ununterbrochenen buddhistischen Kultus: 153 Buddhastatuen, bemalte Decken auf über 2.100 Quadratmetern und einen aktiven Tempel, den Pilger noch täglich besteigen.',
    heroAlt: 'Goldene Buddhastatue und Höhlentempel Wandmalereien in Dambulla',
    sections: [
      {
        title: 'Über zwei Jahrtausende ununterbrochener Verehrung',
        body: 'Der Legende nach suchte König Valagamba im 1. Jahrhundert v. Chr. Zuflucht in diesen Höhlen, nachdem er aus Anuradhapura vertrieben worden war, und schwor, hier einen Tempel zu errichten, sollte er seinen Thron zurückgewinnen. Er tat es, und Dambulla dient seither ununterbrochen als aktiver Ort der Verehrung, eine der am längsten durchgehend genutzten religiösen Stätten Südasiens.\n\nAufeinanderfolgende Könige fügten über Jahrhunderte Statuen, Wandmalereien und Schreine hinzu, insbesondere während der Kandy Zeit im 18. Jahrhundert, als ein Großteil der heute sichtbaren lebendigen Malerei entstand. 1991 nahm die UNESCO den Höhlenkomplex in die Liste des Weltkulturerbes auf.',
      },
      {
        title: 'Fünf Höhlen, fünf verschiedene Atmosphären',
        body: 'Höhle 1, die „Höhle des göttlichen Königs“, zentriert sich um einen 14 Meter langen liegenden Buddha, direkt aus dem Fels gehauen. Höhle 2, die größte und meistbesuchte, beherbergt 56 Statuen und Deckenmalereien, die Schlüsselszenen aus dem Leben Buddhas und der Geschichte Sri Lankas nebeneinander darstellen.\n\nDie kleineren Höhlen 3, 4 und 5 sind ruhiger und werden leicht übersehen, belohnen aber einen langsameren Besuch mit intimeren Statuengruppen und Wandmalereien in deutlich unterschiedlichen Stilen, die verschiedene Jahrhunderte königlicher Förderung widerspiegeln.',
      },
      {
        title: 'Was man in Dambulla unternehmen sollte',
        body: 'Der Aufstieg von der Basis zum Höhleneingang dauert 15 bis 20 Minuten über einen gepflasterten Weg und Stufen, deutlich sanfter als in Sigiriya, mit weiten Blicken über die umliegenden Ebenen und, an klaren Tagen, den Sigiriya Felsen selbst. Am Eingang müssen die Schuhe ausgezogen werden und durch alle fünf Höhlen getragen werden, eine kleine Tasche hilft dabei.\n\nEine neue, über 30 Meter hohe goldene Buddhastatue steht an der Basis nahe dem Museum und bietet einen einfachen, klimatisierten Stopp vor oder nach dem Aufstieg, nützlich für Reisende, die Dambulla am selben Tag mit Sigiriya verbinden.',
      },
      {
        title: 'Praktische Tipps für den Besuch',
        body: 'Dezente Kleidung ist überall erforderlich. Schultern und Knie bedeckt, und Schuhe werden komplett am Höhleneingang ausgezogen; Socken sind daher sinnvoll, da die Steinböden mittags heiß werden können. Fotografieren ist grundsätzlich erlaubt, Blitzlicht bei den Statuen jedoch nicht.\n\nDambulla lässt sich natürlich mit Sigiriya an einem Tag verbinden, wobei sich Dambulla zuerst am kühleren Morgen und Sigiriya danach, wenn der erste Andrang abgeklungen ist, besser bewahrt als die umgekehrte Reihenfolge.',
      },
      {
        title: 'Wetter in Dambulla',
        body: 'Wie Sigiriya liegt Dambulla in der Trockenzone und ist fast das ganze Jahr über angenehm zu besuchen, wobei Januar bis April meist die trockenste und heißeste Phase ist. Die Höhlen selbst bleiben unabhängig vom Wetter draußen relativ kühl, da der Felsüberhang natürlichen Schatten und Isolierung bietet.\n\nNachmittagsgewitter sind von Oktober bis Dezember häufiger; der gepflasterte Zugangsweg kann dann rutschig werden, weshalb Morgenbesuche in dieser Zeit vorzuziehen sind.',
      },
      {
        title: 'Sehenswertes in der Umgebung',
        body: 'Die Felsenfestung Sigiriya liegt nur zwanzig Minuten entfernt und ist bei weitem die häufigste Kombination für einen Tagesausflug. Kandy liegt etwa zwei Stunden südlich, ein natürlicher nächster Stopp für Reisende, die nach dem Kulturdreieck ins Bergland weiterreisen.\n\nDie Wildelefantensammelgebiete der Nationalparks Minneriya und Kaudulla liegen 30 bis 40 Minuten nordöstlich und sind besonders von Juli bis Oktober lohnend, wenn sich große Herden an den Ufern der Stauseen versammeln.',
      },
      {
        title: 'Wo man übernachten kann',
        body: 'Die Stadt Dambulla selbst bietet eine praktische Mischung aus Mittelklassehotels und Gästehäusern, günstig für einen frühen Start zu den Höhlen, während das nahe Habarana eine landschaftlich reizvollere Basis mit Dschungel Lodges und Seeblick Unterkünften bietet, viele mit Blick auf den fernen Sigiriya Felsen.\n\nBeide Basen funktionieren gut für eine Kulturdreieck Route; Habarana bietet in der Regel einen ruhigeren, grüneren Aufenthalt zu ähnlichem Preis.',
      },
      {
        title: 'Essen rund um Dambulla',
        body: 'Reis und Curry Buffets für Tagesausflugsgruppen sind entlang der Hauptstraße zwischen Dambulla und Sigiriya üblich, praktisch für ein schnelles, sättigendes Mittagessen zwischen den Besichtigungen. Mehrere Restaurants hier bieten eine wirklich breite Curry Auswahl, da das Aufkommen an durchreisenden Gästen mehr Vielfalt trägt als kleinere Ortschaften.\n\nFür ein ruhigeres Abendessen servieren Lodges in Habarana oft Mahlzeiten im Freien mit Blick auf Reisfelder oder kleine Seen, ein angenehmer Kontrast zu den Mittagsstopps an der Straße.',
      },
    ],
    faq: [
      {
        q: 'Wie lange dauert ein Besuch im Höhlentempel von Dambulla?',
        a: 'Die meisten Besucher benötigen 60 bis 90 Minuten, um alle fünf Höhlen bequem zu sehen, einschließlich des Aufstiegs von der Basis. Planen Sie zusätzliche Zeit ein, wenn Sie auch die goldene Buddhastatue und das kleine Museum am Eingang besuchen möchten.',
      },
      {
        q: 'Lohnt sich Dambulla, wenn ich auch Sigiriya besuche?',
        a: 'Ja, beide Orte liegen nur zwanzig Minuten voneinander entfernt und werden fast immer gemeinsam besucht. Dambulla bietet einen sanfteren, schattigen Kontrast zum exponierten Felsaufstieg von Sigiriya, und beide zusammen decken die religiöse wie königliche Geschichte der Region ab.',
      },
      {
        q: 'Was sollte ich für den Besuch des Höhlentempels von Dambulla anziehen?',
        a: 'Dezente Kleidung, die Schultern und Knie bedeckt, ist erforderlich, und Schuhe müssen am Höhleneingang ausgezogen werden. Bringen Sie Socken mit, wenn Sie empfindlich auf heiße Steinböden reagieren, sowie eine kleine Tasche, um Ihre Schuhe durch alle fünf Höhlen zu tragen.',
      },
      {
        q: 'Ist Fotografieren in den Höhlen erlaubt?',
        a: 'Fotografieren ist im Allgemeinen erlaubt, Blitzlicht jedoch nicht in der Nahe der bemalten Decken und Statuen, zum Schutz der Kunstwerke und aus Respekt vor dem aktiven Andachtsort.',
      },
      {
        q: 'Was ist die beste Tageszeit für einen Besuch in Dambulla?',
        a: 'Morgenbesuche sind kühler und weniger überfüllt, besonders nützlich, wenn Sie am selben Tag nach Sigiriya weiterfahren möchten. Auch die Steinböden in den Höhlen bleiben früh am Tag deutlich kühler unter den Füßen.',
      },
      {
        q: 'Wie weit ist Dambulla von Colombo entfernt?',
        a: 'Etwa 4 bis 5 Stunden mit dem Auto, je nach Verkehr. Die meisten Gäste kommen auf dem Weg nach Sigiriya oder von Kandy, etwa 2 Stunden südlich.',
      },
      {
        q: 'Wie buche ich eine private Tour mit Dambulla direkt?',
        a: 'Schreiben Sie uns Ihre Reisedaten über das Formular oder per WhatsApp. Unser lokales Team in Sri Lanka plant Route, Fahrer und Hotels und schickt Ihnen ein kostenloses Angebot. Sie buchen direkt bei uns, ohne Zwischenhändler.',
      },
    ],
    ctaTitle: 'Dambulla in Ihrer privaten Sri Lanka Tour direkt buchen',
    ctaBody: 'Unsere Kulturdreieck Tagestouren verbinden den Goldenen Höhlentempel mit der Felsenfestung Sigiriya und einer optionalen Wildelefantensafari. Ihr Fahrer und Guide übernimmt Zeitplan, Tickets und die Logistik beider Orte. Direkt beim lokalen Team buchen: kostenloses Angebot, Chauffeur und Guide ohne Zwischenhändler.',
    ctaLabel: 'Kostenloses Angebot anfordern',
    relatedTours: [
      { pageId: 'sigiriyaDay', label: 'Sigiriya Tagestour' },
      { pageId: 'tour7', label: '7 Tage private Sri Lanka Rundreise' },
      { pageId: 'tour8', label: '8 Tage private Sri Lanka Rundreise' },
      { pageId: 'tours', label: 'Alle privaten Sri Lanka Rundreisen' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: 'Sigiriya' },
      { pageId: 'destKandy', label: 'Kandy' },
    ],
    relatedGuides: [
      { pageId: 'guideBestTime', label: 'Beste Reisezeit für Sri Lanka' },
      { pageId: 'guidePrivateDriver', label: 'Sri Lanka Fahrer Ratgeber' },
    ],
  },

  fr: {
    h1: 'Dambulla, Sri Lanka : le temple des grottes d’or du Triangle Culturel',
    lead: 'Cinq grottes creusées dans un seul affleurement rocheux conservent plus de 2 000 ans de culte bouddhiste ininterrompu : 153 statues de Bouddha, des plafonds peints couvrant plus de 2 100 mètres carrés, et un temple actif que les pèlerins gravissent encore chaque jour.',
    heroAlt: 'Statue dorée de Bouddha et fresques du temple des grottes de Dambulla',
    sections: [
      {
        title: 'Plus de deux millénaires de culte ininterrompu',
        body: 'La légende raconte que le roi Valagamba se réfugia dans ces grottes au Ier siècle avant notre ère après avoir été chassé d’Anuradhapura, et fit le vœu d’y construire un temple s’il retrouvait son trône. Il le fit, et Dambulla fonctionne depuis comme lieu de culte actif, l’un des sites religieux les plus anciens sans interruption d’Asie du Sud.\n\nDes rois successifs ajoutèrent statues, fresques et sanctuaires au fil des siècles, notamment durant la période kandyenne au XVIIIe siècle, quand fut achevée une grande partie de la peinture éclatante visible aujourd’hui. L’UNESCO a inscrit le complexe de grottes au patrimoine mondial en 1991.',
      },
      {
        title: 'Cinq grottes, cinq ambiances distinctes',
        body: 'La grotte 1, la « Grotte du roi divin », s’organise autour d’un Bouddha couché de 14 mètres sculpté directement dans la roche. La grotte 2, la plus grande et la plus visitée, abrite 56 statues et des peintures de plafond représentant côte à côté des épisodes clés de la vie du Bouddha et de l’histoire du Sri Lanka.\n\nLes grottes plus petites, 3, 4 et 5, sont plus calmes et faciles à négliger, mais récompensent une visite plus lente par des groupes de statues plus intimes et des fresques dans des styles nettement différents, reflétant divers siècles de mécénat royal.',
      },
      {
        title: 'Que faire à Dambulla',
        body: 'La montée depuis la base jusqu’à l’entrée des grottes prend 15 à 20 minutes sur un chemin pavé et des escaliers, bien plus douce qu’à Sigiriya, avec de larges vues sur les plaines environnantes et, par temps clair, le rocher de Sigiriya même. Le retrait des chaussures est obligatoire à l’entrée et elles doivent être portées à travers les cinq grottes : un petit sac facilite les choses.\n\nUne nouvelle statue dorée de Bouddha, haute de plus de 30 mètres, se dresse à la base près du musée et constitue une halte facile et climatisée avant ou après la montée, utile pour les voyageurs combinant Dambulla et Sigiriya le même jour.',
      },
      {
        title: 'Conseils pratiques pour la visite',
        body: 'Une tenue modeste est requise partout : épaules et genoux couverts, et les chaussures sont entièrement retirées à l’entrée des grottes ; des chaussettes valent donc la peine d’être portées, car les sols en pierre peuvent chauffer à midi. La photographie est généralement permise, mais pas avec flash près des statues.\n\nDambulla se combine naturellement avec Sigiriya en une seule journée, et commencer par Dambulla le matin, plus frais, puis Sigiriya une fois la première affluence retombée, fonctionne généralement mieux que l’ordre inverse.',
      },
      {
        title: 'Météo à Dambulla',
        body: 'Comme Sigiriya, Dambulla se trouve en zone sèche et se visite confortablement presque toute l’année, janvier à avril étant généralement la période la plus sèche et la plus chaude. Les grottes elles mêmes restent relativement fraîches quel que soit le temps extérieur, l’avancée rocheuse offrant ombre et isolation naturelles.\n\nLes orages d’après midi sont plus fréquents d’octobre à décembre ; le chemin pavé d’accès peut alors devenir glissant, rendant les visites matinales préférables durant cette période.',
      },
      {
        title: 'Sites à combiner aux alentours',
        body: 'La forteresse rocheuse de Sigiriya n’est qu’à vingt minutes et constitue de loin la combinaison la plus courante pour une excursion d’une journée. Kandy se trouve à environ deux heures au sud, une étape naturelle suivante pour les voyageurs se dirigeant vers les hautes terres après le Triangle Culturel.\n\nLes zones de rassemblement d’éléphants sauvages des parcs nationaux de Minneriya et Kaudulla sont à 30 à 40 minutes au nord est, particulièrement gratifiantes de juillet à octobre lorsque de grands troupeaux se réunissent le long des rives des réservoirs.',
      },
      {
        title: 'Ou loger',
        body: 'La ville de Dambulla propose un mélange pratique d’hôtels de milieu de gamme et de pensions, pratique pour un départ matinal vers les grottes, tandis que le village voisin d’Habarana offre une base plus pittoresque avec des lodges en pleine jungle et des hébergements avec vue sur le lac, beaucoup orientés vers le rocher de Sigiriya au loin.\n\nLes deux bases fonctionnent bien pour un itinéraire dans le Triangle Culturel ; Habarana offre généralement un séjour plus calme et plus verdoyant à prix similaire.',
      },
      {
        title: 'Se restaurer autour de Dambulla',
        body: 'Les buffets de riz et curry destinés aux groupes en excursion d’une journée sont courants le long de la route principale entre Dambulla et Sigiriya, pratiques pour un déjeuner rapide et copieux entre deux visites. Plusieurs restaurants ici proposent une offre de currys vraiment large, le volume de voyageurs de passage permettant plus de variété que dans les petites villes.\n\nPour un dîner plus tranquille, les lodges d’Habarana servent souvent des repas en plein air avec vue sur les rizières ou de petits lacs, un contraste agréable avec les haltes déjeuner en bord de route.',
      },
    ],
    faq: [
      {
        q: 'Combien de temps dure la visite du temple des grottes de Dambulla ?',
        a: 'La plupart des visiteurs ont besoin de 60 à 90 minutes pour voir confortablement les cinq grottes, montée depuis la base incluse. Prévoyez du temps supplémentaire si vous souhaitez aussi visiter la statue dorée de Bouddha et le petit musée à l’entrée.',
      },
      {
        q: 'Dambulla vaut la peine d’être vue si je visite aussi Sigiriya ?',
        a: 'Oui, les deux sites ne sont qu’à vingt minutes l’un de l’autre et sont presque toujours visités ensemble. Dambulla offre un contraste plus doux et ombragé à l’ascension exposée de Sigiriya, et les deux ensemble couvrent l’histoire religieuse et royale de la région.',
      },
      {
        q: 'Quelle tenue porter pour visiter le temple des grottes de Dambulla ?',
        a: 'Une tenue modeste couvrant épaules et genoux est requise, et les chaussures doivent être retirées à l’entrée des grottes. Apportez des chaussettes si vous êtes sensible aux sols en pierre chauds, ainsi qu’un petit sac pour porter vos chaussures dans les cinq grottes.',
      },
      {
        q: 'La photo est autorisée à l’intérieur des grottes ?',
        a: 'La photographie générale est généralement autorisée, mais pas avec flash près des plafonds peints et des statues, à la fois pour protéger les œuvres d’art et par respect pour ce lieu de culte actif.',
      },
      {
        q: 'Quel est le meilleur moment de la journée pour visiter Dambulla ?',
        a: 'Les visites matinales sont plus fraîches et moins fréquentées, particulièrement utile si vous prévoyez de continuer vers Sigiriya le même jour. Les sols en pierre des grottes restent aussi nettement plus frais sous les pieds tôt dans la journée.',
      },
      {
        q: 'À quelle distance de Colombo se trouve Dambulla ?',
        a: 'À environ 4 à 5 heures de route, selon la circulation. La plupart des visiteurs y viennent en allant vers Sigiriya ou depuis Kandy, à environ 2 heures au sud.',
      },
      {
        q: 'Comment réserver directement un circuit privé avec Dambulla ?',
        a: 'Envoyez vos dates par le formulaire ou par WhatsApp. Notre équipe locale au Sri Lanka prépare l’itinéraire, le chauffeur et les hôtels, puis vous envoie un devis gratuit. Vous réservez directement chez nous, sans intermédiaire.',
      },
    ],
    ctaTitle: 'Réservez directement votre circuit privé : Dambulla',
    ctaBody: 'Nos excursions d’une journée dans le Triangle Culturel associent le temple des grottes d’or à la forteresse rocheuse de Sigiriya et, en option, à un safari aux éléphants sauvages, votre chauffeur guide gérant les horaires, les billets et la logistique des deux sites. Réservez directement auprès de notre équipe locale : devis gratuit, chauffeur et guide, sans intermédiaire.',
    ctaLabel: 'Demander un devis gratuit',
    relatedTours: [
      { pageId: 'sigiriyaDay', label: 'Excursion d’une journée à Sigiriya' },
      { pageId: 'tour7', label: 'Circuit privé de 7 jours au Sri Lanka' },
      { pageId: 'tour8', label: 'Circuit privé de 8 jours au Sri Lanka' },
      { pageId: 'tours', label: 'Tous nos circuits privés au Sri Lanka' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: 'Sigiriya' },
      { pageId: 'destKandy', label: 'Kandy' },
    ],
    relatedGuides: [
      { pageId: 'guideBestTime', label: 'Meilleure période pour visiter le Sri Lanka' },
      { pageId: 'guidePrivateDriver', label: 'Guide du chauffeur privé au Sri Lanka' },
    ],
  },

  it: {
    h1: 'Dambulla, Sri Lanka: il tempio delle grotte d’oro del Triangolo Culturale',
    lead: 'Cinque grotte scavate in un unico affioramento roccioso custodiscono oltre 2.000 anni di culto buddhista ininterrotto: 153 statue del Buddha, soffitti dipinti che coprono più di 2.100 metri quadrati e un tempio attivo che i pellegrini salgono ancora ogni giorno.',
    heroAlt: 'Statua dorata del Buddha e murales del tempio delle grotte a Dambulla',
    sections: [
      {
        title: 'Oltre due millenni di culto ininterrotto',
        body: 'La leggenda narra che il re Valagamba si rifugiò in queste grotte nel I secolo a.C. dopo essere stato cacciato da Anuradhapura, e giurò di costruirvi un tempio se avesse riconquistato il trono. Così fece, e Dambulla funziona da allora come luogo di culto attivo, uno dei siti religiosi ininterrotti più longevi dell’Asia meridionale.\n\nRe successivi aggiunsero statue, murales e santuari nel corso dei secoli, in particolare durante il periodo kandyano nel XVIII secolo, quando fu completata gran parte della vivace pittura visibile oggi. L’UNESCO ha inserito il complesso di grotte nel Patrimonio dell’Umanità nel 1991.',
      },
      {
        title: 'Cinque grotte, cinque atmosfere distinte',
        body: 'La Grotta 1, la “Grotta del Re Divino”, è incentrata su un Buddha sdraiato di 14 metri scolpito direttamente nella roccia. La Grotta 2, la più grande e visitata, custodisce 56 statue e dipinti sul soffitto che rappresentano fianco a fianco episodi chiave della vita del Buddha e della storia dello Sri Lanka.\n\nLe grotte più piccole, 3, 4 e 5, sono più tranquille e facili da trascurare, ma ricompensano una visita più lenta con gruppi di statue più intimi e murales in stili nettamente diversi, che riflettono diversi secoli di patronato reale.',
      },
      {
        title: 'Cosa fare a Dambulla',
        body: 'La salita dalla base all’ingresso delle grotte richiede 15 a 20 minuti su un sentiero pavimentato e scalinate, molto più dolce che a Sigiriya, con ampie vedute sulle pianure circostanti e, nelle giornate limpide, sulla stessa roccia di Sigiriya. È obbligatorio togliersi le scarpe all’ingresso e portarle attraverso tutte le cinque grotte, quindi una piccola borsa è utile.\n\nUna nuova statua dorata del Buddha, alta oltre 30 metri, si trova alla base vicino al museo e offre una sosta semplice e climatizzata prima o dopo la salita, utile per i viaggiatori che abbinano Dambulla a Sigiriya nella stessa giornata.',
      },
      {
        title: 'Consigli pratici per la visita',
        body: 'È richiesto un abbigliamento modesto ovunque: spalle e ginocchia coperte e le scarpe si tolgono completamente all’ingresso delle grotte; i calzini sono quindi utili, poiché i pavimenti in pietra possono scaldarsi a mezzogiorno. La fotografia è generalmente consentita, ma non con il flash vicino alle statue.\n\nDambulla si combina naturalmente con Sigiriya in un’unica giornata, e visitare prima Dambulla al mattino più fresco, poi Sigiriya una volta calato l’afflusso iniziale, funziona generalmente meglio dell’ordine inverso.',
      },
      {
        title: 'Clima a Dambulla',
        body: 'Come Sigiriya, Dambulla si trova nella zona secca ed è comoda da visitare quasi tutto l’anno, con il periodo da gennaio ad aprile generalmente il più secco e caldo. Le grotte stesse restano relativamente fresche indipendentemente dal tempo esterno, poiché lo sperone roccioso offre ombra e isolamento naturali.\n\nI temporali pomeridiani sono più frequenti da ottobre a dicembre; il sentiero pavimentato di accesso può diventare scivoloso, rendendo preferibili le visite al mattino in quel periodo.',
      },
      {
        title: 'Attrazioni nei dintorni da abbinare',
        body: 'La fortezza rocciosa di Sigiriya è a soli venti minuti e rappresenta di gran lunga l’abbinamento più comune per un’escursione di un giorno. Kandy si trova a circa due ore a sud, una naturale tappa successiva per chi si dirige verso l’entroterra collinare dopo il Triangolo Culturale.\n\nLe aree di raduno degli elefanti selvatici nei parchi nazionali di Minneriya e Kaudulla sono a 30 a 40 minuti a nord est, particolarmente gratificanti da luglio a ottobre quando grandi mandrie si riuniscono lungo le rive dei bacini.',
      },
      {
        title: 'Dove alloggiare',
        body: 'La città di Dambulla offre un pratico mix di hotel di fascia media e guesthouse, comodo per una partenza mattutina verso le grotte, mentre il vicino villaggio di Habarana offre una base più panoramica con lodge nella giungla e alloggi con vista lago, molti orientati verso la roccia di Sigiriya in lontananza.\n\nEntrambe le basi funzionano bene per un itinerario nel Triangolo Culturale; Habarana offre generalmente un soggiorno più tranquillo e verde a un prezzo simile.',
      },
      {
        title: 'Dove mangiare intorno a Dambulla',
        body: 'I buffet di riso e curry pensati per i gruppi in gita giornaliera sono comuni lungo la strada principale tra Dambulla e Sigiriya, comodi per un pranzo rapido e abbondante tra una visita e l’altra. Diversi ristoranti qui offrono una selezione di curry davvero ampia, poiché il volume di viaggiatori in transito sostiene più varietà rispetto ai centri più piccoli.\n\nPer una cena più tranquilla, i lodge di Habarana servono spesso pasti all’aperto con vista su risaie o piccoli laghi, un contrasto piacevole rispetto alle soste pranzo lungo la strada.',
      },
    ],
    faq: [
      {
        q: 'Quanto tempo richiede la visita al tempio delle grotte di Dambulla?',
        a: 'La maggior parte dei visitatori impiega 60 a 90 minuti per vedere comodamente tutte le cinque grotte, inclusa la salita dalla base. Aggiungete tempo extra se volete visitare anche la statua dorata del Buddha e il piccolo museo all’ingresso.',
      },
      {
        q: 'Dambulla vale la visita se vedo anche Sigiriya?',
        a: 'Sì, i due siti distano solo venti minuti e sono quasi sempre visitati insieme. Dambulla offre un contrasto più dolce e ombreggiato rispetto alla scalata esposta di Sigiriya, e insieme coprono sia la storia religiosa che quella reale della regione.',
      },
      {
        q: 'Cosa dovrei indossare per visitare il tempio delle grotte di Dambulla?',
        a: 'È richiesto un abbigliamento modesto che copra spalle e ginocchia, e le scarpe devono essere tolte all’ingresso delle grotte. Portate calzini se siete sensibili ai pavimenti in pietra caldi, e una piccola borsa per portare le scarpe attraverso le cinque grotte.',
      },
      {
        q: 'È consentito fotografare all’interno delle grotte?',
        a: 'La fotografia è generalmente consentita, ma non con il flash vicino ai soffitti dipinti e alle statue, sia per proteggere le opere d’arte sia per rispetto verso questo luogo di culto attivo.',
      },
      {
        q: 'Qual è il momento migliore della giornata per visitare Dambulla?',
        a: 'Le visite al mattino sono più fresche e meno affollate, particolarmente utili se prevedete di continuare verso Sigiriya lo stesso giorno. Anche i pavimenti in pietra delle grotte restano notevolmente più freschi sotto i piedi nelle prime ore del giorno.',
      },
      {
        q: 'Come posso prenotare direttamente un tour privato che include Dambulla?',
        a: 'Inviateci le date dal modulo o su WhatsApp. Il nostro team locale in Sri Lanka prepara itinerario, autista e hotel e vi manda un preventivo gratuito. Prenotate direttamente con noi, senza intermediari.',
      },
    ],
    ctaTitle: 'Prenotate direttamente il vostro tour privato: Dambulla',
    ctaBody: 'I nostri tour di un giorno nel Triangolo Culturale abbinano il tempio delle grotte d’oro alla fortezza rocciosa di Sigiriya e, come opzione, a un safari tra gli elefanti selvatici, con il vostro autista guida che gestisce tempistiche, biglietti e la logistica di entrambi i siti. Prenotate direttamente con il nostro team locale: preventivo gratuito, autista e guida, senza intermediari.',
    ctaLabel: 'Richiedi un preventivo gratuito',
    relatedTours: [
      { pageId: 'sigiriyaDay', label: 'Tour di un giorno a Sigiriya' },
      { pageId: 'tour7', label: 'Tour privato di 7 giorni in Sri Lanka' },
      { pageId: 'tour8', label: 'Tour privato di 8 giorni in Sri Lanka' },
      { pageId: 'tours', label: 'Tutti i nostri tour privati in Sri Lanka' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: 'Sigiriya' },
      { pageId: 'destKandy', label: 'Kandy' },
    ],
    relatedGuides: [
      { pageId: 'guideBestTime', label: 'Periodo migliore per visitare lo Sri Lanka' },
      { pageId: 'guidePrivateDriver', label: 'Guida all’autista privato in Sri Lanka' },
    ],
  },

  es: {
    h1: 'Dambulla, Sri Lanka: el templo de las cuevas doradas del Triángulo Cultural',
    lead: 'Cinco cuevas excavadas en un único afloramiento rocoso conservan más de 2.000 años de culto budista ininterrumpido: 153 estatuas de Buda, techos pintados que cubren más de 2.100 metros cuadrados y un templo activo al que los peregrinos siguen subiendo cada día.',
    heroAlt: 'Estatua dorada de Buda y murales del templo de las cuevas en Dambulla',
    sections: [
      {
        title: 'Más de dos milenios de culto ininterrumpido',
        body: 'La leyenda cuenta que el rey Valagamba se refugió en estas cuevas en el siglo I a.C. tras ser expulsado de Anuradhapura, y prometió construir aquí un templo si recuperaba su trono. Así lo hizo, y Dambulla ha funcionado desde entonces como un lugar de culto activo, uno de los sitios religiosos ininterrumpidos más antiguos del sur de Asia.\n\nReyes sucesivos añadieron estatuas, murales y santuarios a lo largo de los siglos, sobre todo durante el periodo candiano en el siglo XVIII, cuando se completó gran parte de la vívida pintura que se ve hoy. La UNESCO declaró el complejo de cuevas Patrimonio de la Humanidad en 1991.',
      },
      {
        title: 'Cinco cuevas, cinco atmósferas distintas',
        body: 'La Cueva 1, la «Cueva del Rey Divino», se centra en un Buda reclinado de 14 metros esculpido directamente en la roca. La Cueva 2, la más grande y visitada, alberga 56 estatuas y pinturas en el techo que representan lado a lado episodios clave de la vida de Buda y de la historia de Sri Lanka.\n\nLas cuevas más pequeñas, 3, 4 y 5, son más tranquilas y fáciles de pasar por alto, pero recompensan una visita más pausada con agrupaciones de estatuas más íntimas y murales en estilos claramente distintos, reflejo de diferentes siglos de patronazgo real.',
      },
      {
        title: 'Qué hacer en Dambulla',
        body: 'La subida desde la base hasta la entrada de las cuevas dura entre 15 y 20 minutos por un camino pavimentado y escalinatas, considerablemente más suave que en Sigiriya, con amplias vistas sobre las llanuras circundantes y, en días claros, la propia roca de Sigiriya. Es obligatorio quitarse el calzado en la entrada y llevarlo durante las cinco cuevas, así que una bolsa pequeña ayuda.\n\nUna nueva estatua dorada de Buda, de más de 30 metros de altura, se alza en la base cerca del museo y ofrece una parada sencilla y con aire acondicionado antes o después de la subida, útil para quienes combinan Dambulla con Sigiriya el mismo día.',
      },
      {
        title: 'Consejos prácticos para la visita',
        body: 'Se requiere vestimenta recatada en todo momento (hombros y rodillas cubiertos) y el calzado se retira completamente en la entrada de las cuevas, así que merece la pena llevar calcetines, ya que los suelos de piedra pueden calentarse al mediodía. La fotografía suele estar permitida, pero no con flash cerca de las estatuas.\n\nDambulla se combina de forma natural con Sigiriya en un mismo día, y visitar primero Dambulla por la mañana, más fresca, y después Sigiriya una vez pasada la avalancha inicial, suele funcionar mejor que el orden inverso.',
      },
      {
        title: 'Clima en Dambulla',
        body: 'Igual que Sigiriya, Dambulla se encuentra en la zona seca y es cómoda de visitar casi todo el año, siendo enero a abril generalmente el periodo más seco y caluroso. Las propias cuevas se mantienen relativamente frescas sin importar el clima exterior, ya que el saliente rocoso proporciona sombra y aislamiento naturales.\n\nLas tormentas de la tarde son más frecuentes de octubre a diciembre; el camino pavimentado de acceso puede volverse resbaladizo, por lo que las visitas matutinas son preferibles en ese periodo.',
      },
      {
        title: 'Atracciones cercanas para combinar',
        body: 'La Fortaleza Rocosa de Sigiriya está a solo veinte minutos y es, con diferencia, la combinación más habitual para una excursión de un día. Kandy se encuentra a unas dos horas al sur, una siguiente parada natural para quienes se dirigen hacia las tierras altas tras el Triángulo Cultural.\n\nLas zonas de concentración de elefantes salvajes en los parques nacionales de Minneriya y Kaudulla están a 30 a 40 minutos al noreste, especialmente gratificantes de julio a octubre, cuando grandes manadas se reúnen junto a las orillas de los embalses.',
      },
      {
        title: 'Dónde alojarse',
        body: 'La propia localidad de Dambulla ofrece una mezcla práctica de hoteles de gama media y casas de huéspedes, cómoda para salir temprano hacia las cuevas, mientras que el cercano pueblo de Habarana ofrece una base más pintoresca con lodges en la selva y alojamientos con vista al lago, muchos orientados hacia la roca de Sigiriya en la distancia.\n\nAmbas bases funcionan bien para un itinerario por el Triángulo Cultural; Habarana suele ofrecer una estancia más tranquila y verde a un precio similar.',
      },
      {
        title: 'Dónde comer cerca de Dambulla',
        body: 'Los bufes de arroz con curry pensados para grupos de excursión de un día son habituales a lo largo de la carretera principal entre Dambulla y Sigiriya, prácticos para un almuerzo rápido y abundante entre visitas. Varios restaurantes aquí ofrecen una selección de curry realmente amplia, ya que el volumen de viajeros de paso sostiene más variedad que en poblaciones más pequeñas.\n\nPara una cena más tranquila, los lodges de Habarana suelen servir comidas al aire libre con vistas a arrozales o pequeños lagos, un contraste agradable con las paradas de almuerzo junto a la carretera.',
      },
    ],
    faq: [
      {
        q: '¿Cuánto dura la visita al templo de las cuevas de Dambulla?',
        a: 'La mayoría de los visitantes necesita entre 60 y 90 minutos para ver cómodamente las cinco cuevas, incluida la subida desde la base. Añada tiempo extra si también quiere visitar la estatua dorada de Buda y el pequeño museo de la entrada.',
      },
      {
        q: '¿Merece la pena Dambulla si también voy a ver Sigiriya?',
        a: 'Sí: ambos lugares están a solo veinte minutos entre sí y casi siempre se visitan juntos. Dambulla ofrece un contraste más suave y sombreado frente a la expuesta subida de Sigiriya, y juntos cubren tanto la historia religiosa como la real de la región.',
      },
      {
        q: '¿Qué debo ponerme para visitar el templo de las cuevas de Dambulla?',
        a: 'Se requiere ropa recatada que cubra hombros y rodillas, y el calzado debe retirarse en la entrada de las cuevas. Lleve calcetines si es sensible a los suelos de piedra calientes, y una bolsa pequeña para llevar su calzado por las cinco cuevas.',
      },
      {
        q: '¿Se puede fotografiar dentro de las cuevas?',
        a: 'La fotografía suele estar permitida, pero no con flash cerca de los techos pintados y las estatuas, tanto para proteger las obras de arte como por respeto a este lugar de culto activo.',
      },
      {
        q: '¿Cuál es el mejor momento del día para visitar Dambulla?',
        a: 'Las visitas por la mañana son más frescas y menos concurridas, especialmente útil si planea continuar hacia Sigiriya el mismo día. Los suelos de piedra de las cuevas también se mantienen notablemente más frescos bajo los pies temprano en el día.',
      },
      {
        q: '¿A qué distancia está Dambulla de Colombo?',
        a: 'Unas 4 o 5 horas en coche, según el tráfico. La mayoría de los viajeros llega a Dambulla de camino a Sigiriya o desde Kandy, a unas 2 horas al sur.',
      },
      {
        q: '¿Cómo reservo directamente un circuito privado que incluya Dambulla?',
        a: 'Envíenos sus fechas desde el formulario o por WhatsApp. Nuestro equipo local en Sri Lanka prepara itinerario, chófer y hoteles y le envía un presupuesto gratuito. Reserve directamente con nosotros, sin intermediarios.',
      },
    ],
    ctaTitle: 'Reserve directamente su circuito privado: Dambulla',
    ctaBody: 'Nuestros tours de un día por el Triángulo Cultural combinan el templo de las cuevas doradas con la Fortaleza Rocosa de Sigiriya y, opcionalmente, un safari de elefantes salvajes, con su chofer guía gestionando los horarios, las entradas y la logística de ambos lugares. Reserve directamente con nuestro equipo local: presupuesto gratuito, chófer y guía, sin intermediarios.',
    ctaLabel: 'Solicitar presupuesto gratuito',
    relatedTours: [
      { pageId: 'sigiriyaDay', label: 'Tour de un día a Sigiriya' },
      { pageId: 'tour7', label: 'Tour privado de 7 días por Sri Lanka' },
      { pageId: 'tour8', label: 'Tour privado de 8 días por Sri Lanka' },
      { pageId: 'tours', label: 'Todos nuestros circuitos privados por Sri Lanka' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: 'Sigiriya' },
      { pageId: 'destKandy', label: 'Kandy' },
    ],
    relatedGuides: [
      { pageId: 'guideBestTime', label: 'Mejor época para visitar Sri Lanka' },
      { pageId: 'guidePrivateDriver', label: 'Guía del chofer privado en Sri Lanka' },
    ],
  },

  pl: {
    h1: 'Dambulla, Sri Lanka: Złota Świątynia Jaskiniowa w Trójkącie Kulturowym',
    lead: 'Pięć jaskiń wykutych w jednym skalnym wzgórzu przechowuje ponad 2000 lat nieprzerwanego kultu buddyjskiego: 153 posągi Buddy, malowane sufity na ponad 2100 metrach kwadratowych oraz działającą świątynię, na którą pielgrzymi wciąż wchodzą codziennie.',
    heroAlt: 'Złoty posąg Buddy i malowidła świątyni jaskiniowej w Dambulli',
    sections: [
      {
        title: 'Ponad dwa tysiąclecia nieprzerwanego kultu',
        body: 'Legenda mówi, że król Valagamba schronił się w tych jaskiniach w I wieku p.n.e. po wygnaniu z Anuradhapury i przysiągł zbudować tu świątynię, jeśli odzyska tron. Uczynił tak, a Dambulla od tego czasu funkcjonuje jako aktywne miejsce kultu, jedno z najdłużej nieprzerwanie działających miejsc religijnych w Azji Południowej.\n\nKolejni królowie dodawali posągi, malowidła i sanktuaria przez wieki, zwłaszcza w okresie kandyjskim w XVIII wieku, kiedy powstała znaczna część żywej dziś kolorystyki. UNESCO wpisało kompleks jaskiń na Listę Światowego Dziedzictwa w 1991 roku.',
      },
      {
        title: 'Pięć jaskiń, pięć odmiennych atmosfer',
        body: 'Jaskinia 1, „Jaskinia Boskiego Króla”, skupia się na 14 metrowym leżącym Buddzie wykutym prosto w skale. Jaskinia 2, największa i najczęściej odwiedzana, zawiera 56 posągów i malowidła na sufitach przedstawiające obok siebie kluczowe wydarzenia z życia Buddy i historii Sri Lanki.\n\nMniejsze jaskinie 3, 4 i 5 są spokojniejsze i łatwo je przeoczyć, ale wolniejsza wizyta wynagradza bardziej intymnymi grupami posągów i malowidłami w wyraźnie różnych stylach, odzwierciedlających różne wieki królewskiego patronatu.',
      },
      {
        title: 'Co robić w Dambulli',
        body: 'Podejście od podstawy do wejścia do jaskiń zajmuje 15 do 20 minut po utwardzonej ścieżce i schodach, znacznie łagodniejsze niż w Sigiriyi, z szerokimi widokami na otaczające równiny i, w pogodny dzień, na samą skałę Sigiriya. Przy wejściu obowiązuje zdjęcie butów, które trzeba nieść przez wszystkie pięć jaskiń, przydaje się mała torba.\n\nNowy złoty posąg Buddy, o wysokości ponad 30 metrów, stoi u podstawy blisko muzeum i stanowi łatwy, klimatyzowany przystanek przed lub po podejściu, przydatny dla podróżnych łączących Dambullę z Sigiriyą tego samego dnia.',
      },
      {
        title: 'Praktyczne wskazówki dla zwiedzających',
        body: 'Skromny strój jest wymagany na całym terenie (zakryte ramiona i kolana), a buty są zdejmowane całkowicie przy wejściu do jaskiń, więc warto nosić skarpetki, bo kamienne podłogi mogą być gorące w południe. Fotografowanie jest ogólnie dozwolone, ale nie z lampą błyskową w pobliżu posągów.\n\nDambulla naturalnie łączy się z Sigiriyą w jeden dzień, a odwiedzenie najpierw Dambulli w chłodniejszy poranek, a potem Sigiriyi, gdy pierwszy tłum już zejdzie, zwykle działa lepiej niż odwrotna kolejność.',
      },
      {
        title: 'Pogoda w Dambulli',
        body: 'Podobnie jak Sigiriya, Dambulla leży w suchej strefie i jest wygodna do zwiedzania przez prawie cały rok, przy czym od stycznia do kwietnia to zwykle najsuchszy i najgorętszy okres. Same jaskinie pozostają relatywnie chłodne niezależnie od pogody na zewnątrz, ponieważ skalny nawis zapewnia naturalny cień i izolację.\n\nPopołudniowe burze są częstsze od października do grudnia; utwardzona ścieżka dojściową może wtedy stać się śliska, dlatego w tym okresie lepsze są poranne wizyty.',
      },
      {
        title: 'Atrakcje w okolicy warte połączenia',
        body: 'Skalna forteca Sigiriya jest tylko dwadzieścia minut stąd i to zdecydowanie najczęstsze połączenie na jednodniową wycieczkę. Kandy leży około dwóch godzin na południe, naturalny kolejny przystanek dla podróżnych kierujących się w góry po Trójkącie Kulturowym.\n\nTereny zbierania się dzikich słoni w parkach narodowych Minneriya i Kaudulla są 30 do 40 minut na północny wschód, szczególnie satysfakcjonujące od lipca do października, gdy duże stada gromadzą się wzdłuż brzegów zbiorników.',
      },
      {
        title: 'Gdzie się zatrzymać',
        body: 'Samo miasto Dambulla oferuje praktyczną mieszankę hoteli średniej klasy i pensjonatów, wygodną na wczesny start do jaskiń, natomiast pobliska wioska Habarana oferuje bardziej krajobrazową bazę z domkami w dżungli i obiektami z widokiem na jezioro, wiele zorientowanych na widok skały Sigiriya w oddali.\n\nOba miejsca dobrze działają jako baza na trasę po Trójkącie Kulturowym; Habarana zwykle oferuje spokojniejszy, bardziej zielony pobyt w podobnej cenie.',
      },
      {
        title: 'Gdzie zjeść w okolicy Dambulli',
        body: 'Bufety z ryżem i curry przeznaczone dla grup wycieczkowych są powszechne wzdłuż głównej drogi Dambulla i Sigiriya, wygodne na szybki, sycący obiad między atrakcjami. Kilka restauracji tutaj oferuje naprawdę szeroki wybór curry, ponieważ liczba przejezdnych podróżnych wspiera większą różnorodność niż mniejsze miasteczka.\n\nNa spokojniejsza kolacje hotele w Habaranie często serwują posiłki na świeżym powietrzu z widokiem na pola ryżowe lub małe jeziora, przyjemny kontrast wobec przydrożnych miejsc na obiad.',
      },
    ],
    faq: [
      {
        q: 'Jak długo trwa wizyta w Świątyni Jaskiniowej w Dambulli?',
        a: 'Większości zwiedzających wystarczy 60 do 90 minut, by spokojnie zobaczyć wszystkie pięć jaskiń, wliczając podejście od podstawy. Dodaj dodatkowy czas, jeśli chcesz też odwiedzić złoty posąg Buddy i małe muzeum przy wejściu.',
      },
      {
        q: 'Czy warto odwiedzić Dambullę, jeśli zobaczę też Sigiriyę?',
        a: 'Tak, oba miejsca są w odległości tylko dwudziestu minut i prawie zawsze odwiedzane razem. Dambulla oferuje łagodniejszy, zacieniony kontrast do eksponowanej wspinaczki na Sigiriyę, a razem pokrywają zarówno religijną, jak i królewską historię regionu.',
      },
      {
        q: 'Co powinienem nosić do Świątyni Jaskiniowej w Dambulli?',
        a: 'Wymagany jest skromny strój zakrywający ramiona i kolana, a buty muszą być zdjęte przy wejściu do jaskiń. Weź skarpetki, jeśli jesteś wrażliwy na gorące kamienne podłogi, oraz małą torbę na buty do noszenia przez wszystkie pięć jaskiń.',
      },
      {
        q: 'Czy fotografowanie wewnątrz jaskiń jest dozwolone?',
        a: 'Fotografowanie ogólnie jest dozwolone, ale nie z lampą błyskową w pobliżu malowanych sufitów i posągów, zarówno dla ochrony dzieł sztuki, jak i z szacunku dla aktywnego miejsca kultu.',
      },
      {
        q: 'Jaka jest najlepsza pora dnia na wizytę w Dambulli?',
        a: 'Poranne wizyty są chłodniejsze i mniej zatłoczone, szczególnie przydatne, jeśli planujesz kontynuować podróż do Sigiriyi tego samego dnia. Kamienne podłogi w jaskiniach również pozostają wyraźnie chłodniejsze pod stopami wcześnie rano.',
      },
      {
        q: 'Jak bezpośrednio zarezerwować prywatną wycieczkę, która obejmuje Dambullę?',
        a: 'Wyślij nam terminy przez formularz lub WhatsApp. Nasz lokalny zespół na Sri Lance przygotuje trasę, kierowcę i hotele oraz wyśle bezpłatną wycenę. Rezerwujesz bezpośrednio z nami, bez pośredników.',
      },
    ],
    ctaTitle: 'Zarezerwuj bezpośrednio prywatną wycieczkę: Dambulla',
    ctaBody: 'Nasze jednodniowe wycieczki po Trójkącie Kulturowym łączą Złota Świątynię Jaskiniowa ze Skalną Fortecą Sigiriya i opcjonalnym safari po dzikie słonie, a Twój kierowca przewodnik zajmuje się harmonogramem, biletami i logistyką obu miejsc. Rezerwuj bezpośrednio z naszym lokalnym zespołem: bezpłatna wycena, kierowca i przewodnik, bez pośredników.',
    ctaLabel: 'Poproś o bezpłatną wycenę',
    relatedTours: [
      { pageId: 'sigiriyaDay', label: 'Jednodniowa wycieczka do Sigiriyi' },
      { pageId: 'tour7', label: '7 dniowa prywatna wycieczka po Sri Lance' },
      { pageId: 'tour8', label: '8 dniowa prywatna wycieczka po Sri Lance' },
      { pageId: 'tours', label: 'Wszystkie nasze prywatne wycieczki po Sri Lance' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: 'Sigiriya' },
      { pageId: 'destKandy', label: 'Kandy' },
    ],
    relatedGuides: [
      { pageId: 'guideBestTime', label: 'Najlepszy czas na wizytę na Sri Lance' },
      { pageId: 'guidePrivateDriver', label: 'Przewodnik po prywatnych kierowcach na Sri Lance' },
    ],
  },

  ru: {
    h1: 'Дамбулла, Шри Ланка: Золотой пещерный храм Культурного треугольника',
    lead: 'Пять пещер, вырезанных в одном скальном массиве, хранят более 2000 лет непрерывного буддийского культа: 153 статуи Будды, расписные потолки площадью более 2100 квадратных метров и действующий храм, куда паломники до сих пор поднимаются каждый день.',
    heroAlt: 'Золотая статуя Будды и росписи пещерного храма в Дамбулле',
    sections: [
      {
        title: 'Более двух тысячелетий непрерывного культа',
        body: 'По легенде, царь Валагамба укрылся в этих пещерах в I веке до н.э. после изгнания из Анурадхапуры и дал обет построить здесь храм, если вернёт себе трон. Он это сделал, и с тех пор Дамбулла действует как активное место культа, один из самых давно непрерывно действующих религиозных объектов Южной Азии.\n\nСменявшие друг друга цари добавляли статуи, росписи и святыни на протяжении веков, особенно в кандийский период в XVIII веке, когда была завершена большая часть яркой живописи, видимой сегодня. В 1991 году ЮНЕСКО включила пещерный комплекс в список Всемирного наследия.',
      },
      {
        title: 'Пять пещер, пять разных атмосфер',
        body: 'Пещера 1, «Пещера Божественного Царя», строится вокруг лежащего Будды длиной 14 метров, вырезанного прямо в скале. Пещера 2, самая большая и посещаемая, хранит 56 статуй и росписи на потолке, изображающие ключевые моменты из жизни Будды и истории Шри Ланки.\n\nМеньшие пещеры 3, 4 и 5 более тихие и легко упускаются из внимания, но вознаграждают неспешный визит более камерными группами статуй и росписями в заметно разных стилях, отражающих разные века королевского покровительства.',
      },
      {
        title: 'Что посмотреть и сделать в Дамбулле',
        body: 'Подъём от подножия к входу в пещеры занимает от 15 до 20 минут по вымощенной тропе и лестнице; подъём значительно мягче, чем в Сигирии, с широкими видами на окружающие равнины и, в ясный день, на саму скалу Сигирии. При входе требуется снять обувь и нести её через все пять пещер, поэтому небольшая сумка будет полезна.\n\nНовая золотая статуя Будды высотой более 30 метров стоит у подножия рядом с музеем и служит простой остановкой в тени до или после подъёма, удобной для путешественников, совмещающих Дамбуллу с Сигирией в один день.',
      },
      {
        title: 'Практические советы для посещения',
        body: 'Повсюду требуется скромная одежда: закрытые плечи и колени, а обувь полностью снимается при входе в пещеры; поэтому стоит надеть носки, так как каменные полы могут быть горячими в полдень. Фотографирование обычно разрешено, но вспышку возле статуй использовать нельзя.\n\nДамбулла естественно сочетается с Сигирией в один день, и посещение сначала Дамбуллы в более прохладное утро, а затем Сигирии, когда первый наплыв посетителей спадёт, обычно работает лучше, чем обратный порядок.',
      },
      {
        title: 'Погода в Дамбулле',
        body: 'Как и Сигирия, Дамбулла находится в засушливой зоне и удобна для посещения почти весь год, при этом с января по апрель обычно самый сухой и жаркий период. Сами пещеры остаются относительно прохладными независимо от погоды снаружи, поскольку скальный навес обеспечивает естественную тень и изоляцию.\n\nПослеполуденные грозы чаще случаются с октября по декабрь; вымощенная подходная тропа может стать скользкой, поэтому в этот период предпочтительны утренние визиты.',
      },
      {
        title: 'Что посмотреть в окрестностях',
        body: 'Скальная крепость Сигирия находится всего в двадцати минутах езды, и это безусловно самое распространённое сочетание для однодневной поездки. Канди расположен примерно в двух часах езды на юг, и это естественная следующая остановка для путешественников, направляющихся в горную местность после Культурного треугольника.\n\nМеста сбора диких слонов в национальных парках Миннерия и Каудулла находятся в пределах от 30 до 40 минут езды от города, особенно впечатляющие с июля по октябрь, когда большие стада собираются вдоль берегов водоёмов.',
      },
      {
        title: 'Где остановиться',
        body: 'Сам городок Дамбулла предлагает практичное сочетание отелей среднего класса и гостевых домов, удобное для раннего старта к пещерам, а близкая деревня Хабарана предлагает более живописную базу с небольшими отелями в джунглях и жильём с видом на озеро, многие ориентированы на вид на скалу Сигирия в отдалении.\n\nОба варианта хорошо работают как база для маршрута по Культурному треугольнику; Хабарана обычно предлагает более спокойное, зелёное пребывание по схожей цене.',
      },
      {
        title: 'Где поесть в районе Дамбуллы',
        body: 'Буфеты с рисом и карри, рассчитанные на группы однодневных туров, распространены вдоль главной дороги между Дамбуллой и Сигирией, удобны для быстрого, сытного обеда между осмотрами. Несколько ресторанов здесь предлагают действительно широкий выбор карри, поскольку поток проезжающих путешественников поддерживает большее разнообразие, чем в небольших городках.\n\nДля более спокойного ужина небольшие отели в Хабаране часто подают еду на открытом воздухе с видом на рисовые поля или небольшие озёра, и это приятный контраст с обеденными местами у дороги.',
      },
    ],
    faq: [
      {
        q: 'Сколько времени занимает посещение пещерного храма Дамбулла?',
        a: 'Большинству посетителей нужно от 60 до 90 минут, чтобы спокойно осмотреть все пять пещер, включая подъём от подножия. Добавьте время, если хотите также посетить золотую статую Будды и небольшой музей у входа.',
      },
      {
        q: 'Стоит ли посещать Дамбуллу, если я также увижу Сигирию?',
        a: 'Да, эти два места находятся всего в двадцати минутах друг от друга и почти всегда посещаются вместе. Дамбулла предлагает более мягкий, тенистый контраст открытому подъёму на Сигирию, а вместе они охватывают и религиозную, и королевскую историю региона.',
      },
      {
        q: 'Что надеть для посещения пещерного храма Дамбулла?',
        a: 'Требуется скромная одежда, закрывающая плечи и колени, а обувь нужно снять при входе в пещеры. Возьмите носки, если чувствительны к горячим каменным полам, и небольшую сумку, чтобы нести обувь через все пять пещер.',
      },
      {
        q: 'Разрешена ли фотосъёмка внутри пещер?',
        a: 'Обычная фотосъёмка, как правило, разрешена, но вспышку возле расписных потолков и статуй использовать нельзя, как для защиты произведений искусства, так и из уважения к этому действующему месту культа.',
      },
      {
        q: 'Какое лучшее время дня для посещения Дамбуллы?',
        a: 'Утренние визиты прохладнее и менее многолюдны, что особенно полезно, если вы планируете продолжить путь в Сигирию в тот же день. Каменные полы в пещерах также остаются заметно прохладнее под ногами в начале дня.',
      },
      {
        q: 'Как далеко Дамбулла от Коломбо?',
        a: 'Примерно от 4 до 5 часов езды, в зависимости от трафика. Большинство путешественников останавливаются в Дамбулле по пути в Сигирию или приезжают из Канди, которая находится примерно в двух часах езды к югу.',
      },
      {
        q: 'Как напрямую забронировать частный тур, включающий Дамбуллу?',
        a: 'Отправьте нам даты через форму на сайте или в WhatsApp. Наша местная команда на Шри Ланке подготовит маршрут, водителя и отели и пришлёт бесплатный расчёт. Вы бронируете напрямую у нас, без посредников.',
      },
    ],
    ctaTitle: 'Забронируйте частный тур напрямую: Дамбулла',
    ctaBody: 'Наши однодневные туры по Культурному треугольнику объединяют Золотой пещерный храм со скальной крепостью Сигирия и, по желанию, сафари к диким слонам. Водитель, он же гид, берёт на себя расписание, билеты и логистику обоих объектов. Бронируйте напрямую у нашей местной команды: бесплатный расчёт, водитель и гид, без посредников.',
    ctaLabel: 'Получить бесплатный расчёт',
    relatedTours: [
      { pageId: 'sigiriyaDay', label: 'Однодневный тур в Сигирию' },
      { pageId: 'tour7', label: 'Частный тур по Шри Ланке на 7 дней' },
      { pageId: 'tour8', label: 'Частный тур по Шри Ланке на 8 дней' },
      { pageId: 'tours', label: 'Все наши частные туры по Шри Ланке' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: 'Сигирия' },
      { pageId: 'destKandy', label: 'Канди' },
    ],
    relatedGuides: [
      { pageId: 'guideBestTime', label: 'Лучшее время для поездки в Шри Ланку' },
      { pageId: 'guidePrivateDriver', label: 'Гид по частным водителям Шри Ланки' },
    ],
  },
  nl: {
    h1: 'Dambulla, Sri Lanka: de gouden grottentempel van de Culturele Driehoek',
    lead: 'Vijf grotten, uitgehakt in één rotsformatie, bewaren meer dan 2.000 jaar ononderbroken boeddhistische verering: 153 boeddhabeelden, beschilderde plafonds van meer dan 2.100 vierkante meter, en een tempel die nog in gebruik is en waar pelgrims nog elke dag naartoe klimmen.',
    heroAlt: 'Gouden boeddhabeeld en muurschilderingen in de grottentempel van Dambulla',
    sections: [
      {
        id: 'history',
        title: 'Meer dan twee millennia ononderbroken verering',
        body: 'Volgens de overlevering zocht koning Valagamba in de 1e eeuw v.Chr. zijn toevlucht in deze grotten nadat hij uit Anuradhapura was verdreven. Hij zwoer hier een tempel te bouwen als hij zijn troon zou heroveren. Dat deed hij, en sindsdien is Dambulla een actieve gebedsplaats, een van de religieuze plaatsen in het zuiden van Azië met de langste ononderbroken geschiedenis.\n\nOpeenvolgende koningen voegden door de eeuwen heen beelden, muurschilderingen en schrijnen toe, vooral in de Kandyaanse periode in de 18e eeuw, toen een groot deel van de levendige schilderingen die u vandaag ziet werd voltooid. UNESCO zette het grottencomplex in 1991 op de Werelderfgoedlijst.',
      },
      {
        id: 'culture',
        title: 'Vijf grotten, vijf eigen sferen',
        body: 'Grot 1, de Grot van de Goddelijke Koning, draait om een 14 meter lange liggende Boeddha die rechtstreeks uit de rots is gehakt. Grot 2, de grootste en meest bezochte, telt 56 beelden en plafondschilderingen die belangrijke momenten uit het leven van de Boeddha en de geschiedenis van Sri Lanka naast elkaar tonen.\n\nDe kleinere grotten 3, 4 en 5 zijn rustiger en u ziet ze makkelijk over het hoofd. Een langzamer bezoek loont, met intiemere groepen beelden en muurschilderingen in duidelijk verschillende stijlen. Die stijlen weerspiegelen verschillende eeuwen van koninklijke steun.',
      },
      {
        id: 'thingsToDo',
        title: 'Wat u in Dambulla kunt doen',
        body: 'De klim vanaf de voet naar de grotingang duurt 15 tot 20 minuten over een verhard pad en een trap, duidelijk milder dan Sigiriya. U kijkt uit over de omliggende vlakte, en op een heldere dag ziet u de rots van Sigiriya zelf. Bij de ingang doet u uw schoenen uit en neemt u ze door alle vijf de grotten mee. Een kleine tas helpt.\n\nEen nieuw gouden boeddhabeeld van meer dan 30 meter hoog staat aan de voet bij het museum. Het is een makkelijke stop in een geklimatiseerde ruimte voor of na de klim, een welkome pauze voor reizigers die Dambulla en Sigiriya op dezelfde dag combineren.',
      },
      {
        id: 'travelTips',
        title: 'Praktische tips voor uw bezoek',
        body: 'Overal geldt gepaste kleding: schouders en knieën bedekt. Bij de grotingang doet u uw schoenen helemaal uit. Sokken zijn de moeite waard, want de stenen vloeren kunnen rond het middaguur heet zijn. Fotograferen mag doorgaans wel, flitsen bij de beelden niet.\n\nDambulla laat zich vanzelf met Sigiriya op één dag combineren. Eerst Dambulla in de koelere ochtend, en daarna Sigiriya wanneer de eerste drukte is weggeëbd, werkt meestal beter dan de omgekeerde volgorde.',
      },
      {
        id: 'weather',
        title: 'Het weer in Dambulla',
        body: 'Net als Sigiriya ligt Dambulla in de droge zone en is een bezoek het grootste deel van het jaar aangenaam. Januari tot april is doorgaans de droogste en heetste periode. De grotten zelf blijven relatief koel, ongeacht het weer buiten, omdat de overhangende rots natuurlijke schaduw en isolatie geeft.\n\nOnweersbuien in de middag komen vaker voor van oktober tot december. Het verharde toegangspad kan dan glad worden, dus een bezoek in de ochtend heeft in die periode de voorkeur.',
      },
      {
        id: 'nearby',
        title: 'Bezienswaardigheden in de buurt die u kunt combineren',
        body: 'De rotsvesting van Sigiriya ligt op slechts twintig minuten en is verreweg de meest gekozen combinatie voor een dagtocht. Kandy ligt ongeveer twee uur naar het zuiden, een logische volgende stop voor reizigers die na de Culturele Driehoek het heuvelland in trekken.\n\nDe verzamelplaatsen van wilde olifanten in de nationale parken Minneriya en Kaudulla liggen 30 tot 40 minuten naar het noordoosten. Vooral van juli tot oktober is dat de moeite waard, wanneer grote kuddes zich langs de oevers van de stuwmeren verzamelen.',
      },
      {
        id: 'hotels',
        title: 'Waar u overnacht',
        body: 'Dambulla zelf heeft een praktische mix van hotels in het middensegment en gastverblijven, handig voor een vroege start naar de grotten. Het nabijgelegen dorp Habarana is een mooiere uitvalsbasis, met lodges in de jungle en verblijven met uitzicht op het meer. Veel daarvan kijken uit op de rots van Sigiriya in de verte.\n\nBeide bases werken goed voor een route door de Culturele Driehoek. Habarana biedt doorgaans een rustiger en groener verblijf voor een vergelijkbare prijs.',
      },
      {
        id: 'restaurants',
        title: 'Eten rond Dambulla',
        body: 'Buffetten met rijst en curry voor dagtochtgroepen zijn gebruikelijk langs de hoofdweg tussen Dambulla en Sigiriya. Dat is handig voor een snelle, voedzame lunch tussen de bezienswaardigheden door. Verschillende restaurants serveren hier een echt breed curryaanbod, omdat de stroom doorgaande reizigers meer variatie draagt dan kleinere plaatsen aankunnen.\n\nVoor een rustiger diner serveren lodges in Habarana vaak maaltijden in de openlucht, met uitzicht op rijstvelden of kleine meren. Dat is een prettig contrast met de lunchplekken langs de weg.',
      },
    ],
    faq: [
      {
        q: 'Hoe lang duurt een bezoek aan de grottentempel van Dambulla?',
        a: 'De meeste bezoekers hebben 60 tot 90 minuten nodig om alle vijf de grotten rustig te zien, inclusief de wandeling omhoog vanaf de voet. Reken extra tijd als u ook het gouden boeddhabeeld en het kleine museum bij de ingang wilt bezoeken.',
      },
      {
        q: 'Is Dambulla de moeite waard als u ook Sigiriya bezoekt?',
        a: 'Ja. De twee plekken liggen slechts twintig minuten uit elkaar en worden bijna altijd samen bezocht. Dambulla biedt een milder, beschaduwd contrast met de open beklimming van Sigiriya. Samen dekken ze de religieuze en de koninklijke geschiedenis van de streek.',
      },
      {
        q: 'Wat trekt u aan voor een bezoek aan de grottentempel van Dambulla?',
        a: 'Gepaste kleding die schouders en knieën bedekt is verplicht, en bij de grotingang moet u uw schoenen uitdoen. Neemt u sokken mee als u gevoelig bent voor hete stenen vloeren, en een kleine tas om uw schoenen door alle vijf de grotten te dragen.',
      },
      {
        q: 'Mag u in de grotten fotograferen?',
        a: 'Gewoon fotograferen mag meestal wel, maar flitsen is niet toegestaan bij de beschilderde plafonds en beelden. Dat beschermt het kunstwerk en toont respect voor de actieve gebedsplaats.',
      },
      {
        q: 'Wat is het beste moment van de dag om Dambulla te bezoeken?',
        a: 'Een bezoek in de ochtend is koeler en minder druk, vooral handig als u dezelfde dag nog doorreist naar Sigiriya. Ook de stenen vloeren in de grotten blijven vroeg op de dag merkbaar koeler onder de voeten.',
      },
      {
        q: 'Hoe ver is Dambulla van Colombo?',
        a: 'Ongeveer 4 tot 5 uur rijden, afhankelijk van het verkeer. De meeste reizigers stoppen in Dambulla op weg naar Sigiriya, of komen er vanuit Kandy, dat ongeveer twee uur naar het zuiden ligt.',
      },
      {
        q: 'Hoe boek ik rechtstreeks een privétour met Dambulla?',
        a: 'Stuur ons uw reisdata via het formulier op de website of via WhatsApp. Ons lokale team in Sri Lanka stelt een route met chauffeur en hotels samen en stuurt u een gratis offerte. U boekt rechtstreeks bij ons, zonder tussenpersonen.',
      },
    ],
    ctaTitle: 'Boek rechtstreeks uw privétour: Dambulla',
    ctaBody: 'Onze dagtochten door de Culturele Driehoek koppelen de gouden grottentempel aan de rotsvesting van Sigiriya en een optionele safari met wilde olifanten. Uw chauffeurgids regelt het tijdschema, de toegangskaarten en de praktische gang van zaken bij het betreden en verlaten van beide plekken. Boek rechtstreeks bij ons lokale team: gratis offerte, chauffeur en gids, zonder tussenpersonen.',
    ctaLabel: 'Vraag een gratis offerte aan',
    relatedTours: [
      { pageId: 'sigiriyaDay', label: 'Dagtocht naar Sigiriya' },
      { pageId: 'tour7', label: 'Privérondreis Sri Lanka van 7 dagen' },
      { pageId: 'tour8', label: 'Privérondreis Sri Lanka van 8 dagen' },
      { pageId: 'tours', label: 'Al onze privétours door Sri Lanka' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: 'Sigiriya' },
      { pageId: 'destKandy', label: 'Kandy' },
    ],
    relatedGuides: [
      { pageId: 'guideBestTime', label: 'Beste reistijd voor Sri Lanka' },
      { pageId: 'guidePrivateDriver', label: 'Gids privéchauffeur Sri Lanka' },
    ],
  },
  ja: {
    h1: 'スリランカのダンブッラ：文化三角地帯の黄金寺院',
    lead:
      '一つの岩山に刻まれた5つの石窟に、2,000年以上続く仏教の礼拝が息づいています。153体の仏像、2,100平方メートルを超える天井画があり、巡礼者が今も毎日登る、現役の寺院です。',
    heroAlt: 'ダンブッラの黄金の仏像と石窟寺院の壁画',
    sections: [
      {
        title: '2,000年以上続く礼拝',
        body: '伝説によると、紀元前1世紀に、ヴァラガンバ王が、アヌラーダプラを追われた後、この石窟に身を寄せ、王位を取り戻したらここに寺院を建てると誓いました。王は王位を取り戻し、以来、ダンブッラは現役の礼拝の場として機能し、南アジアで最も長く途切れない宗教の場の一つです。\n\n歴代の王が、何世紀にもわたり、像、壁画、祠堂を加え、特に、現在の鮮やかな絵の多くが完成した18世紀のキャンディ朝の時代に増えました。ユネスコは、1991年に石窟群を世界遺産に登録しました。',
      },
      {
        title: '5つの石窟、5つの異なる雰囲気',
        body: '第1窟「神聖な王の洞窟」は、岩から直接彫られた、長さ14メートルの涅槃仏が中心です。最大で、最も多くの人が訪れる第2窟には、56体の像と、釈迦の生涯の重要な出来事と、スリランカの歴史を並べて描いた天井画があります。\n\n小さな第3窟、第4窟、第5窟は、より静かで見落としやすいですが、ゆっくり訪れると、より親密な像のグループと、異なる世紀の王の庇護を映した、明らかに異なる様式の壁画に出会えます。',
      },
      {
        title: 'ダンブッラでの過ごし方',
        body: '麓から石窟の入口までの登りは、舗装された道と階段で15分から20分で、シーギリヤよりかなり緩やかです。周囲の平野の広い景色が見え、晴れた日にはシーギリヤ・ロックも見えます。入口で靴を脱ぐ必要があり、5つの石窟すべてを持って歩くため、小さなバッグが便利です。\n\n高さ30メートルを超える新しい黄金の仏像が、博物館近くの麓に立ち、登る前後に、エアコンの効いた立ち寄り先として気軽に訪れられ、ダンブッラとシーギリヤを同じ日に回る方にも、便利な休憩になります。',
      },
      {
        title: '訪れる際の実用的なヒント',
        body: '全体を通して控えめな服装が必要で、肩と膝を隠し、石窟の入口で靴を完全に脱ぎます。正午の石の床は熱くなるため、靴下をおすすめします。撮影は一般的に許可されますが、像へのフラッシュ撮影は禁止です。\n\nダンブッラは、シーギリヤと1日で組み合わせるのが自然で、涼しい午前にダンブッラを先に、最初の混雑が落ち着いてからシーギリヤに行くほうが、逆の順番より向くことが多いです。',
      },
      {
        title: 'ダンブッラの天気',
        body: 'シーギリヤと同じく、ダンブッラは乾燥地帯にあり、一年のほとんどで快適に訪れられ、1月から4月が通常、最も乾燥して暑い時期です。石窟は、張り出した岩が自然の日陰と断熱になるため、外の天気に関わらず、比較的涼しく保たれます。\n\n午後の雷雨は、10月から12月に多く、舗装された参道が滑りやすくなることがあるため、その時期は午前の訪問をおすすめします。',
      },
      {
        title: '組み合わせたい近くの見どころ',
        body: 'シーギリヤ・ロックの要塞は、わずか20分の距離で、1日旅行の組み合わせとして断然多いです。キャンディは、約2時間南にあり、文化三角地帯の後に高原地帯へ向かう旅行者の、自然な次の立ち寄り先です。\n\n野生のゾウが集まる、ミンネリヤとカウドゥッラ国立公園は、北東に30分から40分で、特に、大きな群れが貯水池の岸に集まる7月から10月が見応えがあります。',
      },
      {
        title: '宿泊先',
        body: 'ダンブッラの町自体には、石窟への早朝の出発に便利な、中級ホテルとゲストハウスが揃っています。近くのハバラナの村は、ジャングルのロッジと湖が見える宿があり、遠くのシーギリヤ・ロックの眺めに向いたものが多く、より景色のよい拠点になります。\n\nどちらも文化三角地帯の旅程に向き、ハバラナは、同じ価格帯で、より静かで緑豊かな滞在になることが多いです。',
      },
      {
        title: 'ダンブッラ周辺での食事',
        body: 'ダンブッラとシーギリヤの間の大通り沿いには、日帰りツアーの団体向けの、ライスカレーのビュッフェが多く、観光の合間に、手早くお腹いっぱいになる昼食に便利です。通る旅行者の数が多く、小さな町より多様なカレーを出せるため、品数が非常に豊富な店もいくつかあります。\n\n静かな夕食には、ハバラナのロッジで、水田や小さな湖を望む屋外の食事が楽しめることが多く、道沿いの昼食の店との気持ちのよい対比になります。',
      },
    ],
    faq: [
      {
        q: 'ダンブッラ石窟寺院の見学には、どのくらいかかりますか？',
        a: 'ほとんどの方は、麓からの登りを含め、5つの石窟を楽に見るのに60分から90分かかります。入口の黄金の仏像と小さな博物館も訪れる場合は、時間を追加してください。',
      },
      {
        q: 'シーギリヤも見る場合でも、ダンブッラは訪れる価値がありますか？',
        a: 'はい。二つの場所はわずか20分の距離で、ほぼ必ず一緒に訪れます。ダンブッラは、日陰の穏やかな場所で、シーギリヤの日差しの中の岩登りと対照的で、二つを合わせると、この地域の宗教と王宮の歴史の両方を巡れます。',
      },
      {
        q: 'ダンブッラ石窟寺院を訪れるとき、どんな服装がよいですか？',
        a: '肩と膝を隠す控えめな服装が必要で、石窟の入口で靴を脱ぎます。熱い石の床が苦手な方は靴下を、5つの石窟を通して靴を運ぶための小さなバッグをお持ちください。',
      },
      {
        q: '石窟の中で、撮影はできますか？',
        a: '通常の撮影は一般的に許可されますが、絵画の天井と像の近くでのフラッシュ撮影は、美術品を守るため、また現役の礼拝の場への敬意から、禁止されています。',
      },
      {
        q: 'ダンブッラを訪れるのに最適な時間帯はいつですか？',
        a: '午前は涼しく人も少なく、同じ日にシーギリヤへ続ける場合に特に便利です。石窟内の石の床も、早い時間は足元が明らかに涼しいです。',
      },
      {
        q: 'ダンブッラは、コロンボからどのくらいですか？',
        a: '交通状況によりますが、道路でおよそ4時間から5時間です。ほとんどの方は、シーギリヤへの途中、または約2時間南のキャンディから、ダンブッラに着きます。',
      },
    ],
    ctaTitle: 'ダンブッラとシーギリヤの貸切日帰りツアーを予約',
    ctaBody: '文化三角地帯の日帰りツアーでは、黄金寺院と、シーギリヤ・ロックの要塞、オプションの野生のゾウのサファリを組み合わせます。ドライバーガイドが、時間、チケット、二つの場所の歩く動線を管理します。直接予約して、無料でお見積もりを受け取れます。',
    ctaLabel: '無料でお見積もり',
    relatedTours: [
      { pageId: 'sigiriyaDay', label: 'シーギリヤ日帰りツアー' },
      { pageId: 'tour7', label: '7日間のスリランカ貸切ツアー' },
      { pageId: 'tour8', label: '8日間のスリランカ貸切ツアー' },
      { pageId: 'tours', label: 'スリランカ貸切ツアーの全プラン' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: 'シーギリヤ' },
      { pageId: 'destKandy', label: 'キャンディ' },
    ],
    relatedGuides: [
      { pageId: 'guideBestTime', label: 'スリランカを訪れるのに最適な時期' },
      { pageId: 'guidePrivateDriver', label: 'スリランカの専用車ドライバーガイド' },
    ],
  },
  zh: {
    h1: '斯里蘭卡丹布勒：文化三角區的黃金石窟寺',
    lead:
      '五座開鑿在同一塊岩石上的洞窟，承載了兩千多年不間斷的佛教信仰：153尊佛像、覆蓋超過2,100平方公尺的彩繪天花板，以及朝聖者至今每天都會攀登前來的現役寺廟。',
    heroAlt: '丹布勒的金色佛像與石窟寺壁畫',
    sections: [
      {
        title: '兩千多年不間斷的信仰',
        body:
          '傳說瓦拉甘巴國王在公元前1世紀被逐出阿努拉德普勒後，曾在這些洞窟避難，並發誓若奪回王位就在此興建寺廟。他做到了，丹布勒從此一直是現役的禮拜場所，成為南亞延續最久的宗教聖地之一。\n\n歷代國王在數個世紀裡陸續增添佛像、壁畫與殿堂，其中最著名的是18世紀的康提時期，今日所見的許多鮮豔彩繪就是在那時完成的。聯合國教科文組織於1991年將這個石窟群列為世界遺產。',
      },
      {
        title: '五座洞窟，五種氛圍',
        body:
          '第1窟「神王洞」以一尊直接從岩石雕成、長14公尺的臥佛為中心。第2窟是最大也最多人參觀的洞窟，有56尊佛像，天花板彩繪並列描繪佛陀生平與斯里蘭卡歷史的重要事件。\n\n較小的第3、4、5窟比較安靜，容易被忽略，但放慢腳步參觀會有收穫，有更親密的佛像群與風格明顯不同的壁畫，反映了不同世紀的王室贊助。',
      },
      {
        title: '在丹布勒可以做什麼',
        body:
          '從山腳登上洞窟入口，沿著鋪好的步道與階梯需要15至20分鐘，比錫吉里耶輕鬆許多，沿途可遠眺周圍平原，天氣晴朗時還能看到錫吉里耶岩。入口處必須脫鞋，並且要拿著鞋走過五座洞窟，所以帶個小袋子很方便。\n\n山腳博物館附近矗立著一尊新的金色大佛，高逾30公尺，在登山前後都是輕鬆的停留點，也是同一天安排丹布勒與錫吉里耶的旅客可以利用的休息處。',
      },
      {
        title: '參觀實用提醒',
        body:
          '全程需要穿著端莊：遮蓋肩膀與膝蓋，並且在洞窟入口必須完全脫鞋，所以建議穿襪子，因為中午石板地面可能很燙。一般允許拍照，但不可對佛像使用閃光燈。\n\n丹布勒很適合與錫吉里耶安排在同一天，先在較涼爽的早晨參觀丹布勒，等最初的人潮散去後再去錫吉里耶，通常比反過來更順。',
      },
      {
        title: '丹布勒的天氣',
        body:
          '和錫吉里耶一樣，丹布勒位於乾燥地帶，全年大部分時間都適合參觀，1月至4月通常是最乾燥也最炎熱的時期。無論外面天氣如何，洞窟內部都相對涼爽，因為岩石懸崖提供天然的遮蔭與隔熱。\n\n10月至12月午後雷陣雨較常見，鋪設的步道可能變滑，所以這段期間建議安排在早上參觀。',
      },
      {
        title: '值得搭配的附近景點',
        body:
          '錫吉里耶岩石堡壘只需二十分鐘車程，是單日行程最常見的搭配。康提在南方約兩小時車程，是離開文化三角區前往高地的旅客自然的下一站。\n\n東北方30至40分鐘車程外的明尼里亞與考杜拉國家公園是野生大象聚集地，7月至10月尤其精彩，大批象群會聚集在水庫岸邊。',
      },
      {
        title: '住宿建議',
        body:
          '丹布勒鎮本身有實用的中價位飯店與民宿，方便清晨前往石窟寺；附近的哈巴拉納村則是景色更優美的住宿據點，有叢林旅館與湖景住宿，許多都朝向遠方的錫吉里耶岩。\n\n兩處都很適合文化三角區行程；哈巴拉納通常在相近價位下提供更安靜、更綠意盎然的住宿。',
      },
      {
        title: '丹布勒周邊的飲食',
        body:
          '丹布勒與錫吉里耶之間的主要道路沿線，有許多針對一日遊團體的飯咖哩自助餐，方便在景點之間快速吃一頓飽足的午餐。這裡有幾家餐廳提供真正豐富的咖哩選擇，因為來往旅客的數量可以支撐比小鎮更多樣的菜色。\n\n若想要更安靜的晚餐，哈巴拉納的旅館常提供俯瞰稻田或小湖的露天餐點，與路邊的午餐地點形成愉快的對比。',
      },
    ],
    faq: [
      {
        q: '參觀丹布勒石窟寺需要多久？',
        a: '大多數旅客需要60至90分鐘，才能舒適地看完五座洞窟，包括從山腳走上去的時間。如果還想參觀入口處的金色大佛與小型博物館，請多預留一些時間。',
      },
      {
        q: '如果也要去錫吉里耶，丹布勒還值得去嗎？',
        a: '值得。這兩處景點相距只有二十分鐘，幾乎總是一起參觀。丹布勒與錫吉里耶裸露的攀岩形成較輕鬆、有遮蔭的對比，兩者結合涵蓋了該地區的宗教與王室歷史。',
      },
      {
        q: '參觀丹布勒石窟寺要穿什麼？',
        a: '需要穿著遮蓋肩膀與膝蓋的端莊衣物，並在洞窟入口脫鞋。如果您怕燙腳，請帶襪子，也請準備一個小袋子，用來拿著鞋走過五座洞窟。',
      },
      {
        q: '洞窟內可以拍照嗎？',
        a: '一般允許拍照，但在彩繪天花板與佛像附近不可使用閃光燈，這是為了保護藝術品，也出於對現役禮拜場所的尊重。',
      },
      {
        q: '一天中什麼時間參觀丹布勒最好？',
        a: '早上參觀較涼爽也較不擁擠，如果計畫當天繼續前往錫吉里耶尤其有用。洞窟內的石板地面在較早的時段，腳下也明顯較涼。',
      },
      {
        q: '丹布勒離可倫坡多遠？',
        a: '陸路約4至5小時，視交通而定。大多數旅客是在前往錫吉里耶途中，或從南方約2小時車程的康提前往丹布勒。',
      },
    ],
    ctaTitle: '預訂丹布勒與錫吉里耶專屬一日遊',
    ctaBody:
      '我們的文化三角區一日遊，把黃金石窟寺與錫吉里耶岩石堡壘結合，並可選擇加上野生大象野生動物遊。您的司機兼導遊負責掌握時間、門票與兩處景點的步行安排。直接預訂，免費報價。',
    ctaLabel: '免費報價',
    relatedTours: [
      { pageId: 'sigiriyaDay', label: '錫吉里耶一日遊' },
      { pageId: 'tour7', label: '7天斯里蘭卡專屬包車之旅' },
      { pageId: 'tour8', label: '8天斯里蘭卡專屬包車之旅' },
      { pageId: 'tours', label: '所有斯里蘭卡專屬包車行程方案' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: '錫吉里耶' },
      { pageId: 'destKandy', label: '康提' },
    ],
    relatedGuides: [
      { pageId: 'guideBestTime', label: '斯里蘭卡最佳造訪時間' },
      { pageId: 'guidePrivateDriver', label: '斯里蘭卡專屬司機兼導遊' },
    ],
  },
};
