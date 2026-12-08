import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { StudentProfile } from '../../../core/models/dashboard.models';
import { ProgressRingComponent } from '../../../shared/ui/progress-ring/progress-ring.component';

@Component({
  selector: 'app-academic-hero',
  standalone: true,
  imports: [ProgressRingComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="hero-card" aria-label="الملخص الأكاديمي">
      <div class="hero-card__glow hero-card__glow--blue" aria-hidden="true"></div>
      <div class="hero-card__glow hero-card__glow--green" aria-hidden="true"></div>

      <div class="hero-card__inner">
        <div class="hero-card__info">
          <div class="hero-card__top-tags">
            <span class="hero-card__term">{{ student().termLabel }}</span>
            <span class="hero-card__live">
              <i class="hero-card__live-dot"></i>
              <span>{{ student().attendanceSummary }}</span>
            </span>
          </div>

          <div class="hero-card__headline">
            <span class="hero-card__grade-word">{{ student().performanceLabel }}</span>
            <span class="hero-card__sub-tag">المعدل العام</span>
          </div>

          <p class="hero-card__status">{{ student().statusLine }}</p>
        </div>

        <app-progress-ring
          [value]="student().average"
          [size]="70"
          [strokeWidth]="5.5"
          [numberSize]="17"
          trackColor="rgba(255, 255, 255, 0.14)"
          progressColor="#83C91D"
          textColor="#FFFFFF"
        />
      </div>
    </section>
  `,
  styleUrl: './academic-hero.component.scss',
})
export class AcademicHeroComponent {
  readonly student = input.required<StudentProfile>();
}
