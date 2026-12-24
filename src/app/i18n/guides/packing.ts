import type { ArticleContent } from '../articles/types';

/**
 * Sri Lanka packing guide (pageId: guidePacking).
 * English is the full BaseArticle; other locales overlay text by index.
 */
export const PACKING_GUIDE: ArticleContent = {
  en: {
    h1: 'Sri Lanka Packing Guide: What to Bring for Beaches, Temples and Hill Country',
    lead: 'Sri Lanka packs tropical coasts, misty tea hills and ancient temple sites into one small island, which means your bag needs layers, modest dress and sensible footwear rather than a single “beach holiday” wardrobe. Pack smart and you will move comfortably from Sigiriya’s rock steps to Ella’s cool evenings without overloading your suitcase.',
    heroImage: 'assets/img/5daysTours/17.webp',
    heroAlt: 'Travel bag packed for a multi climate Sri Lanka round trip',
    sections: [
      {
        id: 'climateLayers',
        title: 'Climate zones: hot coasts versus cool hill country',
        body: 'The south and west coasts, Colombo and the Cultural Triangle lowlands run hot and humid year round. Lightweight cotton and linen, loose trousers and breathable shirts work best. Nuwara Eliya, Ella and Horton Plains can feel genuinely cool in the evenings, especially June through September, when a light fleece or cardigan and long trousers at night are worth packing.\n\nMost round tours cross several zones in a week, so think in layers rather than one outfit type. A thin rain jacket or packable poncho covers sudden showers in the hills without adding much weight.',
      },
      {
        id: 'templeDress',
        title: 'Temple dress code and modest clothing',
        body: 'Buddhist and Hindu temples require shoulders and knees covered. This applies to men and women at sites like the Temple of the Tooth in Kandy, Dambulla cave temple and smaller village shrines. Carry a sarong or lightweight scarf in your day bag; it doubles as a shoulder cover and is easier than changing full outfits at every stop.\n\nRemove hats and shoes before entering shrine rooms (socks are usually fine). Bright, respectful clothing is welcome; beachwear belongs at the beach, not at religious sites.',
      },
      {
        id: 'rainAndSun',
        title: 'Rain gear, sun protection and the two monsoons',
        body: 'Rain arrives differently depending on coast and season. The southwest monsoon (roughly May to September) wets the west coast and hill country, while the north east monsoon (roughly October to January) affects the east. A compact umbrella or foldable rain jacket handles short tropical downpours better than assuming “dry season” means no rain at all.\n\nSun is intense at Sigiriya, on safari jeep rides and at open beaches. Pack high SPF sunscreen, a wide brim hat and UV protective sunglasses. Reef safe sunscreen is considerate if you plan to snorkel.',
      },
      {
        id: 'footwear',
        title: 'Footwear for Sigiriya, hiking and daily touring',
        body: 'Sigiriya’s rock staircase is steep, uneven and hot underfoot by mid morning, so closed toe trainers with good grip beat flip flops here. The same shoes work for Polonnaruwa ruins, Adam’s Peak if you attempt a climb, and Little Adam’s Peak in Ella.\n\nSlip on sandals are practical for temples where you remove shoes repeatedly, and for beach evenings. Avoid packing heavy hiking boots unless you have a dedicated multi day trek planned; trainers suffice for most visitor trails.',
      },
      {
        id: 'healthEssentials',
        title: 'Mosquito protection and health basics',
        body: 'Dengue is present in Sri Lanka; use DEET or picaridin repellent in the evening, especially after rain in urban and coastal areas. Long sleeves at dusk help alongside repellent. Malaria risk is low for typical tourist routes, but mosquito bites remain annoying without protection.\n\nPack any prescription medications in original containers with a copy of the prescription, basic stomach remedies, plasters for blisters and hand sanitiser for before meals. Travel insurance documents belong in carry on, not checked luggage.',
      },
      {
        id: 'techAndLeaveHome',
        title: 'Power adapters, documents and what not to overpack',
        body: 'Sri Lanka uses Type D (three round pins) and Type G (UK style) sockets; a universal adapter with surge protection covers most hotels and guesthouses. Voltage is 230V; check hair tools if they are not dual voltage.\n\nLeave heavy formal wear, multiple guidebooks and a full pharmacy at home. Pharmacies and bookshops exist in Colombo and tourist towns. One medium suitcase plus a daypack is enough for a week long private tour when laundry is available at mid range hotels.',
      },
    ],
    faq: [
      {
        q: 'Do I need warm clothes for Sri Lanka?',
        a: 'Yes, for the hill country, Nuwara Eliya and early morning safari drives can feel cool. A light fleece or jacket and one pair of long trousers are enough for most travellers.',
      },
      {
        q: 'Can I wear shorts to temples in Sri Lanka?',
        a: 'Knees must be covered inside active temples, so long trousers or a sarong over shorts is required. Shoulders should also be covered; a scarf or light shirt resolves both.',
      },
      {
        q: 'What shoes are best for climbing Sigiriya?',
        a: 'Supportive trainers with good grip: metal stair sections and sun heated rock steps are slippery in sandals. Bring socks for temple visits where shoes come off frequently.',
      },
      {
        q: 'Should I bring a rain jacket to Sri Lanka?',
        a: 'A packable rain jacket or compact umbrella is useful year round, especially for hill country afternoons and shoulder season travel when showers are brief but heavy.',
      },
      {
        q: 'What power adapter do I need for Sri Lanka?',
        a: 'Type D and Type G plugs are standard; a universal travel adapter works in most hotels. Voltage is 230V; confirm dual voltage on hair dryers and straighteners.',
      },
      {
        q: 'Can you help me plan my Sri Lanka trip before I pack?',
        a: 'Yes. Send your travel month and route and we suggest a packing list that matches it. You can book your private tour directly with our local team and receive a free quote.',
      },
    ],
    ctaTitle: 'Travel light on a fully planned private tour',
    ctaBody: 'Our chauffeur driven itineraries handle daily logistics. Tell us your travel month and we will suggest a packing list matched to your route, from Yala safaris to tea country train rides. Book direct with our local team: free quote, English speaking chauffeur guide, no middlemen.',
    ctaLabel: 'Get a free quote',
    relatedTours: [
      { pageId: 'tour7', label: '7 Day Sri Lanka Private Tour' },
      { pageId: 'tour8', label: '8 Day Sri Lanka Tour' },
      { pageId: 'tour5', label: '5 Day Sri Lanka Tour' },
      { pageId: 'tours', label: 'All Sri Lanka private tour packages' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: 'Sigiriya' },
      { pageId: 'destElla', label: 'Ella' },
      { pageId: 'destKandy', label: 'Kandy' },
    ],
    relatedGuides: [
      { pageId: 'guideBestTime', label: 'Best Time to Visit Sri Lanka' },
      { pageId: 'guideSafety', label: 'Sri Lanka Safety Guide' },
      { pageId: 'guideWildlife', label: 'Sri Lanka Wildlife Guide' },
    ],
  },

  de: {
    h1: 'Sri Lanka Packliste: Was Sie für Strand, Tempel und Hochland mitnehmen',
    lead: 'Sri Lanka vereint tropische Küsten, nebelige Teeberge und uralte Tempelstätten auf einer kleinen Insel. Ihr Gepäck braucht daher Schichten, bedeckende Kleidung und sinnvolle Schuhe statt einer reinen Strandurlaubs Garderobe. Mit klug gepacktem Koffer kommen Sie bequem von den Felsstufen in Sigiriya zu den kühlen Abenden in Ella, ohne den Koffer zu überladen.',
    heroAlt: 'Gepackter Reisekoffer mit leichter Kleidung für eine Sri Lanka Reise',
    sections: [
      {
        title: 'Klimazonen: heiße Küsten und kühles Hochland',
        body: 'Die Süd und Westküste, Colombo und die Tiefebenen des Kulturdreiecks sind das ganze Jahr heiß und schwül. Leichte Baumwolle und Leinen, lockere Hosen und atmungsaktive Hemden passen am besten. In Nuwara Eliya, Ella und den Horton Plains kann es abends wirklich kühl werden, besonders von Juni bis September. Eine leichte Fleecejacke oder Strickjacke und lange Hosen für abends lohnen sich.\n\nDie meisten Rundreisen durchqueren in einer Woche mehrere Zonen. Denken Sie deshalb in Schichten und nicht in einem einzigen Outfit. Eine dünne Regenjacke oder ein faltbares Regencape deckt plötzliche Schauer im Hochland ab, ohne viel Gewicht zu bringen.',
      },
      {
        title: 'Kleiderordnung im Tempel und bedeckende Kleidung',
        body: 'Buddhistische und hinduistische Tempel verlangen bedeckte Schultern und Knie. Das gilt für Männer und Frauen an Orten wie dem Zahntempel in Kandy, dem Höhlentempel von Dambulla und kleineren Dorfschreinen. Tragen Sie einen Sarong oder leichten Schal im Tagesrucksack. Er dient auch als Schulterbedeckung und ist einfacher, als an jedem Stopp die ganze Kleidung zu wechseln.\n\nNehmen Sie vor den Schreinräumen Hut und Schuhe ab (Socken sind meist in Ordnung). Bunte, respektvolle Kleidung ist willkommen. Strandkleidung gehört an den Strand und nicht an religiöse Stätten.',
      },
      {
        title: 'Regenschutz, Sonnenschutz und die zwei Monsune',
        body: 'Der Regen kommt je nach Küste und Jahreszeit anders. Der Südwestmonsun (etwa Mai bis September) bringt der Westküste und dem Hochland Regen, der Nordostmonsun (etwa Oktober bis Januar) betrifft den Osten. Ein kompakter Schirm oder eine faltbare Regenjacke hilft bei kurzen tropischen Güssen besser als die Annahme, in der Trockenzeit regne es gar nicht.\n\nDie Sonne ist in Sigiriya, auf Safarifahrten im Jeep und an offenen Stränden intensiv. Packen Sie Sonnencreme mit hohem Lichtschutzfaktor, einen breitkrempigen Hut und Sonnenbrillen mit UV Schutz ein. Riffschonende Sonnencreme ist rücksichtsvoll, wenn Sie schnorcheln möchten.',
      },
      {
        title: 'Schuhe für Sigiriya, Wanderungen und den Alltag der Rundreise',
        body: 'Die Felstreppe von Sigiriya ist steil, uneben und ab dem späten Vormittag heiß unter den Füßen. Geschlossene Turnschuhe mit gutem Profil sind hier besser als Flip Flops. Dieselben Schuhe passen für die Ruinen von Polonnaruwa, für den Adams Peak, wenn Sie den Aufstieg wagen, und für Little Adams Peak in Ella.\n\nSandalen zum Hineinschlüpfen sind praktisch für Tempel, in denen Sie die Schuhe ständig ausziehen, und für Strandabende. Packen Sie keine schweren Wanderstiefel ein, es sei denn, Sie planen eine mehrtägige Trekkingtour. Turnschuhe reichen für die meisten Besucherpfade.',
      },
      {
        title: 'Mückenschutz und gesundheitliche Grundlagen',
        body: 'Dengue gibt es in Sri Lanka. Verwenden Sie abends ein Mückenschutzmittel mit DEET oder Icaridin, besonders nach Regen in Städten und an der Küste. Lange Ärmel in der Dämmerung helfen zusätzlich. Das Malariarisiko ist auf den üblichen Touristenrouten gering, aber Mückenstiche bleiben ohne Schutz lästig.\n\nPacken Sie verschreibungspflichtige Medikamente in Originalverpackung mit einer Kopie des Rezepts ein, dazu einfache Mittel gegen Magenbeschwerden, Pflaster für Blasen und Handdesinfektion für vor dem Essen. Die Unterlagen der Reiseversicherung gehören ins Handgepäck und nicht in den aufgegebenen Koffer.',
      },
      {
        title: 'Adapter, Dokumente und was Sie nicht zu viel einpacken sollten',
        body: 'Sri Lanka nutzt Steckdosen vom Typ D (drei runde Stifte) und Typ G (britische Form). Ein Universaladapter mit Überspannungsschutz deckt die meisten Hotels und Gästehäuser ab. Die Spannung beträgt 230 V. Prüfen Sie Haargeräte, wenn sie nicht für mehrere Spannungen ausgelegt sind.\n\nLassen Sie schwere festliche Kleidung, mehrere Reiseführer und eine ganze Apotheke zu Hause. In Colombo und den Touristenorten gibt es Apotheken und Buchläden. Ein mittelgroßer Koffer plus Tagesrucksack reicht für eine einwöchige private Rundreise, wenn Hotels der mittleren Klasse eine Wäscherei anbieten.',
      },
    ],
    faq: [
      {
        q: 'Brauche ich warme Kleidung für Sri Lanka?',
        a: 'Ja, im Hochland, in Nuwara Eliya und auf Safarifahrten am frühen Morgen kann es kühl sein. Eine leichte Fleecejacke oder Jacke und eine lange Hose reichen für die meisten Reisenden.',
      },
      {
        q: 'Darf ich in Sri Lanka in kurzen Hosen in den Tempel?',
        a: 'In aktiven Tempeln müssen die Knie bedeckt sein, also sind lange Hosen oder ein Sarong über den Shorts nötig. Auch die Schultern sollten bedeckt sein. Ein Schal oder leichtes Hemd löst beides.',
      },
      {
        q: 'Welche Schuhe sind zum Besteigen von Sigiriya am besten?',
        a: 'Feste Turnschuhe mit gutem Profil. Metalltreppen und sonnenheiße Felsstufen sind in Sandalen rutschig. Nehmen Sie Socken für Tempelbesuche mit, bei denen die Schuhe oft ausgezogen werden.',
      },
      {
        q: 'Sollte ich eine Regenjacke nach Sri Lanka mitnehmen?',
        a: 'Eine faltbare Regenjacke oder ein kompakter Schirm ist das ganze Jahr nützlich, besonders für Nachmittage im Hochland und für die Nebensaison, wenn Schauer kurz, aber heftig sind.',
      },
      {
        q: 'Welchen Reiseadapter brauche ich für Sri Lanka?',
        a: 'Stecker vom Typ D und Typ G sind üblich, ein Universaladapter funktioniert in den meisten Hotels. Die Spannung beträgt 230 V. Prüfen Sie bei Föhn und Glätteisen, ob sie für mehrere Spannungen ausgelegt sind.',
      },
      {
        q: 'Können Sie mir bei der Planung meiner Reise helfen, bevor ich packe?',
        a: 'Ja. Nennen Sie uns Reisemonat und Route, und wir schlagen eine dazu passende Packliste vor. Sie können Ihre private Rundreise direkt bei unserem lokalen Team buchen und erhalten ein kostenloses Angebot.',
      },
    ],
    ctaTitle: 'Mit leichtem Gepäck auf einer fertig geplanten Rundreise',
    ctaBody: 'Unsere Routen mit Fahrer regeln den Alltag der Logistik. Nennen Sie uns Ihren Reisemonat, und wir schlagen eine zu Ihrer Route passende Packliste vor, von Yala Safaris bis zu Zugfahrten durchs Teeland. Buchen Sie direkt bei unserem lokalen Team: kostenloses Angebot, Fahrer und Guide in einem, keine Zwischenhändler.',
    ctaLabel: 'Kostenloses Angebot anfordern',
    relatedTours: [
      { pageId: 'tour7', label: '7 Tage Sri Lanka Rundreise' },
      { pageId: 'tour8', label: '8 Tage Sri Lanka Privatreise' },
      { pageId: 'tour5', label: '5 Tage Sri Lanka Rundreise' },
      { pageId: 'tours', label: 'Alle privaten Sri Lanka Rundreisen' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: 'Sigiriya Löwenfelsen' },
      { pageId: 'destElla', label: 'Ella' },
      { pageId: 'destKandy', label: 'Kandy' },
    ],
    relatedGuides: [
      { pageId: 'guideBestTime', label: 'Beste Reisezeit für Sri Lanka' },
      { pageId: 'guideSafety', label: 'Ist Sri Lanka sicher?' },
      { pageId: 'guideWildlife', label: 'Tierwelt in Sri Lanka' },
    ],
  },

  fr: {
    h1: 'Que mettre dans sa valise pour le Sri Lanka : plages, temples et hautes terres',
    lead: 'Le Sri Lanka rassemble côtes tropicales, collines de thé dans la brume et sites de temples anciens sur une seule petite île. Votre sac doit donc contenir des couches, des vêtements décents et des chaussures adaptées, pas une seule garde robe de vacances à la plage. Faites vos bagages intelligemment et vous passerez à l’aise des marches du rocher de Sigiriya aux soirées fraîches d’Ella, sans valise trop lourde.',
    heroAlt: 'Voyageur préparant sa valise pour un circuit au Sri Lanka avec vêtements légers et chapeau',
    sections: [
      {
        title: 'Zones climatiques : côtes chaudes et hautes terres fraîches',
        body: 'Les côtes sud et ouest, Colombo et les plaines du Triangle culturel restent chaudes et humides toute l’année. Le coton et le lin légers, les pantalons amples et les chemises respirantes fonctionnent le mieux. Nuwara Eliya, Ella et les plaines de Horton peuvent être vraiment fraîches le soir, surtout de juin à septembre : un polaire léger ou un gilet et un pantalon long pour la nuit valent la place dans la valise.\n\nLa plupart des circuits traversent plusieurs zones en une semaine : pensez en couches plutôt qu’en un seul type de tenue. Une veste de pluie fine ou un poncho compact couvre les averses soudaines dans les collines sans ajouter beaucoup de poids.',
      },
      {
        title: 'Tenue pour les temples et vêtements modestes',
        body: 'Les temples bouddhistes et hindous exigent d’avoir les épaules et les genoux couverts. Cela s’applique aux hommes comme aux femmes sur des sites comme le temple de la Dent à Kandy, les grottes de Dambulla et les petits sanctuaires de village. Gardez un sarong ou un foulard léger dans votre sac de la journée : il sert aussi de cache épaules et c’est plus simple que de changer de tenue à chaque étape.\n\nRetirez chapeaux et chaussures avant d’entrer dans les salles de sanctuaire (les chaussettes sont en général acceptées). Les vêtements colorés et respectueux sont bienvenus. La tenue de plage est faite pour la plage, pas pour les lieux religieux.',
      },
      {
        title: 'Pluie, protection solaire et les deux moussons',
        body: 'La pluie arrive différemment selon la côte et la saison. La mousson du sud ouest (environ de mai à septembre) arrose la côte ouest et les hautes terres, tandis que la mousson du nord est (environ d’octobre à janvier) touche l’est. Un petit parapluie ou une veste de pluie pliable gère mieux les courtes averses tropicales que l’idée que « saison sèche » veut dire aucune pluie.\n\nLe soleil est intense à Sigiriya, en jeep de safari et sur les plages ouvertes. Emportez une crème solaire à fort indice, un chapeau à large bord et des lunettes de soleil avec protection UV. Une crème respectueuse des récifs est appréciée si vous comptez faire du snorkeling.',
      },
      {
        title: 'Chaussures pour Sigiriya, la randonnée et les visites quotidiennes',
        body: 'L’escalier rocheux de Sigiriya est raide, irrégulier et brûlant sous les pieds dès le milieu de la matinée : des baskets fermées avec une bonne adhérence valent mieux que des tongs ici. Les mêmes chaussures conviennent aux ruines de Polonnaruwa, à Adam’s Peak si vous tentez l’ascension et à Little Adam’s Peak à Ella.\n\nDes sandales faciles à enfiler sont pratiques pour les temples où l’on se déchausse sans cesse et pour les soirées à la plage. N’emportez pas de lourdes chaussures de randonnée sauf si vous prévoyez un vrai trek de plusieurs jours : des baskets suffisent pour la plupart des sentiers touristiques.',
      },
      {
        title: 'Protection contre les moustiques et bases de santé',
        body: 'La dengue est présente au Sri Lanka : utilisez un répulsif à base de DEET ou de picaridine le soir, surtout après la pluie dans les zones urbaines et côtières. Les manches longues au crépuscule aident en complément du répulsif. Le risque de paludisme est faible sur les itinéraires touristiques habituels, mais les piqûres restent désagréables sans protection.\n\nEmportez vos médicaments sur ordonnance dans leur emballage d’origine avec une copie de l’ordonnance, des remèdes de base pour l’estomac, des pansements pour les ampoules et du gel hydroalcoolique pour avant les repas. Les documents d’assurance voyage vont dans le bagage cabine, pas en soute.',
      },
      {
        title: 'Adaptateurs, documents et ce qu’il ne faut pas trop emporter',
        body: 'Le Sri Lanka utilise des prises de type D (trois broches rondes) et de type G (style britannique) : un adaptateur universel avec protection contre les surtensions couvre la plupart des hôtels et maisons d’hôtes. La tension est de 230 V. Vérifiez vos appareils de coiffure s’ils ne sont pas bi tension.\n\nLaissez à la maison les tenues habillées, plusieurs guides papier et une pharmacie complète. Les pharmacies et librairies existent à Colombo et dans les villes touristiques. Une valise moyenne et un sac à dos suffisent pour une semaine de circuit privé quand la blanchisserie est disponible dans les hôtels de gamme moyenne.',
      },
    ],
    faq: [
      {
        q: 'Faut il des vêtements chauds pour le Sri Lanka ?',
        a: 'Oui, pour les hautes terres : Nuwara Eliya et les safaris tôt le matin peuvent sembler frais. Un polaire léger ou une veste et un pantalon long suffisent à la plupart des voyageurs.',
      },
      {
        q: 'Peut on porter un short dans les temples au Sri Lanka ?',
        a: 'Les genoux doivent être couverts dans les temples en activité : il faut donc un pantalon long ou un sarong par dessus le short. Les épaules doivent aussi être couvertes, et un foulard ou une chemise légère règle les deux.',
      },
      {
        q: 'Quelles chaussures pour monter à Sigiriya ?',
        a: 'Des baskets confortables avec une bonne adhérence : les parties d’escalier métalliques et les marches de roche chauffées par le soleil glissent en sandales. Prévoyez des chaussettes pour les temples où l’on se déchausse souvent.',
      },
      {
        q: 'Faut il emporter une veste de pluie au Sri Lanka ?',
        a: 'Une veste de pluie compacte ou un petit parapluie est utile toute l’année, surtout pour les fins de journée dans les hautes terres et en intersaison, quand les averses sont brèves mais fortes.',
      },
      {
        q: 'Quel adaptateur secteur faut il pour le Sri Lanka ?',
        a: 'Les prises de type D et de type G sont la norme : un adaptateur de voyage universel fonctionne dans la plupart des hôtels. La tension est de 230 V. Vérifiez que vos sèche cheveux et lisseurs sont bi tension.',
      },
      {
        q: 'Pouvez vous m’aider à préparer mon voyage au Sri Lanka avant de faire ma valise ?',
        a: 'Oui. Envoyez votre mois de voyage et votre itinéraire : nous suggérons une liste adaptée. Vous pouvez réserver votre circuit privé directement auprès de notre équipe locale et recevoir un devis gratuit.',
      },
    ],
    ctaTitle: 'Voyagez léger avec un circuit privé entièrement organisé',
    ctaBody: 'Nos itinéraires avec chauffeur gèrent la logistique au quotidien. Indiquez votre mois de voyage et nous suggérons une liste adaptée à votre itinéraire, des safaris à Yala aux trajets en train dans le pays du thé. Réservez en direct avec notre équipe locale : devis gratuit, chauffeur guide anglophone, sans intermédiaire.',
    ctaLabel: 'Demander un devis gratuit',
    relatedTours: [
      { pageId: 'tour7', label: 'Circuit de 7 jours au Sri Lanka' },
      { pageId: 'tour8', label: 'Circuit privé de 8 jours au Sri Lanka' },
      { pageId: 'tour5', label: 'Circuit de 5 jours au Sri Lanka' },
      { pageId: 'tours', label: 'Tous nos circuits privés au Sri Lanka' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: 'Sigiriya, le rocher du Lion' },
      { pageId: 'destElla', label: 'Ella' },
      { pageId: 'destKandy', label: 'Kandy' },
    ],
    relatedGuides: [
      { pageId: 'guideBestTime', label: 'Quand partir au Sri Lanka' },
      { pageId: 'guideSafety', label: 'Sécurité au Sri Lanka' },
      { pageId: 'guideWildlife', label: 'Faune du Sri Lanka' },
    ],
  },

  it: {
    h1: 'Cosa mettere in valigia per lo Sri Lanka: spiagge, templi e altopiani',
    lead: 'Lo Sri Lanka riunisce coste tropicali, colline di tè nella nebbia e antichi siti con templi in una piccola isola. La vostra borsa deve quindi contenere strati, abiti decorosi e scarpe adatte, non un solo guardaroba da vacanza al mare. Preparate bene il bagaglio e passerete comodamente dai gradini della roccia di Sigiriya alle serate fresche di Ella, senza valigie troppo pesanti.',
    heroAlt: 'Viaggiatore che prepara la valigia per un tour in Sri Lanka con abiti leggeri e cappello',
    sections: [
      {
        title: 'Zone climatiche: coste calde e altopiani freschi',
        body: 'Le coste sud e ovest, Colombo e le pianure del Triangolo Culturale restano calde e umide tutto l’anno. Cotone e lino leggeri, pantaloni ampi e camicie traspiranti funzionano meglio. Nuwara Eliya, Ella e Horton Plains possono essere davvero fresche la sera, soprattutto da giugno a settembre: un pile leggero o un cardigan e pantaloni lunghi per la notte valgono lo spazio in valigia.\n\nLa maggior parte dei tour attraversa più zone in una settimana: pensate a strati invece che a un solo tipo di abbigliamento. Una giacca sottile antipioggia o un poncho richiudibile coprono gli acquazzoni improvvisi sulle colline senza aggiungere molto peso.',
      },
      {
        title: 'Abbigliamento per i templi e vestiti decorosi',
        body: 'I templi buddhisti e induisti richiedono spalle e ginocchia coperte. Vale per uomini e donne in siti come il Tempio del Dente a Kandy, le grotte di Dambulla e i piccoli santuari di villaggio. Tenete un sarong o una sciarpa leggera nello zaino della giornata: serve anche da copri spalle ed è più semplice che cambiarsi d’abito a ogni tappa.\n\nTogliete cappelli e scarpe prima di entrare nelle sale dei santuari (i calzini di solito vanno bene). I vestiti colorati e rispettosi sono benvenuti. L’abbigliamento da spiaggia è per la spiaggia, non per i luoghi religiosi.',
      },
      {
        title: 'Pioggia, protezione solare e i due monsoni',
        body: 'La pioggia arriva in modo diverso secondo costa e stagione. Il monsone di sud ovest (circa da maggio a settembre) bagna la costa ovest e gli altopiani, mentre il monsone di nord est (circa da ottobre a gennaio) interessa l’est. Un piccolo ombrello o una giacca richiudibile gestiscono meglio i brevi rovesci tropicali che l’idea che “stagione secca” significhi nessuna pioggia.\n\nIl sole è intenso a Sigiriya, in jeep da safari e sulle spiagge aperte. Portate crema solare ad alta protezione, cappello a tesa larga e occhiali da sole con protezione UV. Una crema rispettosa della barriera corallina è apprezzata se pensate di fare snorkeling.',
      },
      {
        title: 'Scarpe per Sigiriya, escursioni e visite quotidiane',
        body: 'La scalinata rocciosa di Sigiriya è ripida, irregolare e rovente sotto i piedi già a metà mattina: scarpe da ginnastica chiuse con buona aderenza valgono più di infradito. Le stesse scarpe vanno bene per le rovine di Polonnaruwa, per Adam’s Peak se tentate la salita e per Little Adam’s Peak a Ella.\n\nI sandali facili da infilare sono pratici per i templi dove ci si scalza continuamente e per le serate in spiaggia. Evitate scarponi da trekking pesanti a meno che non abbiate un trekking di più giorni: le scarpe da ginnastica bastano per la maggior parte dei sentieri turistici.',
      },
      {
        title: 'Protezione dalle zanzare e basi di salute',
        body: 'La dengue è presente in Sri Lanka: usate repellente con DEET o picaridina la sera, soprattutto dopo la pioggia in zone urbane e costiere. Le maniche lunghe al tramonto aiutano insieme al repellente. Il rischio di malaria è basso sugli itinerari turistici tipici, ma le punture restano fastidiose senza protezione.\n\nPortate i farmaci con ricetta nelle confezioni originali con una copia della prescrizione, rimedi di base per lo stomaco, cerotti per le vesciche e gel igienizzante per prima dei pasti. I documenti dell’assicurazione di viaggio vanno nel bagaglio a mano, non in quello da stiva.',
      },
      {
        title: 'Adattatori, documenti e cosa non portare in eccesso',
        body: 'Lo Sri Lanka usa prese di tipo D (tre spinotti tondi) e di tipo G (stile britannico): un adattatore universale con protezione dalle sovratensioni copre la maggior parte di hotel e guesthouse. La tensione è 230 V. Controllate gli asciugacapelli se non sono a doppia tensione.\n\nLasciate a casa abiti eleganti, più guide cartacee e una farmacia completa. Farmacie e librerie esistono a Colombo e nelle città turistiche. Una valigia media e uno zaino bastano per una settimana di tour privato quando la lavanderia è disponibile negli hotel di fascia media.',
      },
    ],
    faq: [
      {
        q: 'Servono abiti caldi per lo Sri Lanka?',
        a: 'Sì, per gli altopiani: Nuwara Eliya e i safari al mattino presto possono sembrare freschi. Un pile leggero o una giacca e un paio di pantaloni lunghi bastano alla maggior parte dei viaggiatori.',
      },
      {
        q: 'Si possono portare i pantaloncini nei templi in Sri Lanka?',
        a: 'Le ginocchia devono essere coperte nei templi attivi, quindi servono pantaloni lunghi o un sarong sopra i pantaloncini. Anche le spalle vanno coperte: una sciarpa o una camicia leggera risolvono entrambe.',
      },
      {
        q: 'Quali scarpe sono migliori per salire a Sigiriya?',
        a: 'Scarpe da ginnastica con buon supporto e aderenza: i tratti di scala in metallo e i gradini di roccia scaldati dal sole sono scivolosi con i sandali. Portate calzini per i templi dove ci si scalza spesso.',
      },
      {
        q: 'Devo portare una giacca antipioggia in Sri Lanka?',
        a: 'Una giacca richiudibile o un ombrello compatto è utile tutto l’anno, soprattutto per i pomeriggi sugli altopiani e nella bassa stagione, quando gli acquazzoni sono brevi ma forti.',
      },
      {
        q: 'Che adattatore serve per lo Sri Lanka?',
        a: 'Le spine di tipo D e di tipo G sono lo standard: un adattatore universale da viaggio funziona nella maggior parte degli hotel. La tensione è 230 V. Verificate che asciugacapelli e piastre siano a doppia tensione.',
      },
      {
        q: 'Potete aiutarmi a pianificare il viaggio in Sri Lanka prima di fare la valigia?',
        a: 'Sì. Inviateci mese di viaggio e itinerario e suggeriamo un elenco adatto. Potete prenotare il tour privato direttamente con il nostro team locale e ricevere un preventivo gratuito.',
      },
    ],
    ctaTitle: 'Viaggiate leggeri con un tour privato organizzato',
    ctaBody: 'I nostri itinerari con autista gestiscono la logistica quotidiana. Indicateci il mese di viaggio e suggeriamo un elenco adatto al vostro percorso, dai safari a Yala ai viaggi in treno nella terra del tè. Prenotate direttamente con il nostro team locale: preventivo gratuito, autista guida che parla inglese, nessun intermediario.',
    ctaLabel: 'Richiedi un preventivo gratuito',
    relatedTours: [
      { pageId: 'tour7', label: 'Tour di 7 giorni in Sri Lanka' },
      { pageId: 'tour8', label: 'Tour privato di 8 giorni in Sri Lanka' },
      { pageId: 'tour5', label: 'Tour di 5 giorni in Sri Lanka' },
      { pageId: 'tours', label: 'Tutti i tour privati in Sri Lanka' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: 'Sigiriya, la Roccia del Leone' },
      { pageId: 'destElla', label: 'Ella' },
      { pageId: 'destKandy', label: 'Kandy' },
    ],
    relatedGuides: [
      { pageId: 'guideBestTime', label: 'Quando andare in Sri Lanka' },
      { pageId: 'guideSafety', label: 'Sicurezza in Sri Lanka' },
      { pageId: 'guideWildlife', label: 'Fauna dello Sri Lanka' },
    ],
  },

  es: {
    h1: 'Qué llevar en la maleta a Sri Lanka: playas, templos y tierras altas',
    lead: 'Sri Lanka reúne costas tropicales, colinas de té entre la niebla y antiguos sitios con templos en una pequeña isla. Tu maleta debe llevar por tanto capas, ropa decorosa y calzado adecuado, no un único vestuario de vacaciones de playa. Si preparas bien el equipaje pasarás cómodamente de los escalones de la roca de Sigiriya a las tardes frescas de Ella, sin maletas demasiado pesadas.',
    heroAlt: 'Viajero preparando la maleta para un tour por Sri Lanka con ropa ligera y sombrero',
    sections: [
      {
        title: 'Zonas climáticas: costas cálidas y tierras altas frescas',
        body: 'Las costas sur y oeste, Colombo y las llanuras del Triángulo Cultural se mantienen cálidas y húmedas todo el año. El algodón y el lino ligeros, los pantalones amplios y las camisas transpirables funcionan mejor. Nuwara Eliya, Ella y Horton Plains pueden ser realmente frescas por la noche, sobre todo de junio a septiembre: un forro polar ligero o una rebeca y unos pantalones largos para la noche merecen el espacio en la maleta.\n\nLa mayoría de los tours atraviesan varias zonas en una semana: piensa en capas en lugar de un solo tipo de ropa. Una chaqueta fina impermeable o un poncho plegable cubren los chubascos repentinos en las colinas sin añadir mucho peso.',
      },
      {
        title: 'Ropa para los templos y vestimenta decorosa',
        body: 'Los templos budistas e hindúes exigen hombros y rodillas cubiertos. Vale para hombres y mujeres en sitios como el Templo del Diente en Kandy, las cuevas de Dambulla y los pequeños santuarios de pueblo. Lleva un pareo o una bufanda ligera en la mochila del día: sirve también para cubrir los hombros y es más sencillo que cambiarse de ropa en cada parada.\n\nQuítate sombreros y zapatos antes de entrar en las salas de los santuarios (los calcetines suelen estar bien). La ropa colorida y respetuosa es bienvenida. La ropa de playa es para la playa, no para los lugares religiosos.',
      },
      {
        title: 'Lluvia, protección solar y los dos monzones',
        body: 'La lluvia llega de forma distinta según la costa y la temporada. El monzón del suroeste (aproximadamente de mayo a septiembre) moja la costa oeste y las tierras altas, mientras que el monzón del noreste (aproximadamente de octubre a enero) afecta al este. Un pequeño paraguas o una chaqueta plegable gestionan mejor los breves chubascos tropicales que la idea de que «temporada seca» significa que no llueve.\n\nEl sol es intenso en Sigiriya, en el jeep de safari y en las playas abiertas. Lleva crema solar de alta protección, sombrero de ala ancha y gafas de sol con protección UV. Una crema respetuosa con el arrecife se agradece si piensas hacer snorkel.',
      },
      {
        title: 'Calzado para Sigiriya, excursiones y visitas diarias',
        body: 'La escalera rocosa de Sigiriya es empinada, irregular y abrasadora bajo los pies ya a media mañana: unas zapatillas cerradas con buen agarre valen más que unas chanclas. Las mismas zapatillas sirven para las ruinas de Polonnaruwa, para Adam’s Peak si intentas la subida y para Little Adam’s Peak en Ella.\n\nLas sandalias fáciles de poner son prácticas para los templos donde te descalzas continuamente y para las tardes en la playa. Evita las botas de trekking pesadas salvo que tengas un trekking de varios días: las zapatillas bastan para la mayoría de los senderos turísticos.',
      },
      {
        title: 'Protección contra mosquitos y bases de salud',
        body: 'El dengue está presente en Sri Lanka: usa repelente con DEET o icaridina por la tarde, sobre todo después de la lluvia en zonas urbanas y costeras. Las mangas largas al atardecer ayudan junto con el repelente. El riesgo de malaria es bajo en los itinerarios turísticos típicos, pero las picaduras siguen siendo molestas sin protección.\n\nLleva los medicamentos con receta en sus envases originales con una copia de la prescripción, remedios básicos para el estómago, tiritas para las ampollas y gel higienizante para antes de las comidas. Los documentos del seguro de viaje van en el equipaje de mano, no en el facturado.',
      },
      {
        title: 'Adaptadores, documentos y qué no llevar de más',
        body: 'Sri Lanka usa enchufes de tipo D (tres clavijas redondas) y de tipo G (estilo británico): un adaptador universal con protección contra sobretensiones cubre la mayoría de hoteles y guesthouses. La tensión es de 230 V. Revisa los secadores de pelo si no son de doble voltaje.\n\nDeja en casa la ropa elegante, más guías en papel y una farmacia completa. Hay farmacias y librerías en Colombo y en las ciudades turísticas. Una maleta mediana y una mochila bastan para una semana de tour privado cuando la lavandería está disponible en los hoteles de gama media.',
      },
    ],
    faq: [
      {
        q: '¿Hace falta ropa de abrigo para Sri Lanka?',
        a: 'Sí, para las tierras altas: Nuwara Eliya y los safaris de primera hora de la mañana pueden resultar frescos. Un forro polar ligero o una chaqueta y unos pantalones largos bastan a la mayoría de los viajeros.',
      },
      {
        q: '¿Se pueden llevar pantalones cortos a los templos de Sri Lanka?',
        a: 'Las rodillas deben estar cubiertas en los templos activos, así que necesitas pantalones largos o un pareo sobre los pantalones cortos. También hay que cubrir los hombros: una bufanda o una camisa ligera resuelven ambas cosas.',
      },
      {
        q: '¿Qué calzado es mejor para subir a Sigiriya?',
        a: 'Zapatillas con buen soporte y agarre: los tramos de escalera metálica y los escalones de roca calentados por el sol resbalan con sandalias. Lleva calcetines para los templos donde te descalzas con frecuencia.',
      },
      {
        q: '¿Debo llevar chaqueta impermeable a Sri Lanka?',
        a: 'Una chaqueta plegable o un paraguas compacto es útil todo el año, sobre todo para las tardes en las tierras altas y en temporada baja, cuando los chubascos son breves pero fuertes.',
      },
      {
        q: '¿Qué adaptador hace falta para Sri Lanka?',
        a: 'Los enchufes de tipo D y de tipo G son el estándar: un adaptador universal de viaje funciona en la mayoría de los hoteles. La tensión es de 230 V. Comprueba que secadores y planchas sean de doble voltaje.',
      },
      {
        q: '¿Pueden ayudarme a planificar el viaje a Sri Lanka antes de hacer la maleta?',
        a: 'Sí. Envíanos el mes de viaje y el itinerario y sugerimos una lista adecuada. Puedes reservar el tour privado directamente con nuestro equipo local y recibir un presupuesto gratuito.',
      },
    ],
    ctaTitle: 'Viaja ligero con un tour privado organizado',
    ctaBody: 'Nuestros itinerarios con conductor gestionan la logística diaria. Indícanos el mes de viaje y sugerimos una lista adecuada a tu ruta, desde los safaris en Yala hasta los viajes en tren por la tierra del té. Reserva directamente con nuestro equipo local: presupuesto gratuito, conductor guía que habla inglés, sin intermediarios.',
    ctaLabel: 'Solicita un presupuesto gratuito',
    relatedTours: [
      { pageId: 'tour7', label: 'Tour de 7 días por Sri Lanka' },
      { pageId: 'tour8', label: 'Tour privado de 8 días por Sri Lanka' },
      { pageId: 'tour5', label: 'Tour de 5 días por Sri Lanka' },
      { pageId: 'tours', label: 'Todos los tours privados por Sri Lanka' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: 'Sigiriya, la Roca del León' },
      { pageId: 'destElla', label: 'Ella' },
      { pageId: 'destKandy', label: 'Kandy' },
    ],
    relatedGuides: [
      { pageId: 'guideBestTime', label: 'Cuándo viajar a Sri Lanka' },
      { pageId: 'guideSafety', label: 'Seguridad en Sri Lanka' },
      { pageId: 'guideWildlife', label: 'Fauna de Sri Lanka' },
    ],
  },

  pl: {
    h1: 'Co spakować na Sri Lankę: plaże, świątynie i wyżyny',
    lead: 'Sri Lanka łączy tropikalne wybrzeża, herbaciane wzgórza we mgle i starożytne miejsca ze świątyniami na jednej małej wyspie. Twój bagaż powinien więc zawierać warstwy, skromne ubrania i odpowiednie buty, a nie jedną garderobę na plażowe wakacje. Dobrze się spakuj, a wygodnie przejdziesz od stopni Skały Sigiriya do chłodnych wieczorów w Elli, bez zbyt ciężkich walizek.',
    heroAlt: 'Podróżny pakujący walizkę na wycieczkę po Sri Lance z lekkimi ubraniami i kapeluszem',
    sections: [
      {
        title: 'Strefy klimatyczne: gorące wybrzeża i chłodne wyżyny',
        body: 'Wybrzeża południowe i zachodnie, Kolombo i równiny Trójkąta Kulturowego pozostają gorące i wilgotne przez cały rok. Najlepiej sprawdzają się lekka bawełna i len, luźne spodnie i oddychające koszule. Nuwara Eliya, Ella i Horton Plains bywają naprawdę chłodne wieczorami, zwłaszcza od czerwca do września: lekki polar lub sweter i długie spodnie na noc są warte miejsca w walizce.\n\nWiększość wycieczek obejmuje kilka stref w tydzień: myśl warstwami, a nie jednym rodzajem ubrań. Cienka kurtka przeciwdeszczowa lub składana peleryna chroni przed nagłymi ulewami na wzgórzach bez dodawania dużo wagi.',
      },
      {
        title: 'Ubiór do świątyń i skromne ubrania',
        body: 'Świątynie buddyjskie i hinduistyczne wymagają zakrytych ramion i kolan. Dotyczy to mężczyzn i kobiet w miejscach takich jak Świątynia Zęba w Kandy, jaskinie w Dambulli i małe wiejskie sanktuaria. Miej w dziennym plecaku pareo lub lekki szal: służy też do zakrycia ramion i jest prostsze niż przebieranie się na każdym przystanku.\n\nZdejmij czapki i buty przed wejściem do sal sanktuariów (skarpetki zwykle są w porządku). Kolorowe, pełne szacunku ubrania są mile widziane. Strój plażowy jest na plażę, a nie do miejsc kultu.',
      },
      {
        title: 'Deszcz, ochrona przeciwsłoneczna i dwa monsuny',
        body: 'Deszcz przychodzi inaczej zależnie od wybrzeża i pory roku. Monsun południowo zachodni (mniej więcej od maja do września) moczy zachodnie wybrzeże i wyżyny, a monsun północno wschodni (mniej więcej od października do stycznia) dotyczy wschodu. Mały parasol lub składana kurtka lepiej radzą sobie z krótkimi tropikalnymi ulewami niż przekonanie, że „pora sucha” oznacza brak deszczu.\n\nSłońce jest intensywne w Sigiriyi, w jeepie safari i na otwartych plażach. Zabierz krem z wysokim filtrem, kapelusz z szerokim rondem i okulary przeciwsłoneczne z filtrem UV. Krem przyjazny rafie jest mile widziany, jeśli planujesz snorkeling.',
      },
      {
        title: 'Obuwie na Sigiriyę, wycieczki piesze i codzienne zwiedzanie',
        body: 'Skalne schody Sigiriyi są strome, nierówne i rozgrzane pod stopami już w połowie przedpołudnia: zamknięte buty sportowe z dobrą przyczepnością są warte więcej niż klapki. Te same buty nadają się do ruin Polonnaruwy, na Adam’s Peak, jeśli próbujesz wejścia, i na Little Adam’s Peak w Elli.\n\nSandały łatwe do założenia są praktyczne w świątyniach, gdzie ciągle się zdejmuje buty, i na plażowe wieczory. Unikaj ciężkich butów trekkingowych, chyba że masz wielodniowy trekking: buty sportowe wystarczą na większość turystycznych ścieżek.',
      },
      {
        title: 'Ochrona przed komarami i podstawy zdrowotne',
        body: 'Denga występuje na Sri Lance: używaj środka z DEET lub ikarydyną wieczorem, zwłaszcza po deszczu w obszarach miejskich i przybrzeżnych. Długie rękawy o zmierzchu pomagają razem ze środkiem. Ryzyko malarii jest niskie na typowych trasach turystycznych, ale ukąszenia bez ochrony nadal są uciążliwe.\n\nZabierz leki na receptę w oryginalnych opakowaniach z kopią recepty, podstawowe środki na żołądek, plastry na pęcherze i żel dezynfekujący przed posiłkami. Dokumenty ubezpieczenia podróżnego powinny być w bagażu podręcznym, a nie rejestrowanym.',
      },
      {
        title: 'Adaptery, dokumenty i czego nie brać za dużo',
        body: 'Sri Lanka używa gniazdek typu D (trzy okrągłe bolce) i typu G (w stylu brytyjskim): uniwersalny adapter z ochroną przeciwprzepięciową obsłuży większość hoteli i pensjonatów. Napięcie to 230 V. Sprawdź suszarki do włosów, jeśli nie mają podwójnego napięcia.\n\nZostaw w domu eleganckie ubrania, kolejne papierowe przewodniki i pełną apteczkę. Apteki i księgarnie są w Kolombo i miastach turystycznych. Średnia walizka i plecak wystarczą na tydzień prywatnej wycieczki, gdy pralnia jest dostępna w hotelach średniej klasy.',
      },
    ],
    faq: [
      {
        q: 'Czy potrzebuję ciepłych ubrań na Sri Lankę?',
        a: 'Tak, w wyżynach: Nuwara Eliya i wczesnoporanne safari mogą wydawać się chłodne. Lekki polar lub kurtka i para długich spodni wystarczają większości podróżnych.',
      },
      {
        q: 'Czy w świątyniach na Sri Lance można nosić krótkie spodenki?',
        a: 'Kolana muszą być zakryte w czynnych świątyniach, więc potrzebujesz długich spodni lub pareo na krótkich spodenkach. Ramiona też trzeba zakryć: szal lub lekka koszula załatwiają obie sprawy.',
      },
      {
        q: 'Jakie buty są najlepsze na wejście na Sigiriyę?',
        a: 'Buty sportowe z dobrym wsparciem i przyczepnością: metalowe odcinki schodów i skalne stopnie nagrzane słońcem są śliskie w sandałach. Zabierz skarpetki do świątyń, gdzie często zdejmuje się buty.',
      },
      {
        q: 'Czy powinienem zabrać kurtkę przeciwdeszczową na Sri Lankę?',
        a: 'Składana kurtka lub kompaktowy parasol są przydatne przez cały rok, szczególnie na popołudnia w wyżynach i w niskim sezonie, gdy ulewy są krótkie, ale silne.',
      },
      {
        q: 'Jakiego adaptera potrzeba na Sri Lance?',
        a: 'Wtyczki typu D i typu G są standardem: uniwersalny adapter podróżny działa w większości hoteli. Napięcie to 230 V. Sprawdź, czy suszarki i prostownice mają podwójne napięcie.',
      },
      {
        q: 'Czy możecie pomóc zaplanować podróż na Sri Lankę, zanim się spakuję?',
        a: 'Tak. Wyślij nam miesiąc podróży i trasę, a zasugerujemy odpowiednią listę. Możesz zarezerwować prywatną wycieczkę bezpośrednio u naszego lokalnego zespołu i otrzymać bezpłatną wycenę.',
      },
    ],
    ctaTitle: 'Podróżuj lekko z zorganizowaną prywatną wycieczką',
    ctaBody: 'Nasze trasy z kierowcą załatwiają codzienną logistykę. Podaj miesiąc podróży, a zasugerujemy listę dopasowaną do Twojej trasy, od safari w Yali po podróże pociągiem przez krainę herbaty. Rezerwuj bezpośrednio u naszego lokalnego zespołu: bezpłatna wycena, kierowca przewodnik mówiący po angielsku, bez pośredników.',
    ctaLabel: 'Poproś o bezpłatną wycenę',
    relatedTours: [
      { pageId: 'tour7', label: 'Wycieczka 7 dni po Sri Lance' },
      { pageId: 'tour8', label: 'Prywatna wycieczka 8 dni po Sri Lance' },
      { pageId: 'tour5', label: 'Wycieczka 5 dni po Sri Lance' },
      { pageId: 'tours', label: 'Wszystkie prywatne wycieczki po Sri Lance' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: 'Sigiriya, Lwia Skała' },
      { pageId: 'destElla', label: 'Ella' },
      { pageId: 'destKandy', label: 'Kandy' },
    ],
    relatedGuides: [
      { pageId: 'guideBestTime', label: 'Kiedy jechać na Sri Lankę' },
      { pageId: 'guideSafety', label: 'Bezpieczeństwo na Sri Lance' },
      { pageId: 'guideWildlife', label: 'Dzika przyroda Sri Lanki' },
    ],
  },

  ru: {
    h1: 'Что взять на Шри Ланку: пляжи, храмы и нагорье',
    lead: 'Шри Ланка соединяет на одном небольшом острове тропические побережья, туманные чайные холмы и древние храмовые места. Поэтому в багаже должны быть слои одежды, скромные вещи и подходящая обувь, а не один гардероб для пляжного отпуска. Если собраться правильно, вы удобно перейдёте от ступеней скалы Сигирия к прохладным вечерам в Элле, не таща слишком тяжёлые чемоданы.',
    heroAlt: 'Путешественник собирает чемодан для поездки по Шри Ланке с лёгкой одеждой и шляпой',
    sections: [
      {
        title: 'Климатические зоны: жаркие побережья и прохладное нагорье',
        body: 'Южное и западное побережья, Коломбо и равнины Культурного треугольника остаются жаркими и влажными круглый год. Лучше всего подходят лёгкий хлопок и лён, свободные брюки и дышащие рубашки. Нувара Элия, Элла и плато Хортон по вечерам бывают по настоящему прохладными, особенно с июня по сентябрь: лёгкий флис или свитер и длинные брюки на вечер стоят места в чемодане.\n\nБольшинство поездок охватывает несколько зон за неделю: думайте слоями, а не одним типом одежды. Тонкая куртка от дождя или складной дождевик защищает от внезапных ливней в горах, почти не добавляя веса.',
      },
      {
        title: 'Одежда для храмов и скромные вещи',
        body: 'Буддийские и индуистские храмы требуют закрытых плеч и колен. Это касается и мужчин, и женщин в таких местах, как храм Зуба в Канди, пещеры Дамбуллы и небольшие деревенские святилища. Держите в дневном рюкзаке парео или лёгкий шарф: он закрывает плечи и проще, чем переодеваться на каждой остановке.\n\nСнимайте головные уборы и обувь перед входом в залы святилищ (носки обычно допускаются). Яркая, уважительная одежда приветствуется. Пляжная одежда это для пляжа, а не для мест поклонения.',
      },
      {
        title: 'Дождь, защита от солнца и два муссона',
        body: 'Дождь приходит по разному в зависимости от побережья и времени года. Юго западный муссон (примерно с мая по сентябрь) орошает западное побережье и нагорье, а северо восточный муссон (примерно с октября по январь) касается востока. Небольшой зонт или складная куртка лучше справляются с короткими тропическими ливнями, чем уверенность, что «сухой сезон» значит отсутствие дождя.\n\nСолнце интенсивное в Сигирии, в джипе на сафари и на открытых пляжах. Возьмите крем с высоким фильтром, шляпу с широкими полями и солнцезащитные очки с УФ фильтром. Безопасный для рифов крем приветствуется, если планируете снорклинг.',
      },
      {
        title: 'Обувь для Сигирии, пеших прогулок и ежедневных экскурсий',
        body: 'Каменные ступени Сигирии крутые, неровные и нагреваются под ногами уже к середине утра: закрытые кроссовки с хорошим сцеплением ценнее шлёпанцев. Та же обувь подойдёт для руин Полоннарувы, для Адамова пика, если вы пробуете подъём, и для Малого Адамова пика в Элле.\n\nЛёгкие в надевании сандалии практичны в храмах, где постоянно снимают обувь, и для пляжных вечеров. Избегайте тяжёлых трекинговых ботинок, если у вас нет многодневного трека: кроссовок хватит для большинства туристических троп.',
      },
      {
        title: 'Защита от комаров и основы здоровья',
        body: 'Лихорадка денге встречается на Шри Ланке: используйте средство с DEET или икаридином вечером, особенно после дождя в городских и прибрежных районах. Длинные рукава в сумерках помогают вместе со средством. Риск малярии низок на типичных туристических маршрутах, но укусы без защиты всё равно неприятны.\n\nВозьмите рецептурные лекарства в оригинальных упаковках с копией рецепта, базовые средства для желудка, пластыри от мозолей и дезинфицирующий гель перед едой. Документы туристической страховки должны лежать в ручной клади, а не в сдаваемом багаже.',
      },
      {
        title: 'Адаптеры, документы и чего не стоит брать слишком много',
        body: 'На Шри Ланке используются розетки типа D (три круглых штыря) и типа G (британского стиля): универсальный адаптер с защитой от перенапряжения подойдёт для большинства отелей и гостевых домов. Напряжение 230 В. Проверьте фены, если у них нет двойного напряжения.\n\nОставьте дома нарядную одежду, ещё одни бумажные путеводители и полную аптечку. Аптеки и книжные магазины есть в Коломбо и туристических городах. Среднего чемодана и рюкзака хватит на неделю частного тура, если в отелях среднего класса доступна прачечная.',
      },
    ],
    faq: [
      {
        q: 'Нужна ли тёплая одежда на Шри Ланке?',
        a: 'Да, в нагорье: Нувара Элия и ранние утренние сафари могут казаться прохладными. Лёгкого флиса или куртки и пары длинных брюк хватает большинству путешественников.',
      },
      {
        q: 'Можно ли носить шорты в храмах на Шри Ланке?',
        a: 'Колени должны быть закрыты в действующих храмах, поэтому вам нужны длинные брюки или парео поверх шорт. Плечи тоже нужно закрыть: шарф или лёгкая рубашка решают оба вопроса.',
      },
      {
        q: 'Какая обувь лучше для подъёма на Сигирию?',
        a: 'Кроссовки с хорошей поддержкой и сцеплением: металлические участки лестниц и каменные ступени, нагретые солнцем, скользкие в сандалиях. Возьмите носки для храмов, где часто снимают обувь.',
      },
      {
        q: 'Стоит ли брать куртку от дождя на Шри Ланку?',
        a: 'Складная куртка или компактный зонт полезны круглый год, особенно для вторых половин дня в нагорье и в низкий сезон, когда ливни короткие, но сильные.',
      },
      {
        q: 'Какой адаптер нужен на Шри Ланке?',
        a: 'Розетки типа D и типа G стандартны: универсальный дорожный адаптер работает в большинстве отелей. Напряжение 230 В. Проверьте, что фены и выпрямители рассчитаны на двойное напряжение.',
      },
      {
        q: 'Можете ли вы помочь спланировать поездку на Шри Ланку, прежде чем я соберусь?',
        a: 'Да. Пришлите месяц поездки и маршрут, и мы предложим подходящий список. Вы можете забронировать частный тур напрямую у нашей местной команды и получить бесплатный расчёт.',
      },
    ],
    ctaTitle: 'Путешествуйте налегке с организованным частным туром',
    ctaBody: 'Наши маршруты с водителем берут на себя ежедневную логистику. Укажите месяц поездки, и мы предложим список под ваш маршрут: от сафари в Яле до поездок на поезде через чайный край. Бронируйте напрямую у нашей местной команды: бесплатный расчёт, водитель гид говорит по английски, без посредников.',
    ctaLabel: 'Получить бесплатный расчёт',
    relatedTours: [
      { pageId: 'tour7', label: '7 дневный частный тур' },
      { pageId: 'tour8', label: '8 дневный частный тур' },
      { pageId: 'tour5', label: '5 дневный частный тур' },
      { pageId: 'tours', label: 'Все частные туры по Шри Ланке' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: 'Сигирия, Львиная скала' },
      { pageId: 'destElla', label: 'Элла' },
      { pageId: 'destKandy', label: 'Канди' },
    ],
    relatedGuides: [
      { pageId: 'guideBestTime', label: 'Когда лучше ехать' },
      { pageId: 'guideSafety', label: 'Безопасность на Шри Ланке' },
      { pageId: 'guideWildlife', label: 'Дикая природа' },
    ],
  },

  nl: {
    h1: 'Wat u meeneemt naar Sri Lanka: stranden, tempels en hoogland',
    lead: 'Sri Lanka combineert tropische kusten, mistige theeheuvels en oude tempelplekken op één klein eiland. Uw bagage hoort dus lagen, bescheiden kleding en goede schoenen te bevatten, niet één garderobe voor een strandvakantie. Met de juiste paklijst gaat u comfortabel van de treden van Sigiriya naar de koele avonden in Ella, zonder te zware koffers.',
    heroAlt: 'Reiziger pakt een koffer in voor een rondreis door Sri Lanka met lichte kleding en een hoed',
    sections: [
      {
        title: 'Klimaatzones: hete kusten en koel hoogland',
        body: 'De zuid en westkust, Colombo en de vlakten van de Culturele Driehoek blijven het hele jaar heet en vochtig. Lichte katoen en linnen, wijde broeken en ademende overhemden werken het best. Nuwara Eliya, Ella en Horton Plains kunnen \'s avonds echt koel zijn, vooral van juni tot september: een lichte fleece of trui en een lange broek voor de avond zijn de ruimte in de koffer waard.\n\nDe meeste rondreizen bestrijken in een week meerdere zones: denk in lagen en niet in één type kleding. Een dun regenjack of opvouwbare poncho beschermt tegen plotselinge buien in de heuvels zonder veel gewicht toe te voegen.',
      },
      {
        title: 'Tempelkleding en bescheiden kleding',
        body: 'Boeddhistische en hindoeïstische tempels vereisen bedekte schouders en knieën. Dat geldt voor mannen en vrouwen op plekken zoals de Tempel van de Tand in Kandy, de grotten van Dambulla en kleine dorpsheiligdommen. Houd een sarong of lichte sjaal in uw dagrugzak: die bedekt ook de schouders en is eenvoudiger dan omkleden bij elke stop.\n\nNeem hoofddeksels en schoenen af voor u de zalen van heiligdommen betreedt (sokken zijn meestal toegestaan). Kleurrijke, respectvolle kleding wordt gewaardeerd. Strandkleding is voor het strand, niet voor plaatsen van aanbidding.',
      },
      {
        title: 'Regen, zonbescherming en twee moessons',
        body: 'Regen komt anders per kust en seizoen. De zuidwestmoesson (ongeveer mei tot september) maakt de westkust en het hoogland nat, terwijl de noordoostmoesson (ongeveer oktober tot januari) het oosten treft. Een kleine paraplu of opvouwbare jas redt het beter bij korte tropische buien dan de overtuiging dat droog seizoen geen regen betekent.\n\nDe zon is fel in Sigiriya, in de safarijeep en op open stranden. Neem zonnebrand met hoge factor, een hoed met brede rand en een zonnebril met uv filter mee. Rifvriendelijke zonnebrand is welkom als u wilt snorkelen.',
      },
      {
        title: 'Schoenen voor Sigiriya, wandelingen en dagelijkse excursies',
        body: 'De rotstrappen van Sigiriya zijn steil, ongelijk en onder uw voeten al halverwege de ochtend heet: gesloten sportschoenen met goede grip zijn meer waard dan slippers. Dezelfde schoenen zijn geschikt voor de ruïnes van Polonnaruwa, voor Adam\'s Peak als u de klim probeert, en voor Little Adam\'s Peak in Ella.\n\nSandalen die u makkelijk aandoet zijn handig in tempels, waar u steeds schoenen uittrekt, en voor strandavonden. Vermijd zware wandelschoenen, tenzij u een meerdaagse trektocht maakt: sportschoenen volstaan voor de meeste toeristische paden.',
      },
      {
        title: 'Muggenbescherming en gezondheidsbasis',
        body: 'Denguekoorts komt op Sri Lanka voor: gebruik \'s avonds een middel met DEET of icaridine, vooral na regen in stedelijke en kustgebieden. Lange mouwen in de schemering helpen samen met het middel. Het risico op malaria is laag op typische toeristische routes, maar beten zonder bescherming blijven vervelend.\n\nNeem voorgeschreven medicijnen mee in de originele verpakking met een kopie van het recept, basismiddelen voor de maag, pleisters voor blaren en desinfecterende gel voor de maaltijd. Uw reisverzekeringsdocumenten horen in de handbagage, niet in de ingecheckte koffer.',
      },
      {
        title: 'Adapters, documenten en waar u niet te veel van meeneemt',
        body: 'Sri Lanka gebruikt stopcontacten van type D (drie ronde pennen) en type G (Brits): een universele adapter met overspanningsbeveiliging werkt in de meeste hotels en gastenverblijven. De spanning is 230 V. Controleer haardrogers als ze geen dubbele spanning hebben.\n\nLaat nette kleding, nog meer papieren reisgidsen en een complete EHBO doos thuis. Apotheken en boekwinkels vindt u in Colombo en toeristische steden. Een middelgrote koffer en een rugzak volstaan voor een week privérondreis als in hotels in het middensegment een wasservice beschikbaar is.',
      },
    ],
    faq: [
      {
        q: 'Heb ik warme kleding nodig voor Sri Lanka?',
        a: 'Ja, in het hoogland: Nuwara Eliya en safari\'s in de vroege ochtend kunnen koel aanvoelen. Een lichte fleece of jas en een lange broek volstaan voor de meeste reizigers.',
      },
      {
        q: 'Mag ik in tempels op Sri Lanka een korte broek dragen?',
        a: 'De knieën moeten in actieve tempels bedekt zijn, dus u hebt een lange broek of sarong over de korte broek nodig. Ook de schouders moeten bedekt zijn: een sjaal of licht overhemd lost beide op.',
      },
      {
        q: 'Welke schoenen zijn het best voor de beklimming van Sigiriya?',
        a: 'Sportschoenen met goede ondersteuning en grip: de metalen trapdelen en door de zon verhitte rotstreden zijn glad in sandalen. Neem sokken mee voor tempels waar schoenen vaak uit moeten.',
      },
      {
        q: 'Moet ik een regenjas meenemen naar Sri Lanka?',
        a: 'Een opvouwbare jas of compacte paraplu is het hele jaar nuttig, vooral voor middagen in het hoogland en in het laagseizoen, als de buien kort maar hevig zijn.',
      },
      {
        q: 'Welke adapter heb ik nodig op Sri Lanka?',
        a: 'Stekkers van type D en type G zijn standaard: een universele reisadapter werkt in de meeste hotels. De spanning is 230 V. Controleer of haardrogers en stijltangen dubbele spanning aankunnen.',
      },
      {
        q: 'Kunt u helpen met het plannen van mijn reis naar Sri Lanka voordat ik inpak?',
        a: 'Ja. Stuur ons uw reismaand en route en wij stellen een passende lijst voor. U kunt een privérondreis rechtstreeks bij ons lokale team boeken en een gratis offerte ontvangen.',
      },
    ],
    ctaTitle: 'Reis licht met een georganiseerde privérondreis',
    ctaBody: 'Onze routes met chauffeur nemen de dagelijkse logistiek uit handen. Geef uw reismaand door en wij stellen een lijst voor die bij uw route past, van safari in Yala tot treinreizen door het theeland. Boek rechtstreeks bij ons lokale team: gratis offerte, Engels sprekende chauffeur gids, geen tussenpersonen.',
    ctaLabel: 'Vraag een gratis offerte aan',
    relatedTours: [
      { pageId: 'tour7', label: '7 daagse privérondreis' },
      { pageId: 'tour8', label: '8 daagse privérondreis' },
      { pageId: 'tour5', label: '5 daagse privérondreis' },
      { pageId: 'tours', label: 'Alle privérondreizen Sri Lanka' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: 'Sigiriya, de Leeuwenrots' },
      { pageId: 'destElla', label: 'Ella' },
      { pageId: 'destKandy', label: 'Kandy' },
    ],
    relatedGuides: [
      { pageId: 'guideBestTime', label: 'Beste reistijd' },
      { pageId: 'guideSafety', label: 'Veiligheid op Sri Lanka' },
      { pageId: 'guideWildlife', label: 'Wilde dieren' },
    ],
  },
  ja: {
    h1: 'スリランカの持ち物ガイド：ビーチ、寺院、高原地帯に持っていくもの',
    lead:
      'スリランカは、熱帯の海岸、霧の紅茶の丘、古代の寺院の遺跡を、一つの小さな島に詰め込んでいるため、バッグには、単一の「ビーチ休暇」の服装ではなく、重ね着、控えめな服装、適切な履物が必要です。賢く荷造りすれば、スーツケースを詰め込みすぎず、シーギリヤの岩の階段から、エッラの涼しい夜まで、快適に移動できます。',
    heroAlt: '複数の気候を巡る、スリランカ周遊のための、荷造りしたバッグ',
    sections: [
      {
        title: '気候帯：暑い海岸と、涼しい高原地帯',
        body: '南海岸と西海岸、コロンボ、文化三角地帯の低地は、一年を通じて暑く湿度が高くなります。軽い綿と麻、ゆったりしたズボン、通気性のよいシャツが最適です。ヌワラエリヤ、エッラ、ホートン・プレインズは、特に6月から9月の夜は、本当に涼しく感じることがあり、夜用に、薄手のフリースかカーディガンと長ズボンを持参する価値があります。\n\nほとんどの周遊ツアーは、1週間でいくつかの気候帯を越えるため、一つの服装ではなく、重ね着で考えてください。薄いレインジャケットかパッカブルのポンチョは、重さをほとんど加えずに、高原の突然のにわか雨に対応できます。',
      },
      {
        title: '寺院の服装規定と、控えめな服',
        body: '仏教とヒンドゥー教の寺院では、肩と膝を覆う必要があります。これは、キャンディの仏歯寺、ダンブッラの石窟寺院、小さな村の祠などで、男女ともに当てはまります。サロンか軽いスカーフをデイバッグに入れてください。肩の覆いにもなり、立ち寄るたびに服を着替えるより簡単です。\n\n祠の部屋に入る前に、帽子と靴を脱いでください（靴下は、通常問題ありません）。明るく、敬意のある服装は歓迎され、ビーチウェアは、宗教的な場所ではなく、ビーチにふさわしいものです。',
      },
      {
        title: '雨具、日よけ、二つのモンスーン',
        body: '雨の降り方は、海岸と季節によって異なります。南西モンスーン（およそ5月から9月）は、西海岸と高原地帯を濡らし、北東モンスーン（およそ10月から1月）は、東部に影響します。コンパクトな傘か折りたためるレインジャケットは、「乾季」でも雨がまったく降らないと思い込むより、短い熱帯のスコールに、うまく対応できます。\n\nシーギリヤ、サファリのジープ、開けたビーチでは、日差しが強烈です。高いSPFの日焼け止め、つばの広い帽子、紫外線防止のサングラスをお持ちください。シュノーケリングをする場合は、サンゴ礁に優しい日焼け止めが、配慮になります。',
      },
      {
        title: 'シーギリヤ、ハイキング、日々の観光の履物',
        body: 'シーギリヤの岩の階段は、急で、不規則で、午前中遅くには足元が熱くなるため、ここでは、つま先の閉じた、グリップのよいスニーカーが、ビーチサンダルに勝ります。同じ靴が、ポロンナルワの遺跡、挑戦する場合のアダムスピーク、エッラのリトル・アダムスピークにも使えます。\n\n何度も靴を脱ぐ寺院と、ビーチの夜には、スリッポンのサンダルが実用的です。複数日のトレッキングを計画していない限り、重いハイキングブーツは詰めないでください。ほとんどの観光客向けのトレイルには、スニーカーで十分です。',
      },
      {
        title: '蚊の対策と、健康の基本',
        body: 'スリランカにはデング熱があるため、夜、特に都市部と沿岸部の雨上がりには、ディートまたはピカリジンの虫除けを使ってください。夕暮れの長袖は、虫除けの助けになります。典型的な観光ルートでのマラリアのリスクは低いですが、対策なしでは、蚊に刺されて不快な思いをします。\n\n処方薬は、元の容器に入れて処方箋の写しとともに、基本的な胃腸薬、靴ずれ用の絆創膏、食事の前の手の消毒液をお持ちください。旅行保険の書類は、預け荷物ではなく、機内持ち込みに入れてください。',
      },
      {
        title: '電源アダプター、書類、詰めすぎないもの',
        body: 'スリランカは、タイプD（丸い3本ピン）とタイプG（英国式）のコンセントを使い、サージ保護付きのユニバーサルアダプターが、ほとんどのホテルとゲストハウスに対応します。電圧は230Vで、ヘアツールが電圧対応でない場合は確認してください。\n\n重いフォーマルウェア、複数のガイドブック、薬局一式は、家に置いてください。薬局と書店は、コロンボと観光地の町にあります。中級のホテルで洗濯ができれば、1週間の貸切ツアーには、中サイズのスーツケース1つとデイパックで十分です。',
      },
    ],
    faq: [
      {
        q: 'スリランカでは、暖かい服が必要ですか？',
        a: 'はい。高原地帯、ヌワラエリヤ、早朝のサファリのドライブは、涼しく感じることがあります。ほとんどの旅行者には、薄手のフリースかジャケットと長ズボン1本で十分です。',
      },
      {
        q: 'スリランカの寺院に、半ズボンで行けますか？',
        a: '現役の寺院の中では、膝を覆う必要があるため、長ズボンか、半ズボンの上のサロンが必要です。肩も覆うべきで、スカーフか薄手のシャツで、両方を解決できます。',
      },
      {
        q: 'シーギリヤの登頂には、どんな靴が最適ですか？',
        a: 'グリップのよい、サポート力のあるスニーカーです。金属の階段部分と、日光で熱くなった岩の階段は、サンダルでは滑ります。靴を頻繁に脱ぐ寺院の訪問用に、靴下をお持ちください。',
      },
      {
        q: 'スリランカに、レインジャケットを持っていくべきですか？',
        a: 'パッカブルのレインジャケットかコンパクトな傘は、一年を通じて役立ち、特に、にわか雨が短く激しい、高原地帯の午後とシーズンの前後の旅行で便利です。',
      },
      {
        q: 'スリランカには、どの電源アダプターが必要ですか？',
        a: 'タイプDとタイプGのプラグが標準で、ユニバーサルの旅行用アダプターが、ほとんどのホテルで使えます。電圧は230Vで、ヘアドライヤーとストレートアイロンが、電圧対応かを確認してください。',
      },
      {
        q: '荷造りの前に、スリランカ旅行の計画を手伝ってもらえますか？',
        a: 'はい。旅行の月とルートをお送りいただければ、それに合った持ち物リストをご提案します。現地チームに直接、貸切ツアーをご予約いただき、無料でお見積もりをお受け取りいただけます。',
      },
    ],
    ctaTitle: 'すべて計画された貸切ツアーで、身軽に旅する',
    ctaBody: 'ドライバー付きの旅程は、日々の手配をすべて担当します。旅行の月をお知らせいただければ、ヤーラのサファリから紅茶の産地の列車の旅まで、ルートに合った持ち物リストをご提案します。現地チームに直接ご予約ください。無料でお見積もり、英語を話すドライバーガイド、仲介なしです。',
    ctaLabel: '無料でお見積もり',
    relatedTours: [
      { pageId: 'tour7', label: '7日間のスリランカ貸切ツアー' },
      { pageId: 'tour8', label: '8日間のスリランカツアー' },
      { pageId: 'tour5', label: '5日間のスリランカツアー' },
      { pageId: 'tours', label: 'スリランカ貸切ツアーの全プラン' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: 'シーギリヤ' },
      { pageId: 'destElla', label: 'エッラ' },
      { pageId: 'destKandy', label: 'キャンディ' },
    ],
    relatedGuides: [
      { pageId: 'guideBestTime', label: 'スリランカを訪れるのに最適な時期' },
      { pageId: 'guideSafety', label: 'スリランカの安全ガイド' },
      { pageId: 'guideWildlife', label: 'スリランカの野生動物ガイド' },
    ],
  },
  zh: {
    h1: '斯里蘭卡打包指南：海灘、寺廟與高地該帶什麼',
    lead:
      '斯里蘭卡把熱帶海岸、霧氣瀰漫的茶山與古老的寺廟遺址，濃縮在一座小島上，這代表您的行李需要多層次衣物、保守的穿著與實用的鞋子，而不是單一的「海灘假期」衣櫃。聰明打包，就能從錫吉里耶的岩石階梯，到艾拉涼爽的夜晚，輕鬆移動而不讓行李箱超載。',
    heroAlt: '為多氣候斯里蘭卡環島旅行打包好的旅行袋',
    sections: [
      {
        title: '氣候區：炎熱的海岸與涼爽的高地',
        body:
          '南部與西部海岸、可倫坡與文化三角區的低地，全年炎熱潮濕。輕薄的棉麻、寬鬆的長褲與透氣的襯衫最合適。努沃勒埃利耶、艾拉與霍頓平原的夜晚可能真的很涼，特別是6月至9月，值得帶一件輕薄的刷毛衣或開襟衫，以及晚上穿的長褲。\n\n大多數環島行程在一週內穿越好幾個氣候區，所以請以層次來思考，而不是單一種套裝。一件薄雨衣或可收納的雨披，能應付高地突來的陣雨，而不增加太多重量。',
      },
      {
        title: '寺廟服裝規定與保守的衣著',
        body:
          '佛教與印度教寺廟要求遮住肩膀與膝蓋。這適用於男性與女性，在康提佛牙寺、丹布勒石窟寺，以及較小的村莊神殿等地。請在隨身包裡帶一條紗龍或輕薄的圍巾；它可兼作肩膀的遮蓋，比在每個停靠點換整套衣服更容易。\n\n進入神殿房間前請摘下帽子與鞋子（通常穿襪子沒問題）。明亮而尊重的衣著受歡迎；海灘裝屬於海灘，不屬於宗教場所。',
      },
      {
        title: '雨具、防曬與兩個季風',
        body:
          '降雨的方式因海岸與季節而異。西南季風（大約5月至9月）使西海岸與高地潮濕，而東北季風（大約10月至1月）影響東部。一把輕便的傘或可折疊的雨衣，比假設「乾季」就完全不下雨，更能應付短暫的熱帶陣雨。\n\n錫吉里耶、野生動物遊吉普車與開闊的海灘，陽光很強烈。請帶高係數防曬乳、寬邊帽與防紫外線太陽眼鏡。如果您打算浮潛，使用對珊瑚友善的防曬乳是體貼的做法。',
      },
      {
        title: '錫吉里耶、健行與日常觀光的鞋子',
        body:
          '錫吉里耶的岩石階梯陡峭、不平整，到上午稍晚腳下很燙，所以在這裡，抓地力好的包趾運動鞋勝過人字拖。同一雙鞋也適用於波隆納魯瓦遺跡、如果您嘗試攀登的亞當峰，以及艾拉的小亞當峰。\n\n套穿式涼鞋，對需要反覆脫鞋的寺廟與海灘夜晚很實用。除非您安排了專門的多日健行，否則請避免打包笨重的登山靴；運動鞋足以應付大多數訪客的步道。',
      },
      {
        title: '防蚊與基本健康',
        body:
          '斯里蘭卡有登革熱；傍晚請使用含敵避或派卡瑞丁的驅蟲劑，特別是在都市與沿海地區下雨之後。黃昏時穿長袖，與驅蟲劑搭配很有幫助。一般旅客路線的瘧疾風險很低，但沒有防護的話，蚊子叮咬仍然令人討厭。\n\n請把任何處方藥放在原包裝容器內，並附上處方副本，另外帶基本的腸胃藥、水泡用的貼布，以及用餐前的手部消毒液。旅遊保險文件應放在隨身行李，而不是托運行李。',
      },
      {
        title: '電源轉接頭、文件與不該打包過多的東西',
        body:
          '斯里蘭卡使用D型（三個圓腳）與G型（英式）插座；附突波保護的萬用轉接頭，能涵蓋大多數飯店與民宿。電壓是230伏特；如果吹風機等工具不是雙電壓，請先確認。\n\n請把厚重的正式服裝、多本旅遊書與整個藥局留在家裡。可倫坡與觀光城鎮有藥局與書店。如果中檔飯店可洗衣，一週的專屬行程，一個中型行李箱加一個日用背包就足夠。',
      },
    ],
    faq: [
      {
        q: '去斯里蘭卡需要帶保暖衣物嗎？',
        a: '需要，高地、努沃勒埃利耶與清晨的野生動物遊，可能感覺涼。對大多數旅客來說，一件輕薄的刷毛衣或外套，加一條長褲就足夠。',
      },
      {
        q: '可以穿短褲去斯里蘭卡的寺廟嗎？',
        a: '在使用中的寺廟內，膝蓋必須遮住，所以需要長褲，或在短褲外圍一條紗龍。肩膀也應遮住；一條圍巾或輕薄的襯衫，就能解決兩者。',
      },
      {
        q: '爬錫吉里耶最適合穿什麼鞋？',
        a: '有支撐、抓地力好的運動鞋：金屬階梯段與被太陽曬熱的岩石階梯，穿涼鞋容易打滑。請為經常脫鞋的寺廟參觀帶襪子。',
      },
      {
        q: '去斯里蘭卡需要帶雨衣嗎？',
        a: '一件可收納的雨衣或輕便的傘，全年都很實用，特別是高地的午後，以及陣雨短暫但強烈的平季旅行。',
      },
      {
        q: '斯里蘭卡需要什麼電源轉接頭？',
        a: 'D型與G型插頭是標準；萬用旅行轉接頭在大多數飯店都能使用。電壓是230伏特；請確認吹風機與離子夾是否為雙電壓。',
      },
      {
        q: '打包之前，你們可以協助規劃我的斯里蘭卡行程嗎？',
        a: '可以。請寄上您旅行的月份與路線，我們會建議符合的打包清單。您可以直接向我們的當地團隊預訂專屬行程，並收到免費報價。',
      },
    ],
    ctaTitle: '在完整規劃的專屬行程中輕裝旅行',
    ctaBody:
      '我們的司機行程負責每日的後勤。告訴我們您旅行的月份，我們會建議符合您路線的打包清單，從亞拉野生動物遊到茶鄉火車之旅。直接向我們的當地團隊預訂：免費報價、說英語的司機兼導遊，沒有中間商。',
    ctaLabel: '取得免費報價',
    relatedTours: [
      { pageId: 'tour7', label: '7天斯里蘭卡專屬行程' },
      { pageId: 'tour8', label: '8天斯里蘭卡行程' },
      { pageId: 'tour5', label: '5天斯里蘭卡行程' },
      { pageId: 'tours', label: '所有斯里蘭卡專屬行程套裝' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: '錫吉里耶' },
      { pageId: 'destElla', label: '艾拉' },
      { pageId: 'destKandy', label: '康提' },
    ],
    relatedGuides: [
      { pageId: 'guideBestTime', label: '最佳造訪斯里蘭卡時間' },
      { pageId: 'guideSafety', label: '斯里蘭卡安全指南' },
      { pageId: 'guideWildlife', label: '斯里蘭卡野生動物指南' },
    ],
  },
};
