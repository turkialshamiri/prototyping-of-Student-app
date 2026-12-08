import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-progress-ring',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="ring"
      [style.width.px]="size()"
      [style.height.px]="size()"
      role="progressbar"
      [attr.aria-valuenow]="value()"
      aria-valuemin="0"
      aria-valuemax="100"
    >
      <svg class="ring__svg" [attr.viewBox]="'0 0 ' + size() + ' ' + size()">
        <circle
          [attr.cx]="center()"
          [attr.cy]="center()"
          [attr.r]="radius()"
          [attr.stroke-width]="strokeWidth()"
          [attr.stroke]="trackColor()"
          fill="none"
        />
        <circle
          class="ring__value"
          [attr.cx]="center()"
          [attr.cy]="center()"
          [attr.r]="radius()"
          [attr.stroke-width]="strokeWidth()"
          [attr.stroke]="progressColor()"
          [attr.stroke-dasharray]="circumference()"
          [attr.stroke-dashoffset]="dashOffset()"
          stroke-linecap="round"
          fill="none"
        />
      </svg>

      <div class="ring__center">
        <span
          class="ring__number tnum"
          [style.color]="textColor()"
          [style.font-size.px]="numberSize()"
        >
          {{ value() }}%
        </span>
        @if (caption()) {
          <span class="ring__caption" [style.color]="captionColor()">{{ caption() }}</span>
        }
      </div>
    </div>
  `,
  styles: `
    .ring {
      position: relative;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;

      &__svg {
        width: 100%;
        height: 100%;
        transform: rotate(-90deg);
        filter: drop-shadow(0 0 6px rgba(131, 201, 29, 0.28));
      }

      &__value {
        transition: stroke-dashoffset 600ms var(--ease-standard);
      }

      &__center {
        position: absolute;
        inset: 0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
      }

      &__number {
        font-weight: var(--weight-bold);
        line-height: 1.05;
        letter-spacing: -0.02em;
      }

      &__caption {
        font-size: 0.625rem;
        font-weight: var(--weight-medium);
        margin-top: 1px;
      }
    }
  `,
})
export class ProgressRingComponent {
  readonly value = input.required<number>();
  readonly size = input<number>(72);
  readonly strokeWidth = input<number>(5.5);
  readonly numberSize = input<number>(17);
  readonly caption = input<string | null>(null);
  readonly trackColor = input<string>('rgba(255, 255, 255, 0.16)');
  readonly progressColor = input<string>('#83C91D');
  readonly textColor = input<string>('#FFFFFF');
  readonly captionColor = input<string>('rgba(255, 255, 255, 0.72)');

  protected readonly center = computed(() => this.size() / 2);
  protected readonly radius = computed(() => (this.size() - this.strokeWidth()) / 2);
  protected readonly circumference = computed(() => 2 * Math.PI * this.radius());
  protected readonly dashOffset = computed(() => {
    const clamped = Math.max(0, Math.min(100, this.value()));
    return this.circumference() * (1 - clamped / 100);
  });
}
