import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { Location } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { FormsModule } from '@angular/forms';
import { StudentStateService } from '../../core/services/student-state.service';
import { AuthRoleService } from '../../core/services/auth-role.service';
import { HomeworkStatus } from '../../core/models/dashboard.models';
import { IconComponent } from '../../shared/ui/icon/icon.component';
import { BadgeTone, StatusBadgeComponent } from '../../shared/ui/status-badge/status-badge.component';

@Component({
  selector: 'app-homework-detail',
  standalone: true,
  imports: [RouterLink, FormsModule, IconComponent, StatusBadgeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './homework-detail.component.html',
  styleUrl: './homework-detail.component.scss',
})
export class HomeworkDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly location = inject(Location);
  private readonly state = inject(StudentStateService);
  private readonly auth = inject(AuthRoleService);

  protected readonly canSolveHomework = this.auth.canSolveHomework;
  protected readonly isParent = this.auth.isParent;

  private readonly homeworkId = toSignal(
    this.route.paramMap.pipe(map((p) => p.get('id') ?? '')),
    { initialValue: '' }
  );

  protected readonly homework = computed(() => {
    this.state.students();
    return this.state.getHomeworkById(this.homeworkId());
  });

  protected readonly answerText = signal('');
  protected readonly attachedImageName = signal<string | null>(null);
  protected readonly attachedDocName = signal<string | null>(null);
  protected readonly validationHint = signal<string | null>(null);

  protected goBack(): void {
    if (window.history.length > 1) {
      this.location.back();
    } else {
      void this.router.navigate(['/homework']);
    }
  }

  protected badgeTone(status: HomeworkStatus): BadgeTone {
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

  protected onImageSelected(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file) {
      this.attachedImageName.set(file.name);
      this.validationHint.set(null);
    }
  }

  protected onDocSelected(event: Event): void {
    const file = (event.target as HTMLInputElement).files?.[0];
    if (file) {
      this.attachedDocName.set(file.name);
      this.validationHint.set(null);
    }
  }

  protected simulateImage(): void {
    this.attachedImageName.set('صورة-حل-الدفتر.jpg');
    this.validationHint.set(null);
  }

  protected simulateDoc(): void {
    this.attachedDocName.set('إجابة-الواجب.pdf');
    this.validationHint.set(null);
  }

  protected submit(): void {
    if (!this.auth.canSubmitHomework()) {
      return;
    }
    const hw = this.homework();
    if (!hw) {
      return;
    }

    const answer = this.answerText().trim();
    const img = this.attachedImageName();
    const doc = this.attachedDocName();

    if (!answer && !img && !doc) {
      this.validationHint.set('يرجى كتابة الإجابة أو إضافة صورة / مستند قبل الإرسال.');
      return;
    }

    this.validationHint.set(null);
    this.state.submitHomework(hw.id, answer, img ?? undefined, doc ?? undefined);
  }
}
