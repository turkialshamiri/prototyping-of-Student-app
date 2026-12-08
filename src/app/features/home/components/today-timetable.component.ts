import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { DayKey, DaySchedule } from '../../../core/models/dashboard.models';
import { IconComponent } from '../../../shared/ui/icon/icon.component';

@Component({
  selector: 'app-today-timetable',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="schedule-section" aria-label="الجدول الدراسي">
      <!-- Compact header with class badge & view toggle -->
      <div class="schedule-head">
        <div class="schedule-head__title-wrap">
          <h2 class="schedule-head__title">الجدول الدراسي</h2>
          <span class="schedule-head__grade">{{ gradeLabel() }}</span>
        </div>

        <div class="view-toggle" role="tablist" aria-label="طريقة عرض الجدول">
          <button
            type="button"
            role="tab"
            class="view-toggle__btn"
            [class.view-toggle__btn--active]="mode() === 'week'"
            [attr.aria-selected]="mode() === 'week'"
            (click)="mode.set('week')"
          >
            أسبوعي
          </button>
          <button
            type="button"
            role="tab"
            class="view-toggle__btn"
            [class.view-toggle__btn--active]="mode() === 'day'"
            [attr.aria-selected]="mode() === 'day'"
            (click)="mode.set('day')"
          >
            يومي
          </button>
        </div>
      </div>

      <div class="ds-card table-card">
        @if (mode() === 'week') {
          <!-- True Weekly Schedule Matrix Table -->
          <table class="week-table" aria-label="الجدول الأسبوعي للحصص">
            <thead>
              <tr>
                <th scope="col" class="week-table__day-col">اليوم</th>
                <th scope="col" class="tnum">ح1</th>
                <th scope="col" class="tnum">ح2</th>
                <th scope="col" class="tnum">ح3</th>
                <th scope="col" class="tnum">ح4</th>
              </tr>
            </thead>
            <tbody>
              @for (day of schedule(); track day.key) {
                <tr
                  class="week-table__row"
                  [class.week-table__row--today]="day.isToday"
                  [class.week-table__row--selected]="selectedDayKey() === day.key"
                  (click)="selectDay(day.key)"
                >
                  <th scope="row" class="week-table__day">
                    <span class="week-table__day-name">{{ day.shortLabel }}</span>
                    @if (day.isToday) {
                      <span class="week-table__today-dot" title="اليوم"></span>
                    }
                  </th>
                  @for (lesson of day.lessons; track lesson.id) {
                    <td>
                      <span
                        class="subject-chip"
                        [class.subject-chip--current]="lesson.status === 'current'"
                        [class.subject-chip--done]="lesson.status === 'completed'"
                        [class.subject-chip--next]="lesson.status === 'next'"
                      >
                        {{ lesson.shortSubject }}
                      </span>
                    </td>
                  }
                </tr>
              }
            </tbody>
          </table>

          <!-- Compact footer showing live/selected day summary -->
          <div class="table-footnote">
            <span class="table-footnote__item">
              <i class="legend-dot legend-dot--current"></i>
              <span>الحصة الآن: {{ currentLessonLabel() }}</span>
            </span>
            <button type="button" class="table-footnote__link" (click)="mode.set('day')">
              <span>تفاصيل {{ activeDay().label }}</span>
              <app-icon name="chevron-left" [size]="12" [strokeWidth]="2.2" />
            </button>
          </div>
        } @else {
          <!-- Day Tabs + Structured Daily Table -->
          <div class="day-pills" role="tablist" aria-label="أيام الأسبوع">
            @for (day of schedule(); track day.key) {
              <button
                type="button"
                role="tab"
                class="day-pill"
                [class.day-pill--active]="selectedDayKey() === day.key"
                [attr.aria-selected]="selectedDayKey() === day.key"
                (click)="selectedDayKey.set(day.key)"
              >
                <span>{{ day.shortLabel }}</span>
                @if (day.isToday) {
                  <i class="day-pill__dot"></i>
                }
              </button>
            }
          </div>

          <table class="day-table" [attr.aria-label]="'حصص يوم ' + activeDay().label">
            <thead>
              <tr>
                <th scope="col">#</th>
                <th scope="col">المادة</th>
                <th scope="col">المعلم</th>
                <th scope="col">الوقت</th>
              </tr>
            </thead>
            <tbody>
              @for (lesson of activeDay().lessons; track lesson.id) {
                <tr
                  class="day-table__row"
                  [class.day-table__row--current]="lesson.status === 'current'"
                  [class.day-table__row--done]="lesson.status === 'completed'"
                >
                  <td class="day-table__num tnum">{{ lesson.period }}</td>
                  <td class="day-table__subj">
                    <span>{{ lesson.subject }}</span>
                    @if (lesson.status === 'current') {
                      <span class="live-pill">الآن</span>
                    }
                  </td>
                  <td class="day-table__teacher">{{ lesson.teacher }}</td>
                  <td class="day-table__time tnum">
                    <span dir="ltr">{{ lesson.timeRange }}</span>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        }
      </div>
    </section>
  `,
  styleUrl: './today-timetable.component.scss',
})
export class TodayTimetableComponent {
  readonly schedule = input.required<DaySchedule[]>();
  readonly gradeLabel = input.required<string>();

  protected readonly mode = signal<'week' | 'day'>('week');
  protected readonly selectedDayKey = signal<DayKey>('tue');

  protected readonly activeDay = computed<DaySchedule>(() => {
    const days = this.schedule();
    return days.find((d) => d.key === this.selectedDayKey()) ?? days[0];
  });

  protected readonly currentLessonLabel = computed(() => {
    const today = this.schedule().find((d) => d.isToday);
    const current = today?.lessons.find((l) => l.status === 'current');
    return current ? `${current.subject} (${current.teacher})` : 'انتهى الدوام';
  });

  protected selectDay(key: DayKey): void {
    this.selectedDayKey.set(key);
  }
}
