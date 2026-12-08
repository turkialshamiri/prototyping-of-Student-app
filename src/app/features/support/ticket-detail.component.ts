import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { FormsModule } from '@angular/forms';
import { StudentStateService } from '../../core/services/student-state.service';
import { TicketStatus } from '../../core/models/account.models';
import { IconComponent } from '../../shared/ui/icon/icon.component';
import { BadgeTone, StatusBadgeComponent } from '../../shared/ui/status-badge/status-badge.component';

@Component({
  selector: 'app-ticket-detail',
  standalone: true,
  imports: [RouterLink, FormsModule, IconComponent, StatusBadgeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="ds-page animate-enter">
      <header class="ds-sticky-bar">
        <a routerLink="/support" class="ds-sticky-bar__back" aria-label="العودة للدعم">
          <app-icon name="arrow-right" [size]="18" [strokeWidth]="2" />
        </a>
        <div class="ds-sticky-bar__copy">
          <h1 class="ds-sticky-bar__title">تفاصيل الطلب</h1>
          <span class="ds-sticky-bar__sub tnum">{{ ticket().ticketCode }} • {{ ticket().categoryLabel }}</span>
        </div>
        <app-status-badge
          [label]="ticket().statusLabel"
          [tone]="statusTone(ticket().status)"
          [dot]="true"
          [compact]="true"
        />
      </header>

      <div class="ds-page__body">
        <!-- Ticket Summary Header Card -->
        <section class="ds-card tk-summary">
          <h2 class="tk-summary__title">{{ ticket().title }}</h2>
          <span class="tk-summary__date">تاريخ الإنشاء: {{ ticket().createdAt }}</span>
          @if (ticket().attachmentName) {
            <span class="tk-summary__att">
              <app-icon name="paperclip" [size]="13" />
              <span>{{ ticket().attachmentName }}</span>
            </span>
          }
        </section>

        <!-- Simulated Conversation Timeline -->
        <section class="chat-timeline" aria-label="سجل المحادثة">
          @for (msg of ticket().messages; track msg.id) {
            <div
              class="bubble"
              [class.bubble--parent]="msg.senderRole === 'parent'"
              [class.bubble--school]="msg.senderRole === 'school'"
            >
              <div class="bubble__head">
                <strong>{{ msg.senderName }}</strong>
                <span>{{ msg.timestamp }}</span>
              </div>
              <p class="bubble__text">{{ msg.text }}</p>
            </div>
          }
        </section>

        <!-- Quick Simulated Reply Box -->
        @if (ticket().status !== 'resolved') {
          <form class="ds-card reply-box" (ngSubmit)="sendReply()">
            <input
              name="reply"
              type="text"
              class="ds-input reply-box__input"
              placeholder="اكتب رداً إضافياً للطلب..."
              [ngModel]="replyText()"
              (ngModelChange)="replyText.set($event)"
            />
            <button type="submit" class="ds-btn ds-btn--primary reply-box__btn" aria-label="إرسال الرد">
              <app-icon name="send" [size]="16" />
            </button>
          </form>
        } @else {
          <div class="ds-card ds-card--soft-green resolved-note">
            <app-icon name="check-circle" [size]="16" />
            <span>تم حل هذا الطلب وإغلاقه بنجاح.</span>
          </div>
        }
      </div>
    </div>
  `,
  styleUrl: './ticket-detail.component.scss',
})
export class TicketDetailComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly state = inject(StudentStateService);

  private readonly id = toSignal(
    this.route.paramMap.pipe(map((p) => p.get('id') ?? 'tk-1')),
    { initialValue: 'tk-1' }
  );

  protected readonly replyText = signal('');

  protected readonly ticket = computed(() => {
    this.state.supportTickets();
    return this.state.getTicketById(this.id()) ?? this.state.supportTickets()[0];
  });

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

  protected sendReply(): void {
    const text = this.replyText().trim();
    if (!text) {
      return;
    }
    this.state.addTicketReply(this.ticket().id, text);
    this.replyText.set('');
  }
}
