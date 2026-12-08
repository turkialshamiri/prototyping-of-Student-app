import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { StudentStateService } from '../../core/services/student-state.service';
import { AuthRoleService } from '../../core/services/auth-role.service';
import { IconComponent } from '../../shared/ui/icon/icon.component';
import { StatusBadgeComponent } from '../../shared/ui/status-badge/status-badge.component';

@Component({
  selector: 'app-settings-page',
  standalone: true,
  imports: [RouterLink, FormsModule, IconComponent, StatusBadgeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './settings-page.component.html',
  styleUrl: './settings-page.component.scss',
})
export class SettingsPageComponent {
  private readonly state = inject(StudentStateService);
  private readonly auth = inject(AuthRoleService);
  private readonly router = inject(Router);

  protected readonly schoolInfo = this.state.schoolInfo;
  protected readonly contact = this.state.schoolContact;
  protected readonly family = this.state.familyAccount;
  protected readonly canSwitchChildren = this.auth.canSwitchChildren;

  protected readonly notifGrades = signal(true);
  protected readonly notifHomework = signal(true);
  protected readonly notifAttendance = signal(true);
  protected readonly privacyHideScores = signal(false);

  protected readonly activeSheet = signal<'password' | 'about' | 'logout' | null>(null);
  protected readonly passwordSaved = signal(false);

  protected openPasswordSheet(): void {
    this.passwordSaved.set(false);
    this.activeSheet.set('password');
  }

  protected savePassword(): void {
    this.passwordSaved.set(true);
  }

  protected confirmLogout(): void {
    this.activeSheet.set(null);
    void this.router.navigate(['/login']);
  }
}
