import { Component, ChangeDetectionStrategy, ChangeDetectorRef, HostListener, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { ScrollToToComponent } from '../../sharedComponents/scroll-to-to-component/scroll-to-to-component';
import { withImageVersion } from '../../utils/image.util';
import { SocialIconComponent } from '../../sharedComponents/social-icon/social-icon';
import { createLocaleSwitchTree, LocaleService } from '../../i18n/locale.service';
import { TranslatePipe } from '../../i18n/t.pipe';
import { DEFAULT_LOCALE, LOCALES, LOCALE_META, type Locale } from '../../i18n/locales';
import { getPage, isPageIndexable } from '../../i18n/site-data.mjs';
import {
  SITE_ADDRESS_FULL,
  SITE_EMAIL,
  SITE_PHONE_DISPLAY,
  SITE_WHATSAPP_URL,
} from '../../i18n/site-contact';

/** Small navbar logonever fall back to the 1024×1024 PNG master. */
const LOGO_64 = '/assets/img/logos/2-64w.webp';
const LOGO_80 = '/assets/img/logos/2-80w.webp';

@Component({
  selector: 'app-layout-component',
  standalone: true,
  imports: [CommonModule, ScrollToToComponent, RouterModule, SocialIconComponent, TranslatePipe],
  templateUrl: './layout-component.html',
  styleUrl: './layout-component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LayoutComponent {
  readonly i18n = inject(LocaleService);
  private readonly router = inject(Router);
  private readonly cdr = inject(ChangeDetectorRef);

  readonly locales = LOCALES;
  readonly localeMeta = LOCALE_META;

  readonly siteEmail = SITE_EMAIL;
  readonly sitePhone = SITE_PHONE_DISPLAY;
  readonly siteAddress = SITE_ADDRESS_FULL;
  readonly whatsappUrl = SITE_WHATSAPP_URL;

  navOpen = false;
  langMenuOpen = false;
  readonly logoSrc = withImageVersion(LOGO_64);
  /** Prefer the 64w asset for the compact nav slot (40px desktop / 32px mobile). */
  readonly logoSrcSet = `${withImageVersion(LOGO_64)} 64w, ${withImageVersion(LOGO_80)} 80w`;
  readonly logoSizes = '(max-width: 767px) 32px, 40px';

  /** Home market landing page for the visitor's language, linked from every footer. */
  private static readonly MARKET_LINKS: Record<Locale, { pageId: string; label: string }> = {
    en: { pageId: 'marketUK', label: 'Sri Lanka tours from the UK' },
    de: { pageId: 'marketGermany', label: 'Sri Lanka Rundreise aus Deutschland' },
    fr: { pageId: 'marketFrance', label: 'Circuit Sri Lanka depuis la France' },
    it: { pageId: 'marketItaly', label: 'Tour Sri Lanka dall’Italia' },
    es: { pageId: 'marketSpain', label: 'Circuito Sri Lanka desde España' },
    pl: { pageId: 'marketPoland', label: 'Wycieczki Sri Lanka z Polski' },
    ru: { pageId: 'marketRussia', label: 'Туры на Шри Ланку из России' },
    nl: { pageId: 'marketNetherlands', label: 'Rondreis Sri Lanka vanuit Nederland' },
    ja: { pageId: 'marketJapan', label: '日本発のスリランカ旅行ガイド' },
    zh: { pageId: 'marketTaiwanHongKong', label: '台灣香港出發的斯里蘭卡包車旅遊' },
  };

  get market(): { pageId: string; label: string } {
    return LayoutComponent.MARKET_LINKS[this.i18n.locale()];
  }

  /** Localized root-relative path for a page in the current locale. */
  path(pageId: string): string {
    return this.i18n.path(pageId);
  }

  /**
   * Same page in another locale — crawlable `href` on language links.
   * Incomplete translations link to English (final URL) instead of a 301 hop.
   */
  langPath(locale: Locale): string {
    const pageId = this.i18n.pageId();
    const page = getPage(pageId);
    if (page && !isPageIndexable(page, locale)) {
      return this.i18n.path(pageId, DEFAULT_LOCALE);
    }
    return this.i18n.path(pageId, locale);
  }

  toggleNav(): void {
    this.navOpen = !this.navOpen;
    this.cdr.markForCheck();
  }

  closeNav(): void {
    this.navOpen = false;
    this.cdr.markForCheck();
  }

  /**
   * Switches language while preserving the current page: resolves the current
   * page id into the localized slug of the target locale and navigates there.
   * Real `href` stays on the anchor for crawlers; left-click uses the router
   * so query/fragment are preserved.
   */
  changeLang(locale: Locale): void {
    if (locale === this.i18n.locale()) {
      this.closeNav();
      this.closeLangMenu();
      return;
    }
    const target = this.i18n.path(this.i18n.pageId(), locale);
    this.router.navigateByUrl(createLocaleSwitchTree(this.router, target));
    this.closeNav();
    this.closeLangMenu();
  }

  onLangClick(event: MouseEvent, locale: Locale): void {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    this.changeLang(locale);
  }

  toggleLangMenu(event: Event): void {
    event.stopPropagation();
    this.langMenuOpen = !this.langMenuOpen;
    this.cdr.markForCheck();
  }

  closeLangMenu(): void {
    if (!this.langMenuOpen) return;
    this.langMenuOpen = false;
    this.cdr.markForCheck();
  }

  @HostListener('document:click')
  onDocumentClick(): void {
    this.closeLangMenu();
  }
}
