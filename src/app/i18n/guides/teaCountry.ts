import type { ArticleContent } from '../articles/types';

/**
 * Sri Lanka tea country guide (pageId: guideTeaCountry).
 * English is the full BaseArticle; other locales overlay text by index.
 */
export const TEA_COUNTRY_GUIDE: ArticleContent = {
  en: {
    h1: 'Sri Lanka Tea Country Guide: Plantations, Trains and Hill Towns',
    lead: 'The hill country between Kandy and Ella is cooler, greener and slower paced than the coast, a landscape of contoured tea bushes, colonial bungalows and misty ridges linked by one of Asia’s great scenic train rides. Knowing which towns to stay in, what a factory tour involves and how to dress for 15°C mornings makes the difference between a damp overnight stop and a highlight of the trip.',
    heroImage: 'assets/img/mainpage/6.webp',
    heroAlt: 'Rows of tea bushes on a Sri Lankan hill country plantation',
    sections: [
      {
        id: 'overview',
        title: 'What “tea country” covers on a typical itinerary',
        body: 'Most round tours cross the hills in two or three days, often Kandy → Nuwara Eliya → Ella, with optional stops at a plantation or viewpoint. Elevations range from about 500 m near Kandy to over 1,800 m at Horton Plains. Temperatures drop quickly and rain arrives without much warning.\n\nThis is not a single town but a corridor of valleys and peaks; you experience it by train, short walks and one or two overnight bases rather than a checklist of ticketed monuments.',
      },
      {
        id: 'nuwaraEliya',
        title: 'Nuwara Eliya: colonial hill station and high gardens',
        body: 'Known as “Little England,” Nuwara Eliya sits around 1,900 m with chilly nights, Tudor style facades and racecourse turf that feels incongruous in the tropics. Pedro Estate and Mackwoods (Damro) offer factory tours and tasting; Gregory Lake adds boat rides when weather cooperates.\n\nIt works well for travellers who want a formal garden atmosphere and cooler sleeping temperatures. Pack warm layers: hotel rooms often lack heating and damp laundry dries slowly.',
      },
      {
        id: 'ella',
        title: 'Ella: views, walks and a relaxed backpacker hub',
        body: 'Ella has become the hill country’s social centre: small guesthouses, cafes and hikes to Little Adam’s Peak and Ella Rock. Nine Arch Bridge is best timed for a passing train (check the daily schedule with your driver). The town suits active travellers who prefer informal stays over colonial polish.\n\nWeather is unpredictable: a clear sunrise can turn to cloud by noon. Allow a full day here rather than a drive through if views matter to you.',
      },
      {
        id: 'kandyLink',
        title: 'Kandy’s link to tea gateway to the hills',
        body: 'Kandy itself is a cultural city (Temple of the Tooth, botanical gardens), but it is also the usual start of the ascent toward tea country. The Peradeniya gardens include spice beds and mature trees that frame the transition from lowland heat to hill country cool.\n\nSome tours skip overnight in Nuwara Eliya and instead ride the train from Kandy toward Ella, stopping briefly at a plantation en route, a sensible compression if time is tight, though you trade depth for pace.',
      },
      {
        id: 'plantationsAndTrain',
        title: 'Plantation visits vs factory tours and the scenic train',
        body: 'A working factory tour shows withering, rolling, fermenting and packing, informative but sometimes loud and industrial; tastings at the end are the reward. Plantation walks across terraced fields are gentler and better for photos, especially early morning when pickers are active and light is soft.\n\nThe Kandy to Badulla line (often ridden Kandy to Ella or Nanu Oya to Ella) is the headline journey: reserve seats in observation or first class when possible, keep bags light for station steps and expect delays; the views are the point, not punctuality.',
      },
      {
        id: 'packingClimate',
        title: 'Cool climate packing and practical tips',
        body: 'Pack a fleece or light jacket, closed shoes with grip for wet platforms and a rain shell, since umbrellas struggle in hill wind. Sunscreen still matters at altitude; UV is strong when clouds break.\n\nMotion sickness affects some travellers on winding hill roads; sit forward, avoid heavy curry lunches before long drives and build in stops at viewpoints rather than rushing arrival times. Tea country rewards slow mornings: a misty terrace with a cup of orange pekoe beats another hour in the car.',
      },
    ],
    faq: [
      {
        q: 'How many days should I spend in tea country?',
        a: 'Two nights (often Nuwara Eliya and Ella, or Kandy plus Ella) fits most one week tours. One night is rushed; three allows slower walks and better weather luck.',
      },
      {
        q: 'Is the Kandy to Ella train worth it?',
        a: 'Yes, for scenery. Book reserved seats ahead in peak season, travel daytime, and treat delays as part of the experience. Many travellers ride one segment and drive the rest.',
      },
      {
        q: 'What should I wear in Nuwara Eliya?',
        a: 'Layers: T shirt by day, sweater or fleece at night. Closed, grippy shoes for wet paths; a rain jacket year round.',
      },
      {
        q: 'Can I visit a tea factory with children?',
        a: 'Most welcome families; tours involve machinery noise and hot surfaces, so hold hands on factory floors and skip if very young children are sensitive to loud environments.',
      },
      {
        q: 'Nuwara Eliya or Ella where to stay?',
        a: 'Nuwara Eliya for colonial cool and gardens; Ella for hikes, cafes and Nine Arch Bridge. Many itineraries include one night in each.',
      },
      {
        q: 'How do I book a tea country tour in Sri Lanka directly?',
        a: 'Tell us your dates and whether you want a tea factory, the Kandy to Ella train or Horton Plains. Our local team builds the route and sends a free quote. You book directly with us.',
      },
    ],
    ctaTitle: 'Weave tea country into your private route',
    ctaBody: 'Tell us your dates and fitness level and we will balance train segments, plantation stops and hill town nights without overloading driving days. Book direct with our local team: free quote, English speaking chauffeur guide, no middlemen.',
    ctaLabel: 'Get a free quote',
    relatedTours: [
      { pageId: 'tour7', label: '7 Day Sri Lanka Private Tour' },
      { pageId: 'ellaDay', label: 'Ella Day Tour' },
      { pageId: 'kandyDay', label: 'Kandy Day Tour' },
      { pageId: 'tours', label: 'All Sri Lanka private tour packages' },
    ],
    relatedDestinations: [
      { pageId: 'destElla', label: 'Ella' },
      { pageId: 'destKandy', label: 'Kandy' },
    ],
    relatedGuides: [
      { pageId: 'guideBestTime', label: 'Best Time to Visit Sri Lanka' },
      { pageId: 'guidePacking', label: 'Sri Lanka Packing Guide' },
      { pageId: 'guidePrivateDriver', label: 'Private Driver Guide' },
    ],
  },

  de: {
    h1: 'Sri Lanka Teeland: Plantagen, Zugfahrt und Orte im Hochland',
    lead: 'Das Hochland zwischen Kandy und Ella ist kühler, grüner und ruhiger als die Küste: eine Landschaft aus Teesträuchern an den Hängen, Kolonialbungalows und Nebelkämmen, verbunden durch eine der schönsten Zugfahrten Asiens. Wer weiß, in welchen Orten man übernachtet, wie eine Fabrikführung abläuft und wie man sich für Morgen mit 15 °C kleidet, macht aus einem feuchten Zwischenstopp einen Höhepunkt der Reise.',
    heroAlt: 'Teeplantage im Hochland von Sri Lanka mit Teepflückerinnen',
    sections: [
      {
        title: 'Was „Teeland“ auf einer typischen Route umfasst',
        body: 'Die meisten Rundreisen queren das Hochland in zwei oder drei Tagen, oft von Kandy über Nuwara Eliya nach Ella, mit optionalen Stopps an einer Plantage oder einem Aussichtspunkt. Die Höhen reichen von etwa 500 m bei Kandy bis über 1.800 m an den Horton Plains. Die Temperaturen sinken schnell, und Regen kommt ohne große Vorwarnung.\n\nEs ist kein einzelner Ort, sondern ein Korridor aus Tälern und Gipfeln. Sie erleben ihn mit dem Zug, auf kurzen Spaziergängen und in ein oder zwei Übernachtungsorten und nicht an einer Liste von Denkmälern mit Eintritt.',
      },
      {
        title: 'Nuwara Eliya: koloniale Bergstadt und hohe Gärten',
        body: 'Nuwara Eliya, „Little England“ genannt, liegt auf etwa 1.900 m mit kühlen Nächten, Fassaden im Tudorstil und einer Pferderennbahn, die in den Tropen fehl am Platz wirkt. Pedro Estate und Mackwoods (Damro) bieten Fabrikführungen und Verkostungen, am Gregory Lake gibt es bei gutem Wetter Bootsfahrten.\n\nDer Ort passt zu Reisenden, die formale Gartenatmosphäre und kühlere Schlaftemperaturen mögen. Packen Sie warme Schichten ein: Hotelzimmer haben oft keine Heizung, und feuchte Wäsche trocknet langsam.',
      },
      {
        title: 'Ella: Aussichten, Wanderungen und ein entspannter Treffpunkt',
        body: 'Ella ist zum gesellschaftlichen Zentrum des Hochlands geworden: kleine Gästehäuser, Cafés und Wanderungen zum Little Adams Peak und zum Ella Rock. Die Nine Arch Bridge sehen Sie am besten bei einem durchfahrenden Zug (fragen Sie Ihren Fahrer nach dem aktuellen Fahrplan). Der Ort passt zu aktiven Reisenden, die informelle Unterkünfte dem kolonialen Schliff vorziehen.\n\nDas Wetter ist unberechenbar: Ein klarer Sonnenaufgang kann bis Mittag in Wolken übergehen. Planen Sie hier einen vollen Tag ein und fahren Sie nicht nur durch, wenn Ihnen die Aussicht wichtig ist.',
      },
      {
        title: 'Kandy als Tor zum Teeland',
        body: 'Kandy selbst ist eine Kulturstadt (Zahntempel, Botanischer Garten), aber auch der übliche Startpunkt für den Aufstieg ins Teeland. Die Gärten von Peradeniya haben Gewürzbeete und alte Bäume, die den Übergang von der Hitze des Tieflands zur Kühle des Hochlands einrahmen.\n\nManche Rundreisen lassen die Übernachtung in Nuwara Eliya aus und fahren stattdessen mit dem Zug von Kandy Richtung Ella, mit kurzem Halt an einer Plantage unterwegs. Das ist eine sinnvolle Verdichtung, wenn die Zeit knapp ist, auch wenn Sie Tiefe gegen Tempo tauschen.',
      },
      {
        title: 'Plantagenbesuch, Fabrikführung und die Zugfahrt',
        body: 'Eine Führung durch eine arbeitende Fabrik zeigt Welken, Rollen, Fermentieren und Verpacken, lehrreich, aber manchmal laut und industriell. Die Verkostung am Ende ist die Belohnung. Spaziergänge über Plantagen auf terrassierten Feldern sind sanfter und besser zum Fotografieren, besonders früh am Morgen, wenn die Pflückerinnen arbeiten und das Licht weich ist.\n\nDie Strecke von Kandy nach Badulla (oft von Kandy nach Ella oder von Nanu Oya nach Ella gefahren) ist die Hauptattraktion. Reservieren Sie nach Möglichkeit Plätze im Aussichtswagen oder in der ersten Klasse, halten Sie das Gepäck leicht für die Stufen an den Bahnhöfen und rechnen Sie mit Verspätungen. Es geht um die Aussicht, nicht um Pünktlichkeit.',
      },
      {
        title: 'Packen für kühles Klima und praktische Tipps',
        body: 'Packen Sie eine Fleecejacke oder leichte Jacke ein, geschlossene Schuhe mit Profil für nasse Bahnsteige und eine Regenjacke, denn Schirme haben im Wind des Hochlands wenig Chancen. Sonnencreme bleibt auch in der Höhe wichtig, die UV Strahlung ist stark, wenn die Wolken aufreißen.\n\nManche Reisende werden auf kurvigen Straßen im Hochland reisekrank. Setzen Sie sich nach vorn, meiden Sie schwere Currys zum Mittagessen vor langen Fahrten und planen Sie Halte an Aussichtspunkten ein, statt die Ankunftszeiten zu hetzen. Das Teeland belohnt langsame Morgen: Eine neblige Terrasse mit einer Tasse Orange Pekoe schlägt eine weitere Stunde im Auto.',
      },
    ],
    faq: [
      {
        q: 'Wie viele Tage sollte ich im Teeland verbringen?',
        a: 'Zwei Nächte (oft Nuwara Eliya und Ella oder Kandy plus Ella) passen für die meisten Rundreisen von einer Woche. Eine Nacht ist hektisch, bei drei Nächten gibt es langsamere Spaziergänge und mehr Chancen auf gutes Wetter.',
      },
      {
        q: 'Lohnt sich die Zugfahrt von Kandy nach Ella?',
        a: 'Ja, wegen der Landschaft. Reservieren Sie in der Hochsaison Sitzplätze im Voraus, fahren Sie tagsüber und sehen Sie Verspätungen als Teil des Erlebnisses. Viele Reisende fahren eine Etappe mit dem Zug und den Rest mit dem Auto.',
      },
      {
        q: 'Was sollte ich in Nuwara Eliya anziehen?',
        a: 'Schichten: tagsüber T Shirt, abends Pullover oder Fleece. Geschlossene Schuhe mit Profil für nasse Wege und das ganze Jahr eine Regenjacke.',
      },
      {
        q: 'Kann ich mit Kindern eine Teefabrik besuchen?',
        a: 'Die meisten Fabriken heißen Familien willkommen. Die Führungen bringen Maschinenlärm und heiße Oberflächen mit sich, halten Sie Kinder daher auf dem Fabrikboden an der Hand und lassen Sie es aus, wenn sehr kleine Kinder empfindlich auf Lärm reagieren.',
      },
      {
        q: 'Nuwara Eliya oder Ella: Wo sollte ich übernachten?',
        a: 'Nuwara Eliya für koloniale Kühle und Gärten, Ella für Wanderungen, Cafés und die Nine Arch Bridge. Viele Routen enthalten je eine Nacht an beiden Orten.',
      },
      {
        q: 'Wie buche ich eine Teeland Rundreise in Sri Lanka direkt?',
        a: 'Nennen Sie uns Ihre Reisedaten und ob Sie eine Teefabrik, die Zugfahrt von Kandy nach Ella oder die Horton Plains möchten. Unser lokales Team baut die Route und sendet ein kostenloses Angebot. Sie buchen direkt bei uns.',
      },
    ],
    ctaTitle: 'Das Teeland in Ihre private Route einbauen',
    ctaBody: 'Nennen Sie uns Ihre Reisedaten und Ihre Fitness, und wir verbinden Zugetappen, Plantagenstopps und Nächte in den Bergstädten, ohne die Fahrtage zu überladen. Buchen Sie direkt bei unserem lokalen Team: kostenloses Angebot, Fahrer und Guide in einem, keine Zwischenhändler.',
    ctaLabel: 'Kostenloses Angebot anfordern',
    relatedTours: [
      { pageId: 'tour7', label: '7 Tage Sri Lanka Rundreise' },
      { pageId: 'ellaDay', label: 'Ella Tagesausflug' },
      { pageId: 'kandyDay', label: 'Kandy Tagesausflug' },
      { pageId: 'tours', label: 'Alle privaten Sri Lanka Rundreisen' },
    ],
    relatedDestinations: [
      { pageId: 'destElla', label: 'Ella' },
      { pageId: 'destKandy', label: 'Kandy' },
    ],
    relatedGuides: [
      { pageId: 'guideBestTime', label: 'Beste Reisezeit für Sri Lanka' },
      { pageId: 'guidePacking', label: 'Sri Lanka Packliste' },
      { pageId: 'guidePrivateDriver', label: 'Privater Fahrer in Sri Lanka' },
    ],
  },

  fr: {
    h1: 'Pays du thé au Sri Lanka : plantations, trains et villes des hautes terres',
    lead: 'Les hautes terres entre Kandy et Ella sont plus fraîches, plus vertes et plus lentes que la côte : un paysage de théiers en courbes de niveau, de bungalows coloniaux et de crêtes dans la brume, relié par l’un des plus beaux trajets en train d’Asie. Savoir dans quelles villes dormir, ce que comprend une visite d’usine et comment s’habiller pour des matins à 15 °C fait la différence entre une étape humide et un temps fort du voyage.',
    heroAlt: 'Plantations de thé en terrasses dans les hautes terres du Sri Lanka près de Nuwara Eliya',
    sections: [
      {
        title: 'Ce que couvre le « pays du thé » dans un itinéraire classique',
        body: 'La plupart des circuits traversent les collines en deux ou trois jours, souvent Kandy, Nuwara Eliya puis Ella, avec des arrêts facultatifs dans une plantation ou à un point de vue. L’altitude va d’environ 500 m près de Kandy à plus de 1 800 m aux plaines de Horton. Les températures chutent vite et la pluie arrive sans grand avertissement.\n\nCe n’est pas une seule ville mais un couloir de vallées et de sommets : on le vit en train, en courtes promenades et avec une ou deux bases pour la nuit, plutôt qu’avec une liste de monuments payants.',
      },
      {
        title: 'Nuwara Eliya : station coloniale et jardins d’altitude',
        body: 'Surnommée « Little England », Nuwara Eliya se situe vers 1 900 m avec des nuits fraîches, des façades de style Tudor et un hippodrome dont la pelouse paraît incongrue sous les tropiques. Pedro Estate et Mackwoods (Damro) proposent visites d’usine et dégustations. Le lac Gregory ajoute des balades en bateau quand le temps le permet.\n\nC’est un bon choix pour ceux qui veulent une atmosphère de jardins soignés et des nuits plus fraîches. Emportez des couches chaudes : les chambres d’hôtel n’ont souvent pas de chauffage et le linge humide sèche lentement.',
      },
      {
        title: 'Ella : panoramas, balades et ambiance routard détendue',
        body: 'Ella est devenue le centre social des hautes terres : petites maisons d’hôtes, cafés et randonnées vers Little Adam’s Peak et Ella Rock. Le pont aux Neuf Arches se visite idéalement au passage d’un train (vérifiez l’horaire du jour avec votre chauffeur). La ville convient aux voyageurs actifs qui préfèrent les séjours informels au vernis colonial.\n\nLa météo est imprévisible : un lever de soleil dégagé peut se couvrir à midi. Prévoyez une journée entière sur place plutôt qu’un simple passage en voiture si la vue compte pour vous.',
      },
      {
        title: 'Kandy, porte d’entrée du pays du thé',
        body: 'Kandy est en soi une ville culturelle (temple de la Dent, jardin botanique), mais c’est aussi le point de départ habituel de la montée vers le pays du thé. Les jardins de Peradeniya comprennent des plates bandes d’épices et de grands arbres qui accompagnent le passage de la chaleur des plaines à la fraîcheur des hautes terres.\n\nCertains circuits sautent la nuit à Nuwara Eliya et prennent le train de Kandy vers Ella, avec un bref arrêt dans une plantation en chemin. C’est un raccourci raisonnable si le temps manque, mais on échange la profondeur contre le rythme.',
      },
      {
        title: 'Plantations, usines de thé et train panoramique',
        body: 'Une visite d’usine montre le flétrissage, le roulage, la fermentation et le conditionnement : instructive, mais parfois bruyante et industrielle, avec une dégustation en récompense à la fin. Les marches dans les plantations en terrasses sont plus douces et meilleures pour les photos, surtout tôt le matin quand les cueilleuses travaillent et que la lumière est tendre.\n\nLa ligne Kandy Badulla (souvent prise de Kandy à Ella ou de Nanu Oya à Ella) est le trajet phare : réservez si possible des places en voiture panoramique ou en première classe, voyagez léger pour les marches de gare et attendez vous à des retards. Les paysages sont l’intérêt, pas la ponctualité.',
      },
      {
        title: 'Climat frais : valise et conseils pratiques',
        body: 'Emportez un polaire ou une veste légère, des chaussures fermées avec de l’adhérence pour les quais mouillés et une veste imperméable, car les parapluies résistent mal au vent des collines. La crème solaire compte aussi en altitude : les UV sont forts quand les nuages se dégagent.\n\nLe mal des transports touche certains voyageurs sur les routes sinueuses : asseyez vous à l’avant, évitez les déjeuners très épicés avant les longs trajets et prévoyez des arrêts à des points de vue plutôt que de courir après l’heure d’arrivée. Le pays du thé récompense les matins lents : une terrasse dans la brume avec une tasse d’orange pekoe vaut mieux qu’une heure de plus en voiture.',
      },
    ],
    faq: [
      {
        q: 'Combien de jours passer dans le pays du thé ?',
        a: 'Deux nuits (souvent Nuwara Eliya et Ella, ou Kandy plus Ella) conviennent à la plupart des circuits d’une semaine. Une nuit est précipitée. Trois permettent des promenades plus lentes et plus de chances d’avoir du beau temps.',
      },
      {
        q: 'Le train de Kandy à Ella vaut il le coup ?',
        a: 'Oui, pour les paysages. Réservez des places à l’avance en haute saison, voyagez de jour et prenez les retards comme une partie de l’expérience. Beaucoup de voyageurs font un tronçon en train et le reste en voiture.',
      },
      {
        q: 'Que porter à Nuwara Eliya ?',
        a: 'Des couches : T shirt le jour, pull ou polaire le soir. Des chaussures fermées avec de l’adhérence pour les chemins humides, et une veste de pluie toute l’année.',
      },
      {
        q: 'Peut on visiter une usine de thé avec des enfants ?',
        a: 'La plupart accueillent les familles. Les visites impliquent du bruit de machines et des surfaces chaudes : tenez les par la main dans l’usine et renoncez si de très jeunes enfants sont sensibles aux environnements bruyants.',
      },
      {
        q: 'Nuwara Eliya ou Ella pour dormir ?',
        a: 'Nuwara Eliya pour la fraîcheur coloniale et les jardins. Ella pour les randonnées, les cafés et le pont aux Neuf Arches. Beaucoup d’itinéraires incluent une nuit dans chacune.',
      },
      {
        q: 'Comment réserver directement un circuit dans le pays du thé au Sri Lanka ?',
        a: 'Indiquez vos dates et si vous voulez une usine de thé, le train de Kandy à Ella ou les plaines de Horton. Notre équipe locale construit l’itinéraire et envoie un devis gratuit. Vous réservez en direct avec nous.',
      },
    ],
    ctaTitle: 'Intégrez le pays du thé à votre itinéraire privé',
    ctaBody: 'Indiquez vos dates et votre condition physique : nous équilibrons les tronçons en train, les arrêts en plantation et les nuits dans les villes des hautes terres sans surcharger les journées de route. Réservez en direct avec notre équipe locale : devis gratuit, chauffeur guide anglophone, sans intermédiaire.',
    ctaLabel: 'Demander un devis gratuit',
    relatedTours: [
      { pageId: 'tour7', label: 'Circuit de 7 jours au Sri Lanka' },
      { pageId: 'ellaDay', label: 'Excursion d’une journée à Ella' },
      { pageId: 'kandyDay', label: 'Excursion d’une journée à Kandy' },
      { pageId: 'tours', label: 'Tous nos circuits privés au Sri Lanka' },
    ],
    relatedDestinations: [
      { pageId: 'destElla', label: 'Ella' },
      { pageId: 'destKandy', label: 'Kandy' },
    ],
    relatedGuides: [
      { pageId: 'guideBestTime', label: 'Quand partir au Sri Lanka' },
      { pageId: 'guidePacking', label: 'Que mettre dans sa valise pour le Sri Lanka' },
      { pageId: 'guidePrivateDriver', label: 'Chauffeur privé au Sri Lanka' },
    ],
  },

  it: {
    h1: 'Terra del tè in Sri Lanka: piantagioni, treni e città degli altopiani',
    lead: 'Gli altopiani tra Kandy ed Ella sono più freschi, più verdi e più lenti della costa: un paesaggio di piante di tè a curve di livello, bungalow coloniali e creste nella nebbia, collegato da uno dei più bei viaggi in treno dell’Asia. Sapere in quali città dormire, cosa comprende la visita a una fabbrica e come vestirsi per mattine a 15 °C fa la differenza tra una tappa umida e un momento forte del viaggio.',
    heroAlt: 'Piantagioni di tè a terrazze negli altopiani dello Sri Lanka vicino a Nuwara Eliya',
    sections: [
      {
        title: 'Cosa comprende la “terra del tè” in un itinerario tipico',
        body: 'La maggior parte dei tour attraversa le colline in due o tre giorni, spesso Kandy, Nuwara Eliya e poi Ella, con soste facoltative in una piantagione o a un belvedere. L’altitudine va da circa 500 m vicino a Kandy a oltre 1.800 m a Horton Plains. Le temperature calano in fretta e la pioggia arriva senza molto preavviso.\n\nNon è una sola città ma un corridoio di valli e cime: lo si vive in treno, con brevi passeggiate e una o due basi per la notte, più che con un elenco di monumenti a pagamento.',
      },
      {
        title: 'Nuwara Eliya: stazione collinare coloniale e giardini d’altura',
        body: 'Soprannominata “Little England”, Nuwara Eliya sta attorno ai 1.900 m con notti fredde, facciate in stile Tudor e un ippodromo dal prato che sembra fuori luogo ai tropici. Pedro Estate e Mackwoods (Damro) offrono visite alla fabbrica e degustazioni. Il lago Gregory aggiunge giri in barca quando il tempo lo permette.\n\nFunziona bene per chi vuole atmosfera di giardini curati e notti più fresche. Portate strati caldi: le camere d’hotel spesso non hanno riscaldamento e il bucato umido asciuga lentamente.',
      },
      {
        title: 'Ella: panorami, passeggiate e atmosfera rilassata da zaino in spalla',
        body: 'Ella è diventata il centro sociale degli altopiani: piccole guesthouse, caffè ed escursioni a Little Adam’s Peak e a Ella Rock. Il ponte dei Nove Archi si visita idealmente al passaggio di un treno (verificate l’orario del giorno con il vostro autista). La città è adatta ai viaggiatori attivi che preferiscono soggiorni informali alla raffinatezza coloniale.\n\nIl meteo è imprevedibile: un’alba limpida può coprirsi a mezzogiorno. Prevedete una giornata intera qui invece di un semplice passaggio in auto se i panorami contano per voi.',
      },
      {
        title: 'Kandy, porta d’ingresso alla terra del tè',
        body: 'Kandy è in sé una città culturale (Tempio del Dente, giardino botanico), ma è anche il punto di partenza abituale della salita verso la terra del tè. I giardini di Peradeniya comprendono aiuole di spezie e alberi maturi che accompagnano il passaggio dal caldo delle pianure al fresco degli altopiani.\n\nAlcuni tour saltano la notte a Nuwara Eliya e prendono il treno da Kandy verso Ella, con una breve sosta in una piantagione lungo il percorso. È una scorciatoia ragionevole se il tempo è poco, ma si scambia profondità con ritmo.',
      },
      {
        title: 'Piantagioni, fabbriche di tè e treno panoramico',
        body: 'Una visita a una fabbrica mostra appassimento, arrotolatura, fermentazione e confezionamento: istruttiva, ma a volte rumorosa e industriale, con una degustazione alla fine come premio. Le passeggiate nelle piantagioni a terrazze sono più dolci e migliori per le foto, soprattutto di primo mattino quando le raccoglitrici lavorano e la luce è morbida.\n\nLa linea Kandy Badulla (spesso percorsa da Kandy a Ella o da Nanu Oya a Ella) è il viaggio principale: prenotate se possibile posti in carrozza panoramica o in prima classe, viaggiate leggeri per i gradini delle stazioni e aspettatevi ritardi. I panorami sono il punto, non la puntualità.',
      },
      {
        title: 'Clima fresco: valigia e consigli pratici',
        body: 'Portate un pile o una giacca leggera, scarpe chiuse con aderenza per le banchine bagnate e un guscio antipioggia, perché gli ombrelli faticano con il vento delle colline. La crema solare conta anche in quota: i raggi UV sono forti quando le nuvole si aprono.\n\nIl mal d’auto colpisce alcuni viaggiatori sulle strade tortuose: sedetevi davanti, evitate pranzi molto speziati prima dei lunghi tragitti e inserite soste ai belvedere invece di rincorrere gli orari di arrivo. La terra del tè premia le mattine lente: una terrazza nella nebbia con una tazza di orange pekoe vale più di un’altra ora in auto.',
      },
    ],
    faq: [
      {
        q: 'Quanti giorni passare nella terra del tè?',
        a: 'Due notti (spesso Nuwara Eliya ed Ella, oppure Kandy più Ella) vanno bene per la maggior parte dei tour di una settimana. Una notte è frettolosa. Tre permettono passeggiate più lente e più probabilità di bel tempo.',
      },
      {
        q: 'Vale la pena il treno da Kandy a Ella?',
        a: 'Sì, per i panorami. Prenotate i posti in anticipo in alta stagione, viaggiate di giorno e considerate i ritardi parte dell’esperienza. Molti viaggiatori fanno un tratto in treno e il resto in auto.',
      },
      {
        q: 'Cosa indossare a Nuwara Eliya?',
        a: 'Strati: maglietta di giorno, maglione o pile la sera. Scarpe chiuse con aderenza per i sentieri bagnati e una giacca antipioggia tutto l’anno.',
      },
      {
        q: 'Si può visitare una fabbrica di tè con i bambini?',
        a: 'La maggior parte accoglie le famiglie. Le visite comportano rumore di macchinari e superfici calde: tenete i bambini per mano nella fabbrica e rinunciate se i più piccoli sono sensibili agli ambienti rumorosi.',
      },
      {
        q: 'Dove dormire, Nuwara Eliya o Ella?',
        a: 'Nuwara Eliya per il fresco coloniale e i giardini. Ella per escursioni, caffè e il ponte dei Nove Archi. Molti itinerari includono una notte in ciascuna.',
      },
      {
        q: 'Come prenoto direttamente un tour nella terra del tè in Sri Lanka?',
        a: 'Indicateci le date e se volete una fabbrica di tè, il treno da Kandy a Ella o Horton Plains. Il nostro team locale costruisce il percorso e invia un preventivo gratuito. Prenotate direttamente con noi.',
      },
    ],
    ctaTitle: 'Inserite la terra del tè nel vostro itinerario privato',
    ctaBody: 'Indicateci le date e la vostra condizione fisica: bilanciamo tratti in treno, soste in piantagione e notti nelle città degli altopiani senza sovraccaricare le giornate di guida. Prenotate direttamente con il nostro team locale: preventivo gratuito, autista guida che parla inglese, nessun intermediario.',
    ctaLabel: 'Richiedi un preventivo gratuito',
    relatedTours: [
      { pageId: 'tour7', label: 'Tour di 7 giorni in Sri Lanka' },
      { pageId: 'ellaDay', label: 'Escursione di un giorno a Ella' },
      { pageId: 'kandyDay', label: 'Escursione di un giorno a Kandy' },
      { pageId: 'tours', label: 'Tutti i tour privati in Sri Lanka' },
    ],
    relatedDestinations: [
      { pageId: 'destElla', label: 'Ella' },
      { pageId: 'destKandy', label: 'Kandy' },
    ],
    relatedGuides: [
      { pageId: 'guideBestTime', label: 'Quando andare in Sri Lanka' },
      { pageId: 'guidePacking', label: 'Cosa mettere in valigia per lo Sri Lanka' },
      { pageId: 'guidePrivateDriver', label: 'Autista privato in Sri Lanka' },
    ],
  },

  es: {
    h1: 'Tierra del té en Sri Lanka: plantaciones, trenes y ciudades de las tierras altas',
    lead: 'Las tierras altas entre Kandy y Ella son más frescas, más verdes y más lentas que la costa: un paisaje de plantas de té a curvas de nivel, bungalós coloniales y crestas entre la niebla, conectado por uno de los viajes en tren más bellos de Asia. Saber en qué ciudades dormir, qué incluye la visita a una fábrica y cómo vestirse para mañanas a 15 °C marca la diferencia entre una etapa húmeda y un momento estelar del viaje.',
    heroAlt: 'Plantaciones de té en terrazas en las tierras altas de Sri Lanka cerca de Nuwara Eliya',
    sections: [
      {
        title: 'Qué abarca la «tierra del té» en un itinerario típico',
        body: 'La mayoría de los tours atraviesa las colinas en dos o tres días, a menudo Kandy, Nuwara Eliya y luego Ella, con paradas opcionales en una plantación o en un mirador. La altitud va desde unos 500 m cerca de Kandy hasta más de 1.800 m en Horton Plains. Las temperaturas bajan rápido y la lluvia llega sin mucho aviso.\n\nNo es una sola ciudad sino un corredor de valles y cumbres: se vive en tren, con paseos cortos y una o dos bases para la noche, más que con una lista de monumentos de pago.',
      },
      {
        title: 'Nuwara Eliya: estación de montaña colonial y jardines de altura',
        body: 'Apodada «Little England», Nuwara Eliya se sitúa hacia los 1.900 m con noches frías, fachadas de estilo Tudor y un hipódromo de césped que parece fuera de lugar en los trópicos. Pedro Estate y Mackwoods (Damro) ofrecen visitas a la fábrica y catas. El lago Gregory añade paseos en barca cuando el tiempo lo permite.\n\nFunciona bien para quien busca ambiente de jardines cuidados y noches más frescas. Lleva capas de abrigo: las habitaciones de hotel a menudo no tienen calefacción y la ropa húmeda se seca despacio.',
      },
      {
        title: 'Ella: vistas, paseos y ambiente relajado de mochilero',
        body: 'Ella se ha convertido en el centro social de las tierras altas: pequeñas guesthouses, cafeterías y excursiones a Little Adam’s Peak y a Ella Rock. El puente de los Nueve Arcos se visita idealmente al paso de un tren (comprueba el horario del día con tu conductor). La ciudad encaja con viajeros activos que prefieren estancias informales a la elegancia colonial.\n\nEl tiempo es imprevisible: un amanecer despejado puede cubrirse al mediodía. Prevé un día entero aquí en lugar de un simple paso en coche si las vistas te importan.',
      },
      {
        title: 'Kandy, puerta de entrada a la tierra del té',
        body: 'Kandy es en sí misma una ciudad cultural (Templo del Diente, jardín botánico), pero también es el punto de partida habitual de la subida hacia la tierra del té. Los jardines de Peradeniya incluyen parterres de especias y árboles maduros que acompañan el paso del calor de las llanuras al frescor de las tierras altas.\n\nAlgunos tours se saltan la noche en Nuwara Eliya y toman el tren de Kandy a Ella, con una breve parada en una plantación por el camino. Es un atajo razonable si hay poco tiempo, pero se cambia profundidad por ritmo.',
      },
      {
        title: 'Plantaciones, fábricas de té y tren panorámico',
        body: 'Una visita a una fábrica muestra el marchitado, el enrollado, la fermentación y el envasado: instructiva, pero a veces ruidosa e industrial, con una cata al final como premio. Los paseos por las plantaciones en terrazas son más suaves y mejores para las fotos, sobre todo a primera hora de la mañana cuando trabajan las recolectoras y la luz es suave.\n\nLa línea de Kandy a Badulla (a menudo recorrida de Kandy a Ella o de Nanu Oya a Ella) es el viaje principal: reserva si es posible asientos en vagón panorámico o en primera clase, viaja ligero por los escalones de las estaciones y cuenta con retrasos. Las vistas son el objetivo, no la puntualidad.',
      },
      {
        title: 'Clima fresco: maleta y consejos prácticos',
        body: 'Lleva un forro polar o una chaqueta ligera, calzado cerrado con agarre para los andenes mojados y un impermeable, porque los paraguas sufren con el viento de las colinas. La crema solar importa también en altura: los rayos UV son fuertes cuando se abren las nubes.\n\nEl mareo afecta a algunos viajeros en las carreteras sinuosas: siéntate delante, evita comidas con muchas especias antes de los trayectos largos e incluye paradas en miradores en lugar de perseguir los horarios de llegada. La tierra del té premia las mañanas lentas: una terraza entre la niebla con una taza de orange pekoe vale más que otra hora en coche.',
      },
    ],
    faq: [
      {
        q: '¿Cuántos días pasar en la tierra del té?',
        a: 'Dos noches (a menudo Nuwara Eliya y Ella, o Kandy más Ella) van bien para la mayoría de los tours de una semana. Una noche es apresurada. Tres permiten paseos más lentos y más probabilidades de buen tiempo.',
      },
      {
        q: '¿Merece la pena el tren de Kandy a Ella?',
        a: 'Sí, por las vistas. Reserva los asientos con antelación en temporada alta, viaja de día y considera los retrasos parte de la experiencia. Muchos viajeros hacen un tramo en tren y el resto en coche.',
      },
      {
        q: '¿Qué ropa llevar en Nuwara Eliya?',
        a: 'Capas: camiseta de día, jersey o forro polar por la tarde. Calzado cerrado con agarre para los senderos mojados y una chaqueta impermeable todo el año.',
      },
      {
        q: '¿Se puede visitar una fábrica de té con niños?',
        a: 'La mayoría recibe a las familias. Las visitas implican ruido de maquinaria y superficies calientes: lleva a los niños de la mano dentro de la fábrica y renuncia si los más pequeños son sensibles a los ambientes ruidosos.',
      },
      {
        q: '¿Dónde dormir, en Nuwara Eliya o en Ella?',
        a: 'Nuwara Eliya por el frescor colonial y los jardines. Ella por las excursiones, las cafeterías y el puente de los Nueve Arcos. Muchos itinerarios incluyen una noche en cada una.',
      },
      {
        q: '¿Cómo reservo directamente un tour por la tierra del té en Sri Lanka?',
        a: 'Indícanos las fechas y si quieres una fábrica de té, el tren de Kandy a Ella u Horton Plains. Nuestro equipo local construye la ruta y envía un presupuesto gratuito. Reservas directamente con nosotros.',
      },
    ],
    ctaTitle: 'Incluye la tierra del té en tu itinerario privado',
    ctaBody: 'Indícanos las fechas y tu condición física: equilibramos tramos en tren, paradas en plantaciones y noches en las ciudades de las tierras altas sin sobrecargar las jornadas de conducción. Reserva directamente con nuestro equipo local: presupuesto gratuito, conductor guía que habla inglés, sin intermediarios.',
    ctaLabel: 'Solicita un presupuesto gratuito',
    relatedTours: [
      { pageId: 'tour7', label: 'Tour de 7 días por Sri Lanka' },
      { pageId: 'ellaDay', label: 'Excursión de un día a Ella' },
      { pageId: 'kandyDay', label: 'Excursión de un día a Kandy' },
      { pageId: 'tours', label: 'Todos los tours privados por Sri Lanka' },
    ],
    relatedDestinations: [
      { pageId: 'destElla', label: 'Ella' },
      { pageId: 'destKandy', label: 'Kandy' },
    ],
    relatedGuides: [
      { pageId: 'guideBestTime', label: 'Cuándo viajar a Sri Lanka' },
      { pageId: 'guidePacking', label: 'Qué llevar en la maleta a Sri Lanka' },
      { pageId: 'guidePrivateDriver', label: 'Conductor privado en Sri Lanka' },
    ],
  },

  pl: {
    h1: 'Kraina herbaty na Sri Lance: plantacje, pociągi i miasta wyżyn',
    lead: 'Wyżyny między Kandy a Ellą są chłodniejsze, bardziej zielone i wolniejsze niż wybrzeże: krajobraz krzewów herbaty na poziomicach, kolonialnych bungalowów i grzbietów we mgle, połączony jedną z najpiękniejszych podróży pociągiem w Azji. Wiedza, w których miastach nocować, co obejmuje wizyta w fabryce i jak ubrać się na poranki przy 15 °C, decyduje o różnicy między mokrym przystankiem a punktem kulminacyjnym podróży.',
    heroAlt: 'Tarasowe plantacje herbaty w wyżynach Sri Lanki koło Nuwara Eliyi',
    sections: [
      {
        title: 'Co obejmuje „kraina herbaty” w typowej trasie',
        body: 'Większość wycieczek przemierza wzgórza w dwa lub trzy dni, często Kandy, Nuwara Eliya, a potem Ella, z opcjonalnymi przystankami na plantacji lub punkcie widokowym. Wysokość waha się od około 500 m koło Kandy do ponad 1800 m w Horton Plains. Temperatury spadają szybko, a deszcz przychodzi bez większego ostrzeżenia.\n\nTo nie jedno miasto, lecz korytarz dolin i szczytów: przeżywa się go w pociągu, na krótkich spacerach i w jednej lub dwóch bazach noclegowych, a nie przez listę płatnych zabytków.',
      },
      {
        title: 'Nuwara Eliya: kolonialna stacja górska i ogrody wysokogórskie',
        body: 'Nazywana „Little England”, Nuwara Eliya leży na około 1900 m, z zimnymi nocami, fasadami w stylu Tudorów i torem wyścigowym z trawiastą murawą, który wydaje się nie na miejscu w tropikach. Pedro Estate i Mackwoods (Damro) oferują zwiedzanie fabryki i degustacje. Jezioro Gregory dodaje rejsy łódką, gdy pogoda pozwala.\n\nSprawdza się dla tych, którzy chcą atmosfery zadbanych ogrodów i chłodniejszych nocy. Zabierz ciepłe warstwy: pokoje hotelowe często nie mają ogrzewania, a mokre pranie schnie powoli.',
      },
      {
        title: 'Ella: widoki, spacery i luźna atmosfera backpackerów',
        body: 'Ella stała się centrum towarzyskim wyżyn: małe pensjonaty, kawiarnie i wycieczki na Little Adam’s Peak i Ella Rock. Most Dziewięciu Łuków najlepiej oglądać przy przejeździe pociągu (sprawdź rozkład dnia z kierowcą). Miasto pasuje aktywnym podróżnym, którzy wolą nieformalne pobyty od kolonialnej elegancji.\n\nPogoda jest nieprzewidywalna: czysty świt może zachmurzyć się w południe. Zaplanuj tu cały dzień, a nie tylko przejazd samochodem, jeśli widoki są dla Ciebie ważne.',
      },
      {
        title: 'Kandy, brama do krainy herbaty',
        body: 'Kandy samo w sobie jest miastem kultury (Świątynia Zęba, ogród botaniczny), ale jest też zwykłym punktem startu wjazdu do krainy herbaty. Ogrody w Peradeniya obejmują rabaty z przyprawami i dojrzałe drzewa, które towarzyszą przejściu z upału równin do chłodu wyżyn.\n\nNiektóre wycieczki pomijają noc w Nuwara Eliyi i jadą pociągiem z Kandy do Elli, z krótkim przystankiem na plantacji po drodze. To rozsądny skrót, gdy brakuje czasu, ale zamienia głębię na tempo.',
      },
      {
        title: 'Plantacje, fabryki herbaty i widokowy pociąg',
        body: 'Wizyta w fabryce pokazuje więdnięcie, zwijanie, fermentację i pakowanie: pouczająca, ale czasem hałaśliwa i przemysłowa, z degustacją na końcu jako nagrodą. Spacery po tarasowych plantacjach są łagodniejsze i lepsze do zdjęć, szczególnie wcześnie rano, gdy pracują zbieraczki, a światło jest miękkie.\n\nLinia z Kandy do Badulli (często pokonywana z Kandy do Elli lub z Nanu Oya do Elli) to główna podróż: jeśli to możliwe, zarezerwuj miejsca w widokowym wagonie lub w pierwszej klasie, podróżuj z lekkim bagażem ze względu na stopnie na stacjach i licz się z opóźnieniami. Celem są widoki, a nie punktualność.',
      },
      {
        title: 'Chłodny klimat: bagaż i praktyczne wskazówki',
        body: 'Zabierz polar lub lekką kurtkę, zamknięte buty z przyczepnością na mokre perony i kurtkę przeciwdeszczową, bo parasole źle znoszą wiatr na wzgórzach. Krem przeciwsłoneczny ma znaczenie także na wysokości: promienie UV są silne, gdy chmury się rozstępują.\n\nChoroba lokomocyjna dotyka niektórych podróżnych na krętych drogach: siadaj z przodu, unikaj bardzo przyprawionych lunchów przed długimi odcinkami i dodawaj przystanki na punktach widokowych zamiast gonić za godzinami przyjazdu. Kraina herbaty nagradza wolne poranki: taras we mgle z filiżanką orange pekoe jest wart więcej niż kolejna godzina w samochodzie.',
      },
    ],
    faq: [
      {
        q: 'Ile dni spędzić w krainie herbaty?',
        a: 'Dwie noce (często Nuwara Eliya i Ella albo Kandy plus Ella) pasują do większości tygodniowych wycieczek. Jedna noc to pośpiech. Trzy pozwalają na wolniejsze spacery i większe szanse na dobrą pogodę.',
      },
      {
        q: 'Czy pociąg z Kandy do Elli jest wart zachodu?',
        a: 'Tak, ze względu na widoki. Rezerwuj miejsca z wyprzedzeniem w wysokim sezonie, podróżuj w dzień i traktuj opóźnienia jako część doświadczenia. Wielu podróżnych jedzie częścią trasy pociągiem, a resztę samochodem.',
      },
      {
        q: 'W co się ubrać w Nuwara Eliyi?',
        a: 'Warstwy: koszulka w dzień, sweter lub polar wieczorem. Zamknięte buty z przyczepnością na mokre ścieżki i kurtka przeciwdeszczowa przez cały rok.',
      },
      {
        q: 'Czy z dziećmi można zwiedzać fabrykę herbaty?',
        a: 'Większość przyjmuje rodziny. Wizyty wiążą się z hałasem maszyn i gorącymi powierzchniami: trzymaj dzieci za rękę w fabryce i zrezygnuj, jeśli najmłodsze źle znoszą głośne miejsca.',
      },
      {
        q: 'Gdzie nocować, w Nuwara Eliyi czy w Elli?',
        a: 'Nuwara Eliya dla kolonialnego chłodu i ogrodów. Ella dla wycieczek pieszych, kawiarni i Mostu Dziewięciu Łuków. Wiele tras obejmuje jedną noc w każdej.',
      },
      {
        q: 'Jak bezpośrednio zarezerwować wycieczkę po krainie herbaty na Sri Lance?',
        a: 'Podaj terminy i czy chcesz fabrykę herbaty, pociąg z Kandy do Elli lub Horton Plains. Nasz lokalny zespół buduje trasę i wysyła bezpłatną wycenę. Rezerwujesz bezpośrednio u nas.',
      },
    ],
    ctaTitle: 'Włącz krainę herbaty do swojej prywatnej trasy',
    ctaBody: 'Podaj terminy i swoją kondycję: równoważymy odcinki pociągiem, przystanki na plantacjach i noce w miastach wyżyn, nie przeciążając dni jazdy. Rezerwuj bezpośrednio u naszego lokalnego zespołu: bezpłatna wycena, kierowca przewodnik mówiący po angielsku, bez pośredników.',
    ctaLabel: 'Poproś o bezpłatną wycenę',
    relatedTours: [
      { pageId: 'tour7', label: 'Wycieczka 7 dni po Sri Lance' },
      { pageId: 'ellaDay', label: 'Wycieczka jednodniowa do Elli' },
      { pageId: 'kandyDay', label: 'Wycieczka jednodniowa do Kandy' },
      { pageId: 'tours', label: 'Wszystkie prywatne wycieczki po Sri Lance' },
    ],
    relatedDestinations: [
      { pageId: 'destElla', label: 'Ella' },
      { pageId: 'destKandy', label: 'Kandy' },
    ],
    relatedGuides: [
      { pageId: 'guideBestTime', label: 'Kiedy jechać na Sri Lankę' },
      { pageId: 'guidePacking', label: 'Co spakować na Sri Lankę' },
      { pageId: 'guidePrivateDriver', label: 'Prywatny kierowca na Sri Lance' },
    ],
  },

  ru: {
    h1: 'Чайный край Шри Ланки: плантации, поезда и города нагорья',
    lead: 'Нагорье между Канди и Эллой прохладнее, зеленее и медленнее, чем побережье: пейзаж чайных кустов на склонах, колониальных бунгало и хребтов в тумане, соединённый одной из красивейших поездок на поезде в Азии. Знание того, в каких городах ночевать, что включает посещение фабрики и как одеться на утра при 15 °C, определяет разницу между мокрой остановкой и главным событием поездки.',
    heroAlt: 'Террасные чайные плантации в нагорье Шри Ланки возле Нувара Элии',
    sections: [
      {
        title: 'Что входит в «чайный край» в типичном маршруте',
        body: 'Большинство туров проходит по холмам за два или три дня, часто Канди, Нувара Элия, затем Элла, с необязательными остановками на плантации или смотровой площадке. Высота колеблется от около 500 м возле Канди до более 1800 м на плато Хортон. Температура падает быстро, а дождь приходит без особого предупреждения.\n\nЭто не один город, а коридор долин и вершин: его проживают в поезде, на коротких прогулках и в одной или двух ночных базах, а не по списку платных достопримечательностей.',
      },
      {
        title: 'Нувара Элия: колониальная горная станция и высокогорные сады',
        body: 'Нувара Элия, которую называют «Маленькой Англией», лежит на высоте около 1900 м, с холодными ночами, фасадами в стиле тюдоров и ипподромом с травяным полем, который кажется неуместным в тропиках. Pedro Estate и Mackwoods (Damro) предлагают экскурсии по фабрике и дегустации. Озеро Грегори добавляет прогулки на лодке, когда позволяет погода.\n\nПодходит тем, кто хочет атмосферы ухоженных садов и более прохладных ночей. Возьмите тёплые слои: в номерах отелей часто нет отопления, а мокрая стирка сохнет медленно.',
      },
      {
        title: 'Элла: виды, прогулки и расслабленная атмосфера бэкпекеров',
        body: 'Элла стала общественным центром нагорья: небольшие гостевые дома, кафе и прогулки на Малый Адамов пик и Элла Рок. Мост Девяти Арок лучше всего смотреть во время проезда поезда (уточните расписание дня у водителя). Город подходит активным путешественникам, предпочитающим неформальное проживание колониальной элегантности.\n\nПогода непредсказуема: ясный рассвет к полудню может затянуться облаками. Запланируйте здесь целый день, а не просто проезд на машине, если для вас важны виды.',
      },
      {
        title: 'Канди, ворота в чайный край',
        body: 'Канди само по себе культурный город (храм Зуба, ботанический сад), но и обычная отправная точка въезда в чайный край. Сады в Перадении включают клумбы со специями и зрелые деревья, сопровождающие переход от жары равнин к прохладе нагорья.\n\nНекоторые маршруты пропускают ночь в Нувара Элии и едут поездом из Канди в Эллу, с короткой остановкой на плантации по дороге. Это разумный сокращённый вариант при нехватке времени, но он меняет глубину на темп.',
      },
      {
        title: 'Плантации, чайные фабрики и панорамный поезд',
        body: 'Посещение фабрики показывает завяливание, скручивание, ферментацию и упаковку: познавательно, но иногда шумно и по индустриальному, с дегустацией в конце как наградой. Прогулки по террасным плантациям мягче и лучше для фотографий, особенно рано утром, когда работают сборщицы, а свет мягкий.\n\nЛиния от Канди до Бадуллы (часто проезжается от Канди до Эллы или от Нану Ойи до Эллы) это главное путешествие: если возможно, бронируйте места в панорамном вагоне или в первом классе, берите лёгкий багаж из за ступеней на станциях и считайтесь с задержками. Цель это виды, а не пунктуальность.',
      },
      {
        title: 'Прохладный климат: багаж и практические советы',
        body: 'Возьмите флис или лёгкую куртку, закрытую обувь с сцеплением для мокрых платформ и куртку от дождя, потому что зонты плохо переносят ветер на холмах. Солнцезащитный крем важен и на высоте: ультрафиолет сильный, когда облака расходятся.\n\nУкачивание на извилистых дорогах касается некоторых путешественников: садитесь спереди, избегайте очень острых обедов перед долгими участками и добавляйте остановки на смотровых площадках, а не гонитесь за временем прибытия. Чайный край вознаграждает медленные утра: терраса в тумане с чашкой orange pekoe стоит больше, чем ещё один час в машине.',
      },
    ],
    faq: [
      {
        q: 'Сколько дней провести в чайном краю?',
        a: 'Две ночи (часто Нувара Элия и Элла или Канди плюс Элла) подходят для большинства недельных туров. Одна ночь это спешка. Три позволяют более медленные прогулки и больше шансов на хорошую погоду.',
      },
      {
        q: 'Стоит ли поезд из Канди в Эллу усилий?',
        a: 'Да, из за видов. Бронируйте места заранее в высокий сезон, ездите днём и считайте задержки частью впечатления. Многие путешественники проезжают часть маршрута на поезде, а остальное на машине.',
      },
      {
        q: 'Как одеться в Нувара Элии?',
        a: 'Слоями: футболка днём, свитер или флис вечером. Закрытая обувь с сцеплением для мокрых дорожек и куртка от дождя круглый год.',
      },
      {
        q: 'Можно ли посещать чайную фабрику с детьми?',
        a: 'Большинство принимает семьи. Визиты связаны с шумом машин и горячими поверхностями: держите детей за руку на фабрике и откажитесь, если младшие плохо переносят шумные места.',
      },
      {
        q: 'Где ночевать: в Нувара Элии или в Элле?',
        a: 'Нувара Элия ради колониальной прохлады и садов. Элла ради пеших прогулок, кафе и моста Девяти Арок. Многие маршруты включают по одной ночи в каждой.',
      },
      {
        q: 'Как напрямую забронировать тур по чайному краю на Шри Ланке?',
        a: 'Укажите даты и хотите ли вы чайную фабрику, поезд из Канди в Эллу или плато Хортон. Наша местная команда построит маршрут и отправит бесплатный расчёт. Вы бронируете напрямую у нас.',
      },
    ],
    ctaTitle: 'Включите чайный край в свой частный маршрут',
    ctaBody: 'Укажите даты и вашу физическую форму: мы уравновешиваем участки на поезде, остановки на плантациях и ночи в городах нагорья, не перегружая дни в пути. Бронируйте напрямую у нашей местной команды: бесплатный расчёт, водитель гид говорит по английски, без посредников.',
    ctaLabel: 'Получить бесплатный расчёт',
    relatedTours: [
      { pageId: 'tour7', label: '7 дневный частный тур' },
      { pageId: 'ellaDay', label: 'Однодневная экскурсия в Эллу' },
      { pageId: 'kandyDay', label: 'Однодневная экскурсия в Канди' },
      { pageId: 'tours', label: 'Все частные туры по Шри Ланке' },
    ],
    relatedDestinations: [
      { pageId: 'destElla', label: 'Элла' },
      { pageId: 'destKandy', label: 'Канди' },
    ],
    relatedGuides: [
      { pageId: 'guideBestTime', label: 'Когда лучше ехать' },
      { pageId: 'guidePacking', label: 'Что взять с собой' },
      { pageId: 'guidePrivateDriver', label: 'Частный водитель гид' },
    ],
  },

  nl: {
    h1: 'Theeland op Sri Lanka: plantages, treinen en steden in het hoogland',
    lead: 'Het hoogland tussen Kandy en Ella is koeler, groener en trager dan de kust: een landschap van theestruiken op de hoogtelijnen, koloniale bungalows en bergruggen in de mist, verbonden door een van de mooiste treinreizen van Azië. Wie weet in welke steden u overnacht, wat een bezoek aan een fabriek inhoudt en hoe u zich kleedt voor ochtenden van 15 °C, maakt het verschil tussen een natte tussenstop en het hoogtepunt van de reis.',
    heroAlt: 'Terrasvormige theeplantages in het hoogland van Sri Lanka bij Nuwara Eliya',
    sections: [
      {
        title: 'Wat het theeland in een typische route omvat',
        body: 'De meeste rondreizen doorkruisen de heuvels in twee of drie dagen, vaak Kandy, Nuwara Eliya en dan Ella, met optionele stops bij een plantage of uitkijkpunt. De hoogte loopt uiteen van ongeveer 500 m bij Kandy tot meer dan 1800 m in Horton Plains. De temperatuur daalt snel en regen komt zonder veel waarschuwing.\n\nHet is geen enkele stad, maar een corridor van dalen en toppen: u beleeft het in de trein, op korte wandelingen en in een of twee overnachtingsbases, en niet via een lijst met betaalde bezienswaardigheden.',
      },
      {
        title: 'Nuwara Eliya: koloniaal bergstation en hooggelegen tuinen',
        body: 'Nuwara Eliya, "Little England" genoemd, ligt op ongeveer 1900 m, met koude nachten, gevels in Tudorstijl en een renbaan met grasveld die in de tropen misplaatst lijkt. Pedro Estate en Mackwoods (Damro) bieden fabrieksrondleidingen en proeverijen. Gregory Lake voegt boottochtjes toe als het weer het toelaat.\n\nHet past bij wie de sfeer van verzorgde tuinen en koelere nachten wil. Neem warme lagen mee: hotelkamers hebben vaak geen verwarming en natte was droogt langzaam.',
      },
      {
        title: 'Ella: uitzichten, wandelingen en een ontspannen backpackersfeer',
        body: 'Ella is het sociale centrum van het hoogland geworden: kleine gastenverblijven, cafés en wandelingen naar Little Adam\'s Peak en Ella Rock. De Nine Arches Bridge kunt u het best bekijken terwijl er een trein passeert (controleer de dienstregeling van de dag met de chauffeur). De stad past bij actieve reizigers die een informeel verblijf verkiezen boven koloniale elegantie.\n\nHet weer is onvoorspelbaar: een heldere zonsopgang kan tegen de middag bewolkt raken. Plan hier een hele dag en niet alleen een doorrit met de auto als de uitzichten voor u belangrijk zijn.',
      },
      {
        title: 'Kandy, de poort naar het theeland',
        body: 'Kandy is zelf een cultuurstad (Tempel van de Tand, botanische tuin), maar ook het gebruikelijke vertrekpunt naar het theeland. De tuinen van Peradeniya hebben perken met kruiden en volwassen bomen die de overgang van de hitte van de vlakten naar de koelte van het hoogland begeleiden.\n\nSommige routes slaan de nacht in Nuwara Eliya over en nemen de trein van Kandy naar Ella, met een korte stop bij een plantage onderweg. Dat is een redelijke verkorte versie als de tijd krap is, maar het ruilt diepgang in voor tempo.',
      },
      {
        title: 'Plantages, theefabrieken en de panoramatrein',
        body: 'Een fabrieksbezoek toont verwelken, rollen, fermenteren en verpakken: leerzaam, maar soms luidruchtig en industrieel, met een proeverij aan het eind als beloning. Wandelingen langs terrasvormige plantages zijn rustiger en beter voor foto\'s, vooral vroeg in de ochtend, als de plukkers aan het werk zijn en het licht zacht is.\n\nDe lijn van Kandy naar Badulla (vaak afgelegd van Kandy naar Ella of van Nanu Oya naar Ella) is de hoofdreis: reserveer indien mogelijk plaatsen in de panoramawagon of in de eerste klas, reis met lichte bagage vanwege de treden op stations en reken op vertragingen. Het doel zijn de uitzichten, niet de stiptheid.',
      },
      {
        title: 'Koel klimaat: bagage en praktische tips',
        body: 'Neem een fleece of lichte jas mee, gesloten schoenen met grip voor natte perrons en een regenjas, want paraplu\'s doen het slecht bij wind in de heuvels. Zonnebrand telt ook op hoogte: de uv straling is sterk als de wolken openbreken.\n\nWagenziekte treft sommige reizigers op kronkelige wegen: zit voorin, vermijd zeer pittige lunches vóór lange stukken en voeg stops bij uitkijkpunten toe in plaats van aankomsttijden na te jagen. Het theeland beloont trage ochtenden: een terras in de mist met een kop orange pekoe is meer waard dan nog een uur in de auto.',
      },
    ],
    faq: [
      {
        q: 'Hoeveel dagen moet ik in het theeland doorbrengen?',
        a: 'Twee nachten (vaak Nuwara Eliya en Ella of Kandy plus Ella) passen bij de meeste rondreizen van een week. Eén nacht is haast. Drie geven ruimte voor tragere wandelingen en meer kans op goed weer.',
      },
      {
        q: 'Is de trein van Kandy naar Ella de moeite waard?',
        a: 'Ja, vanwege de uitzichten. Reserveer in het hoogseizoen plaatsen vooraf, reis overdag en beschouw vertragingen als onderdeel van de ervaring. Veel reizigers nemen een deel van het traject de trein en leggen de rest per auto af.',
      },
      {
        q: 'Wat trek ik aan in Nuwara Eliya?',
        a: 'Lagen: een shirt overdag, een trui of fleece \'s avonds. Gesloten schoenen met grip voor natte paden en een regenjas het hele jaar.',
      },
      {
        q: 'Kan ik met kinderen een theefabriek bezoeken?',
        a: 'De meeste ontvangen gezinnen. Bezoeken gaan gepaard met lawaai van machines en hete oppervlakken: houd kinderen in de fabriek bij de hand en sla het over als de jongsten slecht tegen lawaaierige plekken kunnen.',
      },
      {
        q: 'Waar overnacht ik, in Nuwara Eliya of in Ella?',
        a: 'Nuwara Eliya voor koloniale koelte en tuinen. Ella voor wandelingen, cafés en de Nine Arches Bridge. Veel routes omvatten één nacht in elk.',
      },
      {
        q: 'Hoe boek ik rechtstreeks een rondreis door het theeland van Sri Lanka?',
        a: 'Geef uw data door en of u een theefabriek, de trein van Kandy naar Ella of Horton Plains wilt. Ons lokale team bouwt de route en stuurt een gratis offerte. U boekt rechtstreeks bij ons.',
      },
    ],
    ctaTitle: 'Neem het theeland op in uw privéroute',
    ctaBody: 'Geef uw data en uw conditie door: wij balanceren treintrajecten, stops bij plantages en nachten in steden in het hoogland, zonder de rijdagen te overladen. Boek rechtstreeks bij ons lokale team: gratis offerte, Engels sprekende chauffeur gids, geen tussenpersonen.',
    ctaLabel: 'Vraag een gratis offerte aan',
    relatedTours: [
      { pageId: 'tour7', label: '7 daagse privérondreis' },
      { pageId: 'ellaDay', label: 'Dagtrip naar Ella' },
      { pageId: 'kandyDay', label: 'Dagtrip naar Kandy' },
      { pageId: 'tours', label: 'Alle privérondreizen Sri Lanka' },
    ],
    relatedDestinations: [
      { pageId: 'destElla', label: 'Ella' },
      { pageId: 'destKandy', label: 'Kandy' },
    ],
    relatedGuides: [
      { pageId: 'guideBestTime', label: 'Beste reistijd' },
      { pageId: 'guidePacking', label: 'Paklijst' },
      { pageId: 'guidePrivateDriver', label: 'Privéchauffeur' },
    ],
  },
  ja: {
    h1: 'スリランカの紅茶の産地ガイド：農園、列車、高原の町',
    lead:
      'キャンディとエッラの間の高原地帯は、海岸より涼しく、緑が濃く、ゆったりしたペースで、等高線に沿った茶の木、植民地時代のバンガロー、霧の尾根が、アジア屈指の景色のよい列車の旅で結ばれた風景です。どの町に泊まるか、工場見学で何をするか、15度の朝の服装を知れば、じめじめした一泊と、旅の見どころの違いが生まれます。',
    heroAlt: 'スリランカの高原地帯の農園に並ぶ、茶の木',
    sections: [
      {
        title: '典型的な旅程で、「紅茶の産地」が指すもの',
        body: 'ほとんどの周遊ツアーは、高原を2日か3日で越え、多くはキャンディ、ヌワラエリヤ、エッラの順で、農園または展望台に立ち寄るオプションがあります。標高は、キャンディ近くの約500メートルから、ホートン・プレインズの1,800メートル超まであります。気温は急に下がり、雨は前触れなく来ます。\n\nこれは一つの町ではなく、谷と峰の回廊で、チケットの必要な遺跡のリストではなく、列車、短い散策、一つか二つの宿泊拠点で体験します。',
      },
      {
        title: 'ヌワラエリヤ：植民地時代の避暑地と、高原の庭園',
        body: '「リトル・イングランド」として知られるヌワラエリヤは、標高約1,900メートルにあり、肌寒い夜、チューダー様式の外観、熱帯には不釣り合いに感じる競馬場の芝があります。ペドロ・エステートとマックウッズ（ダムロ）は、工場見学と試飲を提供し、グレゴリー湖では、天気がよければボートに乗れます。\n\n格式ある庭園の雰囲気と、涼しい睡眠の気温を求める旅行者に向いています。暖かい重ね着を持参してください。ホテルの部屋は暖房がないことが多く、湿った洗濯物は、なかなか乾きません。',
      },
      {
        title: 'エッラ：眺め、散策、くつろいだバックパッカーの拠点',
        body: 'エッラは、高原地帯の社交の中心になり、小さなゲストハウス、カフェ、リトル・アダムスピークとエッラ・ロックへのハイキングがあります。ナイン・アーチ橋は、通過する列車に合わせるのが最適です（毎日の時刻表を、ドライバーに確認してください）。植民地風の洗練より、気楽な滞在を好む、活動的な旅行者に向いています。\n\n天気は予測が難しく、澄んだ日の出も、正午には曇ることがあります。眺めが大切なら、通り過ぎるのではなく、ここで丸一日を取ってください。',
      },
      {
        title: 'キャンディと紅茶の産地：高原への玄関口',
        body: 'キャンディ自体は文化の都市（仏歯寺、植物園）ですが、紅茶の産地へ登る通常の出発点でもあります。ペラデニヤ植物園には、スパイスの苗床と大木があり、低地の暑さから高原の涼しさへの移り変わりを縁取ります。\n\n一部のツアーは、ヌワラエリヤでの宿泊を省き、キャンディからエッラへ列車で向かい、途中で農園に短く立ち寄ります。時間が限られる場合の賢明な圧縮ですが、深さをペースと引き換えにします。',
      },
      {
        title: '農園の訪問、工場見学、景色のよい列車',
        body: '稼働中の工場見学では、萎凋、揉捻、発酵、梱包が見られ、勉強になりますが、騒がしく工業的なこともあり、最後の試飲がご褒美です。段々畑の農園の散策は、より穏やかで、特に摘み手が働き、光がやわらかい早朝に、撮影に向いています。\n\nキャンディからバドゥッラの路線（多くはキャンディからエッラ、またはナヌ・オヤからエッラ）が、目玉の旅です。可能なら展望車か一等の座席を予約し、駅の階段のため荷物を軽くし、遅延を見込んでください。大切なのは眺めで、時間どおりであることではありません。',
      },
      {
        title: '涼しい気候の持ち物と実用的なヒント',
        body: 'フリースか薄手の上着、濡れたホームで滑りにくい靴、レインシェルを持参してください。高原の風では、傘が役に立ちません。標高の高い場所でも日焼け止めは大切で、雲が切れると紫外線が強くなります。\n\n曲がりくねった高原の道で酔う旅行者もいます。前の席に座り、長いドライブの前に重いカレーの昼食を避け、到着時間を急がず、展望台での休憩を組み込んでください。紅茶の産地は、ゆっくりした朝に報いてくれます。霧のかかったテラスで飲むオレンジペコの一杯は、車でのもう1時間に勝ります。',
      },
    ],
    faq: [
      {
        q: '紅茶の産地には、何日間過ごすべきですか？',
        a: '2泊（多くはヌワラエリヤとエッラ、またはキャンディとエッラ）が、ほとんどの1週間のツアーに合います。1泊は慌ただしく、3泊なら、ゆっくり散策でき、天気の運も向上します。',
      },
      {
        q: 'キャンディからエッラの列車は、乗る価値がありますか？',
        a: 'はい、景色のために。ピークシーズンは指定席を事前に予約し、日中に乗り、遅延も体験の一部と捉えてください。多くの旅行者は、一区間だけ乗り、残りは車で移動します。',
      },
      {
        q: 'ヌワラエリヤでは、何を着るべきですか？',
        a: '重ね着です。日中はTシャツ、夜はセーターかフリースを。濡れた道では、閉じた滑りにくい靴を、一年を通じて雨具をご用意ください。',
      },
      {
        q: 'お子様連れで、紅茶工場を訪れられますか？',
        a: 'ほとんどが家族連れを歓迎しますが、見学には機械の騒音と熱い表面があるため、工場の床では手をつなぎ、とても幼いお子様が大きな音に敏感な場合は、見送ってください。',
      },
      {
        q: 'ヌワラエリヤとエッラ、どちらに泊まりますか？',
        a: '植民地時代の涼しさと庭園なら、ヌワラエリヤ。ハイキング、カフェ、ナイン・アーチ橋なら、エッラです。多くの旅程は、それぞれに1泊を含みます。',
      },
      {
        q: 'スリランカの紅茶の産地ツアーは、どう直接予約しますか？',
        a: '日程と、紅茶工場、キャンディからエッラの列車、ホートン・プレインズのご希望をお知らせください。現地チームがルートを組み、無料でお見積もりをお送りします。仲介なしで、直接ご予約いただけます。',
      },
    ],
    ctaTitle: '紅茶の産地を、貸切ルートに織り込む',
    ctaBody: '日程と体力のレベルをお知らせください。運転の日を詰め込みすぎず、列車の区間、農園の立ち寄り、高原の町の宿泊をバランスよく組みます。現地チームに直接ご予約ください。無料でお見積もり、英語を話すドライバーガイド、仲介なしです。',
    ctaLabel: '無料でお見積もり',
    relatedTours: [
      { pageId: 'tour7', label: '7日間のスリランカ貸切ツアー' },
      { pageId: 'ellaDay', label: 'エッラ日帰りツアー' },
      { pageId: 'kandyDay', label: 'キャンディ日帰りツアー' },
      { pageId: 'tours', label: 'スリランカ貸切ツアーの全プラン' },
    ],
    relatedDestinations: [
      { pageId: 'destElla', label: 'エッラ' },
      { pageId: 'destKandy', label: 'キャンディ' },
    ],
    relatedGuides: [
      { pageId: 'guideBestTime', label: 'スリランカを訪れるのに最適な時期' },
      { pageId: 'guidePacking', label: 'スリランカの持ち物ガイド' },
      { pageId: 'guidePrivateDriver', label: '専用車ドライバーガイド' },
    ],
  },
  zh: {
    h1: '斯里蘭卡茶鄉指南：茶園、火車與高地小鎮',
    lead:
      '康提與艾拉之間的高地，比海岸更涼爽、更綠、步調更慢，是一片由等高線茶樹、殖民時期的平房與霧氣瀰漫的山脊組成的風景，並由亞洲最偉大的風景火車路線之一串連起來。知道該住哪些小鎮、參觀茶廠包含什麼，以及如何穿著應對15°C的早晨，是濕冷的過夜停留，與旅行亮點之間的差別。',
    heroAlt: '斯里蘭卡高地茶園上成排的茶樹',
    sections: [
      {
        title: '在典型行程中，「茶鄉」涵蓋哪些地方',
        body:
          '大多數環島行程用兩三天穿越高地，通常是康提、努沃勒埃利耶、艾拉，並可選擇在茶園或觀景點停靠。海拔從康提附近的約500公尺，到霍頓平原的1,800公尺以上。氣溫下降很快，雨也來得沒有太多預警。\n\n這不是單一小鎮，而是一條由山谷與山峰組成的走廊；您是透過火車、短程步行與一兩個過夜據點來體驗它，而不是一份收費古蹟的清單。',
      },
      {
        title: '努沃勒埃利耶：殖民時期的避暑山城與高地花園',
        body:
          '被稱為「小英格蘭」的努沃勒埃利耶，位於約1,900公尺，夜晚寒冷，有都鐸風格的外觀，以及在熱帶顯得格格不入的賽馬場草皮。佩德羅莊園與麥克伍茲（Damro）提供茶廠導覽與品茶；天氣配合時，格雷戈里湖還可划船。\n\n它很適合想要正式花園氛圍與較涼爽睡眠溫度的旅客。請帶保暖的多層衣物：飯店房間往往沒有暖氣，潮濕的衣物也乾得很慢。',
      },
      {
        title: '艾拉：景色、步行與輕鬆的背包客據點',
        body:
          '艾拉已成為高地的社交中心：小型民宿、咖啡館，以及前往小亞當峰與艾拉岩的健行。九孔橋最好配合經過的火車（請與您的司機確認每日時刻表）。這個小鎮適合偏好隨性住宿、而不是殖民風格精緻的活躍旅客。\n\n天氣難以預測：清澈的日出，到中午可能轉為多雲。如果景色對您很重要，請在這裡安排整整一天，而不是開車經過。',
      },
      {
        title: '康提與茶鄉的連結：通往高地的門戶',
        body:
          '康提本身是文化城市（佛牙寺、植物園），但也是通常前往茶鄉上坡路段的起點。佩拉德尼亞植物園有香料花圃與成熟的樹木，框住了從低地炎熱，到高地涼爽的轉變。\n\n有些行程會略過努沃勒埃利耶的住宿，改為從康提搭火車前往艾拉，途中在茶園短暫停留，如果時間緊迫，這是合理的壓縮，不過您是以步調換取深度。',
      },
      {
        title: '茶園參觀、茶廠導覽與風景火車',
        body:
          '運作中的茶廠導覽，會展示萎凋、揉捻、發酵與包裝，資訊豐富，但有時噪音大、帶工業感；結束時的品茶是回報。穿越梯田的茶園步行更為輕鬆，也更適合拍照，特別是在採茶工活躍、光線柔和的清晨。\n\n康提到巴杜勒的路線（通常是康提到艾拉，或納努奧亞到艾拉），是最主要的旅程：可能的話，請預訂觀景車廂或頭等座位，行李保持輕便以應付車站的階梯，並預期可能延誤；重點是景色，而不是準點。',
      },
      {
        title: '涼爽氣候的打包與實用提醒',
        body:
          '請帶刷毛衣或輕薄外套、適合濕滑月台的防滑包覆式鞋，以及雨衣，因為雨傘在高地的風中很難撐。高海拔的防曬乳仍然重要；雲層散開時，紫外線很強。\n\n有些旅客在蜿蜒的高地道路上會暈車；請坐在前座，長程車程前避免吃太重的咖哩午餐，並安排在觀景點停靠，而不是趕著抵達時間。茶鄉回報緩慢的早晨：霧氣瀰漫的梯田邊，一杯橙黃白毫紅茶，勝過車上多待的一小時。',
      },
    ],
    faq: [
      {
        q: '應該在茶鄉待幾天？',
        a: '兩晚（通常是努沃勒埃利耶與艾拉，或康提加艾拉），符合大多數一週的行程。一晚太趕；三晚則能有較慢的步行，以及更好的天氣運氣。',
      },
      {
        q: '康提到艾拉的火車值得搭嗎？',
        a: '值得，為了風景。旺季請提前預訂對號座位，選擇白天乘坐，並把延誤視為體驗的一部分。許多旅客搭乘其中一段，其餘路段則乘車。',
      },
      {
        q: '在努沃勒埃利耶該穿什麼？',
        a: '多層次穿搭：白天T恤，晚上毛衣或刷毛衣。濕滑的小路請穿包覆式防滑鞋；全年都需要雨衣。',
      },
      {
        q: '可以帶孩子參觀茶廠嗎？',
        a: '大多數歡迎家庭；導覽涉及機器噪音與高溫表面，所以在工廠地面上請牽好手，如果非常年幼的孩子對吵雜的環境敏感，請略過。',
      },
      {
        q: '努沃勒埃利耶還是艾拉：該住哪裡？',
        a: '努沃勒埃利耶適合殖民風格的涼爽與花園；艾拉適合健行、咖啡館與九孔橋。許多行程會在兩地各安排一晚。',
      },
      {
        q: '如何直接預訂斯里蘭卡的茶鄉行程？',
        a: '告訴我們您的日期，以及您想要茶廠、康提到艾拉的火車，還是霍頓平原。我們的當地團隊會規劃路線並寄上免費報價。您直接向我們預訂。',
      },
    ],
    ctaTitle: '把茶鄉編入您的專屬路線',
    ctaBody:
      '告訴我們您的日期與體能狀況，我們會平衡火車路段、茶園停靠點與高地小鎮的住宿，而不讓車程的日子過載。直接向我們的當地團隊預訂：免費報價、說英語的司機兼導遊，沒有中間商。',
    ctaLabel: '取得免費報價',
    relatedTours: [
      { pageId: 'tour7', label: '7天斯里蘭卡專屬行程' },
      { pageId: 'ellaDay', label: '艾拉一日遊' },
      { pageId: 'kandyDay', label: '康提一日遊' },
      { pageId: 'tours', label: '所有斯里蘭卡專屬行程套裝' },
    ],
    relatedDestinations: [
      { pageId: 'destElla', label: '艾拉' },
      { pageId: 'destKandy', label: '康提' },
    ],
    relatedGuides: [
      { pageId: 'guideBestTime', label: '最佳造訪斯里蘭卡時間' },
      { pageId: 'guidePacking', label: '斯里蘭卡行李打包指南' },
      { pageId: 'guidePrivateDriver', label: '專屬司機兼導遊' },
    ],
  },
};
