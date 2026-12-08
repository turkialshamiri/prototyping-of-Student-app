import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Location } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { StudentStateService } from '../../core/services/student-state.service';
import { TicketCategory, TicketStatus } from '../../core/models/account.models';
import { IconComponent } from '../../shared/ui/icon/icon.component';
import { BadgeTone, StatusBadgeComponent } from '../../shared/ui/status-badge/status-badge.component';

@Component({
  selector: 'app-support-page',
  standalone: true,
  imports: [RouterLink, FormsModule, IconComponent, StatusBadgeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './support-page.component.html',
  styleUrl: './support-page.component.scss',
})
export class SupportPageComponent {
  private readonly state = inject(StudentStateService);
  private readonly router = inject(Router);
  private readonly location = inject(Location);

  protected goBack(): void {
    if (window.history.length > 1) {
      this.location.back();
    } else {
      void this.router.navigate(['/home']);
    }
  }

  protected readonly contact = this.state.schoolContact;
  protected readonly tickets = this.state.supportTickets;

  protected readonly activeTab = signal<'list' | 'new'>('list');
  protected readonly category = signal<TicketCategory>('admin');
  protected readonly title = signal('');
  protected readonly message = signal('');
  protected readonly attachment = signal<string | null>(null);
  protected readonly formError = signal<string | null>(null);

  protected readonly categories: { key: TicketCategory; label: string }[] = [
    { key: 'admin', label: 'إدارة المدرسة' },
    { key: 'technical', label: 'مشكلة تقنية' },
    { key: 'academic', label: 'استفسار أكاديمي' },
  ];

  protected statusTone(status: TicketStatus): BadgeTone {
    switch (status) {
      case 'new':
        return 'info';
      case 'in_progress':
        return 'warning';
      case 'resolved':
        return 'success';
    }
  }

  protected attachDemo(kind: 'image' | 'doc'): void {
    this.attachment.set(kind === 'image' ? 'لقطة-شاشة.jpg' : 'مستند-مرفق.pdf');
  }

  protected submitRequest(): void {
    if (!this.title().trim() || !this.message().trim()) {
      this.formError.set('يرجى إدخال عنوان الطلب وتفاصيل الرسالة.');
      return;
    }
    this.formError.set(null);
    const created = this.state.createSupportTicket(
      this.title(),
      this.category(),
      this.message(),
      this.attachment() ?? undefined
    );
    this.title.set('');
    this.message.set('');
    this.attachment.set(null);
    void this.router.navigate(['/support', created.id]);
  }
}
