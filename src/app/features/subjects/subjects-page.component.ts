import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StudentStateService } from '../../core/services/student-state.service';
import { IconComponent } from '../../shared/ui/icon/icon.component';
import { StatusBadgeComponent } from '../../shared/ui/status-badge/status-badge.component';

@Component({
  selector: 'app-subjects-page',
  standalone: true,
  imports: [RouterLink, IconComponent, StatusBadgeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="ds-page animate-enter">
      <header class="ds-sticky-bar">
        <a routerLink="/timetable" class="ds-sticky-bar__back" aria-label="العودة للجدول">
          <app-icon name="arrow-right" [size]="18" [strokeWidth]="2" />
        </a>
        <div class="ds-sticky-bar__copy">
          <h1 class="ds-sticky-bar__title">المواد الدراسية</h1>
          <span class="ds-sticky-bar__sub">{{ student().shortGrade }} • {{ subjects().length }} مواد</span>
        </div>
        <a routerLink="/grades" class="ds-sticky-bar__pill-link">
          <span>الدرجات</span>
          <app-icon name="chevron-left" [size]="13" [strokeWidth]="2.2" />
        </a>
      </header>

      <div class="ds-page__body">
        <!-- Compact Academic Summary Strip -->
        <div class="subjects-summary">
          <div class="subjects-summary__item">
            <span class="subjects-summary__val tnum">{{ student().average }}%</span>
            <span class="subjects-summary__lbl">المعدل العام</span>
          </div>
          <div class="subjects-summary__divider"></div>
          <div class="subjects-summary__item">
            <span class="subjects-summary__val tnum" dir="ltr">{{ excellentCount() }} / {{ subjects().length }}</span>
            <span class="subjects-summary__lbl">بتقدير ممتاز</span>
          </div>
          <div class="subjects-summary__divider"></div>
          <div class="subjects-summary__item">
            <span class="subjects-summary__val tnum">{{ totalHours() }}</span>
            <span class="subjects-summary__lbl">حصة أسبوعياً</span>
          </div>
        </div>

        <!-- Compact 2-Column Subjects Grid -->
        <div class="subjects-grid" role="list">
          @for (subject of subjects(); track subject.id) {
            <a
              role="listitem"
              class="ds-card ds-card--interactive subject-card"
              [routerLink]="['/subjects', subject.id]"
            >
              <div class="subject-card__top">
                <span class="subject-card__icon" [class]="'subject-card__icon subject-card__icon--' + subject.accent">
                  <app-icon [name]="subject.icon" [size]="18" [strokeWidth]="1.9" />
                </span>
                <span class="subject-card__avg tnum">{{ subject.average }}%</span>
              </div>

              <div class="subject-card__copy">
                <h2 class="subject-card__name">{{ subject.name }}</h2>
                <span class="subject-card__teacher">{{ subject.teacher }}</span>
              </div>

              <div class="ds-progress subject-card__bar" aria-hidden="true">
                <div
                  class="ds-progress__fill"
                  [class.ds-progress__fill--success]="subject.performanceTone === 'success'"
                  [class.ds-progress__fill--warning]="subject.publicationStatus === 'pending_approval'"
                  [style.width.%]="subject.average"
                ></div>
              </div>

              <div class="subject-card__foot">
                <app-status-badge
                  [label]="subject.performanceLabel"
                  [tone]="subject.performanceTone"
                  [compact]="true"
                />
                <app-icon name="chevron-left" [size]="13" [strokeWidth]="2.1" class="subject-card__chev" />
              </div>
            </a>
          }
        </div>
      </div>
    </div>
  `,
  styleUrl: './subjects-page.component.scss',
})
export class SubjectsPageComponent {
  private readonly state = inject(StudentStateService);

  protected readonly student = this.state.activeStudent;
  protected readonly subjects = this.state.subjects;

  protected readonly excellentCount = computed(
    () => this.subjects().filter((s) => s.performanceTone === 'success').length
  );

  protected readonly totalHours = computed(() =>
    this.subjects().reduce((sum, s) => sum + s.weeklyHours, 0)
  );
}
