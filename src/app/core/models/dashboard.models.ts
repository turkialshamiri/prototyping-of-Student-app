import { BadgeTone } from '../../shared/ui/status-badge/status-badge.component';
import { IconName } from '../../shared/ui/icon/icon.component';

export type ClassStatus = 'completed' | 'current' | 'next' | 'upcoming';
export type HomeworkStatus = 'overdue' | 'pending' | 'upcoming' | 'submitted';
export type ActivityStatus = 'registered' | 'open';
export type DayKey = 'sun' | 'mon' | 'tue' | 'wed' | 'thu';

export interface QuickStat {
  id: string;
  label: string;
  value: string;
  icon: IconName;
  accent: 'blue' | 'green' | 'amber' | 'sky';
  route: string;
}

export interface TimetableLesson {
  id: string;
  period: number;
  timeRange: string;
  subject: string;
  shortSubject: string;
  teacher: string;
  room: string;
  status: ClassStatus;
}

export interface DaySchedule {
  key: DayKey;
  label: string;
  shortLabel: string;
  isToday: boolean;
  lessons: TimetableLesson[];
}

export interface HomeworkItem {
  id: string;
  subjectId: string;
  title: string;
  subject: string;
  dueDate: string;
  shortDue: string;
  status: HomeworkStatus;
  statusLabel: string;
  teacher: string;
  maxGrade: number;
  hasAttachment: boolean;
  questionPrompt: string;
  questionPoints: string[];
  attachmentType: 'science-cell' | 'math-equations' | 'arabic-essay';
  attachmentTitle: string;
  submittedAnswer?: string;
  submittedImageName?: string;
  submittedFileName?: string;
  submittedAt?: string;
}

export interface GradeAssessment {
  id: string;
  subject: string;
  assessmentName: string;
  score: number;
  maxScore: number;
  performanceLabel: string;
  tone: BadgeTone;
}

export interface SchoolAnnouncement {
  id: string;
  title: string;
  summary: string;
  fullText: string;
  date: string;
  category: string;
  accentTheme: 'royal' | 'green';
  icon: IconName;
}

export interface SchoolActivity {
  id: string;
  title: string;
  date: string;
  location: string;
  status: ActivityStatus;
  statusLabel: string;
}

export interface SchoolNotification {
  id: string;
  title: string;
  body: string;
  timeAgo: string;
  unread: boolean;
}

export interface StudentProfile {
  id: string;
  name: string;
  firstName: string;
  initials: string;
  gradeLabel: string;
  shortGrade: string;
  termLabel: string;
  avatarTheme: 'blue' | 'green';
  average: number;
  performanceLabel: string;
  statusLine: string;
  attendanceSummary: string;
  stats: QuickStat[];
  weeklySchedule: DaySchedule[];
  homework: HomeworkItem[];
  recentGrades: GradeAssessment[];
  activities: SchoolActivity[];
}
