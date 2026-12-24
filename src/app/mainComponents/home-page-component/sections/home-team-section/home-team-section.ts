import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { SocialIconComponent } from '../../../../sharedComponents/social-icon/social-icon';
import { bestImageSrc, buildSrcSet, onImageError } from '../../../../utils/image.util';
import { SITE_WHATSAPP_URL } from '../../../../i18n/site-contact';
import { LocaleService } from '../../../../i18n/locale.service';

interface TeamLabels {
  eyebrow: string; title: string; lead: string; available: string; languages: string; experience: string;
  reply: string; chat: string; founderRole: string; consultantRole: string; lk: string; my: string;
  langValue: string; exp1: string; exp2: string; profile: string; alt1: string; alt2: string; chatAria: string;
}

const TEAM_EN: TeamLabels = {
  eyebrow: 'Team', title: 'Our Global Associates',
  lead: 'Speak directly with our local experts: fast replies, personal itineraries, no call centres.',
  available: 'Available', languages: 'Languages', experience: 'Experience',
  reply: 'Usually replies within 10 minutes', chat: 'Chat on WhatsApp',
  founderRole: 'Owner & Founder', consultantRole: 'Senior Consultant', lk: 'Sri Lanka', my: 'Malaysia',
  langValue: 'English, Sinhala', exp1: '8+ years', exp2: '6+ years', profile: 'Profile details',
  alt1: 'Dilan Lakshitha, Founder of Sundown Tours', alt2: 'Yohan Malshika, Senior Consultant',
  chatAria: 'Chat on WhatsApp with',
};

const TEAM_JA: TeamLabels = {
  eyebrow: 'チーム', title: '私たちのチーム',
  lead: '現地の専門スタッフと直接お話しください。迅速な返信、オーダーメイドの旅程、コールセンターはありません。',
  available: '対応可能', languages: '対応言語', experience: '経験',
  reply: '通常は10分以内に返信します', chat: 'WhatsAppで相談',
  founderRole: 'オーナー兼創業者', consultantRole: '上級コンサルタント', lk: 'スリランカ', my: 'マレーシア',
  langValue: '英語、シンハラ語', exp1: '8年以上', exp2: '6年以上', profile: 'プロフィール',
  alt1: 'Sundown Toursの創業者、ディラン・ラクシタ', alt2: '上級コンサルタント、ヨハン・マルシカ',
  chatAria: 'WhatsAppで相談：',
};

const TEAM_ZH: TeamLabels = {
  eyebrow: '團隊', title: '我們的團隊',
  lead: '直接與我們的當地專家交談：回覆迅速、行程量身規劃，沒有客服中心。',
  available: '可聯絡', languages: '使用語言', experience: '經驗',
  reply: '通常10分鐘內回覆', chat: '用 WhatsApp 聊聊',
  founderRole: '負責人兼創辦人', consultantRole: '資深顧問', lk: '斯里蘭卡', my: '馬來西亞',
  langValue: '英語、僧伽羅語', exp1: '8年以上', exp2: '6年以上', profile: '個人簡介',
  alt1: 'Sundown Tours 創辦人 Dilan Lakshitha', alt2: '資深顧問 Yohan Malshika',
  chatAria: '用 WhatsApp 聯絡：',
};

@Component({
  selector: 'app-home-team-section',
  standalone: true,
  imports: [SocialIconComponent],
  templateUrl: './home-team-section.html',
  styleUrls: ['./home-team-section.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeTeamSectionComponent {
  private readonly i18n = inject(LocaleService);
  get l(): TeamLabels {
    const code = this.i18n.locale();
    return code === 'ja' ? TEAM_JA : code === 'zh' ? TEAM_ZH : TEAM_EN;
  }

  readonly onImageError = onImageError;
  readonly buildSrcSet = buildSrcSet;
  readonly bestImageSrc = bestImageSrc;
  readonly whatsappUrl = SITE_WHATSAPP_URL;
  readonly team1Src = 'assets/img/Team/1.webp';
  readonly team2Src = 'assets/img/Team/2.webp';
}
