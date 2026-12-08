import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IconComponent, IconName } from '../../shared/ui/icon/icon.component';
import { StudentStateService } from '../../core/services/student-state.service';

interface HubLink {
  title: string;
  subtitle: string;
  route: string;
  icon: IconName;
  accent: 'blue' | 'green' | 'amber' | 'sky';
}

@Component({
  selector: 'app-placeholder-page',
  standalone: true,
  imports: [RouterLink, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="ds-page animate-enter">
      <header class="ds-sticky-bar">
        <div class="ds-sticky-bar__copy">
          <h1 class="ds-sticky-bar__title">حسابي والخدمات</h1>
          <span class="ds-sticky-bar__sub">{{ student().name }} • {{ student().gradeLabel }}</span>
        </div>
      </header>

      <div class="ds-page__body">
        <!-- Student Summary Card -->
        <div class="ds-card profile-card">
          <span
            class="ds-avatar profile-card__avatar"
            [class.ds-avatar--blue]="student().avatarTheme === 'blue'"
            [class.ds-avatar--green]="student().avatarTheme === 'green'"
          >
            {{ student().initials }}
          </span>
          <div class="profile-card__info">
            <h2>{{ student().name }}</h2>
            <span>{{ student().gradeLabel }} • {{ student().termLabel }}</span>
          </div>
        </div>

        <!-- Direct Access to All School-Life & Academic Screens -->
        <div class="ds-card hub-list">
          @for (item of links; track item.route) {
            <a class="hub-row" [routerLink]="item.route">
              <span class="hub-row__icon" [class]="'hub-row__icon hub-row__icon--' + item.accent">
                <app-icon [name]="item.icon" [size]="18" [strokeWidth]="1.9" />
              </span>
              <div class="hub-row__copy">
                <strong>{{ item.title }}</strong>
                <span>{{ item.subtitle }}</span>
              </div>
              <app-icon name="chevron-left" [size]="15" class="hub-row__chev" />
            </a>
          }
        </div>

        <div class="brand-foot">
          <img [src]="schoolInfo.logoPath" [alt]="schoolInfo.name" />
          <span>{{ schoolInfo.name }}</span>
        </div>
      </div>
    </div>
  `,
  styles: `
    .profile-card {
      padding: 13px;
      border-radius: 16px;
      display: flex;
      align-items: center;
      gap: 11px;

      &__avatar { width: 46px; height: 46px; font-size: 1rem; }

      &__info {
        display: flex;
        flex-direction: column;
        gap: 2px;

        h2 { font-size: 0.95rem; font-weight: 700; color: var(--color-royal-blue); }
        span { font-size: 0.72rem; color: var(--text-secondary); }
      }
    }

    .hub-list {
      border-radius: 16px;
      overflow: hidden;
    }

    .hub-row {
      display: flex;
      align-items: center;
      gap: 11px;
      padding: 11px 12px;
      transition: background-color 150ms ease;

      &:not(:last-child) { border-bottom: 1px solid var(--border-subtle); }
      &:hover { background: #f7fbff; }

      &__icon {
        width: 36px;
        height: 36px;
        border-radius: 11px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;

        &--blue { background: var(--color-light-blue); color: var(--color-royal-blue); }
        &--green { background: var(--color-soft-green); color: var(--color-lime-green-dark); }
        &--amber { background: var(--status-warning-bg); color: #d97706; }
        &--sky { background: #eef6ff; color: var(--color-secondary-blue); }
      }

      &__copy {
        flex: 1;
        display: flex;
        flex-direction: column;

        strong { font-size: 0.82rem; color: var(--text-primary); }
        span { font-size: 0.68rem; color: var(--text-secondary); }
      }

      &__chev { color: var(--text-tertiary); }
    }

    .brand-foot {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding-top: 6px;
      opacity: 0.85;

      img { width: 26px; height: 26px; object-fit: contain; border-radius: 6px; }
      span { font-size: 0.72rem; font-weight: 600; color: var(--text-secondary); }
    }
  `,
})
export class PlaceholderPageComponent {
  private readonly state = inject(StudentStateService);

  protected readonly student = this.state.activeStudent;
  protected readonly schoolInfo = this.state.schoolInfo;

  protected readonly links: HubLink[] = [
    { title: 'الحضور والغياب', subtitle: 'التقويم الشهري وسجل الانتظام', route: '/attendance', icon: 'calendar-check', accent: 'green' },
    { title: 'الأنشطة والمسابقات', subtitle: 'المسابقات والفعاليات المدرسية', route: '/activities', icon: 'trophy', accent: 'blue' },
    { title: 'إنجازاتي', subtitle: 'الأوسمة والشهادات وسجل المشاركات', route: '/achievements', icon: 'medal', accent: 'amber' },
    { title: 'موقع الطالب', subtitle: 'حالة التواجد داخل الحرم المدرسي', route: '/location', icon: 'map-pin', accent: 'green' },
    { title: 'مركز الإشعارات', subtitle: 'التنبيهات الأكاديمية والإدارية', route: '/notifications', icon: 'bell', accent: 'sky' },
    { title: 'إعلانات المدرسة', subtitle: 'أخبار وتعاميم الإدارة المعتمدة', route: '/announcements', icon: 'megaphone', accent: 'blue' },
    { title: 'المواد الدراسية', subtitle: 'جميع المواد والمعلمون والأداء', route: '/subjects', icon: 'book-open', accent: 'sky' },
  ];
}
