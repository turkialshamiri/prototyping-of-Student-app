import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StudentStateService } from '../../core/services/student-state.service';
import { IconComponent } from '../../shared/ui/icon/icon.component';
import { StatusBadgeComponent } from '../../shared/ui/status-badge/status-badge.component';
import { ProgressRingComponent } from '../../shared/ui/progress-ring/progress-ring.component';
import { MiniChartComponent } from '../../shared/ui/mini-chart/mini-chart.component';
import { SectionHeaderComponent } from '../../shared/ui/section-header/section-header.component';

@Component({
  selector: 'app-grades-page',
  standalone: true,
  imports: [
    RouterLink,
    IconComponent,
    StatusBadgeComponent,
    ProgressRingComponent,
    MiniChartComponent,
    SectionHeaderComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './grades-page.component.html',
  styleUrl: './grades-page.component.scss',
})
export class GradesPageComponent {
  private readonly state = inject(StudentStateService);

  protected readonly student = this.state.activeStudent;
  protected readonly subjects = this.state.subjects;
  protected readonly categories = this.state.categoryBreakdown;
  protected readonly progress = this.state.semesterProgress;

  protected readonly publishedCount = computed(
    () => this.subjects().filter((s) => s.publicationStatus === 'published').length
  );

  protected readonly pendingCount = computed(
    () => this.subjects().filter((s) => s.publicationStatus === 'pending_approval').length
  );
}
