import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterOutlet } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map, startWith } from 'rxjs';
import { BottomNavComponent } from '../bottom-nav/bottom-nav.component';
import { StudentStateService } from '../../core/services/student-state.service';
import { AuthRoleService } from '../../core/services/auth-role.service';
import { StatusBadgeComponent } from '../../shared/ui/status-badge/status-badge.component';

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [RouterOutlet, RouterLink, BottomNavComponent, StatusBadgeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="preview-stage">
      <!-- Subtle desktop-only brand presentation panel -->
      <aside class="brand-aside" aria-label="هوية التطبيق">
        <div class="brand-aside__logo-wrap">
          <img
            [src]="schoolInfo.logoPath"
            [alt]="schoolInfo.name"
            class="brand-aside__logo"
          />
        </div>

        <div class="brand-aside__meta">
          <app-status-badge [label]="roleLabel()" [tone]="isParent() ? 'success' : 'info'" [dot]="true" />
          <h1 class="brand-aside__title">{{ schoolInfo.name }}</h1>
          <p class="brand-aside__desc">
            {{ schoolInfo.portalName }} — تجربة عربية متكاملة تجمع الطالب وولي الأمر لمتابعة التحصيل
            الدراسي، الحضور، الأنشطة، والتواصل المدرسي بسلاسة.
          </p>
        </div>

        <div class="brand-aside__palette" aria-label="الألوان الرسمية للهوية">
          <span class="palette-dot" style="background: #063B83" title="الأزرق الملكي #063B83"></span>
          <span class="palette-dot" style="background: #1267BD" title="الأزرق الأساسي #1267BD"></span>
          <span class="palette-dot" style="background: #3988D9" title="الأزرق الثانوي #3988D9"></span>
          <span class="palette-dot" style="background: #83C91D" title="الأخضر الليموني #83C91D"></span>
        </div>

        <!-- Subtle stakeholder quick demo links on wide desktop -->
        <div class="brand-aside__demo" aria-label="معاينة سريعة">
          <a routerLink="/splash" class="demo-pill">شاشة البداية</a>
          <a routerLink="/login" class="demo-pill">تسجيل الدخول</a>
          <a routerLink="/home" class="demo-pill">الرئيسية</a>
          @if (isParent()) {
            <a routerLink="/family" class="demo-pill">الأبناء</a>
          }
        </div>
      </aside>

      <!-- Mobile Application Viewport / Frame -->
      <div class="device-frame">
        <!-- Minimal native status bar shown on desktop preview -->
        <div class="device-statusbar" aria-hidden="true">
          <span class="device-statusbar__time tnum">09:12</span>
          <span class="device-statusbar__notch"></span>
          <div class="device-statusbar__indicators">
            <span class="signal-bars">
              <i></i><i></i><i></i><i></i>
            </span>
            <span class="battery">
              <span class="battery__level"></span>
            </span>
          </div>
        </div>

        <main class="app-viewport" id="app-scroll-container">
          <router-outlet />
        </main>

        @if (!hideBottomNav()) {
          <app-bottom-nav />
        }
      </div>
    </div>
  `,
  styleUrl: './app-shell.component.scss',
})
export class AppShellComponent {
  private readonly state = inject(StudentStateService);
  private readonly auth = inject(AuthRoleService);
  private readonly router = inject(Router);

  protected readonly schoolInfo = this.state.schoolInfo;
  protected readonly roleLabel = this.auth.roleLabel;
  protected readonly isParent = this.auth.isParent;

  private readonly currentUrl = toSignal(
    this.router.events.pipe(
      filter((e): e is NavigationEnd => e instanceof NavigationEnd),
      map((e) => e.urlAfterRedirects),
      startWith(this.router.url)
    ),
    { initialValue: this.router.url }
  );

  protected readonly hideBottomNav = computed(() => {
    const url = this.currentUrl();
    return url === '' || url === '/' || url.startsWith('/splash') || url.startsWith('/login');
  });
}
