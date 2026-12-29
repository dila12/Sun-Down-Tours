import type { Locale } from '../locales';

const deIncludes = [
  'Klimatisiertes Privatfahrzeug während der gesamten Reise',
  'Privater englischsprachiger Fahrer immer inklusive',
  'Optionaler Sprachguide auf Englisch, Deutsch, Polnisch und Russisch verfügbar',
  'Flughafentransfer bei Ankunft und Abreise',
  'Unterkunft mit Frühstück und Abendessen (Hotels mit 3 oder 4 Sternen auf Anfrage)',
  'Kraftstoff, Parkgebühren und Mautgebühren',
  'Kostenloses Flaschenwasser während der Transfers',
  'Eine Panoramazugfahrt von Nanu Oya nach Ella',
  'Zugtickets (nach Verfügbarkeit)',
];

const deExcludes = [
  'Eintrittsgelder zu Sehenswürdigkeiten (vor Ort direkt von Reisenden zu zahlen)',
  'Mittagessen',
];

/** Shared include list for multi day packages (not day tours). */
export const PACKAGE_INCLUDES: Record<Locale, string[]> = {
  zh: [
    '全程專屬冷氣車輛',
    '一律由會說英語的專屬司機陪同',
    '可選擇英語、德語、波蘭語與俄語的語言導遊',
    '機場接機與送機',
    '含早餐與晚餐的住宿（可依需求安排三星或四星飯店）',
    '燃料、停車費與高速公路通行費',
    '接送途中提供瓶裝水',
    '從努沃勒埃利耶附近的納努奧亞前往艾拉的風景火車之旅',
    '火車票（依座位情況而定）',
  ],
  ja: [
    'ツアー中ずっと、エアコン付きの専用車',
    '英語を話す専用ドライバーが常に同行',
    '英語、ドイツ語、ポーランド語、ロシア語の言語ガイドをオプションで手配可能',
    '空港での送迎',
    '朝食と夕食付きの宿泊（ご希望により3つ星または4つ星ホテル）',
    '燃料、駐車料金、高速道路料金',
    '移動中のミネラルウォーター',
    'ナヌオヤからエッラまでの景色のよい列車の旅',
    '列車の切符（空席状況によります）',
  ],
  en: [
    'Private air conditioned vehicle throughout the tour',
    'Private English speaking driver always included',
    'Optional language guide available in English, German, Polish and Russian',
    'Airport pickup and drop off',
    'Accommodation with breakfast and dinner (3 star or 4 star hotels on request)',
    'Fuel, parking fees and highway tolls',
    'Complimentary bottled water during transfers',
    'A Scenic Train Ride from Nanu Oya to Ella',
    'Train tickets (subject to availability)',
  ],
  de: deIncludes,
  nl: [
    'Privévoertuig met airconditioning gedurende de hele reis',
    'Privéchauffeur die Engels spreekt, altijd inbegrepen',
    'Optionele taalgids beschikbaar in het Engels, Duits, Pools en Russisch',
    'Ophalen en terugbrengen op de luchthaven',
    'Verblijf met ontbijt en avondeten (hotels met 3 of 4 sterren op aanvraag)',
    'Brandstof, parkeerkosten en tol',
    'Gratis flessenwater tijdens de transfers',
    'Een panoramische treinrit van Nanu Oya naar Ella',
    'Treinkaartjes (afhankelijk van beschikbaarheid)',
  ],
  fr: [
    'Véhicule privé climatisé pendant tout le circuit',
    'Chauffeur privé anglophone toujours inclus',
    'Guide linguistique optionnel disponible en anglais, allemand, polonais et russe',
    'Accueil et dépose à l’aéroport',
    'Hébergement avec petit déjeuner et dîner (hôtels 3 ou 4 étoiles sur demande)',
    'Carburant, frais de parking et péages',
    'Eau en bouteille offerte pendant les transferts',
    'Un trajet panoramique en train de Nanu Oya à Ella',
    'Billets de train (sous réserve de disponibilité)',
  ],
  it: [
    'Veicolo privato climatizzato per tutto il tour',
    'Autista privato di lingua inglese sempre incluso',
    'Guida linguistica opzionale disponibile in inglese, tedesco, polacco e russo',
    'Trasferimento dall’aeroporto all’arrivo e alla partenza',
    'Sistemazione con colazione e cena (hotel a 3 o 4 stelle su richiesta)',
    'Carburante, parcheggio e pedaggi',
    'Acqua in bottiglia in omaggio durante i trasferimenti',
    'Un viaggio panoramico in treno da Nanu Oya a Ella',
    'Biglietti del treno (soggetti a disponibilità)',
  ],
  es: [
    'Vehículo privado con aire acondicionado durante todo el recorrido',
    'Conductor privado de habla inglesa siempre incluido',
    'Guía de idioma opcional disponible en inglés, alemán, polaco y ruso',
    'Recogida y regreso al aeropuerto',
    'Alojamiento con desayuno y cena (hoteles de 3 o 4 estrellas bajo petición)',
    'Combustible, aparcamiento y peajes',
    'Agua embotellada de cortesía durante los traslados',
    'Un viaje panorámico en tren de Nanu Oya a Ella',
    'Billetes de tren (según disponibilidad)',
  ],
  pl: [
    'Prywatny klimatyzowany pojazd przez całą wycieczkę',
    'Prywatny anglojęzyczny kierowca zawsze w cenie',
    'Opcjonalny przewodnik językowy dostępny po angielsku, niemiecku, polsku i rosyjsku',
    'Odbiór z lotniska i odwóz na lotnisko',
    'Zakwaterowanie ze śniadaniem i kolacją (hotele z 3 lub 4 gwiazdkami na życzenie)',
    'Paliwo, parking i opłaty autostradowe',
    'Woda butelkowana w prezencie podczas transferów',
    'Panoramiczna przejażdżka pociągiem z Nanu Oya do Elli',
    'Bilety na pociąg (w zależności od dostępności)',
  ],
  ru: [
    'Частный автомобиль с кондиционером на весь тур',
    'Частный англоязычный водитель всегда включен',
    'Дополнительный языковой гид на английском, немецком, польском и русском языках',
    'Встреча в аэропорту и трансфер в аэропорт',
    'Проживание с завтраком и ужином (отели 3 или 4 звезды по запросу)',
    'Топливо, парковка и дорожные сборы',
    'Бутилированная вода во время трансферов',
    'Панорамная поездка на поезде из Нану Ойя в Эллу',
    'Билеты на поезд (при наличии мест)',
  ],
};

