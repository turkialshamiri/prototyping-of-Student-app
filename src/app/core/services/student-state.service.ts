import { Injectable, computed, inject, signal } from '@angular/core';
import {
  MOCK_ANNOUNCEMENTS,
  MOCK_NOTIFICATIONS,
  MOCK_STUDENTS,
  SCHOOL_INFO,
} from '../data/mock-school-data';
import {
  ASSESSMENT_CATEGORY_BREAKDOWN,
  MOCK_DETAILED_ASSESSMENTS,
  MOCK_SUBJECTS,
  SEMESTER_PROGRESS_TREND,
} from '../data/mock-academic-data';
import {
  ATTENDANCE_MONTHS,
  MOCK_ACHIEVEMENTS,
  MOCK_ACTIVITIES,
  MOCK_EDITORIAL_ANNOUNCEMENTS,
  MOCK_LOCATION_SNAPSHOTS,
  MOCK_PARTICIPATION_HISTORY,
  MOCK_RICH_NOTIFICATIONS,
} from '../data/mock-school-life-data';
import { HomeworkItem, SchoolNotification, StudentProfile } from '../models/dashboard.models';
import { DetailedAssessment, SubjectCourse } from '../models/academic.models';
import {
  DetailedActivity,
  EditorialAnnouncement,
  RichNotification,
} from '../models/school-life.models';
import {
  FAMILY_ACCOUNT,
  MOCK_SUPPORT_TICKETS,
  SCHOOL_CONTACT_INFO,
  STUDENT_EXTENDED_PROFILES,
} from '../data/mock-account-data';
import {
  StudentExtendedProfile,
  SupportTicket,
  TicketCategory,
} from '../models/account.models';
import { AuthRoleService, UserRole } from './auth-role.service';

const LOGGED_IN_STUDENT_ID = 'student-ahmed';

@Injectable({ providedIn: 'root' })
export class StudentStateService {
  private readonly auth = inject(AuthRoleService);

  readonly schoolInfo = SCHOOL_INFO;
  readonly students = signal<StudentProfile[]>(MOCK_STUDENTS);
  readonly selectedStudentId = signal<string>(LOGGED_IN_STUDENT_ID);
  readonly announcements = signal(MOCK_ANNOUNCEMENTS);
  readonly notifications = signal<SchoolNotification[]>(MOCK_NOTIFICATIONS);

  // Academic & School-Life Datasets
  private readonly baseSubjects = signal<SubjectCourse[]>(MOCK_SUBJECTS);
  readonly detailedAssessments = signal<DetailedAssessment[]>(MOCK_DETAILED_ASSESSMENTS);
  readonly categoryBreakdown = ASSESSMENT_CATEGORY_BREAKDOWN;
  readonly semesterProgress = SEMESTER_PROGRESS_TREND;

  readonly attendanceMonths = ATTENDANCE_MONTHS;
  readonly detailedActivities = signal<DetailedActivity[]>(MOCK_ACTIVITIES);
  readonly achievements = MOCK_ACHIEVEMENTS;
  readonly participationHistory = MOCK_PARTICIPATION_HISTORY;
  readonly locationSnapshots = MOCK_LOCATION_SNAPSHOTS;
  readonly richNotifications = signal<RichNotification[]>(MOCK_RICH_NOTIFICATIONS);
  readonly editorialAnnouncements = MOCK_EDITORIAL_ANNOUNCEMENTS;

  // Account, Family & Support State
  readonly familyAccount = FAMILY_ACCOUNT;
  readonly schoolContact = SCHOOL_CONTACT_INFO;
  readonly supportTickets = signal<SupportTicket[]>(MOCK_SUPPORT_TICKETS);

  /**
   * Role-scoped active student:
   * - Student role is strictly locked to their own profile (zero sibling access).
   * - Parent role views whichever registered child is currently selected.
   */
  readonly activeStudent = computed<StudentProfile>(() => {
    const effectiveId = this.auth.isParent() ? this.selectedStudentId() : LOGGED_IN_STUDENT_ID;
    return this.students().find((s) => s.id === effectiveId) ?? this.students()[0];
  });

