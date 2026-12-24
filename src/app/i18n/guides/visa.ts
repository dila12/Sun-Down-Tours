import type { ArticleContent } from '../articles/types';

/**
 * Sri Lanka visa guide (pageId: guideVisa).
 * English is the full BaseArticle; other locales overlay text by index.
 */
export const VISA_GUIDE: ArticleContent = {
  en: {
    h1: 'Sri Lanka Entry Requirements: ETA, Visa and How to Apply',
    lead: 'Almost every visitor to Sri Lanka still needs an Electronic Travel Authorisation (ETA) before boarding, including UK nationals and the 40 countries that receive a free 30 day tourist ETA from 25 May 2026. The process is straightforward on the official site, but validity, double entry rules and unofficial lookalike websites still catch first time travellers out.',
    heroImage: 'assets/img/mainpage/2.webp',
    heroAlt: 'Passport and travel documents prepared for a Sri Lanka trip',
    sections: [
      {
        id: 'etaBasics',
        title: 'What the ETA is and who needs one',
        body: 'The Electronic Travel Authorisation (ETA) is Sri Lanka’s online pre arrival permission for tourism, business or transit. All foreign nationals must obtain an ETA before arrival, including countries that now receive it free of charge. Apply only at the official portal eta.gov.lk (or eta.gov.lk/slvisa). Third party sites that charge inflated “service fees” for the same form are a common trap.\n\nFrom 25 May 2026, nationals of 40 countries, including the United Kingdom, Germany, France, Italy, Spain, Poland, the Netherlands, Russia, the United States, Canada, India, Australia and China, can obtain a tourist ETA free of charge for 30 days with double entry. Maldives, Seychelles and Singapore continue to receive free processing (Maldivian nationals: 90 days). Fees paid before 25 May 2026 are not refunded. Other passports follow the standard paid ETA rules. Always re check the official list for your passport before you fly.',
      },
      {
        id: 'howToApply',
        title: 'How and when to apply',
        body: 'Apply online at least a few days before departure, though approval is often issued within 24 hours for straightforward tourist applications. You will need your passport details and a return or onward flight itinerary. If a fee applies, have a valid credit or debit card ready; under the free tourist scheme the same form is still required, just without payment.\n\nPrint or save a digital copy of your approval to show at check in and immigration; airlines have been known to deny boarding to passengers who cannot produce evidence of ETA approval, even though immigration itself can verify it electronically.',
      },
      {
        id: 'validityStay',
        title: 'Validity and length of stay',
        body: 'The standard tourist ETA, including the free scheme for the 40 listed countries, permits an initial stay of up to 30 days from first arrival, with double entry allowed inside that window (useful for a short Maldives or India side trip). Avoid applying many months ahead of a flexible trip; use the approval window stated on the official site.\n\nCheck the exact current validity period and permitted stay on eta.gov.lk before booking flights. Rules are updated by gazette and the portal text is the source of truth, not blog posts or airline rumours.',
      },
      {
        id: 'extensions',
        title: 'Extending your stay',
        body: 'Tourist stays can generally be extended beyond the initial 30 days by applying through the Department of Immigration and Emigration in Colombo, or online where available, typically allowing a total stay of up to 90 days for tourism with the correct extensions and fees paid in advance.\n\nOverstaying without an approved extension can result in fines and complications on departure, so apply for an extension before your current authorisation expires rather than after.',
      },
      {
        id: 'passportRequirements',
        title: 'Passport and other entry requirements',
        body: 'Your passport should generally be valid for at least six months beyond your arrival date, and you should carry proof of onward or return travel and sufficient funds for your stay, as immigration officers can request these at their discretion. A printed or digital copy of your accommodation booking is a sensible addition, even if rarely checked.\n\nDouble check any currently required health documentation before travel, since requirements have changed over time and can vary by country of departure.',
      },
      {
        id: 'commonMistakes',
        title: 'Common mistakes to avoid',
        body: 'Applying through unofficial third party websites at inflated prices is the most common and avoidable mistake. The official government ETA fee is fixed and the process takes only a few minutes on the correct site. Entering passport details incorrectly, particularly names that don’t exactly match your passport, is the next most common cause of delayed or rejected applications.\n\nLeaving the application until the airport, or assuming a valid ETA from a previous trip still applies, are both avoidable problems: always apply fresh, ahead of time, for each visit.',
      },
    ],
    faq: [
      {
        q: 'Do I need a visa to visit Sri Lanka?',
        a: 'Yes. Almost all visitors must get an ETA online before travel at eta.gov.lk, even if your nationality qualifies for the free 30 day tourist ETA from 25 May 2026. Free does not mean walk in on arrival.',
      },
      {
        q: 'How long does ETA approval take?',
        a: 'Straightforward tourist applications are often approved within 24 hours, though it is sensible to apply at least a few days before departure rather than at the last minute.',
      },
      {
        q: 'How long can I stay in Sri Lanka on a tourist ETA?',
        a: 'The standard tourist ETA permits an initial stay of up to 30 days, with extensions generally available through the Department of Immigration and Emigration up to a total of around 90 days for tourism.',
      },
      {
        q: 'Can I extend my Sri Lanka visa after arrival?',
        a: 'Yes. Apply for an extension through the Department of Immigration and Emigration in Colombo, or online where available, before your current authorisation expires to avoid fines or complications.',
      },
      {
        q: 'Is the Sri Lanka ETA free in 2026?',
        a: 'For nationals of 40 listed countries (including the UK, much of the EU, Russia, the US, Canada, India and Australia) the tourist ETA is free from 25 May 2026 for 30 days with double entry. Everyone still applies in advance on eta.gov.lk. Other passports follow paid ETA rules.',
      },
      {
        q: 'What are Sri Lanka entry requirements for European travellers?',
        a: 'UK passport holders must obtain an ETA at eta.gov.lk before travel. From 25 May 2026 the tourist ETA is free for 30 days with double entry, but you still apply in advance. Keep roughly six months’ passport validity and proof of onward travel.',
      },
      {
        q: 'Where should I apply for my Sri Lanka ETA?',
        a: 'Only through the official government site eta.gov.lk. Third party sites often charge significantly inflated fees for the same form.',
      },
      {
        q: 'What are the Sri Lanka entry requirements for UK passport holders?',
        a: 'You need an ETA from eta.gov.lk before you fly. From 25 May 2026 the tourist ETA is free for UK passports for 30 days with double entry, but you still apply in advance.',
      },
      {
        q: 'Can you help me plan my trip once my ETA is approved?',
        a: 'Yes. Send your dates and our local team builds a private route and sends a free quote. You book directly with us, with no middlemen.',
      },
    ],
    ctaTitle: 'Let us help with the practical details',
    ctaBody: 'Once your ETA is approved, our team can help plan an itinerary around your exact travel dates, with airport pickup and a private driver guide from the moment you land. Book direct with our local team: free quote, English speaking chauffeur guide, no middlemen.',
    ctaLabel: 'Get a free quote',
    relatedTours: [
      { pageId: 'tour7', label: '7 Day Sri Lanka Private Tour' },
      { pageId: 'tours', label: 'All Sri Lanka private tour packages' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: 'Sigiriya' },
    ],
    relatedGuides: [
      { pageId: 'guideSafety', label: 'Sri Lanka Safety Guide' },
      { pageId: 'guideBudget', label: 'Sri Lanka Budget Travel Guide' },
      { pageId: 'guidePrivateDriver', label: 'Sri Lanka private driver guide' },
    ],
  },

  de: {
    h1: 'Sri Lanka Visum und ETA: Einreise, Antrag und Gebühren 2026',
    lead: 'Fast jeder Besucher braucht für Sri Lanka vor dem Abflug eine ETA, die elektronische Reisegenehmigung. Für deutsche Reisepässe ist die touristische ETA seit dem 25. Mai 2026 kostenlos, 30 Tage gültig und mit doppelter Einreise. Der Antrag läuft einfach über die offizielle Seite, aber Gültigkeit, Doppeleinreise und Fälschungen im Netz sorgen bei Erstreisenden noch für Fehler.',
    heroAlt: 'Reisepass und Unterlagen für das Sri Lanka Visum und die ETA',
    sections: [
      {
        title: 'Was die ETA ist und wer sie braucht',
        body: 'Die Electronic Travel Authorisation (ETA) ist die Einreisegenehmigung für Tourismus, Geschäftsreisen und Transit, die Sie vor der Reise online beantragen. Alle ausländischen Gäste müssen sie vor der Ankunft einholen, auch die Länder, für die sie jetzt kostenlos ist. Beantragen Sie die ETA ausschließlich auf dem offiziellen Portal eta.gov.lk. Seiten von Drittanbietern, die für dasselbe Formular überhöhte „Servicegebühren“ verlangen, sind eine häufige Falle.\n\nSeit dem 25. Mai 2026 erhalten Staatsangehörige von 40 Ländern, darunter Deutschland, Österreich, die Schweiz, Frankreich, Italien, Spanien, Polen, die Niederlande, Großbritannien, die USA, Kanada, Indien, Australien und China, die touristische ETA kostenlos für 30 Tage mit doppelter Einreise. Bereits vor dem 25. Mai 2026 gezahlte Gebühren werden nicht erstattet. Andere Pässe folgen den normalen Regeln für die kostenpflichtige ETA. Prüfen Sie die offizielle Länderliste für Ihren Pass immer noch einmal, bevor Sie fliegen.',
      },
      {
        title: 'Wie und wann Sie das Sri Lanka Visum beantragen',
        body: 'Beantragen Sie die ETA online mindestens einige Tage vor dem Abflug. Bei einfachen touristischen Anträgen kommt die Genehmigung oft innerhalb von 24 Stunden. Sie brauchen Ihre Passdaten und einen Rückflug oder Weiterflug. Wo eine Gebühr anfällt, halten Sie eine Kreditkarte oder Debitkarte bereit. Im kostenlosen Programm für Touristen müssen Sie das Formular trotzdem ausfüllen, nur ohne Zahlung.\n\nSpeichern oder drucken Sie die Genehmigung für den Check in und die Einreise. Fluggesellschaften haben schon Passagieren die Beförderung verweigert, die keinen Nachweis vorlegen konnten, auch wenn die Einwanderungsbehörde die ETA elektronisch prüfen kann.',
      },
      {
        title: 'Gültigkeit und Aufenthaltsdauer',
        body: 'Die touristische Standard ETA, auch im kostenlosen Programm für die 40 Länder, erlaubt einen ersten Aufenthalt von bis zu 30 Tagen ab der ersten Einreise. Innerhalb dieses Zeitfensters ist eine doppelte Einreise möglich, praktisch für einen kurzen Abstecher auf die Malediven oder nach Indien. Beantragen Sie nicht viele Monate vor einer flexiblen Reise, sondern nutzen Sie das auf der offiziellen Seite genannte Genehmigungsfenster.\n\nPrüfen Sie vor der Flugbuchung auf eta.gov.lk die aktuelle Gültigkeit und die erlaubte Aufenthaltsdauer. Die Regeln werden per Verordnung geändert, und der Text des Portals ist verbindlich, nicht Blogs oder Gerüchte der Airlines.',
      },
      {
        title: 'Aufenthalt verlängern',
        body: 'Touristische Aufenthalte lassen sich in der Regel über die ersten 30 Tage hinaus verlängern. Der Antrag läuft über das Department of Immigration and Emigration in Colombo oder, wo verfügbar, online. Mit korrekter Verlängerung und im Voraus gezahlten Gebühren sind meist bis zu 90 Tage insgesamt für Tourismus möglich.\n\nEin Überziehen ohne genehmigte Verlängerung kann bei der Ausreise zu Strafen und Ärger führen. Beantragen Sie die Verlängerung deshalb vor Ablauf Ihrer aktuellen Genehmigung, nicht danach.',
      },
      {
        title: 'Reisepass und weitere Einreisevoraussetzungen',
        body: 'Ihr Reisepass sollte in der Regel noch mindestens sechs Monate nach dem Einreisedatum gültig sein. Führen Sie einen Nachweis für die Weiterreise oder Rückreise und ausreichende Geldmittel mit, denn die Einreisebeamten können beides verlangen. Eine ausgedruckte oder digitale Kopie Ihrer Hotelbuchung ist sinnvoll, auch wenn sie selten kontrolliert wird.\n\nPrüfen Sie vor der Reise außerdem, ob aktuell Gesundheitsnachweise nötig sind. Die Anforderungen haben sich im Lauf der Zeit geändert und können je nach Abflugland abweichen.',
      },
      {
        title: 'Häufige Fehler, die Sie vermeiden sollten',
        body: 'Der häufigste und am leichtesten vermeidbare Fehler ist der Antrag über inoffizielle Seiten zu überhöhten Preisen. Die offizielle staatliche Gebühr für die ETA ist festgelegt, und der Vorgang dauert auf der richtigen Seite nur wenige Minuten. Falsch eingegebene Passdaten, vor allem Namen, die nicht genau mit dem Pass übereinstimmen, sind die zweithäufigste Ursache für verzögerte oder abgelehnte Anträge.\n\nDen Antrag bis zum Flughafen aufzuschieben oder anzunehmen, eine gültige ETA einer früheren Reise gelte weiter, sind zwei vermeidbare Probleme. Beantragen Sie für jede Reise neu und rechtzeitig im Voraus.',
      },
    ],
    faq: [
      {
        q: 'Brauche ich ein Visum für Sri Lanka?',
        a: 'Ja. Fast alle Besucher brauchen vor der Reise eine ETA, die Sie online auf eta.gov.lk beantragen, auch wenn Ihre Staatsangehörigkeit seit dem 25. Mai 2026 für die kostenlose ETA mit 30 Tagen zählt. Kostenlos heißt nicht, dass Sie erst bei der Ankunft einen Antrag stellen können.',
      },
      {
        q: 'Wie lange dauert die ETA Genehmigung?',
        a: 'Einfache touristische Anträge werden oft innerhalb von 24 Stunden genehmigt. Beantragen Sie trotzdem mindestens einige Tage vor dem Abflug und nicht erst in letzter Minute.',
      },
      {
        q: 'Wie lange darf ich mit der touristischen ETA in Sri Lanka bleiben?',
        a: 'Die touristische Standard ETA erlaubt einen ersten Aufenthalt von bis zu 30 Tagen. Verlängerungen sind in der Regel über das Department of Immigration and Emigration bis zu insgesamt rund 90 Tagen für Tourismus möglich.',
      },
      {
        q: 'Kann ich mein Sri Lanka Visum nach der Einreise verlängern?',
        a: 'Ja. Beantragen Sie die Verlängerung beim Department of Immigration and Emigration in Colombo oder, wo verfügbar, online, bevor Ihre aktuelle Genehmigung abläuft. So vermeiden Sie Strafen und Ärger bei der Ausreise.',
      },
      {
        q: 'Ist die Sri Lanka ETA 2026 kostenlos?',
        a: 'Für Staatsangehörige von 40 aufgeführten Ländern, darunter Deutschland, große Teile der EU, Großbritannien, die USA, Kanada, Indien und Australien, ist die touristische ETA seit dem 25. Mai 2026 für 30 Tage mit doppelter Einreise kostenlos. Der Antrag auf eta.gov.lk bleibt Pflicht. Andere Pässe zahlen nach den normalen Regeln für die ETA.',
      },
      {
        q: 'Was gilt bei der Einreise nach Sri Lanka mit deutschem Reisepass?',
        a: 'Beantragen Sie die ETA vorab auf eta.gov.lk. Für deutsche Pässe ist sie 30 Tage mit doppelter Einreise kostenlos. Der Reisepass sollte noch rund sechs Monate gültig sein, und Sie sollten einen Rückflug oder Weiterflug nachweisen können.',
      },
      {
        q: 'Wo beantrage ich meine Sri Lanka ETA?',
        a: 'Nur auf der offiziellen Regierungsseite eta.gov.lk. Drittanbieter verlangen für dasselbe Formular oft deutlich überhöhte Gebühren. Wir verkaufen keine Visa, wir planen die Rundreise danach.',
      },
      {
        q: 'Wie plane ich meine Sri Lanka Rundreise, sobald die ETA genehmigt ist?',
        a: 'Schicken Sie uns Ihre Reisedaten und Wünsche per WhatsApp oder über das Formular auf der Website. Unser lokales Team in Sri Lanka erstellt eine private Route und sendet Ihnen ein kostenloses Angebot. Sie buchen direkt bei uns, ohne Zwischenhändler.',
      },
      {
        q: 'Welche Einreiseregeln gelten für Inhaber eines britischen Reisepasses?',
        a: 'Sie brauchen vor dem Flug eine ETA von eta.gov.lk. Ab dem 25. Mai 2026 ist die touristische ETA für britische Pässe für 30 Tage mit doppelter Einreise kostenlos, die Beantragung vorab ist aber weiterhin nötig.',
      },
    ],
    ctaTitle: 'Wir helfen bei den praktischen Details',
    ctaBody: 'Sobald Ihre ETA genehmigt ist, planen wir eine private Rundreise rund um Ihre genauen Reisedaten, mit Flughafenabholung und einem privaten Fahrer ab der Landung. Buchen Sie direkt bei unserem lokalen Team: kostenloses Angebot, Fahrer und Guide in einem, keine Zwischenhändler.',
    ctaLabel: 'Kostenloses Angebot anfordern',
    relatedTours: [
      { pageId: 'tour7', label: '7 Tage Sri Lanka Rundreise' },
      { pageId: 'tours', label: 'Alle privaten Sri Lanka Rundreisen' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: 'Sigiriya Löwenfelsen' },
    ],
    relatedGuides: [
      { pageId: 'guideSafety', label: 'Ist Sri Lanka sicher?' },
      { pageId: 'guideBudget', label: 'Sri Lanka Reisekosten und Budget' },
      { pageId: 'guidePrivateDriver', label: 'Privater Fahrer in Sri Lanka' },
    ],
  },

  fr: {
    h1: 'Visa et ETA pour le Sri Lanka : conditions d’entrée et démarches',
    lead: 'Presque tous les visiteurs du Sri Lanka ont encore besoin d’une autorisation de voyage électronique (ETA) avant l’embarquement, y compris les ressortissants français et ceux des 40 pays qui reçoivent un ETA touristique gratuit de 30 jours à partir du 25 mai 2026. La démarche est simple sur le site officiel, mais la validité, les règles de double entrée et les faux sites officiels piègent encore les voyageurs.',
    heroAlt: 'Passeport et autorisation de voyage électronique ETA pour entrer au Sri Lanka',
    sections: [
      {
        title: 'Ce qu’est l’ETA et qui en a besoin',
        body: 'L’autorisation de voyage électronique (ETA) est la permission en ligne du Sri Lanka avant l’arrivée, pour le tourisme, les affaires ou le transit. Tous les ressortissants étrangers doivent obtenir un ETA avant l’arrivée, y compris les pays qui l’obtiennent désormais gratuitement. Déposez la demande uniquement sur le portail officiel eta.gov.lk (ou eta.gov.lk/slvisa). Les sites tiers qui facturent des « frais de service » gonflés pour le même formulaire sont un piège fréquent.\n\nÀ partir du 25 mai 2026, les ressortissants de 40 pays, dont le Royaume Uni, l’Allemagne, la France, l’Italie, l’Espagne, la Pologne, les Pays Bas, la Russie, les États Unis, le Canada, l’Inde, l’Australie et la Chine, peuvent obtenir un ETA touristique gratuit pour 30 jours avec double entrée. Les Maldives, les Seychelles et Singapour continuent de bénéficier d’un traitement gratuit (ressortissants maldiviens : 90 jours). Les frais payés avant le 25 mai 2026 ne sont pas remboursés. Les autres passeports suivent les règles de l’ETA payant standard. Revérifiez toujours la liste officielle pour votre passeport avant de voler.',
      },
      {
        title: 'Comment et quand faire la demande',
        body: 'Faites la demande en ligne au moins quelques jours avant le départ, même si l’approbation est souvent délivrée sous 24 heures pour les demandes touristiques simples. Il vous faut les données de votre passeport et un billet retour ou de continuation. Si des frais s’appliquent, ayez une carte bancaire valide à portée de main. Avec le régime touristique gratuit, le même formulaire reste obligatoire, simplement sans paiement.\n\nImprimez ou enregistrez une copie numérique de votre approbation pour l’enregistrement et l’immigration. Des compagnies aériennes ont déjà refusé l’embarquement à des passagers sans preuve d’approbation de l’ETA, même si l’immigration peut la vérifier électroniquement.',
      },
      {
        title: 'Validité et durée de séjour',
        body: 'L’ETA touristique standard, y compris le régime gratuit pour les 40 pays listés, permet un séjour initial de 30 jours maximum à compter de la première arrivée, avec double entrée dans cette période (utile pour une courte escapade aux Maldives ou en Inde). Évitez de demander des mois avant un voyage flexible : utilisez la fenêtre d’approbation indiquée sur le site officiel.\n\nVérifiez la durée de validité et de séjour exacte sur eta.gov.lk avant de réserver vos vols. Les règles sont mises à jour par arrêté officiel : le texte du portail fait foi, pas les articles de blog ni les rumeurs de compagnies aériennes.',
      },
      {
        title: 'Prolonger votre séjour',
        body: 'Les séjours touristiques peuvent en général être prolongés au delà des 30 jours initiaux auprès du Département de l’immigration et de l’émigration à Colombo, ou en ligne quand c’est possible, ce qui permet généralement un séjour total allant jusqu’à 90 jours pour le tourisme, avec les prolongations correctes et les frais payés à l’avance.\n\nDépasser la durée autorisée sans prolongation approuvée peut entraîner des amendes et des complications au départ : demandez la prolongation avant l’expiration de votre autorisation actuelle, pas après.',
      },
      {
        title: 'Passeport et autres conditions d’entrée',
        body: 'Votre passeport doit en général être valide au moins six mois après la date d’arrivée. Gardez une preuve de voyage de continuation ou de retour et de fonds suffisants pour votre séjour, car les agents d’immigration peuvent les demander à leur discrétion. Une copie imprimée ou numérique de votre réservation d’hébergement est un ajout sensé, même si elle est rarement vérifiée.\n\nRevérifiez tout document sanitaire actuellement exigé avant le voyage : les conditions ont changé avec le temps et peuvent varier selon le pays de départ.',
      },
      {
        title: 'Erreurs courantes à éviter',
        body: 'Passer par des sites tiers non officiels à des prix gonflés est l’erreur la plus fréquente et la plus évitable. Les frais officiels de l’ETA sont fixes et la démarche prend quelques minutes sur le bon site. Saisir mal les données du passeport, en particulier des noms qui ne correspondent pas exactement à votre passeport, est la cause suivante de demandes retardées ou rejetées.\n\nAttendre l’aéroport pour faire la demande ou croire qu’un ETA valide d’un voyage précédent s’applique encore sont deux problèmes évitables : faites toujours une nouvelle demande, à l’avance, pour chaque séjour.',
      },
    ],
    faq: [
      {
        q: 'Faut il un visa pour visiter le Sri Lanka ?',
        a: 'Oui. Presque tous les visiteurs doivent obtenir un ETA en ligne avant le voyage sur eta.gov.lk, même si votre nationalité donne droit à l’ETA touristique gratuit de 30 jours à partir du 25 mai 2026. Gratuit ne veut pas dire que l’on peut se présenter sans demande à l’arrivée.',
      },
      {
        q: 'Combien de temps faut il pour l’approbation de l’ETA ?',
        a: 'Les demandes touristiques simples sont souvent approuvées sous 24 heures, mais il est sensé de demander au moins quelques jours avant le départ plutôt qu’à la dernière minute.',
      },
      {
        q: 'Combien de temps puis je rester au Sri Lanka avec un ETA touristique ?',
        a: 'L’ETA touristique standard permet un séjour initial de 30 jours maximum, avec des prolongations généralement possibles auprès du Département de l’immigration et de l’émigration jusqu’à un total d’environ 90 jours pour le tourisme.',
      },
      {
        q: 'Puis je prolonger mon visa du Sri Lanka après l’arrivée ?',
        a: 'Oui. Demandez une prolongation auprès du Département de l’immigration et de l’émigration à Colombo, ou en ligne quand c’est possible, avant l’expiration de votre autorisation actuelle pour éviter amendes et complications.',
      },
      {
        q: 'L’ETA du Sri Lanka est il gratuit en 2026 ?',
        a: 'Pour les ressortissants de 40 pays listés (dont la France, une grande partie de l’UE, le Royaume Uni, la Russie, les États Unis, le Canada, l’Inde et l’Australie), l’ETA touristique est gratuit à partir du 25 mai 2026 pour 30 jours avec double entrée. Tout le monde doit quand même faire la demande à l’avance sur eta.gov.lk. Les autres passeports suivent les règles de l’ETA payant.',
      },
      {
        q: 'Quelles sont les conditions d’entrée au Sri Lanka pour les voyageurs européens ?',
        a: 'Les titulaires d’un passeport français doivent obtenir un ETA sur eta.gov.lk avant le voyage. À partir du 25 mai 2026, l’ETA touristique est gratuit pour 30 jours avec double entrée, mais la demande reste à faire à l’avance. Gardez un passeport valide environ six mois et une preuve de voyage de continuation.',
      },
      {
        q: 'Où faire ma demande d’ETA pour le Sri Lanka ?',
        a: 'Uniquement sur le site officiel du gouvernement eta.gov.lk. Les sites tiers facturent souvent des frais nettement gonflés pour le même formulaire.',
      },
      {
        q: 'Quelles sont les conditions d’entrée au Sri Lanka pour un passeport français ?',
        a: 'Il faut un ETA sur eta.gov.lk avant de voler. À partir du 25 mai 2026, l’ETA touristique est gratuit pour les passeports français pour 30 jours avec double entrée, mais la demande reste à faire à l’avance.',
      },
      {
        q: 'Pouvez vous m’aider à organiser mon voyage une fois mon ETA approuvé ?',
        a: 'Oui. Envoyez vos dates : notre équipe locale construit un itinéraire privé et envoie un devis gratuit. Vous réservez en direct avec nous, sans intermédiaire.',
      },
    ],
    ctaTitle: 'Laissez nous vous aider pour les détails pratiques',
    ctaBody: 'Une fois votre ETA approuvé, notre équipe peut organiser un itinéraire autour de vos dates exactes, avec accueil à l’aéroport et chauffeur guide privé dès votre atterrissage. Réservez en direct avec notre équipe locale : devis gratuit, chauffeur guide anglophone, sans intermédiaire.',
    ctaLabel: 'Demander un devis gratuit',
    relatedTours: [
      { pageId: 'tour7', label: 'Circuit de 7 jours au Sri Lanka' },
      { pageId: 'tours', label: 'Tous nos circuits privés au Sri Lanka' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: 'Sigiriya, le rocher du Lion' },
    ],
    relatedGuides: [
      { pageId: 'guideSafety', label: 'Sécurité au Sri Lanka' },
      { pageId: 'guideBudget', label: 'Budget voyage au Sri Lanka' },
      { pageId: 'guidePrivateDriver', label: 'Chauffeur privé au Sri Lanka' },
    ],
  },

  it: {
    h1: 'Visto ed ETA per lo Sri Lanka: requisiti di ingresso e come fare richiesta',
    lead: 'Quasi tutti i visitatori dello Sri Lanka hanno ancora bisogno di un’autorizzazione di viaggio elettronica (ETA) prima dell’imbarco, compresi i cittadini italiani e quelli dei 40 paesi che ricevono un ETA turistico gratuito di 30 giorni dal 25 maggio 2026. La procedura è semplice sul sito ufficiale, ma validità, regole sul doppio ingresso e falsi siti ufficiali fanno ancora cadere chi viaggia per la prima volta.',
    heroAlt: 'Passaporto e autorizzazione di viaggio elettronica ETA per entrare in Sri Lanka',
    sections: [
      {
        title: 'Cos’è l’ETA e chi ne ha bisogno',
        body: 'L’autorizzazione di viaggio elettronica (ETA) è il permesso online dello Sri Lanka prima dell’arrivo, per turismo, affari o transito. Tutti i cittadini stranieri devono ottenere un ETA prima dell’arrivo, compresi i paesi che ora lo ricevono gratuitamente. Presentate la richiesta solo sul portale ufficiale eta.gov.lk (o eta.gov.lk/slvisa). I siti di terzi che fanno pagare “spese di servizio” gonfiate per lo stesso modulo sono una trappola frequente.\n\nDal 25 maggio 2026, i cittadini di 40 paesi, tra cui Regno Unito, Germania, Francia, Italia, Spagna, Polonia, Paesi Bassi, Russia, Stati Uniti, Canada, India, Australia e Cina, possono ottenere un ETA turistico gratuito di 30 giorni con doppio ingresso. Maldive, Seychelles e Singapore continuano a ricevere l’elaborazione gratuita (cittadini maldiviani: 90 giorni). Le tariffe pagate prima del 25 maggio 2026 non vengono rimborsate. Gli altri passaporti seguono le regole dell’ETA a pagamento standard. Ricontrollate sempre l’elenco ufficiale per il vostro passaporto prima di volare.',
      },
      {
        title: 'Come e quando fare richiesta',
        body: 'Fate richiesta online almeno qualche giorno prima della partenza, anche se l’approvazione viene spesso rilasciata entro 24 ore per le richieste turistiche semplici. Servono i dati del passaporto e un biglietto di ritorno o di proseguimento. Se si applica una tariffa, tenete pronta una carta di credito o debito valida. Con il regime turistico gratuito lo stesso modulo resta obbligatorio, semplicemente senza pagamento.\n\nStampate o salvate una copia digitale dell’approvazione da mostrare al check in e all’immigrazione. Alcune compagnie aeree hanno negato l’imbarco a passeggeri senza prova dell’approvazione dell’ETA, anche se l’immigrazione può verificarla elettronicamente.',
      },
      {
        title: 'Validità e durata del soggiorno',
        body: 'L’ETA turistico standard, compreso il regime gratuito per i 40 paesi elencati, consente un soggiorno iniziale fino a 30 giorni dal primo arrivo, con doppio ingresso entro quel periodo (utile per una breve escursione alle Maldive o in India). Evitate di fare richiesta con mesi di anticipo per un viaggio flessibile: usate la finestra di approvazione indicata sul sito ufficiale.\n\nVerificate su eta.gov.lk l’esatta validità e la durata consentita del soggiorno prima di prenotare i voli. Le regole vengono aggiornate con atto ufficiale e il testo del portale fa fede, non gli articoli dei blog né le voci delle compagnie aeree.',
      },
      {
        title: 'Prolungare il soggiorno',
        body: 'I soggiorni turistici si possono in genere prolungare oltre i 30 giorni iniziali presentando richiesta al Dipartimento dell’immigrazione e dell’emigrazione a Colombo, oppure online dove disponibile, il che permette di solito un soggiorno totale fino a 90 giorni per turismo, con le proroghe corrette e le tariffe pagate in anticipo.\n\nSuperare la durata consentita senza una proroga approvata può comportare multe e complicazioni alla partenza: richiedete la proroga prima della scadenza dell’autorizzazione attuale, non dopo.',
      },
      {
        title: 'Passaporto e altri requisiti di ingresso',
        body: 'Il passaporto deve in genere essere valido almeno sei mesi dopo la data di arrivo. Tenete con voi la prova di viaggio di proseguimento o di ritorno e di fondi sufficienti per il soggiorno, perché gli agenti dell’immigrazione possono richiederli a discrezione. Una copia stampata o digitale della prenotazione dell’alloggio è un’aggiunta sensata, anche se raramente controllata.\n\nRicontrollate ogni documento sanitario attualmente richiesto prima del viaggio: i requisiti sono cambiati nel tempo e possono variare secondo il paese di partenza.',
      },
      {
        title: 'Errori comuni da evitare',
        body: 'Usare siti di terzi non ufficiali a prezzi gonfiati è l’errore più comune e più evitabile. La tariffa ufficiale governativa dell’ETA è fissa e la procedura richiede pochi minuti sul sito giusto. Inserire male i dati del passaporto, in particolare nomi che non corrispondono esattamente al passaporto, è la causa successiva di richieste ritardate o respinte.\n\nAspettare l’aeroporto per fare richiesta o credere che un ETA valido di un viaggio precedente valga ancora sono due problemi evitabili: fate sempre una nuova richiesta, in anticipo, per ogni soggiorno.',
      },
    ],
    faq: [
      {
        q: 'Serve un visto per visitare lo Sri Lanka?',
        a: 'Sì. Quasi tutti i visitatori devono ottenere un ETA online prima del viaggio su eta.gov.lk, anche se la vostra nazionalità dà diritto all’ETA turistico gratuito di 30 giorni dal 25 maggio 2026. Gratuito non significa presentarsi senza richiesta all’arrivo.',
      },
      {
        q: 'Quanto tempo serve per l’approvazione dell’ETA?',
        a: 'Le richieste turistiche semplici sono spesso approvate entro 24 ore, ma è sensato farle almeno qualche giorno prima della partenza invece che all’ultimo minuto.',
      },
      {
        q: 'Quanto posso restare in Sri Lanka con un ETA turistico?',
        a: 'L’ETA turistico standard consente un soggiorno iniziale fino a 30 giorni, con proroghe in genere possibili presso il Dipartimento dell’immigrazione e dell’emigrazione fino a un totale di circa 90 giorni per turismo.',
      },
      {
        q: 'Posso prolungare il visto dello Sri Lanka dopo l’arrivo?',
        a: 'Sì. Richiedete una proroga presso il Dipartimento dell’immigrazione e dell’emigrazione a Colombo, oppure online dove disponibile, prima della scadenza dell’autorizzazione attuale per evitare multe o complicazioni.',
      },
      {
        q: 'L’ETA dello Sri Lanka è gratuito nel 2026?',
        a: 'Per i cittadini dei 40 paesi elencati (tra cui l’Italia, gran parte dell’UE, il Regno Unito, la Russia, gli Stati Uniti, il Canada, l’India e l’Australia) l’ETA turistico è gratuito dal 25 maggio 2026 per 30 giorni con doppio ingresso. Tutti devono comunque fare richiesta in anticipo su eta.gov.lk. Gli altri passaporti seguono le regole dell’ETA a pagamento.',
      },
      {
        q: 'Quali sono i requisiti di ingresso in Sri Lanka per i viaggiatori europei?',
        a: 'I titolari di passaporto italiano devono ottenere un ETA su eta.gov.lk prima del viaggio. Dal 25 maggio 2026 l’ETA turistico è gratuito per 30 giorni con doppio ingresso, ma la richiesta va fatta in anticipo. Tenete un passaporto valido circa sei mesi e la prova di viaggio di proseguimento.',
      },
      {
        q: 'Dove devo fare richiesta dell’ETA per lo Sri Lanka?',
        a: 'Solo sul sito ufficiale del governo eta.gov.lk. I siti di terzi fanno spesso pagare tariffe molto gonfiate per lo stesso modulo.',
      },
      {
        q: 'Quali sono i requisiti di ingresso in Sri Lanka per un passaporto italiano?',
        a: 'Serve un ETA su eta.gov.lk prima di volare. Dal 25 maggio 2026 l’ETA turistico è gratuito per i passaporti italiani per 30 giorni con doppio ingresso, ma la richiesta va fatta in anticipo.',
      },
      {
        q: 'Potete aiutarmi a pianificare il viaggio una volta approvato l’ETA?',
        a: 'Sì. Inviateci le date: il nostro team locale costruisce un itinerario privato e invia un preventivo gratuito. Prenotate direttamente con noi, senza intermediari.',
      },
    ],
    ctaTitle: 'Lasciateci aiutare con i dettagli pratici',
    ctaBody: 'Una volta approvato l’ETA, il nostro team può organizzare un itinerario attorno alle vostre date esatte, con ritiro in aeroporto e autista guida privato dal momento dell’atterraggio. Prenotate direttamente con il nostro team locale: preventivo gratuito, autista guida che parla inglese, nessun intermediario.',
    ctaLabel: 'Richiedi un preventivo gratuito',
    relatedTours: [
      { pageId: 'tour7', label: 'Tour di 7 giorni in Sri Lanka' },
      { pageId: 'tours', label: 'Tutti i tour privati in Sri Lanka' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: 'Sigiriya, la Roccia del Leone' },
    ],
    relatedGuides: [
      { pageId: 'guideSafety', label: 'Sicurezza in Sri Lanka' },
      { pageId: 'guideBudget', label: 'Budget per un viaggio in Sri Lanka' },
      { pageId: 'guidePrivateDriver', label: 'Autista privato in Sri Lanka' },
    ],
  },

  es: {
    h1: 'Visado y ETA para Sri Lanka: requisitos de entrada y cómo solicitarlo',
    lead: 'Casi todos los visitantes de Sri Lanka siguen necesitando una autorización de viaje electrónica (ETA) antes de embarcar, incluidos los ciudadanos españoles y los de los 40 países que reciben un ETA turístico gratuito de 30 días desde el 25 de mayo de 2026. El trámite es sencillo en el sitio oficial, pero la validez, las reglas de doble entrada y las falsas webs oficiales siguen haciendo tropezar a quien viaja por primera vez.',
    heroAlt: 'Pasaporte y autorización de viaje electrónica ETA para entrar en Sri Lanka',
    sections: [
      {
        title: 'Qué es el ETA y quién lo necesita',
        body: 'La autorización de viaje electrónica (ETA) es el permiso en línea de Sri Lanka previo a la llegada, para turismo, negocios o tránsito. Todos los ciudadanos extranjeros deben obtener un ETA antes de llegar, incluidos los países que ahora lo reciben gratis. Presenta la solicitud solo en el portal oficial eta.gov.lk (o eta.gov.lk/slvisa). Los sitios de terceros que cobran «gastos de gestión» inflados por el mismo formulario son una trampa frecuente.\n\nDesde el 25 de mayo de 2026, los ciudadanos de 40 países, entre ellos Reino Unido, Alemania, Francia, Italia, España, Polonia, Países Bajos, Rusia, Estados Unidos, Canadá, India, Australia y China, pueden obtener un ETA turístico gratuito de 30 días con doble entrada. Maldivas, Seychelles y Singapur siguen recibiendo la tramitación gratuita (ciudadanos maldivos: 90 días). Las tasas pagadas antes del 25 de mayo de 2026 no se reembolsan. El resto de pasaportes sigue las reglas del ETA de pago estándar. Comprueba siempre la lista oficial para tu pasaporte antes de volar.',
      },
      {
        title: 'Cómo y cuándo solicitarlo',
        body: 'Solicítalo en línea al menos unos días antes de la salida, aunque la aprobación suele llegar en 24 horas para las solicitudes turísticas sencillas. Necesitas los datos del pasaporte y un billete de vuelta o de continuación. Si se aplica una tasa, ten lista una tarjeta de crédito o débito válida. Con el régimen turístico gratuito el mismo formulario sigue siendo obligatorio, simplemente sin pago.\n\nImprime o guarda una copia digital de la aprobación para mostrarla en el check in y en inmigración. Algunas aerolíneas han denegado el embarque a pasajeros sin prueba de la aprobación del ETA, aunque inmigración puede comprobarla electrónicamente.',
      },
      {
        title: 'Validez y duración de la estancia',
        body: 'El ETA turístico estándar, incluido el régimen gratuito para los 40 países de la lista, permite una estancia inicial de hasta 30 días desde la primera llegada, con doble entrada dentro de ese periodo (útil para una breve escapada a Maldivas o India). Evita solicitarlo con meses de antelación para un viaje flexible: usa la ventana de aprobación indicada en el sitio oficial.\n\nComprueba en eta.gov.lk la validez exacta y la duración permitida de la estancia antes de reservar los vuelos. Las reglas se actualizan por acto oficial y vale el texto del portal, no los artículos de blogs ni los avisos de las aerolíneas.',
      },
      {
        title: 'Prolongar la estancia',
        body: 'Las estancias turísticas se pueden prolongar normalmente más allá de los 30 días iniciales presentando solicitud en el Departamento de Inmigración y Emigración en Colombo, o en línea donde esté disponible, lo que suele permitir una estancia total de hasta 90 días por turismo, con las prórrogas correctas y las tasas pagadas por adelantado.\n\nSuperar la duración permitida sin una prórroga aprobada puede acarrear multas y complicaciones en la salida: solicita la prórroga antes de que venza la autorización actual, no después.',
      },
      {
        title: 'Pasaporte y otros requisitos de entrada',
        body: 'El pasaporte debe tener normalmente una validez de al menos seis meses tras la fecha de llegada. Lleva contigo la prueba de viaje de continuación o de vuelta y de fondos suficientes para la estancia, porque los agentes de inmigración pueden pedirlos a su discreción. Una copia impresa o digital de la reserva de alojamiento es un añadido sensato, aunque rara vez se controla.\n\nRevisa cualquier documento sanitario exigido en la actualidad antes del viaje: los requisitos han cambiado con el tiempo y pueden variar según el país de salida.',
      },
      {
        title: 'Errores comunes que evitar',
        body: 'Usar sitios de terceros no oficiales a precios inflados es el error más común y más evitable. La tasa oficial gubernamental del ETA es fija y el trámite requiere pocos minutos en el sitio correcto. Introducir mal los datos del pasaporte, en particular nombres que no coinciden exactamente con el pasaporte, es la siguiente causa de solicitudes retrasadas o rechazadas.\n\nEsperar al aeropuerto para solicitarlo o creer que un ETA válido de un viaje anterior sigue valiendo son dos problemas evitables: solicita siempre uno nuevo, con antelación, para cada estancia.',
      },
    ],
    faq: [
      {
        q: '¿Hace falta visado para visitar Sri Lanka?',
        a: 'Sí. Casi todos los visitantes deben obtener un ETA en línea antes del viaje en eta.gov.lk, aunque tu nacionalidad dé derecho al ETA turístico gratuito de 30 días desde el 25 de mayo de 2026. Gratis no significa presentarse sin solicitud a la llegada.',
      },
      {
        q: '¿Cuánto tarda la aprobación del ETA?',
        a: 'Las solicitudes turísticas sencillas suelen aprobarse en 24 horas, pero conviene hacerlas al menos unos días antes de la salida y no a última hora.',
      },
      {
        q: '¿Cuánto tiempo puedo quedarme en Sri Lanka con un ETA turístico?',
        a: 'El ETA turístico estándar permite una estancia inicial de hasta 30 días, con prórrogas normalmente posibles en el Departamento de Inmigración y Emigración hasta un total de unos 90 días por turismo.',
      },
      {
        q: '¿Puedo prolongar el visado de Sri Lanka después de llegar?',
        a: 'Sí. Solicita una prórroga en el Departamento de Inmigración y Emigración en Colombo, o en línea donde esté disponible, antes de que venza la autorización actual para evitar multas o complicaciones.',
      },
      {
        q: '¿Es gratis el ETA de Sri Lanka en 2026?',
        a: 'Para los ciudadanos de los 40 países de la lista (entre ellos España, gran parte de la UE, Reino Unido, Rusia, Estados Unidos, Canadá, India y Australia) el ETA turístico es gratuito desde el 25 de mayo de 2026 durante 30 días con doble entrada. Todos deben solicitarlo igualmente con antelación en eta.gov.lk. El resto de pasaportes sigue las reglas del ETA de pago.',
      },
      {
        q: '¿Cuáles son los requisitos de entrada a Sri Lanka para viajeros europeos?',
        a: 'Los titulares de pasaporte español deben obtener un ETA en eta.gov.lk antes del viaje. Desde el 25 de mayo de 2026 el ETA turístico es gratuito durante 30 días con doble entrada, pero la solicitud debe hacerse con antelación. Mantén un pasaporte con unos seis meses de validez y la prueba de viaje de continuación.',
      },
      {
        q: '¿Dónde debo solicitar el ETA de Sri Lanka?',
        a: 'Solo en el sitio oficial del gobierno eta.gov.lk. Los sitios de terceros suelen cobrar tasas muy infladas por el mismo formulario.',
      },
      {
        q: '¿Cuáles son los requisitos de entrada a Sri Lanka con pasaporte de Latinoamérica?',
        a: 'Depende del país emisor del pasaporte: algunos están en la lista del ETA gratuito y otros siguen el ETA de pago estándar. Consulta la lista oficial en eta.gov.lk antes de volar y solicítalo siempre con antelación.',
      },
      {
        q: '¿Pueden ayudarme a planificar el viaje una vez aprobado el ETA?',
        a: 'Sí. Envíanos las fechas: nuestro equipo local construye un itinerario privado y envía un presupuesto gratuito. Reservas directamente con nosotros, sin intermediarios.',
      },
    ],
    ctaTitle: 'Déjanos ayudarte con los detalles prácticos',
    ctaBody: 'Una vez aprobado el ETA, nuestro equipo puede organizar un itinerario en torno a tus fechas exactas, con recogida en el aeropuerto y conductor guía privado desde el momento del aterrizaje. Reserva directamente con nuestro equipo local: presupuesto gratuito, conductor guía que habla inglés, sin intermediarios.',
    ctaLabel: 'Solicita un presupuesto gratuito',
    relatedTours: [
      { pageId: 'tour7', label: 'Tour de 7 días por Sri Lanka' },
      { pageId: 'tours', label: 'Todos los tours privados por Sri Lanka' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: 'Sigiriya, la Roca del León' },
    ],
    relatedGuides: [
      { pageId: 'guideSafety', label: 'Seguridad en Sri Lanka' },
      { pageId: 'guideBudget', label: 'Presupuesto para viajar a Sri Lanka' },
      { pageId: 'guidePrivateDriver', label: 'Conductor privado en Sri Lanka' },
    ],
  },

  pl: {
    h1: 'Wiza i ETA na Sri Lankę: wymogi wjazdu i jak złożyć wniosek',
    lead: 'Prawie wszyscy odwiedzający Sri Lankę nadal potrzebują elektronicznego zezwolenia na podróż (ETA) przed wejściem na pokład, w tym obywatele Polski i 40 krajów, które od 25 maja 2026 otrzymują bezpłatne turystyczne ETA na 30 dni. Procedura jest prosta na oficjalnej stronie, ale ważność, zasady podwójnego wjazdu i fałszywe strony rządowe nadal potrafią zaskoczyć podróżujących po raz pierwszy.',
    heroAlt: 'Paszport i elektroniczne zezwolenie na podróż ETA do wjazdu na Sri Lankę',
    sections: [
      {
        title: 'Czym jest ETA i kto go potrzebuje',
        body: 'Elektroniczne zezwolenie na podróż (ETA) to internetowe pozwolenie Sri Lanki przed przyjazdem, w celach turystycznych, biznesowych lub tranzytowych. Wszyscy cudzoziemcy muszą uzyskać ETA przed przylotem, także z krajów, które teraz otrzymują je bezpłatnie. Składaj wniosek wyłącznie na oficjalnym portalu eta.gov.lk (lub eta.gov.lk/slvisa). Strony osób trzecich, które pobierają zawyżone „opłaty serwisowe” za ten sam formularz, to częsta pułapka.\n\nOd 25 maja 2026 obywatele 40 krajów, wśród nich Wielkiej Brytanii, Niemiec, Francji, Włoch, Hiszpanii, Polski, Holandii, Rosji, Stanów Zjednoczonych, Kanady, Indii, Australii i Chin, mogą uzyskać bezpłatne turystyczne ETA na 30 dni z podwójnym wjazdem. Malediwy, Seszele i Singapur nadal korzystają z bezpłatnego rozpatrzenia (obywatele Malediwów: 90 dni). Opłaty wniesione przed 25 maja 2026 nie podlegają zwrotowi. Pozostałe paszporty podlegają standardowym zasadom płatnego ETA. Zawsze sprawdź oficjalną listę dla swojego paszportu przed lotem.',
      },
      {
        title: 'Jak i kiedy składać wniosek',
        body: 'Składaj wniosek online co najmniej kilka dni przed wyjazdem, choć zgoda jest często wydawana w ciągu 24 godzin przy prostych wnioskach turystycznych. Potrzebujesz danych paszportowych i biletu powrotnego lub dalszej podróży. Jeśli obowiązuje opłata, miej gotową ważną kartę kredytową lub debetową. W bezpłatnym trybie turystycznym ten sam formularz nadal jest obowiązkowy, tylko bez płatności.\n\nWydrukuj lub zapisz cyfrową kopię zgody, by pokazać ją przy odprawie i kontroli granicznej. Niektóre linie lotnicze odmawiały wejścia na pokład pasażerom bez dowodu zgody ETA, choć kontrola graniczna może ją sprawdzić elektronicznie.',
      },
      {
        title: 'Ważność i długość pobytu',
        body: 'Standardowe turystyczne ETA, w tym bezpłatny tryb dla 40 wymienionych krajów, pozwala na początkowy pobyt do 30 dni od pierwszego przyjazdu, z podwójnym wjazdem w tym okresie (przydatne przy krótkiej wycieczce na Malediwy lub do Indii). Unikaj składania wniosku z wielomiesięcznym wyprzedzeniem przy elastycznej podróży: skorzystaj z okna zatwierdzenia podanego na oficjalnej stronie.\n\nSprawdź na eta.gov.lk dokładną ważność i dozwoloną długość pobytu przed rezerwacją lotów. Zasady są aktualizowane aktem urzędowym, a wiążący jest tekst portalu, a nie artykuły na blogach ani komunikaty linii lotniczych.',
      },
      {
        title: 'Przedłużenie pobytu',
        body: 'Pobyty turystyczne można zwykle przedłużyć poza początkowe 30 dni, składając wniosek do Departamentu Imigracji i Emigracji w Kolombo albo online, tam gdzie to możliwe, co zazwyczaj pozwala na łączny pobyt do 90 dni w celach turystycznych, przy właściwych przedłużeniach i opłatach wniesionych z góry.\n\nPrzekroczenie dozwolonego czasu bez zatwierdzonego przedłużenia może skutkować karami i komplikacjami przy wylocie: składaj wniosek o przedłużenie przed wygaśnięciem obecnego zezwolenia, a nie po.',
      },
      {
        title: 'Paszport i inne wymogi wjazdu',
        body: 'Paszport musi być zazwyczaj ważny co najmniej sześć miesięcy po dacie przyjazdu. Miej przy sobie dowód dalszej lub powrotnej podróży oraz wystarczających środków na pobyt, bo funkcjonariusze imigracyjni mogą o nie poprosić według uznania. Wydrukowana lub cyfrowa kopia rezerwacji noclegu to rozsądny dodatek, choć rzadko sprawdzany.\n\nSprawdź przed podróżą wszelkie dokumenty zdrowotne wymagane obecnie: wymogi zmieniały się z czasem i mogą się różnić zależnie od kraju wylotu.',
      },
      {
        title: 'Częste błędy, których warto unikać',
        body: 'Korzystanie z nieoficjalnych stron osób trzecich po zawyżonych cenach to najczęstszy i najłatwiejszy do uniknięcia błąd. Oficjalna rządowa opłata za ETA jest stała, a procedura zajmuje kilka minut na właściwej stronie. Błędne wpisanie danych paszportowych, w szczególności imion niezgodnych dokładnie z paszportem, to kolejna przyczyna opóźnionych lub odrzuconych wniosków.\n\nCzekanie z wnioskiem do lotniska albo wiara, że ważne ETA z poprzedniej podróży nadal obowiązuje, to dwa możliwe do uniknięcia problemy: zawsze składaj nowy wniosek z wyprzedzeniem na każdy pobyt.',
      },
    ],
    faq: [
      {
        q: 'Czy potrzebna jest wiza, by odwiedzić Sri Lankę?',
        a: 'Tak. Prawie wszyscy odwiedzający muszą uzyskać ETA online przed podróżą na eta.gov.lk, nawet jeśli Twoje obywatelstwo daje prawo do bezpłatnego turystycznego ETA na 30 dni od 25 maja 2026. Bezpłatne nie oznacza przyjazdu bez wniosku.',
      },
      {
        q: 'Ile trwa zatwierdzenie ETA?',
        a: 'Proste wnioski turystyczne są często zatwierdzane w ciągu 24 godzin, ale rozsądnie jest złożyć je co najmniej kilka dni przed wyjazdem, a nie w ostatniej chwili.',
      },
      {
        q: 'Jak długo mogę zostać na Sri Lance z turystycznym ETA?',
        a: 'Standardowe turystyczne ETA pozwala na początkowy pobyt do 30 dni, z przedłużeniami zwykle możliwymi w Departamencie Imigracji i Emigracji do łącznie około 90 dni w celach turystycznych.',
      },
      {
        q: 'Czy mogę przedłużyć wizę na Sri Lankę po przyjeździe?',
        a: 'Tak. Złóż wniosek o przedłużenie w Departamencie Imigracji i Emigracji w Kolombo albo online, gdzie to możliwe, przed wygaśnięciem obecnego zezwolenia, by uniknąć kar lub komplikacji.',
      },
      {
        q: 'Czy ETA na Sri Lankę jest bezpłatne w 2026 roku?',
        a: 'Dla obywateli 40 wymienionych krajów (w tym Polski, większości UE, Wielkiej Brytanii, Rosji, Stanów Zjednoczonych, Kanady, Indii i Australii) turystyczne ETA jest bezpłatne od 25 maja 2026 na 30 dni z podwójnym wjazdem. Wszyscy i tak muszą złożyć wniosek z wyprzedzeniem na eta.gov.lk. Pozostałe paszporty podlegają zasadom płatnego ETA.',
      },
      {
        q: 'Jakie są wymogi wjazdu na Sri Lankę dla podróżnych z Europy?',
        a: 'Posiadacze polskiego paszportu muszą uzyskać ETA na eta.gov.lk przed podróżą. Od 25 maja 2026 turystyczne ETA jest bezpłatne na 30 dni z podwójnym wjazdem, ale wniosek trzeba złożyć z wyprzedzeniem. Miej paszport ważny około sześciu miesięcy i dowód dalszej podróży.',
      },
      {
        q: 'Gdzie należy złożyć wniosek o ETA na Sri Lankę?',
        a: 'Tylko na oficjalnej stronie rządowej eta.gov.lk. Strony osób trzecich często pobierają mocno zawyżone opłaty za ten sam formularz.',
      },
      {
        q: 'Jakie są wymogi wjazdu na Sri Lankę dla polskiego paszportu?',
        a: 'Potrzebne jest ETA na eta.gov.lk przed lotem. Od 25 maja 2026 turystyczne ETA jest bezpłatne dla polskich paszportów na 30 dni z podwójnym wjazdem, ale wniosek trzeba złożyć z wyprzedzeniem.',
      },
      {
        q: 'Czy możecie pomóc w planowaniu podróży po zatwierdzeniu ETA?',
        a: 'Tak. Wyślij nam terminy: nasz lokalny zespół buduje prywatną trasę i wysyła bezpłatną wycenę. Rezerwujesz bezpośrednio u nas, bez pośredników.',
      },
    ],
    ctaTitle: 'Pomożemy w praktycznych szczegółach',
    ctaBody: 'Po zatwierdzeniu ETA nasz zespół może zorganizować trasę wokół Twoich dokładnych terminów, z odbiorem z lotniska i prywatnym kierowcą przewodnikiem od momentu lądowania. Rezerwuj bezpośrednio u naszego lokalnego zespołu: bezpłatna wycena, kierowca przewodnik mówiący po angielsku, bez pośredników.',
    ctaLabel: 'Poproś o bezpłatną wycenę',
    relatedTours: [
      { pageId: 'tour7', label: 'Wycieczka 7 dni po Sri Lance' },
      { pageId: 'tours', label: 'Wszystkie prywatne wycieczki po Sri Lance' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: 'Sigiriya, Lwia Skała' },
    ],
    relatedGuides: [
      { pageId: 'guideSafety', label: 'Bezpieczeństwo na Sri Lance' },
      { pageId: 'guideBudget', label: 'Budżet na podróż na Sri Lankę' },
      { pageId: 'guidePrivateDriver', label: 'Prywatny kierowca na Sri Lance' },
    ],
  },

  ru: {
    h1: 'Виза на Шри Ланку и ETA: правила въезда для россиян и как подать заявку',
    lead: 'Почти всем гостям Шри Ланки перед вылетом нужно электронное разрешение на поездку (ETA), в том числе гражданам России и ещё 39 стран: с 25 мая 2026 года туристическая ETA бесплатна, действует 30 дней и даёт право на двойной въезд. На официальном сайте процедура простая, но срок действия, двойной въезд и поддельные сайты всё равно сбивают с толку тех, кто едет впервые.',
    heroAlt: 'Паспорт и электронное разрешение ETA для въезда на Шри Ланку',
    sections: [
      {
        title: 'Что такое ETA и кому она нужна',
        body: 'Электронное разрешение на поездку (ETA) это онлайн разрешение Шри Ланки, которое нужно получить до прибытия для туризма, бизнеса или транзита. Все иностранцы должны оформить ETA до вылета, даже если их страна входит в список бесплатных. Подавайте заявку только на официальном правительственном портале eta.gov.lk. Сторонние сайты, которые берут завышенные «сервисные сборы» за ту же анкету, это частая ловушка.\n\nС 25 мая 2026 года граждане 40 стран, среди которых Великобритания, Германия, Франция, Италия, Испания, Польша, Нидерланды, Россия, США, Канада, Индия, Австралия и Китай, могут получить бесплатную туристическую ETA на 30 дней с двойным въездом. Мальдивы, Сейшелы и Сингапур по прежнему оформляют её бесплатно (для граждан Мальдив срок 90 дней). Сборы, уплаченные до 25 мая 2026 года, не возвращаются. Остальные паспорта подпадают под обычные правила платной ETA. Перед вылетом всегда проверяйте официальный список для вашего паспорта.',
      },
      {
        title: 'Как и когда подавать заявку',
        body: 'Подавайте заявку онлайн минимум за несколько дней до вылета, хотя простые туристические заявки часто одобряют в течение 24 часов. Понадобятся данные паспорта и подтверждение обратного или дальнейшего билета. Если взимается сбор, подготовьте действующую банковскую карту. В бесплатном туристическом режиме анкету всё равно нужно заполнить, просто без оплаты.\n\nРаспечатайте одобрение или сохраните его в телефоне, чтобы показать на регистрации и на границе. Некоторые авиакомпании отказывали в посадке пассажирам без подтверждения ETA, хотя пограничная служба может проверить её и в электронной системе.',
      },
      {
        title: 'Срок действия и длительность пребывания',
        body: 'Стандартная туристическая ETA, в том числе бесплатная для 40 перечисленных стран, позволяет находиться в стране до 30 дней с момента первого въезда и даёт право на двойной въезд в этот период (удобно, если вы планируете короткую поездку на Мальдивы или в Индию). Не подавайте заявку слишком рано, если планы гибкие: ориентируйтесь на окно одобрения, указанное на официальном сайте.\n\nТочный срок действия и допустимую длительность пребывания проверьте на eta.gov.lk до покупки билетов. Правила меняются официальными постановлениями, и решающую силу имеет текст портала, а не статьи в блогах или сообщения авиакомпаний.',
      },
      {
        title: 'Как продлить пребывание',
        body: 'Туристическое пребывание обычно можно продлить сверх первых 30 дней, обратившись в Департамент иммиграции и эмиграции в Коломбо или онлайн, где это доступно. Как правило, общий срок для туризма может составить до 90 дней при своевременных продлениях и оплаченных заранее сборах.\n\nПревышение разрешённого срока без оформленного продления может привести к штрафам и осложнениям при вылете, поэтому подавайте заявку на продление до окончания текущего разрешения, а не после.',
      },
      {
        title: 'Паспорт и другие требования',
        body: 'Паспорт, как правило, должен быть действителен не менее шести месяцев после даты прибытия. Держите при себе подтверждение дальнейшего или обратного билета и достаточных средств на время поездки, потому что сотрудники иммиграционной службы вправе их запросить. Распечатанное или электронное подтверждение проживания разумно взять с собой, хотя его проверяют редко.\n\nПеред поездкой уточните любые медицинские документы, которые могут требоваться сейчас: правила менялись со временем и могут зависеть от страны вылета.',
      },
      {
        title: 'Частые ошибки, которых стоит избегать',
        body: 'Самая частая и легко устранимая ошибка это неофициальные сайты третьих лиц с завышенными ценами. Официальный правительственный сбор за ETA фиксированный, а оформление на правильном сайте занимает несколько минут. Ещё одна причина задержек и отказов: неверно введённые данные паспорта, особенно имя, которое не совпадает с паспортом буква в букву.\n\nДве проблемы, которых легко избежать: подавать заявку уже в аэропорту и считать, что ETA от прошлой поездки действует снова. На каждую поездку подавайте новую заявку заранее.',
      },
    ],
    faq: [
      {
        q: 'Нужна ли виза, чтобы поехать на Шри Ланку?',
        a: 'Да. Почти всем туристам нужно оформить ETA онлайн на eta.gov.lk до поездки, даже если ваше гражданство даёт право на бесплатную туристическую ETA на 30 дней с 25 мая 2026 года. Бесплатно не значит, что можно приехать без заявки.',
      },
      {
        q: 'Сколько времени занимает одобрение ETA?',
        a: 'Простые туристические заявки часто одобряют в течение 24 часов, но разумно подать их минимум за несколько дней до отъезда, а не в последний момент.',
      },
      {
        q: 'Сколько можно оставаться на Шри Ланке с туристической ETA?',
        a: 'Стандартная туристическая ETA даёт до 30 дней первоначального пребывания, а продление в Департаменте иммиграции и эмиграции обычно возможно примерно до 90 дней в общей сложности для туризма.',
      },
      {
        q: 'Можно ли продлить визу на Шри Ланку после прибытия?',
        a: 'Да. Подайте заявку на продление в Департамент иммиграции и эмиграции в Коломбо или онлайн, где это возможно, до окончания текущего разрешения, чтобы избежать штрафов и осложнений.',
      },
      {
        q: 'Бесплатна ли ETA на Шри Ланку в 2026 году?',
        a: 'Для граждан 40 перечисленных стран (включая Россию, большинство стран ЕС, Великобританию, США, Канаду, Индию и Австралию) туристическая ETA бесплатна с 25 мая 2026 года на 30 дней с двойным въездом. Всем всё равно нужно подать заявку заранее на eta.gov.lk. Остальные паспорта подпадают под правила платной ETA.',
      },
      {
        q: 'Какие правила въезда на Шри Ланку действуют для россиян?',
        a: 'Владельцы российского паспорта должны оформить ETA на eta.gov.lk до поездки. С 25 мая 2026 года туристическая ETA бесплатна на 30 дней с двойным въездом, но подать заявку нужно заранее. Паспорт должен быть действителен около шести месяцев, а при себе нужно иметь подтверждение дальнейшего билета.',
      },
      {
        q: 'Где подавать заявку на ETA для Шри Ланки?',
        a: 'Только на официальном правительственном сайте eta.gov.lk. Сторонние сайты часто берут сильно завышенные сборы за ту же анкету.',
      },
      {
        q: 'Нужна ли виза на Шри Ланку для граждан России в 2026 году?',
        a: 'Нужна ETA на eta.gov.lk до вылета. С 25 мая 2026 года туристическая ETA бесплатна для российских паспортов на 30 дней с двойным въездом, но заявку нужно подать заранее.',
      },
      {
        q: 'Поможете ли вы спланировать поездку после одобрения ETA?',
        a: 'Да. Пришлите даты, и наша местная команда составит частный маршрут и отправит бесплатный расчёт. Вы бронируете напрямую у нас, без посредников.',
      },
    ],
    ctaTitle: 'Поможем с практическими деталями',
    ctaBody: 'Когда ETA одобрена, наша команда построит маршрут под ваши точные даты, с встречей в аэропорту и частным водителем гидом с момента посадки. Бронируйте напрямую у нашей местной команды: бесплатный расчёт, водитель гид говорит по английски, без посредников.',
    ctaLabel: 'Получить бесплатный расчёт',
    relatedTours: [
      { pageId: 'tour7', label: '7 дневный частный тур' },
      { pageId: 'tours', label: 'Все частные туры по Шри Ланке' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: 'Сигирия, Львиная скала' },
    ],
    relatedGuides: [
      { pageId: 'guideSafety', label: 'Безопасность на Шри Ланке' },
      { pageId: 'guideBudget', label: 'Бюджет поездки' },
      { pageId: 'guidePrivateDriver', label: 'Частный водитель гид' },
    ],
  },

  nl: {
    h1: 'Visum en ETA voor Sri Lanka: inreisregels en hoe u aanvraagt',
    lead: 'Bijna alle bezoekers van Sri Lanka hebben vóór het instappen een elektronische reisautorisatie (ETA) nodig, ook Nederlanders en reizigers uit 39 andere landen: vanaf 25 mei 2026 is de toeristische ETA gratis, 30 dagen geldig en geschikt voor dubbele binnenkomst. De procedure is eenvoudig op de officiële website, maar geldigheid, dubbele binnenkomst en nepwebsites zorgen bij wie voor het eerst reist nog steeds voor verwarring.',
    heroAlt: 'Paspoort en elektronische reisautorisatie ETA voor inreis op Sri Lanka',
    sections: [
      {
        title: 'Wat is een ETA en wie heeft er een nodig',
        body: 'De elektronische reisautorisatie (ETA) is de online toestemming van Sri Lanka die u vóór aankomst nodig hebt voor toerisme, zaken of transit. Alle buitenlanders moeten vóór vertrek een ETA aanvragen, ook als hun land op de lijst voor gratis ETA staat. Vraag uitsluitend aan via het officiële overheidsportaal eta.gov.lk. Websites van derden die hoge servicekosten rekenen voor hetzelfde formulier zijn een veelvoorkomende valkuil.\n\nSinds 25 mei 2026 kunnen burgers van 40 landen, waaronder het Verenigd Koninkrijk, Duitsland, Frankrijk, Italië, Spanje, Polen, Nederland, Rusland, de Verenigde Staten, Canada, India, Australië en China, een gratis toeristische ETA van 30 dagen met dubbele binnenkomst krijgen. De Malediven, de Seychellen en Singapore krijgen de ETA nog steeds gratis (voor Malediviërs geldt 90 dagen). Kosten die vóór 25 mei 2026 zijn betaald, worden niet terugbetaald. Andere paspoorten vallen onder de gewone regels voor een betaalde ETA. Controleer vóór vertrek altijd de officiële lijst voor uw paspoort.',
      },
      {
        title: 'Hoe en wanneer aanvragen',
        body: 'Vraag online aan, liefst enkele dagen voor vertrek, al worden eenvoudige toeristische aanvragen vaak binnen 24 uur goedgekeurd. U hebt uw paspoortgegevens en een retour of vervolgticket nodig. Als er kosten gelden, houd dan een geldige creditcard of betaalpas bij de hand. In de gratis toeristische variant moet u het formulier nog steeds invullen, alleen zonder betaling.\n\nPrint de goedkeuring of bewaar haar op uw telefoon om te tonen bij het inchecken en de grenscontrole. Sommige luchtvaartmaatschappijen hebben passagiers zonder bewijs van de ETA de toegang tot het vliegtuig geweigerd, al kan de grensdienst de goedkeuring ook elektronisch controleren.',
      },
      {
        title: 'Geldigheid en verblijfsduur',
        body: 'De standaard toeristische ETA, ook de gratis variant voor de 40 genoemde landen, geeft een eerste verblijf tot 30 dagen vanaf de eerste binnenkomst, met dubbele binnenkomst in die periode (handig als u een kort tripje naar de Malediven of India maakt). Vraag niet te vroeg aan als uw plannen nog flexibel zijn: houd u aan het goedkeuringsvenster op de officiële website.\n\nControleer de exacte geldigheid en toegestane verblijfsduur op eta.gov.lk voordat u vluchten boekt. De regels wijzigen via officiële besluiten en de tekst van het portaal is bepalend, niet blogartikelen of mededelingen van luchtvaartmaatschappijen.',
      },
      {
        title: 'Uw verblijf verlengen',
        body: 'Een toeristisch verblijf kan meestal langer dan de eerste 30 dagen worden gemaakt door een aanvraag bij het Department of Immigration and Emigration in Colombo of online, waar dat mogelijk is. Doorgaans kan het totale verblijf voor toerisme oplopen tot ongeveer 90 dagen, met tijdige verlengingen en vooraf betaalde kosten.\n\nWie de toegestane tijd overschrijdt zonder goedgekeurde verlenging, kan boetes en problemen bij vertrek krijgen. Vraag daarom de verlenging aan vóórdat de huidige toestemming afloopt, niet erna.',
      },
      {
        title: 'Paspoort en andere inreiseisen',
        body: 'Uw paspoort moet doorgaans nog minstens zes maanden geldig zijn na de aankomstdatum. Houd een bewijs van vervolg of retourvlucht en voldoende financiële middelen bij u, want immigratiemedewerkers mogen daar naar vragen. Een uitgeprinte of digitale bevestiging van uw verblijf is verstandig, al wordt die zelden gecontroleerd.\n\nControleer vóór de reis welke gezondheidsdocumenten op dat moment vereist zijn: de regels zijn in de loop der tijd veranderd en kunnen afhangen van het land van vertrek.',
      },
      {
        title: 'Veelgemaakte fouten die u kunt vermijden',
        body: 'De meest voorkomende en makkelijkst te vermijden fout is het gebruik van onofficiële websites van derden met opgeblazen prijzen. De officiële overheidskosten voor een ETA zijn vast en de aanvraag op de juiste site duurt enkele minuten. Onjuist ingevoerde paspoortgegevens, vooral namen die niet letter voor letter overeenkomen met het paspoort, zijn een andere oorzaak van vertraagde of afgewezen aanvragen.\n\nTwee vermijdbare problemen: pas op het vliegveld aanvragen en denken dat een ETA van een eerdere reis nog geldt. Vraag voor elke reis tijdig een nieuwe aan.',
      },
    ],
    faq: [
      {
        q: 'Heb ik een visum nodig voor Sri Lanka?',
        a: 'Ja. Bijna alle toeristen moeten vóór de reis online een ETA aanvragen op eta.gov.lk, ook als uw nationaliteit sinds 25 mei 2026 recht geeft op een gratis toeristische ETA van 30 dagen. Gratis betekent niet dat u zonder aanvraag kunt aankomen.',
      },
      {
        q: 'Hoe lang duurt de goedkeuring van een ETA?',
        a: 'Eenvoudige toeristische aanvragen worden vaak binnen 24 uur goedgekeurd, maar het is verstandig om minstens enkele dagen voor vertrek aan te vragen in plaats van op het laatste moment.',
      },
      {
        q: 'Hoe lang mag ik met een toeristische ETA op Sri Lanka blijven?',
        a: 'De standaard toeristische ETA geeft een eerste verblijf tot 30 dagen. Verlengen bij het Department of Immigration and Emigration is meestal mogelijk tot in totaal ongeveer 90 dagen voor toerisme.',
      },
      {
        q: 'Kan ik mijn visum voor Sri Lanka na aankomst verlengen?',
        a: 'Ja. Vraag de verlenging aan bij het Department of Immigration and Emigration in Colombo of online, waar dat kan, vóórdat de huidige toestemming afloopt, om boetes of problemen te vermijden.',
      },
      {
        q: 'Is de ETA voor Sri Lanka in 2026 gratis?',
        a: 'Voor burgers van de 40 genoemde landen (waaronder Nederland, de meeste EU landen, het Verenigd Koninkrijk, de VS, Canada, India en Australië) is de toeristische ETA sinds 25 mei 2026 gratis, voor 30 dagen met dubbele binnenkomst. Iedereen moet toch vooraf aanvragen op eta.gov.lk. Andere paspoorten vallen onder de regels voor een betaalde ETA.',
      },
      {
        q: 'Wat zijn de inreisregels voor Sri Lanka voor Nederlanders?',
        a: 'Houders van een Nederlands paspoort moeten vóór de reis een ETA aanvragen op eta.gov.lk. Sinds 25 mei 2026 is de toeristische ETA gratis voor 30 dagen met dubbele binnenkomst, maar u moet vooraf aanvragen. Zorg voor een paspoort dat nog ongeveer zes maanden geldig is en een bewijs van vervolgreis.',
      },
      {
        q: 'Waar vraag ik de ETA voor Sri Lanka aan?',
        a: 'Alleen op de officiële overheidswebsite eta.gov.lk. Websites van derden rekenen vaak veel hogere kosten voor hetzelfde formulier.',
      },
      {
        q: 'Heb ik als Nederlander een visum nodig voor Sri Lanka in 2026?',
        a: 'U hebt een ETA nodig via eta.gov.lk vóór vertrek. Sinds 25 mei 2026 is de toeristische ETA gratis voor Nederlandse paspoorten, 30 dagen met dubbele binnenkomst, maar u moet vooraf aanvragen.',
      },
      {
        q: 'Kunt u helpen met plannen nadat mijn ETA is goedgekeurd?',
        a: 'Ja. Stuur ons uw data en ons lokale team stelt een privéroute samen en stuurt een gratis offerte. U boekt rechtstreeks bij ons, zonder tussenpersonen.',
      },
    ],
    ctaTitle: 'Wij helpen met de praktische details',
    ctaBody: 'Zodra uw ETA is goedgekeurd, bouwt ons team een route rond uw exacte data, met ophalen op het vliegveld en een privéchauffeur gids vanaf het moment dat u landt. Boek rechtstreeks bij ons lokale team: gratis offerte, Engels sprekende chauffeur gids, geen tussenpersonen.',
    ctaLabel: 'Vraag een gratis offerte aan',
    relatedTours: [
      { pageId: 'tour7', label: '7 daagse privérondreis' },
      { pageId: 'tours', label: 'Alle privérondreizen Sri Lanka' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: 'Sigiriya, de Leeuwenrots' },
    ],
    relatedGuides: [
      { pageId: 'guideSafety', label: 'Veiligheid op Sri Lanka' },
      { pageId: 'guideBudget', label: 'Reisbudget' },
      { pageId: 'guidePrivateDriver', label: 'Privéchauffeur' },
    ],
  },
  ja: {
    h1: 'スリランカの入国条件：ETA、ビザ、申請方法',
    lead:
      'ほぼすべての訪問者は、搭乗前に、電子渡航認証（ETA）が必要で、英国の国籍者と、2026年5月25日から30日間の観光ETAが無料になる40か国も含みます。公式サイトでの手続きは簡単ですが、有効期間、2回入国のルール、公式を装った非公式サイトは、初めての旅行者を悩ませ続けます。',
    heroAlt: 'スリランカ旅行のために用意した、パスポートと渡航書類',
    sections: [
      {
        title: 'ETAとは何か、誰が必要か',
        body: '電子渡航認証（ETA）は、観光、ビジネス、乗り継ぎのための、スリランカのオンライン事前入国許可です。すべての外国籍の方は、現在無料になる国を含め、到着前にETAを取得する必要があります。申請は、公式ポータルのeta.gov.lk（またはeta.gov.lk/slvisa）のみで行ってください。同じ書式に、水増しした「手数料」を請求する第三者のサイトは、よくある罠です。\n\n2026年5月25日から、英国、ドイツ、フランス、イタリア、スペイン、ポーランド、オランダ、ロシア、米国、カナダ、インド、オーストラリア、中国を含む40か国の国籍者は、30日間、2回入国の観光ETAを無料で取得できます。モルディブ、セーシェル、シンガポールも、引き続き無料で処理されます（モルディブ国籍は90日間）。2026年5月25日より前に支払った料金は、返金されません。それ以外のパスポートは、標準の有料ETAのルールに従います。出発前に、必ずご自身のパスポートの公式リストを再確認してください。',
      },
      {
        title: '申請の方法と時期',
        body: '出発の少なくとも数日前に、オンラインで申請してください。簡単な観光の申請は、24時間以内に承認されることが多いです。パスポートの情報と、帰国または次の目的地への航空券の日程が必要です。料金がかかる場合は、有効なクレジットカードまたはデビットカードをご用意ください。無料の観光の制度でも、同じ書式は必要で、支払いが不要なだけです。\n\n承認の控えを印刷または保存し、チェックインと入国審査で提示できるようにしてください。入国審査自体は電子的に確認できますが、航空会社が、ETAの承認の証明を提示できない乗客の搭乗を断った例があります。',
      },
      {
        title: '有効期間と滞在期間',
        body: '無料の制度を含む、リストにある40か国の標準の観光ETAは、最初の入国から最大30日間の滞在を認め、その期間内の2回入国が可能です（モルディブやインドへの短い旅に便利です）。柔軟な旅行の数か月前に申請するのは避け、公式サイトに記載された承認の期間を使用してください。\n\n航空券を予約する前に、eta.gov.lkで、正確な最新の有効期間と認められる滞在を確認してください。規則は官報で更新され、ブログや航空会社の噂ではなく、ポータルの文面が正しい情報源です。',
      },
      {
        title: '滞在の延長',
        body: '観光の滞在は、一般的に、最初の30日を超えて、コロンボの入国管理局での申請、または利用できる場合はオンラインで延長でき、通常、正しい延長手続きと料金の事前の支払いにより、観光で最大90日間の滞在が認められます。\n\n承認された延長のない超過滞在は、罰金と出国時の面倒につながる可能性があるため、現在の認証が切れる前に、延長を申請してください。',
      },
      {
        title: 'パスポートとその他の入国条件',
        body: 'パスポートは、一般的に、到着日から少なくとも6か月の有効期間が必要で、入国審査官が任意に求めることがあるため、次の目的地または帰国の航空券と、滞在に十分な資金の証明を携帯してください。めったに確認されなくても、宿泊の予約の印刷物またはデジタルコピーを持つのが賢明です。\n\n健康に関する書類は、時間とともに変わり、出発国によっても異なるため、旅行の前に、現在必要なものを再確認してください。',
      },
      {
        title: '避けたいよくある間違い',
        body: '非公式の第三者のサイトで、水増しした料金で申請するのが、最もよくある、避けられる間違いです。公式のETA料金は固定で、正しいサイトでの手続きには数分しかかかりません。パスポートの情報の入力ミス、特にパスポートと正確に一致しない名前は、申請の遅れや却下の次に多い原因です。\n\n申請を空港まで後回しにする、または前回の旅行の有効なETAがまだ使えると考えることは、どちらも避けられる問題です。訪問のたびに、事前に、新たに申請してください。',
      },
    ],
    faq: [
      {
        q: 'スリランカを訪れるのに、ビザは必要ですか？',
        a: 'はい。国籍が、2026年5月25日からの30日間無料の観光ETAの対象でも、ほぼすべての訪問者は、渡航前にeta.gov.lkでオンラインでETAを取得する必要があります。無料は、到着時にそのまま入国できるという意味ではありません。',
      },
      {
        q: 'ETAの承認には、どのくらいかかりますか？',
        a: '簡単な観光の申請は、24時間以内に承認されることが多いですが、直前ではなく、出発の少なくとも数日前に申請するのが賢明です。',
      },
      {
        q: '観光ETAで、スリランカに何日間滞在できますか？',
        a: '標準の観光ETAは、最初の最大30日間の滞在を認め、延長は、一般的に入国管理局を通じて、観光の合計約90日間まで利用できます。',
      },
      {
        q: '到着後に、スリランカのビザを延長できますか？',
        a: 'はい。現在の認証が切れる前に、罰金や面倒を避けるため、コロンボの入国管理局、または利用できる場合はオンラインで、延長を申請してください。',
      },
      {
        q: '2026年のスリランカのETAは、無料ですか？',
        a: 'リストにある40か国（英国、EUの大部分、ロシア、米国、カナダ、インド、オーストラリアを含む）の国籍者は、2026年5月25日から、観光ETAが30日間、2回入国で無料です。誰もが、eta.gov.lkで事前に申請します。それ以外のパスポートは、有料のETAのルールに従います。',
      },
      {
        q: 'ヨーロッパからの旅行者向けの、スリランカの入国条件は何ですか？',
        a: '英国のパスポート保持者は、渡航前にeta.gov.lkでETAを取得する必要があります。2026年5月25日から、観光ETAは30日間、2回入国で無料ですが、事前の申請は必要です。パスポートの約6か月の有効期間と、次の目的地への航空券の証明を、お持ちください。',
      },
      {
        q: 'スリランカのETAは、どこで申請すべきですか？',
        a: '公式の政府のサイト、eta.gov.lkのみです。第三者のサイトは、同じ書式に、大幅に水増しした料金を請求することがよくあります。',
      },
      {
        q: '英国のパスポート保持者の、スリランカの入国条件は何ですか？',
        a: '搭乗前に、eta.gov.lkでETAが必要です。2026年5月25日から、英国のパスポートの観光ETAは、30日間、2回入国で無料ですが、事前の申請は必要です。',
      },
      {
        q: 'ETAが承認された後、旅行の計画を手伝ってもらえますか？',
        a: 'はい。日程をお知らせいただければ、現地チームが貸切ルートを作成し、無料でお見積もりをお送りします。仲介なしで、直接ご予約いただけます。',
      },
    ],
    ctaTitle: '実際の手配をお手伝いします',
    ctaBody: 'ETAが承認されたら、現地のチームが、到着の瞬間から、空港でのお迎えと専用車のドライバーガイド付きで、正確な旅行日程に合わせた旅程を計画します。現地チームに直接ご予約ください。無料でお見積もり、英語を話すドライバーガイド、仲介なしです。',
    ctaLabel: '無料でお見積もり',
    relatedTours: [
      { pageId: 'tour7', label: '7日間のスリランカ貸切ツアー' },
      { pageId: 'tours', label: 'スリランカ貸切ツアーの全プラン' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: 'シーギリヤ' },
    ],
    relatedGuides: [
      { pageId: 'guideSafety', label: 'スリランカの安全ガイド' },
      { pageId: 'guideBudget', label: 'スリランカの低予算旅行ガイド' },
      { pageId: 'guidePrivateDriver', label: 'スリランカの専用車ドライバーガイド' },
    ],
  },
  zh: {
    h1: '斯里蘭卡入境須知：ETA、簽證與申請方式',
    lead:
      '大多數造訪斯里蘭卡的旅客，登機前仍需要電子旅行許可（ETA）。申請流程在官方網站上很直接，但有效期、雙次入境規定，以及冒牌的非官方網站，仍然會讓初次旅行者踩雷。請務必在出發前，到官方網站確認適用於您護照的最新規定。',
    heroAlt: '為斯里蘭卡旅行準備好的護照與旅行文件',
    sections: [
      {
        title: 'ETA是什麼，誰需要申請',
        body:
          '電子旅行許可（ETA）是斯里蘭卡針對旅遊、商務或過境的線上入境前許可。外國旅客通常需要在抵達前取得ETA，具體規定依國籍而異，也可能隨時調整。請只在官方入口網站eta.gov.lk申請。第三方網站為同一份表格收取過高的「服務費」，是常見的陷阱。\n\n費用、免費方案與適用國家的名單可能改變，所以請不要依賴部落格、論壇或第三方網站。出發前，請在官方網站與您的航空公司確認適用於您護照的最新規定。',
      },
      {
        title: '如何申請與何時申請',
        body:
          '請在出發前至少幾天上網申請，不過單純的旅遊申請通常在24小時內核准。您需要準備護照資料與回程或後續航班行程。如果需要付費，請準備有效的信用卡或簽帳卡。\n\n請將核准文件列印或儲存電子版本，在辦理登機與入境時出示；即使入境處本身可以用電子方式查驗，航空公司也曾拒絕無法提供ETA核准證明的旅客登機。',
      },
      {
        title: '有效期與停留天數',
        body:
          'ETA的有效期與可停留天數，依您的核准類型而定，並會由官方更新。請在訂機票之前，到eta.gov.lk確認目前確切的有效期與允許停留的天數，並以入口網站的文字為準，而不是部落格或關於航空公司的傳言。',
      },
      {
        title: '延長停留',
        body:
          '旅遊停留通常可以透過可倫坡的移民與出入境管理局申請延長，或在可行時線上申請。延長的天數與費用，請向官方確認。\n\n沒有核准的延期就逾期停留，可能會被罰款，並在離境時造成麻煩，所以請在目前的許可到期之前申請延期，而不是之後。',
      },
      {
        title: '護照與其他入境要求',
        body:
          '您的護照通常需要在抵達日之後仍有至少六個月的效期，也請攜帶後續或回程旅行的證明，以及足夠的停留資金，因為入境處官員可能會酌情要求查驗。附上住宿預訂的列印或電子副本，也是明智的做法，即使很少被檢查。\n\n出發前，請再次確認目前需要的任何健康文件，因為要求隨時間改變，也可能因出發國家而異。',
      },
      {
        title: '應避免的常見錯誤',
        body:
          '透過非官方的第三方網站、以過高價格申請，是最常見也最可避免的錯誤。官方政府的ETA費用是固定的，在正確的網站上只需幾分鐘。護照資料填錯，特別是姓名與護照不完全相符，是申請被延遲或被拒的第二大常見原因。\n\n拖到機場才申請，或以為上一趟旅行的有效ETA仍然適用，這兩種問題都可以避免：每次造訪，請務必提前重新申請。',
      },
    ],
    faq: [
      {
        q: '造訪斯里蘭卡需要簽證嗎？',
        a: '大多數旅客需要在出發前，於eta.gov.lk線上取得ETA。即使您的國籍可享有免費方案，也不代表可以抵達時再辦理。請以官方網站公布的最新規定為準。',
      },
      {
        q: 'ETA核准需要多久？',
        a: '單純的旅遊申請通常在24小時內核准，不過建議至少在出發前幾天申請，而不是等到最後一刻。',
      },
      {
        q: '持旅遊ETA可以在斯里蘭卡停留多久？',
        a: '停留天數依您的核准類型而定。請在eta.gov.lk確認目前的有效期與允許的停留天數，延長停留則可向移民與出入境管理局辦理。',
      },
      {
        q: '抵達後可以延長斯里蘭卡簽證嗎？',
        a: '可以。請在目前的許可到期之前，向可倫坡的移民與出入境管理局申請延期，或在可行時線上申請，以避免罰款或麻煩。',
      },
      {
        q: '斯里蘭卡ETA有免費方案嗎？',
        a: '費用與免費方案的適用國家名單可能改變。無論如何，所有人都需要事先在eta.gov.lk申請。請在出發前，到官方網站確認適用於您護照的最新規定。',
      },
      {
        q: '斯里蘭卡對旅客的入境要求有哪些？',
        a: '大多數旅客需要在旅行前，於eta.gov.lk取得ETA。請保持護照有約六個月的效期，並攜帶後續旅行的證明。確切規定請以官方網站與您的航空公司為準。',
      },
      {
        q: '我應該在哪裡申請斯里蘭卡ETA？',
        a: '只在官方政府網站eta.gov.lk申請。第三方網站為同一份表格，往往收取明顯過高的費用。',
      },
      {
        q: '持台灣或香港護照的旅客，入境要求要確認什麼？',
        a: '入境規定依護照而異，也可能調整。請在出發前，到eta.gov.lk確認適用於您護照的最新規定，並向您的航空公司確認登機文件。',
      },
      {
        q: 'ETA核准之後，你們可以協助規劃我的行程嗎？',
        a: '可以。告訴我們您的日期，我們的當地團隊會規劃專屬路線並寄上免費報價。您直接向我們預訂，沒有中間商。',
      },
    ],
    ctaTitle: '讓我們協助處理實際細節',
    ctaBody:
      '您的ETA核准之後，我們的團隊可以依您確切的旅行日期規劃行程，並安排機場接機，以及從您降落那一刻起就陪同的專屬司機兼導遊。直接向我們的當地團隊預訂：免費報價、說英語的司機兼導遊，沒有中間商。',
    ctaLabel: '取得免費報價',
    relatedTours: [
      { pageId: 'tour7', label: '7天斯里蘭卡專屬行程' },
      { pageId: 'tours', label: '所有斯里蘭卡專屬行程套裝' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: '錫吉里耶' },
    ],
    relatedGuides: [
      { pageId: 'guideSafety', label: '斯里蘭卡安全指南' },
      { pageId: 'guideBudget', label: '斯里蘭卡預算旅行指南' },
      { pageId: 'guidePrivateDriver', label: '斯里蘭卡專屬司機指南' },
    ],
  },
};
