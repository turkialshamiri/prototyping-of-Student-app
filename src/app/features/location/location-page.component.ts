import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StudentStateService } from '../../core/services/student-state.service';
import { IconComponent } from '../../shared/ui/icon/icon.component';
import { StatusBadgeComponent } from '../../shared/ui/status-badge/status-badge.component';

@Component({
  selector: 'app-location-page',
  standalone: true,
  imports: [RouterLink, IconComponent, StatusBadgeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="ds-page animate-enter">
      <!-- Sticky Top Bar -->
      <header class="ds-sticky-bar">
        <a routerLink="/attendance" class="ds-sticky-bar__back" aria-label="العودة للحضور">
          <app-icon name="arrow-right" [size]="18" [strokeWidth]="2" />
        </a>
        <div class="ds-sticky-bar__copy">
          <h1 class="ds-sticky-bar__title">موقع الطالب</h1>
          <span class="ds-sticky-bar__sub">{{ student().name }} • {{ student().shortGrade }}</span>
        </div>
        <app-status-badge
          [label]="sharingEnabled() ? 'داخل المدرسة' : 'مشاركة متوقفة'"
          [tone]="sharingEnabled() ? 'success' : 'neutral'"
          [dot]="true"
          [pulse]="sharingEnabled() && mode() === 'current'"
          [compact]="true"
        />
      </header>

      <div class="ds-page__body">
        <!-- Clear Mode Distinction: Current vs Last-Known Location -->
        <div class="ds-tabs" role="tablist" aria-label="حالة عرض الموقع">
          <button
            type="button"
            role="tab"
            class="ds-tabs__btn"
            [class.ds-tabs__btn--active]="mode() === 'current'"
            (click)="mode.set('current')"
          >
            الموقع الحالي
          </button>
          <button
            type="button"
            role="tab"
            class="ds-tabs__btn"
            [class.ds-tabs__btn--active]="mode() === 'last_known'"
            (click)="mode.set('last_known')"
          >
            آخر موقع معروف
          </button>
        </div>

        <!-- Realistic Simulated Campus Map -->
        <section class="ds-card map-card" aria-label="خريطة الحرم المدرسي التوضيحية">
          <div class="map-stage">
            <svg viewBox="0 0 340 230" class="campus-svg" role="img" aria-label="خريطة نطاق مدارس أنوار المعرفة الحديثة">
              <!-- Soft Cartographic Base & Roads -->
              <rect width="340" height="230" fill="#EEF4FB" />
              <path d="M 0 198 L 340 198" stroke="#FFFFFF" stroke-width="14" />
              <path d="M 304 0 L 304 230" stroke="#FFFFFF" stroke-width="11" />
              <path d="M 0 198 L 340 198" stroke="#D8E5F5" stroke-width="1" stroke-dasharray="6 5" />

              <!-- Surrounding Blocks -->
              <rect x="12" y="14" width="52" height="34" rx="6" fill="#E3EDF9" />
              <rect x="242" y="14" width="46" height="28" rx="6" fill="#E3EDF9" />

              <!-- School Geofence Boundary -->
              <rect
                x="34"
                y="34"
                width="246"
                height="156"
                rx="20"
                fill="#F7FBF1"
                fill-opacity="0.88"
                stroke="#83C91D"
                stroke-width="2"
                stroke-dasharray="6 4"
              />
              <text x="157" y="50" text-anchor="middle" fill="#4D800B" font-size="9.5" font-weight="700">
                نطاق الحرم المدرسي المعتمد — مدارس أنوار المعرفة الحديثة
              </text>

              <!-- Campus Buildings -->
              <rect x="118" y="64" width="114" height="66" rx="10" fill="#DDEAF9" stroke="#1267BD" stroke-width="1.4" />
              <text x="175" y="92" text-anchor="middle" fill="#063B83" font-size="10" font-weight="700">المبنى الدراسي</text>
              <text x="175" y="106" text-anchor="middle" fill="#3988D9" font-size="8.5">الطابق الثاني</text>

              <!-- Science Lab -->
              <rect x="48" y="66" width="58" height="44" rx="8" fill="#E9F2FC" stroke="#9EC2EA" stroke-width="1.2" />
              <text x="77" y="91" text-anchor="middle" fill="#172B45" font-size="8.5" font-weight="600">المختبرات</text>

              <!-- Sports Field -->
              <rect x="48" y="122" width="84" height="54" rx="9" fill="#E4F4CC" stroke="#9FD44F" stroke-width="1.2" />
              <text x="90" y="152" text-anchor="middle" fill="#4D800B" font-size="8.5" font-weight="600">الملعب الرياضي</text>

              <!-- Main Gate -->
              <rect x="228" y="176" width="52" height="16" rx="5" fill="#063B83" />
              <text x="254" y="187" text-anchor="middle" fill="#FFFFFF" font-size="7.8" font-weight="700">البوابة الرئيسية</text>

              <!-- School Center Pin -->
              <circle cx="150" cy="74" r="4.5" fill="#063B83" stroke="#FFFFFF" stroke-width="1.5" />

              <!-- Simulated Student Marker -->
              @if (sharingEnabled()) {
                <g [attr.transform]="'translate(' + snapshot().markerX + ',' + snapshot().markerY + ')'">
                  @if (mode() === 'current') {
                    <circle r="18" fill="#1267BD" fill-opacity="0.16" />
                    <circle r="11" fill="#1267BD" stroke="#FFFFFF" stroke-width="2.5" />
                    <text y="3.5" text-anchor="middle" fill="#FFFFFF" font-size="9" font-weight="700">
                      {{ student().initials }}
                    </text>
                  } @else {
                    <circle r="15" fill="#F59E0B" fill-opacity="0.2" />
                    <circle r="10" fill="#D97706" stroke="#FFFFFF" stroke-width="2.5" />
                    <text y="3.5" text-anchor="middle" fill="#FFFFFF" font-size="8.5" font-weight="700">
                      {{ student().initials }}
                    </text>
                  }
                </g>
              }
            </svg>

            <span class="map-pill" [class.map-pill--last]="mode() === 'last_known'">
              <app-icon [name]="mode() === 'current' ? 'radio' : 'clock'" [size]="12" [strokeWidth]="2.2" />
              <span>{{ mode() === 'current' ? 'موقع حالي داخل الحرم' : 'سجل آخر موقع معروف' }}</span>
            </span>
          </div>

          <!-- Location Details Card Body -->
          <div class="map-details">
            <div class="map-details__row">
              <div>
                <h2 class="map-details__zone">{{ snapshot().zoneName }}</h2>
                <span class="map-details__sub">{{ snapshot().buildingDetail }}</span>
              </div>
              <app-status-badge
                [label]="mode() === 'current' ? 'محدّث الآن' : 'تاريخي'"
                [tone]="mode() === 'current' ? 'success' : 'warning'"
                [compact]="true"
              />
            </div>

            <div class="map-details__meta">
              <span>
                <app-icon name="clock" [size]="12" />
                <span>آخر تحديث: {{ snapshot().updatedAt }}</span>
              </span>
              <span>
                <app-icon name="map-pin" [size]="12" />
                <span>{{ snapshot().accuracyNote }}</span>
              </span>
            </div>
          </div>
        </section>

        <!-- Trustworthy School-Only Privacy & Authorization Card -->
        <section class="ds-card trust-card" aria-label="سياسة خصوصية الموقع">
          <div class="trust-card__head">
            <span class="trust-card__shield">
              <app-icon name="shield-check" [size]="19" [strokeWidth]="2" />
            </span>
            <div class="trust-card__copy">
              <h3 class="trust-card__title">حماية الخصوصية ونطاق المدرسة فقط</h3>
              <p class="trust-card__text">
                تقتصر مشاركة الموقع على حدود الحرم المدرسي وخلال ساعات الدوام الرسمي فقط، وتعمل بتفويض معتمد من ولي الأمر وإدارة المدرسة.
              </p>
            </div>
          </div>

          <div class="trust-card__toggle-row">
            <div class="trust-card__state">
              <strong>حالة مشاركة الموقع</strong>
              <span>{{ sharingEnabled() ? 'مفعّلة داخل المدرسة فقط (محاكاة)' : 'متوقفة مؤقتاً' }}</span>
            </div>
            <button
              type="button"
              class="switch-btn"
              [class.switch-btn--on]="sharingEnabled()"
              [attr.aria-pressed]="sharingEnabled()"
              (click)="sharingEnabled.set(!sharingEnabled())"
            >
              <span class="switch-btn__thumb"></span>
            </button>
          </div>
        </section>
      </div>
    </div>
  `,
  styleUrl: './location-page.component.scss',
})
export class LocationPageComponent {
  private readonly state = inject(StudentStateService);

  protected readonly student = this.state.activeStudent;
  protected readonly mode = signal<'current' | 'last_known'>('current');
  protected readonly sharingEnabled = signal(true);

  protected readonly snapshot = computed(() => this.state.locationSnapshots[this.mode()]);
}
