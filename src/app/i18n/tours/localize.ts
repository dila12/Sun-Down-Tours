import type { Locale } from '../locales';

/**
 * Locale overlay system for tour itineraries.
 *
 * English (`en`) is the complete structural base (text + images + icons).
 * Other locales overlay visible text by index. Missing strings fall back to English.
 */
export interface TourActivityL10n {
  type?: string;
  title?: string;
  description?: string;
  extra?: string[];
}

export interface TourDayL10n {
  title?: string;
  activities?: TourActivityL10n[];
}

export interface TourFaqItem {
  q: string;
  a: string;
}

export interface TourAltPlanL10n {
  labels?: [string, string];
  note?: string;
  days?: TourDayL10n[];
}

export interface TourL10n {
  title?: string;
  description?: string;
  overview?: string;
  duration?: string;
  persons?: string;
  tourType?: string;
  includes?: string[];
  excludes?: string[];
  seoIntro?: string;
  highlights?: string[];
  whoIsFor?: string;
  bestTimeNote?: string;
  faq?: TourFaqItem[];
  days?: TourDayL10n[];
  altPlan?: TourAltPlanL10n;
}

export interface BaseActivity {
  type?: string;
  title?: { title?: string; icon?: string; color?: string };
  description?: string;
  image?: string;
  extra?: string[];
}

export interface BaseDay {
  day: number;
  title: string;
  activities: BaseActivity[];
}

/** Optional second route (Plan B) sold at the same price as the main itinerary (Plan A). */
export interface BaseAltPlan {
  labels: [string, string];
  note: string;
  itinerary: BaseDay[];
}

export interface BaseTour {
  title: string;
  description: string;
  duration: string;
  persons: string;
  tourType?: string;
  overview?: string;
  seoIntro?: string;
  highlights?: string[];
  whoIsFor?: string;
  bestTimeNote?: string;
  faq?: TourFaqItem[];
  itinerary?: BaseDay[];
  altPlan?: BaseAltPlan;
  includes?: string[];
  excludes?: string[];
  filecode?: string;
}

/**
 * Per tour content: English is the full structural base; other locales overlay text.
 */
export type TourContent = {
  en: BaseTour;
} & Partial<Record<Exclude<Locale, 'en'>, TourL10n>>;

/**
 * Merges a localized overlay onto the English base tour, by index.
 * Returns a new object; the base is never mutated.
 */
export function localizeTour(base: BaseTour, l10n?: TourL10n): BaseTour {
  if (!l10n) {
    return base;
  }
  return {
    ...base,
    title: l10n.title ?? base.title,
    description: l10n.description ?? base.description,
    overview: l10n.overview ?? base.overview,
    duration: l10n.duration ?? base.duration,
    persons: l10n.persons ?? base.persons,
    tourType: l10n.tourType ?? base.tourType,
    includes: l10n.includes ?? base.includes,
    excludes: l10n.excludes ?? base.excludes,
    seoIntro: l10n.seoIntro ?? base.seoIntro,
    highlights: l10n.highlights ?? base.highlights,
    whoIsFor: l10n.whoIsFor ?? base.whoIsFor,
    bestTimeNote: l10n.bestTimeNote ?? base.bestTimeNote,
    faq: l10n.faq ?? base.faq,
    itinerary: localizeDays(base.itinerary, l10n.days),
    altPlan: base.altPlan
      ? {
          labels: l10n.altPlan?.labels ?? base.altPlan.labels,
          note: l10n.altPlan?.note ?? base.altPlan.note,
          itinerary: localizeDays(base.altPlan.itinerary, l10n.altPlan?.days) ?? base.altPlan.itinerary,
        }
      : undefined,
  };
}

function localizeDays(base: BaseDay[] | undefined, l10nDays: TourDayL10n[] | undefined): BaseDay[] | undefined {
  return base?.map((day, di) => {
    const dl = l10nDays?.[di];
    if (!dl) {
      return day;
    }
    return {
      ...day,
      title: dl.title ?? day.title,
      activities: day.activities?.map((act, ai) => {
        const al = dl.activities?.[ai];
        if (!al) {
          return act;
        }
        return {
          ...act,
          type: al.type ?? act.type,
          title: { ...act.title, title: al.title ?? act.title?.title },
          description: al.description ?? act.description,
          extra: al.extra ?? act.extra,
        };
      }),
    };
  });
}
