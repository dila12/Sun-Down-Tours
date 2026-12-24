import { ChangeDetectionStrategy, Component, Input, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LocaleService } from '../../i18n/locale.service';
import { SITE_TRIPADVISOR_URL } from '../../i18n/site-contact';
import { GUEST_REVIEWS, REVIEW_SUMMARY, type GuestReview } from '../../i18n/guest-reviews.data';

interface Labels {
  heading: string;
  read: string;
  leave: string;
  reviews: string;
  kicker: string;
  more: string;
  less: string;
  translated: string;
  readMore: string;
  readLess: string;
}

const LABELS: Record<string, Labels> = {
  en: { heading: 'What our guests say', read: 'Read the original review', leave: 'Write a review on TripAdvisor', reviews: 'reviews', kicker: 'Real reviews', more: 'Show more reviews', less: 'Show fewer reviews', translated: 'Translated by TripAdvisor from', readMore: 'Read more', readLess: 'Show less' },
  de: { heading: 'Das sagen unsere Gäste', read: 'Originalbewertung lesen', leave: 'Bewertung auf TripAdvisor schreiben', reviews: 'Bewertungen', kicker: 'Echte Bewertungen', more: 'Mehr Bewertungen anzeigen', less: 'Weniger anzeigen', translated: 'Von TripAdvisor übersetzt aus', readMore: 'Mehr lesen', readLess: 'Weniger' },
  fr: { heading: 'Ce que disent nos voyageurs', read: 'Lire l’avis original', leave: 'Laisser un avis sur TripAdvisor', reviews: 'avis', kicker: 'Vrais avis', more: 'Voir plus d’avis', less: 'Voir moins d’avis', translated: 'Traduit par TripAdvisor depuis', readMore: 'Lire la suite', readLess: 'Réduire' },
  it: { heading: 'Cosa dicono i nostri ospiti', read: 'Leggi la recensione originale', leave: 'Scrivi una recensione su TripAdvisor', reviews: 'recensioni', kicker: 'Recensioni reali', more: 'Mostra altre recensioni', less: 'Mostra meno recensioni', translated: 'Tradotto da TripAdvisor da', readMore: 'Leggi tutto', readLess: 'Riduci' },
  es: { heading: 'Lo que dicen nuestros huéspedes', read: 'Leer la opinión original', leave: 'Escribir una opinión en TripAdvisor', reviews: 'opiniones', kicker: 'Opiniones reales', more: 'Ver más opiniones', less: 'Ver menos opiniones', translated: 'Traducido por TripAdvisor desde', readMore: 'Leer más', readLess: 'Mostrar menos' },
  pl: { heading: 'Co mówią nasi goście', read: 'Przeczytaj oryginalną opinię', leave: 'Napisz opinię na TripAdvisor', reviews: 'opinii', kicker: 'Prawdziwe opinie', more: 'Pokaż więcej opinii', less: 'Pokaż mniej opinii', translated: 'Przetłumaczone przez TripAdvisor z', readMore: 'Czytaj więcej', readLess: 'Mniej' },
  ru: { heading: 'Что говорят наши гости', read: 'Читать оригинальный отзыв', leave: 'Оставить отзыв на TripAdvisor', reviews: 'отзывов', kicker: 'Настоящие отзывы', more: 'Показать больше отзывов', less: 'Показать меньше', translated: 'Переведено TripAdvisor с', readMore: 'Читать далее', readLess: 'Свернуть' },
  nl: { heading: 'Wat onze gasten zeggen', read: 'Lees de originele review', leave: 'Schrijf een review op TripAdvisor', reviews: 'reviews', kicker: 'Echte reviews', more: 'Meer reviews tonen', less: 'Minder reviews tonen', translated: 'Vertaald door TripAdvisor uit het', readMore: 'Lees meer', readLess: 'Minder' },
  ja: { heading: 'お客様の声', read: '元の口コミを読む', leave: 'TripAdvisorで口コミを書く', reviews: '件の口コミ', kicker: '実際の口コミ', more: '口コミをもっと見る', less: '口コミを少なく表示', translated: 'TripAdvisorによる翻訳、元の言語：', readMore: '続きを読む', readLess: '閉じる' },
  zh: { heading: '旅客的真實評價', read: '閱讀原始評論', leave: '在 TripAdvisor 留下評論', reviews: '則評論', kicker: '真實評論', more: '查看更多評論', less: '顯示較少評論', translated: '由 TripAdvisor 翻譯，原文語言：', readMore: '閱讀更多', readLess: '收合' },
};

const INITIAL_VISIBLE = 9;
const LONG_TEXT = 280;

