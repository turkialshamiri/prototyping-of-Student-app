import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-page-header',
  standalone: true,
  imports: [RouterLink, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="page-header">
      <div class="page-header__row">
        @if (backRoute()) {
          <a class="ds-icon-btn page-header__back" [routerLink]="backRoute()" aria-label="العودة للرئيسية">
            <app-icon name="arrow-right" [size]="18" />
          </a>
        }
        <div class="page-header__copy">
          <h1 class="page-header__title">{{ title() }}</h1>
          @if (subtitle()) {
            <p class="page-header__subtitle">{{ subtitle() }}</p>
          }
        </div>
        <ng-content select="[headerAction]" />
      </div>
    </header>
  `,
  styles: `
    .page-header {
      padding: var(--space-4) var(--page-padding-inline) var(--space-3);

      &__row {
        display: flex;
        align-items: center;
        gap: var(--space-3);
      }

      &__copy {
        flex: 1;
        min-width: 0;
      }

      &__title {
        font-size: var(--text-xl);
        font-weight: var(--weight-bold);
        color: var(--text-primary);
        line-height: var(--leading-tight);
      }

      &__subtitle {
        margin-top: 2px;
        font-size: var(--text-xs);
        color: var(--text-secondary);
      }
    }
  `,
})
export class PageHeaderComponent {
  readonly title = input.required<string>();
  readonly subtitle = input<string | null>(null);
  readonly backRoute = input<string | null>(null);
}
