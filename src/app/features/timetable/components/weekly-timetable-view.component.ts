import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import {
  getSubjectVisual,
  RichDaySchedule,
  SubjectVisualStyle,
  TimelineLessonEntry,
  TimetableDayKey,
  TimetableWeek,
} from '../../../core/data/mock-timetable-data';
import { IconComponent } from '../../../shared/ui/icon/icon.component';
import { StatusBadgeComponent } from '../../../shared/ui/status-badge/status-badge.component';

@Component({
  selector: 'app-weekly-timetable-view',
  standalone: true,
  imports: [IconComponent, StatusBadgeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="weekly-wrap animate-enter">
      <!-- A. Weekly Header with Week Switcher -->
      <div class="ds-card week-nav">
        <button
          type="button"
          class="week-nav__btn"
          [disabled]="!canPrevWeek()"
          (click)="prevWeek.emit()"
          aria-label="الأسبوع السابق"
        >
          <app-icon name="chevron-right" [size]="17" [strokeWidth]="2.2" />
        </button>

        <div class="week-nav__copy">
          <div class="week-nav__title-row">
            <h2>{{ week().title }}</h2>
            @if (week().isCurrentWeek) {
              <app-status-badge label="الحالي" tone="success" [dot]="true" [compact]="true" />
            }
          </div>
          <span class="week-nav__range">{{ week().rangeLabel }}</span>
        </div>

        <button
          type="button"
          class="week-nav__btn"
          [disabled]="!canNextWeek()"
          (click)="nextWeek.emit()"
          aria-label="الأسبوع القادم"
        >
          <app-icon name="chevron-left" [size]="17" [strokeWidth]="2.2" />
        </button>
      </div>

      <!-- D. Compact Weekly Visual Summary -->
      <div class="week-summary" aria-label="ملخص الأسبوع الدراسي">
        <div class="ws-cell">
          <strong class="tnum">{{ totalClasses() }}</strong>
          <span>إجمالي الحصص</span>
        </div>
        <div class="ws-cell">
          <strong class="tnum">{{ uniqueSubjectsCount() }}</strong>
          <span>عدد المواد</span>
        </div>
        <div class="ws-cell">
          <strong class="tnum">{{ schoolDays().length }}</strong>
          <span>أيام الدراسة</span>
        </div>
        <div class="ws-cell">
          <strong class="tnum" dir="ltr">{{ weekTimeSpan() }}</strong>
          <span>أول وآخر حصة</span>
        </div>
      </div>

      <!-- B. Day-Based Weekly Cards (Mobile-First) -->
      <div class="days-stack">
        @for (day of schoolDays(); track day.key) {
          @let dayLessons = lessonsOf(day);
          <section
            class="ds-card day-card"
            [class.day-card--today]="day.isToday"
            [attr.aria-label]="'جدول يوم ' + day.dayName"
          >
            <div class="day-card__head">
              <div class="day-card__lead">
                <h3 class="day-card__name">{{ day.dayName }}</h3>
                <span class="day-card__date">{{ day.fullDateLabel }}</span>
                @if (day.isToday) {
                  <app-status-badge label="اليوم" tone="success" [dot]="true" [compact]="true" />
                }
              </div>

              <button
                type="button"
                class="day-card__open"
                (click)="openDayInDaily.emit(day.key)"
              >
                <span class="tnum">{{ dayLessons.length }} حصص</span>
                <app-icon name="chevron-left" [size]="13" [strokeWidth]="2.2" />
              </button>
            </div>

            <ul class="day-card__list">
              @for (lesson of dayLessons; track lesson.id) {
                @let vis = visual(lesson.subject);
                <li
                  class="wk-row"
                  [class.wk-row--current]="lesson.state === 'current'"
                  (click)="openDayInDaily.emit(day.key)"
                >
                  <span class="wk-icon" [class]="'wk-icon wk-icon--' + vis.tone">
                    <app-icon [name]="vis.icon" [size]="14" [strokeWidth]="2" />
                  </span>

                  <div class="wk-row__info">
                    <div class="wk-row__subj-line">
                      <strong>{{ lesson.subject }}</strong>
                      @if (lesson.state === 'current') {
                        <span class="wk-live-pill">الآن</span>
                      }
                    </div>
                    <span class="wk-row__sub">{{ lesson.teacher }} • {{ lesson.room }}</span>
                  </div>

                  <span class="wk-row__time tnum" dir="ltr">
                    {{ lesson.startTime }} – {{ lesson.endTime }}
                  </span>
                </li>
              }
            </ul>
          </section>
        }
      </div>
    </div>
  `,
  styleUrl: './weekly-timetable-view.component.scss',
})
export class WeeklyTimetableViewComponent {
  readonly week = input.required<TimetableWeek>();
  readonly canPrevWeek = input<boolean>(false);
  readonly canNextWeek = input<boolean>(false);

  readonly prevWeek = output<void>();
  readonly nextWeek = output<void>();
  readonly openDayInDaily = output<TimetableDayKey>();

  protected readonly schoolDays = computed<RichDaySchedule[]>(() =>
    this.week().days.filter((d) => d.entries.some((e) => e.kind === 'lesson'))
  );

  protected readonly allWeekLessons = computed<TimelineLessonEntry[]>(() =>
    this.schoolDays().flatMap((d) => this.lessonsOf(d))
  );

  protected readonly totalClasses = computed(() => this.allWeekLessons().length);

  protected readonly uniqueSubjectsCount = computed(
    () => new Set(this.allWeekLessons().map((l) => l.subject)).size
  );

  protected readonly weekTimeSpan = computed(() => {
    const all = this.allWeekLessons();
    if (!all.length) {
      return '—';
    }
    const starts = all.map((l) => l.startTime).sort();
    const ends = all.map((l) => l.endTime).sort();
    return `${starts[0]}–${ends[ends.length - 1]}`;
  });

  protected lessonsOf(day: RichDaySchedule): TimelineLessonEntry[] {
    return day.entries.filter((e): e is TimelineLessonEntry => e.kind === 'lesson');
  }

  protected visual(subject: string): SubjectVisualStyle {
    return getSubjectVisual(subject);
  }
}
