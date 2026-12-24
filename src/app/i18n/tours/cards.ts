import type { Locale } from '../locales';

/** Visible card/list copy for a single tour in one locale. */
export interface TourCardCopy {
  title: string;
  days: string;
  persons: string;
  imageAlt: string;
}

type CardDict = Record<string, TourCardCopy>;

const en: CardDict = {
  ellaDay: {
    title: 'Ella Day Tour: Departing from Anywhere in Sri Lanka',
    days: '1 day',
    persons: '1 to 20 travellers',
    imageAlt: 'Ella day tour with Nine Arch Bridge and hill country views',
  },
  galleDay: {
    title: 'Galle Day Tour: Departing from Anywhere in Sri Lanka',
    days: '1 day',
    persons: '1 to 20 travellers',
    imageAlt: 'Galle Fort day tour on Sri Lanka’s south coast',
  },
  kandyDay: {
    title: 'Kandy Day Tour: Departing from Anywhere in Sri Lanka',
    days: '1 day',
    persons: '1 to 20 travellers',
    imageAlt: 'Kandy day tour with Temple of the Tooth',
  },
  sigiriyaDay: {
    title: 'Sigiriya Day Tour: Departing from Anywhere in Sri Lanka',
    days: '1 day',
    persons: '1 to 20 travellers',
    imageAlt: 'Sigiriya Lion Rock day tour in the Cultural Triangle',
  },
  tour2ey: {
    title: '2 Day Ella & Yala Safari Tour with 4 Star Hotel Accommodation & Private Transport',
    days: '2 days',
    persons: '1 to 20 travellers',
    imageAlt: '2 day Ella and Yala private safari tour Sri Lanka',
  },
  tour2ek: {
    title: '2 Day Ella & Kandy Private Tour with 4 Star Hotel Accommodation & Private Transport',
    days: '2 days',
    persons: '1 to 20 travellers',
    imageAlt: '2 day Ella and Kandy private tour Sri Lanka',
  },
  tour4: {
    title: '4 Day Sri Lanka Private Tour: Kandy, Ella & Yala Safari',
    days: '4 days',
    persons: '1 to 20 travellers',
    imageAlt: '4 day Sri Lanka private tour with safari',
  },
  tour5: {
    title: '5 Day Sri Lanka Tour with 4 Star Hotel Accommodation, Safari & Beach Stay',
    days: '5 days',
    persons: '1 to 20 travellers',
    imageAlt: '5 day Sri Lanka tour with safari and beach',
  },
  tour6: {
    title: '6 Day Sri Lanka Private Tour with 4 Star Hotel Accommodation, Safari & Beach Stay',
    days: '6 days',
    persons: '1 to 20 travellers',
    imageAlt: '6 day Sri Lanka private tour package',
  },
  tour7: {
    title: '7 Day Sri Lanka Tour with 4 Star Hotel Accommodation, Safari & Beach Stay',
    days: '7 days',
    persons: '1 to 20 travellers',
    imageAlt: '7 day Sri Lanka round tour with safari and beach',
  },
  tour8: {
    title: '8 Day Sri Lanka Private Tour with 4 Star Hotel Accommodation, Safari & Beach Stay',
    days: '8 days',
    persons: '1 to 20 travellers',
    imageAlt: '8 day Sri Lanka private tour package',
  },
  tour10: {
    title: '10 Day Sri Lanka Tour with 4 Star Hotel Accommodation & Private Transport',
    days: '10 days',
    persons: '1 to 20 travellers',
    imageAlt: '10 day Sri Lanka island tour package',
  },
};

