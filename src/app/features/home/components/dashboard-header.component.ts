import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { StudentProfile } from '../../../core/models/dashboard.models';
import { IconComponent } from '../../../shared/ui/icon/icon.component';

@Component({
  selector: 'app-dashboard-header',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="top-bar">
      <!-- Right (Start): Compact Luxury Student Switcher -->
      <button
        type="button"
        class="profile-pill"
        (click)="switchStudent.emit()"
        [attr.aria-label]="'ملف الطالب ' + student().name"
      >
        <span
          class="ds-avatar profile-pill__avatar"
          [class.ds-avatar--blue]="student().avatarTheme === 'blue'"
          [class.ds-avatar--green]="student().avatarTheme === 'green'"
        >
          {{ student().initials }}
        </span>

        <div class="profile-pill__copy">
          <div class="profile-pill__name-row">
            <h1 class="profile-pill__name">{{ student().name }}</h1>
            @if (hasMultipleChildren()) {
              <app-icon name="chevron-down" [size]="13" [strokeWidth]="2.2" class="profile-pill__caret" />
            }
          </div>
          <span class="profile-pill__grade">
            {{ isParentMode() ? 'متابعة ولي الأمر • ' : '' }}{{ student().shortGrade }}
          </span>
        </div>
      </button>

      <!-- Left (End): Quiet Brand Emblem + Minimal Bell -->
      <div class="top-bar__actions">
        <div class="school-emblem" [title]="schoolName()">
          <img [src]="logoPath()" [alt]="schoolName()" class="school-emblem__img" />
        </div>

        <button
          type="button"
          class="bell-btn"
          (click)="openNotifications.emit()"
          aria-label="الإشعارات"
        >
          <app-icon name="bell" [size]="18" [strokeWidth]="1.85" />
          @if (unreadCount() > 0) {
            <span class="bell-btn__dot" aria-hidden="true"></span>
          }
        </button>
      </div>
    </header>
  `,
  styleUrl: './dashboard-header.component.scss',
})
export class DashboardHeaderComponent {
  readonly student = input.required<StudentProfile>();
  readonly schoolName = input.required<string>();
  readonly logoPath = input.required<string>();
  readonly unreadCount = input<number>(0);
  readonly hasMultipleChildren = input<boolean>(false);
  readonly isParentMode = input<boolean>(false);

  readonly switchStudent = output<void>();
  readonly openNotifications = output<void>();
}
