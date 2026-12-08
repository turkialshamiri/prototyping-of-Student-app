import { Routes } from '@angular/router';
import { AppShellComponent } from './layout/app-shell/app-shell.component';
import { HomeDashboardComponent } from './features/home/home-dashboard.component';
import { parentOnlyGuard } from './core/guards/parent-only.guard';

export const routes: Routes = [
  {
    path: '',
    component: AppShellComponent,
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'login',
      },
      {
        path: 'splash',
        loadComponent: () =>
          import('./features/auth/splash-page.component').then((m) => m.SplashPageComponent),
        title: 'مدارس أنوار المعرفة الحديثة',
      },
      {
        path: 'login',
        loadComponent: () =>
          import('./features/auth/login-page.component').then((m) => m.LoginPageComponent),
        title: 'تسجيل الدخول | مدارس أنوار المعرفة الحديثة',
      },
      {
        path: 'home',
        component: HomeDashboardComponent,
        title: 'الرئيسية | مدارس أنوار المعرفة الحديثة',
      },
      {
        path: 'timetable',
        loadComponent: () =>
          import('./features/timetable/timetable-page.component').then(
            (m) => m.TimetablePageComponent
          ),
        title: 'الجدول الدراسي | مدارس أنوار المعرفة الحديثة',
      },
      {
        path: 'subjects',
        loadComponent: () =>
          import('./features/subjects/subjects-page.component').then(
            (m) => m.SubjectsPageComponent
          ),
        title: 'المواد الدراسية | مدارس أنوار المعرفة الحديثة',
      },
      {
        path: 'subjects/:id',
        loadComponent: () =>
          import('./features/subjects/subject-detail.component').then(
            (m) => m.SubjectDetailComponent
          ),
        title: 'تفاصيل المادة | مدارس أنوار المعرفة الحديثة',
      },
      {
        path: 'grades',
        loadComponent: () =>
          import('./features/grades/grades-page.component').then((m) => m.GradesPageComponent),
        title: 'الدرجات والنتائج | مدارس أنوار المعرفة الحديثة',
      },
      {
        path: 'grades/assessments',
        loadComponent: () =>
          import('./features/grades/grade-details-page.component').then(
            (m) => m.GradeDetailsPageComponent
          ),
        title: 'تفاصيل التقييمات | مدارس أنوار المعرفة الحديثة',
      },
      {
        path: 'homework',
        loadComponent: () =>
          import('./features/homework/homework-list-page.component').then(
            (m) => m.HomeworkListPageComponent
          ),
        title: 'الواجبات | مدارس أنوار المعرفة الحديثة',
      },
      {
        path: 'homework/:id',
        loadComponent: () =>
          import('./features/homework/homework-detail.component').then(
            (m) => m.HomeworkDetailComponent
          ),
        title: 'تفاصيل الواجب | مدارس أنوار المعرفة الحديثة',
      },
      {
        path: 'attendance',
        loadComponent: () =>
          import('./features/attendance/attendance-page.component').then(
            (m) => m.AttendancePageComponent
          ),
        title: 'الحضور والغياب | مدارس أنوار المعرفة الحديثة',
      },
      {
        path: 'activities',
        loadComponent: () =>
          import('./features/activities/activities-page.component').then(
            (m) => m.ActivitiesPageComponent
          ),
        title: 'الأنشطة والمسابقات | مدارس أنوار المعرفة الحديثة',
      },
      {
        path: 'activities/:id',
        loadComponent: () =>
          import('./features/activities/activity-detail.component').then(
            (m) => m.ActivityDetailComponent
          ),
        title: 'تفاصيل النشاط | مدارس أنوار المعرفة الحديثة',
      },
      {
        path: 'achievements',
        loadComponent: () =>
          import('./features/achievements/achievements-page.component').then(
            (m) => m.AchievementsPageComponent
          ),
        title: 'إنجازاتي | مدارس أنوار المعرفة الحديثة',
      },
      {
        path: 'location',
        loadComponent: () =>
          import('./features/location/location-page.component').then(
            (m) => m.LocationPageComponent
          ),
        title: 'موقع الطالب | مدارس أنوار المعرفة الحديثة',
      },
      {
        path: 'notifications',
        loadComponent: () =>
          import('./features/notifications/notifications-page.component').then(
            (m) => m.NotificationsPageComponent
          ),
        title: 'مركز الإشعارات | مدارس أنوار المعرفة الحديثة',
      },
      {
        path: 'announcements',
        loadComponent: () =>
          import('./features/announcements/announcements-page.component').then(
            (m) => m.AnnouncementsPageComponent
          ),
        title: 'إعلانات المدرسة | مدارس أنوار المعرفة الحديثة',
      },
      {
        path: 'announcements/:id',
        loadComponent: () =>
          import('./features/announcements/announcement-detail.component').then(
            (m) => m.AnnouncementDetailComponent
          ),
        title: 'تفاصيل الإعلان | مدارس أنوار المعرفة الحديثة',
      },
      {
        path: 'profile',
        loadComponent: () =>
          import('./features/account/profile-page.component').then(
            (m) => m.ProfilePageComponent
          ),
        title: 'الملف الشخصي | مدارس أنوار المعرفة الحديثة',
      },
      {
        path: 'family',
        canActivate: [parentOnlyGuard],
        loadComponent: () =>
          import('./features/account/family-switcher-page.component').then(
            (m) => m.FamilySwitcherPageComponent
          ),
        title: 'لوحة ولي الأمر والأبناء | مدارس أنوار المعرفة الحديثة',
      },
      {
        path: 'support',
        loadComponent: () =>
          import('./features/support/support-page.component').then(
            (m) => m.SupportPageComponent
          ),
        title: 'الدعم الفني والتواصل | مدارس أنوار المعرفة الحديثة',
      },
      {
        path: 'support/:id',
        loadComponent: () =>
          import('./features/support/ticket-detail.component').then(
            (m) => m.TicketDetailComponent
          ),
        title: 'تفاصيل الطلب | مدارس أنوار المعرفة الحديثة',
      },
      {
        path: 'settings',
        loadComponent: () =>
          import('./features/account/settings-page.component').then(
            (m) => m.SettingsPageComponent
          ),
        title: 'الإعدادات | مدارس أنوار المعرفة الحديثة',
      },
    ],
  },
  {
    path: '**',
    redirectTo: 'home',
  },
];