const de: CardDict = {
  ellaDay: {
    title: 'Ella Tagestour, Abholung überall in Sri Lanka',
    days: '1 Tag',
    persons: '1 bis 20 Reisende',
    imageAlt: 'Ella Tagestour mit Nine Arch Bridge und Bergland',
  },
  galleDay: {
    title: 'Galle Tagestour: Abholung überall in Sri Lanka',
    days: '1 Tag',
    persons: '1 bis 20 Reisende',
    imageAlt: 'Galle Fort Tagestour an der Südküste Sri Lankas',
  },
  kandyDay: {
    title: 'Kandy Tagestour: Abholung überall in Sri Lanka',
    days: '1 Tag',
    persons: '1 bis 20 Reisende',
    imageAlt: 'Kandy Tagestour mit Zahntempel',
  },
  sigiriyaDay: {
    title: 'Sigiriya Tagestour: Abholung überall in Sri Lanka',
    days: '1 Tag',
    persons: '1 bis 20 Reisende',
    imageAlt: 'Sigiriya Löwenfelsen Tagestour im Kulturdreieck',
  },
  tour2ey: {
    title: '2 Tage Ella & Yala Safari mit 4 Sterne Hotelunterkunft & Privattransfer',
    days: '2 Tage',
    persons: '1 bis 20 Reisende',
    imageAlt: '2 Tage Ella und Yala Privatsafari Sri Lanka',
  },
  tour2ek: {
    title: '2 Tage Ella & Kandy Privatreise mit 4 Sterne Hotelunterkunft & Privattransfer',
    days: '2 Tage',
    persons: '1 bis 20 Reisende',
    imageAlt: '2 Tage Ella und Kandy Privatreise Sri Lanka',
  },
  tour4: {
    title: '4 Tage Sri Lanka Privatreise: Kandy, Ella & Yala Safari',
    days: '4 Tage',
    persons: '1 bis 20 Reisende',
    imageAlt: '4 Tage Sri Lanka Privatreise mit Safari',
  },
  tour5: {
    title: '5 Tage Sri Lanka Rundreise mit 4 Sterne Hotelunterkunft, Safari & Strand',
    days: '5 Tage',
    persons: '1 bis 20 Reisende',
    imageAlt: '5 Tage Sri Lanka Reise mit Safari und Strand',
  },
  tour6: {
    title: '6 Tage Sri Lanka Privatreise mit 4 Sterne Hotelunterkunft, Safari & Strand',
    days: '6 Tage',
    persons: '1 bis 20 Reisende',
    imageAlt: '6 Tage Sri Lanka Privatreisepaket',
  },
  tour7: {
    title: '7 Tage Sri Lanka Rundreise mit 4 Sterne Hotelunterkunft, Safari & Strand',
    days: '7 Tage',
    persons: '1 bis 20 Reisende',
    imageAlt: '7 Tage Sri Lanka Rundreise mit Safari und Strand',
  },
  tour8: {
    title: '8 Tage Sri Lanka Privatreise mit 4 Sterne Hotelunterkunft, Safari & Strand',
    days: '8 Tage',
    persons: '1 bis 20 Reisende',
    imageAlt: '8 Tage Sri Lanka Privatreisepaket',
  },
  tour10: {
    title: '10 Tage Sri Lanka Rundreise mit 4 Sterne Hotelunterkunft & Privattransfer',
    days: '10 Tage',
    persons: '1 bis 20 Reisende',
    imageAlt: '10 Tage Sri Lanka Inselreise',
  },
};

