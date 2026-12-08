import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { StudentStateService } from '../../core/services/student-state.service';
import { AssessmentCategory } from '../../core/models/academic.models';
import { IconComponent } from '../../shared/ui/icon/icon.component';
import { StatusBadgeComponent } from '../../shared/ui/status-badge/status-badge.component';

type FilterKey = 'all' | AssessmentCategory;

@Component({
  selector: 'app-grade-details-page',
  standalone: true,
  imports: [RouterLink, IconComponent, StatusBadgeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="ds-page animate-enter">
      <!-- Sticky Header -->
      <header class="ds-sticky-bar">
        <a routerLink="/grades" class="ds-sticky-bar__back" aria-label="العودة للدرجات">
          <app-icon name="arrow-right" [size]="18" [strokeWidth]="2" />
        </a>
        <div class="ds-sticky-bar__copy">
          <h1 class="ds-sticky-bar__title">تفاصيل التقييمات</h1>
          <span class="ds-sticky-bar__sub">
            {{ activeSubjectName() ? activeSubjectName() : 'جميع المواد الدراسية' }}
            • {{ filtered().length }} تقييمات
          </span>
        </div>
        @if (activeSubjectId()) {
          <button type="button" class="ds-sticky-bar__pill-link" (click)="clearSubjectFilter()">
            <span>كل المواد</span>
            <app-icon name="x" [size]="12" />
          </button>
        }
      </header>

      <div class="ds-page__body">
        <!-- Category Filter Chips -->
        <div class="ds-chip-row" role="tablist" aria-label="تصفية حسب نوع التقييم">
          @for (chip of filterChips; track chip.key) {
            <button
              type="button"
              role="tab"
              class="ds-filter-chip"
              [class.ds-filter-chip--active]="activeCategory() === chip.key"
              (click)="activeCategory.set(chip.key)"
            >
              {{ chip.label }}
            </button>
          }
        </div>

        <!-- Assessment History Cards -->
        @if (filtered().length) {
          <div class="as-list">
            @for (item of filtered(); track item.id) {
              <article
                class="ds-card as-card"
                [class.as-card--pending]="item.publicationStatus === 'pending_approval'"
              >
                <div class="as-card__top">
                  <div class="as-card__badges">
                    <a [routerLink]="['/subjects', item.subjectId]" class="as-card__subj">
                      {{ item.subjectName }}
                    </a>
                    <span class="as-card__type">{{ item.categoryLabel }}</span>
                  </div>

                  @if (item.publicationStatus === 'published') {
                    <app-status-badge label="منشور ومعتمد" tone="success" [dot]="true" [compact]="true" />
                  } @else {
                    <app-status-badge label="قيد الاعتماد" tone="warning" [dot]="true" [compact]="true" />
                  }
                </div>

                <div class="as-card__main">
                  <div class="as-card__copy">
                    <h2 class="as-card__title">{{ item.title }}</h2>
                    <span class="as-card__date">
                      <app-icon name="calendar" [size]="12" [strokeWidth]="2" />
                      <span>{{ item.date }}</span>
                    </span>
                  </div>

                  @if (item.publicationStatus === 'published' && item.earnedScore !== null) {
                    <div class="as-card__score-box">
                      <span class="as-card__score tnum">
                        <strong>{{ item.earnedScore }}</strong> / {{ item.maxScore }}
                      </span>
                      @if (item.performanceLabel) {
                        <span class="as-card__perf">{{ item.performanceLabel }}</span>
                      }
                    </div>
                  } @else {
                    <div class="as-card__pending-box">
                      <app-icon name="lock-clock" [size]="14" />
                      <span class="tnum">من {{ item.maxScore }}</span>
                    </div>
                  }
                </div>

                <!-- Teacher Feedback -->
                <div class="as-card__feedback">
                  <app-icon name="message-square" [size]="13" [strokeWidth]="2" class="as-card__fb-icon" />
                  <p class="as-card__fb-text">{{ item.teacherFeedback }}</p>
                </div>
              </article>
            }
          </div>
        } @else {
          <div class="ds-card empty-state">
            <p>لا توجد تقييمات مطابقة لهذا التصنيف حالياً.</p>
            <button type="button" class="ds-btn ds-btn--secondary ds-btn--sm" (click)="resetFilters()">
              عرض جميع التقييمات
            </button>
          </div>
        }
      </div>
    </div>
  `,
  styleUrl: './grade-details-page.component.scss',
})
export class GradeDetailsPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly state = inject(StudentStateService);

  private readonly query = toSignal(
    this.route.queryParamMap.pipe(
      map((p) => ({
        category: (p.get('category') as FilterKey | null) ?? 'all',
        subject: p.get('subject') ?? null,
      }))
    ),
    { initialValue: { category: 'all' as FilterKey, subject: null as string | null } }
  );

  protected readonly activeCategory = signal<FilterKey>('all');
  protected readonly manualSubjectClear = signal(false);

  protected readonly filterChips: { key: FilterKey; label: string }[] = [
    { key: 'all', label: 'الكل' },
    { key: 'exams', label: 'الاختبارات' },
    { key: 'homework', label: 'الواجبات' },
    { key: 'activities', label: 'الأنشطة' },
    { key: 'participation', label: 'المشاركات' },
  ];

  constructor() {
    const initialCat = this.route.snapshot.queryParamMap.get('category') as FilterKey | null;
    if (initialCat) {
      this.activeCategory.set(initialCat);
    }
  }

  protected readonly activeSubjectId = computed(() =>
    this.manualSubjectClear() ? null : this.query().subject
  );

  protected readonly activeSubjectName = computed(() => {
    const id = this.activeSubjectId();
    return id ? this.state.getSubjectById(id)?.name ?? null : null;
  });

  protected readonly filtered = computed(() => {
    const cat = this.activeCategory();
    const subj = this.activeSubjectId();
    return this.state.detailedAssessments().filter((item) => {
      const catOk = cat === 'all' || item.category === cat;
      const subjOk = !subj || item.subjectId === subj;
      return catOk && subjOk;
    });
  });

  protected clearSubjectFilter(): void {
    this.manualSubjectClear.set(true);
  }

  protected resetFilters(): void {
    this.activeCategory.set('all');
    this.manualSubjectClear.set(true);
  }
}
