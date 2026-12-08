import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { StudentStateService } from '../../core/services/student-state.service';
import { NotificationCategory, RichNotification } from '../../core/models/school-life.models';
import { IconComponent } from '../../shared/ui/icon/icon.component';

type NotifFilter = 'all' | NotificationCategory;

@Component({
  selector: 'app-notifications-page',
  standalone: true,
  imports: [RouterLink, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="ds-page animate-enter">
      <header class="ds-sticky-bar">
        <a routerLink="/home" class="ds-sticky-bar__back" aria-label="العودة للرئيسية">
          <app-icon name="arrow-right" [size]="18" [strokeWidth]="2" />
        </a>
        <div class="ds-sticky-bar__copy">
          <h1 class="ds-sticky-bar__title">مركز الإشعارات</h1>
          <span class="ds-sticky-bar__sub tnum">
            {{ unreadCount() > 0 ? unreadCount() + ' غير مقروءة' : 'جميع الإشعارات مقروءة' }}
          </span>
        </div>
        @if (unreadCount() > 0) {
          <button type="button" class="ds-sticky-bar__pill-link" (click)="markAllRead()">
            <app-icon name="check-check" [size]="13" [strokeWidth]="2.1" />
            <span>قراءة الكل</span>
          </button>
        }
      </header>

      <div class="ds-page__body">
        <!-- All 7 Required Categories -->
        <div class="ds-chip-row" role="tablist" aria-label="تصنيفات الإشعارات">
          @for (cat of categories; track cat.key) {
            <button
              type="button"
              role="tab"
              class="ds-filter-chip"
              [class.ds-filter-chip--active]="activeCategory() === cat.key"
              (click)="activeCategory.set(cat.key)"
            >
              {{ cat.label }}
            </button>
          }
        </div>

        <!-- Grouped Notification Feed -->
        @for (grp of grouped(); track grp.label) {
          <section class="notif-group">
            <h2 class="notif-group__title">{{ grp.label }}</h2>
            <div class="notif-stack">
              @for (n of grp.items; track n.id) {
                <button
                  type="button"
                  class="ds-card notif-card"
                  [class.notif-card--unread]="n.unread"
                  (click)="onSelectNotification(n)"
                >
                  <span class="notif-card__icon" [class]="'notif-card__icon notif-card__icon--' + n.accent">
                    <app-icon [name]="n.icon" [size]="17" [strokeWidth]="1.9" />
                  </span>

                  <div class="notif-card__copy">
                    <div class="notif-card__top">
                      <span class="notif-card__cat">{{ n.categoryLabel }}</span>
                      <span class="notif-card__time">{{ n.timestamp }}</span>
                    </div>
                    <h3 class="notif-card__title">{{ n.title }}</h3>
                    <p class="notif-card__body">{{ n.body }}</p>
                  </div>

                  @if (n.unread) {
                    <span class="notif-card__dot" aria-label="غير مقروء"></span>
                  }
                </button>
              }
            </div>
          </section>
        } @empty {
          <div class="ds-card empty-box">لا توجد إشعارات ضمن هذا التصنيف حالياً.</div>
        }
      </div>
    </div>
  `,
  styleUrl: './notifications-page.component.scss',
})
export class NotificationsPageComponent {
  private readonly state = inject(StudentStateService);
  private readonly router = inject(Router);

  protected readonly unreadCount = this.state.unreadNotificationsCount;
  protected readonly activeCategory = signal<NotifFilter>('all');

  protected readonly categories: { key: NotifFilter; label: string }[] = [
    { key: 'all', label: 'الكل' },
    { key: 'academic', label: 'أكاديمي' },
    { key: 'homework', label: 'الواجبات' },
    { key: 'grades', label: 'الدرجات' },
    { key: 'attendance', label: 'الحضور' },
    { key: 'announcements', label: 'إعلانات المدرسة' },
    { key: 'activities', label: 'الأنشطة' },
    { key: 'admin', label: 'رسائل إدارية' },
  ];

  protected readonly grouped = computed(() => {
    const cat = this.activeCategory();
    const list = this.state
      .richNotifications()
      .filter((n) => cat === 'all' || n.category === cat);

    const order: RichNotification['group'][] = ['اليوم', 'أمس', 'هذا الأسبوع'];
    return order
      .map((label) => ({ label, items: list.filter((i) => i.group === label) }))
      .filter((g) => g.items.length > 0);
  });

  protected markAllRead(): void {
    this.state.markAllNotificationsRead();
  }

  protected onSelectNotification(n: RichNotification): void {
    this.state.markNotificationRead(n.id);
    if (n.route) {
      void this.router.navigateByUrl(n.route);
    }
  }
}
