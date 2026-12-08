import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { SchoolAnnouncement } from '../../../core/models/dashboard.models';
import { SectionHeaderComponent } from '../../../shared/ui/section-header/section-header.component';
import { IconComponent } from '../../../shared/ui/icon/icon.component';

@Component({
  selector: 'app-school-announcements',
  standalone: true,
  imports: [SectionHeaderComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section aria-label="إعلانات المدرسة">
      <app-section-header
        title="إعلانات المدرسة"
        actionLabel="الكل"
        actionRoute="/announcements"
      />

      <div class="ds-card ann-sheet-card">
        @for (item of announcements(); track item.id) {
          <button
            type="button"
            class="ann-row"
            (click)="readAnnouncement.emit(item)"
          >
            <span
              class="ann-row__icon"
              [class]="'ann-row__icon ann-row__icon--' + item.accentTheme"
              aria-hidden="true"
            >
              <app-icon [name]="item.icon" [size]="17" [strokeWidth]="1.9" />
            </span>

            <div class="ann-row__copy">
              <div class="ann-row__head">
                <h3 class="ann-row__title">{{ item.title }}</h3>
                <span class="ann-row__date">{{ item.date }}</span>
              </div>
              <p class="ann-row__summary">{{ item.summary }}</p>
            </div>

            <app-icon name="chevron-left" [size]="15" [strokeWidth]="2" class="ann-row__chevron" />
          </button>
        }
      </div>
    </section>
  `,
  styleUrl: './school-announcements.component.scss',
})
export class SchoolAnnouncementsComponent {
  readonly announcements = input.required<SchoolAnnouncement[]>();
  readonly readAnnouncement = output<SchoolAnnouncement>();
}
