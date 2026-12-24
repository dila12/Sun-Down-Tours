import { ChangeDetectionStrategy, Component, Inject, PLATFORM_ID, inject } from '@angular/core';
import { RouterLink, RouterModule } from '@angular/router';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { PackageItemComponent } from '../../sharedComponents/package-item-component/package-item-component';
import { HttpClient } from '@angular/common/http';
import tourdetails from '../../../assets/data/tourdetails.json';
import { LocaleService } from '../../i18n/locale.service';
import { TranslatePipe } from '../../i18n/t.pipe';
import { FaqSectionComponent } from '../../sharedComponents/faq-section/faq-section';
import { SITE_WHATSAPP_URL } from '../../i18n/site-contact';
import { TourContentService, type TourCardView } from '../../i18n/tours/tour-content.service';

const HUB_LABELS: Record<string, { from: string; pp: string; quote: string; wa: string; ctaTitle: string; ctaBody: string }> = {
  en: { from: 'From', pp: 'per person', quote: 'Get a free quote', wa: 'Chat on WhatsApp', ctaTitle: 'Not sure which tour is right for you?', ctaBody: 'Tell us your dates and group size. We reply with a free quote and a private plan.' },
  de: { from: 'Ab', pp: 'pro Person', quote: 'Kostenloses Angebot', wa: 'Per WhatsApp chatten', ctaTitle: 'Unsicher, welche Tour passt?', ctaBody: 'Nennen Sie uns Reisedaten und Gruppengröße. Wir antworten mit einem kostenlosen Angebot und einem privaten Plan.' },
  fr: { from: 'Dès', pp: 'par personne', quote: 'Devis gratuit', wa: 'Écrire sur WhatsApp', ctaTitle: 'Pas sûr du circuit qui vous convient ?', ctaBody: 'Donnez vos dates et la taille du groupe. Nous répondons avec un devis gratuit et un programme privé.' },
  it: { from: 'Da', pp: 'a persona', quote: 'Preventivo gratuito', wa: 'Scrivi su WhatsApp', ctaTitle: 'Non sapete quale tour scegliere?', ctaBody: 'Scriveteci date e numero di persone. Rispondiamo con un preventivo gratuito e un programma privato.' },
  es: { from: 'Desde', pp: 'por persona', quote: 'Presupuesto gratis', wa: 'Escribir por WhatsApp', ctaTitle: '¿No sabe qué tour elegir?', ctaBody: 'Díganos sus fechas y el tamaño del grupo. Respondemos con un presupuesto gratis y un plan privado.' },
  pl: { from: 'Od', pp: 'za osobę', quote: 'Bezpłatna wycena', wa: 'Napisz na WhatsApp', ctaTitle: 'Nie wiedzą Państwo, którą wycieczkę wybrać?', ctaBody: 'Prosimy podać daty i liczbę osób. Odpowiemy bezpłatną wyceną i prywatnym planem.' },
  ru: { from: 'От', pp: 'с человека', quote: 'Бесплатный расчёт', wa: 'Написать в WhatsApp', ctaTitle: 'Не знаете, какой тур выбрать?', ctaBody: 'Напишите даты и число людей. Мы ответим бесплатным расчётом и частным маршрутом.' },
  nl: { from: 'Vanaf', pp: 'per persoon', quote: 'Gratis offerte', wa: 'Chat via WhatsApp', ctaTitle: 'Weet u niet welke rondreis bij u past?', ctaBody: 'Geef ons uw data en groepsgrootte. Wij antwoorden met een gratis offerte en een privéplan.' },
  ja: { from: '最安', pp: '/ 1名', quote: '無料でお見積もり', wa: 'WhatsAppで相談', ctaTitle: 'どのツアーが合うか迷っていますか？', ctaBody: '日程と人数をお知らせください。無料のお見積もりと、貸切の旅程プランをお返しします。' },
  zh: { from: '最低', pp: '/ 每人', quote: '免費報價', wa: '用 WhatsApp 聊聊', ctaTitle: '不確定哪個行程適合您嗎？', ctaBody: '告訴我們日期與人數，我們會回覆免費報價與專屬的行程規劃。' },
};

@Component({
  selector: 'app-tour-packages',
  standalone: true,
  imports: [RouterLink, CommonModule, RouterModule, PackageItemComponent, TranslatePipe, FaqSectionComponent],
  templateUrl: './tour-packages.html',
  styleUrl: './tour-packages.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TourPackages {
  readonly i18n = inject(LocaleService);
  private readonly tours = inject(TourContentService);

  readonly whatsappUrl = SITE_WHATSAPP_URL;

  get labels() {
    return HUB_LABELS[this.i18n.locale()] ?? HUB_LABELS['en'];
  }

  dayTours: TourCardView[] = [];
  multiDayTours: TourCardView[] = [];

  activeTab: 'multi' | 'day' = 'multi';

  constructor(
    private http: HttpClient,
    @Inject(PLATFORM_ID) private platformId: Object,
  ) {}

  path(pageId: string): string {
    return this.i18n.path(pageId);
  }

  ngOnInit() {
    const resolve = (entries: any[], filecode: string, label: string): number => {
      const match = entries.find(
        (t: any) => t.filecode === filecode || t.name === filecode,
      );
      const amount = Number(match?.price?.['2'] ?? match?.price?.[2] ?? 0);
      if (amount > 0) {
        return amount;
      }
      console.error(
        `[Sundown Tours] Missing ${label} price for "${filecode}" in assets/data/tourdetails.json. ` +
          `Also check assets/data/US${filecode}.json.`,
      );
      return 0;
    };

    this.dayTours = this.tours.cards('day').map((tour) => ({
      ...tour,
      price: resolve(tourdetails.dayTours, tour.filecode, 'day-tour'),
    }));

    this.multiDayTours = this.tours.cards('multi').map((tour) => ({
      ...tour,
      price: resolve(tourdetails.multiDayTours, tour.filecode, 'multi-day'),
    }));
  }

  setTab(tab: 'multi' | 'day') {
    this.activeTab = tab;
  }

  trackByTour(index: number, tour: TourCardView): string | number {
    return tour.pageId ?? tour.filecode ?? tour.id ?? index;
  }
}