const fr: CardDict = {
  ellaDay: {
    title: 'Excursion à Ella : Départ de n’importe où au Sri Lanka',
    days: '1 jour',
    persons: '1 à 20 voyageurs',
    imageAlt: 'Excursion à Ella avec le Nine Arch Bridge et les montagnes',
  },
  galleDay: {
    title: 'Excursion à Galle : Départ de n’importe où au Sri Lanka',
    days: '1 jour',
    persons: '1 à 20 voyageurs',
    imageAlt: 'Excursion au fort de Galle sur la côte sud',
  },
  kandyDay: {
    title: 'Excursion à Kandy : Départ de n’importe où au Sri Lanka',
    days: '1 jour',
    persons: '1 à 20 voyageurs',
    imageAlt: 'Excursion à Kandy avec le Temple de la Dent',
  },
  sigiriyaDay: {
    title: 'Excursion à Sigiriya : Départ de n’importe où au Sri Lanka',
    days: '1 jour',
    persons: '1 à 20 voyageurs',
    imageAlt: 'Excursion à Sigiriya dans le triangle culturel',
  },
  tour2ey: {
    title: 'Circuit 2 jours Ella & Yala safari, hébergement en hôtel 4 étoiles & transport privé',
    days: '2 jours',
    persons: '1 à 20 voyageurs',
    imageAlt: 'Circuit privé 2 jours Ella et Yala Sri Lanka',
  },
  tour2ek: {
    title: 'Circuit 2 jours Ella & Kandy, hébergement en hôtel 4 étoiles & transport privé',
    days: '2 jours',
    persons: '1 à 20 voyageurs',
    imageAlt: 'Circuit privé 2 jours Ella et Kandy Sri Lanka',
  },
  tour4: {
    title: 'Circuit privé 4 jours : Kandy, Ella & safari à Yala',
    days: '4 jours',
    persons: '1 à 20 voyageurs',
    imageAlt: 'Circuit privé 4 jours au Sri Lanka avec safari',
  },
  tour5: {
    title: 'Circuit 5 jours, hébergement en hôtel 4 étoiles, safari & plage',
    days: '5 jours',
    persons: '1 à 20 voyageurs',
    imageAlt: 'Circuit 5 jours Sri Lanka safari et plage',
  },
  tour6: {
    title: 'Circuit privé 6 jours, hébergement en hôtel 4 étoiles, safari & plage',
    days: '6 jours',
    persons: '1 à 20 voyageurs',
    imageAlt: 'Circuit privé 6 jours au Sri Lanka',
  },
  tour7: {
    title: 'Circuit 7 jours, hébergement en hôtel 4 étoiles, safari & plage',
    days: '7 jours',
    persons: '1 à 20 voyageurs',
    imageAlt: 'Circuit 7 jours Sri Lanka safari et plage',
  },
  tour8: {
    title: 'Circuit privé 8 jours, hébergement en hôtel 4 étoiles, safari & plage',
    days: '8 jours',
    persons: '1 à 20 voyageurs',
    imageAlt: 'Circuit privé 8 jours au Sri Lanka',
  },
  tour10: {
    title: 'Circuit 10 jours, hébergement en hôtel 4 étoiles & transport privé',
    days: '10 jours',
    persons: '1 à 20 voyageurs',
    imageAlt: 'Circuit 10 jours autour du Sri Lanka',
  },
};

const it: CardDict = {
  ellaDay: {
    title: 'Escursione a Ella: Partenza da qualsiasi località in Sri Lanka',
    days: '1 giorno',
    persons: '1 a 20 viaggiatori',
    imageAlt: 'Escursione a Ella con Nine Arch Bridge e colline',
  },
  galleDay: {
    title: 'Escursione a Galle: Partenza da qualsiasi località in Sri Lanka',
    days: '1 giorno',
    persons: '1 a 20 viaggiatori',
    imageAlt: 'Escursione al Forte di Galle sulla costa sud',
  },
  kandyDay: {
    title: 'Escursione a Kandy: Partenza da qualsiasi località in Sri Lanka',
    days: '1 giorno',
    persons: '1 a 20 viaggiatori',
    imageAlt: 'Escursione a Kandy con il Tempio del Dente',
  },
  sigiriyaDay: {
    title: 'Escursione a Sigiriya: Partenza da qualsiasi località in Sri Lanka',
    days: '1 giorno',
    persons: '1 a 20 viaggiatori',
    imageAlt: 'Escursione a Sigiriya nel triangolo culturale',
  },
  tour2ey: {
    title: 'Tour 2 giorni Ella & Yala safari, sistemazione in hotel 4 stelle e trasporto privato',
    days: '2 giorni',
    persons: '1 a 20 viaggiatori',
    imageAlt: 'Tour privato 2 giorni Ella e Yala Sri Lanka',
  },
  tour2ek: {
    title: 'Tour 2 giorni Ella & Kandy, sistemazione in hotel 4 stelle e trasporto privato',
    days: '2 giorni',
    persons: '1 a 20 viaggiatori',
    imageAlt: 'Tour privato 2 giorni Ella e Kandy Sri Lanka',
  },
  tour4: {
    title: 'Tour privato 4 giorni: Kandy, Ella e safari a Yala',
    days: '4 giorni',
    persons: '1 a 20 viaggiatori',
    imageAlt: 'Tour privato 4 giorni in Sri Lanka con safari',
  },
  tour5: {
    title: 'Tour 5 giorni, sistemazione in hotel 4 stelle, safari e spiaggia',
    days: '5 giorni',
    persons: '1 a 20 viaggiatori',
    imageAlt: 'Tour 5 giorni Sri Lanka safari e spiaggia',
  },
  tour6: {
    title: 'Tour privato 6 giorni, sistemazione in hotel 4 stelle, safari e spiaggia',
    days: '6 giorni',
    persons: '1 a 20 viaggiatori',
    imageAlt: 'Tour privato 6 giorni in Sri Lanka',
  },
  tour7: {
    title: 'Tour 7 giorni, sistemazione in hotel 4 stelle, safari e spiaggia',
    days: '7 giorni',
    persons: '1 a 20 viaggiatori',
    imageAlt: 'Tour 7 giorni Sri Lanka safari e spiaggia',
  },
  tour8: {
    title: 'Tour privato 8 giorni, sistemazione in hotel 4 stelle, safari e spiaggia',
    days: '8 giorni',
    persons: '1 a 20 viaggiatori',
    imageAlt: 'Tour privato 8 giorni in Sri Lanka',
  },
  tour10: {
    title: 'Tour 10 giorni, sistemazione in hotel 4 stelle e trasporto privato',
    days: '10 giorni',
    persons: '1 a 20 viaggiatori',
    imageAlt: 'Tour 10 giorni intorno allo Sri Lanka',
  },
};

