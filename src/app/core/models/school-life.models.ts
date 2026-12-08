import { BadgeTone } from '../../shared/ui/status-badge/status-badge.component';
import { IconName } from '../../shared/ui/icon/icon.component';

// 1. Attendance & Absence
export type AttendanceDayStatus = 'present' | 'absent' | 'late' | 'excused' | 'weekend' | 'future';

export interface AttendanceCalendarDay {
  dayNumber: number;
  status: AttendanceDayStatus;
  isToday?: boolean;
}

export interface AttendanceRecord {
  id: string;
  dateLabel: string;
  dayName: string;
  status: Exclude<AttendanceDayStatus, 'weekend' | 'future'>;
  statusLabel: string;
  arrivalTime: string;
  note: string;
}

export interface AttendanceMonth {
  id: string;
  label: string;
  leadingEmptyCells: number;
  percentage: number;
  presentDays: number;
  absentDays: number;
  lateDays: number;
  excusedDays: number;
  days: AttendanceCalendarDay[];
  records: AttendanceRecord[];
}

// 2. Activities & Competitions
export type ActivityCategoryKey =
  | 'upcoming'
  | 'competitions'
  | 'sports'
  | 'scientific'
  | 'cultural'
  | 'completed';

export type ActivityParticipation = 'registered' | 'open' | 'completed';

export interface DetailedActivity {
  id: string;
  title: string;
  categoryKey: Exclude<ActivityCategoryKey, 'upcoming' | 'completed'>;
  categoryLabel: string;
  date: string;
  time: string;
  location: string;
  supervisor: string;
  shortDesc: string;
  fullDesc: string;
  highlights: string[];
  participation: ActivityParticipation;
  participationLabel: string;
  theme: 'royal' | 'green' | 'sky' | 'amber';
  icon: IconName;
  seatsLabel: string;
}

// 3. Achievements
export type AchievementKind = 'badge' | 'certificate' | 'milestone';

export interface AchievementItem {
  id: string;
  kind: AchievementKind;
  title: string;
  subtitle: string;
  date: string;
  issuer: string;
  category: string;
  description: string;
  serial?: string;
  icon: IconName;
  accent: 'royal' | 'green' | 'amber' | 'sky';
}

export interface ParticipationHistoryItem {
  id: string;
  title: string;
  role: string;
  date: string;
  outcome: string;
  tone: BadgeTone;
}

// 4. Student Location Simulation
export interface SimulatedLocationSnapshot {
  mode: 'current' | 'last_known';
  zoneName: string;
  buildingDetail: string;
  insideSchool: boolean;
  updatedAt: string;
  accuracyNote: string;
  markerX: number;
  markerY: number;
}

// 5. Notifications Center
export type NotificationCategory =
  | 'academic'
  | 'homework'
  | 'grades'
  | 'attendance'
  | 'announcements'
  | 'activities'
  | 'admin';

export interface RichNotification {
  id: string;
  category: NotificationCategory;
  categoryLabel: string;
  title: string;
  body: string;
  timestamp: string;
  group: 'اليوم' | 'أمس' | 'هذا الأسبوع';
  unread: boolean;
  icon: IconName;
  accent: 'blue' | 'green' | 'amber' | 'sky';
  route?: string;
}

// 6. Editorial Announcements
export interface EditorialAnnouncement {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  summary: string;
  paragraphs: string[];
  keyDetails: { label: string; value: string }[];
  accentTheme: 'royal' | 'green' | 'sky';
  icon: IconName;
  featured?: boolean;
}
