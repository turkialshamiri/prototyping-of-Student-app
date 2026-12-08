import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { GradeAssessment } from '../../../core/models/dashboard.models';
import { SectionHeaderComponent } from '../../../shared/ui/section-header/section-header.component';

@Component({
  selector: 'app-recent-grades',
  standalone: true,
  imports: [SectionHeaderComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section aria-label="أحدث الدرجات">
      <app-section-header
        title="أحدث الدرجات"
        actionLabel="السجل"
        actionRoute="/grades"
      />

      <div class="grades-grid">
        @for (item of grades(); track item.id) {
          <div class="ds-card grade-tile">
            <div class="grade-tile__top">
              <span class="grade-tile__subject">{{ item.subject }}</span>
              <span class="grade-tile__score tnum">
                <strong>{{ item.score }}</strong>/{{ item.maxScore }}
              </span>
            </div>
            <span class="grade-tile__name">{{ item.assessmentName }}</span>
            <div class="ds-progress grade-tile__bar" aria-hidden="true">
              <div
                class="ds-progress__fill"
                [class.ds-progress__fill--success]="item.tone === 'success'"
                [style.width.%]="percent(item)"
              ></div>
            </div>
          </div>
        }
      </div>
    </section>
  `,
  styleUrl: './recent-grades.component.scss',
})
export class RecentGradesComponent {
  readonly grades = input.required<GradeAssessment[]>();

  protected percent(item: GradeAssessment): number {
    return Math.round((item.score / item.maxScore) * 100);
  }
}