const es: CardDict = {
  ellaDay: {
    title: 'Excursión a Ella: Salida desde cualquier punto de Sri Lanka',
    days: '1 día',
    persons: '1 a 20 viajeros',
    imageAlt: 'Excursión a Ella con el Nine Arch Bridge y montañas',
  },
  galleDay: {
    title: 'Excursión a Galle: Salida desde cualquier punto de Sri Lanka',
    days: '1 día',
    persons: '1 a 20 viajeros',
    imageAlt: 'Excursión al Fuerte de Galle en la costa sur',
  },
  kandyDay: {
    title: 'Excursión a Kandy: Salida desde cualquier punto de Sri Lanka',
    days: '1 día',
    persons: '1 a 20 viajeros',
    imageAlt: 'Excursión a Kandy con el Templo del Diente',
  },
  sigiriyaDay: {
    title: 'Excursión a Sigiriya: Salida desde cualquier punto de Sri Lanka',
    days: '1 día',
    persons: '1 a 20 viajeros',
    imageAlt: 'Excursión a Sigiriya en el triángulo cultural',
  },
  tour2ey: {
    title: 'Circuito 2 días Ella y Yala safari, alojamiento en hotel de 4 estrellas y transporte privado',
    days: '2 días',
    persons: '1 a 20 viajeros',
    imageAlt: 'Circuito privado 2 días Ella y Yala Sri Lanka',
  },
  tour2ek: {
    title: 'Circuito 2 días Ella y Kandy, alojamiento en hotel de 4 estrellas y transporte privado',
    days: '2 días',
    persons: '1 a 20 viajeros',
    imageAlt: 'Circuito privado 2 días Ella y Kandy Sri Lanka',
  },
  tour4: {
    title: 'Circuito privado 4 días: Kandy, Ella y safari en Yala',
    days: '4 días',
    persons: '1 a 20 viajeros',
    imageAlt: 'Circuito privado 4 días por Sri Lanka con safari',
  },
  tour5: {
    title: 'Circuito 5 días, alojamiento en hotel de 4 estrellas, safari y playa',
    days: '5 días',
    persons: '1 a 20 viajeros',
    imageAlt: 'Circuito 5 días Sri Lanka safari y playa',
  },
  tour6: {
    title: 'Circuito privado 6 días, alojamiento en hotel de 4 estrellas, safari y playa',
    days: '6 días',
    persons: '1 a 20 viajeros',
    imageAlt: 'Circuito privado 6 días por Sri Lanka',
  },
  tour7: {
    title: 'Circuito 7 días, alojamiento en hotel de 4 estrellas, safari y playa',
    days: '7 días',
    persons: '1 a 20 viajeros',
    imageAlt: 'Circuito 7 días Sri Lanka safari y playa',
  },
  tour8: {
    title: 'Circuito privado 8 días, alojamiento en hotel de 4 estrellas, safari y playa',
    days: '8 días',
    persons: '1 a 20 viajeros',
    imageAlt: 'Circuito privado 8 días por Sri Lanka',
  },
  tour10: {
    title: 'Circuito 10 días, alojamiento en hotel de 4 estrellas y transporte privado',
    days: '10 días',
    persons: '1 a 20 viajeros',
    imageAlt: 'Circuito 10 días por la isla de Sri Lanka',
  },
};

