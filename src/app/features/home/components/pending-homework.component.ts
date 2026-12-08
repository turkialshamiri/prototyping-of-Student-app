import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HomeworkItem, HomeworkStatus } from '../../../core/models/dashboard.models';
import { AuthRoleService } from '../../../core/services/auth-role.service';
import { SectionHeaderComponent } from '../../../shared/ui/section-header/section-header.component';
import { BadgeTone, StatusBadgeComponent } from '../../../shared/ui/status-badge/status-badge.component';
import { IconComponent } from '../../../shared/ui/icon/icon.component';

@Component({
  selector: 'app-pending-homework',
  standalone: true,
  imports: [RouterLink, SectionHeaderComponent, StatusBadgeComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section aria-label="الواجبات المطلوبة" id="section-homework">
      <app-section-header
        title="الواجبات"
        [count]="pendingCount()"
        actionLabel="الكل"
        actionRoute="/homework"
      />

      <!-- Innovative Horizontal Snap-Scroll Homework Deck -->
      <div class="hw-deck" role="list">
        @for (item of items(); track item.id) {
          <a
            role="listitem"
            class="hw-tile"
            [class]="'hw-tile hw-tile--' + item.status"
            [routerLink]="['/homework', item.id]"
          >
            <div class="hw-tile__top">
              <span class="hw-tile__subject">{{ item.subject }}</span>
              <app-status-badge
                [label]="item.shortDue"
                [tone]="badgeTone(item.status)"
                [dot]="true"
                [compact]="true"
              />
            </div>

            <h3 class="hw-tile__title">{{ item.title }}</h3>

            <div class="hw-tile__foot">
              <span class="hw-tile__teacher">{{ item.teacher }}</span>
              <span class="hw-tile__cta">
                @if (item.status === 'submitted') {
                  <app-icon name="check-circle" [size]="13" [strokeWidth]="2.2" />
                  <span>مُسلَّم</span>
                } @else {
                  <span>{{ canSolve() ? 'حل الواجب' : 'عرض التفاصيل' }}</span>
                  <app-icon name="chevron-left" [size]="13" [strokeWidth]="2.2" />
                }
              </span>
            </div>
          </a>
        }
      </div>
    </section>
  `,
  styleUrl: './pending-homework.component.scss',
})
export class PendingHomeworkComponent {
  private readonly auth = inject(AuthRoleService);

  readonly items = input.required<HomeworkItem[]>();
  protected readonly canSolve = this.auth.canSolveHomework;

  protected pendingCount(): number {
    return this.items().filter((h) => h.status !== 'submitted').length;
  }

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
