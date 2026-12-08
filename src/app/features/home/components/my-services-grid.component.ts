import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IconComponent, IconName } from '../../../shared/ui/icon/icon.component';

interface HomeServiceItem {
  label: string;
  route: string;
  icon: IconName;
  accent: 'blue' | 'green';
  wide?: boolean;
  subtitle?: string;
}

@Component({
  selector: 'app-my-services-grid',
  standalone: true,
  imports: [RouterLink, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="services-sec" aria-label="خدماتي">
      <div class="services-sec__head">
        <h2 class="services-sec__title">خدماتي</h2>
        <p class="services-sec__sub">جميع الخدمات والمعلومات التي تحتاجها في مكان واحد</p>
      </div>

      <div class="services-grid" role="list">
        @for (srv of services; track srv.route) {
          <a
            role="listitem"
            class="ds-card ds-card--interactive srv-card"
            [class.srv-card--wide]="srv.wide"
            [routerLink]="srv.route"
          >
            <span class="srv-card__icon" [class]="'srv-card__icon srv-card__icon--' + srv.accent">
              <app-icon [name]="srv.icon" [size]="18" [strokeWidth]="1.9" />
            </span>

            <div class="srv-card__copy">
              <span class="srv-card__label">{{ srv.label }}</span>
              @if (srv.subtitle) {
                <span class="srv-card__sub">{{ srv.subtitle }}</span>
              }
            </div>

            @if (srv.wide) {
              <app-icon name="chevron-left" [size]="14" [strokeWidth]="2" class="srv-card__chev" />
            }
          </a>
        }
      </div>
    </section>
  `,
  styleUrl: './my-services-grid.component.scss',
})
export class MyServicesGridComponent {
  protected readonly services: HomeServiceItem[] = [
    { label: 'الجدول الدراسي', route: '/timetable', icon: 'calendar', accent: 'blue' },
    { label: 'المواد الدراسية', route: '/subjects', icon: 'book-open', accent: 'blue' },
    { label: 'الدرجات والنتائج', route: '/grades', icon: 'award', accent: 'blue' },
    { label: 'الواجبات', route: '/homework', icon: 'clipboard-list', accent: 'blue' },
    { label: 'الحضور والغياب', route: '/attendance', icon: 'calendar-check', accent: 'green' },
    { label: 'الأنشطة والمسابقات', route: '/activities', icon: 'trophy', accent: 'blue' },
    { label: 'إنجازاتي', route: '/achievements', icon: 'medal', accent: 'green' },
    { label: 'موقع الطالب', route: '/location', icon: 'map-pin', accent: 'green' },
    { label: 'الإشعارات', route: '/notifications', icon: 'bell', accent: 'blue' },
    { label: 'إعلانات المدرسة', route: '/announcements', icon: 'megaphone', accent: 'blue' },
    {
      label: 'الدعم الفني والتواصل',
      subtitle: 'التواصل مع إدارة المدرسة ومتابعة الطلبات',
      route: '/support',
      icon: 'headphones',
      accent: 'blue',
      wide: true,
    },
  ];
}
