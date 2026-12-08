import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type BadgeTone = 'success' | 'info' | 'warning' | 'danger' | 'neutral';

@Component({
  selector: 'app-status-badge',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span class="badge" [class]="'badge badge--' + tone() + (compact() ? ' badge--compact' : '')">
      @if (dot()) {
        <span class="badge__dot" [class.badge__dot--pulse]="pulse()"></span>
      }
      <span>{{ label() }}</span>
    </span>
  `,
  styles: `
    .badge {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      padding: 3px 10px;
      border-radius: var(--radius-pill);
      font-size: var(--text-xs);
      font-weight: var(--weight-semibold);
      line-height: 1.4;
      white-space: nowrap;
      border: 1px solid transparent;

      &--compact {
        padding: 2px 8px;
        font-size: var(--text-2xs);
      }

      &--success {
        background-color: var(--status-success-bg);
        color: var(--status-success-text);
        border-color: var(--status-success-border);

        .badge__dot {
          background-color: var(--status-success-dot);
        }
      }

      &--info {
        background-color: var(--status-info-bg);
        color: var(--status-info-text);
        border-color: var(--status-info-border);

        .badge__dot {
          background-color: var(--status-info-dot);
        }
      }

      &--warning {
        background-color: var(--status-warning-bg);
        color: var(--status-warning-text);
        border-color: var(--status-warning-border);

        .badge__dot {
          background-color: var(--status-warning-dot);
        }
      }

      &--danger {
        background-color: var(--status-danger-bg);
        color: var(--status-danger-text);
        border-color: var(--status-danger-border);

        .badge__dot {
          background-color: var(--status-danger-dot);
        }
      }

      &--neutral {
        background-color: var(--status-neutral-bg);
        color: var(--status-neutral-text);
        border-color: var(--status-neutral-border);

        .badge__dot {
          background-color: var(--text-tertiary);
        }
      }

      &__dot {
        width: 6px;
        height: 6px;
        border-radius: 50%;
        flex-shrink: 0;

        &--pulse {
          animation: softPulse 1.8s ease-in-out infinite;
        }
      }
    }
  `,
})
export class StatusBadgeComponent {
  readonly label = input.required<string>();
  readonly tone = input<BadgeTone>('info');
  readonly dot = input<boolean>(false);
  readonly pulse = input<boolean>(false);
  readonly compact = input<boolean>(false);
}