const pl: CardDict = {
  ellaDay: {
    title: 'Wycieczka do Elli, odbiór z dowolnego miejsca na Sri Lance',
    days: '1 dzień',
    persons: '1 do 20 podróżnych',
    imageAlt: 'Wycieczka do Elli z Nine Arch Bridge i górami',
  },
  galleDay: {
    title: 'Wycieczka do Galle, odbiór z dowolnego miejsca na Sri Lance',
    days: '1 dzień',
    persons: '1 do 20 podróżnych',
    imageAlt: 'Wycieczka do Fortu Galle na południowym wybrzeżu',
  },
  kandyDay: {
    title: 'Wycieczka do Kandy, odbiór z dowolnego miejsca na Sri Lance',
    days: '1 dzień',
    persons: '1 do 20 podróżnych',
    imageAlt: 'Wycieczka do Kandy ze Świątynią Zęba',
  },
  sigiriyaDay: {
    title: 'Wycieczka do Sigiriyi, odbiór z dowolnego miejsca na Sri Lance',
    days: '1 dzień',
    persons: '1 do 20 podróżnych',
    imageAlt: 'Wycieczka do Sigiriyi w Trójkącie Kulturowym',
  },
  tour2ey: {
    title: 'Wycieczka 2 dni Ella i Yala safari, zakwaterowanie w hotelu z 4 gwiazdkami i prywatny transport',
    days: '2 dni',
    persons: '1 do 20 podróżnych',
    imageAlt: 'Prywatna wycieczka 2 dni Ella i Yala Sri Lanka',
  },
  tour2ek: {
    title: 'Wycieczka 2 dni Ella i Kandy, zakwaterowanie w hotelu z 4 gwiazdkami i prywatny transport',
    days: '2 dni',
    persons: '1 do 20 podróżnych',
    imageAlt: 'Prywatna wycieczka 2 dni Ella i Kandy Sri Lanka',
  },
  tour4: {
    title: 'Prywatna wycieczka 4 dni: Kandy, Ella i safari w Yali',
    days: '4 dni',
    persons: '1 do 20 podróżnych',
    imageAlt: 'Prywatna wycieczka 4 dni po Sri Lance z safari',
  },
  tour5: {
    title: 'Wycieczka 5 dni, zakwaterowanie w hotelu z 4 gwiazdkami, safari i plaża',
    days: '5 dni',
    persons: '1 do 20 podróżnych',
    imageAlt: 'Wycieczka 5 dni Sri Lanka safari i plaża',
  },
  tour6: {
    title: 'Prywatna wycieczka 6 dni, zakwaterowanie w hotelu z 4 gwiazdkami, safari i plaża',
    days: '6 dni',
    persons: '1 do 20 podróżnych',
    imageAlt: 'Prywatna wycieczka 6 dni po Sri Lance',
  },
  tour7: {
    title: 'Wycieczka 7 dni, zakwaterowanie w hotelu z 4 gwiazdkami, safari i plaża',
    days: '7 dni',
    persons: '1 do 20 podróżnych',
    imageAlt: 'Wycieczka 7 dni Sri Lanka safari i plaża',
  },
  tour8: {
    title: 'Prywatna wycieczka 8 dni, zakwaterowanie w hotelu z 4 gwiazdkami, safari i plaża',
    days: '8 dni',
    persons: '1 do 20 podróżnych',
    imageAlt: 'Prywatna wycieczka 8 dni po Sri Lance',
  },
  tour10: {
    title: 'Wycieczka 10 dni, zakwaterowanie w hotelu z 4 gwiazdkami i prywatny transport',
    days: '10 dni',
    persons: '1 do 20 podróżnych',
    imageAlt: 'Wycieczka 10 dni po wyspie Sri Lanka',
  },
};

