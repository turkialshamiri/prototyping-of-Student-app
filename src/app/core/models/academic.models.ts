import { BadgeTone } from '../../shared/ui/status-badge/status-badge.component';
import { IconName } from '../../shared/ui/icon/icon.component';

export type AssessmentCategory = 'exams' | 'homework' | 'activities' | 'participation';
export type PublicationStatus = 'published' | 'pending_approval';

export interface ChartPoint {
  label: string;
  value: number;
}

export interface UpcomingAssessment {
  id: string;
  title: string;
  typeLabel: string;
  date: string;
  topic: string;
  maxScore: number;
}

export interface TeacherNote {
  id: string;
  date: string;
  text: string;
  tag: string;
  tone: BadgeTone;
}

export interface SubjectCourse {
  id: string;
  name: string;
  teacher: string;
  teacherTitle: string;
  room: string;
  weeklyHours: number;
  icon: IconName;
  accent: 'royal' | 'primary' | 'green' | 'sky';
  average: number;
  earnedMarks: number;
  maxMarks: number;
  performanceLabel: string;
  performanceTone: BadgeTone;
  publicationStatus: PublicationStatus;
  progressTrend: ChartPoint[];
  upcomingAssessments: UpcomingAssessment[];
  teacherFeedback: TeacherNote[];
}

export interface AssessmentCategorySummary {
  key: AssessmentCategory;
  label: string;
  earned: number;
  max: number;
  percentage: number;
  count: number;
  icon: IconName;
  accent: 'blue' | 'green' | 'sky' | 'amber';
}

export interface DetailedAssessment {
  id: string;
  subjectId: string;
  subjectName: string;
  title: string;
  category: AssessmentCategory;
  categoryLabel: string;
  date: string;
  earnedScore: number | null;
  maxScore: number;
  publicationStatus: PublicationStatus;
  teacherFeedback: string;
  performanceLabel?: string;
  tone?: BadgeTone;
}
