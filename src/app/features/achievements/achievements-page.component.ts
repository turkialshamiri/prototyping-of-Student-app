import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StudentStateService } from '../../core/services/student-state.service';
import { AchievementItem } from '../../core/models/school-life.models';
import { IconComponent } from '../../shared/ui/icon/icon.component';
import { StatusBadgeComponent } from '../../shared/ui/status-badge/status-badge.component';

type AchTab = 'badges' | 'certificates' | 'history';

@Component({
  selector: 'app-achievements-page',
  standalone: true,
  imports: [RouterLink, IconComponent, StatusBadgeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="ds-page animate-enter">
      <header class="ds-sticky-bar">
        <a routerLink="/activities" class="ds-sticky-bar__back" aria-label="العودة">
          <app-icon name="arrow-right" [size]="18" [strokeWidth]="2" />
        </a>
        <div class="ds-sticky-bar__copy">
          <h1 class="ds-sticky-bar__title">إنجازاتي</h1>
          <span class="ds-sticky-bar__sub">{{ student().name }} • {{ student().shortGrade }}</span>
        </div>
        <app-status-badge label="طالب متميز" tone="success" [dot]="true" [compact]="true" />
      </header>

      <div class="ds-page__body">
        <!-- Dignified Celebratory Milestone Banner -->
        <section class="ach-hero" aria-label="ملخص الإنجازات">
          <div class="ach-hero__crest">
            <app-icon name="trophy" [size]="26" [strokeWidth]="1.85" />
          </div>
          <div class="ach-hero__copy">
            <span class="ach-hero__eyebrow">سجل التميّز المدرسي</span>
            <h2 class="ach-hero__title tnum">{{ badges().length }} أوسمة و {{ certificates().length }} شهادات</h2>
            <p class="ach-hero__sub">إنجازات أكاديمية ومشاركات نوعية خلال الفصل الأول</p>
          </div>
        </section>

        <!-- Segmented Tabs -->
        <div class="ds-tabs" role="tablist" aria-label="أقسام الإنجازات">
          <button
            type="button"
            role="tab"
            class="ds-tabs__btn"
            [class.ds-tabs__btn--active]="activeTab() === 'badges'"
            (click)="activeTab.set('badges')"
          >
            الأوسمة
          </button>
          <button
            type="button"
            role="tab"
            class="ds-tabs__btn"
            [class.ds-tabs__btn--active]="activeTab() === 'certificates'"
            (click)="activeTab.set('certificates')"
          >
            الشهادات
          </button>
          <button
            type="button"
            role="tab"
            class="ds-tabs__btn"
            [class.ds-tabs__btn--active]="activeTab() === 'history'"
            (click)="activeTab.set('history')"
          >
            المشاركات
          </button>
        </div>

        <!-- Tab 1: Premium Badges Grid -->
        @if (activeTab() === 'badges') {
          <div class="badges-grid">
            @for (item of badges(); track item.id) {
              <button
                type="button"
                class="ds-card ds-card--interactive badge-card"
                (click)="selectedAchievement.set(item)"
              >
                <span class="badge-card__crest" [class]="'badge-card__crest badge-card__crest--' + item.accent">
                  <app-icon [name]="item.icon" [size]="22" [strokeWidth]="1.9" />
                </span>
                <h3 class="badge-card__title">{{ item.title }}</h3>
                <p class="badge-card__sub">{{ item.subtitle }}</p>
                <span class="badge-card__date">{{ item.date }}</span>
              </button>
            }
          </div>
        }

        <!-- Tab 2: Official Certificates & Awards -->
        @if (activeTab() === 'certificates') {
          <div class="cert-list">
            @for (cert of certificates(); track cert.id) {
              <button
                type="button"
                class="ds-card ds-card--interactive cert-card"
                (click)="selectedAchievement.set(cert)"
              >
                <span class="cert-card__seal" [class]="'cert-card__seal cert-card__seal--' + cert.accent">
                  <app-icon [name]="cert.icon" [size]="20" [strokeWidth]="1.9" />
                </span>
                <div class="cert-card__copy">
                  <span class="cert-card__cat">{{ cert.category }}</span>
                  <h3 class="cert-card__title">{{ cert.title }}</h3>
                  <span class="cert-card__meta">{{ cert.issuer }} • {{ cert.date }}</span>
                </div>
                <app-icon name="chevron-left" [size]="14" class="cert-card__chev" />
              </button>
            }
          </div>
        }

        <!-- Tab 3: Participation History -->
        @if (activeTab() === 'history') {
          <div class="ds-card hist-list">
            @for (ph of history; track ph.id) {
              <div class="hist-row">
                <div class="hist-row__copy">
                  <h3 class="hist-row__title">{{ ph.title }}</h3>
                  <span class="hist-row__meta">{{ ph.role }} • {{ ph.date }}</span>
                </div>
                <app-status-badge [label]="ph.outcome" [tone]="ph.tone" [compact]="true" />
              </div>
            }
          </div>
        }
      </div>
    </div>

    <!-- Achievement Detail Bottom Sheet -->
    @if (selectedAchievement(); as ach) {
      <div class="ds-sheet-backdrop" (click)="selectedAchievement.set(null)" aria-hidden="true"></div>
      <div class="ds-sheet" role="dialog" aria-modal="true" [attr.aria-label]="ach.title">
        <div class="ds-sheet__handle"></div>
        <div class="ds-sheet__header">
          <h2 class="ds-sheet__title">تفاصيل الإنجاز</h2>
          <button type="button" class="sheet-x" (click)="selectedAchievement.set(null)" aria-label="إغلاق">
            <app-icon name="x" [size]="17" />
          </button>
        </div>
        <div class="ds-sheet__body ach-sheet">
          <span class="badge-card__crest badge-card__crest--lg" [class]="'badge-card__crest badge-card__crest--lg badge-card__crest--' + ach.accent">
            <app-icon [name]="ach.icon" [size]="28" [strokeWidth]="1.85" />
          </span>
          <app-status-badge [label]="ach.category" tone="info" [compact]="true" />
          <h3 class="ach-sheet__title">{{ ach.title }}</h3>
          <p class="ach-sheet__desc">{{ ach.description }}</p>

          <div class="ach-sheet__meta">
            <div><span>الجهة المانحة</span><strong>{{ ach.issuer }}</strong></div>
            <div><span>تاريخ المنح</span><strong>{{ ach.date }}</strong></div>
            @if (ach.serial) {
              <div><span>رقم التوثيق</span><strong class="tnum" dir="ltr">{{ ach.serial }}</strong></div>
            }
          </div>

          <button type="button" class="ds-btn ds-btn--primary ds-btn--full" (click)="selectedAchievement.set(null)">
            إغلاق
          </button>
        </div>
      </div>
    }
  `,
  styleUrl: './achievements-page.component.scss',
})
export class AchievementsPageComponent {
  private readonly state = inject(StudentStateService);

  protected readonly student = this.state.activeStudent;
  protected readonly history = this.state.participationHistory;
  protected readonly activeTab = signal<AchTab>('badges');
  protected readonly selectedAchievement = signal<AchievementItem | null>(null);

  protected readonly badges = computed(() =>
    this.state.achievements.filter((a) => a.kind === 'badge')
  );

  protected readonly certificates = computed(() =>
    this.state.achievements.filter((a) => a.kind === 'certificate')
  );
}
