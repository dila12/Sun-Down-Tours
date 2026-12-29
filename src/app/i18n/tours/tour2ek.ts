import type { TourContent } from './localize';
import { PACKAGE_EXCLUDES, PACKAGE_INCLUDES_NO_TRAIN } from './package-inclusions';

/**
 * 2 day Ella + Kandy Sri Lanka round tour (id: tour2ek).
 * English is the full BaseTour; locale overlays are authored separately.
 */
export const TOUR2EK: TourContent = {
  en: {
    title: '2 Day Ella and Kandy Private Tour',
    description:
      'Private 2 day tour to Ella and Kandy with your own driver: Udawalawe elephants, Nine Arch Bridge, Ambuluwawa Tower and the Temple of the Tooth. Ends at the airport or your hotel.',
    duration: '2 Days',
    persons: 'Private Tour (1 to 20 Persons)',
    filecode: '2-day-ella-kandy-private-tour-sri-lanka',
    overview: `Experience an unforgettable 2 day journey through Sri Lanka’s wildlife, hill country and cultural capital.
  On day one, visit the Udawalawe Elephant Transit Home before heading to Ella to explore Nine Arch Bridge, Little Adam’s Peak, Flying Ravana and Ravana Falls.
  On day two, travel through the scenic hills to Ramboda Falls and Ambuluwawa Tower before discovering the sacred Temple of the Tooth in Kandy and Pinnawala Elephant Orphanage.
  This private tour ends conveniently at the airport or your hotel.`,
    tourType: 'Round Tour',
    itinerary: [
      {
        day: 1,
        title: 'Udawalawe and Ella Adventure',
        activities: [
          {
            type: 'Wildlife Experience',
            title: { title: 'Udawalawe Elephant Transit Home', icon: 'fa-paw', color: '#27ae60' },
            description:
              'Visit the Udawalawe Elephant Transit Home to observe rescued baby elephants being cared for and rehabilitated before returning to the wild.',
            image: 'assets/img/2daysTours/7.jpg',
          },
          {
            type: 'Scenic Visit',
            title: { title: 'Nine Arch Bridge', icon: 'fa-train', color: '#8e44ad' },
            description:
              'Explore the iconic Nine Arch Bridge in Ella, surrounded by lush greenery and breathtaking hill country views.',
            image: 'assets/img/2daysTours/5.jpg',
          },
          {
            type: 'Hiking',
            title: { title: 'Little Adam’s Peak', icon: 'fa-hiking', color: '#f39c12' },
            description:
              'Enjoy a short scenic hike to Little Adam’s Peak for panoramic views of Ella Gap and the surrounding tea plantations.',
            image: 'assets/img/2daysTours/9.jpg',
          },
          {
            type: 'Adventure',
            title: { title: 'Flying Ravana Zip Line', icon: 'fa-bolt', color: '#e74c3c' },
            description:
              'Experience thrilling zip lining at Flying Ravana Adventure Park overlooking the stunning Ella landscape.',
            image: 'assets/img/2daysTours/10.jpg',
          },
          {
            type: 'Waterfall Visit',
            title: { title: 'Ravana Falls', icon: 'fa-water', color: '#2980b9' },
            description: 'Visit the beautiful Ravana Falls, one of Sri Lanka’s most famous waterfalls located near Ella.',
            image: 'assets/img/2daysTours/11.jpg',
          },
        ],
      },
      {
        day: 2,
        title: 'Hill Country and Kandy Cultural Tour',
        activities: [
          {
            type: 'Waterfall Visit',
            title: { title: 'Ramboda Falls', icon: 'fa-water', color: '#3498db' },
            description: 'Stop at Ramboda Falls, a stunning waterfall nestled in Sri Lanka’s scenic hill country.',
            image: 'assets/img/2daysTours/13.jpg',
          },
          {
            type: 'Scenic Tower Visit',
            title: { title: 'Ambuluwawa Tower', icon: 'fa-mountain', color: '#9b59b6' },
            description:
              'Climb the unique Ambuluwawa Biodiversity Tower for breathtaking 360 degree views of the surrounding mountains.',
            image: 'assets/img/2daysTours/12.jpg',
          },
          {
            type: 'Cultural Visit',
            title: { title: 'Temple of the Sacred Tooth Relic', icon: 'fa-place-of-worship', color: '#d35400' },
            description: 'Visit the sacred Temple of the Tooth in Kandy, one of the most important Buddhist sites in the world.',
            image: 'assets/img/2daysTours/4.jpg',
          },
          {
            type: 'Wildlife Experience',
            title: { title: 'Pinnawala Elephant Orphanage', icon: 'fa-paw', color: '#16a085' },
            description: 'Observe elephants bathing and feeding at the famous Pinnawala Elephant Orphanage.',
            image: 'assets/img/2daysTours/7.jpg',
          },
        ],
      },
    ],
    includes: PACKAGE_INCLUDES_NO_TRAIN.en,
    excludes: PACKAGE_EXCLUDES.en,
    seoIntro:
      'Two days is enough to link Ella\'s highland icons with Kandy\'s sacred heritage when a private chauffeur handles the mountain roads. Day one combines Udawalawe Elephant Transit Home for ethical viewing of rescued calves with Nine Arch Bridge, Little Adam\'s Peak, optional Flying Ravana zip lining and Ravana Falls. Day two descends through Ramboda Falls and the spiral Ambuluwawa Tower before Kandy\'s Temple of the Sacred Tooth and a Pinnawala elephant stop en route to the airport or your hotel. Sundown Tours times train viewpoints and hikes to beat midday crowds while you travel in an air conditioned vehicle with unlimited mileage. Your hotel night includes breakfast and dinner; entrance fees and lunch are extra. Ideal as a pre flight mini circuit from the south coast or a focused add on between beach days and departure.',
    highlights: [
      'Udawalawe Elephant Transit Home and Ella Nine Arch Bridge viewpoints',
      'Little Adam\'s Peak hike and optional Flying Ravana zip line adventure',
      'Ramboda Falls and Ambuluwawa Tower 360 degree mountain panoramas',
      'Kandy Temple of the Sacred Tooth Relic and Pinnawala Elephant Orphanage',
      'Private vehicle with English speaking driver and flexible airport or hotel drop off',
    ],
    whoIsFor:
      'Perfect for transit passengers, honeymooners and small groups with limited time who still want hill country scenery and Kandy culture without a week long commitment.',
    bestTimeNote:
      'Year round, with the dry months of January to March and July to August offering the clearest highland views. Morning starts help finish Kandy and Pinnawala before airport traffic on Day 2.',
    faq: [
      {
        q: 'Can this 2 day tour end at Bandaranaike International Airport?',
        a: 'Yes, the route is designed for convenient airport or hotel drop off on Day 2. Share your flight time so we can plan Pinnawala and Kandy pacing accordingly.',
      },
      {
        q: 'Is overnight accommodation included?',
        a: 'Yes. Overnight stay in a selected 4 Star hotel with breakfast and dinner (Half Board) is included.',
      },
      {
        q: 'Do we have time for the Flying Ravana zip line?',
        a: 'The zip line is optional and weather dependent. If you book it, we shorten another Ella stop, usually a longer Ravana Falls visit, so the day stays relaxed.',
      },
      {
        q: 'How do I book this 2 day Sri Lanka private tour directly?',
        a: 'Send your travel dates, group size and preferred hotel level through the booking form, WhatsApp or email. Our local team replies with a clear price and a tailor made plan, and you book directly with us, with no middlemen.',
      },
],
  },

  de: {
    title: '2 Tage Sri Lanka Privatrundreise: Ella, Kandy und Elefanten in Udawalawe',
    description:
      'Entdecken Sie Sri Lankas Tierwelt, malerisches Bergland und kulturelles Erbe auf dieser Privatrundreise über 2 Tage, die am Flughafen oder in Ihrem Hotel endet.',
    duration: '2 Tage',
    persons: 'Privatrundreise (1 bis 20 Personen)',
    tourType: 'Rundreise',
    overview:
      'Erleben Sie eine unvergessliche Reise über 2 Tage durch Sri Lankas Tierwelt, Bergland und kulturelle Hauptstadt. Am ersten Tag besuchen Sie das Udawalawe Elephant Transit Home, bevor es nach Ella geht, um die Nine Arch Bridge, Little Adam’s Peak, Flying Ravana und die Ravana Wasserfälle zu entdecken. Am zweiten Tag reisen Sie durch die malerischen Hügel zu den Ramboda Wasserfällen und dem Ambuluwawa Turm, bevor Sie den heiligen Zahntempel in Kandy und das Pinnawala Elephant Orphanage besuchen. Diese Privatrundreise endet bequem am Flughafen oder in Ihrem Hotel.',
    includes: PACKAGE_INCLUDES_NO_TRAIN.de,
    excludes: PACKAGE_EXCLUDES.de,
    seoIntro:
      'Zwei Tage reichen aus, um die Highlights von Ella mit dem heiligen Kulturerbe von Kandy zu verbinden, wenn ein privater Chauffeur die Bergstraßen übernimmt. Tag eins kombiniert das Udawalawe Elephant Transit Home, die ethische Beobachtung geretteter Elefantenkälber, mit der Nine Arch Bridge, Little Adam\'s Peak, dem optionalen Flying Ravana Zipline Abenteuer und den Ravana Wasserfällen. Tag zwei führt über die Ramboda Wasserfälle und den spiralförmigen Ambuluwawa Turm zum Zahntempel in Kandy und einem Stopp im Pinnawala Elefantenwaisenhaus auf dem Weg zum Flughafen oder Ihrem Hotel. Sundown Tours plant Zugblicke und Wanderungen so, dass Sie den Mittagsandrang vermeiden, während Sie in einem klimatisierten Fahrzeug mit unbegrenzter Kilometerleistung reisen. Die Hotelnacht ist mit Frühstück und Abendessen inklusive; Eintrittsgebühren und Mittagessen kommen hinzu. Ideal als Minirundreise vor dem Flug ab der Südküste oder als gezielte Ergänzung zwischen Strandtagen und Abreise.',
    highlights: [
      'Udawalawe Elephant Transit Home und Aussichtspunkte an der Nine Arch Bridge in Ella',
      'Wanderung zum Little Adam\'s Peak und optionales Flying Ravana Zipline Abenteuer',
      'Ramboda Wasserfälle und 360 Grad Bergpanorama am Ambuluwawa Turm',
      'Zahntempel in Kandy und Pinnawala Elefantenwaisenhaus',
      'Privatfahrzeug mit englischsprachigem Fahrer und flexiblem Transfer zum Flughafen oder Hotel',
    ],
    whoIsFor:
      'Perfekt für Transitreisende, Hochzeitsreisende und kleine Gruppen mit begrenzter Zeit, die trotzdem die Landschaft des Hügellands und die Kultur von Kandy erleben möchten, ohne sich für eine ganze Woche zu binden.',
    bestTimeNote:
      'Ganzjährig möglich; die trockenen Monate Januar bis März und Juli bis August bieten die klarsten Ausblicke im Hochland. Ein früher Start hilft, Kandy und Pinnawala am 2. Tag vor dem Flughafenverkehr abzuschließen.',
    faq: [
      {
        q: 'Kann diese Tour über 2 Tage am Flughafen Bandaranaike enden?',
        a: 'Ja, die Route ist für eine bequeme Ankunft am Flughafen oder Hotel am 2. Tag ausgelegt. Teilen Sie uns Ihre Flugzeit mit, damit wir Kandy und Pinnawala entsprechend timen.',
      },
      {
        q: 'Ist eine Übernachtung im Preis enthalten?',
        a: 'Ja. Die Übernachtung in einem ausgewählten 4 Sterne Hotel mit Frühstück und Abendessen (Halbpension) ist enthalten.'
      },
      {
        q: 'Haben wir Zeit für die Flying Ravana Zipline?',
        a: 'Die Zipline ist optional und wetterabhängig. Wenn Sie sie buchen, verkürzen wir einen anderen Stopp in Ella, meist den Besuch der Ravana Wasserfälle, damit der Tag entspannt bleibt.',
      },
      {
        q: 'Wie buche ich diese Privatrundreise über 2 Tage direkt?',
        a: 'Senden Sie uns Reisedaten, Gruppengröße und gewünschte Hotelkategorie über das Buchungsformular, WhatsApp oder per Mail. Unser lokales Team antwortet mit einem klaren Preis und einem individuellen Plan. Sie buchen direkt bei uns, ohne Zwischenhändler.',
      },
],
    days: [
      {
        title: 'Udawalawe und Ella Abenteuer',
        activities: [
          {
            type: 'Naturerlebnis',
            title: 'Udawalawe Elephant Transit Home',
            description:
              'Besuchen Sie das Udawalawe Elephant Transit Home, um gerettete Elefantenbabys zu beobachten, die versorgt und auf ihre Rückkehr in die Wildnis vorbereitet werden.',
          },
          {
            type: 'Aussichtsbesuch',
            title: 'Nine Arch Bridge',
            description:
              'Entdecken Sie die legendäre Nine Arch Bridge in Ella, umgeben von üppigem Grün und atemberaubenden Ausblicken auf das Bergland.',
          },
          {
            type: 'Wanderung',
            title: 'Little Adam’s Peak',
            description:
              'Genießen Sie eine kurze, malerische Wanderung zum Little Adam’s Peak mit Panoramablick auf den Ella Gap und die umliegenden Teeplantagen.',
          },
          {
            type: 'Abenteuer',
            title: 'Flying Ravana Zipline',
            description:
              'Erleben Sie spannendes Zip Lining im Flying Ravana Adventure Park mit Blick auf die atemberaubende Landschaft von Ella.',
          },
          {
            type: 'Wasserfallbesuch',
            title: 'Ravana Wasserfall',
            description:
              'Besuchen Sie den wunderschönen Ravana Wasserfall, einen der berühmtesten Wasserfälle Sri Lankas, in der Nähe von Ella.',
          },
        ],
      },
      {
        title: 'Bergland und Kulturtour nach Kandy',
        activities: [
          {
            type: 'Wasserfallbesuch',
            title: 'Ramboda Wasserfall',
            description:
              'Halten Sie am Ramboda Wasserfall, einem beeindruckenden Wasserfall inmitten von Sri Lankas malerischem Bergland.',
          },
          {
            type: 'Aussichtsturmbesuch',
            title: 'Ambuluwawa Turm',
            description:
              'Besteigen Sie den einzigartigen Ambuluwawa Biodiversitätsturm für einen atemberaubenden 360 Grad Blick auf die umliegenden Berge.',
          },
          {
            type: 'Kulturbesuch',
            title: 'Zahntempel (Sri Dalada Maligawa)',
            description:
              'Besuchen Sie den heiligen Zahntempel in Kandy, eine der bedeutendsten buddhistischen Stätten der Welt.',
          },
          {
            type: 'Naturerlebnis',
            title: 'Pinnawala Elephant Orphanage',
            description:
              'Beobachten Sie Elefanten beim Baden und Fressen im berühmten Pinnawala Elephant Orphanage.',
          },
        ],
      },
    ],
  },

  fr: {
 title: 'Circuit privé de 2 jours au Sri Lanka : Ella, Kandy et les éléphants d’Udawalawe',
 description:
 'Découvrez la faune, les paysages de montagne et le patrimoine culturel du Sri Lanka lors de ce circuit privé de 2 jours se terminant à l’aéroport ou à votre hôtel.',
 duration: '2 jours',
 persons: 'Circuit privé (1 à 20 personnes)',
 tourType: 'Circuit',
 overview:
 'Vivez un voyage inoubliable de 2 jours à travers la faune, les hauts plateaux et la capitale culturelle du Sri Lanka. Le premier jour, visitez l’Udawalawe Elephant Transit Home avant de rejoindre Ella pour découvrir le Nine Arch Bridge, le Little Adam’s Peak, Flying Ravana et les chutes de Ravana. Le deuxième jour, traversez les collines pittoresques jusqu’aux chutes de Ramboda et à la tour d’Ambuluwawa avant de découvrir le sacré Temple de la Dent à Kandy et l’orphelinat d’éléphants de Pinnawala. Ce circuit privé se termine confortablement à l’aéroport ou à votre hôtel.',
 includes: PACKAGE_INCLUDES_NO_TRAIN.fr,
 excludes: PACKAGE_EXCLUDES.fr,
 seoIntro:
 'Deux jours suffisent pour relier les incontournables d’Ella au patrimoine sacré de Kandy lorsqu’un chauffeur privé prend en charge les routes de montagne. Le premier jour associe le centre de transit des éléphants d’Udawalawe, pour une observation éthique de bébés éléphants secourus, au pont Nine Arch, à Little Adam’s Peak, à la tyrolienne optionnelle Flying Ravana et aux chutes de Ravana. Le second jour descend par les chutes de Ramboda et la tour en spirale d’Ambuluwawa avant le Temple de la Dent Sacrée à Kandy et un arrêt à l’orphelinat des éléphants de Pinnawala en route vers l’aéroport ou votre hôtel. Sundown Tours planifie les passages du train et les randonnées pour éviter la foule de midi, tandis que vous voyagez dans un véhicule climatisé au kilométrage illimité. La nuit d’hôtel comprend petit déjeuner et dîner ; les entrées et les déjeuners sont en supplément. Idéal comme petit circuit avant un vol depuis la côte sud ou comme complément ciblé entre les jours de plage et le départ.',
 highlights: [
 'Centre de transit des éléphants d’Udawalawe et points de vue du pont Nine Arch à Ella',
 'Randonnée à Little Adam’s Peak et tyrolienne optionnelle Flying Ravana',
 'Chutes de Ramboda et panoramas à 360° depuis la tour d’Ambuluwawa',
 'Temple de la Dent Sacrée à Kandy et orphelinat des éléphants de Pinnawala',
 'Véhicule privé avec chauffeur anglophone et transfert flexible vers l’aéroport ou l’hôtel',
 ],
 whoIsFor:
 'Parfait pour les voyageurs en transit, les jeunes mariés et les petits groupes disposant de peu de temps mais souhaitant tout de même découvrir les paysages des hauts plateaux et la culture de Kandy sans s’engager sur une semaine complète.',
 bestTimeNote:
 'Toute l’année ; les mois secs de janvier à mars et de juillet à août offrent les vues les plus dégagées sur les hauts plateaux. Un départ matinal aide à terminer Kandy et Pinnawala avant le trafic aéroportuaire du jour 2.',
 faq: [
 {
 q: 'Ce circuit de 2 jours peut se terminer à l’aéroport international de Bandaranaike ?',
 a: 'Oui, l’itinéraire est conçu pour un transfert pratique vers l’aéroport ou l’hôtel le jour 2. Dites à notre équipe l’heure de votre vol afin que nous planifiions le rythme de Kandy et Pinnawala en conséquence.',
 },
 {
 q: 'L’hébergement pour la nuit est inclus ?',
 a: 'Oui. La nuit en hôtel 4 étoiles sélectionné avec petit déjeuner et dîner est incluse.',
 },
 {
 q: 'Nous avons le temps pour la tyrolienne Flying Ravana ?',
 a: 'La tyrolienne est optionnelle et dépend de la météo. Si vous la réservez, nous raccourcissons un autre arrêt à Ella, généralement une visite plus longue des chutes de Ravana afin que la journée reste détendue.',
 },
      {
        q: 'Comment réserver directement ce circuit privé de 2 jours au Sri Lanka ?',
        a: 'Envoyez vos dates, la taille du groupe et la catégorie d’hôtel souhaitée via le formulaire de réservation, WhatsApp ou par email. Notre équipe locale répond avec un prix clair et un programme sur mesure. Vous réservez directement chez nous, sans intermédiaire.',
      },
],
 days: [
 {
 title: 'Aventure à Udawalawe et Ella',
 activities: [
 {
 type: 'Expérience faune',
 title: 'Udawalawe Elephant Transit Home',
 description:
 'Visitez l’Udawalawe Elephant Transit Home pour observer des bébés éléphants secourus, soignés avant leur retour dans la nature.',
 },
 {
 type: 'Visite panoramique',
 title: 'Nine Arch Bridge',
 description:
 'Découvrez l’emblématique Nine Arch Bridge à Ella, entouré d’une végétation luxuriante et de vues à couper le souffle sur les hauts plateaux.',
 },
 {
 type: 'Randonnée',
 title: 'Little Adam’s Peak',
 description:
 'Profitez d’une courte randonnée panoramique jusqu’au Little Adam’s Peak pour des vues à 360° sur l’Ella Gap et les plantations de thé environnantes.',
 },
 {
 type: 'Aventure',
 title: 'Tyrolienne Flying Ravana',
 description:
 'Vivez des sensations fortes en tyrolienne au parc d’aventure Flying Ravana, surplombant le magnifique paysage d’Ella.',
 },
 {
 type: 'Cascade',
 title: 'Chutes de Ravana',
 description:
 'Visitez les magnifiques chutes de Ravana, l’une des cascades les plus célèbres du Sri Lanka, situées près d’Ella.',
 },
 ],
 },
 {
 title: 'Hauts plateaux et circuit culturel à Kandy',
 activities: [
 {
 type: 'Cascade',
 title: 'Chutes de Ramboda',
 description:
 'Faites une halte aux chutes de Ramboda, une cascade impressionnante au cœur des hauts plateaux pittoresques du Sri Lanka.',
 },
 {
 type: 'Visite de la tour panoramique',
 title: 'Tour d’Ambuluwawa',
 description:
 'Grimpez à l’unique tour de biodiversité d’Ambuluwawa pour une vue à 360° à couper le souffle sur les montagnes environnantes.',
 },
 {
 type: 'Visite culturelle',
 title: 'Temple de la Dent sacrée',
 description:
 'Visitez le sacré Temple de la Dent à Kandy, l’un des sites bouddhistes les plus importants au monde.',
 },
 {
 type: 'Expérience faune',
 title: 'Orphelinat d’éléphants de Pinnawala',
 description:
 'Observez les éléphants se baigner et se nourrir au célèbre orphelinat d’éléphants de Pinnawala.',
 },
 ],
 },
 ],
 },

  it: {
    title: 'Tour privato di 2 giorni in Sri Lanka: Ella, Kandy e gli elefanti di Udawalawe',
    description:
      'Scoprite la fauna selvatica, i paesaggi collinari e il patrimonio culturale dello Sri Lanka in questo tour privato di 2 giorni con trasferimento finale in aeroporto o in hotel.',
    duration: '2 giorni',
    persons: 'Tour privato (da 1 a 20 persone)',
    tourType: 'Tour completo',
    overview:
      'Vivete un indimenticabile viaggio di 2 giorni tra la fauna selvatica, le colline e la capitale culturale dello Sri Lanka. Il primo giorno visitate l’Udawalawe Elephant Transit Home prima di dirigervi a Ella per scoprire il Nine Arch Bridge, il Little Adam’s Peak, Flying Ravana e le cascate di Ravana. Il secondo giorno, attraversate le colline panoramiche fino alle cascate di Ramboda e alla torre di Ambuluwawa, prima di scoprire il sacro Tempio del Dente a Kandy e l’orfanotrofio degli elefanti di Pinnawala. Questo tour privato si conclude comodamente in aeroporto o nel tuo hotel.',
    includes: PACKAGE_INCLUDES_NO_TRAIN.it,
    excludes: PACKAGE_EXCLUDES.it,
    seoIntro:
      'Due giorni sono sufficienti per collegare le icone dell’altopiano di Ella al patrimonio sacro di Kandy, con un autista privato che gestisce le strade di montagna. Il primo giorno combina l’Udawalawe Elephant Transit Home, per un’osservazione etica di cuccioli di elefante salvati, con il ponte Nine Arch, Little Adam’s Peak, la tirolesa opzionale Flying Ravana e le cascate di Ravana. Il secondo giorno scende attraverso le cascate di Ramboda e la torre a spirale di Ambuluwawa prima del Tempio del Dente del Buddha a Kandy e una sosta all’orfanotrofio degli elefanti di Pinnawala in viaggio verso l’aeroporto o il vostro hotel. Sundown Tours pianifica i punti panoramici del treno e le escursioni per evitare la folla di mezzogiorno, mentre viaggiate in un veicolo climatizzato con chilometraggio illimitato. La notte in hotel comprende colazione e cena; ingressi e pranzi sono esclusi. Ideale come mini circuito prima del volo dalla costa meridionale o come tappa mirata tra i giorni di spiaggia e la partenza.',
    highlights: [
      'Udawalawe Elephant Transit Home e punti panoramici del ponte Nine Arch a Ella',
      'Escursione a Little Adam’s Peak e tirolesa opzionale Flying Ravana',
      'Cascate di Ramboda e panorami montani a 360° dalla Torre di Ambuluwawa',
      'Tempio del Dente del Buddha a Kandy e orfanotrofio degli elefanti di Pinnawala',
      'Veicolo privato con autista di lingua inglese e trasferimento flessibile in aeroporto o in hotel',
    ],
    whoIsFor:
      'Perfetto per i passeggeri in transito, le coppie in luna di miele e i piccoli gruppi con poco tempo che desiderano comunque vivere i panorami dell’altopiano e la cultura di Kandy senza impegnarsi per un’intera settimana.',
    bestTimeNote:
      'Tutto l’anno; i mesi secchi da gennaio a marzo e da luglio ad agosto offrono le vedute più limpide sull’altopiano. Una partenza al mattino aiuta a concludere Kandy e Pinnawala prima del traffico aeroportuale del secondo giorno.',
    faq: [
      {
        q: 'Questo tour di 2 giorni può concludersi all’aeroporto di Bandaranaike?',
        a: 'Sì, il percorso è pensato per un comodo arrivo in aeroporto o in hotel il secondo giorno. Comunicateci l’orario del vostro volo, così pianifichiamo i tempi di Kandy e Pinnawala di conseguenza.',
      },
      {
        q: 'Il pernottamento è incluso?',
        a: 'Sì. Il pernottamento in un hotel 4 stelle selezionato con colazione e cena è incluso.',
      },
      {
        q: 'Abbiamo tempo per la tirolesa Flying Ravana?',
        a: 'La tirolesa è opzionale e dipende dal meteo. Se la prenotate, accorciamo un’altra tappa a Ella, di solito una visita più lunga alle cascate di Ravana, così la giornata resta rilassata.',
      },
      {
        q: 'Come prenoto direttamente questo tour privato di 2 giorni in Sri Lanka?',
        a: 'Inviate date di viaggio, numero di persone e categoria di hotel desiderata tramite il modulo di prenotazione, WhatsApp o email. Il nostro team locale risponde con un prezzo chiaro e un programma su misura. Prenotate direttamente con noi, senza intermediari.',
      },
],
    days: [
      {
        title: 'Avventura a Udawalawe ed Ella',
        activities: [
          {
            type: 'Esperienza naturalistica',
            title: 'Udawalawe Elephant Transit Home',
            description:
              'Visitate l’Udawalawe Elephant Transit Home per osservare cuccioli di elefante salvati, curati prima del loro ritorno in natura.',
          },
          {
            type: 'Visitate panoramica',
            title: 'Nine Arch Bridge',
            description:
              'Esplorate l’iconico Nine Arch Bridge a Ella, circondato da una vegetazione lussureggiante e vedute mozzafiato sulle colline.',
          },
          {
            type: 'Escursione a piedi',
            title: 'Little Adam’s Peak',
            description:
              'Godetevi una breve escursione panoramica al Little Adam’s Peak per vedute a 360° sull’Ella Gap e le piantagioni di tè circostanti.',
          },
          {
            type: 'Avventura',
            title: 'Zip line Flying Ravana',
            description:
              'Vivete l’emozione della tirolesa al Flying Ravana Adventure Park, con vista sul magnifico paesaggio di Ella.',
          },
          {
            type: 'Cascata',
            title: 'Cascate di Ravana',
            description:
              'Visitate le splendide cascate di Ravana, una delle cascate più famose dello Sri Lanka, situata vicino a Ella.',
          },
        ],
      },
      {
        title: 'Altopiani e tour culturale a Kandy',
        activities: [
          {
            type: 'Cascata',
            title: 'Cascata di Ramboda',
            description:
              'Sosta alla cascata di Ramboda, un’imponente cascata nel cuore dei pittoreschi altopiani dello Sri Lanka.',
          },
          {
            type: 'Visita alla torre panoramica',
            title: 'Torre di Ambuluwawa',
            description:
              'Salite sulla singolare torre della biodiversità di Ambuluwawa per una vista panoramica a 360° sulle montagne circostanti.',
          },
          {
            type: 'Visitate culturale',
            title: 'Tempio del Dente del Buddha',
            description:
              'Visitate il sacro Tempio del Dente a Kandy, uno dei siti buddisti più importanti al mondo.',
          },
          {
            type: 'Esperienza naturalistica',
            title: 'Orfanotrofio degli elefanti di Pinnawala',
            description:
              'Osservate gli elefanti fare il bagno e nutrirsi nel famoso orfanotrofio degli elefanti di Pinnawala.',
          },
        ],
      },
    ],
  },

  es: {
    title: 'Tour privado de 2 días por Sri Lanka: Ella, Kandy y los elefantes de Udawalawe',
    description:
      'Descubra la fauna, el paisaje montañoso y el patrimonio cultural de Sri Lanka en este tour privado de 2 días que termina en el aeropuerto o en su hotel.',
    duration: '2 días',
    persons: 'Tour privado (de 1 a 20 personas)',
    tourType: 'Circuito',
    overview:
      'Viva un viaje inolvidable de 2 días a través de la fauna, las tierras altas y la capital cultural de Sri Lanka. El primer día, visite el Udawalawe Elephant Transit Home antes de dirigirse a Ella para explorar el Nine Arch Bridge, el Little Adam’s Peak, Flying Ravana y las cascadas de Ravana. El segundo día, viaja por las colinas panorámicas hasta la cascada de Ramboda y la torre de Ambuluwawa antes de descubrir el sagrado Templo del Diente en Kandy y el orfanato de elefantes de Pinnawala. Este tour privado termina cómodamente en el aeropuerto o en su hotel.',
    includes: PACKAGE_INCLUDES_NO_TRAIN.es,
    excludes: PACKAGE_EXCLUDES.es,
    seoIntro:
      'Dos días son suficientes para conectar los iconos de las tierras altas de Ella con el patrimonio sagrado de Kandy cuando un chofer privado se encarga de las carreteras de montaña. El primer día combina el Udawalawe Elephant Transit Home: observación ética de crías de elefante rescatadas, con el puente Nine Arch, Little Adam’s Peak, la tirolina opcional Flying Ravana y las cataratas de Ravana. El segundo día recorra las cataratas de Ramboda y la torre en espiral de Ambuluwawa antes del Templo del Diente de Buda en Kandy y una parada en el orfanato de elefantes de Pinnawala en el camino al aeropuerto o a su hotel. Sundown Tours programa los miradores del tren y las caminatas para evitar las multitudes del mediodía mientras usted viaja en un vehículo con aire acondicionado y kilometraje ilimitado. La noche de hotel incluye desayuno y cena; las entradas y los almuerzos van aparte. Ideal como mini circuito antes de un vuelo desde la costa sur o como complemento entre días de playa y la salida.',
    highlights: [
      'Udawalawe Elephant Transit Home y miradores del puente Nine Arch en Ella',
      'Caminata a Little Adam’s Peak y tirolina opcional Flying Ravana',
      'Cataratas de Ramboda y panorámicas de 360° desde la Torre de Ambuluwawa',
      'Templo del Diente de Buda en Kandy y orfanato de elefantes de Pinnawala',
      'Vehículo privado con conductor de habla inglesa y traslado flexible al aeropuerto o al hotel',
    ],
    whoIsFor:
      'Perfecto para pasajeros en tránsito, parejas en luna de miel y grupos pequeños con tiempo limitado que aun así desean disfrutar del paisaje de las tierras altas y la cultura de Kandy sin comprometerse a una semana completa.',
    bestTimeNote:
      'Disponible todo el año; los meses secos de enero a marzo y de julio a agosto ofrecen las vistas más despejadas de las tierras altas. Salir por la mañana ayuda a terminar Kandy y Pinnawala antes del tráfico del aeropuerto en el segundo día.',
    faq: [
      {
        q: '¿Puede este circuito de 2 días terminar en el aeropuerto internacional de Bandaranaike?',
        a: 'Sí: la ruta está diseñada para un traslado cómodo al aeropuerto o al hotel el segundo día. Indíquenos la hora de su vuelo para planificar el ritmo de Kandy y Pinnawala en consecuencia.',
      },
      {
        q: '¿El alojamiento nocturno está incluido?',
        a: 'Sí. El alojamiento nocturno en un hotel de 4 estrellas seleccionado con desayuno y cena está incluido.',
      },
      {
        q: '¿Tenemos tiempo para la tirolina Flying Ravana?',
        a: 'La tirolina es opcional y depende del clima. Si la reserva, acortamos otra parada en Ella, normalmente una visita más larga a las cataratas de Ravana, para que el día siga siendo relajado.',
      },
      {
        q: '¿Cómo reservo directamente este tour privado de 2 días por Sri Lanka?',
        a: 'Envíenos sus fechas de viaje, el tamaño del grupo y la categoría de hotel que prefiere a través del formulario de reserva, WhatsApp o email. Nuestro equipo local responde con un precio claro y un plan a medida. Usted reserva directamente con nosotros, sin intermediarios.',
      },
],
    days: [
      {
        title: 'Aventura en Udawalawe y Ella',
        activities: [
          {
            type: 'Experiencia de fauna',
            title: 'Udawalawe Elephant Transit Home',
            description:
              'Visite el Udawalawe Elephant Transit Home para observar crías de elefante rescatadas, cuidadas antes de su regreso a la naturaleza.',
          },
          {
            type: 'Visite panorámica',
            title: 'Nine Arch Bridge',
            description:
              'Explore el icónico Nine Arch Bridge en Ella, rodeado de exuberante vegetación y vistas impresionantes de las tierras altas.',
          },
          {
            type: 'Senderismo',
            title: 'Little Adam’s Peak',
            description:
              'Disfrute de una breve caminata panorámica hasta el Little Adam’s Peak con vistas de 360° del Ella Gap y las plantaciones de té circundantes.',
          },
          {
            type: 'Aventura',
            title: 'Tirolina Flying Ravana',
            description:
              'Viva la emoción de la tirolina en el Flying Ravana Adventure Park con vistas al espectacular paisaje de Ella.',
          },
          {
            type: 'Cascada',
            title: 'Cascada de Ravana',
            description:
              'Visite la hermosa cascada de Ravana, una de las cascadas más famosas de Sri Lanka, cerca de Ella.',
          },
        ],
      },
      {
        title: 'Tierras altas y tour cultural por Kandy',
        activities: [
          {
            type: 'Cascada',
            title: 'Cascada de Ramboda',
            description:
              'Haga una parada en la cascada de Ramboda, una impresionante caída de agua en el corazón de las pintorescas tierras altas de Sri Lanka.',
          },
          {
            type: 'Visita a la torre panorámica',
            title: 'Torre de Ambuluwawa',
            description:
              'Suba a la singular torre de biodiversidad de Ambuluwawa para disfrutar de una vista de 360° sobre las montañas circundantes.',
          },
          {
            type: 'Visite cultural',
            title: 'Templo del Diente de Buda',
            description:
              'Visite el sagrado Templo del Diente en Kandy, uno de los lugares budistas más importantes del mundo.',
          },
          {
            type: 'Experiencia de fauna',
            title: 'Orfanato de elefantes de Pinnawala',
            description:
              'Observe a los elefantes bañarse y alimentarse en el famoso orfanato de elefantes de Pinnawala.',
          },
        ],
      },
    ],
  },

  pl: {
 title: 'Prywatna wycieczka po Sri Lance 2 dni: Ella, Kandy i słonie w Udawalawe',
 description:
 'Odkryj dziką przyrodę, malownicze wzgórza i dziedzictwo kulturowe Sri Lanki podczas tej dwudniowej prywatnej wycieczki zakończonej na lotnisku lub w hotelu.',
 duration: '2 dni',
 persons: 'Prywatna wycieczka (od 1 do 20 osób)',
 tourType: 'Wycieczka objazdowa',
 overview:
 'Przeżyj niezapomnianą dwudniową podróż przez dziką przyrodę, wzgórza i kulturalną stolicę Sri Lanki. Pierwszego dnia odwiedzisz Udawalawe Elephant Transit Home, a następnie wyruszysz do Elli, by zobaczyć Nine Arch Bridge, Little Adam’s Peak, Flying Ravana i wodospady Ravana. Drugiego dnia przejedziesz przez malownicze wzgórza do wodospadu Ramboda i wieży Ambuluwawa, a następnie odwiedzisz świętą Świątynię Zęba Buddy w Kandy i sierociniec słoni w Pinnawali. Ta prywatna wycieczka zakończy się wygodnie na lotnisku lub w hotelu.',
 includes: PACKAGE_INCLUDES_NO_TRAIN.pl,
 excludes: PACKAGE_EXCLUDES.pl,
 seoIntro:
 'Dwa dni wystarczą, aby połączyć ikoniczne miejsca wyżyn Elli ze świętym dziedzictwem Kandy, gdy prywatny kierowca zajmuje się górskimi drogami. Pierwszy dzień łączy Udawalawe Elephant Transit Home, czyli etyczną obserwację uratowanych młodych słoni, z mostem Nine Arch, Little Adam’s Peak, opcjonalną tyrolką Flying Ravana i wodospadami Ravana. Drugi dzień prowadzi przez wodospady Ramboda i spiralną wieżę Ambuluwawa, a następnie do Świątyni Zęba Buddy w Kandy oraz do przystanku w sierocińcu słoni w Pinnawali w drodze na lotnisko lub do hotelu. Sundown Tours planuje punkty widokowe przy torach i wędrówki tak, by uniknąć tłumów w środku dnia, podczas gdy Państwo podróżują klimatyzowanym pojazdem z nielimitowanym przebiegiem. Nocleg ze śniadaniem i kolacją jest w cenie; bilety wstępu i lunche są dodatkowo płatne. Idealna jako krótka wycieczka przed lotem z południowego wybrzeża lub jako dodatek między dniami na plaży a wyjazdem.',
 highlights: [
 'Udawalawe Elephant Transit Home i punkty widokowe mostu Nine Arch w Elli',
 'Wędrówka na Little Adam’s Peak i opcjonalna tyrolka Flying Ravana',
 'Wodospady Ramboda i panorama 360° z wieży Ambuluwawa',
 'Świątynia Zęba Buddy w Kandy i sierociniec słoni w Pinnawali',
 'Prywatny pojazd z anglojęzycznym kierowcą i elastyczny transfer na lotnisko lub do hotelu',
 ],
 whoIsFor:
 'Idealna dla podróżnych w tranzycie, par w podróży poślubnej i małych grup z ograniczonym czasem, które wciąż chcą doświadczyć krajobrazów wyżyn i kultury Kandy bez zobowiązania na cały tydzień.',
 bestTimeNote:
 'Dostępna przez cały rok; najsuchsze są miesiące od stycznia do marca oraz lipiec i sierpień, z najczystszymi widokami na wyżyny. Wczesny start pomaga zakończyć wizytę w Kandy i Pinnawali przed ruchem w drodze na lotnisko drugiego dnia.',
 faq: [
 {
 q: 'Czy ta dwudniowa wycieczka może zakończyć się na lotnisku Bandaranaike?',
 a: 'Tak, trasa jest zaplanowana tak, aby drugiego dnia wygodnie dojechać na lotnisko lub do hotelu. Prosimy podać godzinę lotu, abyśmy odpowiednio dopasowali tempo w Kandy i Pinnawali.',
 },
 {
 q: 'Czy nocleg jest wliczony w cenę?',
 a: 'Tak. Nocleg w wybranym hotelu czterogwiazdkowym ze śniadaniem i kolacją jest wliczony w cenę.',
 },
 {
 q: 'Czy mamy czas na tyrolkę Flying Ravana?',
 a: 'Tyrolka jest opcjonalna i zależy od pogody. Jeśli ją Państwo zarezerwują, skracamy inny przystanek w Elli, zwykle dłuższą wizytę przy wodospadach Ravana, aby dzień pozostał spokojny.',
 },
      {
        q: 'Jak zarezerwować bezpośrednio tę prywatną wycieczkę objazdową po Sri Lance na 2 dni?',
        a: 'Prosimy przesłać daty podróży, liczbę osób i preferowaną kategorię hotelu przez formularz rezerwacji, WhatsApp lub mailem. Nasz lokalny zespół odpowie jasną ceną i planem na miarę. Rezerwują Państwo bezpośrednio u nas, bez pośredników.',
      },
],
 days: [
 {
 title: 'Przygoda w Udawalawie i Elli',
 activities: [
 {
 type: 'Doświadczenie z dziką przyrodą',
 title: 'Udawalawe Elephant Transit Home',
 description:
 'Odwiedź Udawalawe Elephant Transit Home, aby zobaczyć uratowane słoniątka, którymi opiekuje się personel przed ich powrotem na wolność.',
 },
 {
 type: 'Wizyta widokowa',
 title: 'Nine Arch Bridge',
 description:
 'Odkryj słynny most Nine Arch w Elli, otoczony bujną zielenią, z zapierającymi dech widokami na wzgórza.',
 },
 {
 type: 'Wędrówka',
 title: 'Little Adam’s Peak',
 description:
 'Wybierz się na krótką, widokową wędrówkę na Little Adam’s Peak, skąd zobaczysz panoramę Ella Gap i okolicznych plantacji herbaty.',
 },
 {
 type: 'Przygoda',
 title: 'Zjazd na linie Flying Ravana',
 description:
 'Poczuj emocje zjazdu na linie w Flying Ravana Adventure Park z widokiem na piękny krajobraz Elli.',
 },
 {
 type: 'Wodospad',
 title: 'Wodospad Ravana',
 description:
 'Odwiedź piękny wodospad Ravana, jeden z najsłynniejszych wodospadów Sri Lanki, położony niedaleko Elli.',
 },
 ],
 },
 {
 title: 'Wyżyny i wycieczka kulturalna do Kandy',
 activities: [
 {
 type: 'Wodospad',
 title: 'Wodospad Ramboda',
 description:
 'Zatrzymaj się przy wodospadzie Ramboda, imponującym wodospadzie w samym sercu malowniczych wyżyn Sri Lanki.',
 },
 {
 type: 'Wizyta na wieży widokowej',
 title: 'Wieża Ambuluwawa',
 description:
 'Wejdź na niezwykłą wieżę bioróżnorodności Ambuluwawa, by zobaczyć zapierającą dech panoramę 360° na okoliczne góry.',
 },
 {
 type: 'Wizyta kulturalna',
 title: 'Świątynia Zęba Buddy',
 description:
 'Odwiedź świętą Świątynię Zęba w Kandy, jedno z najważniejszych miejsc buddyjskich na świecie.',
 },
 {
 type: 'Doświadczenie z dziką przyrodą',
 title: 'Sierociniec słoni w Pinnawali',
 description:
 'Zobacz, jak słonie kąpią się i jedzą w słynnym sierocińcu słoni w Pinnawali.',
 },
 ],
 },
 ],
 },

  ru: {
    title: 'Частный тур на 2 дня по Шри Ланке: Элла, Канди и слоны Удавалаве',
    description:
      'Откройте для себя дикую природу, живописную горную местность и культурное наследие Шри Ланки в этом частном туре на 2 дня, завершающемся в аэропорту или в вашем отеле.',
    duration: '2 дня',
    persons: 'Частный тур (от 1 до 20 человек)',
    tourType: 'Обзорный тур',
    overview:
      'Совершите незабываемое двухдневное путешествие по дикой природе, горной местности и культурной столице Шри Ланки. В первый день вы посетите Udawalawe Elephant Transit Home перед тем, как отправиться в Эллу, чтобы увидеть мост Девяти Арок, Малый пик Адама, Flying Ravana и водопады Равана. На второй день вы проедете через живописные холмы к водопаду Рамбода и башне Амбулувава, а затем посетите священный Храм Зуба Будды в Канди и приют слонов Пиннавела. Этот частный тур удобно завершается в аэропорту или в вашем отеле.',
    includes: PACKAGE_INCLUDES_NO_TRAIN.ru,
    excludes: PACKAGE_EXCLUDES.ru,
    seoIntro:
      'Двух дней достаточно, чтобы соединить главные достопримечательности горной Эллы со священным наследием Канди, когда частный шофёр берёт на себя горные дороги. Первый день сочетает Udawalawe Elephant Transit Home этичное наблюдение за спасёнными слонятами с мостом Девяти Арок, Малый пик Адама, опциональным зиплайном Flying Ravana и водопадами Равана. Второй день проходит через водопады Рамбода и спиральную башню Амбулувава перед Храмом Зуба Будды в Канди и остановкой в приюте для слонов Пиннавела на пути в аэропорт или ваш отель. Sundown Tours планирует смотровые точки поезда и походы так, чтобы избежать полуденных толп, пока вы путешествуете в кондиционированном автомобиле с неограниченным пробегом. Ночь в отеле с завтраком и ужином включена; входные билеты и обеды оплачиваются отдельно. Идеально как короткий маршрут перед вылетом с южного побережья или как дополнение между пляжными днями и отъездом.',
    highlights: [
      'Udawalawe Elephant Transit Home и смотровые точки моста Девяти Арок в Элле',
      'Поход на Малый пик Адама и опциональный зиплайн Flying Ravana',
      'Водопады Рамбода и панорама горной страны на 360° с башни Амбулувава',
      'Храм Зуба Будды в Канди и приют для слонов Пиннавела',
      'Частный автомобиль с англоговорящим водителем и гибкий трансфер в аэропорт или отель',
    ],
    whoIsFor:
      'Идеально для транзитных пассажиров, молодожёнов и небольших групп с ограниченным временем, которые всё же хотят увидеть пейзажи горной страны и культуру Канди без обязательств на целую неделю.',
    bestTimeNote:
      'Доступно круглый год; сухие месяцы с января по март и с июля по август дают самые чистые виды в горах. Ранний старт помогает завершить Канди и Пиннавелу до начала аэропортового трафика на второй день.',
    faq: [
      {
        q: 'Может ли этот двухдневный тур завершиться в аэропорту Бандаранаике?',
        a: 'Да, маршрут разработан для удобной высадки в аэропорту или отеле на второй день. Сообщите нам время вашего рейса, чтобы мы соответствующим образом спланировали темп Канди и Пиннавелы.',
      },
      {
        q: 'Включено ли проживание с ночёвкой?',
        a: 'Да. Ночь в выбранном отеле 4 звезды с завтраком и ужином включена.',
      },
      {
        q: 'Есть ли у нас время на зиплайн Flying Ravana?',
        a: 'Зип лайн опционален и зависит от погоды. Если вы его бронируете, мы сокращаем другую остановку в Элле, обычно более длительное посещение водопадов Равана, чтобы день оставался спокойным.',
      },
      {
        q: 'Как забронировать напрямую этот частный тур по Шри Ланке на 2 дня?',
        a: 'Отправьте даты поездки, число путешественников и желаемую категорию отелей через форму бронирования, WhatsApp или по электронной почте. Наша местная команда ответит с понятной ценой и маршрутом под вас. Вы бронируете напрямую у нас, без посредников.',
      },
],
    days: [
      {
        title: 'Частный тур по Шри Ланке на 2 дня: Элла, Канди и сафари в Удавалаве | Трансфер из аэропорта',
        activities: [
          {
            type: 'Знакомство с животным миром',
            title: 'Udawalawe Elephant Transit Home',
            description:
              'Посетите Udawalawe Elephant Transit Home, чтобы увидеть спасённых слонят, которых выхаживают перед возвращением в дикую природу.',
          },
          {
            type: 'Живописная остановка',
            title: 'мост Девяти Арок',
            description:
              'Исследуйте знаменитый мост Девяти Арок в Элле, окружённый пышной зеленью и захватывающими видами на горную местность.',
          },
          {
            type: 'Пеший поход',
            title: 'Малый пик Адама',
            description:
              'Прогуляйтесь в короткий живописный поход к Малому пику Адама ради панорамных видов на Элла Гэп и окружающие чайные плантации.',
          },
          {
            type: 'Приключение',
            title: 'Зиплайн Flying Ravana',
            description:
              'Испытайте азарт зиплайна в парке приключений Flying Ravana с видом на потрясающий ландшафт Эллы.',
          },
          {
            type: 'Водопад',
            title: 'Водопад Равана',
            description:
              'Посетите прекрасный водопад Равана, один из самых знаменитых водопадов Шри Ланки, расположенный рядом с Эллой.',
          },
        ],
      },
      {
        title: 'Горная местность и культурный тур в Канди',
        activities: [
          {
            type: 'Водопад',
            title: 'Водопад Рамбода',
            description:
              'Остановитесь у водопада Рамбода впечатляющего водопада в самом сердце живописной горной местности Шри Ланки.',
          },
          {
            type: 'Посещение смотровой башни',
            title: 'Башня Амбулувава',
            description:
              'Взойдите на уникальную башню биоразнообразия Амбулувава ради захватывающего вида на 360° на окружающие горы.',
          },
          {
            type: 'Культурный визит',
            title: 'Храм Зуба Будды',
            description:
              'Посетите священный Храм Зуба в Канди, одну из важнейших буддийских святынь мира.',
          },
          {
            type: 'Знакомство с животным миром',
            title: 'Приют слонов Пиннавела',
            description:
              'Понаблюдайте, как слоны купаются и питаются в знаменитом приюте слонов Пиннавела.',
          },
        ],
      },
    ],
  },
  nl: {
    title: 'Privétour van 2 dagen door Sri Lanka: Ella, Kandy en de olifanten van Udawalawe',
    description:
      'Ontdek de wilde dieren, het groene heuvelland en het culturele erfgoed van Sri Lanka tijdens deze privétour van 2 dagen, die eindigt op de luchthaven of bij uw hotel.',
    duration: '2 dagen',
    persons: 'Privétour (1 tot 20 personen)',
    tourType: 'Rondreis',
    overview:
      'Beleef een onvergetelijke reis van 2 dagen door de wilde natuur, het heuvelland en de culturele hoofdstad van Sri Lanka. Op de eerste dag bezoekt u het Udawalawe Elephant Transit Home en reist u daarna naar Ella voor de Nine Arch Bridge, Little Adam’s Peak, Flying Ravana en Ravana Falls. Op de tweede dag rijdt u door het groene heuvelland naar Ramboda Falls en de toren van Ambuluwawa, en daarna naar de heilige Tempel van de Tand in Kandy en het olifantenweeshuis van Pinnawala. Deze privétour eindigt comfortabel op de luchthaven of bij uw hotel.',
    includes: PACKAGE_INCLUDES_NO_TRAIN.nl,
    excludes: PACKAGE_EXCLUDES.nl,
    seoIntro:
      'Twee dagen zijn genoeg om de hoogtepunten in het hoogland van Ella te verbinden met het heilige erfgoed van Kandy, terwijl een privéchauffeur de bergwegen rijdt. Op de eerste dag bekijkt u geredde olifantenkalveren op een verantwoorde manier in het Udawalawe Elephant Transit Home, en bezoekt u de Nine Arch Bridge, Little Adam’s Peak, de optionele tokkelbaan van Flying Ravana en Ravana Falls. Op de tweede dag daalt u af langs Ramboda Falls en de spiraalvormige toren van Ambuluwawa. Daarna bezoekt u de Tempel van de Tand in Kandy en stopt u bij de olifanten van Pinnawala, onderweg naar de luchthaven of uw hotel. Sundown Tours plant de uitzichtpunten bij de trein en de wandelingen zo dat u de drukte rond het middaguur voor bent, terwijl u reist in een privévoertuig met airconditioning en een onbeperkt aantal kilometers. Overnachting is inbegrepen. Ontbijt en avondeten zijn inbegrepen, entreegelden en lunch komen erbij. Geschikt als korte rondreis vóór uw vlucht vanaf de zuidkust, of als gerichte aanvulling tussen stranddagen en vertrek.',
    highlights: [
      'Udawalawe Elephant Transit Home en uitzichtpunten bij de Nine Arch Bridge in Ella',
      'Wandeling naar Little Adam’s Peak en optioneel tokkelavontuur bij Flying Ravana',
      'Ramboda Falls en een bergpanorama van 360 graden bij de toren van Ambuluwawa',
      'Tempel van de Tand in Kandy en het olifantenweeshuis van Pinnawala',
      'Privévoertuig met een Engelssprekende chauffeur en een flexibele transfer naar de luchthaven of het hotel',
    ],
    whoIsFor:
      'Geschikt voor reizigers op doorreis, stellen op huwelijksreis en kleine groepen met weinig tijd. U wilt het heuvelland en de cultuur van Kandy toch zien, zonder u voor een hele week vast te leggen.',
    bestTimeNote:
      'Het hele jaar mogelijk. De droge maanden januari tot maart en juli tot augustus bieden het helderste uitzicht in het hoogland. Een vroege start helpt om Kandy en Pinnawala op dag 2 af te ronden vóór het verkeer naar de luchthaven.',
    faq: [
      {
        q: 'Kan deze tour van 2 dagen eindigen op de internationale luchthaven Bandaranaike?',
        a: 'Ja. De route is zo opgezet dat wij u op dag 2 comfortabel naar de luchthaven of uw hotel brengen. Geef uw vluchttijd door, zodat wij het tempo bij Pinnawala en Kandy daarop afstemmen.',
      },
      {
        q: 'Is de overnachting inbegrepen?',
        a: 'Ja. Een overnachting in een geselecteerd hotel met 4 sterren, met ontbijt en avondeten, is inbegrepen.',
      },
      {
        q: 'Hebben wij tijd voor de tokkelbaan van Flying Ravana?',
        a: 'De tokkelbaan is optioneel en afhankelijk van het weer. Als u die boekt, verkorten wij een andere stop in Ella, meestal een langer bezoek aan Ravana Falls, zodat de dag ontspannen blijft.',
      },
      {
        q: 'Hoe boek ik deze privérondreis van 2 dagen door Sri Lanka rechtstreeks?',
        a: 'Stuur uw reisdata, groepsgrootte en gewenste hotelcategorie via het boekingsformulier, WhatsApp of per mail. Ons lokale team antwoordt met een duidelijke prijs en een plan op maat. U boekt rechtstreeks bij ons, zonder tussenpersonen.',
      },
],
    days: [
      {
        title: 'Avontuur in Udawalawe en Ella',
        activities: [
          {
            type: 'Dierenbeleving',
            title: 'Udawalawe Elephant Transit Home',
            description:
              'Bezoek het Udawalawe Elephant Transit Home en zie hoe geredde jonge olifanten worden verzorgd en voorbereid op hun terugkeer naar het wild.',
          },
          {
            type: 'Uitzichtbezoek',
            title: 'Nine Arch Bridge',
            description:
              'Ontdek de beroemde Nine Arch Bridge in Ella, omgeven door weelderig groen en indrukwekkende uitzichten over het heuvelland.',
          },
          {
            type: 'Wandeling',
            title: 'Little Adam’s Peak',
            description:
              'Maak een korte, mooie wandeling naar Little Adam’s Peak, met panoramisch uitzicht op Ella Gap en de omliggende theeplantages.',
          },
          {
            type: 'Avontuur',
            title: 'Tokkelbaan van Flying Ravana',
            description:
              'Probeer de spannende tokkelbaan in Flying Ravana Adventure Park, met uitzicht over het prachtige landschap van Ella.',
          },
          {
            type: 'Watervalbezoek',
            title: 'Ravana Falls',
            description:
              'Bezoek de mooie Ravana Falls, een van de bekendste watervallen van Sri Lanka, vlak bij Ella.',
          },
        ],
      },
      {
        title: 'Heuvelland en culturele tour in Kandy',
        activities: [
          {
            type: 'Watervalbezoek',
            title: 'Ramboda Falls',
            description:
              'Stop bij Ramboda Falls, een indrukwekkende waterval in het groene heuvelland van Sri Lanka.',
          },
          {
            type: 'Uitkijktoren',
            title: 'Biodiversiteitstoren van Ambuluwawa',
            description:
              'Beklim de bijzondere biodiversiteitstoren van Ambuluwawa voor een uitzicht van 360 graden over de omliggende bergen.',
          },
          {
            type: 'Cultureel bezoek',
            title: 'Tempel van de Tand',
            description:
              'Bezoek de heilige Tempel van de Tand in Kandy, een van de belangrijkste boeddhistische plaatsen ter wereld.',
          },
          {
            type: 'Dierenbeleving',
            title: 'Olifantenweeshuis van Pinnawala',
            description:
              'Kijk hoe de olifanten baden en eten in het bekende olifantenweeshuis van Pinnawala.',
          },
        ],
      },
    ],
  },

  ja: {
    title: '2日間 スリランカ貸切ツアー：エッラ、キャンディ、ウダワラウェのゾウ',
    description: 'スリランカの野生動物、美しい高原地帯、文化遺産を巡り、空港またはホテルで終わる、2日間の貸切ツアーです。',
    duration: '2日間',
    persons: '貸切ツアー（1名から20名）',
    tourType: '周遊ツアー',
    overview:
      'スリランカの野生動物、高原地帯、文化の古都を巡る、忘れられない2日間の旅です。\n\n1日目は、ウダワラウェのエレファント・トランジット・ホームを訪ね、エッラへ向かい、ナインアーチブリッジ、リトル・アダムスピーク、フライング・ラーヴァナ、ラーヴァナの滝を巡ります。\n\n2日目は、景色のよい丘を抜けて、ランボダの滝とアンブルワワ・タワーを訪ね、キャンディの仏歯寺とピンナワラの象の孤児院を見学します。\n\n貸切ツアーは、空港またはホテルで終わります。',
    includes: PACKAGE_INCLUDES_NO_TRAIN.ja,
    excludes: PACKAGE_EXCLUDES.ja,
    seoIntro:
      'ドライバーが山道を担当する貸切なら、2日間で、エッラの高原の名所と、キャンディの聖なる遺産をつなげます。1日目は、保護された子ゾウを見られるウダワラウェのエレファント・トランジット・ホーム、ナインアーチブリッジ、リトル・アダムスピーク、オプションのフライング・ラーヴァナのジップライン、ラーヴァナの滝です。2日目は、ランボダの滝と螺旋状のアンブルワワ・タワーを経て、キャンディの仏歯寺に行き、空港またはホテルへ向かう途中に、ピンナワラのゾウに立ち寄ります。Sundown Toursは、正午の混雑を避けて、列車の撮影スポットとハイキングの時間を設定します。エアコン付きで走行距離無制限の車で移動します。朝食と夕食付きの宿泊が含まれ、入場料と昼食は別料金です。南海岸からフライト前の小さな周遊や、ビーチの日と出発の間の短い旅に向いています。',
    highlights: [
      'ウダワラウェのエレファント・トランジット・ホームと、エッラのナインアーチブリッジの展望台',
      'リトル・アダムスピークのハイキングと、オプションのフライング・ラーヴァナのジップライン',
      'ランボダの滝とアンブルワワ・タワーの360度の山のパノラマ',
      'キャンディの仏歯寺と、ピンナワラの象の孤児院',
      '英語を話すドライバー付きの専用車で、空港またはホテルに自由に降車',
    ],
    whoIsFor:
      'トランジットの方、ハネムーン、時間が限られた少人数のグループで、1週間かけずに、高原地帯の景色とキャンディの文化を楽しみたい方に最適です。',
    bestTimeNote:
      '一年中可能で、1月から3月と7月から8月は、高原の眺めが最も澄みます。午前中に出発すれば、2日目に、空港の渋滞前にキャンディとピンナワラを回れます。',
    faq: [
      {
        q: 'この2日間のツアーは、バンダラナイケ国際空港で終わることができますか？',
        a: 'はい。2日目に、空港またはホテルで解散できる行程です。フライトの時間をお知らせいただければ、ピンナワラとキャンディのペースを計画します。',
      },
      {
        q: '宿泊は含まれますか？',
        a: 'はい。厳選した4つ星ホテルの、朝食と夕食付き（2食付き）の宿泊が含まれます。',
      },
      {
        q: 'フライング・ラーヴァナのジップラインを体験する時間はありますか？',
        a: 'ジップラインはオプションで、天候によります。ご予約の場合は、エッラの別の立ち寄り先、通常はラーヴァナの滝の滞在を短くして、余裕のある一日にします。',
      },
      {
        q: 'この2日間のスリランカ貸切ツアーを、直接予約するにはどうすればよいですか？',
        a: '予約フォーム、WhatsApp、メールで、旅行日程、人数、ご希望のホテルのクラスをお送りください。現地チームが、明確な料金とオーダーメイドのプランをお返事します。仲介業者なしで、当社に直接ご予約いただけます。',
      },
    ],
    days: [
      {
        title: 'ウダワラウェとエッラの冒険',
        activities: [
          {
            type: '野生動物の体験',
            title: 'ウダワラウェのエレファント・トランジット・ホーム',
            description:
              'ウダワラウェのエレファント・トランジット・ホームで、野生に戻る前に世話と回復の支援を受けている、保護された子ゾウを観察します。',
          },
          {
            type: '景色のよい訪問',
            title: 'ナインアーチブリッジ',
            description:
              'エッラの緑と高原の絶景に囲まれた、有名なナインアーチブリッジを探検します。',
          },
          {
            type: 'ハイキング',
            title: 'リトル・アダムスピーク',
            description:
              'リトル・アダムスピークへの短い景色のよいハイキングで、エッラ・ギャップと茶畑のパノラマを楽しみます。',
          },
          {
            type: 'アドベンチャー',
            title: 'フライング・ラーヴァナのジップライン',
            description:
              'エッラの絶景を見下ろす、フライング・ラーヴァナ・アドベンチャーパークで、スリル満点のジップラインを体験します。',
          },
          {
            type: '滝の訪問',
            title: 'ラーヴァナの滝',
            description:
              'エッラ近くにある、スリランカで最も有名な滝の一つ、美しいラーヴァナの滝を訪ねます。',
          },
        ],
      },
      {
        title: '高原地帯とキャンディの文化ツアー',
        activities: [
          {
            type: '滝の訪問',
            title: 'ランボダの滝',
            description:
              'スリランカの景色のよい高原地帯にある、見事なランボダの滝に立ち寄ります。',
          },
          {
            type: '景色のよい塔の訪問',
            title: 'アンブルワワ・タワー',
            description:
              'ユニークなアンブルワワの生物多様性タワーに登り、周囲の山々の360度の絶景を楽しみます。',
          },
          {
            type: '文化的な訪問',
            title: '仏歯寺',
            description:
              '世界で最も重要な仏教の聖地の一つ、キャンディの仏歯寺を訪ねます。',
          },
          {
            type: '野生動物の体験',
            title: 'ピンナワラの象の孤児院',
            description:
              '有名なピンナワラの象の孤児院で、水浴びと食事をするゾウを観察します。',
          },
        ],
      },
    ],
  },
  zh: {
    title: '2天斯里蘭卡專屬包車之旅：艾拉、康提與烏達瓦拉韋大象',
    description: '在這趟2天專屬行程中，探索斯里蘭卡的野生動物、風景高地與文化遺產，終點為機場或您的飯店。',
    duration: '2天',
    persons: '專屬行程（1至20位）',
    tourType: '環島行程',
    overview:
      '體驗難忘的2天旅程，穿越斯里蘭卡的野生動物、高地與文化古都。第一天先參觀烏達瓦拉韋大象孤兒院，再前往艾拉探索九孔橋、小亞當峰、飛行羅波那與羅波那瀑布。第二天穿越風景優美的山丘，前往藍博達瀑布與安布盧瓦瓦塔，接著探索康提神聖的佛牙寺與品納瓦拉大象孤兒院。這趟專屬行程方便地結束於機場或您的飯店。',
    includes: PACKAGE_INCLUDES_NO_TRAIN.zh,
    excludes: PACKAGE_EXCLUDES.zh,
    seoIntro:
      '有專屬司機處理山路，兩天就足以串連艾拉的高地代表景點與康提的神聖遺產。第一天結合烏達瓦拉韋大象孤兒院（以友善的方式觀察獲救的小象）、九孔橋、小亞當峰、選擇性的飛行羅波那高空滑索與羅波那瀑布。第二天下山途中經過藍博達瀑布與螺旋狀的安布盧瓦瓦塔，再到康提佛牙寺，並在前往機場或您的飯店途中停靠品納瓦拉大象孤兒院。Sundown Tours會安排火車觀景點與健行的時間，避開正午人潮，您乘坐有空調、里程不限的車輛。行程包含附早餐與晚餐的住宿，門票與午餐另計。非常適合作為從南部海岸出發的登機前小環線，或介於海灘日與離境之間的精簡延伸行程。',
    highlights: [
      '烏達瓦拉韋大象孤兒院與艾拉九孔橋觀景點',
      '小亞當峰健行與選擇性的飛行羅波那高空滑索冒險',
      '藍博達瀑布與安布盧瓦瓦塔360度山景全覽',
      '康提佛牙寺與品納瓦拉大象孤兒院',
      '專屬車輛，配有英語司機，並可彈性安排機場或飯店送達',
    ],
    whoIsFor: '最適合轉機旅客、蜜月旅行者與時間有限的小團體，想在不用花上一整週的情況下，仍然體驗高地風光與康提文化。',
    bestTimeNote: '全年皆可成行，1月至3月與7月至8月是乾季，高地視野最清晰。早上出發，才能在第2天機場塞車前完成康提與品納瓦拉。',
    faq: [
      {
        q: '這個2天行程可以結束於班達拉奈克國際機場嗎？',
        a: '可以，路線設計上方便您在第2天前往機場或飯店下車。請告訴我們您的航班時間，我們會據此安排品納瓦拉與康提的節奏。',
      },
      {
        q: '包含過夜住宿嗎？',
        a: '包含。行程含精選4星級飯店一晚住宿，附早餐與晚餐（含早晚餐）。',
      },
      {
        q: '我們有時間體驗飛行羅波那高空滑索嗎？',
        a: '高空滑索為選擇性項目，並視天氣而定。若您預訂，我們會縮短艾拉的另一個停留點，通常是減少羅波那瀑布的停留時間，讓一整天仍然輕鬆。',
      },
      {
        q: '要如何直接預訂這個2天斯里蘭卡專屬包車行程？',
        a: '請透過預訂表單、WhatsApp或電子郵件，告訴我們您的旅行日期、人數與偏好的飯店等級。我們的當地團隊會回覆明確的價格與量身規劃的行程，您直接向我們預訂，沒有中間商。',
      },
    ],
    days: [
      {
        title: '烏達瓦拉韋與艾拉冒險',
        activities: [
          {
            type: '野生動物體驗',
            title: '烏達瓦拉韋大象孤兒院',
            description: '參觀烏達瓦拉韋大象孤兒院，觀察獲救的小象如何在回歸野外前接受照顧與復育。',
          },
          {
            type: '風景參訪',
            title: '九孔橋',
            description: '探索艾拉的代表性九孔橋，四周是蒼翠綠意與令人屏息的高地景色。',
          },
          {
            type: '健行',
            title: '小亞當峰',
            description: '輕鬆健行前往小亞當峰，欣賞艾拉隘口與周圍茶園的全景。',
          },
          {
            type: '冒險',
            title: '飛行羅波那高空滑索',
            description: '在飛行羅波那冒險公園體驗刺激的高空滑索，俯瞰壯麗的艾拉風景。',
          },
          {
            type: '瀑布參觀',
            title: '羅波那瀑布',
            description: '參觀美麗的羅波那瀑布，這是斯里蘭卡最著名的瀑布之一，位於艾拉附近。',
          },
        ],
      },
      {
        title: '高地與康提文化之旅',
        activities: [
          {
            type: '瀑布參觀',
            title: '藍博達瀑布',
            description: '停靠藍博達瀑布，這是坐落於斯里蘭卡風景高地的壯觀瀑布。',
          },
          {
            type: '風景高塔參觀',
            title: '安布盧瓦瓦塔',
            description: '攀登獨特的安布盧瓦瓦生物多樣性塔，欣賞周圍群山的360度壯麗景色。',
          },
          {
            type: '文化參訪',
            title: '康提佛牙寺',
            description: '參觀康提神聖的佛牙寺，這是世界上最重要的佛教聖地之一。',
          },
          {
            type: '野生動物體驗',
            title: '品納瓦拉大象孤兒院',
            description: '在著名的品納瓦拉大象孤兒院，觀察大象洗澡與進食。',
          },
        ],
      },
    ],
  },
};
