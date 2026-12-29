import type { Locale } from '../locales';
import { TOUR_PRICE_2P_USD } from '../../utils/tour-prices.static';
import { threeStarPackageTotal } from '../../utils/tour-hotel-prices';
import type { TourFaqItem } from './localize';

/**
 * "How much does this tour cost?" answer for every tour page.
 * Amounts come from tour-prices.static.ts and tour-hotel-prices.ts, so the
 * text always follows the booking prices.
 */
interface PriceCopy {
  /** Question for a multi day tour. */
  multiQ: (days: number) => string;
  /** Answer for a multi day tour: 4 star total, 4 star per person, 3 star total (0 when not offered). */
  multiA: (four: string, perPerson: string, three: string | null) => string;
  /** Question for a day tour. */
  dayQ: (place: string) => string;
  dayA: (total: string, perPerson: string) => string;
  /** Place name in this language, by page id. */
  places: Record<string, string>;
}

const PLACES_LATIN: Record<string, string> = {
  ellaDay: 'Ella',
  galleDay: 'Galle',
  kandyDay: 'Kandy',
  sigiriyaDay: 'Sigiriya',
};

const COPY: Record<Locale, PriceCopy> = {
  en: {
    multiQ: (d) => `How much does the ${d} day Sri Lanka tour cost?`,
    multiA: (f, p, t) =>
      `The price for 2 people is ${f} in total with 4 star hotels, which is ${p} per person.${t ? ` With 3 star hotels it is ${t} in total.` : ''} Choose your group size in the booking form to see your own price. Lunch, entrance fees and safari jeep hire are extra.`,
    dayQ: (x) => `How much does the ${x} day tour cost?`,
    dayA: (f, p) =>
      `The price for 2 people is ${f} in total, which is ${p} per person, with a private car and driver. Choose your group size in the booking form to see your own price. Entrance fees and meals are extra.`,
    places: PLACES_LATIN,
  },
  de: {
    multiQ: (d) => `Was kostet die Sri Lanka Rundreise über ${d} Tage?`,
    multiA: (f, p, t) =>
      `Für 2 Personen kostet die Rundreise mit 4 Sterne Hotels insgesamt ${f}, also ${p} pro Person.${t ? ` Mit 3 Sterne Hotels sind es insgesamt ${t}.` : ''} Wählen Sie im Buchungsformular Ihre Gruppengröße, um Ihren Preis zu sehen. Mittagessen, Eintrittsgebühren und Safari Jeeps kommen hinzu.`,
    dayQ: (x) => `Was kostet die Tagestour nach ${x}?`,
    dayA: (f, p) =>
      `Für 2 Personen kostet die Tagestour insgesamt ${f}, also ${p} pro Person, mit Privatwagen und Fahrer. Wählen Sie im Buchungsformular Ihre Gruppengröße, um Ihren Preis zu sehen. Eintrittsgebühren und Mahlzeiten kommen hinzu.`,
    places: PLACES_LATIN,
  },
  fr: {
    multiQ: (d) => `Combien coûte le circuit de ${d} jours au Sri Lanka ?`,
    multiA: (f, p, t) =>
      `Pour 2 personnes, le circuit coûte ${f} au total en hôtels 4 étoiles, soit ${p} par personne.${t ? ` En hôtels 3 étoiles, il coûte ${t} au total.` : ''} Indiquez la taille de votre groupe dans le formulaire de réservation pour voir votre prix. Les déjeuners, les entrées et la location des jeeps de safari sont en supplément.`,
    dayQ: (x) => `Combien coûte l’excursion d’une journée à ${x} ?`,
    dayA: (f, p) =>
      `Pour 2 personnes, l’excursion coûte ${f} au total, soit ${p} par personne, avec voiture privée et chauffeur. Indiquez la taille de votre groupe dans le formulaire de réservation pour voir votre prix. Les entrées et les repas sont en supplément.`,
    places: PLACES_LATIN,
  },
  it: {
    multiQ: (d) => `Quanto costa il tour dello Sri Lanka di ${d} giorni?`,
    multiA: (f, p, t) =>
      `Per 2 persone il tour costa ${f} in totale con hotel 4 stelle, cioè ${p} a persona.${t ? ` Con hotel 3 stelle costa ${t} in totale.` : ''} Indicate il numero di persone nel modulo di prenotazione per vedere il vostro prezzo. Pranzi, ingressi e noleggio delle jeep per i safari sono esclusi.`,
    dayQ: (x) => `Quanto costa l’escursione di un giorno a ${x}?`,
    dayA: (f, p) =>
      `Per 2 persone l’escursione costa ${f} in totale, cioè ${p} a persona, con auto privata e autista. Indicate il numero di persone nel modulo di prenotazione per vedere il vostro prezzo. Ingressi e pasti sono esclusi.`,
    places: PLACES_LATIN,
  },
  es: {
    multiQ: (d) => `¿Cuánto cuesta el tour de ${d} días por Sri Lanka?`,
    multiA: (f, p, t) =>
      `Para 2 personas, el tour cuesta ${f} en total con hoteles de 4 estrellas, es decir, ${p} por persona.${t ? ` Con hoteles de 3 estrellas cuesta ${t} en total.` : ''} Elija el tamaño de su grupo en el formulario de reserva para ver su precio. Los almuerzos, las entradas y el alquiler del jeep de safari van aparte.`,
    dayQ: (x) => `¿Cuánto cuesta la excursión de un día a ${x}?`,
    dayA: (f, p) =>
      `Para 2 personas, la excursión cuesta ${f} en total, es decir, ${p} por persona, con coche privado y conductor. Elija el tamaño de su grupo en el formulario de reserva para ver su precio. Las entradas y las comidas van aparte.`,
    places: PLACES_LATIN,
  },
  pl: {
    multiQ: (d) => `Ile kosztuje wycieczka po Sri Lance na ${d} dni?`,
    multiA: (f, p, t) =>
      `Dla 2 osób wycieczka kosztuje łącznie ${f} z hotelami czterogwiazdkowymi, czyli ${p} za osobę.${t ? ` Z hotelami trzygwiazdkowymi to łącznie ${t}.` : ''} Prosimy wybrać liczbę osób w formularzu rezerwacji, aby zobaczyć swoją cenę. Lunche, bilety wstępu i wynajem jeepa na safari są dodatkowo płatne.`,
    dayQ: (x) => `Ile kosztuje jednodniowa wycieczka do ${x}?`,
    dayA: (f, p) =>
      `Dla 2 osób wycieczka kosztuje łącznie ${f}, czyli ${p} za osobę, z prywatnym samochodem i kierowcą. Prosimy wybrać liczbę osób w formularzu rezerwacji, aby zobaczyć swoją cenę. Bilety wstępu i posiłki są dodatkowo płatne.`,
    places: { ellaDay: 'Elli', galleDay: 'Galle', kandyDay: 'Kandy', sigiriyaDay: 'Sigiriyi' },
  },
  ru: {
    multiQ: (d) => `Сколько стоит тур по Шри Ланке на ${d} ${d < 5 ? 'дня' : 'дней'}?`,
    multiA: (f, p, t) =>
      `Для 2 человек тур с отелями 4 звезды стоит ${f} за всех, то есть ${p} на человека.${t ? ` С отелями 3 звезды он стоит ${t} за всех.` : ''} Выберите размер группы в форме бронирования, чтобы увидеть свою цену. Обеды, входные билеты и аренда джипа для сафари оплачиваются отдельно.`,
    dayQ: (x) => `Сколько стоит однодневный тур в ${x}?`,
    dayA: (f, p) =>
      `Для 2 человек тур стоит ${f} за всех, то есть ${p} на человека, с частным автомобилем и водителем. Выберите размер группы в форме бронирования, чтобы увидеть свою цену. Входные билеты и питание оплачиваются отдельно.`,
    places: { ellaDay: 'Эллу', galleDay: 'Галле', kandyDay: 'Канди', sigiriyaDay: 'Сигирию' },
  },
  nl: {
    multiQ: (d) => `Wat kost de rondreis van ${d} dagen door Sri Lanka?`,
    multiA: (f, p, t) =>
      `Voor 2 personen kost de reis in totaal ${f} met hotels met 4 sterren, dus ${p} per persoon.${t ? ` Met hotels met 3 sterren is dat in totaal ${t}.` : ''} Kies uw groepsgrootte in het boekingsformulier om uw prijs te zien. Lunch, entreegelden en de huur van een safarijeep komen erbij.`,
    dayQ: (x) => `Wat kost de dagtocht naar ${x}?`,
    dayA: (f, p) =>
      `Voor 2 personen kost de dagtocht in totaal ${f}, dus ${p} per persoon, met privéauto en chauffeur. Kies uw groepsgrootte in het boekingsformulier om uw prijs te zien. Entreegelden en maaltijden komen erbij.`,
    places: PLACES_LATIN,
  },
  ja: {
    multiQ: (d) => `${d}日間のスリランカツアーの料金はいくらですか？`,
    multiA: (f, p, t) =>
      `2名様の場合、4つ星ホテル利用で合計${f}、お1人様${p}です。${t ? `3つ星ホテル利用の場合は合計${t}です。` : ''}予約フォームで人数を選ぶと、お客様の料金を確認できます。昼食、入場料、サファリのジープ代は別料金です。`,
    dayQ: (x) => `${x}日帰りツアーの料金はいくらですか？`,
    dayA: (f, p) =>
      `2名様の場合、専用車とドライバー付きで合計${f}、お1人様${p}です。予約フォームで人数を選ぶと、お客様の料金を確認できます。入場料とお食事は別料金です。`,
    places: { ellaDay: 'エッラ', galleDay: 'ゴール', kandyDay: 'キャンディ', sigiriyaDay: 'シーギリヤ' },
  },
  zh: {
    multiQ: (d) => `${d}天斯里蘭卡行程的價格是多少？`,
    multiA: (f, p, t) =>
      `2人同行入住4星級飯店，總價為${f}，即每人${p}。${t ? `入住3星級飯店總價為${t}。` : ''}在預訂表單選擇人數，即可看到您的價格。午餐、景點門票與野生動物遊吉普車費用另計。`,
    dayQ: (x) => `${x}一日遊的價格是多少？`,
    dayA: (f, p) =>
      `2人同行總價為${f}，即每人${p}，含專屬車輛與司機。在預訂表單選擇人數，即可看到您的價格。門票與餐飲另計。`,
    places: { ellaDay: '艾拉', galleDay: '加勒', kandyDay: '康提', sigiriyaDay: '錫吉里耶' },
  },
};

/** Written the same way in every language: US$1,300. */
const usd = (amount: number): string =>
  `US$${String(Math.round(amount)).replace(/\B(?=(\d{3})+$)/g, ',')}`;

/** Price question for a tour page, or null when the page has no published price. */
export function tourPriceFaq(
  pageId: string,
  filecode: string | undefined,
  locale: Locale,
): TourFaqItem | null {
  const total = TOUR_PRICE_2P_USD[pageId];
  const copy = COPY[locale];
  if (!(total > 0) || !copy) {
    return null;
  }
  const place = copy.places[pageId];
  if (place) {
    return { q: copy.dayQ(place), a: copy.dayA(usd(total), usd(total / 2)) };
  }
  const days = Number(/^tour(\d+)/.exec(pageId)?.[1] ?? 0);
  if (!days) {
    return null;
  }
  const three = threeStarPackageTotal(filecode, 2);
  return {
    q: copy.multiQ(days),
    a: copy.multiA(usd(total), usd(total / 2), three > 0 ? usd(three) : null),
  };
}
