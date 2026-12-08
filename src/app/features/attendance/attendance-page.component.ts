import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StudentStateService } from '../../core/services/student-state.service';
import { AttendanceRecord } from '../../core/models/school-life.models';
import { IconComponent } from '../../shared/ui/icon/icon.component';
import { ProgressRingComponent } from '../../shared/ui/progress-ring/progress-ring.component';
import { BadgeTone, StatusBadgeComponent } from '../../shared/ui/status-badge/status-badge.component';

@Component({
  selector: 'app-attendance-page',
  standalone: true,
  imports: [RouterLink, IconComponent, ProgressRingComponent, StatusBadgeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './attendance-page.component.html',
  styleUrl: './attendance-page.component.scss',
})
export class AttendancePageComponent {
  private readonly state = inject(StudentStateService);

  protected readonly student = this.state.activeStudent;
  protected readonly months = this.state.attendanceMonths;
  protected readonly monthIndex = signal(0);

  protected readonly weekdays = ['أح', 'اث', 'ثل', 'أر', 'خم', 'جم', 'سب'];

  protected readonly currentMonth = computed(() => this.months[this.monthIndex()]);
  protected readonly emptySlots = computed(() =>
    Array.from({ length: this.currentMonth().leadingEmptyCells })
  );

  protected prevMonth(): void {
    if (this.monthIndex() < this.months.length - 1) {
      this.monthIndex.update((i) => i + 1);
    }
  }

  protected nextMonth(): void {
    if (this.monthIndex() > 0) {
      this.monthIndex.update((i) => i - 1);
    }
  }

  protected recordTone(status: AttendanceRecord['status']): BadgeTone {
    switch (status) {
      case 'present':
        return 'success';
      case 'absent':
        return 'danger';
      case 'late':
        return 'warning';
      case 'excused':
        return 'info';
    }
  }
}