/**
 * Same list without the last two lines (Nanu Oya to Ella train and train tickets),
 * for tours whose route does not include that train ride.
 */
export const PACKAGE_INCLUDES_NO_TRAIN = Object.fromEntries(
  Object.entries(PACKAGE_INCLUDES).map(([locale, items]) => [locale, items.slice(0, -2)]),
) as Record<Locale, string[]>;

/** The shared list with another train line in place of Nanu Oya to Ella. */
function withTrain(line: Record<Locale, string>): Record<Locale, string[]> {
  return Object.fromEntries(
    Object.entries(PACKAGE_INCLUDES).map(([locale, items]) => [
      locale,
      [...items.slice(0, -2), line[locale as Locale], ...items.slice(-1)],
    ]),
  ) as Record<Locale, string[]>;
}

/** 4 day tour: train from Hali Ela to Ella. */
export const PACKAGE_INCLUDES_TRAIN_HALI_ELA_ELLA = withTrain({
  en: 'A Scenic Train Ride from Hali Ela to Ella',
  de: 'Eine Panoramazugfahrt von Hali Ela nach Ella',
  fr: 'Un trajet panoramique en train de Hali Ela à Ella',
  it: 'Un viaggio panoramico in treno da Hali Ela a Ella',
  es: 'Un viaje panorámico en tren de Hali Ela a Ella',
  pl: 'Panoramiczna przejażdżka pociągiem z Hali Ela do Elli',
  ru: 'Панорамная поездка на поезде из Хали Элы в Эллу',
  nl: 'Een panoramische treinrit van Hali Ela naar Ella',
  ja: 'ハリエラからエッラまでの景色のよい列車の旅',
  zh: '從哈利艾拉前往艾拉的風景火車之旅',
});

/** 5 and 8 day tours: train from Nanu Oya to Hali Ela. */
export const PACKAGE_INCLUDES_TRAIN_NANU_OYA_HALI_ELA = withTrain({
  en: 'A Scenic Train Ride from Nanu Oya to Hali Ela',
  de: 'Eine Panoramazugfahrt von Nanu Oya nach Hali Ela',
  fr: 'Un trajet panoramique en train de Nanu Oya à Hali Ela',
  it: 'Un viaggio panoramico in treno da Nanu Oya a Hali Ela',
  es: 'Un viaje panorámico en tren de Nanu Oya a Hali Ela',
  pl: 'Panoramiczna przejażdżka pociągiem z Nanu Oya do Hali Ela',
  ru: 'Панорамная поездка на поезде из Нану Ойя в Хали Элу',
  nl: 'Een panoramische treinrit van Nanu Oya naar Hali Ela',
  ja: 'ナヌオヤからハリエラまでの景色のよい列車の旅',
  zh: '從納努奧亞前往哈利艾拉的風景火車之旅',
});

/** Shared exclude list for multi day packages (not day tours). */
export const PACKAGE_EXCLUDES: Record<Locale, string[]> = {
  zh: [
    '景點門票（由旅客在現場直接支付）',
    '午餐',
  ],
  ja: [
    '観光地の入場料（現地で旅行者が直接お支払い）',
    '昼食',
  ],
  en: [
    'Admission / entrance fees to attractions (required to be paid directly on site by travelers)',
    'Lunch',
  ],
  de: deExcludes,
  nl: [
    'Entreegelden voor bezienswaardigheden (door reizigers ter plaatse te betalen)',
    'Lunch',
  ],
  fr: [
    'Frais d’entrée aux sites (à payer sur place par les voyageurs)',
    'Déjeuner',
  ],
  it: [
    'Biglietti d’ingresso alle attrazioni (da pagare sul posto dai viaggiatori)',
    'Pranzo',
  ],
  es: [
    'Entradas a las atracciones (a pagar en el lugar por los viajeros)',
    'Almuerzo',
  ],
  pl: [
    'Bilety wstępu do atrakcji (płatne na miejscu przez podróżnych)',
    'Lunch',
  ],
  ru: [
    'Входные билеты на достопримечательности (оплачиваются путешественниками на месте)',
    'Обед',
  ],
};
