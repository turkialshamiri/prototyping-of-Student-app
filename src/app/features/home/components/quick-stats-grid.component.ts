import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { QuickStat } from '../../../core/models/dashboard.models';
import { IconComponent } from '../../../shared/ui/icon/icon.component';

@Component({
  selector: 'app-quick-stats-grid',
  standalone: true,
  imports: [RouterLink, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section aria-label="ملخص الأرقام السريعة">
      <div class="kpi-strip">
        @for (stat of stats(); track stat.id) {
          <a
            class="kpi-cell"
            [routerLink]="stat.route"
            [attr.aria-label]="stat.label + ': ' + stat.value"
          >
            <span class="kpi-cell__icon" [class]="'kpi-cell__icon kpi-cell__icon--' + stat.accent">
              <app-icon [name]="stat.icon" [size]="14" [strokeWidth]="2.1" />
            </span>
            <span class="kpi-cell__value tnum">{{ stat.value }}</span>
            <span class="kpi-cell__label">{{ stat.label }}</span>
          </a>
        }
      </div>
    </section>
  `,
  styleUrl: './quick-stats-grid.component.scss',
})
export class QuickStatsGridComponent {
  readonly stats = input.required<QuickStat[]>();
}
