import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { StudentStateService } from '../../core/services/student-state.service';
import { AuthRoleService } from '../../core/services/auth-role.service';
import { SchoolAnnouncement } from '../../core/models/dashboard.models';
import { DashboardHeaderComponent } from './components/dashboard-header.component';
import { AcademicHeroComponent } from './components/academic-hero.component';
import { QuickStatsGridComponent } from './components/quick-stats-grid.component';
import { MyServicesGridComponent } from './components/my-services-grid.component';
import { PendingHomeworkComponent } from './components/pending-homework.component';
import { RecentGradesComponent } from './components/recent-grades.component';
import { SchoolAnnouncementsComponent } from './components/school-announcements.component';
import { UpcomingActivitiesComponent } from './components/upcoming-activities.component';
import { IconComponent } from '../../shared/ui/icon/icon.component';
import { StatusBadgeComponent } from '../../shared/ui/status-badge/status-badge.component';

@Component({
  selector: 'app-home-dashboard',
  standalone: true,
  imports: [
    RouterLink,
    DashboardHeaderComponent,
    AcademicHeroComponent,
    QuickStatsGridComponent,
    MyServicesGridComponent,
    PendingHomeworkComponent,
    RecentGradesComponent,
    SchoolAnnouncementsComponent,
    UpcomingActivitiesComponent,
    IconComponent,
    StatusBadgeComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './home-dashboard.component.html',
  styleUrl: './home-dashboard.component.scss',
})
export class HomeDashboardComponent {
  private readonly state = inject(StudentStateService);
  private readonly auth = inject(AuthRoleService);
  private readonly router = inject(Router);

  protected readonly schoolInfo = this.state.schoolInfo;
  protected readonly students = this.state.accessibleChildren;
  protected readonly student = this.state.activeStudent;
  protected readonly announcements = this.state.announcements;
  protected readonly notifications = this.state.notifications;
  protected readonly unreadCount = this.state.unreadNotificationsCount;
  protected readonly hasMultipleChildren = this.state.hasMultipleChildren;
  protected readonly isParent = this.auth.isParent;

  protected readonly showStudentSwitcher = signal(false);
  protected readonly showNotifications = signal(false);
  protected readonly activeAnnouncement = signal<SchoolAnnouncement | null>(null);

  protected openStudentSwitcher(): void {
    this.closeAllSheets();
    if (this.auth.canSwitchChildren()) {
      this.showStudentSwitcher.set(true);
    } else {
      void this.router.navigate(['/profile']);
    }
  }

  protected openNotifications(): void {
    this.closeAllSheets();
    void this.router.navigate(['/notifications']);
  }

  protected openAnnouncement(item: SchoolAnnouncement): void {
    this.closeAllSheets();
    void this.router.navigate(['/announcements', item.id]);
  }

  protected selectStudent(studentId: string): void {
    this.state.selectStudent(studentId);
    this.showStudentSwitcher.set(false);
  }

  protected markAllRead(): void {
    this.state.markAllNotificationsRead();
  }

  protected toggleActivityRegister(activityId: string): void {
    this.state.toggleActivityRegistration(activityId);
  }

  protected closeAllSheets(): void {
    this.showStudentSwitcher.set(false);
    this.showNotifications.set(false);
    this.activeAnnouncement.set(null);
  }
}
