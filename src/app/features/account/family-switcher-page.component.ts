import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { StudentStateService } from '../../core/services/student-state.service';
import { IconComponent } from '../../shared/ui/icon/icon.component';
import { StatusBadgeComponent } from '../../shared/ui/status-badge/status-badge.component';

@Component({
  selector: 'app-family-switcher-page',
  standalone: true,
  imports: [RouterLink, IconComponent, StatusBadgeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="ds-page animate-enter">
      <!-- Dedicated Parent Family Header -->
      <header class="ds-sticky-bar">
        <div class="ds-sticky-bar__copy">
          <h1 class="ds-sticky-bar__title">لوحة ولي الأمر</h1>
          <span class="ds-sticky-bar__sub">{{ family.guardianName }}</span>
        </div>

        <app-status-badge label="حساب ولي الأمر" tone="info" [dot]="true" [compact]="true" />

        <a routerLink="/login" class="ds-sticky-bar__back" aria-label="تبديل الحساب" title="شاشة الدخول">
          <app-icon name="log-out" [size]="16" [strokeWidth]="2" />
        </a>
      </header>

      <div class="ds-page__body">
        <!-- Family Account Overview Hero -->
        <section class="fam-hero" aria-label="ملخص حساب الأسرة">
          <div class="fam-hero__top">
            <span class="fam-hero__icon">
              <app-icon name="users" [size]="22" [strokeWidth]="1.9" />
            </span>
            <div class="fam-hero__copy">
              <span class="fam-hero__code tnum">{{ family.accountCode }} • {{ students().length }} أبناء</span>
              <h2 class="fam-hero__name">{{ family.guardianName }}</h2>
              <span class="fam-hero__meta">{{ family.city }}</span>
            </div>
          </div>

          <div class="fam-hero__note">
            <app-icon name="shield-check" [size]="14" />
            <span>وضع المتابعة الأبوية: متابعة كاملة للأداء والحضور والواجبات</span>
          </div>
        </section>

        <div class="sec-row">
          <h3 class="sec-heading">الأبناء المسجّلون</h3>
          <span class="sec-hint">اختر طالباً لعرض ملفه</span>
        </div>

        <!-- Rich Child Selector Cards -->
        <div class="children-stack">
          @for (child of students(); track child.id) {
            <article
              class="ds-card child-card"
              [class.child-card--selected]="child.id === activeStudent().id"
            >
              <div class="child-card__top">
                <span
                  class="ds-avatar child-card__avatar"
                  [class.ds-avatar--blue]="child.avatarTheme === 'blue'"
                  [class.ds-avatar--green]="child.avatarTheme === 'green'"
                >
                  {{ child.initials }}
                </span>

                <div class="child-card__info">
                  <h4 class="child-card__name">{{ child.name }}</h4>
                  <span class="child-card__grade">{{ child.gradeLabel }}</span>
                </div>

                <app-status-badge
                  [label]="child.performanceLabel"
                  tone="success"
                  [dot]="true"
                  [compact]="true"
                />
              </div>

              <p class="child-card__summary">{{ child.statusLine }}</p>

              <div class="child-card__metrics">
                <span class="metric-chip tnum">المعدل <strong>{{ child.average }}%</strong></span>
                <span class="metric-chip tnum">الحضور <strong>{{ child.stats[0].value }}</strong></span>
                <span class="metric-chip tnum">واجبات <strong>{{ child.stats[2].value }}</strong></span>
              </div>

              <button
                type="button"
                class="ds-btn ds-btn--sm ds-btn--full child-card__btn"
                [class.ds-btn--primary]="child.id === activeStudent().id"
                [class.ds-btn--secondary]="child.id !== activeStudent().id"
                (click)="openChildProfile(child.id)"
              >
                <span>متابعة ملف {{ child.firstName }}</span>
                <app-icon name="chevron-left" [size]="15" [strokeWidth]="2.2" />
              </button>
            </article>
          }
        </div>
      </div>
    </div>
  `,
  styleUrl: './family-switcher-page.component.scss',
})
export class FamilySwitcherPageComponent {
  private readonly state = inject(StudentStateService);
  private readonly router = inject(Router);

  protected readonly family = this.state.familyAccount;
  protected readonly students = this.state.accessibleChildren;
  protected readonly activeStudent = this.state.activeStudent;

  protected openChildProfile(childId: string): void {
    this.state.selectStudent(childId);
    void this.router.navigate(['/home']);
  }
}