  /**
   * Role-scoped children list:
   * - Student role only ever sees themselves.
   * - Parent role sees all registered children.
   */
  readonly accessibleChildren = computed<StudentProfile[]>(() => {
    if (!this.auth.canSwitchChildren()) {
      return [this.activeStudent()];
    }
    return this.students();
  });

  readonly activeExtendedProfile = computed<StudentExtendedProfile>(() => {
    const id = this.activeStudent().id;
    return STUDENT_EXTENDED_PROFILES[id] ?? STUDENT_EXTENDED_PROFILES[LOGGED_IN_STUDENT_ID];
  });

  /**
   * Adapts subject summary cards cleanly when parent switches between Ahmed and Sara.
   */
  readonly subjects = computed<SubjectCourse[]>(() => {
    const active = this.activeStudent();
    const list = this.baseSubjects();
    if (active.id === 'student-sara') {
      return list.map((subj) => {
        const boosted = Math.min(99, subj.average + 3);
        return {
          ...subj,
          average: boosted,
          earnedMarks: boosted,
          room: 'قاعة 108',
          performanceLabel: 'ممتاز',
          performanceTone: 'success' as const,
          publicationStatus: 'published' as const,
        };
      });
    }
    return list;
  });

  readonly pendingHomeworkCount = computed(
    () => this.activeStudent().homework.filter((hw) => hw.status !== 'submitted').length
  );

  readonly unreadNotificationsCount = computed(
    () => this.richNotifications().filter((n) => n.unread).length
  );

  readonly hasMultipleChildren = computed(
    () => this.auth.canSwitchChildren() && this.students().length > 1
  );

  loginAs(role: UserRole): void {
    this.auth.setRole(role);
    if (role === 'student') {
      this.selectedStudentId.set(LOGGED_IN_STUDENT_ID);
    }
  }

  selectStudent(studentId: string): void {
    if (!this.auth.canSwitchChildren()) {
      return;
    }
    if (this.students().some((s) => s.id === studentId)) {
      this.selectedStudentId.set(studentId);
    }
  }

  getSubjectById(subjectId: string): SubjectCourse | undefined {
    return this.subjects().find((s) => s.id === subjectId);
  }

  findSubjectIdByName(subjectName: string): string | null {
    const match = this.subjects().find(
      (s) => s.name === subjectName || s.name.includes(subjectName) || subjectName.includes(s.name)
    );
    return match ? match.id : null;
  }

  getAssessmentsBySubject(subjectId: string): DetailedAssessment[] {
    return this.detailedAssessments().filter((a) => a.subjectId === subjectId);
  }

  getHomeworkBySubject(subjectId: string): HomeworkItem[] {
    return this.activeStudent().homework.filter((h) => h.subjectId === subjectId);
  }

  /**
   * Enforces privacy: students can only open their own homework items.
   * Parents can inspect homework belonging to the active child (or any registered child).
   */
  getHomeworkById(homeworkId: string): HomeworkItem | undefined {
    if (this.auth.isStudent()) {
      return this.activeStudent().homework.find((h) => h.id === homeworkId);
    }
    for (const student of this.students()) {
      const found = student.homework.find((h) => h.id === homeworkId);
      if (found) {
        return found;
      }
    }
    return undefined;
  }

  getActivityById(activityId: string): DetailedActivity | undefined {
    return this.detailedActivities().find((a) => a.id === activityId);
  }

  getEditorialAnnouncementById(id: string): EditorialAnnouncement | undefined {
    return this.editorialAnnouncements.find((a) => a.id === id);
  }

  getTicketById(id: string): SupportTicket | undefined {
    return this.supportTickets().find((t) => t.id === id);
  }