const ru: CardDict = {
  ellaDay: {
    title: 'Тур в Эллу, выезд из любой точки Шри Ланки',
    days: '1 день',
    persons: 'от 1 до 20 путешественников',
    imageAlt: 'Тур в Эллу с мостом Nine Arch и горами',
  },
  galleDay: {
    title: 'Тур в Галле, выезд из любой точки Шри Ланки',
    days: '1 день',
    persons: 'от 1 до 20 путешественников',
    imageAlt: 'Тур в форт Галле на южном побережье',
  },
  kandyDay: {
    title: 'Тур в Канди, выезд из любой точки Шри Ланки',
    days: '1 день',
    persons: 'от 1 до 20 путешественников',
    imageAlt: 'Тур в Канди с Храмом Зуба Будды',
  },
  sigiriyaDay: {
    title: 'Тур в Сигирию, выезд из любой точки Шри Ланки',
    days: '1 день',
    persons: 'от 1 до 20 путешественников',
    imageAlt: 'Тур в Сигирию в культурном треугольнике',
  },
  tour2ey: {
    title: 'Тур на 2 дня: Элла и сафари в Яле, отель категории 4 звезды и частный трансфер',
    days: '2 дня',
    persons: 'от 1 до 20 путешественников',
    imageAlt: 'Частный тур на 2 дня по Шри Ланке: Элла и Яла',
  },
  tour2ek: {
    title: 'Тур на 2 дня: Элла и Канди, отель категории 4 звезды и частный трансфер',
    days: '2 дня',
    persons: 'от 1 до 20 путешественников',
    imageAlt: 'Частный тур на 2 дня по Шри Ланке: Элла и Канди',
  },
  tour4: {
    title: 'Частный тур на 4 дня: Канди, Элла и сафари в Яле',
    days: '4 дня',
    persons: 'от 1 до 20 путешественников',
    imageAlt: 'Частный тур на 4 дня по Шри Ланке с сафари',
  },
  tour5: {
    title: 'Тур на 5 дней, отель категории 4 звезды, сафари и пляж',
    days: '5 дней',
    persons: 'от 1 до 20 путешественников',
    imageAlt: 'Тур на 5 дней по Шри Ланке с сафари и пляжем',
  },
  tour6: {
    title: 'Частный тур на 6 дней: отель категории 4 звезды, сафари и пляж',
    days: '6 дней',
    persons: 'от 1 до 20 путешественников',
    imageAlt: 'Частный тур на 6 дней по Шри Ланке',
  },
  tour7: {
    title: 'Тур на 7 дней, отель категории 4 звезды, сафари и пляж',
    days: '7 дней',
    persons: 'от 1 до 20 путешественников',
    imageAlt: 'Тур на 7 дней по Шри Ланке с сафари и пляжем',
  },
  tour8: {
    title: 'Частный тур на 8 дней: отель категории 4 звезды, сафари и пляж',
    days: '8 дней',
    persons: 'от 1 до 20 путешественников',
    imageAlt: 'Частный тур на 8 дней по Шри Ланке',
  },
  tour10: {
    title: 'Тур на 10 дней, отель категории 4 звезды и частный трансфер',
    days: '10 дней',
    persons: 'от 1 до 20 путешественников',
    imageAlt: 'Тур на 10 дней по острову Шри Ланка',
  },
};

