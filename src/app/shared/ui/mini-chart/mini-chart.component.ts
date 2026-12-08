import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { ChartPoint } from '../../../core/models/academic.models';

@Component({
  selector: 'app-mini-chart',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="chart-box">
      <div class="chart-box__head">
        <span class="chart-box__title">{{ title() }}</span>
        @if (deltaLabel()) {
          <span class="chart-box__delta tnum">{{ deltaLabel() }}</span>
        }
      </div>

      <svg
        viewBox="0 0 320 124"
        class="chart-svg"
        role="img"
        [attr.aria-label]="title()"
      >
        <defs>
          <linearGradient [attr.id]="gradientId" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" [attr.stop-color]="lineColor()" stop-opacity="0.22" />
            <stop offset="100%" [attr.stop-color]="lineColor()" stop-opacity="0.01" />
          </linearGradient>
        </defs>

        <!-- Subtle horizontal reference grid -->
        <line x1="18" y1="22" x2="302" y2="22" stroke="#E7EFF8" stroke-width="1" stroke-dasharray="3 3" />
        <line x1="18" y1="54" x2="302" y2="54" stroke="#E7EFF8" stroke-width="1" stroke-dasharray="3 3" />
        <line x1="18" y1="86" x2="302" y2="86" stroke="#E7EFF8" stroke-width="1" />

        <!-- Area fill -->
        <path [attr.d]="areaPath()" [attr.fill]="'url(#' + gradientId + ')'" />

        <!-- Smooth trend line -->
        <path
          [attr.d]="linePath()"
          fill="none"
          [attr.stroke]="lineColor()"
          stroke-width="2.6"
          stroke-linecap="round"
          stroke-linejoin="round"
        />

        <!-- Data nodes + values + labels -->
        @for (pt of plotted(); track pt.label; let isLast = $last) {
          <circle
            [attr.cx]="pt.x"
            [attr.cy]="pt.y"
            [attr.r]="isLast ? 5 : 3.8"
            [attr.fill]="isLast ? '#83C91D' : '#FFFFFF'"
            [attr.stroke]="isLast ? '#FFFFFF' : lineColor()"
            [attr.stroke-width]="isLast ? 2 : 2.2"
          />
          <text
            [attr.x]="pt.x"
            [attr.y]="pt.y - 9"
            text-anchor="middle"
            class="chart-val"
            [class.chart-val--last]="isLast"
          >
            {{ pt.value }}%
          </text>
          <text [attr.x]="pt.x" y="109" text-anchor="middle" class="chart-lbl">
            {{ pt.label }}
          </text>
        }
      </svg>
    </div>
  `,
  styles: `
    .chart-box {
      padding: 12px 13px 8px;
      border-radius: 16px;
      background-color: var(--surface-card);
      border: 1px solid var(--border-subtle);
      box-shadow: var(--shadow-xs);

      &__head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        margin-bottom: 4px;
      }

      &__title {
        font-size: 0.8125rem;
        font-weight: var(--weight-bold);
        color: var(--text-primary);
      }

      &__delta {
        font-size: 0.6875rem;
        font-weight: var(--weight-bold);
        color: var(--status-success-text);
        background-color: var(--status-success-bg);
        padding: 2px 8px;
        border-radius: 999px;
      }
    }

    .chart-svg {
      width: 100%;
      height: auto;
      overflow: visible;
    }

    .chart-val {
      font-size: 9.5px;
      font-weight: 700;
      fill: #172b45;

      &--last {
        fill: #063b83;
      }
    }

    .chart-lbl {
      font-size: 9.5px;
      font-weight: 500;
      fill: #718096;
    }
  `,
})
export class MiniChartComponent {
  readonly title = input.required<string>();
  readonly points = input.required<ChartPoint[]>();
  readonly deltaLabel = input<string | null>(null);
  readonly lineColor = input<string>('#1267BD');

  protected readonly gradientId = `grad-${Math.random().toString(36).slice(2, 8)}`;

  protected readonly plotted = computed(() => {
    const pts = this.points();
    if (!pts.length) {
      return [];
    }
    const minVal = Math.max(50, Math.min(...pts.map((p) => p.value)) - 8);
    const maxVal = Math.min(100, Math.max(...pts.map((p) => p.value)) + 4);
    const range = Math.max(10, maxVal - minVal);
    const startX = 32;
    const endX = 288;
    const stepX = pts.length > 1 ? (endX - startX) / (pts.length - 1) : 0;

    return pts.map((p, idx) => {
      const x = startX + idx * stepX;
      const ratio = (p.value - minVal) / range;
      const y = 82 - ratio * 54;
      return { ...p, x: Math.round(x), y: Math.round(y) };
    });
  });

  protected readonly linePath = computed(() => {
    const pts = this.plotted();
    if (!pts.length) {
      return '';
    }
    return pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
  });

  protected readonly areaPath = computed(() => {
    const pts = this.plotted();
    if (!pts.length) {
      return '';
    }
    const first = pts[0];
    const last = pts[pts.length - 1];
    return `${this.linePath()} L ${last.x} 86 L ${first.x} 86 Z`;
  });
}
