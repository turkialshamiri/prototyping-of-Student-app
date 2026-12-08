import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { StudentStateService } from '../../core/services/student-state.service';
import { AuthRoleService } from '../../core/services/auth-role.service';
import { APP_COPYRIGHT_INFO } from '../../core/data/mock-account-data';
import { IconComponent } from '../../shared/ui/icon/icon.component';
import { StatusBadgeComponent } from '../../shared/ui/status-badge/status-badge.component';

type ProfileInfoTab = 'personal' | 'academic' | 'guardian';
type AccountSheet = 'edit' | 'password' | 'notifications' | 'privacy' | 'school' | 'app' | 'logout' | null;

@Component({
  selector: 'app-profile-page',
  standalone: true,
  imports: [RouterLink, FormsModule, IconComponent, StatusBadgeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './profile-page.component.html',
  styleUrl: './profile-page.component.scss',
})
export class ProfilePageComponent {
  private readonly state = inject(StudentStateService);
  private readonly auth = inject(AuthRoleService);
  private readonly router = inject(Router);

  protected readonly student = this.state.activeStudent;
  protected readonly profile = this.state.activeExtendedProfile;
  protected readonly schoolInfo = this.state.schoolInfo;
  protected readonly contact = this.state.schoolContact;
  protected readonly appCopyright = APP_COPYRIGHT_INFO;
  protected readonly canSwitchChildren = this.auth.canSwitchChildren;
  protected readonly roleLabel = this.auth.roleLabel;

  protected readonly infoTab = signal<ProfileInfoTab>('personal');
  protected readonly activeSheet = signal<AccountSheet>(null);
  protected readonly sheetSaved = signal(false);

  // Interactive preferences
  protected readonly notifGrades = signal(true);
  protected readonly notifHomework = signal(true);
  protected readonly notifAttendance = signal(true);
  protected readonly privacyHideScores = signal(false);
  protected readonly privacyBiometric = signal(true);

  protected openSheet(sheet: AccountSheet): void {
    this.sheetSaved.set(false);
    this.activeSheet.set(sheet);
  }

  protected saveSheet(): void {
    this.sheetSaved.set(true);
  }

  protected confirmLogout(): void {
    this.activeSheet.set(null);
    void this.router.navigate(['/login']);
  }
}
