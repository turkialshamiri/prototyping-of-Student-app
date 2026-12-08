import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  getSubjectVisual,
  RichDaySchedule,
  SubjectVisualStyle,
  TimelineLessonEntry,
  TimetableDayKey,
} from '../../../core/data/mock-timetable-data';
import { IconComponent } from '../../../shared/ui/icon/icon.component';
import { StatusBadgeComponent } from '../../../shared/ui/status-badge/status-badge.component';

@Component({
  selector: 'app-daily-timetable-view',
  standalone: true,
  imports: [RouterLink, IconComponent, StatusBadgeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './daily-timetable-view.component.html',
  styleUrl: './daily-timetable-view.component.scss',
})
export class DailyTimetableViewComponent {
  readonly days = input.required<RichDaySchedule[]>();
  readonly selectedDayKey = input.required<TimetableDayKey>();

  readonly selectDay = output<TimetableDayKey>();
  readonly jumpToToday = output<void>();

  protected readonly activeDay = computed<RichDaySchedule>(() => {
    const list = this.days();
    return list.find((d) => d.key === this.selectedDayKey()) ?? list[0];
  });

  protected readonly lessonsOnly = computed<TimelineLessonEntry[]>(() =>
    this.activeDay().entries.filter((e): e is TimelineLessonEntry => e.kind === 'lesson')
  );

  protected readonly currentLesson = computed<TimelineLessonEntry | null>(() => {
    const day = this.activeDay();
    if (!day.isToday) {
      return null;
    }
    return this.lessonsOnly().find((l) => l.state === 'current') ?? null;
  });

  protected readonly nextUpcomingLesson = computed<TimelineLessonEntry | null>(() => {
    const lessons = this.lessonsOnly();
    if (this.currentLesson()) {
      return null;
    }
    return lessons.find((l) => l.state === 'next' || l.state === 'upcoming') ?? null;
  });

  protected readonly firstClassTime = computed(() => this.lessonsOnly()[0]?.startTime ?? '—');
  protected readonly lastClassTime = computed(() => {
    const list = this.lessonsOnly();
    return list.length ? list[list.length - 1].endTime : '—';
  });

  protected readonly totalStudyDuration = computed(() => {
    const totalMins = this.lessonsOnly().reduce((sum, l) => sum + l.durationMinutes, 0);
    const hrs = Math.floor(totalMins / 60);
    const mins = totalMins % 60;
    if (!totalMins) {
      return '—';
    }
    return mins > 0 ? `${hrs}س ${mins}د` : `${hrs} ساعات`;
  });

  protected visual(subject: string): SubjectVisualStyle {
    return getSubjectVisual(subject);
  }
}
