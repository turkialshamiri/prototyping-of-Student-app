import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  TIMETABLE_WEEKS,
  TimetableDayKey,
  TimetableWeek,
} from '../../core/data/mock-timetable-data';
import { IconComponent } from '../../shared/ui/icon/icon.component';
import { DailyTimetableViewComponent } from './components/daily-timetable-view.component';
import { WeeklyTimetableViewComponent } from './components/weekly-timetable-view.component';

@Component({
  selector: 'app-timetable-page',
  standalone: true,
  imports: [
    RouterLink,
    IconComponent,
    DailyTimetableViewComponent,
    WeeklyTimetableViewComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="ds-page animate-enter">
      <!-- Elegant Sticky Glass Header -->
      <header class="ds-sticky-bar">
        <div class="ds-sticky-bar__copy">
          <h1 class="ds-sticky-bar__title">الجدول الدراسي</h1>
          <span class="ds-sticky-bar__sub">نظرة منظمة على حصصك الدراسية</span>
        </div>

        <a routerLink="/subjects" class="ds-sticky-bar__pill-link">
          <app-icon name="book-open" [size]="13" [strokeWidth]="2.1" />
          <span>المواد</span>
        </a>
      </header>

      <div class="ds-page__body">
        <!-- Prominent Mode Segmented Control: يومي | أسبوعي -->
        <div class="mode-switch" role="tablist" aria-label="طريقة عرض الجدول الدراسي">
          <button
            type="button"
            role="tab"
            class="mode-switch__btn"
            [class.mode-switch__btn--active]="viewMode() === 'daily'"
            [attr.aria-selected]="viewMode() === 'daily'"
            (click)="viewMode.set('daily')"
          >
            <app-icon name="list" [size]="15" [strokeWidth]="2.1" />
            <span>يومي</span>
          </button>

          <button
            type="button"
            role="tab"
            class="mode-switch__btn"
            [class.mode-switch__btn--active]="viewMode() === 'weekly'"
            [attr.aria-selected]="viewMode() === 'weekly'"
            (click)="viewMode.set('weekly')"
          >
            <app-icon name="grid" [size]="15" [strokeWidth]="2.1" />
            <span>أسبوعي</span>
          </button>
        </div>

        <!-- Daily View (Default) -->
        @if (viewMode() === 'daily') {
          <app-daily-timetable-view
            [days]="activeWeek().days"
            [selectedDayKey]="selectedDayKey()"
            (selectDay)="selectedDayKey.set($event)"
            (jumpToToday)="resetToToday()"
          />
        }

        <!-- Weekly View -->
        @if (viewMode() === 'weekly') {
          <app-weekly-timetable-view
            [week]="activeWeek()"
            [canPrevWeek]="weekIndex() > 0"
            [canNextWeek]="weekIndex() < weeks.length - 1"
            (prevWeek)="prevWeek()"
            (nextWeek)="nextWeek()"
            (openDayInDaily)="openDayInDaily($event)"
          />
        }
      </div>
    </div>
  `,
  styleUrl: './timetable-page.component.scss',
})
export class TimetablePageComponent {
  protected readonly weeks = TIMETABLE_WEEKS;
  protected readonly viewMode = signal<'daily' | 'weekly'>('daily');
  protected readonly weekIndex = signal<number>(1); // Default: current week
  protected readonly selectedDayKey = signal<TimetableDayKey>('tue'); // Default: today

  protected readonly activeWeek = computed<TimetableWeek>(
    () => this.weeks[this.weekIndex()] ?? this.weeks[1]
  );

  protected prevWeek(): void {
    if (this.weekIndex() > 0) {
      this.weekIndex.update((i) => i - 1);
    }
  }

  protected nextWeek(): void {
    if (this.weekIndex() < this.weeks.length - 1) {
      this.weekIndex.update((i) => i + 1);
    }
  }

  protected openDayInDaily(dayKey: TimetableDayKey): void {
    this.selectedDayKey.set(dayKey);
    this.viewMode.set('daily');
  }

  protected resetToToday(): void {
    this.weekIndex.set(1);
    this.selectedDayKey.set('tue');
  }
}
