import { ChangeDetectionStrategy, Component, OnDestroy, OnInit, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { StudentStateService } from '../../core/services/student-state.service';

@Component({
  selector: 'app-splash-page',
  standalone: true,
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="splash">
      <div class="splash__glow splash__glow--top" aria-hidden="true"></div>
      <div class="splash__glow splash__glow--bottom" aria-hidden="true"></div>

      <div class="splash__center">
        <div class="splash__medallion">
          <img
            [src]="schoolInfo.logoPath"
            [alt]="schoolInfo.name"
            class="splash__logo"
          />
        </div>

        <h1 class="splash__title">{{ schoolInfo.name }}</h1>
        <p class="splash__tagline">تعليمك ومستقبلك أقرب إليك</p>
      </div>

      <div class="splash__foot">
        <div class="splash__bar" aria-hidden="true">
          <span class="splash__bar-fill"></span>
        </div>
        <a routerLink="/login" class="splash__skip">المتابعة لتسجيل الدخول</a>
      </div>
    </div>
  `,
  styleUrl: './splash-page.component.scss',
})
export class SplashPageComponent implements OnInit, OnDestroy {
  private readonly router = inject(Router);
  private readonly state = inject(StudentStateService);

  protected readonly schoolInfo = this.state.schoolInfo;
  private timerId: ReturnType<typeof setTimeout> | null = null;

  ngOnInit(): void {
    this.timerId = setTimeout(() => {
      void this.router.navigate(['/login']);
    }, 2600);
  }

  ngOnDestroy(): void {
    if (this.timerId) {
      clearTimeout(this.timerId);
    }
  }
}
