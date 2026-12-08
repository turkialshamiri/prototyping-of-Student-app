import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StudentStateService } from '../../core/services/student-state.service';
import { HomeworkItem, HomeworkStatus } from '../../core/models/dashboard.models';
import { IconComponent } from '../../shared/ui/icon/icon.component';
import { BadgeTone, StatusBadgeComponent } from '../../shared/ui/status-badge/status-badge.component';

type HomeworkFilter = 'upcoming' | 'completed' | 'overdue';

@Component({
  selector: 'app-homework-list-page',
  standalone: true,
  imports: [RouterLink, IconComponent, StatusBadgeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="ds-page animate-enter">
      <!-- Sticky Top Bar -->
      <header class="ds-sticky-bar">
        <div class="ds-sticky-bar__copy">
          <h1 class="ds-sticky-bar__title">الواجبات</h1>
          <span class="ds-sticky-bar__sub">{{ student().name }} • {{ student().shortGrade }}</span>
        </div>
        <a routerLink="/subjects" class="ds-sticky-bar__pill-link">
          <app-icon name="book-open" [size]="13" [strokeWidth]="2.1" />
          <span>المواد</span>
        </a>
      </header>

      <div class="ds-page__body">
        <!-- Three Required Filters: القادمة | المكتملة | المتأخرة -->
        <div class="ds-tabs" role="tablist" aria-label="تصفية الواجبات">
          <button
            type="button"
            role="tab"
            class="ds-tabs__btn"
            [class.ds-tabs__btn--active]="activeFilter() === 'upcoming'"
            [attr.aria-selected]="activeFilter() === 'upcoming'"
            (click)="activeFilter.set('upcoming')"
          >
            <span>القادمة</span>
            <span class="ds-tabs__count tnum">{{ upcomingList().length }}</span>
          </button>

          <button
            type="button"
            role="tab"
            class="ds-tabs__btn"
            [class.ds-tabs__btn--active]="activeFilter() === 'completed'"
            [attr.aria-selected]="activeFilter() === 'completed'"
            (click)="activeFilter.set('completed')"
          >
            <span>المكتملة</span>
            <span class="ds-tabs__count tnum">{{ completedList().length }}</span>
          </button>

          <button
            type="button"
            role="tab"
            class="ds-tabs__btn"
            [class.ds-tabs__btn--active]="activeFilter() === 'overdue'"
            [attr.aria-selected]="activeFilter() === 'overdue'"
            (click)="activeFilter.set('overdue')"
          >
            <span>المتأخرة</span>
            <span
              class="ds-tabs__count tnum"
              [class.count-danger]="overdueList().length > 0"
            >
              {{ overdueList().length }}
            </span>
          </button>
        </div>

        <!-- Assignment Cards -->
        @if (filteredItems().length) {
          <div class="hw-stack" role="list">
            @for (hw of filteredItems(); track hw.id) {
              <a
                role="listitem"
                class="ds-card ds-card--interactive hw-row-card"
                [class]="'ds-card ds-card--interactive hw-row-card hw-row-card--' + hw.status"
                [routerLink]="['/homework', hw.id]"
              >
                <div class="hw-row-card__top">
                  <div class="hw-row-card__subject-wrap">
                    <span class="hw-row-card__subject">{{ hw.subject }}</span>
                    <span class="hw-row-card__teacher">• {{ hw.teacher }}</span>
                  </div>
                  <app-status-badge
                    [label]="hw.statusLabel"
                    [tone]="badgeTone(hw.status)"
                    [dot]="true"
                    [compact]="true"
                  />
                </div>

                <h2 class="hw-row-card__title">{{ hw.title }}</h2>

                <div class="hw-row-card__foot">
                  <span
                    class="hw-row-card__due"
                    [class.hw-row-card__due--overdue]="hw.status === 'overdue'"
                  >
                    <app-icon
                      [name]="hw.status === 'overdue' ? 'alert-triangle' : 'clock'"
                      [size]="12"
                      [strokeWidth]="2"
                    />
                    <span>{{ hw.dueDate }}</span>
                  </span>

                  <div class="hw-row-card__tags">
                    @if (hw.hasAttachment) {
                      <span class="mini-tag" title="يحتوي على مرفق">
                        <app-icon name="paperclip" [size]="11" [strokeWidth]="2.1" />
                        <span>مرفق</span>
                      </span>
                    }
                    <span class="mini-tag tnum">{{ hw.maxGrade }} د</span>
                    <app-icon name="chevron-left" [size]="13" [strokeWidth]="2.1" class="hw-row-card__chev" />
                  </div>
                </div>
              </a>
            }
          </div>
        } @else {
          <div class="ds-card hw-empty-card">
            <span class="hw-empty-card__icon">
              <app-icon name="check-circle" [size]="24" />
            </span>
            <p class="hw-empty-card__text">
              @switch (activeFilter()) {
                @case ('overdue') { ممتاز! لا توجد أي واجبات متأخرة حالياً. }
                @case ('completed') { لم يتم تسليم واجبات بعد. }
                @case ('upcoming') { لا توجد واجبات قادمة حالياً. }
              }
            </p>
          </div>
        }
      </div>
    </div>
  `,
  styleUrl: './homework-list-page.component.scss',
})
export class HomeworkListPageComponent {
  private readonly state = inject(StudentStateService);

  protected readonly student = this.state.activeStudent;
  protected readonly activeFilter = signal<HomeworkFilter>('upcoming');

  protected readonly upcomingList = computed<HomeworkItem[]>(() =>
    this.student().homework.filter((h) => h.status === 'pending' || h.status === 'upcoming')
  );

  protected readonly completedList = computed<HomeworkItem[]>(() =>
    this.student().homework.filter((h) => h.status === 'submitted')
  );

  protected readonly overdueList = computed<HomeworkItem[]>(() =>
    this.student().homework.filter((h) => h.status === 'overdue')
  );

  protected readonly filteredItems = computed<HomeworkItem[]>(() => {
    switch (this.activeFilter()) {
      case 'upcoming':
        return this.upcomingList();
      case 'completed':
        return this.completedList();
      case 'overdue':
        return this.overdueList();
    }
  });

  protected badgeTone(status: HomeworkStatus): BadgeTone {
    switch (status) {
      case 'overdue':
        return 'danger';
      case 'pending':
        return 'warning';
      case 'upcoming':
        return 'info';
      case 'submitted':
        return 'success';
    }
  }
}
