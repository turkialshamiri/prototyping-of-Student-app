import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { StudentStateService } from '../../core/services/student-state.service';
import { IconComponent } from '../../shared/ui/icon/icon.component';
import { StatusBadgeComponent } from '../../shared/ui/status-badge/status-badge.component';

@Component({
  selector: 'app-announcement-detail',
  standalone: true,
  imports: [RouterLink, IconComponent, StatusBadgeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="ds-page animate-enter">
      <header class="ds-sticky-bar">
        <a routerLink="/announcements" class="ds-sticky-bar__back" aria-label="العودة للإعلانات">
          <app-icon name="arrow-right" [size]="18" [strokeWidth]="2" />
        </a>
        <div class="ds-sticky-bar__copy">
          <h1 class="ds-sticky-bar__title">تفاصيل الإعلان</h1>
          <span class="ds-sticky-bar__sub">{{ article().category }}</span>
        </div>
        <app-status-badge label="معتمد" tone="success" [dot]="true" [compact]="true" />
      </header>

      <div class="ds-page__body">
        <!-- Large Editorial Cover -->
        <section class="art-cover" [class]="'art-cover art-cover--' + article().accentTheme">
          <div class="art-cover__ring" aria-hidden="true"></div>
          <span class="art-cover__badge">{{ article().category }}</span>
          <div class="art-cover__icon">
            <app-icon [name]="article().icon" [size]="32" [strokeWidth]="1.8" />
          </div>
          <h2 class="art-cover__title">{{ article().title }}</h2>
          <span class="art-cover__meta">{{ article().author }} • {{ article().date }}</span>
        </section>

        <!-- Key Details Grid -->
        <div class="ds-card key-box">
          @for (item of article().keyDetails; track item.label) {
            <div class="key-box__row">
              <span>{{ item.label }}</span>
              <strong>{{ item.value }}</strong>
            </div>
          }
        </div>

        <!-- Full Editorial Arabic Content -->
        <article class="ds-card article-card">
          @for (p of article().paragraphs; track p) {
            <p class="article-card__p">{{ p }}</p>
          }
        </article>

        <!-- Related Announcements -->
        <section aria-label="إعلانات ذات صلة">
          <h3 class="rel-title">إعلانات ذات صلة</h3>
          <div class="ds-card rel-list">
            @for (rel of related(); track rel.id) {
              <a class="rel-row" [routerLink]="['/announcements', rel.id]">
                <div class="rel-row__copy">
                  <span class="rel-row__cat">{{ rel.category }}</span>
                  <strong>{{ rel.title }}</strong>
                  <span class="rel-row__date">{{ rel.date }}</span>
                </div>
                <app-icon name="chevron-left" [size]="14" class="rel-row__chev" />
              </a>
            }
          </div>
        </section>
      </div>
    </div>
  `,
  styleUrl: './announcement-detail.component.scss',
})
export class AnnouncementDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly state = inject(StudentStateService);

  private readonly id = toSignal(
    this.route.paramMap.pipe(map((p) => p.get('id') ?? 'ann-1')),
    { initialValue: 'ann-1' }
  );

  protected readonly article = computed(
    () =>
      this.state.getEditorialAnnouncementById(this.id()) ??
      this.state.editorialAnnouncements[0]
  );

  protected readonly related = computed(() =>
    this.state.editorialAnnouncements.filter((a) => a.id !== this.article().id)
  );
}
