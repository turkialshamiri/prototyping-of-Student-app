import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-section-header',
  standalone: true,
  imports: [RouterLink, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="section-header">
      <div class="section-header__lead">
        <h2 class="section-header__title">{{ title() }}</h2>
        @if (count() !== null && count() !== undefined) {
          <span class="section-header__count tnum">{{ count() }}</span>
        }
      </div>

      @if (actionLabel()) {
        @if (actionRoute()) {
          <a class="section-header__action" [routerLink]="actionRoute()">
            <span>{{ actionLabel() }}</span>
            <app-icon name="chevron-left" [size]="15" [strokeWidth]="2.1" />
          </a>
        } @else {
          <button type="button" class="section-header__action" (click)="actionClick.emit()">
            <span>{{ actionLabel() }}</span>
            <app-icon name="chevron-left" [size]="15" [strokeWidth]="2.1" />
          </button>
        }
      }
    </div>
  `,
  styles: `
    .section-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--space-3);
      margin-bottom: 8px;

      &__lead {
        display: flex;
        align-items: center;
        gap: 6px;
        min-width: 0;
      }

      &__title {
        font-size: 0.9375rem;
        font-weight: var(--weight-bold);
        color: var(--text-primary);
        line-height: var(--leading-tight);
      }

      &__count {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 20px;
        height: 20px;
        padding-inline: 6px;
        border-radius: var(--radius-pill);
        background-color: var(--color-light-blue);
        color: var(--color-primary-blue);
        font-size: 0.6875rem;
        font-weight: var(--weight-bold);
      }

      &__action {
        display: inline-flex;
        align-items: center;
        gap: 3px;
        padding: 4px 6px;
        margin-inline-end: -6px;
        border-radius: var(--radius-sm);
        font-size: var(--text-xs);
        font-weight: var(--weight-semibold);
        color: var(--color-primary-blue);
        white-space: nowrap;
        transition:
          background-color var(--duration-fast) var(--ease-standard),
          color var(--duration-fast) var(--ease-standard);

        &:hover {
          background-color: var(--color-light-blue);
          color: var(--color-royal-blue);
        }
      }
    }
  `,
})
export class SectionHeaderComponent {
  readonly title = input.required<string>();
  readonly count = input<number | null>(null);
  readonly actionLabel = input<string | null>(null);
  readonly actionRoute = input<string | null>(null);
  readonly actionClick = output<void>();
}