const nl: CardDict = {
  ellaDay: {
    title: 'Dagtocht Ella: vertrek vanaf elke plek in Sri Lanka',
    days: '1 dag',
    persons: '1 tot 20 reizigers',
    imageAlt: 'Dagtocht naar Ella met de Nine Arch Bridge en uitzichten over het heuvelland',
  },
  galleDay: {
    title: 'Dagtocht Galle: vertrek vanaf elke plek in Sri Lanka',
    days: '1 dag',
    persons: '1 tot 20 reizigers',
    imageAlt: 'Dagtocht naar het fort van Galle aan de zuidkust van Sri Lanka',
  },
  kandyDay: {
    title: 'Dagtocht Kandy: vertrek vanaf elke plek in Sri Lanka',
    days: '1 dag',
    persons: '1 tot 20 reizigers',
    imageAlt: 'Dagtocht naar Kandy met de Tempel van de Tand',
  },
  sigiriyaDay: {
    title: 'Dagtocht Sigiriya: vertrek vanaf elke plek in Sri Lanka',
    days: '1 dag',
    persons: '1 tot 20 reizigers',
    imageAlt: 'Dagtocht naar de Leeuwenrots van Sigiriya in de Culturele Driehoek',
  },
  tour2ey: {
    title: '2 dagen Ella en Yala safari met 4 sterren hotel en privévervoer',
    days: '2 dagen',
    persons: '1 tot 20 reizigers',
    imageAlt: '2 dagen privérondreis met Ella en Yala safari in Sri Lanka',
  },
  tour2ek: {
    title: '2 dagen Ella en Kandy privérondreis met 4 sterren hotel en privévervoer',
    days: '2 dagen',
    persons: '1 tot 20 reizigers',
    imageAlt: '2 dagen privérondreis door Ella en Kandy in Sri Lanka',
  },
  tour4: {
    title: '4 dagen privérondreis Sri Lanka: Kandy, Ella en Yala safari',
    days: '4 dagen',
    persons: '1 tot 20 reizigers',
    imageAlt: '4 dagen privérondreis door Sri Lanka met safari',
  },
  tour5: {
    title: '5 dagen rondreis Sri Lanka met 4 sterren hotel, safari en strandverblijf',
    days: '5 dagen',
    persons: '1 tot 20 reizigers',
    imageAlt: '5 dagen rondreis door Sri Lanka met safari en strand',
  },
  tour6: {
    title: '6 dagen privérondreis Sri Lanka met 4 sterren hotel, safari en strandverblijf',
    days: '6 dagen',
    persons: '1 tot 20 reizigers',
    imageAlt: '6 dagen privérondreis door Sri Lanka',
  },
  tour7: {
    title: '7 dagen rondreis Sri Lanka met 4 sterren hotel, safari en strandverblijf',
    days: '7 dagen',
    persons: '1 tot 20 reizigers',
    imageAlt: '7 dagen rondreis door Sri Lanka met safari en strand',
  },
  tour8: {
    title: '8 dagen privérondreis Sri Lanka met 4 sterren hotel, safari en strandverblijf',
    days: '8 dagen',
    persons: '1 tot 20 reizigers',
    imageAlt: '8 dagen privérondreis door Sri Lanka',
  },
  tour10: {
    title: '10 dagen rondreis Sri Lanka met 4 sterren hotel en privévervoer',
    days: '10 dagen',
    persons: '1 tot 20 reizigers',
    imageAlt: '10 dagen rondreis over het eiland Sri Lanka',
  },
};

const ja: CardDict = {
  ellaDay: {
    title: 'エッラ日帰りツアー：スリランカのどこからでも出発',
    days: '1日',
    persons: '1名から20名',
    imageAlt: 'ナインアーチブリッジと高原の景色を巡るエッラ日帰りツアー',
  },
  galleDay: {
    title: 'ゴール日帰りツアー：スリランカのどこからでも出発',
    days: '1日',
    persons: '1名から20名',
    imageAlt: 'スリランカ南海岸のゴール要塞を巡る日帰りツアー',
  },
  kandyDay: {
    title: 'キャンディ日帰りツアー：スリランカのどこからでも出発',
    days: '1日',
    persons: '1名から20名',
    imageAlt: '仏歯寺を訪ねるキャンディ日帰りツアー',
  },
  sigiriyaDay: {
    title: 'シーギリヤ日帰りツアー：スリランカのどこからでも出発',
    days: '1日',
    persons: '1名から20名',
    imageAlt: '文化三角地帯のシーギリヤ・ロックを巡る日帰りツアー',
  },
  tour2ey: {
    title: '2日間 エッラとヤーラのサファリツアー：4つ星ホテルと専用車',
    days: '2日間',
    persons: '1名から20名',
    imageAlt: 'エッラとヤーラ国立公園を巡る2日間の貸切ツアー',
  },
  tour2ek: {
    title: '2日間 エッラとキャンディの貸切ツアー：4つ星ホテルと専用車',
    days: '2日間',
    persons: '1名から20名',
    imageAlt: 'エッラとキャンディを巡る2日間の貸切ツアー',
  },
  tour4: {
    title: '4日間 スリランカ貸切ツアー：キャンディ、エッラ、ヤーラのサファリ',
    days: '4日間',
    persons: '1名から20名',
    imageAlt: 'キャンディ、エッラ、ヤーラを巡る4日間の貸切ツアー',
  },
  tour5: {
    title: '5日間 スリランカツアー：4つ星ホテル、サファリ、ビーチ滞在',
    days: '5日間',
    persons: '1名から20名',
    imageAlt: 'サファリとビーチ滞在を含む5日間のスリランカツアー',
  },
  tour6: {
    title: '6日間 スリランカ貸切ツアー：4つ星ホテル、サファリ、ビーチ滞在',
    days: '6日間',
    persons: '1名から20名',
    imageAlt: 'サファリとビーチ滞在を含む6日間のスリランカ貸切ツアー',
  },
  tour7: {
    title: '7日間 スリランカツアー：4つ星ホテル、サファリ、ビーチ滞在',
    days: '7日間',
    persons: '1名から20名',
    imageAlt: 'サファリとビーチ滞在を含む7日間のスリランカツアー',
  },
  tour8: {
    title: '8日間 スリランカ貸切ツアー：4つ星ホテル、サファリ、ビーチ滞在',
    days: '8日間',
    persons: '1名から20名',
    imageAlt: 'サファリとビーチ滞在を含む8日間のスリランカ貸切ツアー',
  },
  tour10: {
    title: '10日間 スリランカツアー：4つ星ホテルと専用車',
    days: '10日間',
    persons: '1名から20名',
    imageAlt: 'スリランカを一周する10日間のツアー',
  },
};

