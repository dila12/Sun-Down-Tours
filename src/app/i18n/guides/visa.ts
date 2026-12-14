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
        body: 'The Electronic Travel Authorisation (ETA) is Sri Lanka’s online pre arrival permission for tourism, business or transit. All foreign nationals must obtain an ETA before arrival, including countries that now receive it free of charge. Apply only at the official portal eta.gov.lk (or eta.gov.lk/slvisa). Third party sites that charge inflated “service fees” for the same form are a common trap.\n\nFrom 25 May 2026, nationals of 40 countries, including the United Kingdom, Germany, France, Italy, Spain, Poland, the Netherlands, Russia, the United States, Canada, India, Australia and China can obtain a tourist ETA free of charge for 30 days with double entry. Maldives, Seychelles and Singapore continue to receive free processing (Maldivian nationals: 90 days). Fees paid before 25 May 2026 are not refunded. Other passports follow the standard paid ETA rules. Always re check the official list for your passport before you fly.',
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
        body: 'Applying through unofficial third party websites at inflated prices is the most common and avoidable mistake the official government ETA fee is fixed and the process takes only a few minutes on the correct site. Entering passport details incorrectly, particularly names that don’t exactly match your passport, is the next most common cause of delayed or rejected applications.\n\nLeaving the application until the airport, or assuming a valid ETA from a previous trip still applies, are both avoidable problems: always apply fresh, ahead of time, for each visit.',
      },
    ],
    faq: [
      {
        q: 'Do I need a visa to visit Sri Lanka?',
        a: 'Yes. Almost all visitors must get an ETA online before travel at eta.gov.lkeven if your nationality qualifies for the free 30 day tourist ETA from 25 May 2026. Free does not mean walk in on arrival.',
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
        a: 'Yes apply for an extension through the Department of Immigration and Emigration in Colombo, or online where available, before your current authorisation expires to avoid fines or complications.',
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
        q: 'What are sri lanka entry requirements from the UK?',
        a: 'Sri lanka visa and sri lanka entry requirements: ETA at eta.gov.lk before you fly. From 25 May 2026 the tourist ETA is free for UK passports for 30 days with double entry, but you still apply in advance.',
      },
    ],
    ctaTitle: 'Let us help with the practical details',
    ctaBody: 'Once your ETA is approved, our team can help plan an itinerary around your exact travel dates, with airport pickup and a private driver guide from the moment you land.',
    ctaLabel: 'Plan your trip with us',
    relatedTours: [
      { pageId: 'tour7', label: '7 Day Sri Lanka Private Tour' },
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
    h1: 'Visum Sri Lanka beantragen: ETA, Einreise und Antrag',
    lead: 'Visum sri lanka beantragen und sri lanka visum beantragen heisst: ETA vor dem Boarding auf der offiziellen Seite. Unkompliziert, aber rechtzeitig und ohne Drittanbieter Fallen.',
    heroAlt: 'Reisepass und Reisedokumente für eine Sri Lanka Reise vorbereitet',
    sections: [
      {
        title: 'Was die ETA ist und wer eine braucht',
        body: 'Die Electronic Travel Authorisation (ETA) ist Sri Lankas Äquivalent zum Visum bei Einreise, online vor der Reise beantragt und genehmigt, für Tourismus, Geschäft oder Transit. Burger der meisten Länder benötigen eine ETA; eine kurze Liste von Nationalitäten hat visumfreie Regelungen oder andere Anforderungen  prüfen Sie das offizielle Regierungsportal für Ihren spezifischen Pass, statt es anzunehmen.\n\nBeantragen Sie die ETA nur über die offizielle Sri Lanka ETA Website  Drittanbieter Seiten, die überhöhte „Servicegebühren“ für denselben Antrag verlangen, sind eine häufige Falle für Erstbesucher.',
      },
      {
        title: 'Wie visum sri lanka beantragen',
        body: 'Sri lanka visum beantragen: ETA online mindestens einige Tage vor der Abreise. Unkomplizierte touristische Anträge sind oft innerhalb von 24 Stunden fertig. Sie brauchen Passdaten, ein Ruck oder Weiterflugticket und eine Karte. Ab 25. Mai 2026 ist die Touristen ETA für Deutschland oft kostenlos, der Antrag bleibt Pflicht.\n\nNur eta.gov.lk. Ausdruck oder digitale Kopie für Check in und Einreise.',
      },
      {
        title: 'Gültigkeit und Aufenthaltsdauer',
        body: 'Die Standard Touristen ETA erlaubt einen ersten Aufenthalt von bis zu 30 Tagen ab Einreisedatum und ist im Allgemeinen innerhalb eines festgelegten Zeitfensters ab dem Genehmigungsdatum gültig  beantragen Sie sie daher nicht viele Monate vor einer flexiblen Reise. Für Reisende, die während ihrer Reise aus und wieder einreisen möchten, etwa für einen Abstecher auf die Maldiven oder nach Indien, gibt es Mehrfacheinreise Optionen.\n\nPrufen Sie den genauen aktuellen Gültigkeitszeitraum und die zulässige Aufenthaltsdauer auf der offiziellen ETA Seite, bevor Sie Flüge buchen, da sich die Regeln regelmässig ändern.',
      },
      {
        title: 'Aufenthalt verlängern',
        body: 'Touristische Aufenthalte lassen sich in der Regel über die anfänglichen 30 Tage hinaus verlängern, indem man einen Antrag beim Department of Immigration and Emigration in Colombo oder, wo verfügbar, online stellt  üblicherweise bis zu insgesamt 90 Tagen für touristische Zwecke, bei korrekt beantragter Verlängerung und im Voraus bezahlten Gebühren.\n\nEin Überschreiten der Aufenthaltsdauer ohne genehmigte Verlängerung kann bei der Ausreise zu Strafen und Komplikationen führen  beantragen Sie die Verlängerung daher vor Ablauf Ihrer aktuellen Genehmigung, nicht danach.',
      },
      {
        title: 'Pass und weitere Einreiseanforderungen',
        body: 'Ihr Reisepass sollte in der Regel noch mindestens sechs Monate über das Einreisedatum hinaus gültig sein, und Sie sollten einen Nachweis für Weiter- oder Rückreise sowie ausreichende Mittel für Ihren Aufenthalt mitführen, da Einreisebeamte diese nach eigenem Ermessen verlangen können. Eine ausgedruckte oder digitale Kopie Ihrer Unterkunftsbuchung ist eine sinnvolle Ergänzung, auch wenn sie selten kontrolliert wird.\n\nPrufen Sie vor der Reise etwaige aktuell erforderliche Gesundheitsdokumente, da sich die Anforderungen im Laufe der Zeit ändern können und je nach Abflugland variieren.',
      },
      {
        title: 'Häufige Fehler, die man vermeiden sollte',
        body: 'Der Antrag über inoffizielle Drittanbieter Websites zu überhöhten Preisen ist der häufigste und vermeidbarste Fehler  die offizielle staatliche ETA Gebühr ist festgelegt, und der Vorgang dauert auf der richtigen Seite nur wenige Minuten. Falsch eingegebene Passdaten, insbesondere Namen, die nicht exakt mit dem Pass übereinstimmen, sind die zweithäufigste Ursache für verzögerte oder abgelehnte Anträge.\n\nDen Antrag bis zum Flughafen aufzuschieben oder anzunehmen, eine gültige ETA aus einer früheren Reise gelte weiterhin, sind beide vermeidbare Probleme: Beantragen Sie für jede Reise stets neu und rechtzeitig im Voraus.',
      },
    ],
    faq: [
      {
        q: 'Brauche ich ein Visum für Sri Lanka?',
        a: 'Fast alle Besucher benötigen eine online vor der Reise beantragte elektronische Reisegenehmigung (ETA); eine kleine Zahl von Nationalitäten hat andere Regelungen  prüfen Sie das offizielle ETA Portal speziell für Ihren Pass.',
      },
      {
        q: 'Wie lange dauert die ETA Genehmigung?',
        a: 'Unkomplizierte touristische Anträge werden oft innerhalb von 24 Stunden genehmigt, es ist jedoch sinnvoll, mindestens einige Tage vor der Abreise zu beantragen statt in letzter Minute.',
      },
      {
        q: 'Wie lange darf ich mit einer touristischen ETA in Sri Lanka bleiben?',
        a: 'Die Standard Touristen ETA erlaubt einen ersten Aufenthalt von bis zu 30 Tagen, mit Verlängerungen über das Department of Immigration and Emigration in der Regel bis zu insgesamt rund 90 Tagen für touristische Zwecke.',
      },
      {
        q: 'Kann ich mein Sri Lanka Visum nach der Einreise verlängern?',
        a: 'Ja  beantragen Sie eine Verlängerung beim Department of Immigration and Emigration in Colombo oder, wo verfügbar, online, bevor Ihre aktuelle Genehmigung abläuft, um Strafen oder Komplikationen zu vermeiden.',
      },
      {
        q: 'Was gilt bei der Einreise Sri Lanka mit deutschem Pass?',
        a: 'ETA vorab auf eta.gov.lk beantragen. Ab 25. Mai 2026 ist die Touristen ETA für Deutschland 30 Tage mit Doppeleinreise kostenlos  die Genehmigung brauchen Sie trotzdem vor dem Flug.',
      },
      {
        q: 'Wie visum sri lanka beantragen?',
        a: 'Sri lanka visum beantragen heisst ETA auf eta.gov.lk vor dem Flug. Keine Drittanbieter Seiten. Wir verkaufen keine Visa, wir planen die Rundreise danach.',
      },
      {
        q: 'Wo sollte ich meine Sri Lanka ETA beantragen?',
        a: 'Ausschliesslich über die offizielle ETA Website der srilankischen Regierung. Drittanbieter Seiten verlangen für denselben unkomplizierten Antrag oft deutlich überhöhte Gebühren.',
      },
      {
        q: 'Ist die Sri Lanka ETA 2026 kostenlos?',
        a: 'Für Staatsangehörige von 40 aufgeführten Ländern, darunter Deutschland, grosse Teile der EU, das Vereinigte Königreich, Russland, die USA, Kanada, Indien und Australien, ist die touristische ETA ab dem 25. Mai 2026 für 30 Tage mit doppelter Einreise kostenlos. Der Antrag auf eta.gov.lk bleibt Pflicht.',
      },
    ],
    ctaTitle: 'Lassen Sie uns bei den praktischen Details helfen',
    ctaBody: 'Sobald Ihre ETA genehmigt ist, kann unser Team eine Route rund um Ihre genauen Reisedaten planen  mit Flughafenabholung und einem privaten Fahrer Guide vom Moment der Landung an.',
    ctaLabel: 'Reise mit uns planen',
    relatedTours: [
      { pageId: 'tour7', label: '7 tägige private Sri Lanka Rundreise' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: 'Sigiriya' },
    ],
    relatedGuides: [
      { pageId: 'guideSafety', label: 'Sri Lanka Sicherheits Ratgeber' },
      { pageId: 'guideBudget', label: 'Sri Lanka Budgetreise Ratgeber' },
      { pageId: 'marketGermany', label: 'Rundreise aus Deutschland' },
    ],
  },

  fr: {
    h1: 'Visa Sri Lanka : ETA, arrival card et démarche officielle',
    lead: 'Presque tous les visiteurs du Sri Lanka doivent toujours obtenir une autorisation de voyage électronique (ETA) avant l’embarquementy compris les ressortissants des 40 pays qui bénéficient d’une ETA touristique gratuite de 30 jours depuis le 25 mai 2026. La démarche est simple sur le site officiel, mais la validité, la double entrée et les sites tiers restent des pièges fréquents.',
    heroAlt: 'Passeport et documents de voyage préparés pour un séjour au Sri Lanka',
    sections: [
      {
        title: 'Ce qu’est l’ETA et qui en a besoin',
        body: 'L’Electronic Travel Authorisation (ETA) est l’autorisation en ligne à obtenir avant l’arrivée, pour le tourisme, les affaires ou le transit. Tous les ressortissants étrangers doivent en faire la demande avant d’arriver, y compris les pays désormais exonérés de frais. Demandez uniquement sur le portail officiel eta.gov.lk. Les sites tiers qui facturent des « frais de service » gonflés pour le même formulaire restent un piège courant.\n\nLes recherches « arrival card Sri Lanka » désignent ce processus officiel d’avant arriveepas un formulaire papier qui remplacerait l’ETA, ni un site clone. Depuis le 25 mai 2026, les ressortissants de 40 paysdont la France, l’Allemagne, l’Italie, l’Espagne, la Pologne, les Pays Bas, le Royaume Uni, la Russie, les Etats Unis, le Canada, l’Inde et l’Australiepeuvent obtenir une ETA touristique gratuite de 30 jours avec double entrée. Maldives, Seychelles et Singapour restent en traitement gratuit (Maldives : 90 jours). Les frais payes avant le 25 mai 2026 ne sont pas remboursés. Vérifiez toujours la liste officielle pour votre passeport.',
      },
      {
        title: 'Comment et quand faire sa demande',
        body: 'Faites votre demande en ligne au moins quelques jours avant le départ, bien que l’approbation soit souvent délivrée sous 24 heures pour les demandes touristiques simples. Vous aurez besoin des informations de votre passeport, d’un itinéraire de retour ou de vol de continuation, et d’une carte de crédit ou de débit valide pour régler les frais.\n\nImprimez ou enregistrez une copie numérique de votre approbation à présenter à l’enregistrement et à l’immigration ; certaines compagnies aériennes ont refuse l’embarquement a des passagers incapables de prouver leur approbation d’ETA, même si l’immigration elle même peut la vérifier électroniquement.',
      },
      {
        title: 'Validité et durée du séjour',
        body: 'L’ETA touristique standardy compris le régime gratuit pour les 40 pays listesautorise un séjour initial de jusqu’à 30 jours à compter de la première arrivée, avec double entrée dans cette fenêtre (utile pour une courte escapade aux Maldives ou en Inde). Evitez de la demander de nombreux mois avant un voyage aux dates flexibles.\n\nVerifiez la validité exacte et la durée autorisée sur eta.gov.lk avant de réserver vos vols. Le texte du portail officiel prime sur les blogs et les rumeurs des compagnies aériennes.',
      },
      {
        title: 'Prolonger votre séjour',
        body: 'Les séjours touristiques peuvent généralement être prolongés au delà des 30 jours initiaux en déposant une demande auprès du Department of Immigration and Émigration à Colombo, ou en ligne le cas échéant, permettant en général un séjour total allant jusqu’à 90 jours pour le tourisme, avec les prolongations correctement demandées et les frais payes à l’avance.\n\nDepasser la durée autorisée sans prolongation approuvée peut entrainer des amendes et des complications au départ demandez donc une prolongation avant l’expiration de votre autorisation actuelle, pas après.',
      },
      {
        title: 'Passeport et autres conditions d’entrée',
        body: 'Votre passeport doit généralement être valide au moins six mois après votre date d’arrivée, et vous devez avoir une preuve de vol de continuation ou de retour ainsi que des fonds suffisants pour votre séjour, les agents d’immigration pouvant les demander a leur discrétion. Une copie imprimée ou numérique de votre réservation d’hébergement est un ajout judicieux, même si elle est rarement contrôlée.\n\nVerifiez au préalable tout document sanitaire actuellement requis, car les exigences ont change au fil du temps et peuvent varier selon le pays de départ.',
      },
      {
        title: 'Erreurs courantes à éviter',
        body: 'Faire sa demande via des sites tiers non officiels à prix gonflés est l’erreur la plus courante et la plus évitable les frais officiels de l’ETA gouvernementale sont fixes et la démarche ne prend que quelques minutes sur le bon site. Saisir incorrectement les informations du passeport, en particulier des noms qui ne correspondent pas exactement au passeport, est la deuxième cause la plus fréquente de retards ou de rejets.\n\nAttendre l’aéroport pour faire sa demande, ou supposer qu’une ETA valide d’un voyage précédent s’applique encore, sont deux problèmes évitables : faites toujours une nouvelle demande, à l’avance, pour chaque visite.',
      },
    ],
    faq: [
      {
        q: 'Ai je besoin d’un visa pour visiter le Sri Lanka ?',
        a: 'Oui. Presque tous les visiteurs doivent obtenir une ETA en ligne avant le voyage sur eta.gov.lkmeme si votre nationalité entre dans le régime d’ETA touristique gratuite de 30 jours depuis le 25 mai 2026. Gratuit ne veut pas dire sans demande à l’arrivée.',
      },
      {
        q: 'Combien de temps prend l’approbation de l’ETA ?',
        a: 'Les demandes touristiques simples sont souvent approuvées sous 24 heures, mais il est sage de faire sa demande au moins quelques jours avant le départ plutôt qu’a la dernière minute.',
      },
      {
        q: 'Combien de temps puis je rester au Sri Lanka avec une ETA touristique ?',
        a: 'L’ETA touristique standard autorise un séjour initial de jusqu’à 30 jours, avec des prolongations généralement disponibles via le Department of Immigration and Émigration jusqu’à un total d’environ 90 jours pour le tourisme.',
      },
      {
        q: 'Puis je prolonger mon visa sri lankais après mon arrivée ?',
        a: 'Oui demandez une prolongation auprès du Department of Immigration and Émigration à Colombo, ou en ligne le cas échéant, avant l’expiration de votre autorisation actuelle pour éviter amendes ou complications.',
      },
      {
        q: 'L’ETA sri lankaise est elle gratuite en 2026 ?',
        a: 'Pour les ressortissants de 40 pays listes (dont la France, une grande partie de l’UE, la Russie, le Royaume Uni, les Etats Unis, le Canada, l’Inde et l’Australie), l’ETA touristique est gratuite depuis le 25 mai 2026 pour 30 jours avec double entrée. Tout le monde doit quand même faire la demande à l’avance sur eta.gov.lk.',
      },
      {
        q: 'Faut il une arrival card en plus de l’ETA ?',
        a: 'L’ETA sur eta.gov.lk est l’autorisation obligatoire avant le vol. « Arrival card » dans les recherches françaises désigne en pratique cette démarche officielle, pas un formulaire alternatif payant. Ignorez les sites qui vendent le même processus.',
      },
      {
        q: 'Ou dois je demander mon ETA pour le Sri Lanka ?',
        a: 'Uniquement sur le site officiel eta.gov.lk. Les sites tiers facturent souvent des frais nettement gonflés pour le même formulaire.',
      },
      {
        q: 'Visa sri lanka ou electronic travel authorization ?',
        a: 'Visa sri lanka, sri lanka visa et eta sri lanka désignent l’electronic travel authorization sri lanka sur eta.gov.lk. Sri lanka travel restrictions pour un Français : ETA avant le vol, pas un site clone.',
      },
    ],
    ctaTitle: 'Laissez nous vous aider pour les détails pratiques',
    ctaBody: 'Une fois votre ETA approuvée, notre équipe peut planifier un itinéraire autour de vos dates de voyage exactes, avec prise en charge à l’aéroport et un chauffeur guide privé des votre arrivée.',
    ctaLabel: 'Planifier votre voyage avec nous',
    relatedTours: [
      { pageId: 'tour7', label: 'Circuit privé de 7 jours au Sri Lanka' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: 'Sigiriya' },
    ],
    relatedGuides: [
      { pageId: 'guideSafety', label: 'Guide de sécurité au Sri Lanka' },
      { pageId: 'guideBudget', label: 'Guide du voyage économique au Sri Lanka' },
      { pageId: 'marketFrance', label: 'Voyage Sri Lanka depuis la France' },
    ],
  },

  it: {
    h1: 'Visto Sri Lanka: ETA 2026, eta.gov.lk e passaporto italiano',
    lead: 'Quasi ogni visitatore dello Sri Lanka deve ancora ottenere un’autorizzazione di viaggio elettronica (ETA) prima di imbarcarsicompresi i cittadini dei 40 Paesi che dal 25 maggio 2026 ricevono un’ETA turistica gratuita di 30 giorni. La procedura e semplice sul sito ufficiale, ma validità, doppio ingresso e siti clone restano trappole frequenti.',
    heroAlt: 'Passaporto e documenti di viaggio pronti per un viaggio in Sri Lanka',
    sections: [
      {
        title: 'Cos’e l’ETA e chi ne ha bisogno',
        body: 'L’Electronic Travel Authorisation (ETA) e il permesso online da ottenere prima dell’arrivo, per turismo, affari o transito. Tutti i cittadini stranieri devono richiederla prima di arrivare, compresi i Paesi ora esenti da tassa. Domanda solo su eta.gov.lk. I siti terzi che applicano “commissioni di servizio” gonfiate per lo stesso modulo restano una trappola comune.\n\nDal 25 maggio 2026 i cittadini di 40 Paesitra cui Italia, Francia, Germania, Spagna, Polonia, Paesi Bassi, Regno Unito, Russia, Stati Uniti, Canada, India e Australiapossono ottenere un’ETA turistica gratuita di 30 giorni con doppio ingresso. Maldive, Seychelles e Singapore restano in elaborazione gratuita (Maldive: 90 giorni). Le tasse pagate prima del 25 maggio 2026 non sono rimborsate. Controllate sempre l’elenco ufficiale per il vostro passaporto.',
      },
      {
        title: 'Come e quando fare domanda',
        body: 'Fate domanda online almeno qualche giorno prima della partenza, sebbene l’approvazione venga spesso rilasciata entro 24 ore per le domande turistiche semplici. Vi serviranno i dati del passaporto, un itinerario di ritorno o di proseguimento del viaggio e una carta di credito o debito valida per la tassa.\n\nStampate o salvate una copia digitale della vostra approvazione da mostrare al check in e all’immigrazione; alcune compagnie aeree hanno negato l’imbarco a passeggeri che non potevano dimostrare l’approvazione dell’ETA, anche se l’immigrazione stessa può verificarla elettronicamente.',
      },
      {
        title: 'Validità e durata del soggiorno',
        body: 'L’ETA turistica standardincluso il regime gratuito per i 40 Paesi elencaticonsente un soggiorno iniziale fino a 30 giorni dal primo arrivo, con doppio ingresso in quella finestra (utile per una breve deviazione alle Maldive o in India). Evitate di richiederla molti mesi prima di un viaggio con date flessibili.\n\nControllate validità e soggiorno consentito su eta.gov.lk prima di prenotare i voli. Il testo del portale ufficiale prevale su blog e voci delle compagnie aeree.',
      },
      {
        title: 'Prolungare il soggiorno',
        body: 'I soggiorni turistici possono generalmente essere prolungati oltre i 30 giorni iniziali facendo domanda tramite il Department of Immigration and Emigration a Colombo, o online dove disponibile, consentendo tipicamente un soggiorno totale fino a 90 giorni per turismo, con le proroghe corrette e le tasse pagate in anticipo.\n\nRimanere oltre il periodo consentito senza una proroga approvata può comportare multe e complicazioni alla partenza, quindi richiedete la proroga prima della scadenza della vostra autorizzazione attuale, non dopo.',
      },
      {
        title: 'Passaporto e altri requisiti d’ingresso',
        body: 'Il vostro passaporto dovrebbe generalmente essere valido per almeno sei mesi oltre la data di arrivo, e dovreste portare con voi la prova del viaggio di proseguimento o ritorno e fondi sufficienti per il soggiorno, poiché i funzionari dell’immigrazione possono richiederli a loro discrezione. Una copia stampata o digitale della prenotazione dell’alloggio e un’aggiunta sensata, anche se raramente controllata.\n\nControllate in anticipo qualsiasi documentazione sanitaria attualmente richiesta, poiché i requisiti sono cambiati nel tempo e possono variare in base al paese di partenza.',
      },
      {
        title: 'Errori comuni da evitare',
        body: 'Fare domanda tramite siti di terze parti non ufficiali a prezzi gonfiati e l’errore più comune ed evitabile la tassa ufficiale governativa per l’ETA e fissa e la procedura richiede solo pochi minuti sul sito corretto. Inserire in modo errato i dati del passaporto, in particolare nomi che non corrispondono esattamente al passaporto, e la seconda causa più comune di domande ritardate o respinte.\n\nRimandare la domanda fino all’aeroporto, o supporre che un’ETA valida di un viaggio precedente sia ancora applicabile, sono entrambi problemi evitabili: fate sempre una nuova domanda, in anticipo, per ogni visita.',
      },
    ],
    faq: [
      {
        q: 'Ho bisogno di un visto per visitare lo Sri Lanka?',
        a: 'Si. Quasi tutti i visitatori devono ottenere un’ETA online prima del viaggio su eta.gov.lkanche se la vostra nazionalità rientra nell’ETA turistica gratuita di 30 giorni dal 25 maggio 2026. Gratuito non significa senza domanda all’arrivo.',
      },
      {
        q: 'Quanto tempo richiede l’approvazione dell’ETA?',
        a: 'Le domande turistiche semplici vengono spesso approvate entro 24 ore, ma e consigliabile fare domanda almeno qualche giorno prima della partenza piuttosto che all’ultimo minuto.',
      },
      {
        q: 'Quanto posso restare in Sri Lanka con un’ETA turistica?',
        a: 'L’ETA turistica standard consente un soggiorno iniziale fino a 30 giorni, con proroghe generalmente disponibili tramite il Department of Immigration and Emigration fino a un totale di circa 90 giorni per il turismo.',
      },
      {
        q: 'Posso prolungare il mio visto per lo Sri Lanka dopo l’arrivo?',
        a: 'Si richiedete una proroga tramite il Department of Immigration and Emigration a Colombo, o online dove disponibile, prima che scada la vostra autorizzazione attuale, per evitare multe o complicazioni.',
      },
      {
        q: 'L’ETA dello Sri Lanka è gratuita nel 2026?',
        a: 'Per i cittadini di 40 Paesi elencati (tra cui Italia, gran parte dell’UE, Russia, Regno Unito, USA, Canada, India e Australia) l’ETA turistica è gratuita dal 25 maggio 2026 per 30 giorni con doppio ingresso. Tutti devono comunque fare domanda in anticipo su eta.gov.lk.',
      },
      {
        q: 'Dove dovrei richiedere la mia ETA per lo Sri Lanka?',
        a: 'Solo sul sito ufficiale eta.gov.lk. I siti di terze parti spesso applicano tariffe gonfiate per lo stesso modulo.',
      },
      {
        q: 'Quali sono i requisiti di ingresso in Sri Lanka per i viaggiatori europei?',
        a: 'Prima della partenza serve l’ETA su eta.gov.lk. Dal 25 maggio 2026 l’ETA turistica è gratuita per 30 giorni con doppio ingresso per molti passaporti europei, ma la domanda va fatta in anticipo. Tenete circa sei mesi di validità del passaporto e una prova del viaggio successivo.',
      },
      {
        q: 'Quali sono i requisiti di ingresso dallo UK?',
        a: 'I passaporti britannici richiedono l’ETA su eta.gov.lk prima del volo. Dal 25 maggio 2026 l’ETA turistica è gratuita per 30 giorni con doppio ingresso, ma va comunque richiesta in anticipo.',
      },
    ],
    ctaTitle: 'Lasciateci aiutare con i dettagli pratici',
    ctaBody: 'Una volta approvata la vostra ETA, il nostro team può pianificare un itinerario in base alle vostre date di viaggio esatte, con prelievo dall’aeroporto e un autista guida privato dal momento dell’atterraggio.',
    ctaLabel: 'Pianifica il tuo viaggio con noi',
    relatedTours: [
      { pageId: 'tour7', label: 'Tour privato di 7 giorni in Sri Lanka' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: 'Sigiriya' },
    ],
    relatedGuides: [
      { pageId: 'guideSafety', label: 'Guida alla sicurezza in Sri Lanka' },
      { pageId: 'guideBudget', label: 'Guida al viaggio economico in Sri Lanka' },
      { pageId: 'marketItaly', label: 'Viaggio Sri Lanka dall’Italia' },
    ],
  },

  es: {
    h1: 'Visado Sri Lanka: ETA 2026, requisitos y eta.gov.lk',
    lead: 'Casi todos los visitantes de Sri Lanka necesitan una Autorización Electrónica de Viaje antes de embarcar: un trámite en línea sencillo, pero con suficiente letra pequeña sobre validez, prórrogas y normas de pasaporte como para merecer la pena hacerlo bien antes de salir.',
    heroAlt: 'Pasaporte y documentos de viaje preparados para un viaje a Sri Lanka',
    sections: [
      {
        title: 'Que es la ETA y quien la necesita',
        body: 'La Electronic Travel Authorisation (ETA) es el permiso en línea que hay que obtener antes de llegar, para turismo, negocios o tránsito. Pedidla solo en el portal oficial eta.gov.lk. Los sitios de terceros que cobran «tasas de servicio» infladas por el mismo formulario son una trampa habitual.\n\nDesde el 25 de mayo de 2026, los nacionales de 40 paisesincluida España, Francia, Alemania, Italia, Polonia, Países Bajos, Reino Unido, Rusia, Estados Unidos, Canada, India y Australia— pueden obtener una ETA turística gratuita de 30 días con doble entrada. Maldivas, Seychelles y Singapur siguen en tramitación gratuita (Maldivas: 90 días). Las tasas pagadas antes del 25 de mayo de 2026 no se reembolsan. Comprobad siempre la lista oficial para vuestro pasaporte.',
      },
      {
        title: 'Como y cuando solicitarla',
        body: 'Solicitela en línea al menos unos días antes de la salida, aunque la aprobación suele emitirse en 24 horas para solicitudes turísticas sencillas. Necesitara los datos de su pasaporte, un itinerario de vuelo de regreso o continuación, y una tarjeta de crédito o débito valida para la tasa.\n\nImprima o guarde una copia digital de su aprobación para mostrarla en el check in y en inmigración; algunas aerolíneas han denegado el embarque a pasajeros que no podían presentar prueba de la aprobación de la ETA, aunque la propia inmigración pueda verificarla electrónicamente.',
      },
      {
        title: 'Validez y duración de la estancia',
        body: 'La ETA turística estándar permite una estancia inicial de hasta 30 días desde la fecha de llegada, y generalmente es valida para su uso dentro de un plazo determinado desde la fecha de aprobación, así que evite solicitarla muchos meses antes de un viaje flexible. Existen opciones de entradas múltiples para viajeros que planean salir y volver a entrar en Sri Lanka durante su viaje, por ejemplo para una escapada a Maldivas o India.\n\nCompruebe el periodo de validez actual exacto y la estancia permitida en el sitio oficial de la ETA antes de reservar vuelos, ya que las normas se actualizan periódicamente.',
      },
      {
        title: 'Ampliar su estancia',
        body: 'Las estancias turísticas generalmente pueden ampliarse más allá de los 30 días iniciales solicitandolo a través del Department of Immigration and Emigration en Colombo, o en línea donde este disponible, permitiendo normalmente una estancia total de hasta 90 días para turismo, con las prórrogas correctamente solicitadas y las tasas pagadas por adelantado.\n\nQuedarse más tiempo del permitido sin una prorroga aprobada puede acarrear multas y complicaciones a la salida, así que solicite la prorroga antes de que caduque su autorización actual, no después.',
      },
      {
        title: 'Pasaporte y otros requisitos de entrada',
        body: 'Su pasaporte generalmente debe ser valido durante al menos seis meses más allá de la fecha de llegada, y debe llevar prueba de viaje de continuación o regreso y fondos suficientes para su estancia, ya que los agentes de inmigración pueden solicitarlos a su discreción. Una copia impresa o digital de la reserva de su alojamiento es una añadido sensato, aunque rara vez se comprueba.\n\nCompruebe con antelación cualquier documentación sanitaria actualmente requerida, ya que los requisitos han cambiado con el tiempo y pueden variar según el país de salida.',
      },
      {
        title: 'Errores comunes que evitar',
        body: 'Solicitarla a través de sitios web de terceros no oficiales a precios inflados es el error más común y evitable: la tasa oficial del gobierno para la ETA es fija y el proceso solo lleva unos minutos en el sitio correcto. Introducir mal los datos del pasaporte, especialmente nombres que no coinciden exactamente con el pasaporte, es la segunda causa más habitual de solicitudes retrasadas o rechazadas.\n\nDejar la solicitud para el aeropuerto, o suponer que una ETA valida de un viaje anterior sigue aplicándose, son ambos problemas evitables: solicite siempre una nueva, con antelación, para cada visita.',
      },
    ],
    faq: [
      {
        q: 'Necesito visado para visitar Sri Lanka?',
        a: 'Si. Casi todos los visitantes deben obtener una ETA en línea antes del viaje en eta.gov.lk, también si vuestra nacionalidad entra en la ETA turística gratuita de 30 días desde el 25 de mayo de 2026. Gratis no significa sin solicitud a la llegada.',
      },
      {
        q: 'Cuanto tarda la aprobación de la ETA?',
        a: 'Las solicitudes turísticas sencillas suelen aprobarse en 24 horas, aunque es sensato solicitarla al menos unos días antes de la salida en lugar de a última hora.',
      },
      {
        q: 'Cuanto tiempo puedo quedarme en Sri Lanka con una ETA turística?',
        a: 'La ETA turística estándar permite una estancia inicial de hasta 30 días, con prórrogas generalmente disponibles a través del Department of Immigration and Emigration hasta un total de unos 90 días para turismo.',
      },
      {
        q: 'Puedo prolongar mi visado de Sri Lanka tras la llegada?',
        a: 'Si: solicite una prorroga a través del Department of Immigration and Emigration en Colombo, o en línea donde este disponible, antes de que caduque su autorización actual, para evitar multas o complicaciones.',
      },
      {
        q: 'Donde debería solicitar mi ETA para Sri Lanka?',
        a: 'Únicamente a través del sitio web oficial eta.gov.lk. Los sitios de terceros a menudo cobran tarifas infladas por la misma solicitud.',
      },
      {
        q: 'La ETA de Sri Lanka es gratuita en 2026 para pasaporte español?',
        a: 'Para nacionales de 40 países listados (incluida España) la ETA turística es gratuita desde el 25 de mayo de 2026, 30 días con doble entrada. Hay que pedirla igual por adelantado en eta.gov.lk.',
      },
      {
        q: 'Visado sri lanka o visa sri lanka es lo mismo?',
        a: 'Visado sri lanka, visa sri lanka y sri lanka visa apuntan a la ETA en eta.gov.lk antes del vuelo. Gratis no significa sin solicitud.',
      },
      {
        q: 'Cuales son los requisitos de entrada a Sri Lanka para viajeros europeos?',
        a: 'Hay que obtener la ETA en eta.gov.lk antes de viajar. Desde el 25 de mayo de 2026 la ETA turística es gratuita durante 30 días con doble entrada para muchos pasaportes europeos, pero la solicitud sigue siendo previa. Conservad unos seis meses de validez del pasaporte y una prueba de viaje de salida.',
      },
    ],
    ctaTitle: 'Dejenos ayudarle con los detalles prácticos',
    ctaBody: 'Una vez aprobada su ETA, nuestro equipo puede planificar un itinerario según sus fechas exactas de viaje, con recogida en el aeropuerto y un chofer guía privado desde el momento en que aterrice.',
    ctaLabel: 'Planifique su viaje con nosotros',
    relatedTours: [
      { pageId: 'tour7', label: 'Tour privado de 7 días por Sri Lanka' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: 'Sigiriya' },
    ],
    relatedGuides: [
      { pageId: 'guideSafety', label: 'Guía de seguridad de Sri Lanka' },
      { pageId: 'guideBudget', label: 'Guía de viaje económico por Sri Lanka' },
      { pageId: 'marketSpain', label: 'Viajar a Sri Lanka desde España' },
    ],
  },

  pl: {
    h1: 'Wiza Sri Lanka: ETA 2026, eta.gov.lk i wymagania',
    lead: 'Prawie każdy odwiedzający Sri Lanke potrzebuje elektronicznej autoryzacji podróży przed wejściem na pokład  prosty proces online, ale z wystarczająco dużą liczba szczegółów dotyczących ważności, przedluzen i zasad paszportowych, by warto było zrobić to dobrze na czas przed wyjazdem.',
    heroAlt: 'Paszport i dokumenty podróżne przygotowane na wyjazd na Sri Lanke',
    sections: [
      {
        title: 'Czym jest ETA i kto jej potrzebuje',
        body: 'Electronic Travel Authorisation (ETA) to pozwolenie online przed przylotem, na turystykę, biznes lub tranzyt. Składaj wniosek tylko na oficjalnym portalu eta.gov.lk (sri lanka gov od wjazdu). Strony trzecie z zawyzonymi „opłatami za usługę” za ten sam formularz to częsta pułapka.\n\nOd 25 maja 2026 obywatele 40 krajoww tym Polski, Niemiec, Francji, Włoch, Hiszpanii, Holandii, Wielkiej Brytanii, Rosji, USA, Kanady, Indii i Australiimoga uzyskać bezpłatna turystyczna ETA na 30 dni z podwójnym wjazdem. Malediwy, Seszele i Singapur nadal bez opłaty (Malediwy: 90 dni). Opłaty uiszczone przed 25 maja 2026 nie są zwracane. Zawsze sprawdzaj oficjalna listę dla swojego paszportu.',
      },
      {
        title: 'Jak i kiedy złożyć wniosek',
        body: 'Złóż wniosek online co najmniej kilka dni przed wyjazdem, choć zatwierdzenie prostych wniosków turystycznych następuje często w ciągu 24 godzin. Będziesz potrzebować danych paszportowych, planu podróży powrotnej lub dalszej oraz ważnej karty kredytowej lub debetowej do zapłaty opłaty.\n\nWydrukuj lub zapisz cyfrowa kopie swojej zgody, by pokazać ja przy odprawie i na kontroli granicznej; linie lotnicze odmawialy wejścia na pokład pasażerom, którzy nie mogli przedstawić dowodu zatwierdzenia ETA, mimo ze sama kontrola graniczna może zweryfikować to elektronicznie.',
      },
      {
        title: 'Ważność i długość pobytu',
        body: 'Standardowa turystyczna ETA umożliwia początkowy pobyt do 30 dni od daty przyjazdu i jest zwykle ważna w określonym oknie czasowym od daty zatwierdzenia, więc nie składaj wniosku wiele miesięcy przed elastyczna podróżą. Dla podróżnych planujacych wyjazd i powrót na Sri Lanke w trakcie podróży, na przykład na wypad na Malediwy lub do Indii, istnieją opcje wielokrotnego wjazdu.\n\nSprawdz dokładny aktualny okres ważności i dozwolony pobyt na oficjalnej stronie ETA przed rezerwacja lotów, ponieważ przepisy są okresowo aktualizowane.',
      },
      {
        title: 'Przedłużanie pobytu',
        body: 'Pobyty turystyczne można zwykle przedłużyć poza początkowe 30 dni, składając wniosek w Departamencie Imigracji i Emigracji w Kolombo lub online, gdzie to możliwe, umożliwiając zazwyczaj łączny pobyt do 90 dni w celach turystycznych, po prawidłowym złożeniu wniosku o przedłużenie i wcześniejszej oplacie.\n\nPrzekroczenie dozwolonego pobytu bez zatwierdzonego przedłużenia może skutkować karami i komplikacjami przy wyjeździe, więc złóż wniosek o przedłużenie przed wygasnieciem obecnej autoryzacji, a nie po.',
      },
      {
        title: 'Paszport i inne wymagania wjazdowe',
        body: 'Twój paszport powinien być zwykle ważny co najmniej sześć miesięcy po dacie przyjazdu, i powinieneś mieć przy sobie dowód dalszej podróży lub powrotu oraz wystarczające środki na pobyt, ponieważ funkcjonariusze imigracyjni mogą je zażądać według własnego uznania. Wydrukowana lub cyfrowa kopia rezerwacji noclegu to rozsądny dodatek, choć rzadko jest sprawdzana.\n\nSprawdz z wyprzedzeniem wszelka aktualnie wymagana dokumentacje zdrowotna, ponieważ wymagania zmieniały się w czasie i mogą różnic się w zależności od kraju wylotu.',
      },
      {
        title: 'Częste błędy, których warto unikać',
        body: 'Składanie wniosku przez nieoficjalne strony trzecie po zawyzonych cenach to najczęstszy i najłatwiejszy do uniknięcia błąd  oficjalna rządowa opłata za ETA jest stała, a proces na właściwej stronie zajmuje tylko kilka minut. Nieprawidłowe wprowadzenie danych paszportowych, szczególnie imion i nazwisk, które nie zgadzają się dokładnie z paszportem, to druga najczęstszą przyczyna opóźnionych lub odrzuconych wniosków.\n\nOdkladanie wniosku do momentu bycia na lotnisku lub zakładanie, ze ważna ETA z poprzedniej podróży wciąż obowiązuje, to dwa problemy, których można uniknąć: zawsze składaj nowy wniosek, z wyprzedzeniem, na każda wizytę.',
      },
    ],
    faq: [
      {
        q: 'Czy potrzebuje wizy, aby odwiedzić Sri Lanke?',
        a: 'Tak. Prawie wszyscy odwiedzający muszą uzyskać ETA online przed lotem na eta.gov.lktakze jeśli narodowość wchodzi w bezpłatna 30 dniowa ETA turystyczna od 25 maja 2026. Bezpłatnie nie znaczy bez wniosku na lotnisku.',
      },
      {
        q: 'Jak długo trwa zatwierdzenie ETA?',
        a: 'Proste wnioski turystyczne są często zatwierdzane w ciągu 24 godzin, ale rozsądnie jest złożyć wniosek co najmniej kilka dni przed wyjazdem, a nie w ostatniej chwili.',
      },
      {
        q: 'Jak długo mogę zostać na Sri Lance z turystyczna ETA?',
        a: 'Standardowa turystyczna ETA umożliwia początkowy pobyt do 30 dni, z przedluzeniami zwykle dostępnymi przez Departament Imigracji i Emigracji do łącznie około 90 dni w celach turystycznych.',
      },
      {
        q: 'Czy mogę przedłużyć wizę na Sri Lanke po przyjeździe?',
        a: 'Tak  złóż wniosek o przedłużenie w Departamencie Imigracji i Emigracji w Kolombo lub online, gdzie to możliwe, przed wygasnieciem obecnej autoryzacji, aby uniknąć kar lub komplikacji.',
      },
      {
        q: 'Gdzie powinienem złożyć wniosek o ETA na Sri Lanke?',
        a: 'Tylko przez oficjalna stronę eta.gov.lk. Strony trzecie często naliczaja zawyżone opłaty za ten sam wniosek.',
      },
      {
        q: 'Czy ETA Sri Lanki jest bezpłatna w 2026 dla paszportu polskiego?',
        a: 'Dla obywateli 40 wymienionych krajów (w tym Polski) turystyczna ETA jest bezpłatna od 25 maja 2026, 30 dni z podwójnym wjazdem. Wniosek i tak składasz z wyprzedzeniem na eta.gov.lk.',
      },
      {
        q: 'Jakie są wymogi wjazdu na Sri Lanke dla podróżnych z Europy?',
        a: 'Przed wylotem trzeba uzyskać ETA na eta.gov.lk. Od 25 maja 2026 turystyczna ETA jest bezpłatna na 30 dni z podwójnym wjazdem dla wielu europejskich paszportów, ale wniosek składa się wcześniej. Zostawcie około sześciu miesięcy ważności paszportu i potwierdzenie dalszej podróży.',
      },
      {
        q: 'Jakie są wymogi wjazdu z Wielkiej Brytanii?',
        a: 'Paszport brytyjski wymaga ETA na eta.gov.lk przed lotem. Od 25 maja 2026 turystyczna ETA jest bezpłatna na 30 dni z podwójnym wjazdem, ale wniosek i tak składa się z wyprzedzeniem.',
      },
    ],
    ctaTitle: 'Pomożemy Ci w praktycznych szczegółach',
    ctaBody: 'Po zatwierdzeniu ETA nasz zespół może zaplanować trasę wokół Twoich konkretnych dat podróży, z odbiorem z lotniska i prywatnym kierowca przewodnikiem od momentu lądowania.',
    ctaLabel: 'Zaplanuj podróż z nami',
    relatedTours: [
      { pageId: 'tour7', label: '7 dniowa prywatna wycieczka po Sri Lance' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: 'Sigiriya' },
    ],
    relatedGuides: [
      { pageId: 'guideSafety', label: 'Przewodnik bezpieczeństwa na Sri Lance' },
      { pageId: 'guideBudget', label: 'Przewodnik budżetowej podróży po Sri Lance' },
      { pageId: 'marketPoland', label: 'Wakacje Sri Lanka z Polski' },
    ],
  },

  ru: {
    h1: 'Шри ланка виза 2026: ETA для россиян и правила въезда',
    lead: 'Шри ланка виза и виза шри ланка для почти всех гостей это ETA до посадки. Шри ланка правила въезда: только eta.gov.lk. С 25 мая 2026 туристическая ETA для России часто бесплатна 30 дней с двойным въездом заявка всё равно нужна заранее.',
    heroAlt: 'Паспорт и документы, подготовленные для поездки в Шри Ланку',
    sections: [
      {
        title: 'Что такое ETA и кому она нужна',
        body: 'Шри ланка виза, виза шри ланка и виза шри ланка для россиян: Electronic Travel Authorisation (ETA) до прибытия. Подавайте только на eta.gov.lk. Сторонние сайты с «сервисными сборами» частая ловушка.\n\nС 25 мая 2026 года граждане 40 стран включая Россию, Великобританию, Германию, Францию, Италию, Испанию, Польшу, Нидерланды, США, Канаду, Индию и Австралию могут получить бесплатную туристическую ETA на 30 дней с двойным въездом. Шри ланка правила въезда не новости про дефолт: это ETA плюс паспорт.',
      },
      {
        title: 'Как и когда подавать заявку',
        body: 'Подавайте заявку онлайн как минимум за несколько дней до отъезда, хотя одобрение простых туристических заявок часто приходит в течение 24 часов. Вам понадобятся данные паспорта, маршрут обратного или дальнейшего рейса и действующая кредитная или дебетовая карта для оплаты сбора.\n\nРаспечатайте или сохраните цифровую копию своего одобрения, чтобы показать её при регистрации и на границе; авиакомпании отказывали в посадке пассажирам, не сумевшим предъявить доказательство одобрения ETA, хотя сама иммиграционная служба может проверить это электронно.',
      },
      {
        title: 'Срок действия и продолжительность пребывания',
        body: 'Стандартная туристическая ETA, включая бесплатную схему для 40 перечисленных стран, разрешает первоначальное пребывание до 30 дней с первого въезда, с двойным въездом в этом окне (удобно для короткой вылазки на Мальдивы или в Индию). Не подавайте заявку за много месяцев до поездки с гибкими датами.\n\nПроверьте точный срок действия и разрешённое пребывание на eta.gov.lk перед бронированием рейсов. Текст официального портала важнее блогов и слухов авиакомпаний.',
      },
      {
        title: 'Продление пребывания',
        body: 'Туристическое пребывание обычно можно продлить сверх первоначальных 30 дней, подав заявку в Департамент иммиграции и эмиграции в Коломбо или онлайн, где это доступно, что как правило позволяет общее пребывание до примерно 90 дней для туризма при правильно оформленном продлении и заранее оплаченных сборах.\n\nПревышение разрешённого срока без одобренного продления может привести к штрафам и осложнениям при выезде, поэтому подавайте заявку на продление до истечения текущего разрешения, а не после.',
      },
      {
        title: 'Паспорт и другие требования на въезд',
        body: 'Ваш паспорт обычно должен быть действителен не менее шести месяцев после даты прибытия, и у вас должно быть доказательство дальнейшего или обратного путешествия, а также достаточные средства на пребывание, поскольку сотрудники иммиграционной службы могут запросить это по своему усмотрению. Распечатанная или цифровая копия бронирования жилья — разумное дополнение, хотя проверяется редко.\n\nЗаранее проверьте любые актуально требуемые медицинские документы, поскольку требования со временем менялись и могут различаться в зависимости от страны выезда.',
      },
      {
        title: 'Распространённые ошибки, которых стоит избегать',
        body: 'Подача заявки через неофициальные сторонние сайты по завышенным ценам самая распространённая и легко избегаемая ошибка: официальный государственный сбор за ETA фиксирован, а процесс на правильном сайте занимает всего несколько минут. Неправильный ввод паспортных данных, особенно имён, которые не точно совпадают с паспортом, вторая по распространённости причина задержанных или отклонённых заявок.\n\nОткладывание заявки до аэропорта или предположение, что действующая ETA с предыдущей поездки всё ещё применима, обе проблемы легко избежать: всегда подавайте новую заявку заранее для каждого визита.',
      },
    ],
    faq: [
      {
        q: 'Нужна ли мне виза для посещения Шри Ланки?',
        a: 'Да. Шри ланка виза и виза шри ланка: ETA онлайн до поездки на eta.gov.lk, даже если ваша страна в бесплатной 30 дневной схеме с 25 мая 2026. Бесплатно не значит по прилёту.',
      },
      {
        q: 'Сколько времени занимает одобрение ETA?',
        a: 'Простые туристические заявки часто одобряются в течение 24 часов, но разумно подавать заявку как минимум за несколько дней до отъезда, а не в последнюю минуту.',
      },
      {
        q: 'Сколько я могу оставаться в Шри Ланке по туристической ETA?',
        a: 'Стандартная туристическая ETA разрешает первоначальное пребывание до 30 дней, а продление обычно доступно через Департамент иммиграции и эмиграции до общего срока около 90 дней для туризма.',
      },
      {
        q: 'Могу ли я продлить визу в Шри Ланку после прибытия?',
        a: 'Да подайте заявку на продление в Департамент иммиграции и эмиграции в Коломбо или онлайн, где это доступно, до истечения текущего разрешения, чтобы избежать штрафов или осложнений.',
      },
      {
        q: 'Бесплатна ли ETA Шри Ланки в 2026 году?',
        a: 'Для граждан 40 перечисленных стран (включая Россию, большую часть ЕС, Великобританию, США, Канаду, Индию и Австралию) туристическая ETA бесплатна с 25 мая 2026 года на 30 дней с двойным въездом. Заявку всё равно нужно подать заранее на eta.gov.lk.',
      },
      {
        q: 'Где мне следует подавать заявку на ETA в Шри Ланку?',
        a: 'Только на официальном сайте eta.gov.lk. Сторонние сайты часто берут сильно завышенную плату за ту же форму.',
      },
      {
        q: 'Какие шри ланка правила въезда для россиян?',
        a: 'Виза шри ланка для россиян: ETA до посадки, паспорт с запасом срока, обратный билет по запросу иммиграции. Arrival card не заменяет ETA. Мы не продаём визы и не пишем новости.',
      },
      {
        q: 'Нужна ли ещё arrival card, если есть ETA?',
        a: 'ETA обязательна до посадки. Arrival card не заменяет её. Следуйте официальной иммиграционной процедуре по прилёте; не покупайте «карточки» на сторонних сайтах.',
      },
    ],
    ctaTitle: 'Позвольте нам помочь с практическими деталями',
    ctaBody: 'После одобрения вашей ETA наша команда может спланировать маршрут точно под ваши даты поездки, с встречей в аэропорту и частным водителем гидом с момента приземления.',
    ctaLabel: 'Спланировать поездку с нами',
    relatedTours: [
      { pageId: 'tour7', label: '7 дневный частный тур по Шри Ланке' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: 'Сигирия' },
    ],
    relatedGuides: [
      { pageId: 'guideSafety', label: 'Гид по безопасности в Шри Ланке' },
      { pageId: 'guideBudget', label: 'Гид по бюджетному путешествию в Шри Ланке' },
      { pageId: 'marketRussia', label: 'Туры Шри Ланка из России' },
    ],
  },
  nl: {
    h1: 'Inreisregels voor Sri Lanka: ETA, visum en hoe u aanvraagt',
    lead: 'U hebt voor een bezoek aan Sri Lanka bijna altijd nog een Electronic Travel Authorisation (ETA) nodig voordat u aan boord gaat. Dat geldt ook voor een paspoort van het Verenigd Koninkrijk en voor de 40 landen die vanaf 25 mei 2026 een gratis toeristische ETA van 30 dagen krijgen. De procedure is eenvoudig op de officiële website, maar geldigheid, regels voor dubbele binnenkomst en websites die de officiële website nabootsen, brengen wie voor het eerst reist nog steeds in de war.',
    heroAlt: 'Paspoort en reisdocumenten klaar voor een reis naar Sri Lanka',
    sections: [
      {
        id: 'etaBasics',
        title: 'Wat de ETA is en wie die nodig heeft',
        body: 'De Electronic Travel Authorisation (ETA) is de online toestemming van Sri Lanka vóór aankomst, voor toerisme, zaken of doorreis. Alle buitenlandse onderdanen moeten een ETA hebben vóór aankomst, ook landen die die nu gratis krijgen. Vraag alleen aan op het officiële portaal eta.gov.lk (of eta.gov.lk/slvisa). Websites van derden die opgeblazen servicekosten rekenen voor hetzelfde formulier zijn een veelvoorkomende val.\n\nVanaf 25 mei 2026 kunnen onderdanen van 40 landen, waaronder het Verenigd Koninkrijk, Duitsland, Frankrijk, Italië, Spanje, Polen, Nederland, Rusland, de Verenigde Staten, Canada, India, Australië en China, een toeristische ETA gratis krijgen voor 30 dagen met dubbele binnenkomst. Voor de Maldiven, de Seychellen en Singapore blijft de behandeling gratis (Maldivische onderdanen: 90 dagen). Kosten die vóór 25 mei 2026 zijn betaald, worden niet terugbetaald. Andere paspoorten volgen de gewone betaalde regels voor de ETA. Controleer altijd opnieuw de officiële lijst voor uw paspoort voordat u vliegt.',
      },
      {
        id: 'howToApply',
        title: 'Hoe en wanneer u aanvraagt',
        body: 'Vraag online aan, minstens een paar dagen voor vertrek. Bij eenvoudige toeristische aanvragen komt de goedkeuring vaak binnen 24 uur. U hebt uw paspoortgegevens nodig en een terugvlucht of een vervolgvlucht. Als er kosten gelden, houd dan een geldige creditcard of betaalpas bij de hand. Bij de gratis toeristische regeling is hetzelfde formulier nog steeds verplicht, alleen zonder betaling.\n\nPrint de goedkeuring of bewaar een digitale kopie om te tonen bij het inchecken en bij de immigratie. Luchtvaartmaatschappijen hebben passagiers die geen bewijs van een goedgekeurde ETA konden tonen de toegang tot het vliegtuig geweigerd, ook al kan de immigratiedienst de goedkeuring zelf elektronisch controleren.',
      },
      {
        id: 'validityStay',
        title: 'Geldigheid en verblijfsduur',
        body: 'De standaard toeristische ETA, ook de gratis regeling voor de 40 genoemde landen, staat een eerste verblijf toe van maximaal 30 dagen vanaf de eerste aankomst. Dubbele binnenkomst is binnen die periode toegestaan. Dat is handig voor een kort uitstapje naar de Maldiven of India. Vraag een flexibele reis niet vele maanden van tevoren aan. Gebruik de geldigheidsperiode van de goedkeuring die de officiële website noemt.\n\nControleer de exacte huidige geldigheidsperiode en de toegestane verblijfsduur op eta.gov.lk voordat u vluchten boekt. Regels worden bijgewerkt per gazette. De tekst op het portaal geldt, niet blogberichten of geruchten van luchtvaartmaatschappijen.',
      },
      {
        id: 'extensions',
        title: 'Uw verblijf verlengen',
        body: 'Toeristische verblijven kunnen meestal langer duren dan de eerste 30 dagen. U vraagt dat aan via het Department of Immigration and Emigration in Colombo, of online waar dat kan. Met de juiste verlengingen en vooraf betaalde kosten is een totaal verblijf van maximaal 90 dagen voor toerisme meestal mogelijk.\n\nTe lang blijven zonder goedgekeurde verlenging kan boetes en problemen bij vertrek geven. Vraag de verlenging aan voordat uw huidige toestemming afloopt, niet erna.',
      },
      {
        id: 'passportRequirements',
        title: 'Paspoort en andere inreisvoorwaarden',
        body: 'Uw paspoort moet over het algemeen minstens zes maanden geldig zijn na uw aankomstdatum. Neem bewijs mee van een doorreis of terugreis en van voldoende middelen voor uw verblijf. Immigratieambtenaren kunnen dat naar eigen inzicht vragen. Een geprinte of digitale kopie van uw boeking voor accommodatie is een verstandige aanvulling, ook als die zelden wordt gecontroleerd.\n\nControleer voor de reis nog eens welke gezondheidsdocumenten op dat moment verplicht zijn. De eisen zijn in de loop van de tijd veranderd en kunnen per land van vertrek verschillen.',
      },
      {
        id: 'commonMistakes',
        title: 'Veelgemaakte fouten die u kunt vermijden',
        body: 'Aanvragen via onofficiële websites van derden tegen opgeblazen prijzen is de meest voorkomende en vermijdbare fout. De officiële kosten van de overheid voor de ETA staan vast en de procedure duurt op de juiste website slechts enkele minuten. Paspoortgegevens verkeerd invullen, vooral namen die niet exact overeenkomen met uw paspoort, is daarna de meest voorkomende oorzaak van vertraagde of afgewezen aanvragen.\n\nDe aanvraag uitstellen tot de luchthaven, of aannemen dat een geldige ETA van een eerdere reis nog geldt, zijn beide vermijdbare problemen. Vraag voor elk bezoek opnieuw en op tijd aan.',
      },
    ],
    faq: [
      {
        q: 'Heb ik een visum nodig om Sri Lanka te bezoeken?',
        a: 'Ja. Bijna alle bezoekers moeten vóór de reis online een ETA aanvragen op eta.gov.lk, ook als uw nationaliteit recht heeft op de gratis toeristische ETA van 30 dagen vanaf 25 mei 2026. Gratis betekent niet dat u bij aankomst zonder aanvraag binnenloopt.',
      },
      {
        q: 'Hoe lang duurt de goedkeuring van een ETA?',
        a: 'Eenvoudige toeristische aanvragen worden vaak binnen 24 uur goedgekeurd. Het is verstandig om minstens een paar dagen voor vertrek aan te vragen, niet op het laatste moment.',
      },
      {
        q: 'Hoe lang mag ik in Sri Lanka blijven met een toeristische ETA?',
        a: 'De standaard toeristische ETA staat een eerste verblijf toe van maximaal 30 dagen. Verlengingen zijn meestal mogelijk via het Department of Immigration and Emigration, tot een totaal van ongeveer 90 dagen voor toerisme.',
      },
      {
        q: 'Kan ik mijn visum voor Sri Lanka na aankomst verlengen?',
        a: 'Ja. Vraag een verlenging aan via het Department of Immigration and Emigration in Colombo, of online waar dat kan, voordat uw huidige toestemming afloopt. Zo voorkomt u boetes of problemen.',
      },
      {
        q: 'Is de ETA voor Sri Lanka gratis in 2026?',
        a: 'Voor onderdanen van 40 genoemde landen, waaronder het Verenigd Koninkrijk, een groot deel van de EU, Rusland, de Verenigde Staten, Canada, India en Australië, is de toeristische ETA vanaf 25 mei 2026 gratis voor 30 dagen met dubbele binnenkomst. Iedereen vraagt nog steeds vooraf aan op eta.gov.lk. Andere paspoorten volgen de betaalde regels voor de ETA.',
      },
      {
        q: 'Wat zijn de inreisregels voor Sri Lanka voor Europese reizigers?',
        a: 'Houders van een Brits paspoort moeten vóór de reis een ETA aanvragen op eta.gov.lk. Vanaf 25 mei 2026 is de toeristische ETA gratis voor 30 dagen met dubbele binnenkomst, maar u vraagt die nog steeds vooraf aan. Houd ongeveer zes maanden paspoortgeldigheid aan en bewijs van een doorreis.',
      },
      {
        q: 'Waar moet ik mijn ETA voor Sri Lanka aanvragen?',
        a: 'Alleen via de officiële website van de overheid, eta.gov.lk. Websites van derden rekenen vaak sterk opgeblazen kosten voor hetzelfde formulier.',
      },
      {
        q: 'Wat zijn de inreisregels voor Sri Lanka vanuit het Verenigd Koninkrijk?',
        a: 'Voor het visum en de inreisvoorwaarden van Sri Lanka vraagt u een ETA aan op eta.gov.lk voordat u vliegt. Vanaf 25 mei 2026 is de toeristische ETA gratis voor Britse paspoorten, voor 30 dagen met dubbele binnenkomst, maar u vraagt die nog steeds vooraf aan.',
      },
    ],
    ctaTitle: 'Laat ons helpen met de praktische details',
    ctaBody: 'Zodra uw ETA is goedgekeurd, kan ons team een route plannen rond uw exacte reisdata, met ophalen op de luchthaven en een privéchauffeur vanaf het moment dat u landt.',
    ctaLabel: 'Plan uw reis met ons',
    relatedTours: [
      { pageId: 'tour7', label: 'Privérondreis van 7 dagen door Sri Lanka' },
    ],
    relatedDestinations: [
      { pageId: 'destSigiriya', label: 'Sigiriya' },
    ],
    relatedGuides: [
      { pageId: 'guideSafety', label: 'Veiligheidsgids voor Sri Lanka' },
      { pageId: 'guideBudget', label: 'Budgetgids voor reizen in Sri Lanka' },
      { pageId: 'guidePrivateDriver', label: 'Gids over privéchauffeurs in Sri Lanka' },
    ],
  }
};
