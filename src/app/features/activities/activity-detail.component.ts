import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { StudentStateService } from '../../core/services/student-state.service';
import { AuthRoleService } from '../../core/services/auth-role.service';
import { ActivityParticipation } from '../../core/models/school-life.models';
import { IconComponent } from '../../shared/ui/icon/icon.component';
import { BadgeTone, StatusBadgeComponent } from '../../shared/ui/status-badge/status-badge.component';

@Component({
  selector: 'app-activity-detail',
  standalone: true,
  imports: [RouterLink, IconComponent, StatusBadgeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="ds-page animate-enter">
      <header class="ds-sticky-bar">
        <a routerLink="/activities" class="ds-sticky-bar__back" aria-label="العودة للأنشطة">
          <app-icon name="arrow-right" [size]="18" [strokeWidth]="2" />
        </a>
        <div class="ds-sticky-bar__copy">
          <h1 class="ds-sticky-bar__title">تفاصيل النشاط</h1>
          <span class="ds-sticky-bar__sub">{{ activity().categoryLabel }}</span>
        </div>
        <app-status-badge
          [label]="activity().participationLabel"
          [tone]="statusTone(activity().participation)"
          [dot]="true"
          [compact]="true"
        />
      </header>

      <div class="ds-page__body">
        <!-- Large Visual Cover Header -->
        <section class="act-cover" [class]="'act-cover act-cover--' + activity().theme">
          <div class="act-cover__ring" aria-hidden="true"></div>
          <span class="act-cover__badge">{{ activity().categoryLabel }}</span>
          <div class="act-cover__icon">
            <app-icon [name]="activity().icon" [size]="30" [strokeWidth]="1.85" />
          </div>
          <h2 class="act-cover__title">{{ activity().title }}</h2>
          <span class="act-cover__seats">{{ activity().seatsLabel }}</span>
        </section>

        <!-- Organized Info Grid -->
        <div class="info-grid">
          <div class="ds-card info-tile">
            <app-icon name="calendar" [size]="15" class="info-tile__icon" />
            <span class="info-tile__lbl">التاريخ</span>
            <strong class="info-tile__val">{{ activity().date }}</strong>
          </div>
          <div class="ds-card info-tile">
            <app-icon name="clock" [size]="15" class="info-tile__icon" />
            <span class="info-tile__lbl">الوقت</span>
            <strong class="info-tile__val">{{ activity().time }}</strong>
          </div>
          <div class="ds-card info-tile">
            <app-icon name="map-pin" [size]="15" class="info-tile__icon" />
            <span class="info-tile__lbl">المكان</span>
            <strong class="info-tile__val">{{ activity().location }}</strong>
          </div>
          <div class="ds-card info-tile">
            <app-icon name="user" [size]="15" class="info-tile__icon" />
            <span class="info-tile__lbl">المشرف</span>
            <strong class="info-tile__val">{{ activity().supervisor }}</strong>
          </div>
        </div>

        <!-- Description & Highlights -->
        <section class="ds-card detail-card">
          <h3 class="detail-card__title">عن النشاط</h3>
          <p class="detail-card__text">{{ activity().fullDesc }}</p>

          <h4 class="detail-card__sub">أبرز المميزات والتفاصيل</h4>
          <ul class="detail-card__list">
            @for (hl of activity().highlights; track hl) {
              <li>
                <app-icon name="check-circle" [size]="14" class="detail-card__check" />
                <span>{{ hl }}</span>
              </li>
            }
          </ul>
        </section>

        <!-- Participation Action (Student Only) -->
        @if (isStudent() && activity().participation !== 'completed') {
          <button
            type="button"
            class="ds-btn ds-btn--full"
            [class.ds-btn--primary]="activity().participation === 'open'"
            [class.ds-btn--secondary]="activity().participation === 'registered'"
            (click)="toggleRegistration()"
          >
            @if (activity().participation === 'open') {
              <app-icon name="check" [size]="16" [strokeWidth]="2.2" />
              <span>تسجيل مشاركة الطالب</span>
            } @else {
              <app-icon name="check-circle" [size]="16" [strokeWidth]="2.1" />
              <span>الطالب مسجّل في النشاط (إلغاء)</span>
            }
          </button>
        }
      </div>
    </div>
  `,
  styleUrl: './activity-detail.component.scss',
})
export class ActivityDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly state = inject(StudentStateService);
  private readonly auth = inject(AuthRoleService);

  protected readonly isStudent = this.auth.isStudent;

  private readonly id = toSignal(
    this.route.paramMap.pipe(map((p) => p.get('id') ?? 'act-1')),
    { initialValue: 'act-1' }
  );

  protected readonly activity = computed(() => {
    this.state.detailedActivities();
    return this.state.getActivityById(this.id()) ?? this.state.detailedActivities()[0];
  });

  protected statusTone(p: ActivityParticipation): BadgeTone {
    switch (p) {
      case 'registered':
        return 'success';
      case 'open':
        return 'info';
      case 'completed':
        return 'neutral';
    }
  }

  protected toggleRegistration(): void {
    this.state.toggleActivityRegistration(this.activity().id);
  }
}