const zh: CardDict = {
  ellaDay: {
    title: '艾拉一日遊：從斯里蘭卡各地出發',
    days: '1天',
    persons: '1至20位旅客',
    imageAlt: '遊覽九孔橋與高地風景的艾拉一日遊',
  },
  galleDay: {
    title: '加勒一日遊：從斯里蘭卡各地出發',
    days: '1天',
    persons: '1至20位旅客',
    imageAlt: '遊覽斯里蘭卡南部海岸加勒古堡的一日遊',
  },
  kandyDay: {
    title: '康提一日遊：從斯里蘭卡各地出發',
    days: '1天',
    persons: '1至20位旅客',
    imageAlt: '參觀佛牙寺的康提一日遊',
  },
  sigiriyaDay: {
    title: '錫吉里耶一日遊：從斯里蘭卡各地出發',
    days: '1天',
    persons: '1至20位旅客',
    imageAlt: '遊覽文化三角錫吉里耶獅子岩的一日遊',
  },
  tour2ey: {
    title: '2天艾拉與亞拉野生動物遊獵：四星飯店與專屬車輛',
    days: '2天',
    persons: '1至20位旅客',
    imageAlt: '遊覽艾拉與亞拉國家公園的2天專屬行程',
  },
  tour2ek: {
    title: '2天艾拉與康提專屬行程：四星飯店與專屬車輛',
    days: '2天',
    persons: '1至20位旅客',
    imageAlt: '遊覽艾拉與康提的2天專屬行程',
  },
  tour4: {
    title: '4天斯里蘭卡專屬行程：康提、艾拉與亞拉野生動物遊獵',
    days: '4天',
    persons: '1至20位旅客',
    imageAlt: '遊覽康提、艾拉與亞拉的4天專屬行程',
  },
  tour5: {
    title: '5天斯里蘭卡行程：四星飯店、野生動物遊獵與海灘住宿',
    days: '5天',
    persons: '1至20位旅客',
    imageAlt: '含野生動物遊獵與海灘住宿的5天斯里蘭卡行程',
  },
  tour6: {
    title: '6天斯里蘭卡專屬行程：四星飯店、野生動物遊獵與海灘住宿',
    days: '6天',
    persons: '1至20位旅客',
    imageAlt: '含野生動物遊獵與海灘住宿的6天斯里蘭卡專屬行程',
  },
  tour7: {
    title: '7天斯里蘭卡行程：四星飯店、野生動物遊獵與海灘住宿',
    days: '7天',
    persons: '1至20位旅客',
    imageAlt: '含野生動物遊獵與海灘住宿的7天斯里蘭卡行程',
  },
  tour8: {
    title: '8天斯里蘭卡專屬行程：四星飯店、野生動物遊獵與海灘住宿',
    days: '8天',
    persons: '1至20位旅客',
    imageAlt: '含野生動物遊獵與海灘住宿的8天斯里蘭卡專屬行程',
  },
  tour10: {
    title: '10天斯里蘭卡行程：四星飯店與專屬車輛',
    days: '10天',
    persons: '1至20位旅客',
    imageAlt: '環遊斯里蘭卡全島的10天行程',
  },
};

export const TOUR_CARDS: Record<Locale, CardDict> = {
  en,
  de,
  fr,
  it,
  es,
  pl,
  ru,
  nl,
  ja,
  zh,
};
