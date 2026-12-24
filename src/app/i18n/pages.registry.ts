import { Type } from '@angular/core';
import { PAGES } from './site-data.mjs';
import type { PageData } from './site-data.mjs';

export type ComponentLoader = () => Promise<Type<unknown>>;

/**
 * Maps each page id (from `site-data.mjs`) to its lazy-loaded standalone
 * component. One component per page, reused across every locale.
 */
export const PAGE_LOADERS: Record<string, ComponentLoader> = {
  home: () =>
    import('../mainComponents/home-page-component/home-page-component').then((m) => m.HomePageComponent),
  tours: () => import('../mainComponents/tour-packages/tour-packages').then((m) => m.TourPackages),
  services: () =>
    import('../mainComponents/service-component/service-component').then((m) => m.ServiceComponent),
  about: () => import('../mainComponents/about-component/about-component').then((m) => m.AboutComponent),
  contact: () =>
    import('../sharedComponents/contact-us-component/contact-us-component').then((m) => m.ContactUsComponent),

  tour7: () =>
    import('../mainComponents/tour-packages/roundTours/seven-days-tour-component/seven-days-tour-component').then(
      (m) => m.SevenDaysTourComponent,
    ),
  tour10: () =>
    import('../mainComponents/tour-packages/roundTours/ten-days-tour-component/ten-days-tour-component').then(
      (m) => m.TenDaysTourComponent,
    ),
  tour8: () =>
    import('../mainComponents/tour-packages/roundTours/eightdays-component/eightdays-component').then(
      (m) => m.EightdaysComponent,
    ),
  tour6: () =>
    import('../mainComponents/tour-packages/roundTours/six-days-tour/six-days-tour').then((m) => m.SixDaysTour),
  tour5: () =>
    import('../mainComponents/tour-packages/roundTours/five-days-tour-component/five-days-tour-component').then(
      (m) => m.FiveDaysTourComponent,
    ),
  tour4: () =>
    import('../mainComponents/tour-packages/roundTours/fourdays-tour-component/fourdays-tour-component').then(
      (m) => m.FourdaysTourComponent,
    ),
  tour2ek: () =>
    import('../mainComponents/tour-packages/roundTours/two-days-tour-plus/two-days-tour-plus').then(
      (m) => m.TwoDaysTourPlus,
    ),
  tour2ey: () =>
    import('../mainComponents/tour-packages/roundTours/ella-yala-two-day-tour/ella-yala-two-day-tour').then(
      (m) => m.EllaYalaTwoDayTour,
    ),

  ellaDay: () =>
    import('../mainComponents/tour-packages/dayTours/ella-day-tour-component/ella-day-tour-component').then(
      (m) => m.EllaDayTourComponent,
    ),
  galleDay: () =>
    import('../mainComponents/tour-packages/dayTours/galle-day-tour/galle-day-tour').then((m) => m.GalleDayTour),
  kandyDay: () =>
    import('../mainComponents/tour-packages/dayTours/kandy-day-tour-component/kandy-day-tour-component').then(
      (m) => m.KandyDayTourComponent,
    ),
  sigiriyaDay: () =>
    import('../mainComponents/tour-packages/dayTours/sigiriya-day-tour-component/sigiriya-day-tour-component').then(
      (m) => m.SigiriyaDayTourComponent,
    ),

  // Hubs + destination/guide detail pages share one article shell.
  destinations: () =>
    import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),
  guides: () => import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),

  destSigiriya: () =>
    import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),
  destElla: () => import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),
  destYala: () => import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),
  destKandy: () => import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),
  destDambulla: () =>
    import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),
  destGalle: () => import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),

  destColombo: () => import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),
  destNegombo: () => import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),
  destBentota: () => import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),
  destMirissa: () => import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),
  destHiriketiya: () => import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),
  destWeligama: () => import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),
  destNuwaraEliya: () => import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),
  destAnuradhapura: () => import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),
  destPolonnaruwa: () => import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),
  destTrincomalee: () => import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),
  destArugamBay: () => import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),
  destKalpitiya: () => import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),

  // Guides with authored content (remaining guide IDs stay in site-data until written).
  guideBestTime: () =>
    import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),
  guideVisa: () => import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),
  guidePrivateDriver: () =>
    import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),
  guideBudget: () =>
    import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),
  guideWildlife: () =>
    import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),
  guideSafari: () =>
    import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),
  guideBeaches: () =>
    import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),
  guideTeaCountry: () =>
    import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),
  guideFood: () => import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),
  guidePacking: () =>
    import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),
  guideSafety: () =>
    import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),

  guideWhaleWatching: () =>
    import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),
  guideTrainJourneys: () =>
    import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),
  guideHoneymoon: () =>
    import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),
  guideFamilyTours: () =>
    import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),
  guideLuxuryTours: () =>
    import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),
  guideAirportTransfers: () =>
    import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),

  marketGermany: () => import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),
  marketFrance: () => import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),
  marketItaly: () => import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),
  marketSpain: () => import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),
  marketPoland: () => import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),
  marketRussia: () => import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),
  marketNetherlands: () =>
    import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),
  marketUK: () => import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),
  marketAustraliaNZ: () => import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),
  marketJapan: () => import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),
  marketTaiwanHongKong: () => import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),
  marketAustria: () => import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),
  marketSwitzerland: () =>
    import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),

  monthJanuary: () => import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),
  monthFebruary: () => import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),
  monthMarch: () => import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),
  monthApril: () => import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),
  monthMay: () => import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),
  monthJune: () => import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),
  monthJuly: () => import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),
  monthAugust: () => import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),
  monthSeptember: () => import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),
  monthOctober: () => import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),
  monthNovember: () => import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),
  monthDecember: () => import('../sharedComponents/article-page/article-page').then((m) => m.ArticlePageComponent),

  cancellation: () =>
    import('../sharedComponents/cancellation-policy/cancellation-policy').then((m) => m.CancellationPolicyComponent),

  restaurants: () =>
    import('../mainComponents/resturant-component/resturant-component').then((m) => m.ResturantComponent),
  testimonials: () => import('../sharedComponents/testimonial/testimonial').then((m) => m.Testimonial),

  privacy: () =>
    import('../sharedComponents/privacy-policy/privacy-policy-component/privacy-policy-component').then(
      (m) => m.PrivacyPolicyComponent,
    ),
  terms: () =>
    import('../sharedComponents/privacy-policy/privacy-policy-component/privacy-policy-component').then(
      (m) => m.PrivacyPolicyComponent,
    ),
  bookingPolicy: () =>
    import('../sharedComponents/cancellation-policy/cancellation-policy').then((m) => m.CancellationPolicyComponent),
  bookingSuccess: () =>
    import('../sharedComponents/booking-success/booking-success').then((m) => m.BookingSuccessComponent),
};

export interface RegistryPage extends PageData {
  load: ComponentLoader;
}

/** All pages with a resolved component loader. */
export const REGISTRY: RegistryPage[] = PAGES.filter((p) => PAGE_LOADERS[p.id]).map((p) => ({
  ...p,
  load: PAGE_LOADERS[p.id],
}));
