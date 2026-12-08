import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { StudentStateService } from '../../core/services/student-state.service';
import { HomeworkStatus } from '../../core/models/dashboard.models';
import { IconComponent } from '../../shared/ui/icon/icon.component';
import { BadgeTone, StatusBadgeComponent } from '../../shared/ui/status-badge/status-badge.component';
import { ProgressRingComponent } from '../../shared/ui/progress-ring/progress-ring.component';
import { MiniChartComponent } from '../../shared/ui/mini-chart/mini-chart.component';

@Component({
  selector: 'app-subject-detail',
  standalone: true,
  imports: [
    RouterLink,
    IconComponent,
    StatusBadgeComponent,
    ProgressRingComponent,
    MiniChartComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './subject-detail.component.html',
  styleUrl: './subject-detail.component.scss',
})
export class SubjectDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly state = inject(StudentStateService);

  private readonly subjectId = toSignal(
    this.route.paramMap.pipe(map((p) => p.get('id') ?? 'math')),
    { initialValue: 'math' }
  );

  protected readonly activeTab = signal<'assessments' | 'homework' | 'feedback'>('assessments');

  protected readonly subject = computed(() => {
    const id = this.subjectId();
    return this.state.getSubjectById(id) ?? this.state.subjects()[0];
  });

  protected readonly recentAssessments = computed(() =>
    this.state.getAssessmentsBySubject(this.subject().id)
  );

  protected readonly relatedHomework = computed(() => {
    this.state.students();
    return this.state.getHomeworkBySubject(this.subject().id);
  });

  protected hwTone(status: HomeworkStatus): BadgeTone {
    switch (status) {
      case 'overdue':
        return 'danger';
      case 'pending':
        return 'warning';
      case 'upcoming':
        return 'info';
      case 'submitted':
        return 'success';
    }
  }
}
