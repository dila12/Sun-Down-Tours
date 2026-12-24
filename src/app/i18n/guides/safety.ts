import type { ArticleContent } from '../articles/types';

/**
 * Sri Lanka safety guide (pageId: guideSafety).
 * English is the full BaseArticle; other locales overlay text by index.
 */
export const SAFETY_GUIDE: ArticleContent = {
  en: {
    h1: 'Is Sri Lanka Safe to Travel? Practical Tips for a Confident Trip',
    lead: 'Sri Lanka is generally a safe, welcoming destination for international visitors, with low violent crime rates compared with many countries. But like anywhere, sensible habits around roads, scams, wildlife and health make the difference between a smooth holiday and an avoidable headache. This guide covers what to watch for, not what to fear.',
    heroImage: 'assets/img/5daysTours/26.webp',
    heroAlt: 'Traveller preparing safely for a Sri Lanka road trip with a private driver',
    sections: [
      {
        id: 'generalSafety',
        title: 'General safety: what visitors should actually expect',
        body: 'Petty theft exists in busy markets, bus stations and crowded beaches. Keep phones and wallets in front pockets or a cross body bag, not hanging from a chair at a cafe. Violent crime targeting tourists is rare; disputes are more often about money, transport fares or misunderstood “guides” at sites.\n\nPolitical demonstrations occur occasionally in Colombo; avoid large gatherings, follow local news and trust your driver guide to reroute if needed. Sri Lankans are broadly hospitable. Asking your hotel or driver about local conditions beats relying on outdated forum posts.',
      },
      {
        id: 'scamsToAvoid',
        title: 'Common scams and how to sidestep them',
        body: 'At Sigiriya, Dambulla and the Temple of the Tooth, unofficial “guides” may claim you need them to enter or offer gemstones and spice shop detours with heavy commission pressure. Official tickets are sold at clear counters; politely decline unsolicited escorts. Tuk tuk drivers offering “free” temple tours often end at overpriced shops.\n\nGem and spice purchases should be treated as optional sightseeing, not obligations. Agree tuk tuk and taxi fares before setting off, or use ride apps in Colombo. Your private chauffeur guide removes most of this friction on a booked ahead round tour.',
      },
      {
        id: 'roadTravel',
        title: 'Road travel, tuk tuks and private drivers',
        body: 'Sri Lankan driving is assertive by Western standards. Narrow roads, buses overtaking on bends and pedestrians on highway edges are normal. As a passenger, wear seatbelts when available and avoid night driving on unfamiliar hill country roads if you self drive.\n\nMost visitors on round tours travel with a licensed chauffeur guide in an insured vehicle, which is the safest and least stressful way to cover distance. If you use tuk tuks locally, choose drivers with roadworthy vehicles and wear a helmet yourself on busy routes.',
      },
      {
        id: 'templesAndRespect',
        title: 'Temples, cultural respect and photography',
        body: 'Religious sites require modest dress, quiet behaviour and no selfies with your back to Buddha statues, which is a serious cultural offence. Photography rules vary: some inner shrines prohibit cameras entirely; ask before shooting monks or worshippers at prayer.\n\nRemove shoes before entering shrine floors; socks help on hot stone. Small donations are welcome but never mandatory. Ignore anyone insisting on a fixed “entry fee” beyond the official ticket counter.',
      },
      {
        id: 'wildlifeDistance',
        title: 'Wildlife, national parks and keeping your distance',
        body: 'Yala, Udawalawe and Minneriya are not zoos. Elephants, buffalo and leopards are wild. Stay inside safari jeeps unless guides instruct otherwise; never approach elephants on foot, especially lone males or herds with calves. Feeding monkeys at temples and roadside creates aggressive behaviour and risks bites.\n\nSea currents on the south coast can be strong. Heed local flags and lifeguard advice. Snorkelling and diving operators should be licensed; do not touch coral or marine life.',
      },
      {
        id: 'healthEmergency',
        title: 'Water, food, emergencies and solo women travellers',
        body: 'Drink sealed bottled or filtered water; avoid tap water for brushing teeth outside trusted hotels. Eat freshly cooked food and peel fruit yourself; see our food guide for street eating nuance. Travel insurance with medical evacuation cover is strongly recommended.\n\nEmergency numbers: police 119, ambulance 1990, tourist police hotline 1912 (English often available). Solo women travellers generally report few serious issues; use registered transport at night, dress modestly at religious sites and trust instincts in empty areas. These are the same practical rules as most of Asia.',
      },
    ],
    faq: [
      {
        q: 'Is Sri Lanka safe for tourists in 2026?',
        a: 'Yes, for typical holiday routes: Colombo, the Cultural Triangle, hill country and south coast beaches when standard precautions apply. Stay informed about local news, use reputable transport and keep valuables secure in crowds.',
      },
      {
        q: 'What is the most common tourist scam in Sri Lanka?',
        a: 'Unofficial “guides” at major temples and rock sites, plus tuk tuk detours to commission gem or spice shops, are the most frequent nuisances. Pre booked tickets and a private driver reduce exposure significantly.',
      },
      {
        q: 'Is it safe to drive yourself in Sri Lanka?',
        a: 'Self driving is legal but demanding: traffic is chaotic and signage limited outside main routes. Most visitors prefer a licensed chauffeur guide who knows road conditions and handles parking at busy sites.',
      },
      {
        q: 'Are safaris in Yala safe?',
        a: 'Yes, when you stay in approved jeeps with licensed park guides and follow distance rules around elephants and other wildlife. Never exit the vehicle inside the park unless explicitly permitted.',
      },
      {
        q: 'Is it safe to travel to Sri Lanka from Europe?',
        a: 'Yes, for typical holiday routes when you use reputable transport, keep valuables secure in crowds and follow temple etiquette. Check current FCDO advice before you fly. A licensed private chauffeur guide is how most UK visitors move around.',
      },
      {
        q: 'Is Sri Lanka safe for tourists right now?',
        a: 'On standard holiday routes it is generally safe with a private driver and normal precautions. Check your government’s current travel advice before you book.',
      },
      {
        q: 'What emergency numbers should I save in Sri Lanka?',
        a: 'Save 119 for police, 1990 for ambulance services and 1912 for tourist police. Keep your embassy contact and travel insurance emergency line in your phone as well.',
      },
      {
        q: 'How do I book a safe private tour of Sri Lanka directly?',
        a: 'Send your dates and route. Our local team provides an experienced chauffeur guide and sends a free quote. You book directly with us, and our team stays on WhatsApp throughout your trip.',
      },
    ],
    ctaTitle: 'Travel with a trusted local driver guide',
    ctaBody: 'Our insured private tours pair you with licensed chauffeur guides who handle navigation, site logistics and vetted lunch stops so you focus on the experience, not on avoiding pitfalls. Book direct with our local team: free quote, English speaking chauffeur guide, no middlemen.',
    ctaLabel: 'Get a free quote',
    relatedTours: [
      { pageId: 'tour7', label: '7 Day Sri Lanka Private Tour' },
      { pageId: 'tour8', label: '8 Day Sri Lanka Tour' },
      { pageId: 'tour5', label: '5 Day Sri Lanka Tour' },
      { pageId: 'tours', label: 'All Sri Lanka private tour packages' },
    ],
    relatedDestinations: [
      { pageId: 'destYala', label: 'Yala National Park' },
      { pageId: 'destSigiriya', label: 'Sigiriya' },
      { pageId: 'destKandy', label: 'Kandy' },
    ],
    relatedGuides: [
      { pageId: 'guidePrivateDriver', label: 'Private Driver Guide' },
      { pageId: 'guideFood', label: 'Sri Lanka Food Guide' },
      { pageId: 'guidePacking', label: 'Sri Lanka Packing Guide' },
      { pageId: 'guideBestTime', label: 'Best time to visit Sri Lanka' },
    ],
  },

  de: {
    h1: 'Ist Sri Lanka sicher? Praktische Tipps für eine entspannte Reise',
    lead: 'Sri Lanka ist für internationale Besucher in der Regel ein sicheres und gastfreundliches Reiseland, mit einer im Vergleich zu vielen Ländern niedrigen Rate an Gewaltkriminalität. Wie überall entscheiden aber vernünftige Gewohnheiten rund um Straßen, Betrug, Tiere und Gesundheit darüber, ob es ein reibungsloser Urlaub wird oder ein vermeidbarer Ärger. Dieser Ratgeber zeigt, worauf Sie achten sollten, und nicht, wovor Sie Angst haben müssen.',
    heroAlt: 'Sicher reisen mit Fahrer vor einem Tempel in Sri Lanka',
    sections: [
      {
        title: 'Allgemeine Sicherheit: was Besucher wirklich erwarten können',
        body: 'Kleine Diebstähle gibt es auf belebten Märkten, an Busbahnhöfen und an überfüllten Stränden. Tragen Sie Handy und Geldbeutel in den vorderen Taschen oder in einer Umhängetasche und hängen Sie sie nicht an den Stuhl im Café. Gewalt gegen Touristen ist selten. Streit geht häufiger um Geld, Fahrpreise oder missverstandene „Guides“ an Sehenswürdigkeiten.\n\nGelegentlich gibt es Demonstrationen in Colombo. Meiden Sie große Versammlungen, verfolgen Sie die lokalen Nachrichten und vertrauen Sie darauf, dass Ihr Fahrer bei Bedarf eine andere Route wählt. Die Menschen in Sri Lanka sind überwiegend gastfreundlich. Fragen Sie Ihr Hotel oder Ihren Fahrer nach den Bedingungen vor Ort, das ist besser, als sich auf veraltete Forenbeiträge zu verlassen.',
      },
      {
        title: 'Häufige Betrugsmaschen und wie Sie ihnen ausweichen',
        body: 'In Sigiriya, Dambulla und am Zahntempel behaupten inoffizielle „Guides“ manchmal, Sie bräuchten sie für den Eintritt, oder sie bieten Umwege zu Edelstein und Gewürzläden mit starkem Provisionsdruck an. Offizielle Tickets gibt es an klar erkennbaren Kassen. Lehnen Sie ungebetene Begleiter höflich ab. Tuk Tuk Fahrer, die „kostenlose“ Tempeltouren anbieten, enden oft in überteuerten Läden.\n\nKäufe von Edelsteinen und Gewürzen sollten Sie als freiwillige Besichtigung behandeln und nicht als Pflicht. Vereinbaren Sie den Preis für Tuk Tuk und Taxi vor der Abfahrt oder nutzen Sie in Colombo Fahrdienst Apps. Ihr privater Fahrer mit Guide Kenntnissen nimmt bei einer vorab gebuchten Rundreise das meiste davon ab.',
      },
      {
        title: 'Straßenverkehr, Tuk Tuks und Privatfahrer',
        body: 'Das Fahren in Sri Lanka ist nach europäischen Maßstäben forsch. Schmale Straßen, Busse, die in Kurven überholen, und Fußgänger am Straßenrand sind normal. Schnallen Sie sich als Fahrgast an, wo Gurte vorhanden sind, und fahren Sie nicht nachts auf unbekannten Straßen im Hochland, wenn Sie selbst fahren.\n\nDie meisten Besucher auf Rundreisen reisen mit einem lizenzierten Fahrer mit Guide Kenntnissen in einem versicherten Fahrzeug. Das ist der sicherste und stressärmste Weg, Strecke zu machen. Wenn Sie vor Ort Tuk Tuks nutzen, wählen Sie Fahrer mit verkehrssicheren Fahrzeugen und tragen Sie auf stark befahrenen Strecken selbst einen Helm.',
      },
      {
        title: 'Tempel, kultureller Respekt und Fotografieren',
        body: 'Religiöse Stätten verlangen bedeckende Kleidung, ruhiges Verhalten und keine Selfies mit dem Rücken zu Buddha Statuen, was als schwere Respektlosigkeit gilt. Die Regeln zum Fotografieren sind unterschiedlich. In manchen inneren Schreinen sind Kameras ganz verboten. Fragen Sie, bevor Sie Mönche oder Betende fotografieren.\n\nZiehen Sie vor dem Betreten der Schreinböden die Schuhe aus, Socken helfen auf heißem Stein. Kleine Spenden sind willkommen, aber nie Pflicht. Ignorieren Sie jeden, der auf einer festen „Eintrittsgebühr“ über die offizielle Kasse hinaus besteht.',
      },
      {
        title: 'Tiere, Nationalparks und Abstand halten',
        body: 'Yala, Udawalawe und Minneriya sind keine Zoos. Elefanten, Büffel und Leoparden sind wild. Bleiben Sie in den Safarijeeps, wenn die Guides nichts anderes sagen, und nähern Sie sich Elefanten nie zu Fuß, besonders nicht einzelnen Bullen oder Herden mit Kälbern. Wer Affen an Tempeln und am Straßenrand füttert, erzeugt aggressives Verhalten und riskiert Bisse.\n\nDie Strömungen an der Südküste können stark sein. Beachten Sie die lokalen Flaggen und die Hinweise der Rettungsschwimmer. Anbieter von Schnorcheln und Tauchen sollten lizenziert sein. Berühren Sie keine Korallen und keine Meerestiere.',
      },
      {
        title: 'Wasser, Essen, Notfälle und Frauen auf Solo Reisen',
        body: 'Trinken Sie verschlossenes oder gefiltertes Wasser und putzen Sie die Zähne außerhalb vertrauenswürdiger Hotels nicht mit Leitungswasser. Essen Sie frisch Gekochtes und schälen Sie Obst selbst. Mehr zum Straßenessen lesen Sie in unserem Ratgeber zum Essen. Eine Reiseversicherung mit Rücktransport wird dringend empfohlen.\n\nNotrufnummern: Polizei 119, Rettungsdienst 1990, Hotline der Touristenpolizei 1912 (oft auf Englisch). Frauen auf Solo Reisen berichten in der Regel von wenigen ernsten Problemen. Nutzen Sie nachts registrierte Verkehrsmittel, kleiden Sie sich an religiösen Stätten bedeckt und vertrauen Sie Ihrem Gefühl an menschenleeren Orten. Das sind dieselben praktischen Regeln wie in den meisten Ländern Asiens.',
      },
    ],
    faq: [
      {
        q: 'Ist Sri Lanka 2026 für Touristen sicher?',
        a: 'Ja, auf den üblichen Urlaubsrouten: Colombo, Kulturdreieck, Hochland und Strände der Südküste, wenn Sie die normalen Vorsichtsmaßnahmen beachten. Informieren Sie sich über die lokalen Nachrichten, nutzen Sie seriöse Verkehrsmittel und halten Sie Wertsachen in Menschenmengen gesichert.',
      },
      {
        q: 'Was ist die häufigste Betrugsmasche für Touristen in Sri Lanka?',
        a: 'Inoffizielle „Guides“ an großen Tempeln und Felsstätten sowie Tuk Tuk Umwege zu Edelstein oder Gewürzläden mit Provision sind die häufigsten Ärgernisse. Vorab gebuchte Tickets und ein privater Fahrer verringern das Risiko deutlich.',
      },
      {
        q: 'Ist es sicher, in Sri Lanka selbst zu fahren?',
        a: 'Selbstfahren ist erlaubt, aber anspruchsvoll: Der Verkehr ist chaotisch, und außerhalb der Hauptrouten gibt es wenig Beschilderung. Die meisten Besucher bevorzugen einen lizenzierten Fahrer mit Guide Kenntnissen, der die Straßenlage kennt und an vollen Sehenswürdigkeiten das Parken übernimmt.',
      },
      {
        q: 'Sind Safaris in Yala sicher?',
        a: 'Ja, wenn Sie in zugelassenen Jeeps mit lizenzierten Parkguides bleiben und die Abstandsregeln gegenüber Elefanten und anderen Wildtieren beachten. Verlassen Sie das Fahrzeug im Park nie, wenn es nicht ausdrücklich erlaubt ist.',
      },
      {
        q: 'Ist es sicher, von Deutschland aus nach Sri Lanka zu reisen?',
        a: 'Ja, auf den üblichen Urlaubsrouten, wenn Sie seriöse Verkehrsmittel nutzen, Wertsachen in Menschenmengen sichern und die Tempeletikette beachten. Prüfen Sie vor dem Flug die aktuellen Reise und Sicherheitshinweise des Auswärtigen Amts. Die meisten Gäste bewegen sich mit einem lizenzierten privaten Fahrer mit Guide Kenntnissen.',
      },
      {
        q: 'Ist Sri Lanka gerade sicher für Touristen?',
        a: 'Auf den üblichen Urlaubsrouten ist es mit einem privaten Fahrer und den normalen Vorsichtsmaßnahmen in der Regel sicher. Prüfen Sie vor der Buchung die aktuellen Reisehinweise Ihrer Regierung.',
      },
      {
        q: 'Welche Notrufnummern sollte ich in Sri Lanka speichern?',
        a: 'Speichern Sie 119 für die Polizei, 1990 für den Rettungsdienst und 1912 für die Touristenpolizei. Haben Sie außerdem die Kontaktdaten Ihrer Botschaft und die Notrufnummer Ihrer Reiseversicherung im Handy.',
      },
      {
        q: 'Wie buche ich eine sichere private Rundreise durch Sri Lanka direkt?',
        a: 'Schicken Sie uns Reisedaten und Route. Unser lokales Team stellt einen erfahrenen Fahrer mit Guide Kenntnissen und sendet ein kostenloses Angebot. Sie buchen direkt bei uns, und unser Team bleibt während der ganzen Reise per WhatsApp erreichbar.',
      },
    ],
    ctaTitle: 'Reisen Sie mit einem vertrauenswürdigen Fahrer vor Ort',
    ctaBody: 'Unsere versicherten privaten Rundreisen stellen Ihnen lizenzierte Fahrer mit Guide Kenntnissen zur Seite, die Navigation, Logistik an den Stätten und geprüfte Mittagsstopps übernehmen, damit Sie das Erlebnis genießen und nicht Fallen ausweichen müssen. Buchen Sie direkt bei unserem lokalen Team: kostenloses Angebot, Fahrer und Guide in einem, keine Zwischenhändler.',
    ctaLabel: 'Kostenloses Angebot anfordern',
    relatedTours: [
      { pageId: 'tour7', label: '7 Tage Sri Lanka Rundreise' },
      { pageId: 'tour8', label: '8 Tage Sri Lanka Privatreise' },
      { pageId: 'tour5', label: '5 Tage Sri Lanka Rundreise' },
      { pageId: 'tours', label: 'Alle privaten Sri Lanka Rundreisen' },
    ],
    relatedDestinations: [
      { pageId: 'destYala', label: 'Yala Nationalpark' },
      { pageId: 'destSigiriya', label: 'Sigiriya Löwenfelsen' },
      { pageId: 'destKandy', label: 'Kandy' },
    ],
    relatedGuides: [
      { pageId: 'guidePrivateDriver', label: 'Privater Fahrer in Sri Lanka' },
      { pageId: 'guideFood', label: 'Sri Lanka Essen und Küche' },
      { pageId: 'guidePacking', label: 'Sri Lanka Packliste' },
      { pageId: 'guideBestTime', label: 'Beste Reisezeit für Sri Lanka' },
    ],
  },

  fr: {
    h1: 'Le Sri Lanka est il sûr ? Conseils pratiques pour voyager sereinement',
    lead: 'Le Sri Lanka est en général une destination sûre et accueillante pour les visiteurs étrangers, avec un faible taux de criminalité violente comparé à beaucoup de pays. Mais comme partout, de bonnes habitudes face à la route, aux arnaques, à la faune et à la santé font la différence entre des vacances fluides et un ennui évitable. Ce guide dit à quoi faire attention, pas ce qu’il faut craindre.',
    heroAlt: 'Voyageurs en sécurité avec un chauffeur guide devant un temple au Sri Lanka',
    sections: [
      {
        title: 'Sécurité générale : à quoi s’attendre vraiment',
        body: 'Les petits vols existent dans les marchés animés, les gares routières et les plages bondées. Gardez téléphone et portefeuille dans les poches avant ou dans un sac en bandoulière, pas accrochés à une chaise de café. La criminalité violente visant les touristes est rare. Les différends concernent plus souvent l’argent, les tarifs de transport ou de faux « guides » sur les sites.\n\nDes manifestations politiques ont lieu de temps en temps à Colombo : évitez les grands rassemblements, suivez l’actualité locale et faites confiance à votre chauffeur guide pour changer de route si besoin. Les Srilankais sont globalement hospitaliers. Demander à votre hôtel ou à votre chauffeur des nouvelles des conditions locales vaut mieux que de se fier à de vieux messages de forum.',
      },
      {
        title: 'Arnaques courantes et comment les éviter',
        body: 'À Sigiriya, à Dambulla et au temple de la Dent, de faux « guides » peuvent prétendre que vous avez besoin d’eux pour entrer ou proposer des détours vers des vendeurs de pierres et d’épices avec une forte pression de commission. Les billets officiels se vendent à des guichets bien visibles : refusez poliment les accompagnateurs non sollicités. Les conducteurs de tuk tuk qui proposent des visites « gratuites » de temples finissent souvent dans des boutiques trop chères.\n\nConsidérez les achats de pierres et d’épices comme des visites facultatives, pas des obligations. Convenez du prix du tuk tuk ou du taxi avant de partir, ou utilisez les applications de transport à Colombo. Votre chauffeur guide privé supprime la plupart de ces frictions lors d’un circuit réservé à l’avance.',
      },
      {
        title: 'Route, tuk tuk et chauffeurs privés',
        body: 'La conduite au Sri Lanka est affirmée selon les standards occidentaux. Routes étroites, bus qui dépassent dans les virages et piétons au bord des routes sont normaux. En tant que passager, bouclez la ceinture quand c’est possible et évitez de conduire de nuit sur des routes de montagne inconnues si vous conduisez vous même.\n\nLa plupart des visiteurs en circuit voyagent avec un chauffeur guide agréé dans un véhicule assuré, ce qui est la façon la plus sûre et la moins stressante de parcourir les distances. Si vous prenez un tuk tuk sur place, choisissez des conducteurs avec un véhicule en bon état et portez vous même un casque sur les routes très fréquentées.',
      },
      {
        title: 'Temples, respect culturel et photographie',
        body: 'Les lieux religieux exigent une tenue décente, un comportement calme et aucun selfie dos à une statue de Bouddha, ce qui est une grave offense culturelle. Les règles de photographie varient : certains sanctuaires intérieurs interdisent totalement les appareils. Demandez avant de photographier des moines ou des fidèles en prière.\n\nRetirez vos chaussures avant d’entrer sur les sols des sanctuaires : les chaussettes aident sur la pierre chaude. Les petits dons sont bienvenus mais jamais obligatoires. Ignorez toute personne qui insiste sur un « droit d’entrée » fixe en plus du guichet officiel.',
      },
      {
        title: 'Faune, parcs nationaux et distance de sécurité',
        body: 'Yala, Udawalawe et Minneriya ne sont pas des zoos. Éléphants, buffles et léopards sont sauvages. Restez dans les jeeps de safari sauf instruction contraire des guides. N’approchez jamais les éléphants à pied, surtout les mâles solitaires ou les troupeaux avec des petits. Nourrir les singes dans les temples et au bord des routes crée un comportement agressif et des risques de morsure.\n\nLes courants marins sur la côte sud peuvent être forts. Respectez les drapeaux locaux et les conseils des maîtres nageurs. Les opérateurs de snorkeling et de plongée doivent être agréés : ne touchez ni le corail ni la vie marine.',
      },
      {
        title: 'Eau, nourriture, urgences et voyageuses seules',
        body: 'Buvez de l’eau en bouteille scellée ou filtrée et évitez l’eau du robinet pour vous brosser les dents en dehors des hôtels de confiance. Mangez des plats fraîchement cuits et épluchez vous même les fruits : consultez notre guide de la cuisine pour les nuances sur la cuisine de rue. Une assurance voyage avec rapatriement médical est fortement recommandée.\n\nNuméros d’urgence : police 119, ambulance 1990, ligne de la police touristique 1912 (l’anglais est souvent disponible). Les voyageuses seules signalent en général peu de problèmes sérieux : utilisez des transports enregistrés la nuit, habillez vous modestement sur les sites religieux et fiez vous à votre instinct dans les zones désertes. Ce sont les mêmes règles pratiques que dans la plupart des pays d’Asie.',
      },
    ],
    faq: [
      {
        q: 'Le Sri Lanka est il sûr pour les touristes en 2026 ?',
        a: 'Oui, sur les itinéraires de vacances habituels : Colombo, le Triangle culturel, les hautes terres et les plages de la côte sud, avec les précautions standard. Restez informé de l’actualité locale, utilisez des transports fiables et gardez vos objets de valeur en sécurité dans la foule.',
      },
      {
        q: 'Quelle est l’arnaque touristique la plus courante au Sri Lanka ?',
        a: 'Les faux « guides » aux grands temples et sites rocheux, ainsi que les détours en tuk tuk vers des boutiques de pierres ou d’épices à commission, sont les nuisances les plus fréquentes. Des billets réservés à l’avance et un chauffeur privé réduisent fortement l’exposition.',
      },
      {
        q: 'Conduire soi même au Sri Lanka est il sûr ?',
        a: 'C’est légal mais exigeant : la circulation est chaotique et la signalisation limitée en dehors des routes principales. La plupart des visiteurs préfèrent un chauffeur guide agréé qui connaît l’état des routes et gère le stationnement sur les sites très fréquentés.',
      },
      {
        q: 'Les safaris à Yala sont ils sûrs ?',
        a: 'Oui, quand vous restez dans des jeeps agréées avec des guides de parc agréés et que vous respectez les distances autour des éléphants et des autres animaux. Ne descendez jamais du véhicule dans le parc sauf autorisation explicite.',
      },
      {
        q: 'Voyager au Sri Lanka depuis l’Europe est il sûr ?',
        a: 'Oui, sur les itinéraires de vacances habituels, avec des transports fiables, des objets de valeur en sécurité dans la foule et le respect des usages dans les temples. Consultez les conseils aux voyageurs du ministère de l’Europe et des Affaires étrangères (France Diplomatie) avant de partir. Un chauffeur guide privé agréé est la façon dont la plupart des visiteurs se déplacent.',
      },
      {
        q: 'Le Sri Lanka est il sûr pour les touristes en ce moment ?',
        a: 'Sur les itinéraires de vacances standard, il est généralement sûr avec un chauffeur privé et des précautions normales. Consultez les conseils actuels de votre gouvernement avant de réserver.',
      },
      {
        q: 'Quels numéros d’urgence enregistrer au Sri Lanka ?',
        a: 'Enregistrez le 119 pour la police, le 1990 pour les ambulances et le 1912 pour la police touristique. Gardez aussi dans votre téléphone le contact de votre ambassade et la ligne d’urgence de votre assurance voyage.',
      },
      {
        q: 'Comment réserver directement un circuit privé sûr au Sri Lanka ?',
        a: 'Envoyez vos dates et votre itinéraire. Notre équipe locale fournit un chauffeur guide expérimenté et envoie un devis gratuit. Vous réservez en direct avec nous, et notre équipe reste joignable sur WhatsApp pendant tout le voyage.',
      },
    ],
    ctaTitle: 'Voyagez avec un chauffeur guide local de confiance',
    ctaBody: 'Nos circuits privés assurés vous associent à des chauffeurs guides agréés qui gèrent la navigation, la logistique des sites et des déjeuners vérifiés : vous vous concentrez sur l’expérience, pas sur les pièges à éviter. Réservez en direct avec notre équipe locale : devis gratuit, chauffeur guide anglophone, sans intermédiaire.',
    ctaLabel: 'Demander un devis gratuit',
    relatedTours: [
      { pageId: 'tour7', label: 'Circuit de 7 jours au Sri Lanka' },
      { pageId: 'tour8', label: 'Circuit privé de 8 jours au Sri Lanka' },
      { pageId: 'tour5', label: 'Circuit de 5 jours au Sri Lanka' },
      { pageId: 'tours', label: 'Tous nos circuits privés au Sri Lanka' },
    ],
    relatedDestinations: [
      { pageId: 'destYala', label: 'Parc national de Yala' },
      { pageId: 'destSigiriya', label: 'Sigiriya, le rocher du Lion' },
      { pageId: 'destKandy', label: 'Kandy' },
    ],
    relatedGuides: [
      { pageId: 'guidePrivateDriver', label: 'Chauffeur privé au Sri Lanka' },
      { pageId: 'guideFood', label: 'Cuisine du Sri Lanka' },
      { pageId: 'guidePacking', label: 'Que mettre dans sa valise pour le Sri Lanka' },
      { pageId: 'guideBestTime', label: 'Quand partir au Sri Lanka' },
    ],
  },

  it: {
    h1: 'Lo Sri Lanka è sicuro? Consigli pratici per viaggiare con fiducia',
    lead: 'Lo Sri Lanka è in genere una destinazione sicura e accogliente per i visitatori stranieri, con un basso tasso di criminalità violenta rispetto a molti paesi. Ma come ovunque, buone abitudini su strada, truffe, fauna e salute fanno la differenza tra una vacanza serena e un fastidio evitabile. Questa guida dice a cosa fare attenzione, non cosa temere.',
    heroAlt: 'Viaggiatori al sicuro con un autista guida davanti a un tempio in Sri Lanka',
    sections: [
      {
        title: 'Sicurezza generale: cosa aspettarsi davvero',
        body: 'I furti di poco conto esistono nei mercati affollati, nelle stazioni degli autobus e sulle spiagge piene. Tenete telefono e portafoglio nelle tasche anteriori o in una borsa a tracolla, non appesi a una sedia di un caffè. La criminalità violenta contro i turisti è rara. Le dispute riguardano più spesso denaro, tariffe di trasporto o falsi “guide” nei siti.\n\nA Colombo si tengono ogni tanto manifestazioni politiche: evitate i grandi assembramenti, seguite le notizie locali e fidatevi del vostro autista guida se serve cambiare strada. Gli abitanti dello Sri Lanka sono in generale ospitali. Chiedere al vostro hotel o all’autista le condizioni locali vale più che affidarsi a vecchi messaggi di forum.',
      },
      {
        title: 'Truffe comuni e come evitarle',
        body: 'A Sigiriya, Dambulla e al Tempio del Dente, falsi “guide” possono sostenere che servono per entrare o proporre deviazioni verso negozi di gemme e spezie con forte pressione di commissione. I biglietti ufficiali si vendono a biglietterie ben visibili: rifiutate con gentilezza gli accompagnatori non richiesti. I conducenti di tuk tuk che offrono visite “gratuite” ai templi finiscono spesso in negozi troppo cari.\n\nConsiderate gli acquisti di gemme e spezie come visite facoltative, non obblighi. Concordate la tariffa di tuk tuk e taxi prima di partire, oppure usate le app di trasporto a Colombo. Il vostro autista guida privato elimina la maggior parte di questi attriti in un tour prenotato in anticipo.',
      },
      {
        title: 'Strada, tuk tuk e autisti privati',
        body: 'La guida in Sri Lanka è assertiva per gli standard occidentali. Strade strette, autobus che sorpassano in curva e pedoni ai margini delle strade sono normali. Da passeggero, allacciate le cinture quando ci sono ed evitate di guidare di notte su strade di montagna sconosciute se guidate da soli.\n\nLa maggior parte dei visitatori in tour viaggia con un autista guida con licenza su un veicolo assicurato, il modo più sicuro e meno stressante di coprire le distanze. Se usate i tuk tuk sul posto, scegliete conducenti con veicoli in buone condizioni e indossate voi stessi un casco sulle strade trafficate.',
      },
      {
        title: 'Templi, rispetto culturale e fotografia',
        body: 'I luoghi religiosi richiedono abiti decorosi, comportamento tranquillo e nessun selfie dando le spalle alle statue del Buddha, che è una grave offesa culturale. Le regole fotografiche variano: alcuni santuari interni vietano del tutto le macchine fotografiche. Chiedete prima di fotografare monaci o fedeli in preghiera.\n\nTogliete le scarpe prima di entrare sui pavimenti dei santuari: i calzini aiutano sulla pietra calda. Le piccole offerte sono benvenute ma mai obbligatorie. Ignorate chiunque insista su una “tariffa d’ingresso” fissa oltre alla biglietteria ufficiale.',
      },
      {
        title: 'Fauna, parchi nazionali e distanza di sicurezza',
        body: 'Yala, Udawalawe e Minneriya non sono zoo. Elefanti, bufali e leopardi sono selvatici. Restate nelle jeep da safari salvo diversa indicazione delle guide. Non avvicinate mai gli elefanti a piedi, soprattutto maschi solitari o branchi con i cuccioli. Dare da mangiare alle scimmie nei templi e lungo le strade crea comportamenti aggressivi e rischio di morsi.\n\nLe correnti marine sulla costa sud possono essere forti. Rispettate le bandiere locali e i consigli dei bagnini. Gli operatori di snorkeling e immersioni devono avere licenza: non toccate corallo né vita marina.',
      },
      {
        title: 'Acqua, cibo, emergenze e donne che viaggiano da sole',
        body: 'Bevete acqua in bottiglia sigillata o filtrata ed evitate l’acqua del rubinetto per lavarvi i denti fuori dagli hotel affidabili. Mangiate piatti appena cucinati e sbucciate voi la frutta: leggete la nostra guida alla cucina per le sfumature sul cibo di strada. Un’assicurazione di viaggio con rimpatrio sanitario è fortemente consigliata.\n\nNumeri di emergenza: polizia 119, ambulanza 1990, linea della polizia turistica 1912 (spesso è disponibile l’inglese). Le donne che viaggiano da sole riferiscono in genere pochi problemi seri: usate trasporti registrati di notte, vestitevi con decoro nei luoghi religiosi e fidatevi dell’istinto nelle zone deserte. Sono le stesse regole pratiche della maggior parte dell’Asia.',
      },
    ],
    faq: [
      {
        q: 'Lo Sri Lanka è sicuro per i turisti nel 2026?',
        a: 'Sì, sugli itinerari di vacanza tipici: Colombo, il Triangolo Culturale, gli altopiani e le spiagge della costa sud, con le normali precauzioni. Restate informati sulle notizie locali, usate trasporti affidabili e tenete al sicuro gli oggetti di valore tra la folla.',
      },
      {
        q: 'Qual è la truffa turistica più comune in Sri Lanka?',
        a: 'I falsi “guide” nei grandi templi e siti rocciosi, più le deviazioni in tuk tuk verso negozi di gemme o spezie a commissione, sono i fastidi più frequenti. Biglietti prenotati in anticipo e un autista privato riducono molto l’esposizione.',
      },
      {
        q: 'È sicuro guidare da soli in Sri Lanka?',
        a: 'È legale ma impegnativo: il traffico è caotico e la segnaletica limitata fuori dalle strade principali. La maggior parte dei visitatori preferisce un autista guida con licenza che conosce le condizioni stradali e gestisce il parcheggio nei siti affollati.',
      },
      {
        q: 'I safari a Yala sono sicuri?',
        a: 'Sì, quando restate in jeep approvate con guide di parco con licenza e rispettate le distanze attorno agli elefanti e agli altri animali. Non scendete mai dal veicolo nel parco salvo esplicita autorizzazione.',
      },
      {
        q: 'Viaggiare in Sri Lanka dall’Europa è sicuro?',
        a: 'Sì, sugli itinerari di vacanza tipici, con trasporti affidabili, oggetti di valore al sicuro tra la folla e rispetto delle regole nei templi. Consultate le indicazioni attuali del sito Viaggiare Sicuri della Farnesina prima di partire. Un autista guida privato con licenza è il modo in cui si muove la maggior parte dei visitatori.',
      },
      {
        q: 'Lo Sri Lanka è sicuro per i turisti in questo momento?',
        a: 'Sugli itinerari di vacanza standard è in genere sicuro con un autista privato e le normali precauzioni. Controllate le indicazioni attuali del vostro governo prima di prenotare.',
      },
      {
        q: 'Quali numeri di emergenza salvare in Sri Lanka?',
        a: 'Salvate il 119 per la polizia, il 1990 per le ambulanze e il 1912 per la polizia turistica. Tenete nel telefono anche il contatto della vostra ambasciata e la linea di emergenza dell’assicurazione di viaggio.',
      },
      {
        q: 'Come prenoto direttamente un tour privato sicuro in Sri Lanka?',
        a: 'Inviateci date e percorso. Il nostro team locale fornisce un autista guida esperto e invia un preventivo gratuito. Prenotate direttamente con noi e il nostro team resta raggiungibile su WhatsApp per tutto il viaggio.',
      },
    ],
    ctaTitle: 'Viaggiate con un autista guida locale di fiducia',
    ctaBody: 'I nostri tour privati assicurati vi affiancano autisti guida con licenza che gestiscono navigazione, logistica dei siti e pranzi verificati: voi pensate all’esperienza, non alle trappole da evitare. Prenotate direttamente con il nostro team locale: preventivo gratuito, autista guida che parla inglese, nessun intermediario.',
    ctaLabel: 'Richiedi un preventivo gratuito',
    relatedTours: [
      { pageId: 'tour7', label: 'Tour di 7 giorni in Sri Lanka' },
      { pageId: 'tour8', label: 'Tour privato di 8 giorni in Sri Lanka' },
      { pageId: 'tour5', label: 'Tour di 5 giorni in Sri Lanka' },
      { pageId: 'tours', label: 'Tutti i tour privati in Sri Lanka' },
    ],
    relatedDestinations: [
      { pageId: 'destYala', label: 'Parco nazionale di Yala' },
      { pageId: 'destSigiriya', label: 'Sigiriya, la Roccia del Leone' },
      { pageId: 'destKandy', label: 'Kandy' },
    ],
    relatedGuides: [
      { pageId: 'guidePrivateDriver', label: 'Autista privato in Sri Lanka' },
      { pageId: 'guideFood', label: 'Cucina dello Sri Lanka' },
      { pageId: 'guidePacking', label: 'Cosa mettere in valigia per lo Sri Lanka' },
      { pageId: 'guideBestTime', label: 'Quando andare in Sri Lanka' },
    ],
  },

  es: {
    h1: '¿Es seguro Sri Lanka? Consejos prácticos para viajar con confianza',
    lead: 'Sri Lanka es en general un destino seguro y acogedor para los visitantes extranjeros, con una tasa baja de delincuencia violenta en comparación con muchos países. Pero, como en todas partes, los buenos hábitos en carretera, las estafas, la fauna y la salud marcan la diferencia entre unas vacaciones serenas y una molestia evitable. Esta guía te dice a qué prestar atención, no qué temer.',
    heroAlt: 'Viajeros seguros con un conductor guía frente a un templo en Sri Lanka',
    sections: [
      {
        title: 'Seguridad general: qué esperar de verdad',
        body: 'Los hurtos menores existen en los mercados abarrotados, las estaciones de autobús y las playas llenas. Lleva el teléfono y la cartera en los bolsillos delanteros o en un bolso cruzado, no colgados de una silla de cafetería. La delincuencia violenta contra turistas es rara. Las disputas suelen ser por dinero, tarifas de transporte o falsos «guías» en los sitios.\n\nEn Colombo se celebran de vez en cuando manifestaciones políticas: evita las grandes concentraciones, sigue las noticias locales y confía en tu conductor guía si hay que cambiar de ruta. Los habitantes de Sri Lanka son en general hospitalarios. Preguntar a tu hotel o a tu conductor por las condiciones locales vale más que fiarse de viejos mensajes de foros.',
      },
      {
        title: 'Estafas comunes y cómo evitarlas',
        body: 'En Sigiriya, Dambulla y el Templo del Diente, falsos «guías» pueden afirmar que hacen falta para entrar o proponer desvíos a tiendas de gemas y especias con fuerte presión de comisión. Las entradas oficiales se venden en taquillas bien visibles: rechaza con amabilidad a los acompañantes no solicitados. Los conductores de tuk tuk que ofrecen visitas «gratuitas» a templos acaban a menudo en tiendas demasiado caras.\n\nConsidera las compras de gemas y especias como visitas opcionales, no obligaciones. Acuerda la tarifa del tuk tuk y del taxi antes de salir, o usa las apps de transporte en Colombo. Tu conductor guía privado elimina la mayor parte de estas fricciones en un tour reservado con antelación.',
      },
      {
        title: 'Carretera, tuk tuks y conductores privados',
        body: 'Conducir en Sri Lanka es asertivo según los estándares occidentales. Carreteras estrechas, autobuses que adelantan en las curvas y peatones en los bordes de la carretera son normales. Como pasajero, abróchate el cinturón cuando haya y evita conducir de noche por carreteras de montaña desconocidas si vas por tu cuenta.\n\nLa mayoría de los visitantes en tour viaja con un conductor guía con licencia en un vehículo asegurado, la forma más segura y menos estresante de cubrir las distancias. Si usas tuk tuks allí, elige conductores con vehículos en buen estado y ponte tú mismo un casco en las carreteras concurridas.',
      },
      {
        title: 'Templos, respeto cultural y fotografía',
        body: 'Los lugares religiosos exigen ropa decorosa, comportamiento tranquilo y ningún selfie dando la espalda a las estatuas de Buda, lo que es una grave ofensa cultural. Las reglas de fotografía varían: algunos santuarios interiores prohíben del todo las cámaras. Pregunta antes de fotografiar a monjes o a fieles rezando.\n\nQuítate los zapatos antes de entrar en los suelos de los santuarios: los calcetines ayudan sobre la piedra caliente. Las pequeñas ofrendas son bienvenidas pero nunca obligatorias. Ignora a cualquiera que insista en una «tarifa de entrada» fija además de la taquilla oficial.',
      },
      {
        title: 'Fauna, parques nacionales y distancia de seguridad',
        body: 'Yala, Udawalawe y Minneriya no son zoos. Elefantes, búfalos y leopardos son salvajes. Permanece en los jeeps de safari salvo indicación contraria de los guías. No te acerques nunca a los elefantes a pie, sobre todo a machos solitarios o a manadas con crías. Dar de comer a los monos en los templos y junto a las carreteras crea comportamientos agresivos y riesgo de mordiscos.\n\nLas corrientes marinas en la costa sur pueden ser fuertes. Respeta las banderas locales y los consejos de los socorristas. Los operadores de snorkel y buceo deben tener licencia: no toques el coral ni la vida marina.',
      },
      {
        title: 'Agua, comida, emergencias y mujeres que viajan solas',
        body: 'Bebe agua embotellada sellada o filtrada y evita el agua del grifo para lavarte los dientes fuera de los hoteles fiables. Come platos recién cocinados y pela tú la fruta: lee nuestra guía de gastronomía para los matices sobre la comida callejera. Un seguro de viaje con repatriación sanitaria es muy recomendable.\n\nNúmeros de emergencia: policía 119, ambulancia 1990, línea de la policía turística 1912 (a menudo hay inglés disponible). Las mujeres que viajan solas suelen informar de pocos problemas serios: usa transporte registrado de noche, vístete con decoro en los lugares religiosos y confía en tu instinto en las zonas desiertas. Son las mismas reglas prácticas de la mayor parte de Asia.',
      },
    ],
    faq: [
      {
        q: '¿Es seguro Sri Lanka para los turistas en 2026?',
        a: 'Sí, en los itinerarios de vacaciones típicos: Colombo, el Triángulo Cultural, las tierras altas y las playas de la costa sur, con las precauciones normales. Mantente informado de las noticias locales, usa transporte fiable y guarda a buen recaudo los objetos de valor entre la multitud.',
      },
      {
        q: '¿Cuál es la estafa turística más común en Sri Lanka?',
        a: 'Los falsos «guías» en los grandes templos y sitios rocosos, más los desvíos en tuk tuk a tiendas de gemas o especias con comisión, son las molestias más frecuentes. Las entradas reservadas con antelación y un conductor privado reducen mucho la exposición.',
      },
      {
        q: '¿Es seguro conducir uno mismo en Sri Lanka?',
        a: 'Es legal pero exigente: el tráfico es caótico y la señalización es limitada fuera de las carreteras principales. La mayoría de los visitantes prefiere un conductor guía con licencia que conoce el estado de las carreteras y gestiona el aparcamiento en los sitios concurridos.',
      },
      {
        q: '¿Son seguros los safaris en Yala?',
        a: 'Sí, cuando permaneces en jeeps aprobados con guías de parque con licencia y respetas las distancias alrededor de los elefantes y otros animales. No bajes nunca del vehículo dentro del parque salvo autorización expresa.',
      },
      {
        q: '¿Es seguro viajar a Sri Lanka desde España?',
        a: 'Sí, en los itinerarios de vacaciones típicos, con transporte fiable, objetos de valor a buen recaudo entre la multitud y respeto de las normas en los templos. Consulta las recomendaciones de viaje vigentes del Ministerio de Asuntos Exteriores de España (o de la cancillería de tu país) antes de salir. Un conductor guía privado con licencia es la forma en que se mueve la mayoría de los visitantes.',
      },
      {
        q: '¿Es seguro Sri Lanka para los turistas ahora mismo?',
        a: 'En los itinerarios de vacaciones estándar suele ser seguro con un conductor privado y las precauciones normales. Revisa las recomendaciones vigentes de tu gobierno antes de reservar.',
      },
      {
        q: '¿Qué números de emergencia guardar en Sri Lanka?',
        a: 'Guarda el 119 para la policía, el 1990 para las ambulancias y el 1912 para la policía turística. Guarda también en el teléfono el contacto de tu embajada y la línea de emergencia del seguro de viaje.',
      },
      {
        q: '¿Cómo reservo directamente un tour privado seguro por Sri Lanka?',
        a: 'Envíanos fechas y ruta. Nuestro equipo local aporta un conductor guía con experiencia y envía un presupuesto gratuito. Reservas directamente con nosotros y nuestro equipo sigue localizable por WhatsApp durante todo el viaje.',
      },
    ],
    ctaTitle: 'Viaja con un conductor guía local de confianza',
    ctaBody: 'Nuestros tours privados asegurados te ofrecen conductores guía con licencia que gestionan la navegación, la logística de los sitios y las comidas verificadas: tú piensas en la experiencia, no en las trampas que evitar. Reserva directamente con nuestro equipo local: presupuesto gratuito, conductor guía que habla inglés, sin intermediarios.',
    ctaLabel: 'Solicita un presupuesto gratuito',
    relatedTours: [
      { pageId: 'tour7', label: 'Tour de 7 días por Sri Lanka' },
      { pageId: 'tour8', label: 'Tour privado de 8 días por Sri Lanka' },
      { pageId: 'tour5', label: 'Tour de 5 días por Sri Lanka' },
      { pageId: 'tours', label: 'Todos los tours privados por Sri Lanka' },
    ],
    relatedDestinations: [
      { pageId: 'destYala', label: 'Parque nacional de Yala' },
      { pageId: 'destSigiriya', label: 'Sigiriya, la Roca del León' },
      { pageId: 'destKandy', label: 'Kandy' },
    ],
    relatedGuides: [
      { pageId: 'guidePrivateDriver', label: 'Conductor privado en Sri Lanka' },
      { pageId: 'guideFood', label: 'Gastronomía de Sri Lanka' },
      { pageId: 'guidePacking', label: 'Qué llevar en la maleta a Sri Lanka' },
      { pageId: 'guideBestTime', label: 'Cuándo viajar a Sri Lanka' },
    ],
  },

  pl: {
    h1: 'Czy Sri Lanka jest bezpieczna? Praktyczne wskazówki na pewną podróż',
    lead: 'Sri Lanka jest na ogół bezpiecznym i gościnnym kierunkiem dla zagranicznych odwiedzających, z niskim wskaźnikiem przestępczości z użyciem przemocy w porównaniu z wieloma krajami. Ale jak wszędzie, dobre nawyki na drodze, oszustwa, dzika przyroda i zdrowie decydują o różnicy między spokojnymi wakacjami a możliwą do uniknięcia uciążliwością. Ten przewodnik mówi, na co uważać, a nie czego się bać.',
    heroAlt: 'Bezpieczni podróżni z kierowcą przewodnikiem przed świątynią na Sri Lance',
    sections: [
      {
        title: 'Bezpieczeństwo ogólne: czego naprawdę się spodziewać',
        body: 'Drobne kradzieże zdarzają się na zatłoczonych targach, dworcach autobusowych i pełnych plażach. Trzymaj telefon i portfel w przednich kieszeniach lub w torbie na skos, a nie zawieszone na krześle w kawiarni. Przestępczość z użyciem przemocy wobec turystów jest rzadka. Spory dotyczą częściej pieniędzy, stawek za transport lub fałszywych „przewodników” przy zabytkach.\n\nW Kolombo od czasu do czasu odbywają się demonstracje polityczne: unikaj dużych zgromadzeń, śledź lokalne wiadomości i zaufaj kierowcy przewodnikowi, jeśli trzeba zmienić trasę. Mieszkańcy Sri Lanki są na ogół gościnni. Zapytanie hotelu lub kierowcy o lokalne warunki jest warte więcej niż poleganie na starych wpisach z forów.',
      },
      {
        title: 'Typowe oszustwa i jak ich unikać',
        body: 'W Sigiriyi, Dambulli i przy Świątyni Zęba fałszywi „przewodnicy” mogą twierdzić, że są potrzebni do wejścia, albo proponować objazdy do sklepów z kamieniami i przyprawami z silną presją prowizji. Oficjalne bilety sprzedaje się w dobrze widocznych kasach: grzecznie odmawiaj niezamówionych towarzyszy. Kierowcy tuk tuków oferujący „darmowe” zwiedzanie świątyń często kończą w zbyt drogich sklepach.\n\nTraktuj zakupy kamieni i przypraw jako opcjonalne wizyty, a nie obowiązek. Uzgodnij stawkę tuk tuka i taksówki przed odjazdem albo korzystaj z aplikacji transportowych w Kolombo. Prywatny kierowca przewodnik eliminuje większość tych tarć na wycieczce zarezerwowanej z wyprzedzeniem.',
      },
      {
        title: 'Droga, tuk tuki i prywatni kierowcy',
        body: 'Jazda na Sri Lance jest asertywna według zachodnich standardów. Wąskie drogi, autobusy wyprzedzające w zakrętach i piesi na poboczach są normą. Jako pasażer zapinaj pasy, gdy są, i unikaj jazdy nocą po nieznanych górskich drogach, jeśli jedziesz sam.\n\nWiększość odwiedzających na wycieczce podróżuje z licencjonowanym kierowcą przewodnikiem w ubezpieczonym pojeździe, najbezpieczniejszym i najmniej stresującym sposobem pokonywania dystansów. Jeśli korzystasz z tuk tuków na miejscu, wybieraj kierowców z pojazdami w dobrym stanie i sam noś kask na ruchliwych drogach.',
      },
      {
        title: 'Świątynie, szacunek kulturowy i fotografia',
        body: 'Miejsca kultu wymagają skromnego ubioru, cichego zachowania i zakazu selfie tyłem do posągów Buddy, co jest poważnym wykroczeniem kulturowym. Zasady fotografowania się różnią: niektóre wewnętrzne sanktuaria całkowicie zakazują aparatów. Zapytaj, zanim sfotografujesz mnichów lub modlących się wiernych.\n\nZdejmij buty przed wejściem na posadzki sanktuariów: skarpetki pomagają na rozgrzanym kamieniu. Małe ofiary są mile widziane, ale nigdy obowiązkowe. Ignoruj każdego, kto upiera się przy stałej „opłacie wstępu” poza oficjalną kasą.',
      },
      {
        title: 'Dzika przyroda, parki narodowe i bezpieczna odległość',
        body: 'Yala, Udawalawe i Minneriya to nie zoo. Słonie, bawoły i lamparty są dzikie. Zostań w jeepach safari, chyba że przewodnicy powiedzą inaczej. Nigdy nie zbliżaj się pieszo do słoni, szczególnie samotnych samców lub stad z młodymi. Karmienie małp w świątyniach i przy drogach wywołuje agresywne zachowania i ryzyko ugryzień.\n\nPrądy morskie na południowym wybrzeżu mogą być silne. Przestrzegaj lokalnych flag i rad ratowników. Operatorzy snorkelingu i nurkowania muszą mieć licencję: nie dotykaj koralowców ani życia morskiego.',
      },
      {
        title: 'Woda, jedzenie, sytuacje awaryjne i kobiety podróżujące samotnie',
        body: 'Pij zapieczętowaną lub filtrowaną wodę butelkowaną i unikaj wody z kranu do mycia zębów poza sprawdzonymi hotelami. Jedz świeżo przygotowane dania i obieraj owoce samodzielnie: przeczytaj nasz przewodnik po kuchni, by poznać niuanse dotyczące jedzenia ulicznego. Ubezpieczenie podróżne z repatriacją medyczną jest zdecydowanie zalecane.\n\nNumery alarmowe: policja 119, pogotowie 1990, linia policji turystycznej 1912 (często dostępny jest angielski). Kobiety podróżujące samotnie zgłaszają zwykle niewiele poważnych problemów: korzystaj z zarejestrowanego transportu nocą, ubieraj się skromnie w miejscach kultu i ufaj instynktowi w pustych miejscach. To te same praktyczne zasady co w większości Azji.',
      },
    ],
    faq: [
      {
        q: 'Czy Sri Lanka jest bezpieczna dla turystów w 2026 roku?',
        a: 'Tak, na typowych trasach wakacyjnych: Kolombo, Trójkąt Kulturowy, wyżyny i plaże południowego wybrzeża, przy zwykłych środkach ostrożności. Bądź na bieżąco z lokalnymi wiadomościami, korzystaj z rzetelnego transportu i pilnuj kosztowności w tłumie.',
      },
      {
        q: 'Jakie jest najczęstsze oszustwo turystyczne na Sri Lance?',
        a: 'Fałszywi „przewodnicy” przy dużych świątyniach i skalnych miejscach oraz objazdy tuk tukiem do sklepów z kamieniami lub przyprawami z prowizją to najczęstsze uciążliwości. Bilety zarezerwowane z wyprzedzeniem i prywatny kierowca bardzo zmniejszają ekspozycję.',
      },
      {
        q: 'Czy samodzielna jazda na Sri Lance jest bezpieczna?',
        a: 'Jest legalna, ale wymagająca: ruch jest chaotyczny, a oznakowanie ograniczone poza głównymi drogami. Większość odwiedzających woli licencjonowanego kierowcę przewodnika, który zna stan dróg i zajmuje się parkowaniem w zatłoczonych miejscach.',
      },
      {
        q: 'Czy safari w Yali jest bezpieczne?',
        a: 'Tak, gdy zostajesz w zatwierdzonych jeepach z licencjonowanymi przewodnikami parkowymi i zachowujesz dystans wobec słoni i innych zwierząt. Nigdy nie wysiadaj z pojazdu w parku bez wyraźnej zgody.',
      },
      {
        q: 'Czy podróż na Sri Lankę z Polski jest bezpieczna?',
        a: 'Tak, na typowych trasach wakacyjnych, z rzetelnym transportem, kosztownościami zabezpieczonymi w tłumie i przestrzeganiem zasad w świątyniach. Przed wyjazdem sprawdź aktualne zalecenia polskiego Ministerstwa Spraw Zagranicznych dla podróżujących. Licencjonowany prywatny kierowca przewodnik to sposób, w jaki porusza się większość odwiedzających.',
      },
      {
        q: 'Czy Sri Lanka jest teraz bezpieczna dla turystów?',
        a: 'Na standardowych trasach wakacyjnych jest zwykle bezpieczna z prywatnym kierowcą i zwykłymi środkami ostrożności. Sprawdź aktualne zalecenia swojego rządu przed rezerwacją.',
      },
      {
        q: 'Jakie numery alarmowe zapisać na Sri Lance?',
        a: 'Zapisz 119 dla policji, 1990 dla pogotowia i 1912 dla policji turystycznej. Miej w telefonie także kontakt do ambasady i linię alarmową ubezpieczenia podróżnego.',
      },
      {
        q: 'Jak bezpośrednio zarezerwować bezpieczną prywatną wycieczkę po Sri Lance?',
        a: 'Wyślij nam terminy i trasę. Nasz lokalny zespół zapewnia doświadczonego kierowcę przewodnika i wysyła bezpłatną wycenę. Rezerwujesz bezpośrednio u nas, a nasz zespół pozostaje dostępny przez WhatsApp przez całą podróż.',
      },
    ],
    ctaTitle: 'Podróżuj z zaufanym lokalnym kierowcą przewodnikiem',
    ctaBody: 'Nasze ubezpieczone prywatne wycieczki dają Ci licencjonowanych kierowców przewodników, którzy zajmują się nawigacją, logistyką miejsc i sprawdzonymi lunchami: Ty myślisz o doświadczeniu, a nie o pułapkach do ominięcia. Rezerwuj bezpośrednio u naszego lokalnego zespołu: bezpłatna wycena, kierowca przewodnik mówiący po angielsku, bez pośredników.',
    ctaLabel: 'Poproś o bezpłatną wycenę',
    relatedTours: [
      { pageId: 'tour7', label: 'Wycieczka 7 dni po Sri Lance' },
      { pageId: 'tour8', label: 'Prywatna wycieczka 8 dni po Sri Lance' },
      { pageId: 'tour5', label: 'Wycieczka 5 dni po Sri Lance' },
      { pageId: 'tours', label: 'Wszystkie prywatne wycieczki po Sri Lance' },
    ],
    relatedDestinations: [
      { pageId: 'destYala', label: 'Park Narodowy Yala' },
      { pageId: 'destSigiriya', label: 'Sigiriya, Lwia Skała' },
      { pageId: 'destKandy', label: 'Kandy' },
    ],
    relatedGuides: [
      { pageId: 'guidePrivateDriver', label: 'Prywatny kierowca na Sri Lance' },
      { pageId: 'guideFood', label: 'Kuchnia Sri Lanki' },
      { pageId: 'guidePacking', label: 'Co spakować na Sri Lankę' },
      { pageId: 'guideBestTime', label: 'Kiedy jechać na Sri Lankę' },
    ],
  },

  ru: {
    h1: 'Безопасна ли Шри Ланка? Практические советы для уверенной поездки',
    lead: 'Шри Ланка в целом безопасное и гостеприимное направление для иностранных гостей, с низким уровнем насильственной преступности по сравнению со многими странами. Но, как везде, хорошие привычки на дороге, мошенничество, дикая природа и здоровье определяют разницу между спокойным отпуском и избегаемыми неприятностями. Это руководство говорит, на что обращать внимание, а не чего бояться.',
    heroAlt: 'Безопасные путешественники с водителем гидом перед храмом на Шри Ланке',
    sections: [
      {
        title: 'Общая безопасность: чего на самом деле ожидать',
        body: 'Мелкие кражи случаются на людных рынках, автовокзалах и переполненных пляжах. Держите телефон и кошелёк в передних карманах или в сумке через плечо, а не вешайте на спинку стула в кафе. Насильственная преступность в отношении туристов редка. Споры чаще касаются денег, тарифов на транспорт или ложных «гидов» у достопримечательностей.\n\nВ Коломбо время от времени проходят политические демонстрации: избегайте больших скоплений, следите за местными новостями и доверяйте водителю гиду, если нужно сменить маршрут. Жители Шри Ланки в целом гостеприимны. Вопрос отелю или водителю о местных условиях стоит больше, чем опора на старые записи на форумах.',
      },
      {
        title: 'Типичное мошенничество и как его избежать',
        body: 'В Сигирии, Дамбулле и у храма Зуба ложные «гиды» могут утверждать, что без них не пройти, или предлагать заезды в магазины камней и специй с сильным давлением комиссий. Официальные билеты продают в хорошо заметных кассах: вежливо отказывайтесь от непрошеных спутников. Водители тук туков, предлагающие «бесплатный» осмотр храмов, часто заканчивают в слишком дорогих магазинах.\n\nСчитайте покупки камней и специй необязательными визитами, а не обязанностью. Договаривайтесь о цене тук тука и такси до отъезда или пользуйтесь приложениями для вызова в Коломбо. Частный водитель гид устраняет большую часть этих трений в заранее забронированном туре.',
      },
      {
        title: 'Дорога, тук туки и частные водители',
        body: 'Езда на Шри Ланке по западным меркам напористая. Узкие дороги, автобусы, обгоняющие на поворотах, и пешеходы на обочинах это норма. Как пассажир пристёгивайтесь, когда есть ремни, и избегайте поездок ночью по незнакомым горным дорогам, если вы за рулём сами.\n\nБольшинство гостей в туре ездят с лицензированным водителем гидом в застрахованном автомобиле: это самый безопасный и наименее стрессовый способ преодолевать расстояния. Если вы пользуетесь тук туками на месте, выбирайте водителей с исправными машинами и сами надевайте шлем на оживлённых дорогах.',
      },
      {
        title: 'Храмы, культурное уважение и фотография',
        body: 'Места поклонения требуют скромной одежды, тихого поведения и запрета на селфи спиной к статуям Будды, что является серьёзным культурным нарушением. Правила фотографирования различаются: в некоторых внутренних святилищах камеры запрещены полностью. Спросите, прежде чем фотографировать монахов или молящихся.\n\nСнимайте обувь перед входом на полы святилищ: носки помогают на раскалённом камне. Небольшие подношения приветствуются, но никогда не обязательны. Игнорируйте любого, кто настаивает на постоянном «входном сборе» вне официальной кассы.',
      },
      {
        title: 'Дикая природа, национальные парки и безопасная дистанция',
        body: 'Яла, Удавалаве и Миннерия это не зоопарки. Слоны, буйволы и леопарды дикие. Оставайтесь в джипах сафари, если гиды не скажут иначе. Никогда не приближайтесь пешком к слонам, особенно к одиноким самцам или стадам с детёнышами. Кормление обезьян в храмах и у дорог вызывает агрессивное поведение и риск укусов.\n\nМорские течения на южном побережье могут быть сильными. Соблюдайте местные флаги и советы спасателей. Операторы снорклинга и дайвинга должны иметь лицензию: не трогайте кораллы и морскую жизнь.',
      },
      {
        title: 'Вода, еда, экстренные ситуации и женщины, путешествующие в одиночку',
        body: 'Пейте запечатанную или фильтрованную бутилированную воду и избегайте воды из под крана для чистки зубов вне проверенных отелей. Ешьте свежеприготовленные блюда и чистите фрукты сами: прочитайте наше руководство по кухне, чтобы узнать нюансы уличной еды. Туристическая страховка с медицинской репатриацией настоятельно рекомендуется.\n\nЭкстренные номера: полиция 119, скорая помощь 1990, линия туристической полиции 1912 (часто доступен английский). Женщины, путешествующие в одиночку, обычно сообщают о немногих серьёзных проблемах: пользуйтесь зарегистрированным транспортом ночью, одевайтесь скромно в местах поклонения и доверяйте интуиции в безлюдных местах. Это те же практические правила, что и в большей части Азии.',
      },
    ],
    faq: [
      {
        q: 'Безопасна ли Шри Ланка для туристов в 2026 году?',
        a: 'Да, на типичных отпускных маршрутах: Коломбо, Культурный треугольник, нагорье и пляжи южного побережья, при обычных мерах предосторожности. Следите за местными новостями, пользуйтесь надёжным транспортом и берегите ценности в толпе.',
      },
      {
        q: 'Какое самое частое туристическое мошенничество на Шри Ланке?',
        a: 'Ложные «гиды» у крупных храмов и скальных объектов и заезды на тук туке в магазины камней или специй с комиссией это самые частые неприятности. Заранее забронированные билеты и частный водитель сильно уменьшают риск.',
      },
      {
        q: 'Безопасно ли самостоятельно водить на Шри Ланке?',
        a: 'Это законно, но непросто: движение хаотичное, а разметка ограничена вне главных дорог. Большинство гостей предпочитает лицензированного водителя гида, который знает состояние дорог и решает вопрос парковки в людных местах.',
      },
      {
        q: 'Безопасно ли сафари в Яле?',
        a: 'Да, когда вы остаётесь в одобренных джипах с лицензированными гидами парка и держите дистанцию от слонов и других животных. Никогда не выходите из автомобиля в парке без явного разрешения.',
      },
      {
        q: 'Безопасна ли поездка на Шри Ланку из России?',
        a: 'Да, на типичных отпускных маршрутах, с надёжным транспортом, ценностями, защищёнными в толпе, и соблюдением правил в храмах. Перед поездкой проверьте актуальные официальные рекомендации МИД России для путешественников. Лицензированный частный водитель гид это то, как ездит большинство гостей.',
      },
      {
        q: 'Безопасна ли сейчас Шри Ланка для туристов?',
        a: 'На стандартных отпускных маршрутах она обычно безопасна с частным водителем и обычными мерами предосторожности. Проверьте актуальные рекомендации вашего правительства перед бронированием.',
      },
      {
        q: 'Какие экстренные номера записать на Шри Ланке?',
        a: 'Запишите 119 для полиции, 1990 для скорой помощи и 1912 для туристической полиции. Держите в телефоне также контакт посольства и горячую линию туристической страховки.',
      },
      {
        q: 'Как напрямую забронировать безопасный частный тур по Шри Ланке?',
        a: 'Пришлите даты и маршрут. Наша местная команда предоставит опытного водителя гида и отправит бесплатный расчёт. Вы бронируете напрямую у нас, а наша команда остаётся на связи в WhatsApp на протяжении всей поездки.',
      },
    ],
    ctaTitle: 'Путешествуйте с надёжным местным водителем гидом',
    ctaBody: 'Наши застрахованные частные туры дают вам лицензированных водителей гидов, которые занимаются навигацией, логистикой мест и проверенными обедами: вы думаете о впечатлениях, а не о ловушках, которых надо избегать. Бронируйте напрямую у нашей местной команды: бесплатный расчёт, водитель гид говорит по английски, без посредников.',
    ctaLabel: 'Получить бесплатный расчёт',
    relatedTours: [
      { pageId: 'tour7', label: '7 дневный частный тур' },
      { pageId: 'tour8', label: '8 дневный частный тур' },
      { pageId: 'tour5', label: '5 дневный частный тур' },
      { pageId: 'tours', label: 'Все частные туры по Шри Ланке' },
    ],
    relatedDestinations: [
      { pageId: 'destYala', label: 'Национальный парк Яла' },
      { pageId: 'destSigiriya', label: 'Сигирия, Львиная скала' },
      { pageId: 'destKandy', label: 'Канди' },
    ],
    relatedGuides: [
      { pageId: 'guidePrivateDriver', label: 'Частный водитель гид' },
      { pageId: 'guideFood', label: 'Кухня Шри Ланки' },
      { pageId: 'guidePacking', label: 'Что взять с собой' },
      { pageId: 'guideBestTime', label: 'Когда лучше ехать' },
    ],
  },

  nl: {
    h1: 'Is Sri Lanka veilig? Praktische tips voor een zorgeloze reis',
    lead: 'Sri Lanka is over het algemeen een veilige en gastvrije bestemming voor buitenlandse bezoekers, met in vergelijking met veel landen weinig geweldsmisdrijven. Maar zoals overal bepalen goede gewoonten op de weg, oplichting, wilde dieren en gezondheid het verschil tussen een rustige vakantie en vermijdbare ergernis. Deze gids zegt waar u op moet letten, niet waar u bang voor moet zijn.',
    heroAlt: 'Veilige reizigers met chauffeur gids voor een tempel op Sri Lanka',
    sections: [
      {
        title: 'Algemene veiligheid: wat u echt kunt verwachten',
        body: 'Zakkenrollerij komt voor op drukke markten, busstations en volle stranden. Houd telefoon en portemonnee in zakken aan de voorkant of in een schoudertas, en hang ze niet over een stoel in een café. Geweldsmisdrijven tegen toeristen zijn zeldzaam. Geschillen gaan vaker over geld, tarieven voor vervoer of valse gidsen bij bezienswaardigheden.\n\nIn Colombo zijn af en toe politieke demonstraties: mijd grote menigten, volg het lokale nieuws en vertrouw op uw chauffeur gids als de route moet veranderen. De mensen van Sri Lanka zijn over het algemeen gastvrij. Uw hotel of chauffeur naar de lokale omstandigheden vragen is meer waard dan vertrouwen op oude berichten op forums.',
      },
      {
        title: 'Veelvoorkomende oplichting en hoe u die vermijdt',
        body: 'In Sigiriya, Dambulla en bij de Tempel van de Tand kunnen valse gidsen beweren dat u hen nodig hebt om binnen te komen, of omwegen voorstellen naar edelsteen en kruidenwinkels met sterke commissiedruk. Officiële kaartjes worden verkocht aan duidelijk zichtbare loketten: weiger ongevraagde begeleiders beleefd. Tuk tuk chauffeurs die gratis tempelbezoek aanbieden, eindigen vaak in te dure winkels.\n\nBeschouw aankopen van edelstenen en kruiden als optionele bezoeken, niet als verplichting. Spreek het tarief van een tuk tuk of taxi af voordat u vertrekt, of gebruik vervoersapps in Colombo. Een privéchauffeur gids neemt het grootste deel van deze wrijving weg bij een vooraf geboekte rondreis.',
      },
      {
        title: 'De weg, tuk tuks en privéchauffeurs',
        body: 'Rijden op Sri Lanka is naar westerse maatstaven assertief. Smalle wegen, bussen die in bochten inhalen en voetgangers langs de weg zijn normaal. Doe als passagier de gordel om als die er is en vermijd \'s nachts rijden op onbekende bergwegen als u zelf rijdt.\n\nDe meeste bezoekers op een rondreis reizen met een gelicentieerde chauffeur gids in een verzekerd voertuig, de veiligste en minst stressvolle manier om afstanden af te leggen. Als u ter plekke tuk tuks gebruikt, kies dan chauffeurs met voertuigen in goede staat en draag zelf een helm op drukke wegen.',
      },
      {
        title: 'Tempels, respect voor de cultuur en fotografie',
        body: 'Plaatsen van aanbidding vereisen bescheiden kleding, rustig gedrag en een verbod op selfies met de rug naar Boeddhabeelden, wat een ernstige culturele overtreding is. De regels voor fotograferen verschillen: in sommige binnenste heiligdommen zijn camera\'s helemaal verboden. Vraag het voordat u monniken of biddende gelovigen fotografeert.\n\nTrek uw schoenen uit voordat u de vloeren van heiligdommen betreedt: sokken helpen op verhit steen. Kleine offers zijn welkom, maar nooit verplicht. Negeer iedereen die aandringt op een vaste toegangsprijs buiten het officiële loket.',
      },
      {
        title: 'Wilde dieren, nationale parken en veilige afstand',
        body: 'Yala, Udawalawe en Minneriya zijn geen dierentuinen. Olifanten, buffels en luipaarden zijn wild. Blijf in de safarijeeps, tenzij de gidsen anders zeggen. Benader olifanten nooit te voet, vooral niet eenzame mannetjes of kuddes met jongen. Apen voeren in tempels en langs de weg veroorzaakt agressief gedrag en kans op beten.\n\nZeestromingen aan de zuidkust kunnen sterk zijn. Volg de lokale vlaggen en het advies van strandwachten. Operators voor snorkelen en duiken moeten een vergunning hebben: raak koralen en zeeleven niet aan.',
      },
      {
        title: 'Water, eten, noodgevallen en vrouwen die alleen reizen',
        body: 'Drink verzegeld of gefilterd flessenwater en vermijd kraanwater om tanden te poetsen buiten gecontroleerde hotels. Eet vers bereide gerechten en schil fruit zelf: lees onze gids over de keuken voor de nuances van streetfood. Een reisverzekering met medische repatriëring wordt sterk aanbevolen.\n\nNoodnummers: politie 119, ambulance 1990, toeristenpolitie 1912 (vaak is Engels beschikbaar). Vrouwen die alleen reizen melden meestal weinig ernstige problemen: gebruik \'s nachts geregistreerd vervoer, kleed u bescheiden op plaatsen van aanbidding en vertrouw uw instinct op verlaten plekken. Dit zijn dezelfde praktische regels als in het grootste deel van Azië.',
      },
    ],
    faq: [
      {
        q: 'Is Sri Lanka in 2026 veilig voor toeristen?',
        a: 'Ja, op typische vakantieroutes: Colombo, de Culturele Driehoek, het hoogland en de stranden van de zuidkust, met de gebruikelijke voorzorgen. Blijf op de hoogte van het lokale nieuws, gebruik betrouwbaar vervoer en let in drukte op uw waardevolle spullen.',
      },
      {
        q: 'Wat is de meest voorkomende toeristenoplichting op Sri Lanka?',
        a: 'Valse gidsen bij grote tempels en rotsplekken en omwegen met de tuk tuk naar edelsteen of kruidenwinkels met commissie zijn de meest voorkomende ergernissen. Vooraf geboekte kaartjes en een privéchauffeur verminderen de blootstelling sterk.',
      },
      {
        q: 'Is zelf rijden op Sri Lanka veilig?',
        a: 'Het is legaal, maar veeleisend: het verkeer is chaotisch en de bewegwijzering beperkt buiten de hoofdwegen. De meeste bezoekers geven de voorkeur aan een gelicentieerde chauffeur gids die de staat van de wegen kent en het parkeren op drukke plekken regelt.',
      },
      {
        q: 'Is een safari in Yala veilig?',
        a: 'Ja, als u in de goedgekeurde jeeps blijft met gelicentieerde parkgidsen en afstand houdt van olifanten en andere dieren. Stap in het park nooit uit het voertuig zonder uitdrukkelijke toestemming.',
      },
      {
        q: 'Is reizen naar Sri Lanka vanuit Nederland veilig?',
        a: 'Ja, op typische vakantieroutes, met betrouwbaar vervoer, waardevolle spullen beschermd in de drukte en naleving van de regels in tempels. Controleer vóór vertrek het actuele reisadvies van het Nederlandse ministerie van Buitenlandse Zaken. Een gelicentieerde privéchauffeur gids is hoe de meeste bezoekers reizen.',
      },
      {
        q: 'Is Sri Lanka nu veilig voor toeristen?',
        a: 'Op de standaard vakantieroutes is het meestal veilig met een privéchauffeur en de gebruikelijke voorzorgen. Controleer het actuele reisadvies van uw overheid voordat u boekt.',
      },
      {
        q: 'Welke noodnummers moet ik opslaan voor Sri Lanka?',
        a: 'Sla 119 op voor de politie, 1990 voor de ambulance en 1912 voor de toeristenpolitie. Houd ook het contact van de ambassade en de alarmlijn van uw reisverzekering in uw telefoon.',
      },
      {
        q: 'Hoe boek ik rechtstreeks een veilige privérondreis door Sri Lanka?',
        a: 'Stuur ons uw data en route. Ons lokale team zorgt voor een ervaren chauffeur gids en stuurt een gratis offerte. U boekt rechtstreeks bij ons en ons team blijft de hele reis bereikbaar via WhatsApp.',
      },
    ],
    ctaTitle: 'Reis met een vertrouwde lokale chauffeur gids',
    ctaBody: 'Onze verzekerde privérondreizen geven u gelicentieerde chauffeur gidsen die zorgen voor navigatie, logistiek op de plekken en bewezen lunches: u denkt aan de ervaring, niet aan valkuilen die u moet vermijden. Boek rechtstreeks bij ons lokale team: gratis offerte, Engels sprekende chauffeur gids, geen tussenpersonen.',
    ctaLabel: 'Vraag een gratis offerte aan',
    relatedTours: [
      { pageId: 'tour7', label: '7 daagse privérondreis' },
      { pageId: 'tour8', label: '8 daagse privérondreis' },
      { pageId: 'tour5', label: '5 daagse privérondreis' },
      { pageId: 'tours', label: 'Alle privérondreizen Sri Lanka' },
    ],
    relatedDestinations: [
      { pageId: 'destYala', label: 'Yala National Park' },
      { pageId: 'destSigiriya', label: 'Sigiriya, de Leeuwenrots' },
      { pageId: 'destKandy', label: 'Kandy' },
    ],
    relatedGuides: [
      { pageId: 'guidePrivateDriver', label: 'Privéchauffeur' },
      { pageId: 'guideFood', label: 'Eten op Sri Lanka' },
      { pageId: 'guidePacking', label: 'Paklijst' },
      { pageId: 'guideBestTime', label: 'Beste reistijd' },
    ],
  },
  ja: {
    h1: 'スリランカは、旅行しても安全ですか？自信を持って旅するための実用的なヒント',
    lead:
      'スリランカは、多くの国と比べて凶悪犯罪の発生率が低く、概ね安全で、歓迎してくれる、外国人旅行者向けの目的地です。しかし、どこでも同じように、道路、詐欺、野生動物、健康についての賢い習慣が、スムーズな休暇と避けられる悩みの違いを生みます。このガイドは、恐れるべきことではなく、注意すべきことをご紹介します。',
    heroAlt: '貸切ドライバーとの、スリランカのロードトリップに、安全に備える旅行者',
    sections: [
      {
        title: '一般的な安全：訪問者が実際に予想すべきこと',
        body: '軽微な窃盗は、混雑した市場、バスターミナル、混み合ったビーチにあります。携帯電話と財布は、カフェの椅子に掛けず、前ポケットかななめがけのバッグに入れてください。観光客を狙った凶悪犯罪はまれで、トラブルは、お金、交通料金、遺跡で誤解された「ガイド」についてが多いです。\n\nコロンボでは、時折、政治的なデモがあります。大きな集まりを避け、地元のニュースに従い、必要な場合の迂回は、ドライバーガイドにお任せください。スリランカの人々は、概しておもてなしの心があります。古い掲示板の投稿に頼るより、ホテルやドライバーに、現地の状況を尋ねるほうが確実です。',
      },
      {
        title: 'よくある詐欺と、その避け方',
        body: 'シーギリヤ、ダンブッラ、仏歯寺では、非公式の「ガイド」が、入場に必要だと主張したり、宝石やスパイスの店への寄り道を、強い手数料のプレッシャーで勧めたりすることがあります。公式のチケットは、はっきりしたカウンターで売られているため、頼んでいない案内は、丁寧に断ってください。「無料」の寺院ツアーを申し出るトゥクトゥクのドライバーは、高額な店で終わることが多いです。\n\n宝石とスパイスの購入は、義務ではなく、任意の観光として扱ってください。トゥクトゥクとタクシーの料金は、出発前に合意するか、コロンボでは配車アプリをご利用ください。事前予約の周遊ツアーで、専用車のドライバーガイドがいれば、こうした煩わしさのほとんどがなくなります。',
      },
      {
        title: '道路の移動、トゥクトゥク、貸切ドライバー',
        body: 'スリランカの運転は、西洋の基準では積極的です。狭い道、カーブで追い越すバス、幹線道路の端を歩く歩行者は、普通のことです。同乗者として、利用できるときはシートベルトを締め、自分で運転する場合は、不慣れな高原地帯の道での夜間の運転を避けてください。\n\n周遊ツアーのほとんどの訪問者は、保険付きの車両で、認可を受けたドライバーガイドと移動し、それが、距離を移動する最も安全で、最もストレスの少ない方法です。現地でトゥクトゥクを使う場合は、整備された車両のドライバーを選び、混雑するルートでは、ご自身でヘルメットを着用してください。',
      },
      {
        title: '寺院、文化への敬意、撮影',
        body: '宗教的な場所では、控えめな服装、静かな振る舞いが求められ、仏像に背を向けた自撮りは、重大な文化的無礼です。撮影のルールは様々で、内部の祠では、カメラを完全に禁止している所もあります。僧侶や祈る人を撮る前に、尋ねてください。\n\n祠の床に入る前に、靴を脱いでください（熱い石の上では、靴下が役立ちます）。少額の寄付は歓迎されますが、決して義務ではありません。公式のチケットカウンターを超えて、固定の「入場料」を求める人は、無視してください。',
      },
      {
        title: '野生動物、国立公園、距離を保つこと',
        body: 'ヤーラ、ウダワラウェ、ミンネリヤは、動物園ではありません。ゾウ、水牛、ヒョウは野生です。ガイドが指示しない限り、サファリのジープから出ないでください。特に単独のオスや、子連れの群れには、決して徒歩で近づかないでください。寺院や路傍でサルに餌をやると、攻撃的な行動を招き、噛まれる危険があります。\n\n南海岸の海流は、強いことがあります。現地の旗とライフガードの助言に従ってください。シュノーケリングとダイビングの会社は、認可を受けているべきで、サンゴや海洋生物には触れないでください。',
      },
      {
        title: '水、食べ物、緊急時、女性の一人旅',
        body: '密封されたペットボトルか濾過された水を飲み、信頼できるホテル以外では、歯磨きに水道水を避けてください。加熱したての料理を食べ、果物は自分で皮をむいてください。屋台での食事の詳細は、食のガイドをご覧ください。医療搬送の補償付きの旅行保険を、強くおすすめします。\n\n緊急番号：警察119、救急車1990、観光警察のホットライン1912（英語が通じることが多い）。女性の一人旅は、一般に、深刻な問題はほとんど報告されていません。夜は登録された交通手段を使い、宗教的な場所では控えめな服装をし、人けのない場所では、直感を信じてください。これは、アジアのほとんどの地域と同じ、実用的なルールです。',
      },
    ],
    faq: [
      {
        q: '2026年のスリランカは、観光客にとって安全ですか？',
        a: 'はい、標準的な予防策をとれば、コロンボ、文化三角地帯、高原地帯、南海岸のビーチという、典型的な休暇のルートでは、安全です。地元のニュースに注意し、信頼できる交通手段を使い、人混みでは貴重品を守ってください。',
      },
      {
        q: 'スリランカで、最もよくある観光客向けの詐欺は何ですか？',
        a: '主な寺院と岩の遺跡の非公式の「ガイド」と、手数料目的の宝石店やスパイス店へのトゥクトゥクの寄り道が、最も頻繁な迷惑行為です。事前予約のチケットと貸切のドライバーは、遭遇を大幅に減らします。',
      },
      {
        q: 'スリランカで、自分で運転しても安全ですか？',
        a: '自分での運転は合法ですが、負担が大きく、交通は混沌とし、主要ルート以外は標識が限られます。ほとんどの訪問者は、道路状況を知り、混雑する遺跡で駐車を任せられる、認可を受けたドライバーガイドを好みます。',
      },
      {
        q: 'ヤーラのサファリは、安全ですか？',
        a: 'はい。認可を受けた公園のガイドと承認されたジープに留まり、ゾウや他の野生動物との距離のルールに従えば、安全です。明示的に許可されない限り、公園内で車両から降りないでください。',
      },
      {
        q: 'ヨーロッパから、スリランカへ旅行しても安全ですか？',
        a: 'はい。信頼できる交通手段を使い、人混みで貴重品を守り、寺院のマナーに従えば、典型的な休暇のルートでは安全です。出発前に、最新の外務省の渡航情報をご確認ください。認可を受けたドライバーガイドは、ほとんどの英国の訪問者が、移動する方法です。',
      },
      {
        q: 'スリランカは、今、観光客にとって安全ですか？',
        a: '標準的な休暇のルートでは、貸切ドライバーと通常の予防策があれば、概ね安全です。予約の前に、ご自身の政府の最新の渡航情報をご確認ください。',
      },
      {
        q: 'スリランカで、どの緊急番号を保存すべきですか？',
        a: '警察は119、救急は1990、観光警察は1912を保存してください。大使館の連絡先と、旅行保険の緊急ラインも、携帯電話に入れておいてください。',
      },
      {
        q: '安全なスリランカの貸切ツアーを、直接予約するにはどうすればよいですか？',
        a: '日程とルートをお知らせください。現地チームが、経験豊富なドライバーガイドを手配し、無料でお見積もりをお送りします。仲介なしで直接ご予約いただき、旅行中は、WhatsAppでずっとサポートします。',
      },
    ],
    ctaTitle: '信頼できる地元のドライバーガイドと旅する',
    ctaBody: '保険付きの貸切ツアーでは、認可を受けたドライバーガイドが、ナビゲーション、遺跡での手配、厳選した昼食の場所を担当するため、落とし穴を避けるのではなく、体験に集中できます。現地チームに直接ご予約ください。無料でお見積もり、英語を話すドライバーガイド、仲介なしです。',
    ctaLabel: '無料でお見積もり',
    relatedTours: [
      { pageId: 'tour7', label: '7日間のスリランカ貸切ツアー' },
      { pageId: 'tour8', label: '8日間のスリランカツアー' },
      { pageId: 'tour5', label: '5日間のスリランカツアー' },
      { pageId: 'tours', label: 'スリランカ貸切ツアーの全プラン' },
    ],
    relatedDestinations: [
      { pageId: 'destYala', label: 'ヤーラ国立公園' },
      { pageId: 'destSigiriya', label: 'シーギリヤ' },
      { pageId: 'destKandy', label: 'キャンディ' },
    ],
    relatedGuides: [
      { pageId: 'guidePrivateDriver', label: '専用車ドライバーガイド' },
      { pageId: 'guideFood', label: 'スリランカのグルメガイド' },
      { pageId: 'guidePacking', label: 'スリランカの持ち物ガイド' },
      { pageId: 'guideBestTime', label: 'スリランカを訪れるのに最適な時期' },
    ],
  },
  zh: {
    h1: '斯里蘭卡旅行安全嗎？自信旅行的實用提醒',
    lead:
      '斯里蘭卡對國際旅客來說，大致上是安全、友善的目的地，與許多國家相比，暴力犯罪率較低。但就像任何地方，在道路、詐騙、野生動物與健康方面的明智習慣，是順暢假期與可避免麻煩之間的差別。本指南涵蓋需要留意什麼，而不是該害怕什麼。',
    heroAlt: '與專屬司機一起為斯里蘭卡公路旅行安全準備的旅客',
    sections: [
      {
        title: '整體安全：訪客實際上應該期待什麼',
        body:
          '在繁忙的市場、巴士站與擁擠的海灘，有扒竊。請把手機與錢包放在前口袋或斜背包裡，不要掛在咖啡館的椅子上。針對遊客的暴力犯罪很少見；爭議更常是關於金錢、交通車資，或景點上被誤解的「導遊」。\n\n可倫坡偶爾會有政治示威；請避開大型聚集，關注當地新聞，並相信您的司機兼導遊在必要時會改道。斯里蘭卡人大致上很好客。詢問您的飯店或司機當地的狀況，勝過依賴過時的論壇貼文。',
      },
      {
        title: '常見的詐騙與如何避開',
        body:
          '在錫吉里耶、丹布勒與佛牙寺，非官方的「導遊」可能聲稱您需要他們才能入場，或提供寶石與香料店的繞路，並施加沉重的佣金壓力。正式的門票在明確的櫃檯販售；請禮貌地拒絕主動上前的陪同。提供「免費」寺廟導覽的嘟嘟車司機，往往以價格過高的商店作結。\n\n寶石與香料的購買，應被視為可選的觀光，而不是義務。出發前請先談好嘟嘟車與計程車的車資，或在可倫坡使用叫車應用程式。在預先預訂的環島行程中，您的專屬司機兼導遊，消除了大部分這類摩擦。',
      },
      {
        title: '道路旅行、嘟嘟車與專屬司機',
        body:
          '以西方的標準來看，斯里蘭卡的駕駛風格很強勢。狹窄的道路、在彎道超車的巴士，以及公路邊緣的行人，都很正常。身為乘客，有安全帶時請繫上；如果自駕，請避免在不熟悉的高地道路上夜間駕駛。\n\n大多數環島行程的訪客，都搭乘有執照的司機兼導遊駕駛、有保險的車輛，這是涵蓋距離最安全、壓力最小的方式。如果您在當地搭嘟嘟車，請選擇車況良好的司機，並在繁忙的路線上自己戴安全帽。',
      },
      {
        title: '寺廟、文化尊重與攝影',
        body:
          '宗教場所要求保守的衣著、安靜的行為，並且不要背對佛像自拍，這是嚴重的文化冒犯。攝影規定各異：有些內殿完全禁止相機；拍攝祈禱中的僧侶或信眾前，請先詢問。\n\n進入神殿地面前請脫鞋；襪子有助於走在炙熱的石頭上。小額捐獻受歡迎，但絕非強制。請無視任何堅持在官方售票櫃檯之外，另收固定「入場費」的人。',
      },
      {
        title: '野生動物、國家公園與保持距離',
        body:
          '亞拉、烏達瓦拉韋與明尼里亞不是動物園。大象、水牛與豹都是野生的。除非導遊指示，否則請留在野生動物遊吉普車內；絕不要徒步接近大象，特別是落單的公象或帶著幼象的象群。在寺廟與路邊餵食猴子，會造成攻擊行為，並有被咬的風險。\n\n南部海岸的海流可能很強。請留意當地的旗幟與救生員的建議。浮潛與潛水的業者應有執照；請不要觸碰珊瑚或海洋生物。',
      },
      {
        title: '飲水、食物、緊急狀況與單獨旅行的女性',
        body:
          '請喝密封的瓶裝水或過濾水；在值得信賴的飯店之外，刷牙請避免使用自來水。吃現煮的食物，水果自己剝皮；關於街頭用餐的細節，請參閱我們的美食指南。強烈建議投保含醫療後送的旅遊保險。\n\n緊急電話：警察119、救護車1990、旅遊警察專線1912（通常有英語服務）。單獨旅行的女性一般很少回報嚴重問題；夜間請使用登記有案的交通工具，在宗教場所穿著保守，在空曠的地方相信直覺。這些與亞洲大多數地方的實用規則相同。',
      },
    ],
    faq: [
      {
        q: '2026年斯里蘭卡對觀光客安全嗎？',
        a: '安全，對典型的假期路線：可倫坡、文化三角區、高地與南部海岸海灘，在採取標準防範措施時。請留意當地新聞，使用信譽良好的交通工具，並在人群中保管好貴重物品。',
      },
      {
        q: '在斯里蘭卡最常見的觀光客詐騙是什麼？',
        a: '主要寺廟與岩石景點的非官方「導遊」，以及帶您繞到抽佣的寶石或香料店的嘟嘟車，是最常見的困擾。預先訂好的門票與專屬司機，能大幅降低遇到的機會。',
      },
      {
        q: '在斯里蘭卡自駕安全嗎？',
        a: '自駕是合法的，但要求很高：交通混亂，主要路線之外的標示有限。大多數訪客偏好有執照的司機兼導遊，他們熟悉路況，並在熱門景點處理停車。',
      },
      {
        q: '在亞拉的野生動物遊安全嗎？',
        a: '安全，只要您留在經核准的吉普車內，由有執照的公園導遊陪同，並遵守與大象及其他野生動物的距離規定。除非明確許可，否則絕不要在公園內下車。',
      },
      {
        q: '從國外前往斯里蘭卡旅行安全嗎？',
        a:
          '對典型的假期路線是安全的，只要您使用信譽良好的交通工具，在人群中保管好貴重物品，並遵守寺廟禮儀。出發前，請查看您所在政府目前的旅遊建議。有執照的專屬司機兼導遊，是大多數訪客在島上移動的方式。',
      },
      {
        q: '斯里蘭卡目前對觀光客安全嗎？',
        a: '在標準的假期路線上，有專屬司機並採取一般防範措施，大致上是安全的。預訂前，請查看您所在政府目前的旅遊建議。',
      },
      {
        q: '在斯里蘭卡應該儲存哪些緊急電話？',
        a: '請儲存警察119、救護車服務1990，以及旅遊警察1912。也請把您的駐外辦事處聯絡方式，與旅遊保險的緊急專線存在手機裡。',
      },
      {
        q: '如何直接預訂安全的斯里蘭卡專屬行程？',
        a: '請寄上您的日期與路線。我們的當地團隊會安排經驗豐富的司機兼導遊，並寄上免費報價。您直接向我們預訂，我們的團隊在您整個旅程中都會留在WhatsApp上。',
      },
    ],
    ctaTitle: '與值得信賴的當地司機兼導遊一起旅行',
    ctaBody:
      '我們有保險的專屬行程，為您配對有執照的司機兼導遊，由他們處理導航、景點後勤與經過篩選的午餐停靠點，讓您專注於體驗，而不是迴避陷阱。直接向我們的當地團隊預訂：免費報價、說英語的司機兼導遊，沒有中間商。',
    ctaLabel: '取得免費報價',
    relatedTours: [
      { pageId: 'tour7', label: '7天斯里蘭卡專屬行程' },
      { pageId: 'tour8', label: '8天斯里蘭卡行程' },
      { pageId: 'tour5', label: '5天斯里蘭卡行程' },
      { pageId: 'tours', label: '所有斯里蘭卡專屬行程套裝' },
    ],
    relatedDestinations: [
      { pageId: 'destYala', label: '亞拉國家公園' },
      { pageId: 'destSigiriya', label: '錫吉里耶' },
      { pageId: 'destKandy', label: '康提' },
    ],
    relatedGuides: [
      { pageId: 'guidePrivateDriver', label: '專屬司機兼導遊' },
      { pageId: 'guideFood', label: '斯里蘭卡美食指南' },
      { pageId: 'guidePacking', label: '斯里蘭卡行李打包指南' },
      { pageId: 'guideBestTime', label: '最佳造訪斯里蘭卡時間' },
    ],
  },
};
