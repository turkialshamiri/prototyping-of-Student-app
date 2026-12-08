import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { IconComponent, IconName } from '../../shared/ui/icon/icon.component';
import { StudentStateService } from '../../core/services/student-state.service';

interface NavTab {
  label: string;
  route: string;
  icon: IconName;
  showHomeworkCount?: boolean;
}

@Component({
  selector: 'app-bottom-nav',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="dock-wrap">
      <nav class="floating-dock" aria-label="التنقل الرئيسي">
        @for (tab of tabs; track tab.route) {
          <a
            class="dock-item"
            [routerLink]="tab.route"
            routerLinkActive="dock-item--active"
            [routerLinkActiveOptions]="{ exact: tab.route === '/home' }"
          >
            <span class="dock-item__icon">
              <app-icon [name]="tab.icon" [size]="19" [strokeWidth]="1.9" />
              @if (tab.showHomeworkCount && pendingHomeworkCount() > 0) {
                <span class="dock-item__count tnum" aria-hidden="true">
                  {{ pendingHomeworkCount() }}
                </span>
              }
            </span>
            <span class="dock-item__label">{{ tab.label }}</span>
          </a>
        }
      </nav>
    </div>
  `,
  styleUrl: './bottom-nav.component.scss',
})
export class BottomNavComponent {
  private readonly state = inject(StudentStateService);

  protected readonly pendingHomeworkCount = this.state.pendingHomeworkCount;

  protected readonly tabs: NavTab[] = [
    { label: 'الرئيسية', route: '/home', icon: 'home' },
    { label: 'الجدول', route: '/timetable', icon: 'calendar' },
    { label: 'الدرجات', route: '/grades', icon: 'award' },
    { label: 'الواجبات', route: '/homework', icon: 'clipboard-list', showHomeworkCount: true },
    { label: 'حسابي', route: '/profile', icon: 'user' },
  ];
}
