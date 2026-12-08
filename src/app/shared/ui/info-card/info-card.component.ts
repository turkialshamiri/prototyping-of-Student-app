import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'app-info-card',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="ds-card info-card"
      [class.ds-card--interactive]="interactive()"
      [class.info-card--compact]="padding() === 'compact'"
      [class.info-card--none]="padding() === 'none'"
    >
      <ng-content />
    </div>
  `,
  styles: `
    .info-card {
      padding: var(--space-4);

      &--compact {
        padding: var(--space-3);
      }

      &--none {
        padding: 0;
      }
    }
  `,
})
export class InfoCardComponent {
  readonly interactive = input<boolean>(false);
  readonly padding = input<'default' | 'compact' | 'none'>('default');
}
