import type { TourContent } from './localize';

/**
 * Kandy one day tour (pageId: kandyDay).
 * English is the full BaseTour; other locales overlay text by index.
 */
export const KANDY_DAY: TourContent = {
  en: {
    title: 'Private Kandy Day Tour from Colombo',
    description:
      'Experience the cultural heart of Sri Lanka with a full day guided tour to Kandy, including elephants, temples, tea, and scenic views.',
    duration: 'One Day',
    persons: '20 Persons',
    filecode: 'kandy-day-tour',
    overview: `
            This one day trip to Kandy takes you through Sri Lanka’s cultural capital.
            Visit the Millennium Elephant Foundation or Pinnawala Elephant Orphanage,
            explore the sacred Temple of the Tooth Relic, enjoy a tea factory and plantation visit,
            relax by Kandy Lake and View Point, and optionally stop at a herbal and spice garden.
            Perfect for travelers seeking culture, nature, and tradition in a single day.
              `,
    tourType: 'Day Tour',

    itinerary: [
      {
        day: 1,
        title: 'Kandy Day Tour Itinerary',
        activities: [
          {
            type: 'Guided tour',
            title: {
              title: 'Kandy Day Tour Itinerary',
              icon: 'fa-car',
              color: '#f39c12',
            },
            description:
              'Observe elephants up close and learn about elephant care and conservation.',
            image: 'assets/img/onedayTour/kandy/3.jpg',
          },
          {
            type: 'Guided tour',
            title: {
              title:
                'Millennium Elephant Foundation / Pinnawala Elephant Orphanage',
              icon: 'fa-elephant',
              color: '#8e44ad',
            },
            description:
              'Observe elephants up close and learn about elephant care and conservation.',
            image: 'assets/img/onedayTour/kandy/1.jpg',
          },
          {
            type: 'Activity',
            title: {
              title: 'Temple of the Sacred Tooth Relic',
              icon: 'fa-gopuram',
              color: '#c0392b',
            },
            description:
              'Visit the most sacred Buddhist temple in Sri Lanka, located in the heart of Kandy.',
            image: 'assets/img/onedayTour/kandy/3.jpg',
          },
          {
            type: 'Guided tour',
            title: {
              title: 'Tea Factory and Tea Plantation',
              icon: 'fa-leaf',
              color: '#27ae60',
            },
            description:
              'Explore a tea factory and plantation and learn how world famous Ceylon tea is produced.',
            image: 'assets/img/onedayTour/kandy/5.jpg',
          },
          {
            type: 'Sightseeing',
            title: {
              title: 'Kandy Lake and View Point',
              icon: 'fa-water',
              color: '#2980b9',
            },
            description:
              'Enjoy scenic views of Kandy city and relax by the picturesque Kandy Lake.',
            image: 'assets/img/onedayTour/kandy/6.jpg',
          },
          {
            type: 'Optional visit',
            title: {
              title: 'Herbal and Spice Garden',
              icon: 'fa-seedling',
              color: '#16a085',
            },
            description:
              'Optional visit to a herbal and spice garden to learn about Sri Lankan spices and herbs.',
            image: 'assets/img/onedayTour/kandy/7.jpg',
          },
        ],
      },
    ],

    includes: [
      'Highway tickets and parking fees',
      'English speaking professional driver',
      'Private air conditioned vehicle',
    ],
    excludes: ['Food and Drinks', 'Entrance and Activities Fees'],
    seoIntro:
      'Kandy day tours distil Sri Lanka\'s last royal capital into a single cultural immersion: elephants, sacred Buddhist ritual and Ceylon tea in the hills. Visit the Millennium Elephant Foundation or Pinnawala Elephant Orphanage en route, then enter the Temple of the Sacred Tooth Relic where daily puja ceremonies surround Buddha\'s revered tooth relic. A working tea factory and plantation visit explains how world famous Ceylon tea is rolled, oxidised and tasted, while Kandy Lake and the upper viewpoint deliver postcard panoramas of the lake city. An optional spice and herbal garden stop introduces cinnamon, pepper and ayurvedic plants if time allows. Entrance fees are paid on site. Sundown Tours covers highway tolls, parking and private air conditioned transport with an English speaking driver guide. Lunch is flexible near the lake or at a plantation bungalow. Perfect for travellers based in Colombo, Negombo or Kandy hotels who want depth without an overnight in the hills.',
    highlights: [
      'Millennium Elephant Foundation or Pinnawala Elephant Orphanage visit',
      'Temple of the Sacred Tooth Relic with Kandyan architecture and lake views',
      'Tea factory and plantation tour with fresh Ceylon tea tasting',
      'Kandy Lake stroll and scenic city viewpoint photo stops',
      'Optional herbal and spice garden with local cultivation demo',
    ],
    whoIsFor:
      'Suited to culture focused couples, families and first time visitors who want Kandy\'s essentials in one day without navigating hill country buses or tuk tuk touts alone.',
    bestTimeNote:
      'Year round; the Cultural Triangle is driest from June to September, while December to March brings clearer views from Kandy\'s upper viewpoints. Evening puja at the Tooth Temple is worth timing, so ask us when booking.',
    faq: [
      {
        q: 'Pinnawala or Millennium Elephant Foundation which do we visit?',
        a: 'We choose based on your pickup point and timing. Pinnawala suits routes from Colombo; Millennium Elephant Foundation works well if you are already near Kandy. Tell us your preference when booking.',
      },
      {
        q: 'Are entrance fees included?',
        a: 'No. Entrance fees are not included and are paid on site. The tour price covers the private vehicle, driver, highway tolls and parking. Modest dress covering shoulders and knees is required for the temple.',
      },
      {
        q: 'Can this day tour start from Colombo and return the same evening?',
        a: 'Absolutely. Expect a 3 to 4 hour drive each way with stops at elephants and tea country breaking the journey. An early departure maximises time at the Tooth Temple.',
      },
      {
        q: 'How do I book this private Kandy day tour directly?',
        a: 'Send your travel dates, group size and preferred hotel level through the booking form, WhatsApp or email. Our local team replies with a clear price and a tailor made plan, and you book directly with us, with no middlemen.',
      },
],
  },

  de: {
    title: 'Private Tagestour nach Kandy in Sri Lanka',
    description:
      'Erleben Sie das kulturelle Herz Sri Lankas mit einer geführten Tagestour nach Kandy, inklusive Elefanten, Tempeln, Tee und malerischen Ausblicken.',
    duration: '1 Tag',
    persons: '1 bis 20 Reisende',
    tourType: 'Tagestour',
    overview:
      'Diese eintägige Reise nach Kandy führt Sie durch die kulturelle Hauptstadt Sri Lankas. Besuchen Sie die Millennium Elephant Foundation oder das Pinnawala Elephant Orphanage, erkunden Sie den heiligen Zahntempel, genießen Sie den Besuch einer Teefabrik und Plantage, entspannen Sie am Kandy See mit Aussichtspunkt und machen Sie optional einen Abstecher zu einem Kräuter- und Gewürzgarten. Perfekt für Reisende, die Kultur, Natur und Tradition an einem einzigen Tag erleben möchten.',
    includes: [
      'Autobahngebühren und Parkgebühren',
      'Englischsprachiger professioneller Fahrer',
      'Klimatisiertes Privatfahrzeug',
    ],
    excludes: ['Speisen und Getränke', 'Eintritts- und Aktivitätsgebühren'],
    seoIntro:
      'Tagestouren nach Kandy bündeln Sri Lankas letzte Königsstadt in ein einziges kulturelles Erlebnis: Elefanten, heilige buddhistische Rituale und Ceylon Tee in den Bergen. Besuchen Sie auf dem Weg die Millennium Elephant Foundation oder das Pinnawala Elephant Orphanage und betreten Sie anschließend den Zahntempel, in dem täglich Pujazeremonien um die verehrte Zahnreliquie Buddhas stattfinden. Der Besuch einer aktiven Teefabrik und Plantage zeigt, wie der weltberühmte Ceylon Tee gerollt, oxidiert und verkostet wird, während der Kandy See und der obere Aussichtspunkt malerische Panoramen der Seestadt bieten. Ein optionaler Halt in einem Gewürz- und Kräutergarten stellt bei ausreichender Zeit Zimt, Pfeffer und ayurvedische Pflanzen vor. Eintrittsgebühren zahlen Sie vor Ort. Sundown Tours übernimmt Autobahngebühren, Parkgebühren und den privaten klimatisierten Transport mit einem englischsprachigen Fahrerguide. Das Mittagessen ist flexibel am See oder in einem Plantagenbungalow möglich. Perfekt für Reisende mit Standort in Colombo, Negombo oder Kandy, die Tiefe erleben möchten, ohne in den Bergen zu übernachten.',
    highlights: [
      'Besuch der Millennium Elephant Foundation oder des Pinnawala Elephant Orphanage',
      'Zahntempel mit kandyanischer Architektur und Seeblick',
      'Teefabrik und Plantagenbesuch mit frischer Ceylon Teeverkostung',
      'Spaziergang am Kandy See und Fotostopps am malerischen Stadtaussichtspunkt',
      'Optionaler Kräuter- und Gewürzgarten mit Vorführung des lokalen Anbaus',
    ],
    whoIsFor:
      'Geeignet für kulturinteressierte Paare, Familien und Erstbesucher, die das Wesentliche von Kandy an einem Tag erleben möchten, ohne allein mit Bussen im Bergland oder Tuk Tuk Fahrern zurechtkommen zu müssen.',
    bestTimeNote:
      'Ganzjährig möglich; im Kulturdreieck ist es von Juni bis September am trockensten, während von Dezember bis März die Aussichtspunkte über Kandy die klarste Sicht bieten. Die abendliche Puja im Zahntempel ist sehenswert, fragen Sie uns bei der Buchung danach.',
    faq: [
      {
        q: 'Besuchen wir Pinnawala oder die Millennium Elephant Foundation?',
        a: 'Wir wählen je nach Abholort und Zeitplan. Pinnawala passt gut zu Routen ab Colombo; die Millennium Elephant Foundation eignet sich, wenn Sie bereits in der Nähe von Kandy sind. Teilen Sie uns Ihre Präferenz bei der Buchung mit.',
      },
      {
        q: 'Sind die Eintrittsgebühren enthalten?',
        a: 'Nein. Eintrittsgebühren sind nicht enthalten und werden vor Ort bezahlt. Der Tourpreis umfasst Privatfahrzeug, Fahrer, Autobahngebühren und Parkgebühren. Für den Tempelbesuch ist Kleidung erforderlich, die Schultern und Knie bedeckt.',
      },
      {
        q: 'Kann diese Tagestour ab Colombo starten und am selben Abend zurückkehren?',
        a: 'Ja, problemlos. Rechnen Sie mit 3 bis 4 Stunden Fahrzeit pro Strecke, unterbrochen durch Stopps bei den Elefanten und im Teeland. Eine frühe Abfahrt maximiert die Zeit am Zahntempel.',
      },
      {
        q: 'Wie buche ich diese private Tagestour nach Kandy direkt?',
        a: 'Senden Sie uns Reisedaten, Gruppengröße und gewünschte Hotelkategorie über das Buchungsformular, WhatsApp oder per Mail. Unser lokales Team antwortet mit einem klaren Preis und einem individuellen Plan. Sie buchen direkt bei uns, ohne Zwischenhändler.',
      },
],
    days: [
      {
        title: 'Kandy Tagestour Reiseroute',
        activities: [
          {
            type: 'Geführte Tour',
            title: 'Kandy Tagestour Reiseroute',
            description:
              'Beobachten Sie Elefanten aus nächster Nähe und erfahren Sie mehr über Elefantenpflege und Artenschutz.',
          },
          {
            type: 'Geführte Tour',
            title: 'Millennium Elephant Foundation / Pinnawala Elephant Orphanage',
            description:
              'Beobachten Sie Elefanten aus nächster Nähe und erfahren Sie mehr über Elefantenpflege und Artenschutz.',
          },
          {
            type: 'Aktivität',
            title: 'Zahntempel (Sri Dalada Maligawa)',
            description:
              'Besuchen Sie den heiligsten buddhistischen Tempel Sri Lankas im Herzen von Kandy.',
          },
          {
            type: 'Geführte Tour',
            title: 'Teefabrik und Teeplantage',
            description:
              'Erkunden Sie eine Teefabrik und Plantage und erfahren Sie, wie der weltberühmte Ceylon Tee hergestellt wird.',
          },
          {
            type: 'Besichtigung',
            title: 'Kandy See und Aussichtspunkt',
            description:
              'Genießen Sie malerische Ausblicke auf die Stadt Kandy und entspannen Sie am pittoresken Kandy See.',
          },
          {
            type: 'Optionaler Besuch',
            title: 'Kräuter- und Gewürzgarten',
            description:
              'Optionaler Besuch eines Kräuter- und Gewürzgartens, um mehr über sri lankische Gewürze und Heilkräuter zu erfahren.',
          },
        ],
      },
    ],
  },

  fr: {
 title: 'Excursion privée d’une journée à Kandy au Sri Lanka',
 description:
 'Découvrez le cœur culturel du Sri Lanka lors d’une excursion guidée d’une journée à Kandy, avec éléphants, temples, thé et vues panoramiques.',
 duration: '1 jour',
 persons: '1 à 20 voyageurs',
 tourType: 'Excursion d’une journée',
 overview:
 'Cette excursion d’une journée à Kandy vous emmène à travers la capitale culturelle du Sri Lanka. Visitez la Millennium Elephant Foundation ou l’orphelinat d’éléphants de Pinnawala, explorez le sacré Temple de la Dent, profitez de la visite d’une fabrique et d’une plantation de thé, profitez de la détente au lac de Kandy et à son point de vue, puis faites une halte optionnelle dans un jardin d’épices et de plantes. Idéal pour les voyageurs en quête de culture, de nature et de traditions en une seule journée.',
 includes: [
      'Péages d’autoroute et frais de parking',
      'Chauffeur professionnel anglophone',
      'Véhicule privé climatisé',
    ],
 excludes: ['Repas et boissons', 'Entrées et frais d’activités'],
 seoIntro:
 'Les excursions d’une journée à Kandy résument la dernière capitale royale du Sri Lanka en une seule immersion culturelle : éléphants, rituel bouddhiste sacré et thé de Ceylan dans les collines. Visitez en chemin la Millennium Elephant Foundation ou l’orphelinat d’éléphants de Pinnawala, puis entrez dans le Temple de la Dent sacrée, où des cérémonies de puja quotidiennes entourent la relique vénérée de la dent de Bouddha. La visite d’une fabrique et d’une plantation de thé en activité explique comment le célèbre thé de Ceylan est roulé, oxydé et dégusté, tandis que le lac de Kandy et son point de vue supérieur offrent des panoramas de carte postale sur la ville lacustre. Une halte optionnelle dans un jardin d’épices et de plantes permet de découvrir cannelle, poivre et plantes ayurvédiques si le temps le permet. Les droits d’entrée se paient sur place. Sundown Tours prend en charge les péages, le stationnement et le transport privé climatisé avec un chauffeur guide anglophone. Le déjeuner est flexible, près du lac ou dans un bungalow de plantation. Idéal pour les voyageurs basés à Colombo, Negombo ou Kandy souhaitant approfondir leur découverte sans nuitée dans les collines.',
 highlights: [
 'Visite de la Millennium Elephant Foundation ou de l’orphelinat d’éléphants de Pinnawala',
 'Temple de la Dent sacrée avec architecture kandyenne et vue sur le lac',
 'Visite d’une fabrique et d’une plantation de thé avec dégustation de thé de Ceylan frais',
 'Promenade au lac de Kandy et arrêts photo au point de vue panoramique sur la ville',
 'Jardin d’épices et de plantes optionnel avec démonstration de culture locale',
 ],
 whoIsFor:
 'Convient aux couples et familles passionnés de culture ainsi qu’aux visiteurs venant pour la première fois, qui souhaitent découvrir l’essentiel de Kandy en une journée sans naviguer seuls dans les bus des collines ou avec les chauffeurs de tuk tuk.',
 bestTimeNote:
 'Praticable toute l’année ; le Triangle Culturel est le plus sec de juin à septembre, tandis que de décembre à mars les points de vue de Kandy offrent une vue plus dégagée. La puja du soir au Temple de la Dent vaut le détour ; mentionnez cette envie à notre équipe lors de la réservation.',
 faq: [
 {
 q: 'Nous visitons Pinnawala ou la Millennium Elephant Foundation ?',
 a: 'Nous choisissons selon votre point de départ et l’horaire. Pinnawala convient aux itinéraires depuis Colombo ; la Millennium Elephant Foundation est adaptée si vous êtes déjà près de Kandy. Précisez votre préférence lors de la réservation.',
 },
 {
 q: 'Les droits d’entrée sont ils inclus ?',
 a: 'Non. Les droits d’entrée ne sont pas inclus et se paient sur place. Le prix couvre le véhicule privé, le chauffeur, les péages et le stationnement. Une tenue couvrant épaules et genoux est requise pour entrer dans le temple.',
 },
 {
 q: 'Cette excursion peut partir de Colombo et revenir le même soir ?',
 a: 'Absolument. Prévoyez 3 à 4 heures de route dans chaque sens, avec des arrêts chez les éléphants et dans les plantations de thé pour couper le trajet. Un départ matinal maximise le temps passé au Temple de la Dent.',
 },
      {
        q: 'Comment réserver directement cette excursion privée à Kandy ?',
        a: 'Envoyez vos dates, la taille du groupe et la catégorie d’hôtel souhaitée via le formulaire de réservation, WhatsApp ou par email. Notre équipe locale répond avec un prix clair et un programme sur mesure. Vous réservez directement chez nous, sans intermédiaire.',
      },
],
 days: [
 {
 title: 'Itinéraire de l’excursion à Kandy',
 activities: [
 {
 type: 'Visite guidée',
 title: 'Itinéraire de l’excursion à Kandy',
 description:
 'Observez des éléphants de près et découvrez les soins qui leur sont apportés ainsi que les efforts de conservation.',
 },
 {
 type: 'Visite guidée',
 title: 'Millennium Elephant Foundation / Orphelinat d’éléphants de Pinnawala',
 description:
 'Observez des éléphants de près et découvrez les soins qui leur sont apportés ainsi que les efforts de conservation.',
 },
 {
 type: 'Activité',
 title: 'Temple de la Dent sacrée',
 description:
 'Visitez le temple bouddhiste le plus sacré du Sri Lanka, situé au cœur de Kandy.',
 },
 {
 type: 'Visite guidée',
 title: 'Fabrique et plantation de thé',
 description:
 'Explorez une fabrique et une plantation de thé et découvrez comment est produit le célèbre thé de Ceylan.',
 },
 {
 type: 'Visite touristique',
 title: 'Lac de Kandy et point de vue',
 description:
 'Profitez de vues panoramiques sur la ville de Kandy et profitez de la détente près du pittoresque lac de Kandy.',
 },
 {
 type: 'Visite optionnelle',
 title: 'Jardin d’épices et de plantes',
 description:
 'Visite optionnelle d’un jardin d’épices et de plantes pour découvrir les épices et herbes sri lankaises.',
 },
 ],
 },
 ],
 },

  it: {
    title: 'Escursione privata di un giorno a Kandy in Sri Lanka',
    description:
      'Vivete il cuore culturale dello Sri Lanka con un’escursione guidata di un giorno a Kandy, tra elefanti, templi, tè e panorami suggestivi.',
    duration: '1 giorno',
    persons: '1 a 20 viaggiatori',
    tourType: 'Tour di un giorno',
    overview:
      'Questo tour di un giorno a Kandy vi porta attraverso la capitale culturale dello Sri Lanka. Visitate la Millennium Elephant Foundation o l’orfanotrofio degli elefanti di Pinnawala, esplora il sacro Tempio del Dente, godetevi la visita a una fabbrica e piantagione di tè, rilassatevi al Lago di Kandy e al suo punto panoramico, con una sosta opzionale in un giardino di erbe e spezie. Perfetto per i viaggiatori in cerca di cultura, natura e tradizione in un’unica giornata.',
    includes: [
      'Pedaggi autostradali e parcheggi',
      'Autista professionista di lingua inglese',
      'Veicolo privato climatizzato',
    ],
    excludes: ['Cibo e bevande', 'Ingressi e costi delle attività'],
    seoIntro:
      'Le escursioni di un giorno a Kandy racchiudono l’ultima capitale reale dello Sri Lanka in un’unica immersione culturale: elefanti, rituali buddisti sacri e tè di Ceylon sulle colline. Visitate lungo il percorso la Millennium Elephant Foundation o l’orfanotrofio degli elefanti di Pinnawala, poi entrate nel Tempio del Dente del Buddha, dove ogni giorno si svolgono cerimonie di puja attorno alla venerata reliquia del dente del Buddha. La visita a una fabbrica e piantagione di tè in funzione spiega come il famoso tè di Ceylon viene arrotolato, ossidato e degustato, mentre il Lago di Kandy e il punto panoramico superiore offrono viste da cartolina sulla città lacustre. Una sosta opzionale in un giardino di erbe e spezie permette di conoscere cannella, pepe e piante ayurvediche, tempo permettendo. Gli ingressi si pagano sul posto. Sundown Tours copre i pedaggi autostradali, il parcheggio e il trasporto privato climatizzato con un autista di lingua inglese. Il pranzo è flessibile, vicino al lago o in un bungalow di piantagione. Perfetta per i viaggiatori con base a Colombo, Negombo o Kandy che vogliono approfondire senza pernottare sulle colline.',
    highlights: [
      'Visita alla Millennium Elephant Foundation o all’orfanotrofio degli elefanti di Pinnawala',
      'Tempio del Dente del Buddha con architettura kandyana e vista sul lago',
      'Visita a una fabbrica e piantagione di tè con degustazione di tè di Ceylon fresco',
      'Passeggiata al Lago di Kandy e soste fotografiche al punto panoramico sulla città',
      'Giardino di erbe e spezie opzionale con dimostrazione della coltivazione locale',
    ],
    whoIsFor:
      'Adatta a coppie e famiglie appassionate di cultura e a chi visita per la prima volta, che vogliono scoprire l’essenziale di Kandy in un giorno senza doversi orientare da soli tra bus di montagna o tuk tuk.',
    bestTimeNote:
      'Disponibile tutto l’anno; il Triangolo Culturale è più secco da giugno a settembre, mentre da dicembre a marzo i punti panoramici di Kandy offrono vedute più nitide. La puja serale al Tempio del Dente merita di essere programmata: chiedeteci di tenerne conto al momento della prenotazione.',
    faq: [
      {
        q: 'Pinnawala o Millennium Elephant Foundation: quale visitiamo?',
        a: 'Scegliamo in base al punto di ritiro e agli orari. Pinnawala è adatta agli itinerari da Colombo; la Millennium Elephant Foundation è comoda se siete già vicini a Kandy. Comunicateci la vostra preferenza al momento della prenotazione.',
      },
      {
        q: 'Gli ingressi alle attrazioni sono inclusi?',
        a: 'No. Gli ingressi non sono inclusi e si pagano sul posto. Il prezzo comprende veicolo privato, autista, pedaggi autostradali e parcheggio. Per l’ingresso al tempio serve un abbigliamento che copra spalle e ginocchia.',
      },
      {
        q: 'Questa escursione può partire da Colombo e tornare la stessa sera?',
        a: 'Assolutamente sì. Prevedete da 3 a 4 ore di viaggio per tratta, con soste dagli elefanti e nelle zone del tè a interrompere il percorso. Una partenza mattutina massimizza il tempo al Tempio del Dente.',
      },
      {
        q: 'Come prenoto direttamente questa escursione privata a Kandy?',
        a: 'Inviate date di viaggio, numero di persone e categoria di hotel desiderata tramite il modulo di prenotazione, WhatsApp o email. Il nostro team locale risponde con un prezzo chiaro e un programma su misura. Prenotate direttamente con noi, senza intermediari.',
      },
],
    days: [
      {
        title: 'Itinerario dell’escursione a Kandy',
        activities: [
          {
            type: 'Tour guidato',
            title: 'Itinerario dell’escursione a Kandy',
            description:
              'Osservate gli elefanti da vicino e scoprite come vengono curati e protetti.',
          },
          {
            type: 'Tour guidato',
            title: 'Millennium Elephant Foundation / Orfanotrofio degli elefanti di Pinnawala',
            description:
              'Osservate gli elefanti da vicino e scoprite come vengono curati e protetti.',
          },
          {
            type: 'Attività',
            title: 'Tempio del Dente del Buddha',
            description:
              'Visitate il tempio buddista più sacro dello Sri Lanka, nel cuore di Kandy.',
          },
          {
            type: 'Tour guidato',
            title: 'Fabbrica e piantagione di tè',
            description:
              'Esplorate una fabbrica e una piantagione di tè e scoprite come nasce il celebre tè di Ceylon.',
          },
          {
            type: 'Visitate turistica',
            title: 'Lago di Kandy e punto panoramico',
            description:
              'Godetevi vedute suggestive sulla città di Kandy e rilassatevi vicino al pittoresco Lago di Kandy.',
          },
          {
            type: 'Visitate opzionale',
            title: 'Giardino di erbe e spezie',
            description:
              'Visitate opzionale a un giardino di erbe e spezie per scoprire le spezie e le erbe tipiche dello Sri Lanka.',
          },
        ],
      },
    ],
  },

  es: {
    title: 'Excursión privada de un día a Kandy, en Sri Lanka',
    description:
      'Descubra el corazón cultural de Sri Lanka con una excursión guiada de un día a Kandy, con elefantes, templos, té y vistas panorámicas.',
    duration: '1 día',
    persons: '1 a 20 viajeros',
    tourType: 'Excursión de un día',
    overview:
      'Este viaje de un día a Kandy le lleva a través de la capital cultural de Sri Lanka. Visite la Millennium Elephant Foundation o el orfanato de elefantes de Pinnawala, explore el sagrado Templo del Diente, disfrute de la visita a una fábrica y plantación de té, relájese en el Lago Kandy y su mirador, y haga una parada opcional en un jardín de hierbas y especias. Perfecto para viajeros que buscan cultura, naturaleza y tradición en un solo día.',
    includes: [
      'Peajes de autopista y aparcamiento',
      'Chofer profesional de habla inglesa',
      'Vehículo privado con aire acondicionado',
    ],
    excludes: ['Comidas y bebidas', 'Entradas y costes de actividades'],
    seoIntro:
      'Las excursiones de un día a Kandy condensan la última capital real de Sri Lanka en una sola inmersión cultural: elefantes, ritual budista sagrado y té de Ceilán en las colinas. Visite en el camino la Millennium Elephant Foundation o el orfanato de elefantes de Pinnawala, y luego entre en el Templo del Diente de Buda, donde a diario se celebran ceremonias de puja alrededor de la venerada reliquia del diente de Buda. La visita a una fábrica y plantación de té en funcionamiento explica como se enrolla, oxida y cata el famoso té de Ceilán, mientras que el Lago Kandy y el mirador superior ofrecen panorámicas de postal de la ciudad lacustre. Una parada opcional en un jardín de hierbas y especias presenta canela, pimienta y plantas ayurvédicas si el tiempo lo permite. Las entradas se pagan en el lugar. Sundown Tours cubre los peajes, el aparcamiento y el transporte privado con aire acondicionado con un chofer de habla inglesa. El almuerzo es flexible, cerca del lago o en un bungalow de plantación. Perfecta para viajeros alojados en Colombo, Negombo o Kandy que desean profundizar sin pasar la noche en las colinas.',
    highlights: [
      'Visita a la Millennium Elephant Foundation o al orfanato de elefantes de Pinnawala',
      'Templo del Diente de Buda con arquitectura kandiana y vistas al lago',
      'Visita a una fábrica y plantación de té con degustación de té de Ceilán fresco',
      'Paseo por el Lago Kandy y paradas fotográficas en el mirador panorámico de la ciudad',
      'Jardín de hierbas y especias opcional con demostración de cultivo local',
    ],
    whoIsFor:
      'Adecuada para parejas y familias interesadas en la cultura y para quienes visitan por primera vez, que desean conocer lo esencial de Kandy en un día sin tener que orientarse solos entre autobuses de montaña o mototaxis.',
    bestTimeNote:
      'Disponible todo el año; el Triángulo Cultural es más seco de junio a septiembre, mientras que de diciembre a marzo los miradores de Kandy ofrecen vistas más despejadas. La puja vespertina en el Templo del Diente merece planificarse pregúntenos al reservar.',
    faq: [
      {
        q: '¿Visitamos Pinnawala o la Millennium Elephant Foundation?',
        a: 'Elegimos según su punto de recogida y el horario. Pinnawala es adecuada para rutas desde Colombo; la Millennium Elephant Foundation conviene si ya está cerca de Kandy. Indíquenos su preferencia al reservar.',
      },
      {
        q: '¿Están incluidas las entradas?',
        a: 'No. Las entradas no están incluidas y se pagan en el lugar. El precio cubre el vehículo privado, el conductor, los peajes y el aparcamiento. Para entrar al templo se requiere ropa que cubra hombros y rodillas.',
      },
      {
        q: '¿Puede esta excursión salir de Colombo y regresar la misma noche?',
        a: 'Sin duda. Cuente con entre 3 y 4 horas de trayecto en cada sentido, con paradas en la zona de elefantes y de té que rompen el viaje. Una salida temprana maximiza el tiempo en el Templo del Diente.',
      },
      {
        q: '¿Cómo reservo directamente esta excursión privada a Kandy?',
        a: 'Envíenos sus fechas de viaje, el tamaño del grupo y la categoría de hotel que prefiere a través del formulario de reserva, WhatsApp o email. Nuestro equipo local responde con un precio claro y un plan a medida. Usted reserva directamente con nosotros, sin intermediarios.',
      },
],
    days: [
      {
        title: 'Itinerario de la excursión a Kandy',
        activities: [
          {
            type: 'Tour guiado',
            title: 'Itinerario de la excursión a Kandy',
            description:
              'Observe a los elefantes de cerca y conozca su cuidado y los esfuerzos de conservación.',
          },
          {
            type: 'Tour guiado',
            title: 'Millennium Elephant Foundation / Orfanato de elefantes de Pinnawala',
            description:
              'Observe a los elefantes de cerca y conozca su cuidado y los esfuerzos de conservación.',
          },
          {
            type: 'Actividad',
            title: 'Templo del Diente de Buda',
            description:
              'Visite el templo budista más sagrado de Sri Lanka, en el corazón de Kandy.',
          },
          {
            type: 'Tour guiado',
            title: 'Fábrica y plantación de té',
            description:
              'Explore una fábrica y plantación de té y descubra cómo se elabora el famoso té de Ceilán.',
          },
          {
            type: 'Turismo',
            title: 'Lago Kandy y mirador',
            description:
              'Disfrute de vistas panorámicas de la ciudad de Kandy y relájese junto al pintoresco Lago Kandy.',
          },
          {
            type: 'Visite opcional',
            title: 'Jardín de hierbas y especias',
            description:
              'Visite opcional a un jardín de hierbas y especias para descubrir las especias y hierbas típicas de Sri Lanka.',
          },
        ],
      },
    ],
  },

  pl: {
 title: 'Prywatna jednodniowa wycieczka do Kandy na Sri Lance',
 description:
 'Poznaj kulturalne serce Sri Lanki podczas całodniowej wycieczki z przewodnikiem do Kandy, ze słoniami, świątyniami, herbatą i widokami.',
 duration: '1 dzień',
 persons: 'Od 1 do 20 podróżnych',
 tourType: 'Wycieczka jednodniowa',
 overview:
 'Ta jednodniowa wycieczka do Kandy prowadzi przez kulturalną stolicę Sri Lanki. Odwiedzisz Millennium Elephant Foundation lub sierociniec słoni w Pinnawali, zwiedzisz świętą Świątynię Zęba Buddy, odbędziesz wizytę w fabryce i na plantacji herbaty, odpoczniesz nad Jeziorem Kandy przy punkcie widokowym, a opcjonalnie zajrzysz do ogrodu ziół i przypraw. Idealna dla podróżnych szukających kultury, natury i tradycji w jednym dniu.',
 includes: [
      'Opłaty autostradowe i parkingowe',
      'Profesjonalny kierowca mówiący po angielsku',
      'Klimatyzowany prywatny pojazd',
    ],
 excludes: ['Jedzenie i napoje', 'Bilety wstępu i opłaty za atrakcje'],
 seoIntro:
 'Jednodniowa wycieczka do Kandy łączy w jednym kulturowym doświadczeniu ostatnią królewską stolicę Sri Lanki, słonie, święty rytuał buddyjski i cejlońską herbatę z gór. Po drodze odwiedzą Państwo Millennium Elephant Foundation lub sierociniec słoni w Pinnawali, a następnie wejdą Państwo do Świątyni Zęba Buddy, gdzie codziennie odbywają się ceremonie puja wokół czczonej relikwii zęba Buddy. Wizyta w działającej fabryce i na plantacji herbaty pokazuje, jak słynna cejlońska herbata jest zwijana, poddawana oksydacji i degustowana, a Jezioro Kandy oraz górny punkt widokowy oferują widokowe panoramy miasta nad jeziorem. Opcjonalny przystanek w ogrodzie ziół i przypraw pozwala, jeśli czas pozwoli, poznać cynamon, pieprz i rośliny ajurwedyjskie. Bilety wstępu płaci się na miejscu. Sundown Tours pokrywa opłaty autostradowe, parking i prywatny klimatyzowany transport z anglojęzycznym kierowcą przewodnikiem. Lunch można zjeść elastycznie nad jeziorem lub w bungalowie na plantacji. Idealna dla podróżnych zatrzymujących się w Colombo, Negombo lub Kandy, którzy chcą głębiej poznać miasto bez noclegu w górach.',
 highlights: [
 'Wizyta w Millennium Elephant Foundation lub sierocińcu słoni w Pinnawali',
 'Świątynia Zęba Buddy z kandyjską architekturą i widokiem na jezioro',
 'Wizyta w fabryce i na plantacji herbaty z degustacją świeżej cejlońskiej herbaty',
 'Spacer nad Jeziorem Kandy i przystanki fotograficzne na panoramicznym punkcie widokowym miasta',
 'Opcjonalny ogród ziół i przypraw z prezentacją lokalnej uprawy',
 ],
 whoIsFor:
 'Odpowiednia dla par i rodzin zainteresowanych kulturą oraz osób odwiedzających Sri Lankę po raz pierwszy, które chcą poznać najważniejsze miejsca Kandy w jeden dzień, bez samodzielnego poruszania się górskimi autobusami czy tuktukami.',
 bestTimeNote:
 'Dostępna przez cały rok; Trójkąt Kulturowy jest najsuchszy od czerwca do września, natomiast od grudnia do marca punkty widokowe Kandy oferują wyraźniejsze widoki. Wieczorna puja w Świątyni Zęba jest warta zaplanowania; prosimy zapytać o nią przy rezerwacji.',
 faq: [
 {
 q: 'Czy odwiedzamy Pinnawalę, czy Millennium Elephant Foundation?',
 a: 'Wybieramy w zależności od miejsca odbioru i harmonogramu. Pinnawala pasuje do trasy z Colombo; Millennium Elephant Foundation sprawdza się, jeśli są Państwo już w pobliżu Kandy. Prosimy podać preferencję przy rezerwacji.',
 },
 {
 q: 'Czy bilety wstępu są wliczone w cenę?',
 a: 'Nie. Bilety wstępu nie są wliczone i płaci się za nie na miejscu. Cena obejmuje prywatny pojazd, kierowcę, opłaty autostradowe i parking. Do wejścia do świątyni wymagany jest strój zakrywający ramiona i kolana.',
 },
 {
 q: 'Czy ta wycieczka może zaczynać się w Colombo i wracać tego samego wieczoru?',
 a: 'Zdecydowanie tak. Prosimy liczyć się z 3 do 4 godzinami jazdy w każdą stronę, z przystankami u słoni i w krainie herbaty przerywającymi podróż. Wczesny wyjazd pozwala maksymalnie wykorzystać czas w Świątyni Zęba.',
 },
      {
        q: 'Jak zarezerwować bezpośrednio prywatną wycieczkę jednodniową do Kandy?',
        a: 'Prosimy przesłać daty podróży, liczbę osób i preferowaną kategorię hotelu przez formularz rezerwacji, WhatsApp lub mailem. Nasz lokalny zespół odpowie jasną ceną i planem na miarę. Rezerwują Państwo bezpośrednio u nas, bez pośredników.',
      },
],
 days: [
 {
 title: 'Plan wycieczki do Kandy',
 activities: [
 {
 type: 'Wycieczka z przewodnikiem',
 title: 'Plan wycieczki do Kandy',
 description:
 'Obserwuj słonie z bliska i poznaj zasady opieki nad nimi oraz działania na rzecz ich ochrony.',
 },
 {
 type: 'Wycieczka z przewodnikiem',
 title: 'Millennium Elephant Foundation / Sierociniec słoni w Pinnawali',
 description:
 'Obserwuj słonie z bliska i poznaj zasady opieki nad nimi oraz działania na rzecz ich ochrony.',
 },
 {
 type: 'Aktywność',
 title: 'Świątynia Zęba Buddy',
 description:
 'Odwiedź najświętszą świątynię buddyjską Sri Lanki, położoną w samym centrum Kandy.',
 },
 {
 type: 'Wycieczka z przewodnikiem',
 title: 'Fabryka i plantacja herbaty',
 description:
 'Zwiedź fabrykę i plantacje herbaty i poznaj proces produkcji słynnej herbaty cejlońskiej.',
 },
 {
 type: 'Zwiedzanie',
 title: 'Jezioro Kandy i punkt widokowy',
 description:
 'Podziwiaj piękne widoki na miasto Kandy i odpocznij nad malowniczym Jeziorem Kandy.',
 },
 {
 type: 'Wizyta opcjonalna',
 title: 'Ogród ziół i przypraw',
 description:
 'Opcjonalna wizyta w ogrodzie ziół i przypraw, aby poznać lankijskie przyprawy i zioła.',
 },
 ],
 },
 ],
 },

  ru: {
    title: 'Частный однодневный тур в Канди на Шри Ланке',
    description:
      'Познакомьтесь с культурным сердцем Шри Ланки в однодневном туре с гидом в Канди, включающем слонов, храмы, чай и живописные виды.',
    duration: '1 день',
    persons: 'От 1 до 20 путешественников',
    tourType: 'Однодневный тур',
    overview:
      'Эта однодневная поездка в Канди познакомит вас с культурной столицей Шри Ланки. Посетите Millennium Elephant Foundation или приют слонов Пиннавела, побывайте в священном Храме Зуба Будды, насладитесь визитом на чайную фабрику и плантацию, отдохните у озера Канди со смотровой площадкой и по желанию заглянете в сад трав и специй. Идеально для путешественников, ищущих культуру, природу и традиции за один день.',
    includes: [
      'Дорожные сборы и парковка',
      'Профессиональный англоговорящий водитель',
      'Частный автомобиль с кондиционером',
    ],
    excludes: ['Еда и напитки', 'Входные билеты и оплата активностей'],
    seoIntro:
      'Однодневные туры в Канди объединяют последнюю королевскую столицу Шри Ланки в одно культурное погружение слоны, священный буддийский ритуал и цейлонский чай среди гор. По пути посетите Millennium Elephant Foundation или приют слонов Пиннавела, а затем зайдите в Храм Зуба Будды, где ежедневно проходят церемонии пуджи вокруг почитаемой реликвии зуба Будды. Посещение действующей чайной фабрики и плантации показывает, как всемирно известный цейлонский чай скручивают, окисляют и дегустируют, а озеро Канди и верхняя смотровая площадка предлагают открыточные панорамы города у озера. Дополнительная остановка в саду трав и специй знакомит с корицей, перцем и аюрведическими растениями, если позволяет время. Входные билеты оплачиваются на месте. Sundown Tours берёт на себя дорожные сборы, парковку и частный транспорт с кондиционером и англоговорящим водителем и гидом. Обед можно устроить гибко у озера или в плантационном бунгало. Идеально для путешественников, проживающих в Коломбо, Негомбо или Канди, которые хотят глубже познакомиться с городом без ночёвки в горах.',
    highlights: [
      'Посещение Millennium Elephant Foundation или приюта слонов Пиннавела',
      'Храм Зуба Будды с кандийской архитектурой и видом на озеро',
      'Визит на чайную фабрику и плантацию с дегустацией свежего цейлонского чая',
      'Прогулка у озера Канди и фотостопы на панорамной смотровой площадке города',
      'Дополнительный сад трав и специй с демонстрацией местного выращивания',
    ],
    whoIsFor:
      'Подходит парам и семьям, интересующимся культурой, а также тем, кто впервые посещает Шри Ланку и хочет увидеть главное в Канди за один день без самостоятельных поездок на горных автобусах или тук туках.',
    bestTimeNote:
      'Доступен круглый год; в Культурном треугольнике суше всего с июня по сентябрь, а с декабря по март смотровые площадки Канди дают более чистый обзор. Вечернюю пуджу в Храме Зуба стоит спланировать заранее уточните это при бронировании.',
    faq: [
      {
        q: 'Пиннавела или Millennium Elephant Foundation куда мы едем?',
        a: 'Мы выбираем в зависимости от места посадки и расписания. Пиннавела удобна для маршрутов из Коломбо; Millennium Elephant Foundation подходит, если вы уже находитесь рядом с Канди. Сообщите нам своё предпочтение при бронировании.',
      },
      {
        q: 'Включены ли входные билеты в стоимость?',
        a: 'Нет. Входные билеты не включены и оплачиваются на месте. В стоимость входят частный автомобиль, водитель, дорожные сборы и парковка. Для посещения храма нужна одежда, закрывающая плечи и колени.',
      },
      {
        q: 'Может ли этот однодневный тур начаться в Коломбо и вернуться туда же вечером?',
        a: 'Да, безусловно. Рассчитывайте на 3 до 4 часа пути в каждую сторону с остановками у слонов и в чайном крае, разбивающими дорогу. Ранний выезд позволяет провести больше времени в Храме Зуба.',
      },
      {
        q: 'Как напрямую забронировать частный однодневный тур в Канди?',
        a: 'Отправьте даты поездки, число путешественников и желаемую категорию отелей через форму бронирования, WhatsApp или по электронной почте. Наша местная команда ответит с понятной ценой и маршрутом под вас. Вы бронируете напрямую у нас, без посредников.',
      },
],
    days: [
      {
        title: 'Маршрут тура в Канди',
        activities: [
          {
            type: 'Экскурсия с гидом',
            title: 'Маршрут тура в Канди',
            description:
              'Понаблюдайте за слонами вблизи и узнайте об уходе за ними и природоохранной работе.',
          },
          {
            type: 'Экскурсия с гидом',
            title: 'Millennium Elephant Foundation или приют слонов Пиннавела',
            description:
              'Понаблюдайте за слонами вблизи и узнайте об уходе за ними и природоохранной работе.',
          },
          {
            type: 'Активность',
            title: 'Храм Зуба Будды',
            description:
              'Посетите самый священный буддийский храм Шри Ланки, расположенный в самом центре Канди.',
          },
          {
            type: 'Экскурсия с гидом',
            title: 'Чайная фабрика и плантация',
            description:
              'Побывайте на чайной фабрике и плантации и узнайте, как производится всемирно известный цейлонский чай.',
          },
          {
            type: 'Экскурсия',
            title: 'Озеро Канди и смотровая площадка',
            description:
              'Полюбуйтесь живописными видами города Канди и отдохните у живописного озера Канди.',
          },
          {
            type: 'Дополнительное посещение',
            title: 'Сад трав и специй',
            description:
              'Дополнительное посещение сада трав и специй, чтобы узнать больше о ланкийских специях и травах.',
          },
        ],
      },
    ],
  },
  nl: {
    title: 'Privédagtocht naar Kandy in Sri Lanka',
    description:
      'U beleeft het culturele hart van Sri Lanka tijdens een begeleide dagtocht naar Kandy, met olifanten, tempels, thee en schilderachtige uitzichten.',
    duration: '1 dag',
    persons: '1 tot 20 reizigers',
    tourType: 'Dagtocht',
    overview:
      'Deze eendaagse tocht naar Kandy voert u door de culturele hoofdstad van Sri Lanka. U bezoekt de Millennium Elephant Foundation of het olifantenweeshuis van Pinnawala, verkent de heilige Tempel van de Tand, geniet van een bezoek aan een theefabriek en een plantage, ontspant bij het meer van Kandy en het uitzichtpunt, en stopt desgewenst bij een tuin met kruiden en specerijen. De dag past bij reizigers die cultuur, natuur en traditie op één dag willen beleven.',
    includes: [
      'Snelwegtickets en parkeerkosten',
      'Professionele Engelssprekende chauffeur',
      'Privévoertuig met airconditioning',
    ],
    excludes: ['Eten en drinken', 'Entreegelden en kosten voor activiteiten'],
    seoIntro:
      'Dagtochten naar Kandy vatten de laatste koningsstad van Sri Lanka samen in één culturele ervaring, met olifanten, heilige boeddhistische rituelen en Ceylonthee in de bergen. Onderweg bezoekt u de Millennium Elephant Foundation of het olifantenweeshuis van Pinnawala. Daarna gaat u de Tempel van de Tand binnen, waar dagelijks een pujaceremonie plaatsvindt rond de vereerde tandreliek van Boeddha. Een bezoek aan een werkende theefabriek en plantage laat zien hoe de wereldberoemde Ceylonthee wordt gerold, geoxideerd en geproefd. Het meer van Kandy en het hogere uitzichtpunt bieden schilderachtige uitzichten over de merenstad. Een optionele stop in een tuin met specerijen en kruiden laat, als de tijd het toelaat, kaneel, peper en ayurvedische planten zien. De entreegelden betaalt u ter plaatse. Sundown Tours regelt de snelwegkosten, het parkeren en het vervoer in een privévoertuig met airconditioning en een Engelssprekende chauffeur gids. De lunch is flexibel bij het meer of in een bungalow bij een plantage. De dag past bij reizigers die in Colombo, Negombo of Kandy verblijven en meer diepgang willen, zonder in de bergen te overnachten.',
    highlights: [
      'Bezoek aan de Millennium Elephant Foundation of het olifantenweeshuis van Pinnawala',
      'Tempel van de Tand, met Kandyaanse architectuur en uitzicht op het meer',
      'Bezoek aan een theefabriek en plantage, met een proeverij van verse Ceylonthee',
      'Wandeling langs het meer van Kandy en fotomomenten bij het schilderachtige uitzichtpunt over de stad',
      'Optionele tuin met kruiden en specerijen, met een demonstratie van de lokale teelt',
    ],
    whoIsFor:
      'Geschikt voor stellen, gezinnen en eerste bezoekers met belangstelling voor cultuur, die het belangrijkste van Kandy op één dag willen beleven, zonder in uw eentje de bussen in het heuvelland of tuktukronselaars te moeten trotseren.',
    bestTimeNote:
      'Het hele jaar mogelijk. In de Culturele Driehoek is het van juni tot september het droogst. Van december tot maart is het zicht vanaf de hogere uitzichtpunten boven Kandy het helderst. De puja in de avond bij de Tempel van de Tand is de moeite waard. Vraag ons bij de boeking naar het tijdstip.',
    faq: [
      {
        q: 'Bezoeken wij Pinnawala of de Millennium Elephant Foundation?',
        a: 'Wij kiezen op basis van uw ophaalplaats en het tijdschema. Pinnawala past goed bij routes vanuit Colombo. De Millennium Elephant Foundation is geschikt als u al in de buurt van Kandy bent. Geef uw voorkeur door bij de boeking.',
      },
      {
        q: 'Zijn de entreegelden inbegrepen?',
        a: 'Nee. Entreegelden zijn niet inbegrepen en betaalt u ter plaatse. De prijs dekt het privévoertuig, de chauffeur, de snelwegtickets en de parkeerkosten. Voor het tempelbezoek draagt u kleding die schouders en knieën bedekt.',
      },
      {
        q: 'Kan deze dagtocht vanuit Colombo starten en dezelfde avond terugkeren?',
        a: 'Ja, dat kan. Reken op 3 tot 4 uur rijden per traject, met stops bij de olifanten en in het theeland onderweg. Een vroeg vertrek geeft u de meeste tijd bij de Tempel van de Tand.',
      },
      {
        q: 'Hoe boek ik deze privédagtocht naar Kandy rechtstreeks?',
        a: 'Stuur uw reisdata, groepsgrootte en gewenste hotelcategorie via het boekingsformulier, WhatsApp of per mail. Ons lokale team antwoordt met een duidelijke prijs en een plan op maat. U boekt rechtstreeks bij ons, zonder tussenpersonen.',
      },
],
    days: [
      {
        title: 'Route van de dagtocht naar Kandy',
        activities: [
          {
            type: 'Rondleiding',
            title: 'Route van de dagtocht naar Kandy',
            description:
              'U bekijkt olifanten van dichtbij en leert meer over de verzorging en de bescherming van olifanten.',
          },
          {
            type: 'Rondleiding',
            title: 'Millennium Elephant Foundation of olifantenweeshuis van Pinnawala',
            description:
              'U bekijkt olifanten van dichtbij en leert meer over de verzorging en de bescherming van olifanten.',
          },
          {
            type: 'Activiteit',
            title: 'Tempel van de Tand (Sri Dalada Maligawa)',
            description:
              'U bezoekt de heiligste boeddhistische tempel van Sri Lanka, in het hart van Kandy.',
          },
          {
            type: 'Rondleiding',
            title: 'Theefabriek en theeplantage',
            description:
              'Verken een theefabriek en een plantage en ontdek hoe de wereldberoemde Ceylonthee wordt gemaakt.',
          },
          {
            type: 'Bezienswaardigheid',
            title: 'Meer van Kandy en uitzichtpunt',
            description:
              'Geniet van het uitzicht op de stad Kandy en ontspan bij het schilderachtige meer van Kandy.',
          },
          {
            type: 'Optioneel bezoek',
            title: 'Tuin met kruiden en specerijen',
            description:
              'Optioneel bezoek aan een tuin met kruiden en specerijen, zodat u meer leert over Sri Lankaanse specerijen en geneeskrachtige kruiden.',
          },
        ],
      },
    ],
  },

  ja: {
    title: 'スリランカ、キャンディの日帰り貸切ツアー',
    description: 'ゾウ、寺院、紅茶、景色を巡る、キャンディへの1日ガイド付きツアーで、スリランカの文化の中心を体験します。',
    duration: '日帰り',
    persons: '最大20名',
    tourType: '日帰りツアー',
    overview:
      'キャンディへの日帰りの旅で、スリランカの文化の古都を巡ります。\n\nミレニアム・エレファント・ファウンデーションまたはピンナワラの象の孤児院を訪ね、聖なる仏歯寺を見学し、紅茶工場と茶畑を訪れ、キャンディ湖と展望台でくつろぎ、オプションでハーブとスパイスの庭にも立ち寄ります。\n\n1日で、文化、自然、伝統を味わいたい旅行者に最適です。',
    includes: [
      '高速道路料金と駐車料金',
      '英語を話すプロのドライバー',
      'エアコン付きの専用車',
    ],
    excludes: ['お食事と飲み物', '入場料とアクティビティ料金'],
    seoIntro:
      'キャンディの日帰りツアーは、スリランカ最後の王都を、ゾウ、神聖な仏教の儀式、高原のセイロンティーという、1日の文化体験に凝縮します。途中で、ミレニアム・エレファント・ファウンデーションまたはピンナワラの象の孤児院を訪ね、毎日プージャの儀式が行われる、釈迦の聖なる歯の遺物を祀る仏歯寺に入ります。現役の紅茶工場と茶畑の見学で、世界的に有名なセイロンティーが揉まれ、酸化され、試飲される過程を学び、キャンディ湖と上の展望台では、湖の古都の絵はがきのようなパノラマが広がります。時間があれば、オプションのスパイスとハーブの庭で、シナモン、コショウ、アーユルヴェーダの薬草を知ります。入場料は現地でお支払いいただきます。Sundown Toursの料金には、高速道路料金、駐車料金、英語を話すドライバーガイド付きのエアコン付き専用車が含まれます。昼食は、湖畔または農園のバンガローで自由に選べます。コロンボ、ネゴンボ、キャンディのホテルに滞在し、高原で泊まらずに深く楽しみたい旅行者に最適です。',
    highlights: [
      'ミレニアム・エレファント・ファウンデーションまたはピンナワラの象の孤児院の訪問',
      'キャンディ様式の建築と湖の眺めがある、仏歯寺',
      '紅茶工場と茶畑のツアーで、淹れたてのセイロンティーを試飲',
      'キャンディ湖の散策と、景色のよい街の展望台での撮影',
      '地元の栽培の実演がある、オプションのハーブとスパイスの庭',
    ],
    whoIsFor:
      '文化を重視するカップル、ご家族、初めての方で、高原のバスや客引きのトゥクトゥクを一人で乗りこなさずに、キャンディの要点を1日で見たい方に向いています。',
    bestTimeNote:
      '一年中可能で、文化三角地帯は6月から9月が最も乾燥し、12月から3月は、キャンディの上の展望台からの眺めが澄みます。仏歯寺の夕方のプージャの時間に合わせる価値があるため、ご予約の際にご相談ください。',
    faq: [
      {
        q: 'ピンナワラとミレニアム・エレファント・ファウンデーションのどちらに行きますか？',
        a: 'お迎えの場所と時間に合わせて選びます。ピンナワラはコロンボからのルートに向き、ミレニアム・エレファント・ファウンデーションは、すでにキャンディ付近にいる場合に向いています。ご予約の際に、ご希望をお知らせください。',
      },
      {
        q: '入場料は含まれていますか？',
        a: 'いいえ。入場料は含まれておらず、現地でお支払いいただきます。料金には、専用車、ドライバー、高速道路料金、駐車料金が含まれます。寺院に入るには、肩と膝を隠す服装が必要です。',
      },
      {
        q: 'この日帰りツアーは、コロンボから出発し、同じ日の夕方に戻れますか？',
        a: 'はい。片道3時間から4時間の運転で、ゾウと紅茶の産地への立ち寄りで区切ります。早めに出発すると、仏歯寺での時間を最大限にできます。',
      },
      {
        q: 'このキャンディの日帰り貸切ツアーを、直接予約するにはどうすればよいですか？',
        a: '予約フォーム、WhatsApp、メールで、旅行日程、人数、ご希望のホテルのクラスをお送りください。現地チームが、明確な料金とオーダーメイドのプランをお返事します。仲介業者なしで、当社に直接ご予約いただけます。',
      },
    ],
    days: [
      {
        title: 'キャンディ日帰りツアーの行程',
        activities: [
          {
            type: 'ガイド付きツアー',
            title: 'キャンディ日帰りツアーの行程',
            description:
              'ゾウを間近で観察し、ゾウの世話と保護について学びます。',
          },
          {
            type: 'ガイド付きツアー',
            title: 'ミレニアム・エレファント・ファウンデーション／ピンナワラの象の孤児院',
            description:
              'ゾウを間近で観察し、ゾウの世話と保護について学びます。',
          },
          {
            type: 'アクティビティ',
            title: '仏歯寺',
            description:
              'キャンディの中心にある、スリランカで最も神聖な仏教寺院を訪ねます。',
          },
          {
            type: 'ガイド付きツアー',
            title: '紅茶工場と茶畑',
            description:
              '紅茶工場と茶畑を訪ね、世界的に有名なセイロンティーの作り方を学びます。',
          },
          {
            type: '観光',
            title: 'キャンディ湖と展望台',
            description:
              'キャンディの街の景色を楽しみ、美しいキャンディ湖のほとりでくつろぎます。',
          },
          {
            type: 'オプションの訪問',
            title: 'ハーブとスパイスの庭',
            description:
              'スリランカのスパイスとハーブを学ぶ、ハーブとスパイスの庭へのオプションの訪問です。',
          },
        ],
      },
    ],
  },
  zh: {
    title: '斯里蘭卡康提專屬一日遊',
    description: '透過整天的康提導覽行程，體驗斯里蘭卡的文化核心，包括大象、寺廟、茶與風景景點。',
    duration: '1天',
    persons: '最多20位',
    tourType: '一日遊',
    overview:
      '這趟康提一日遊帶您走進斯里蘭卡的文化古都。參觀千禧大象基金會或品納瓦拉大象孤兒院，探索神聖的佛牙寺，造訪茶廠與茶園，在康提湖與觀景台放鬆，也可選擇停靠草本與香料園。非常適合想在一天內體驗文化、自然與傳統的旅客。',
    includes: [
      '高速公路通行費與停車費',
      '專業英語司機',
      '有空調的專屬車輛',
    ],
    excludes: ['餐飲', '門票與活動費用'],
    seoIntro:
      '康提一日遊把斯里蘭卡最後一座王都濃縮成一次文化沉浸：大象、神聖的佛教儀式與高地的錫蘭茶。沿途參觀千禧大象基金會或品納瓦拉大象孤兒院，然後進入佛牙寺，每日的普迦儀式圍繞著受人崇敬的佛陀聖牙舍利。造訪營運中的茶廠與茶園，了解舉世聞名的錫蘭茶如何揉捻、氧化與品嘗，而康提湖與上方觀景台則呈現湖畔古城的明信片般全景。若時間允許，可選擇停靠香料與草本園，認識肉桂、胡椒與阿育吠陀植物。門票在現場支付。Sundown Tours的價格包含高速公路通行費、停車費，以及配有英語司機兼導遊、有空調的專屬交通。午餐可彈性安排在湖畔附近或茶園別墅。非常適合住在可倫坡、尼甘布或康提飯店、想要深度體驗又不必在高地過夜的旅客。',
    highlights: [
      '參觀千禧大象基金會或品納瓦拉大象孤兒院',
      '佛牙寺，欣賞康提建築與湖畔景色',
      '茶廠與茶園導覽，並品嘗新鮮錫蘭茶',
      '康提湖漫步與風景城市觀景台拍照',
      '選擇性的草本與香料園，並有當地種植示範',
    ],
    whoIsFor: '適合重視文化的情侶、家庭與初訪旅客，想在一天內體驗康提精華，又不必自己搭乘高地巴士或應付嘟嘟車司機。',
    bestTimeNote: '全年皆可成行；文化三角區在6月至9月最乾燥，12月至3月從康提上方觀景台視野更清晰。佛牙寺的傍晚普迦儀式值得抓準時間，預訂時請向我們詢問。',
    faq: [
      {
        q: '我們會去品納瓦拉還是千禧大象基金會？',
        a: '我們會依您的接送地點與時間而定。品納瓦拉適合從可倫坡出發的路線；若您已在康提附近，千禧大象基金會更合適。預訂時請告訴我們您的偏好。',
      },
      {
        q: '門票包含在內嗎？',
        a: '不包含，門票需在現場支付。行程價格包含專屬車輛、司機、高速公路費用與停車費。進入寺廟需穿著遮蓋肩膀與膝蓋的服裝。',
      },
      {
        q: '這個一日遊可以從可倫坡出發，並在當晚返回嗎？',
        a: '當然可以。單程約需3至4小時車程，途中會停靠大象與茶鄉景點來分段。早點出發可讓您在佛牙寺有更多時間。',
      },
      {
        q: '要如何直接預訂這個康提專屬一日遊？',
        a: '請透過預訂表單、WhatsApp或電子郵件，告訴我們您的旅行日期、人數與偏好的飯店等級。我們的當地團隊會回覆明確的價格與量身規劃的行程，您直接向我們預訂，沒有中間商。',
      },
    ],
    days: [
      {
        title: '康提一日遊行程',
        activities: [
          {
            type: '導覽行程',
            title: '康提一日遊行程',
            description: '近距離觀察大象，並認識大象照護與保育。',
          },
          {
            type: '導覽行程',
            title: '千禧大象基金會／品納瓦拉大象孤兒院',
            description: '近距離觀察大象，並認識大象照護與保育。',
          },
          {
            type: '活動',
            title: '康提佛牙寺',
            description: '參觀斯里蘭卡最神聖的佛教寺廟，位於康提市中心。',
          },
          {
            type: '導覽行程',
            title: '茶廠與茶園',
            description: '探索茶廠與茶園，了解舉世聞名的錫蘭茶如何製成。',
          },
          {
            type: '觀光',
            title: '康提湖與觀景台',
            description: '欣賞康提市區的風景，並在如畫的康提湖畔放鬆。',
          },
          {
            type: '選擇性參訪',
            title: '草本與香料園',
            description: '選擇性參訪草本與香料園，認識斯里蘭卡的香料與草本。',
          },
        ],
      },
    ],
  },
};
