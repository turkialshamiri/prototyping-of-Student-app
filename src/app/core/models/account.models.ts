export type TicketStatus = 'new' | 'in_progress' | 'resolved';
export type TicketCategory = 'admin' | 'technical' | 'academic';

export interface StudentExtendedProfile {
  studentId: string;
  fullName: string;
  studentNumber: string;
  birthDate: string;
  gender: string;
  grade: string;
  classroom: string;
  academicYear: string;
  enrollmentStatus: string;
  guardianName: string;
  guardianRelation: string;
  guardianPhone: string;
  guardianEmail: string;
}

export interface FamilyAccountInfo {
  accountCode: string;
  guardianName: string;
  phone: string;
  email: string;
  city: string;
}

export interface SupportMessage {
  id: string;
  senderRole: 'parent' | 'school';
  senderName: string;
  text: string;
  timestamp: string;
}

export interface SupportTicket {
  id: string;
  ticketCode: string;
  title: string;
  category: TicketCategory;
  categoryLabel: string;
  status: TicketStatus;
  statusLabel: string;
  createdAt: string;
  attachmentName?: string;
  messages: SupportMessage[];
}