const FLAG_BY_COUNTRY: Record<string, string> = {
  switzerland: 'ch', australia: 'au', germany: 'de', spain: 'es', poland: 'pl', netherlands: 'nl',
  'the netherlands': 'nl', 'united kingdom': 'gb', france: 'fr', italy: 'it', austria: 'at',
  'türkiye': 'tr', turkey: 'tr', ukraine: 'ua', 'sri lanka': 'lk', norway: 'no', michigan: 'us',
  texas: 'us', 'new york': 'us', 'united states': 'us', usa: 'us', canada: 'ca', belgium: 'be',
  sweden: 'se', denmark: 'dk', czechia: 'cz', 'czech republic': 'cz', ireland: 'ie', portugal: 'pt',
  russia: 'ru', india: 'in', 'new zealand': 'nz', greece: 'gr', hungary: 'hu', romania: 'ro',
};

/**
 * Server rendered text reviews (crawlable). Every review is in the page HTML; extra ones are only
 * collapsed visually. Pass [tour]="filecode" on a tour page to show that tour's reviews only.
 * No rating markup is generated.
 */
@Component({
  selector: 'app-guest-reviews',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (list.length) {
      <section class="gr" aria-labelledby="guest-reviews-heading">
        <p class="gr__kicker">{{ labels.kicker }}</p>
        <h2 id="guest-reviews-heading" class="gr__title">{{ labels.heading }}</h2>
        <ul class="gr__chips">
          @for (s of summary; track s.source) {
            <li class="gr__chip">
              <strong>{{ s.source }}</strong>
              <span class="gr__stars" aria-hidden="true">★★★★★</span>
              <span>{{ s.rating }}@if (s.count) { · {{ s.count }} {{ labels.reviews }} }</span>
            </li>
          }
        </ul>
        <div class="gr__grid">
          @for (r of list; track $index) {
            <blockquote class="gr__card" [hidden]="!expanded() && $index >= initialVisible">
              <div class="gr__head">
                <span class="gr__avatar" aria-hidden="true">{{ r.author.charAt(0).toUpperCase() }}</span>
                <div class="gr__who">
                  <strong>{{ r.author }}</strong>
                  <span class="gr__where">
                    @if (flag(r); as f) {
                      <img class="gr__flag" [src]="'https://flagcdn.com/24x18/' + f + '.png'" [attr.srcset]="'https://flagcdn.com/48x36/' + f + '.png 2x'" width="20" height="15" alt="" loading="lazy" />
                    }
                    <span>@if (r.country) { {{ r.country }} · }{{ dateLabel(r) }}</span>
                  </span>
                </div>
                <span class="gr__src" [class.gr__src--g]="r.source === 'Google'">{{ r.source }}</span>
              </div>
              @if (r.title) {
                <p class="gr__ttl">{{ r.title }}</p>
              }
              <p class="gr__text" [class.gr__text--clamp]="isLong(r) && !isOpen($index)">{{ body(r) }}</p>
              @if (isLong(r)) {
                <button type="button" class="gr__rm" (click)="toggleCard($index)">{{ isOpen($index) ? labels.readLess : labels.readMore }}</button>
              }
              @if (r.translatedFrom) {
                <span class="gr__tr">{{ labels.translated }} {{ r.translatedFrom }}</span>
              }
              @if (r.url) {
                <a class="gr__link" [href]="r.url" target="_blank" rel="noopener noreferrer">{{ labels.read }} →</a>
              }
            </blockquote>
          }
        </div>
        @if (list.length > initialVisible) {
          <p class="gr__more">
            <button type="button" (click)="toggle()">{{ expanded() ? labels.less : labels.more }}</button>
          </p>
        }
        <p class="gr__leave">
          <a [href]="tripadvisorUrl" target="_blank" rel="noopener noreferrer">{{ labels.leave }}</a>
        </p>
      </section>
    }
  `,
  styles: [
    `
      .gr { margin: 40px auto 12px; padding: 0 16px; max-width: 1180px; text-align: center; }
      .gr__kicker { margin: 0 0 6px; font-size: 0.8rem; letter-spacing: 0.14em; text-transform: uppercase; color: #c2610f; font-weight: 700; }
      .gr__title { margin: 0 0 18px; font-size: clamp(1.6rem, 3.2vw, 2.2rem); color: #1b1b1b; }
      .gr__chips { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; list-style: none; margin: 0 0 26px; padding: 0; }
      .gr__chip { display: inline-flex; align-items: center; gap: 8px; padding: 8px 16px; border-radius: 999px; background: #fff; border: 1px solid #ecdcc8; font-size: 0.92rem; color: #3a3a3a; }
      .gr__stars { color: #f5a623; letter-spacing: 2px; font-size: 0.95rem; }
      .gr__grid { display: grid; gap: 20px; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); text-align: left; align-items: start; }
      .gr__card { margin: 0; padding: 22px; background: #fff; border-radius: 16px; border: 1px solid #f0e6d8; box-shadow: 0 6px 22px rgba(120, 70, 10, 0.08); display: flex; flex-direction: column; gap: 10px; }
      .gr__card[hidden] { display: none; }
      .gr__head { display: flex; align-items: center; gap: 12px; }
      .gr__avatar { width: 42px; height: 42px; border-radius: 50%; background: linear-gradient(135deg, #c2610f, #8a3f06); color: #fff; display: grid; place-items: center; font-weight: 700; flex: 0 0 auto; }
      .gr__who { display: flex; flex-direction: column; line-height: 1.3; flex: 1 1 auto; min-width: 0; }
      .gr__who span { font-size: 0.82rem; color: #666; }
      .gr__src { font-size: 0.75rem; font-weight: 700; padding: 4px 10px; border-radius: 999px; background: #e6f6ee; color: #0a6b3d; white-space: nowrap; }
      .gr__src--g { background: #e8f0fe; color: #1a56c4; }
      .gr__ttl { margin: 0; font-weight: 700; color: #1b1b1b; line-height: 1.4; }
      .gr__text { margin: 0; line-height: 1.65; color: #2a2a2a; font-size: 0.97rem; white-space: pre-line; }
      .gr__text--clamp { display: -webkit-box; -webkit-line-clamp: 7; line-clamp: 7; -webkit-box-orient: vertical; overflow: hidden; }
      .gr__rm { align-self: flex-start; padding: 0; border: 0; background: none; color: #c2610f; font-weight: 600; font-size: 0.88rem; cursor: pointer; }
      .gr__where { display: flex; align-items: center; gap: 6px; }
      .gr__flag { width: 20px; height: 15px; border-radius: 2px; box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.12); flex: 0 0 auto; }
      .gr__tr { font-size: 0.78rem; color: #777; font-style: italic; }
      .gr__link { margin-top: auto; font-size: 0.88rem; font-weight: 600; color: #c2610f; text-decoration: none; }
      .gr__link:hover { text-decoration: underline; }
      .gr__more { margin: 22px 0 0; }
      .gr__more button { padding: 11px 26px; border-radius: 999px; border: 0; background: #c2610f; color: #fff; font-weight: 600; cursor: pointer; }
      .gr__more button:hover { background: #a2500c; }
      .gr__leave { margin: 18px 0 0; }
      .gr__leave a { display: inline-block; padding: 10px 22px; border-radius: 999px; border: 1.5px solid #c2610f; color: #c2610f; font-weight: 600; text-decoration: none; }
      .gr__leave a:hover { background: #c2610f; color: #fff; }
    `,
  ],
})
export class GuestReviewsComponent {
  private readonly i18n = inject(LocaleService);
  /** Tour filecode. Leave unset on the home page to show every review. */
  @Input() tour?: string;
  readonly summary = REVIEW_SUMMARY;
  readonly tripadvisorUrl = SITE_TRIPADVISOR_URL;
  readonly initialVisible = INITIAL_VISIBLE;
  readonly expanded = signal(false);
  private readonly openCards = signal<ReadonlySet<number>>(new Set<number>());

  get list(): GuestReview[] {
    return this.tour ? GUEST_REVIEWS.filter((r) => r.tour === this.tour) : GUEST_REVIEWS;
  }

  get labels(): Labels {
    return LABELS[this.i18n.locale()] ?? LABELS['en'];
  }

  isLong(r: GuestReview): boolean {
    return r.text.length > LONG_TEXT;
  }

  isOpen(i: number): boolean {
    return this.openCards().has(i);
  }

  toggleCard(i: number): void {
    const next = new Set(this.openCards());
    if (next.has(i)) {
      next.delete(i);
    } else {
      next.add(i);
    }
    this.openCards.set(next);
  }

  body(r: GuestReview): string {
    return r.text.replace(/\n{2,}/g, '\n');
  }

  flag(r: GuestReview): string | null {
    if (!r.country) {
      return null;
    }
    const last = r.country.split(',').pop()?.trim().toLowerCase() ?? '';
    return FLAG_BY_COUNTRY[last] ?? null;
  }

  toggle(): void {
    this.expanded.update((v) => !v);
  }

  dateLabel(r: GuestReview): string {
    const d = new Date(r.date + 'T00:00:00Z');
    if (Number.isNaN(d.getTime())) {
      return r.date;
    }
    try {
      return new Intl.DateTimeFormat(this.i18n.locale(), { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(d);
    } catch {
      return r.date;
    }
  }
}
