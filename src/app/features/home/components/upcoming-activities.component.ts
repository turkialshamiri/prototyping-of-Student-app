import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SchoolActivity } from '../../../core/models/dashboard.models';
import { AuthRoleService } from '../../../core/services/auth-role.service';
import { SectionHeaderComponent } from '../../../shared/ui/section-header/section-header.component';
import { StatusBadgeComponent } from '../../../shared/ui/status-badge/status-badge.component';

@Component({
  selector: 'app-upcoming-activities',
  standalone: true,
  imports: [RouterLink, SectionHeaderComponent, StatusBadgeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section aria-label="الأنشطة القادمة">
      <app-section-header
        title="الأنشطة القادمة"
        [count]="activities().length"
        actionLabel="الكل"
        actionRoute="/activities"
      />

      <div class="ds-card act-card">
        @for (activity of activities(); track activity.id) {
          <div class="act-row">
            <a class="act-row__info" [routerLink]="['/activities', activity.id]">
              <h3 class="act-row__title">{{ activity.title }}</h3>
              <span class="act-row__meta">{{ activity.date }} • {{ activity.location }}</span>
            </a>

            @if (isStudent() && activity.status === 'open') {
              <button
                type="button"
                class="act-row__join"
                (click)="toggleRegister.emit(activity.id)"
              >
                تسجيل
              </button>
            } @else {
              <app-status-badge
                [label]="activity.statusLabel"
                [tone]="activity.status === 'registered' ? 'success' : 'info'"
                [dot]="true"
                [compact]="true"
              />
            }
          </div>
        }
      </div>
    </section>
  `,
  styleUrl: './upcoming-activities.component.scss',
})
export class UpcomingActivitiesComponent {
  private readonly auth = inject(AuthRoleService);
  protected readonly isStudent = this.auth.isStudent;

  readonly activities = input.required<SchoolActivity[]>();
  readonly toggleRegister = output<string>();
}
