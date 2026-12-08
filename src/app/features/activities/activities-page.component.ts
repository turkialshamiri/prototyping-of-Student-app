import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StudentStateService } from '../../core/services/student-state.service';
import { ActivityCategoryKey, ActivityParticipation } from '../../core/models/school-life.models';
import { IconComponent } from '../../shared/ui/icon/icon.component';
import { BadgeTone, StatusBadgeComponent } from '../../shared/ui/status-badge/status-badge.component';

type FilterTab = 'all' | ActivityCategoryKey;

@Component({
  selector: 'app-activities-page',
  standalone: true,
  imports: [RouterLink, IconComponent, StatusBadgeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="ds-page animate-enter">
      <!-- Sticky Top Bar -->
      <header class="ds-sticky-bar">
        <a routerLink="/home" class="ds-sticky-bar__back" aria-label="العودة للرئيسية">
          <app-icon name="arrow-right" [size]="18" [strokeWidth]="2" />
        </a>
        <div class="ds-sticky-bar__copy">
          <h1 class="ds-sticky-bar__title">الأنشطة والمسابقات</h1>
          <span class="ds-sticky-bar__sub">{{ student().name }} • {{ student().shortGrade }}</span>
        </div>
        <a routerLink="/achievements" class="ds-sticky-bar__pill-link">
          <app-icon name="medal" [size]="13" [strokeWidth]="2" />
          <span>إنجازاتي</span>
        </a>
      </header>

      <div class="ds-page__body">
        <!-- Category Chips (All 6 Required Sections) -->
        <div class="ds-chip-row" role="tablist" aria-label="تصنيفات الأنشطة">
          @for (chip of filters; track chip.key) {
            <button
              type="button"
              role="tab"
              class="ds-filter-chip"
              [class.ds-filter-chip--active]="activeFilter() === chip.key"
              (click)="activeFilter.set(chip.key)"
            >
              {{ chip.label }}
            </button>
          }
        </div>

        <!-- Activity Cards Feed -->
        <div class="act-feed">
          @for (act of filtered(); track act.id) {
            <a class="ds-card ds-card--interactive act-card" [routerLink]="['/activities', act.id]">
              <!-- Rich Visual Thumbnail Header -->
              <div class="act-card__visual" [class]="'act-card__visual act-card__visual--' + act.theme">
                <div class="act-card__visual-pattern" aria-hidden="true"></div>
                <span class="act-card__cat-pill">{{ act.categoryLabel }}</span>
                <span class="act-card__emblem">
                  <app-icon [name]="act.icon" [size]="24" [strokeWidth]="1.85" />
                </span>
              </div>

              <div class="act-card__body">
                <div class="act-card__top">
                  <span class="act-card__date">
                    <app-icon name="calendar" [size]="12" [strokeWidth]="2" />
                    <span>{{ act.date }}</span>
                  </span>
                  <app-status-badge
                    [label]="act.participationLabel"
                    [tone]="statusTone(act.participation)"
                    [dot]="true"
                    [compact]="true"
                  />
                </div>

                <h2 class="act-card__title">{{ act.title }}</h2>
                <p class="act-card__desc">{{ act.shortDesc }}</p>

                <div class="act-card__foot">
                  <span class="act-card__loc">
                    <app-icon name="map-pin" [size]="12" [strokeWidth]="2" />
                    <span>{{ act.location }}</span>
                  </span>
                  <span class="act-card__more">
                    <span>التفاصيل</span>
                    <app-icon name="chevron-left" [size]="13" [strokeWidth]="2.2" />
                  </span>
                </div>
              </div>
            </a>
          }
        </div>
      </div>
    </div>
  `,
  styleUrl: './activities-page.component.scss',
})
export class ActivitiesPageComponent {
  private readonly state = inject(StudentStateService);

  protected readonly student = this.state.activeStudent;
  protected readonly activeFilter = signal<FilterTab>('all');

  protected readonly filters: { key: FilterTab; label: string }[] = [
    { key: 'all', label: 'الكل' },
    { key: 'upcoming', label: 'الأنشطة القادمة' },
    { key: 'competitions', label: 'المسابقات' },
    { key: 'sports', label: 'الأنشطة الرياضية' },
    { key: 'scientific', label: 'الأنشطة العلمية' },
    { key: 'cultural', label: 'الأنشطة الثقافية' },
    { key: 'completed', label: 'الأنشطة المكتملة' },
  ];

  protected readonly filtered = computed(() => {
    const f = this.activeFilter();
    const list = this.state.detailedActivities();
    if (f === 'all') {
      return list;
    }
    if (f === 'upcoming') {
      return list.filter((a) => a.participation !== 'completed');
    }
    if (f === 'completed') {
      return list.filter((a) => a.participation === 'completed');
    }
    return list.filter((a) => a.categoryKey === f);
  });

  protected statusTone(p: ActivityParticipation): BadgeTone {
    switch (p) {
      case 'registered':
        return 'success';
      case 'open':
        return 'info';
      case 'completed':
        return 'neutral';
    }
  }
}
