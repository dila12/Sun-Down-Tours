import type { ArticleContent } from '../articles/types';

/**
 * Colombo destination (pageId: destColombo).
 * High volume UK related query: "colombo sri lanka" / "colombo".
 */
export const COLOMBO_DEST: ArticleContent = {
  en: {
    h1: 'Colombo, Sri Lanka: Airport Gateway, City Stop and First Night',
    lead:
      'Colombo is where almost every UK flight to Sri Lanka lands. Bandaranaike International Airport (CMB) sits north of the city at Katunayake; the commercial capital itself is a first or last night of markets, colonial streets, Buddhist temples and the Indian Ocean promenade. It is not usually a week long holiday on its own.',
    heroImage: 'assets/img/5daysTours/40.webp',
    heroAlt: 'Colombo city and Indian Ocean coastline, Sri Lanka',
    sections: [
      {
        id: 'gateway',
        title: 'Colombo airport vs Colombo city',
        body: 'CMB (Bandaranaike International Airport) is in Katunayake, not downtown. Negombo beach hotels are 20 to 40 minutes from the terminal and suit late Heathrow arrivals. Colombo city hotels are typically  45 to 90 minutes depending on traffic. Mixing up “Colombo airport” and “Colombo city” is the most common first night planning mistake.\n\nA booked ahead private transfer beats informal taxi offers in the arrivals hall. Share your flight number so the driver can track delays.',
      },
      {
        id: 'whatToDo',
        title: 'What to do with one day in Colombo',
        body: 'If you have a full day, a private city loop can cover Galle Face Green, the National Museum or Independence Memorial, Gangaramaya Temple, Pettah market (go with a guide, keep bags close) and a cinnamon or colonial quarter walk. The Port City and newer high rises change the skyline; older Cinnamon Gardens and the Fort area still show the trading port history.\n\nFood is a reason to linger: hoppers, kottu, seafood and Malay influenced dishes. If you only have a jet lagged evening, a quiet hotel, a short Galle Face walk and an early night is the kinder plan.',
      },
      {
        id: 'inAnItinerary',
        title: 'Where Colombo sits on a round tour',
        body: 'Classic private tours leave Colombo or Negombo for Sigiriya and the Cultural Triangle, then hill country, safari and the south coast, returning to CMB at the end. Spending three nights in Colombo at the start usually wastes beach and wildlife time.\n\nA last night in the city works if your outbound flight is late and you do not want a 3 a.m. pickup from Galle. Otherwise west coast hotels (Kalutara, Waskaduwa) or Negombo keep the airport run shorter.',
      },
      {
        id: 'practical',
        title: 'Practical tips',
        body: 'Traffic is heavy in weekday peaks. Ride hailing apps work in the city; for intercity travel a chauffeur guide is still the standard. Dress modestly for temples. Keep valuables secure in Pettah. Colombo weather is hot and humid year round, with heavier rain in the southwest monsoon (May to September).\n\nTime in Sri Lanka is UTC+5:30. Set your watch on the aircraft so morning temple visits and safari starts are not a surprise.',
      },
    ],
    faq: [
      {
        q: 'Is Colombo worth visiting on a Sri Lanka holiday?',
        a: 'Yes as a gateway: one night or a focused city day. Most UK visitors then leave for Sigiriya, Kandy, Ella, Yala and the coast rather than treating Colombo as the main destination.',
      },
      {
        q: 'How far is Colombo airport from the city?',
        a: 'Typically  45 to 90 minutes by road, traffic dependent. Negombo is closer to CMB than downtown Colombo.',
      },
      {
        q: 'Should I stay in Colombo after a London flight?',
        a: 'If you land late, Negombo or a west coast hotel is often easier than a city centre hotel. If you want a city dinner and museums, Colombo works as a first full day after sleep.',
      },
    ],
    ctaTitle: 'Start or finish in Colombo with a private driver',
    ctaBody: 'We arrange CMB pickup, a sensible first night hotel and the onward route to the Cultural Triangle or the coast.',
    ctaLabel: 'Plan airport pickup',
    relatedTours: [
      { pageId: 'tour7', label: '7 day Sri Lanka tour' },
      { pageId: 'tour5', label: '5 day Sri Lanka tour' },
    ],
    relatedDestinations: [
      { pageId: 'destNegombo', label: 'Negombo' },
      { pageId: 'destGalle', label: 'Galle' },
      { pageId: 'destKandy', label: 'Kandy' },
    ],
    relatedGuides: [
      { pageId: 'guideAirportTransfers', label: 'Airport transfers' },
      { pageId: 'guidePrivateDriver', label: 'Sri Lanka private driver guide' },
      { pageId: 'guideVisa', label: 'Entry requirements' },
    ],
  },
  de: {
    h1: 'Colombo, Sri Lanka: Flughafen, Stadtstopp und erste Nacht',
    lead:
      'In Colombo landen fast alle Flüge aus Deutschland. Der Bandaranaike International Airport (CMB) liegt nördlich der Stadt in Katunayake; die Handelsmetropole selbst ist erste oder letzte Nacht mit Märkten, Kolonialstrassen, Tempeln und Galle Face  selten ein Wochenurlaub für sich.',
    heroAlt: 'Colombo und die Indik Küste, Sri Lanka',
    sections: [
      {
        title: 'Flughafen Colombo vs. Colombo Stadt',
        body: 'CMB liegt in Katunayake, nicht downtown. Strandhotels in Negombo sind 20 bis 40 minuten vom Terminal und passen zu späten Ankunften aus Frankfurt. Colombo Stadt dauert typischerweise  45 bis 90 minuten. „Flughafen Sri Lanka“ und „Colombo Stadt“ zu verwechseln ist der häufigste Fehler der ersten Nacht.\n\nEin vorab gebuchter privater Transfer schlägt informelle Taxi Angebote in der Ankunftshalle. Flugnummer nennen, dann verfolgt der Fahrer Verspätungen.',
      },
      {
        title: 'Was man mit einem Tag in Colombo macht',
        body: 'Ein privater Stadtrundgang kann Galle Face Green, Nationalmuseum oder Independence Memorial, Gangaramaya Tempel, Pettah (mit Guide, Taschen im Blick) und die Fort-/Cinnamon Gardens Viertel abdecken. Port City verändert die Skyline; die ältere Hafenstadt bleibt sichtbar.\n\nEssen lohnt: Hoppers, Kottu, Meeresfrüchte. Nach einem Nachtflug oft besser: ruhiges Hotel, kurzer Galle Face Spaziergang, frühe Nacht.',
      },
      {
        title: 'Colombo in der Rundreise',
        body: 'Klassische Privatreisen verlassen Colombo oder Negombo Richtung Sigiriya, dann Bergland, Safari und Südküste, zurück zu CMB. Drei Nächte Colombo am Anfang kosten meist Strand und Wildlife Zeit.\n\nEine letzte Stadtnacht lohnt, wenn der Rückflug spät ist und Sie keine 3 Uhr Abholung aus Galle wollen. Sonst halten Westküste oder Negombo den Transfer kurzer.',
      },
      {
        title: 'Praktische Tipps',
        body: 'Berufsverkehr ist dicht. In der Stadt funktionieren Ride Apps; zwischen den Regionen bleibt der Fahrer Guide Standard. In Tempeln bedeckt kleiden. In Pettah Wertsachen sichern. Colombo ist ganzjährig heiss und feucht, mit mehr Regen im Südwestmonsun (Mai bis September).\n\nUhrzeit Sri Lanka: UTC+5:30. Zeitverschiebung zu Deutschland: 4,5 Stunden im Winter, 3,5 in der Sommerzeit.',
      },
    ],
    faq: [
      {
        q: 'Lohnt sich Colombo im Sri Lanka Urlaub?',
        a: 'Ja als Tor: eine Nacht oder ein gezielter Stadttag. Die meisten Gäste aus Deutschland fahren danach nach Sigiriya, Kandy, Ella, Yala und an die Küste.',
      },
      {
        q: 'Wie weit ist der Flughafen Sri Lanka von Colombo Stadt?',
        a: 'Typischerweise  45 bis 90 minuten, verkehrsabhängig. Negombo liegt näher an CMB als die Innenstadt.',
      },
      {
        q: 'Nach dem Flug aus Frankfurt in Colombo übernachten?',
        a: 'Bei später Landung sind Negombo oder ein Westküstenhotel oft einfacher. Colombo wahlen, wenn Sie nach dem Schlafen Museen und Stadt wollen.',
      },
    ],
    ctaTitle: 'In Colombo mit privatem Fahrer starten oder enden',
    ctaBody: 'Wir organisieren CMB Abholung, eine sinnvolle erste Nacht und die Weiterfahrt ins Kulturdreieck oder an die Küste.',
    ctaLabel: 'Flughafenabholung planen',
    relatedTours: [
      { pageId: 'tour7', label: '7 Tage Rundreise' },
      { pageId: 'tour5', label: '5 Tage Rundreise' },
    ],
    relatedDestinations: [
      { pageId: 'destNegombo', label: 'Negombo' },
      { pageId: 'destGalle', label: 'Galle' },
      { pageId: 'destKandy', label: 'Kandy' },
    ],
    relatedGuides: [
      { pageId: 'guideAirportTransfers', label: 'Flughafentransfer' },
      { pageId: 'marketGermany', label: 'Rundreise aus Deutschland' },
      { pageId: 'guideVisa', label: 'Einreise' },
    ],
  },
  fr: {
    h1: 'Colombo Sri Lanka : aéroport CMB, capitale et première nuit',
    lead:
      'Presque tous les vols depuis Paris atterrissent à Colombo. L’aéroport international Bandaranaike (CMB) est au nord, à Katunayake ; Colombo reste la porte d’entrée commerciale. La capitale administrative est Sri Jayawardenepura Kotte, juste a côte. Une nuit ou une journée en ville suffisent avant le circuit.',
    heroAlt: 'Colombo et la côte de l’océan Indien, Sri Lanka',
    sections: [
      {
        title: 'Aéroport Sri Lanka vs Colombo ville',
        body: 'CMB est à Katunayake, pas au centre. Negombo est à 20 à 40 minutes du terminal et convient aux arrivées tardives depuis Paris. Colombo ville prend en général 45 à 90 minutes. Confondre « aéroport Sri Lanka » et le centre ville est l’erreur classique de la première nuit.\n\nUn transfert privé réserve à l’avance vaut mieux que les taxis informels du hall. Donnez le numéro de vol : le chauffeur suit les retards.',
      },
      {
        title: 'Que faire en un jour à Colombo',
        body: 'Un circuit privé peut inclure Galle Face Green, le musée national ou Independence Memorial, le temple Gangaramaya, Pettah (avec guide, sacs surveilles) et les quartiers Fort / Cinnamon Gardens. Port City change la skyline ; le vieux port reste lisible.\n\nApres un vol de nuit, un hôtel calme, une courte promenade à Galle Face et un coucher tôt sont souvent plus sages qu’un programme musées charge.',
      },
      {
        title: 'Colombo dans un voyage au Sri Lanka',
        body: 'Les circuits privés quittent Colombo ou Negombo vers Sigiriya, puis le pays du the, un safari et la côte, avant de revenir a CMB. Trois nuits Colombo au début coûtent en général du temps plage et safari.\n\nUne dernière nuit en ville a du sens si le vol retour est tard et que vous refusez un départ à 3 h depuis Galle. Sinon Negombo ou la côte ouest raccourcissent le transfert.',
      },
      {
        title: 'Heure, décalage et conseils pratiques',
        body: 'Heure Sri Lanka : UTC+5:30. Décalage avec la France : 4 h 30 en hiver, 3 h 30 pendant l’heure d’été. Circulation dense aux heures de pointe. Tenue correcte dans les temples. Colombo est chaud et humide toute l’année, plus pluvieux pendant la mousson du sud ouest (mai à septembre).',
      },
    ],
    faq: [
      {
        q: 'Quelle est la capitale du Sri Lanka ?',
        a: 'Sri Jayawardenepura Kotte est la capitale administrative. Colombo reste la ville d’arrivée des vols internationaux et le hub commercial que visent presque toutes les recherches « Colombo Sri Lanka ».',
      },
      {
        q: 'A quelle distance l’aéroport Sri Lanka est il de Colombo ?',
        a: 'Typiquement  45 à 90 minutes selon le trafic. Negombo est plus proche de CMB que le centre ville.',
      },
      {
        q: 'Faut il dormir à Colombo après un vol Paris ?',
        a: 'Si vous atterrissez tard, Negombo ou un hôtel de la côte ouest est souvent plus simple. Choisissez Colombo ville si vous voulez musées et urbanisme le lendemain.',
      },
    ],
    ctaTitle: 'Commencer ou finir à Colombo avec un chauffeur privé',
    ctaBody: 'Nous organisons la prise en charge CMB, une première nuit utile et la suite vers le Triangle Culturel ou la côte.',
    ctaLabel: 'Planifier le transfert aéroport',
    relatedTours: [
      { pageId: 'tour7', label: 'Circuit 7 jours' },
      { pageId: 'tour5', label: 'Circuit 5 jours' },
    ],
    relatedDestinations: [
      { pageId: 'destNegombo', label: 'Negombo' },
      { pageId: 'destGalle', label: 'Galle' },
      { pageId: 'destKandy', label: 'Kandy' },
    ],
    relatedGuides: [
      { pageId: 'guideAirportTransfers', label: 'Transfert aéroport' },
      { pageId: 'marketFrance', label: 'Voyage depuis la France' },
      { pageId: 'guideVisa', label: 'Visa / ETA' },
    ],
  },
  es: {
    h1: 'Colombo Sri Lanka: aeropuerto CMB, ciudad y primera noche',
    lead:
      'Casi todos los vuelos desde España aterrizan en Colombo. El aeropuerto internacional Bandaranaike (CMB) esta al norte, en Katunayake; Colombo es la puerta comercial. Una noche o un día en la ciudad bastan antes del circuito.',
    heroAlt: 'Colombo y la costa del océano Indicó, Sri Lanka',
    sections: [
      {
        title: 'Aeropuerto de Sri Lanka frente a Colombo ciudad',
        body: 'CMB está en Katunayake, no en el centro. Negombo queda a 20 a 40 minutos de la terminal y encaja con llegadas tardías desde Madrid o Barcelona. Colombo ciudad suele llevar  45 a 90 minutos. Confundir «aeropuerto Sri Lanka» con el centro es el error clásico de la primera noche.\n\nUn traslado privado reservado supera a los taxis informales del hall. Dad el número de vuelo: el chofer sigue los retrasos.',
      },
      {
        title: 'Que ver en un día en Colombo',
        body: 'Un circuito privado puede incluir Galle Face Green, el museo nacional o Independence Memorial, el templo Gangaramaya, Pettah (con guía, bolsos a la vista) y Fort / Cinnamon Gardens. Tras un vuelo nocturno, hotel tranquilo y una paseo corto suelen ser más sensatos que un día de museos cargado.',
      },
      {
        title: 'Colombo en un viaje a Sri Lanka',
        body: 'Los circuitos privados salen de Colombo o Negombo hacia Sigiriya, país del te, safari y costa, y vuelven a CMB. Tres noches en Colombo al inicio suelen restar playa y fauna.\n\nUna última noche en ciudad tiene sentido si el vuelo de vuelta es tarde. Si no, Negombo o la costa oeste acortan el traslado.',
      },
      {
        title: 'Hora, diferencia horaria y consejos',
        body: 'Hora en Sri Lanka: UTC+5:30. Respecto a España: 4 h 30 en invierno, 3 h 30 en verano. Tráfico denso. Vestid modestos en templos. Colombo es cálido y húmedo todo el año, más lluvioso en el monzón del suroeste (mayo a septiembre).',
      },
    ],
    faq: [
      {
        q: 'Donde esta el aeropuerto de Sri Lanka respecto a Colombo?',
        a: 'En Katunayake, típicamente  45 a 90 minutos del centro. Negombo está más cerca de CMB que el casco urbano.',
      },
      {
        q: 'Dormir en Colombo tras un vuelo desde España?',
        a: 'Si aterrizais tarde, Negombo o un hotel de la costa oeste suele ser más fácil. Elegid Colombo ciudad si quereis museos al día siguiente.',
      },
      {
        q: 'Merece la pena Colombo en un viaje a Sri Lanka?',
        a: 'Si como puerta de entrada: una noche o un día de ciudad. La mayoría de los viajeros sigue después hacia Sigiriya, Kandy, Ella, Yala y la costa.',
      },
    ],
    ctaTitle: 'Empezar o terminar en Colombo con chofer privado',
    ctaBody: 'Organizamos la recogida en CMB, una primera noche útil y la continuación hacia el Triángulo Cultural o la costa.',
    ctaLabel: 'Planificar el traslado',
    relatedTours: [
      { pageId: 'tour7', label: 'Circuito 7 días' },
      { pageId: 'tour5', label: 'Circuito 5 días' },
    ],
    relatedDestinations: [
      { pageId: 'destNegombo', label: 'Negombo' },
      { pageId: 'destGalle', label: 'Galle' },
      { pageId: 'destKandy', label: 'Kandy' },
    ],
    relatedGuides: [
      { pageId: 'guideAirportTransfers', label: 'Traslado aeropuerto' },
      { pageId: 'marketSpain', label: 'Viajar desde España' },
      { pageId: 'guideVisa', label: 'Visado / ETA' },
    ],
  },
  pl: {
    h1: 'Kolombo Sri Lanka: lotnisko CMB, miasto i pierwsza noc',
    lead:
      'Prawie wszystkie loty z Polski lądują w Kolombo. Lotnisko Bandaranaike (CMB) leży na północ, w Katunayake; Colombo/Kolombo to brama handlowa. Jedna noc lub dzień w mieście wystarczy przed objazdem.',
    heroAlt: 'Kolombo i wybrzeże Oceanu Indyjskiego, Sri Lanka',
    sections: [
      {
        title: 'Lotnisko Sri Lanka a miasto Kolombo',
        body: 'CMB jest w Katunayake, nie w centrum. Negombo to 20 do 40 minut od terminalu i pasuje do późnych przylotow z Warszawy. Miasto Colombo to zwykle  45 do 90 minut. Mylenie „lotnisko Sri Lanka” z centrum to klasyczny błąd pierwszej nocy.\n\nPrywatny transfer z rezerwacja bije taksówki z hali. Podajcie numer lotu: kierowca śledzi opóźnienia.',
      },
      {
        title: 'Co zobaczyć w Kolombo w jeden dzień',
        body: 'Prywatny objazd może objąć Galle Face Green, muzeum narodowe, świątynię Gangaramaya, Pettah (z przewodnikiem) i Fort. Po nocnym locie spokojny hotel i krótki spacer zwykle biją przeladowany dzień muzeów.',
      },
      {
        title: 'Kolombo na trasie objazdu',
        body: 'Typowa prywatna trasa prowadzi z Kolombo lub Negombo do Sigiriyi i Trójkąta Kulturowego, a potem przez góry i parki narodowe na południowe wybrzeże. Trzy noce w mieście na początku zwykle zabierają czas na plażę i safari.\n\nOstatni nocleg w Kolombo ma sens przy późniejszym locie powrotnym. W innym wypadku hotel w Negombo lub na zachodnim wybrzeżu pozwala skrócić dojazd do CMB.',
      },
      {
        title: 'Praktyczne wskazówki',
        body: 'W godzinach szczytu ruch jest intensywny. W mieście działają aplikacje przewozowe, a na dłuższych trasach wygodnym rozwiązaniem jest lokalny kierowca. Do świątyń załóż skromny strój, a w Pettah pilnuj bagażu. Przez cały rok jest gorąco i wilgotno; największe opady przynosi południowo-zachodni monsun od maja do września.\n\nNa Sri Lance obowiązuje czas UTC+5:30. Uwzglednij różnice czasu przy planowaniu porannych wycieczek i rozmów z kierowca.',
      },
    ],
    faq: [
      {
        q: 'Jak daleko lotnisko Sri Lanka jest od Kolombo?',
        a: 'Zwykle  45 do 90 minut. Negombo jest bliżej CMB niż centrum.',
      },
      {
        q: 'Czy Kolombo warto zobaczyć w trakcie wyjazdu na Sri Lanke?',
        a: 'Tak jako brama: jedna noc albo jeden dzień w mieście. Potem większość gości jedzie do Sigiriyi, Kandy, Elli, Yali i na wybrzeże.',
      },
      {
        q: 'Czy nocować w Kolombo po przylocie z Polski?',
        a: 'Przy późnych ladowaniach Negombo albo hotel na zachodnim wybrzeżu jest zwykle prostszy. Kolombo ma sens, jeśli następnego dnia chcecie muzea i kolacje w mieście.',
      },
    ],
    ctaTitle: 'Zacząć lub skończyć w Kolombo z prywatnym kierowca',
    ctaBody: 'Organizujemy odbiór z CMB, rozsądna pierwsza noc i wyjazd do Trójkąta Kulturowego lub na wybrzeże.',
    ctaLabel: 'Zaplanuj transfer',
    relatedTours: [
      { pageId: 'tour7', label: 'Wycieczka 7 dni' },
      { pageId: 'tour5', label: 'Wycieczka 5 dni' },
    ],
    relatedDestinations: [
      { pageId: 'destNegombo', label: 'Negombo' },
      { pageId: 'destGalle', label: 'Galle' },
      { pageId: 'destKandy', label: 'Kandy' },
    ],
    relatedGuides: [
      { pageId: 'guideAirportTransfers', label: 'Transfer z lotniska' },
      { pageId: 'marketPoland', label: 'Wakacje z Polski' },
      { pageId: 'guideVisa', label: 'Wiza / ETA' },
    ],
  },
  it: {
    h1: 'Colombo Sri Lanka: aeroporto CMB, capitale e prima notte',
    lead:
      'Quasi tutti i voli dall’Italia atterrano a Colombo. L’aeroporto Bandaranaike (CMB) e a nord, a Katunayake. La capitale amministrativa e Sri Jayawardenepura Kotte; Colombo resta la porta commerciale. Una notte o un giorno in città bastano prima del tour.',
    heroAlt: 'Colombo e la costa dell’Oceano Indiano, Sri Lanka',
    sections: [
      {
        title: 'Aeroporto Sri Lanka e Colombo città',
        body: 'CMB e a Katunayake, non in centro. Negombo e a 20 a 40 minuti dal terminal e va bene per arrivi tardi da Milano. Colombo città richiede in genere  45 a 90 minuti. Confondere «aeroporto Sri Lanka» con il centro e l’errore classico della prima notte.',
      },
      {
        title: 'Cosa vedere in un giorno a Colombo',
        body: 'Un giro privato può includere Galle Face Green, il museo nazionale, il tempio Gangaramaya, Pettah (con guida) e Fort. Dopo un volo notturno, hotel tranquillo e una passeggiata breve battono un giorno di musei carico.',
      },
      {
        title: 'Colombo in un itinerario privato',
        body: 'Un classico itinerario parte da Colombo o Negombo verso Sigiriya e il Triangolo Culturale, poi prosegue tra altopiani, parchi e costa meridionale prima di tornare a CMB. Fermarsi tre notti in città all’inizio lascia meno tempo per spiagge e safari.\n\nL’ultima notte a Colombo e comoda se il volo di ritorno parte tardi; altrimenti Negombo o un hotel sulla costa ovest riducono il trasferimento per l’aeroporto.',
      },
      {
        title: 'Consigli pratici',
        body: 'Il traffico e intenso nelle ore di punta. In città funzionano le app di trasporto; per gli spostamenti tra regioni e utile un autista locale. Nei templi vestite in modo rispettoso e a Pettah tenete d’occhio i bagagli. Il clima è caldo è umido tutto l’anno, con piogge più forti durante il monsone sud ovest, da maggio a settembre.\n\nL’ora locale e UTC+5:30. Consideratela per visite mattutine e appuntamenti con l’autista.',
      },
    ],
    faq: [
      {
        q: 'Qual e la capitale dello Sri Lanka?',
        a: 'Sri Jayawardenepura Kotte e la capitale amministrativa. Colombo resta la città d’arrivo dei voli internazionali e l’hub commerciale.',
      },
      {
        q: 'Quanto dista l’aeroporto di Colombo dalla città?',
        a: 'Di solito da 45 a 90 minuti, secondo il traffico. Negombo e più vicina a CMB del centro di Colombo.',
      },
      {
        q: 'Conviene dormire a Colombo dopo un volo dall’Italia?',
        a: 'Se atterrate tardi, Negombo o un hotel sulla costa ovest e spesso più semplice. Colombo città ha senso se il giorno dopo volete musei e una cena in città.',
      },
    ],
    ctaTitle: 'Iniziare o finire a Colombo con autista privato',
    ctaBody: 'Organizziamo il prelievo a CMB, una prima notte utile e la prosecuzione verso il Triangolo Culturale o la costa.',
    ctaLabel: 'Pianificare il transfer',
    relatedTours: [
      { pageId: 'tour7', label: 'Tour 7 giorni' },
      { pageId: 'tour5', label: 'Tour 5 giorni' },
    ],
    relatedDestinations: [
      { pageId: 'destNegombo', label: 'Negombo' },
      { pageId: 'destGalle', label: 'Galle' },
      { pageId: 'destKandy', label: 'Kandy' },
    ],
    relatedGuides: [
      { pageId: 'guideAirportTransfers', label: 'Transfer aeroporto' },
      { pageId: 'marketItaly', label: 'Viaggio dall’Italia' },
      { pageId: 'guideVisa', label: 'Visto / ETA' },
    ],
  },
  ru: {
    h1: 'Коломбо Шри Ланка: аэропорт CMB, столица и первая ночь',
    lead:
      'Почти все рейсы из России садятся в Коломбо. Аэропорт Бандаранайке (CMB) севернее, в Катунаяке. Административная столица, Шри Джаяварденепура Котте; Коломбо остаётся коммерческими воротами. Одной ночи или дня в городе достаточно перед туром.',
    heroAlt: 'Коломбо и побережье Индийского океана, Шри Ланка',
    sections: [
      {
        title: 'Аэропорт Шри Ланки и город Коломбо',
        body: 'Аэропорт CMB находится в Катунаяке, а не в центре Коломбо. Негомбо расположен примерно в 20–40 минутах езды от терминала и часто удобнее для первой ночи после позднего рейса. До отеля в центре города обычно ехать 45–90 минут, в зависимости от трафика.\n\nЗаранее заказанный трансфер избавит от поиска машины после прилёта. Передайте номер рейса, чтобы водитель мог проверить задержки.',
      },
      {
        title: 'Что успеть за день в Коломбо',
        body: 'Частный круг может включать Galle Face Green, национальный музей, храм Гангарамая, Петтах (с гидом) и Форт. После ночного рейса спокойный отель и короткая прогулка лучше перегруженного дня музеев.',
      },
      {
        title: 'Коломбо в маршруте по острову',
        body: 'Частные поездки обычно продолжаются из Коломбо или Негомбо к Сигирии и объектам Культурного треугольника, затем в горный регион, на сафари и к южному побережью. Три ночи в городе в начале путешествия могут сократить время у моря и в национальных парках.\n\nПоследняя ночь в Коломбо удобна перед поздним вылетом. Если рейс ранний, выбирайте отель ближе к аэропорту или в Негомбо.',
      },
      {
        title: 'Практические советы',
        body: 'В будни движение особенно плотное в часы пик. Для поездок по городу доступны приложения такси, а для маршрутов между регионами удобно заранее договориться с водителем. В храмах принято закрывать плечи и колени; в районе Петтах следите за вещами. В Коломбо жарко и влажно круглый год, а самые сильные дожди обычно приходятся на юго западный муссон с мая по сентябрь.\n\nМестное время UTC+5:30. Учитывайте его при планировании утренних экскурсий и трансферов.',
      },
    ],
    faq: [
      {
        q: 'Какой город является столицей Шри Ланки?',
        a: 'Административная столица страны Шри Джаяварденепура Котте. Большинство международных рейсов прибывает в аэропорт рядом с Коломбо, крупнейшим коммерческим центром страны.',
      },
      {
        q: 'Как далеко аэропорт от центра Коломбо?',
        a: 'Обычно от 45 до 90 минут, в зависимости от пробок. Негомбо ближе к CMB, чем центр Коломбо.',
      },
      {
        q: 'Стоит ли ночевать в Коломбо после перелёта?',
        a: 'Если рейс прибывает поздно, Негомбо или отель на западном побережье часто удобнее. Коломбо подходит, если на следующий день нужны музеи и ужин в городе.',
      },
    ],
    ctaTitle: 'Начать или закончить в Коломбо с частным водителем',
    ctaBody: 'Организуем встречу в CMB, разумную первую ночь и выезд в Культурный треугольник или на побережье.',
    ctaLabel: 'Спланировать трансфер',
    relatedTours: [
      { pageId: 'tour7', label: 'Тур 7 дней' },
      { pageId: 'tour5', label: 'Тур 5 дней' },
    ],
    relatedDestinations: [
      { pageId: 'destNegombo', label: 'Негомбо' },
      { pageId: 'destGalle', label: 'Галле' },
      { pageId: 'destKandy', label: 'Канди' },
    ],
    relatedGuides: [
      { pageId: 'guideAirportTransfers', label: 'Трансфер из аэропорта' },
      { pageId: 'marketRussia', label: 'Туры из России' },
      { pageId: 'guideVisa', label: 'Виза / ETA' },
    ],
  },
  nl: {
    h1: 'Colombo Sri Lanka: luchthaven CMB, stad en eerste nacht',
    lead:
      'Bijna alle vluchten vanuit Nederland landen in Colombo. Luchthaven colombo (CMB) ligt in Katunayake, niet in het centrum. Een nacht of een dag in de stad volstaat voor een privé-rondreis.',
    heroAlt: 'Colombo en de Indische Oceaan, Sri Lanka',
    sections: [
      {
        title: 'Luchthaven sri lanka versus Colombo stad',
        body: 'CMB ligt in Katunayake. Negombo is 20 tot 40 minuten van de terminal na een late landing. Colombo stad is meestal 45 tot 90 minuten. Verwissel luchthaven colombo niet met het stadscentrum.',
      },
      {
        title: 'Wat te doen in een dag in Colombo',
        body: 'Een privé-ronde kan Galle Face Green, het nationale museum, Gangaramaya, Pettah (met gids) en Fort omvatten. Na een nachtvlucht is een rustig hotel vaak beter dan een volle museumdag.',
      },
      {
        title: 'Colombo in een rondreis',
        body: 'Veel privereizen vertrekken vanuit Colombo of Negombo naar Sigiriya en de Culturele Driehoek, en gaan daarna verder naar de hooglanden, nationale parken en de zuidkust. Drie nachten in de stad aan het begin laten meestal minder tijd over voor strand en safari.\n\nEen laatste nacht in Colombo is handig bij een late terugvlucht. Anders verkort een hotel in Negombo of aan de westkust de rit naar CMB.',
      },
      {
        title: 'Praktische tips',
        body: 'Tijdens de spits is het verkeer druk. In de stad zijn taxi apps beschikbaar; voor langere ritten is een lokale chauffeur praktisch. Draag gepaste kleding bij tempels en let in Pettah op uw spullen. Colombo is het hele jaar warm en vochtig, met meer regen tijdens de zuidwestmoesson van mei tot september.\n\nDe lokale tijd is UTC+5:30. Houd daar rekening mee bij vroege bezoeken en transfers.',
      },
    ],
    faq: [
      {
        q: 'Waar is de luchthaven sri lanka ten opzichte van Colombo?',
        a: 'In Katunayake. Negombo is dichterbij CMB dan het centrum.',
      },
      {
        q: 'Is Colombo de moeite waard tijdens een reis door Sri Lanka?',
        a: 'Ja als startpunt: een nacht of een gerichte stadsdag. De meeste reizigers gaan daarna door naar Sigiriya, Kandy, Ella, Yala en de kust.',
      },
      {
        q: 'Moet ik in Colombo overnachten na een vlucht uit Nederland?',
        a: 'Bij een late landing zijn Negombo of een hotel aan de westkust vaak eenvoudiger. Kies Colombo als u de volgende dag musea en een diner in de stad wilt.',
      },
    ],
    ctaTitle: 'Begin of eindig in Colombo met een privé-chauffeur',
    ctaBody: 'Wij regelen ophalen in CMB, een zinnige eerste nacht en vertrek naar de Culturele Driehoek of de kust.',
    ctaLabel: 'Transfer plannen',
    relatedTours: [
      { pageId: 'tour7', label: 'Rondreis 7 dagen' },
      { pageId: 'tour5', label: 'Rondreis 5 dagen' },
    ],
    relatedDestinations: [
      { pageId: 'destNegombo', label: 'Negombo' },
      { pageId: 'destGalle', label: 'Galle' },
      { pageId: 'destKandy', label: 'Kandy' },
    ],
    relatedGuides: [
      { pageId: 'guideAirportTransfers', label: 'Luchthaven transfer' },
      { pageId: 'marketNetherlands', label: 'Vakantie vanuit Nederland' },
      { pageId: 'guideVisa', label: 'Visum / ETA' },
    ],
  },
};