  createSupportTicket(
    title: string,
    category: TicketCategory,
    message: string,
    attachmentName?: string
  ): SupportTicket {
    const labels: Record<TicketCategory, string> = {
      admin: 'تواصل إداري',
      technical: 'مشكلة تقنية',
      academic: 'استفسار أكاديمي',
    };
    const nextNum = 2042 + this.supportTickets().length;
    const senderName = this.auth.isParent()
      ? this.familyAccount.guardianName
      : this.activeStudent().name;

    const ticket: SupportTicket = {
      id: `tk-${Date.now()}`,
      ticketCode: `SUP-${nextNum}`,
      title: title.trim(),
      category,
      categoryLabel: labels[category],
      status: 'new',
      statusLabel: 'جديد',
      createdAt: 'الآن',
      attachmentName,
      messages: [
        {
          id: `msg-${Date.now()}`,
          senderRole: 'parent',
          senderName,
          text: message.trim(),
          timestamp: 'الآن',
        },
      ],
    };
    this.supportTickets.update((list) => [ticket, ...list]);
    return ticket;
  }

  addTicketReply(ticketId: string, text: string): void {
    const trimmed = text.trim();
    if (!trimmed) {
      return;
    }
    const senderName = this.auth.isParent()
      ? this.familyAccount.guardianName
      : this.activeStudent().name;

    this.supportTickets.update((list) =>
      list.map((t) =>
        t.id !== ticketId
          ? t
          : {
              ...t,
              messages: [
                ...t.messages,
                {
                  id: `msg-${Date.now()}`,
                  senderRole: 'parent',
                  senderName,
                  text: trimmed,
                  timestamp: 'الآن',
                },
              ],
            }
      )
    );
  }

  /**
   * Student-only action: Parents are strictly prevented from submitting homework.
   */
  submitHomework(
    homeworkId: string,
    answer: string,
    imageName?: string,
    docName?: string
  ): boolean {
    if (!this.auth.canSubmitHomework()) {
      return false;
    }

    const studentId = this.activeStudent().id;
    let updated = false;

    this.students.update((list) =>
      list.map((student) => {
        if (student.id !== studentId) {
          return student;
        }
        const hasItem = student.homework.some((h) => h.id === homeworkId);
        if (!hasItem) {
          return student;
        }
        updated = true;
        const updatedHomework = student.homework.map((hw) => {
          if (hw.id !== homeworkId) {
            return hw;
          }
          return {
            ...hw,
            status: 'submitted' as const,
            statusLabel: 'تم التسليم',
            shortDue: 'مكتمل',
            submittedAnswer: answer.trim(),
            submittedImageName: imageName,
            submittedFileName: docName,
            submittedAt: 'الآن • تم التسليم',
          };
        });
        const remaining = updatedHomework.filter((h) => h.status !== 'submitted').length;
        return {
          ...student,
          homework: updatedHomework,
          stats: student.stats.map((s) =>
            s.id === 'homework' ? { ...s, value: String(remaining) } : s
          ),
        };
      })
    );

    return updated;
  }

  markNotificationRead(id: string): void {
    this.richNotifications.update((items) =>
      items.map((n) => (n.id === id ? { ...n, unread: false } : n))
    );
  }

  markAllNotificationsRead(): void {
    this.notifications.update((items) =>
      items.map((item) => ({ ...item, unread: false }))
    );
    this.richNotifications.update((items) =>
      items.map((item) => ({ ...item, unread: false }))
    );
  }

  toggleActivityRegistration(activityId: string): void {
    const activeId = this.activeStudent().id;
    this.students.update((list) =>
      list.map((student) => {
        if (student.id !== activeId) {
          return student;
        }
        return {
          ...student,
          activities: student.activities.map((act) => {
            if (act.id !== activityId) {
              return act;
            }
            const nextStatus = act.status === 'registered' ? 'open' : 'registered';
            return {
              ...act,
              status: nextStatus,
              statusLabel: nextStatus === 'registered' ? 'مشارك' : 'متاح',
            };
          }),
        };
      })
    );

    this.detailedActivities.update((items) =>
      items.map((act) => {
        if (act.id !== activityId || act.participation === 'completed') {
          return act;
        }
        const next = act.participation === 'registered' ? 'open' : 'registered';
        return {
          ...act,
          participation: next,
          participationLabel: next === 'registered' ? 'مشارك' : 'متاح للتسجيل',
          seatsLabel: next === 'registered' ? 'تم تأكيد مقعد الطالب' : 'متبقّي مقاعد محدودة',
        };
      })
    );
  }
}
