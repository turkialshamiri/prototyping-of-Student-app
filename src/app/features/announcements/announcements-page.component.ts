import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StudentStateService } from '../../core/services/student-state.service';
import { IconComponent } from '../../shared/ui/icon/icon.component';
import { StatusBadgeComponent } from '../../shared/ui/status-badge/status-badge.component';

@Component({
  selector: 'app-announcements-page',
  standalone: true,
  imports: [RouterLink, IconComponent, StatusBadgeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="ds-page animate-enter">
      <header class="ds-sticky-bar">
        <a routerLink="/home" class="ds-sticky-bar__back" aria-label="العودة للرئيسية">
          <app-icon name="arrow-right" [size]="18" [strokeWidth]="2" />
        </a>
        <div class="ds-sticky-bar__copy">
          <h1 class="ds-sticky-bar__title">إعلانات المدرسة</h1>
          <span class="ds-sticky-bar__sub">{{ schoolInfo.name }}</span>
        </div>
        <app-status-badge label="منشور ومعتمد" tone="success" [dot]="true" [compact]="true" />
      </header>

      <div class="ds-page__body">
        <div class="ann-feed">
          @for (ann of announcements; track ann.id) {
            <a
              class="ds-card ds-card--interactive ed-card"
              [class.ed-card--featured]="ann.featured"
              [routerLink]="['/announcements', ann.id]"
            >
              <!-- Editorial Visual Cover -->
              <div class="ed-card__cover" [class]="'ed-card__cover ed-card__cover--' + ann.accentTheme">
                <div class="ed-card__art" aria-hidden="true"></div>
                <span class="ed-card__cat">{{ ann.category }}</span>
                <span class="ed-card__icon">
                  <app-icon [name]="ann.icon" [size]="ann.featured ? 28 : 22" [strokeWidth]="1.8" />
                </span>
              </div>

              <div class="ed-card__body">
                <div class="ed-card__meta">
                  <span>{{ ann.date }}</span>
                  <span>• {{ ann.readTime }}</span>
                </div>
                <h2 class="ed-card__title">{{ ann.title }}</h2>
                <p class="ed-card__summary">{{ ann.summary }}</p>

                <span class="ed-card__cta">
                  <span>اقرأ الإعلان كاملاً</span>
                  <app-icon name="chevron-left" [size]="14" [strokeWidth]="2.2" />
                </span>
              </div>
            </a>
          }
        </div>
      </div>
    </div>
  `,
  styleUrl: './announcements-page.component.scss',
})
export class AnnouncementsPageComponent {
  private readonly state = inject(StudentStateService);

  protected readonly schoolInfo = this.state.schoolInfo;
  protected readonly announcements = this.state.editorialAnnouncements;
}
