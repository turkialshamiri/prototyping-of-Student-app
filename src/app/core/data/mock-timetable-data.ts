import { IconName } from '../../shared/ui/icon/icon.component';

export type TimetableDayKey = 'sun' | 'mon' | 'tue' | 'wed' | 'thu' | 'fri';
export type LessonState = 'completed' | 'current' | 'next' | 'upcoming';
export type SubjectTone =
  | 'blue'
  | 'green'
  | 'warm'
  | 'purple'
  | 'sage'
  | 'teal'
  | 'indigo'
  | 'slate';

export interface SubjectVisualStyle {
  icon: IconName;
  tone: SubjectTone;
  subjectId: string | null;
}

export interface TimelineLessonEntry {
  kind: 'lesson';
  id: string;
  period: number;
  subject: string;
  teacher: string;
  room: string;
  startTime: string;
  endTime: string;
  durationMinutes: number;
  state: LessonState;
  remainingMinutes?: number;
  progressPercent?: number;
}

export interface TimelineBreakEntry {
  kind: 'break';
  id: string;
  title: string;
  startTime: string;
  endTime: string;
  durationMinutes: number;
}

export type TimelineEntry = TimelineLessonEntry | TimelineBreakEntry;

export interface RichDaySchedule {
  key: TimetableDayKey;
  dayName: string;
  shortName: string;
  dateNumber: string;
  fullDateLabel: string;
  isToday: boolean;
  entries: TimelineEntry[];
}

export interface TimetableWeek {
  id: string;
  title: string;
  rangeLabel: string;
  isCurrentWeek: boolean;
  days: RichDaySchedule[];
}

export function getSubjectVisual(subject: string): SubjectVisualStyle {
  if (subject.includes('الرياضيات')) {
    return { icon: 'calculator', tone: 'blue', subjectId: 'math' };
  }
  if (subject.includes('العلوم')) {
    return { icon: 'flask', tone: 'green', subjectId: 'science' };
  }
  if (subject.includes('العربية')) {
    return { icon: 'book-open', tone: 'warm', subjectId: 'arabic' };
  }
  if (subject.includes('الإنجليزية')) {
    return { icon: 'languages', tone: 'purple', subjectId: 'english' };
  }
  if (subject.includes('الإسلامية') || subject.includes('القرآن')) {
    return { icon: 'star', tone: 'sage', subjectId: 'islamic' };
  }
  if (subject.includes('الاجتماعيات')) {
    return { icon: 'globe', tone: 'teal', subjectId: 'social' };
  }
  if (subject.includes('الذكاء الاصطناعي')) {
    return { icon: 'sparkles', tone: 'indigo', subjectId: 'ai' };
  }
  if (subject.includes('الحاسوب')) {
    return { icon: 'grid', tone: 'indigo', subjectId: null };
  }
  return { icon: 'dumbbell', tone: 'slate', subjectId: null };
}

function makeDayEntries(
  prefix: string,
  lessons: Array<{ subject: string; teacher: string; room: string; state?: LessonState; remaining?: number; progress?: number }>,
  breakTitle = 'استراحة الصباح'
): TimelineEntry[] {
  const slots = [
    { start: '08:00', end: '08:45' },
    { start: '08:50', end: '09:35' },
    { start: '09:50', end: '10:35' },
    { start: '10:40', end: '11:25' },
    { start: '11:35', end: '12:20' },
  ];

  const result: TimelineEntry[] = [];
  lessons.forEach((l, index) => {
    if (index === 2) {
      result.push({
        kind: 'break',
        id: `${prefix}-brk-1`,
        title: breakTitle,
        startTime: '09:35',
        endTime: '09:50',
        durationMinutes: 15,
      });
    }
    const slot = slots[index] ?? { start: '11:35', end: '12:20' };
    result.push({
      kind: 'lesson',
      id: `${prefix}-l-${index + 1}`,
      period: index + 1,
      subject: l.subject,
      teacher: l.teacher,
      room: l.room,
      startTime: slot.start,
      endTime: slot.end,
      durationMinutes: 45,
      state: l.state ?? 'upcoming',
      remainingMinutes: l.remaining,
      progressPercent: l.progress,
    });
  });

  return result;
}

export const TIMETABLE_WEEKS: TimetableWeek[] = [
  {
    id: 'week-prev',
    title: 'الأسبوع السابق',
    rangeLabel: '29 نوفمبر – 3 ديسمبر 2026',
    isCurrentWeek: false,
    days: [
      {
        key: 'sun',
        dayName: 'الأحد',
        shortName: 'أحد',
        dateNumber: '29',
        fullDateLabel: '29 نوفمبر',
        isToday: false,
        entries: makeDayEntries('pw-sun', [
          { subject: 'التربية الإسلامية', teacher: 'أ. عبدالله المقطري', room: 'قاعة 204', state: 'completed' },
          { subject: 'الرياضيات', teacher: 'أ. خالد السالمي', room: 'قاعة 204', state: 'completed' },
          { subject: 'اللغة الإنجليزية', teacher: 'أ. سامي الحميري', room: 'قاعة 204', state: 'completed' },
          { subject: 'الاجتماعيات', teacher: 'أ. طارق اليافعي', room: 'قاعة 204', state: 'completed' },
        ]),
      },
      {
        key: 'mon',
        dayName: 'الاثنين',
        shortName: 'اثنين',
        dateNumber: '30',
        fullDateLabel: '30 نوفمبر',
        isToday: false,
        entries: makeDayEntries('pw-mon', [
          { subject: 'العلوم', teacher: 'أ. أحمد الحضرمي', room: 'مختبر العلوم', state: 'completed' },
          { subject: 'اللغة العربية', teacher: 'أ. محمد العمري', room: 'قاعة 204', state: 'completed' },
          { subject: 'الرياضيات', teacher: 'أ. خالد السالمي', room: 'قاعة 204', state: 'completed' },
          { subject: 'الحاسوب', teacher: 'أ. يونس العبسي', room: 'معمل الحاسوب', state: 'completed' },
        ]),
      },
      {
        key: 'tue',
        dayName: 'الثلاثاء',
        shortName: 'ثلاثاء',
        dateNumber: '1',
        fullDateLabel: '1 ديسمبر',
        isToday: false,
        entries: makeDayEntries('pw-tue', [
          { subject: 'الرياضيات', teacher: 'أ. خالد السالمي', room: 'قاعة 204', state: 'completed' },
          { subject: 'اللغة العربية', teacher: 'أ. محمد العمري', room: 'قاعة 204', state: 'completed' },
          { subject: 'العلوم', teacher: 'أ. أحمد الحضرمي', room: 'مختبر العلوم', state: 'completed' },
          { subject: 'اللغة الإنجليزية', teacher: 'أ. سامي الحميري', room: 'قاعة 204', state: 'completed' },
        ]),
      },
      {
        key: 'wed',
        dayName: 'الأربعاء',
        shortName: 'أربعاء',
        dateNumber: '2',
        fullDateLabel: '2 ديسمبر',
        isToday: false,
        entries: makeDayEntries('pw-wed', [
          { subject: 'التربية الإسلامية', teacher: 'أ. عبدالله المقطري', room: 'قاعة 204', state: 'completed' },
          { subject: 'الرياضيات', teacher: 'أ. خالد السالمي', room: 'قاعة 204', state: 'completed' },
          { subject: 'اللغة العربية', teacher: 'أ. محمد العمري', room: 'قاعة 204', state: 'completed' },
          { subject: 'الاجتماعيات', teacher: 'أ. طارق اليافعي', room: 'قاعة 204', state: 'completed' },
        ]),
      },
      {
        key: 'thu',
        dayName: 'الخميس',
        shortName: 'خميس',
        dateNumber: '3',
        fullDateLabel: '3 ديسمبر',
        isToday: false,
        entries: makeDayEntries('pw-thu', [
          { subject: 'اللغة الإنجليزية', teacher: 'أ. سامي الحميري', room: 'قاعة 204', state: 'completed' },
          { subject: 'العلوم', teacher: 'أ. أحمد الحضرمي', room: 'مختبر العلوم', state: 'completed' },
          { subject: 'الحاسوب', teacher: 'أ. يونس العبسي', room: 'معمل الحاسوب', state: 'completed' },
          { subject: 'الذكاء الاصطناعي', teacher: 'أ. لقاء طارق التميمي', room: 'معمل الذكاء الاصطناعي', state: 'completed' },
        ]),
      },
      {
        key: 'fri',
        dayName: 'الجمعة',
        shortName: 'جمعة',
        dateNumber: '4',
        fullDateLabel: '4 ديسمبر',
        isToday: false,
        entries: [],
      },
    ],
  },
  {
    id: 'week-current',
    title: 'الأسبوع الحالي',
    rangeLabel: '6 – 10 ديسمبر 2026',
    isCurrentWeek: true,
    days: [
      {
        key: 'sun',
        dayName: 'الأحد',
        shortName: 'أحد',
        dateNumber: '6',
        fullDateLabel: '6 ديسمبر',
        isToday: false,
        entries: makeDayEntries('cw-sun', [
          { subject: 'التربية الإسلامية', teacher: 'أ. عبدالله المقطري', room: 'قاعة 204', state: 'completed' },
          { subject: 'الرياضيات', teacher: 'أ. خالد السالمي', room: 'قاعة 204', state: 'completed' },
          { subject: 'اللغة الإنجليزية', teacher: 'أ. سامي الحميري', room: 'قاعة 204', state: 'completed' },
          { subject: 'الاجتماعيات', teacher: 'أ. طارق اليافعي', room: 'قاعة 204', state: 'completed' },
          { subject: 'اللغة العربية', teacher: 'أ. محمد العمري', room: 'قاعة 204', state: 'completed' },
        ]),
      },
      {
        key: 'mon',
        dayName: 'الاثنين',
        shortName: 'اثنين',
        dateNumber: '7',
        fullDateLabel: '7 ديسمبر',
        isToday: false,
        entries: makeDayEntries('cw-mon', [
          { subject: 'العلوم', teacher: 'أ. أحمد الحضرمي', room: 'مختبر العلوم', state: 'completed' },
          { subject: 'اللغة العربية', teacher: 'أ. محمد العمري', room: 'قاعة 204', state: 'completed' },
          { subject: 'الرياضيات', teacher: 'أ. خالد السالمي', room: 'قاعة 204', state: 'completed' },
          { subject: 'الحاسوب', teacher: 'أ. يونس العبسي', room: 'معمل الحاسوب', state: 'completed' },
          { subject: 'التربية الإسلامية', teacher: 'أ. عبدالله المقطري', room: 'قاعة 204', state: 'completed' },
        ]),
      },
      {
        key: 'tue',
        dayName: 'الثلاثاء',
        shortName: 'ثلاثاء',
        dateNumber: '8',
        fullDateLabel: '8 ديسمبر',
        isToday: true,
        entries: makeDayEntries('cw-tue', [
          { subject: 'الرياضيات', teacher: 'أ. خالد السالمي', room: 'قاعة 204', state: 'completed' },
          {
            subject: 'اللغة العربية',
            teacher: 'أ. محمد العمري',
            room: 'قاعة 204',
            state: 'current',
            remaining: 23,
            progress: 49,
          },
          { subject: 'العلوم', teacher: 'أ. أحمد الحضرمي', room: 'مختبر العلوم', state: 'next' },
          { subject: 'اللغة الإنجليزية', teacher: 'أ. سامي الحميري', room: 'قاعة 204', state: 'upcoming' },
          { subject: 'الاجتماعيات', teacher: 'أ. طارق اليافعي', room: 'قاعة 204', state: 'upcoming' },
        ]),
      },
      {
        key: 'wed',
        dayName: 'الأربعاء',
        shortName: 'أربعاء',
        dateNumber: '9',
        fullDateLabel: '9 ديسمبر',
        isToday: false,
        entries: makeDayEntries('cw-wed', [
          { subject: 'التربية الإسلامية', teacher: 'أ. عبدالله المقطري', room: 'قاعة 204', state: 'upcoming' },
          { subject: 'الرياضيات', teacher: 'أ. خالد السالمي', room: 'قاعة 204', state: 'upcoming' },
          { subject: 'اللغة العربية', teacher: 'أ. محمد العمري', room: 'قاعة 204', state: 'upcoming' },
          { subject: 'العلوم', teacher: 'أ. أحمد الحضرمي', room: 'مختبر العلوم', state: 'upcoming' },
          { subject: 'اللغة الإنجليزية', teacher: 'أ. سامي الحميري', room: 'قاعة 204', state: 'upcoming' },
        ]),
      },
      {
        key: 'thu',
        dayName: 'الخميس',
        shortName: 'خميس',
        dateNumber: '10',
        fullDateLabel: '10 ديسمبر',
        isToday: false,
        entries: makeDayEntries('cw-thu', [
          { subject: 'اللغة الإنجليزية', teacher: 'أ. سامي الحميري', room: 'قاعة 204', state: 'upcoming' },
          { subject: 'الاجتماعيات', teacher: 'أ. طارق اليافعي', room: 'قاعة 204', state: 'upcoming' },
          { subject: 'الحاسوب', teacher: 'أ. يونس العبسي', room: 'معمل الحاسوب', state: 'upcoming' },
          { subject: 'الذكاء الاصطناعي', teacher: 'أ. لقاء طارق التميمي', room: 'معمل الذكاء الاصطناعي', state: 'upcoming' },
          { subject: 'التربية الرياضية', teacher: 'أ. عادل السياغي', room: 'الملعب الرياضي', state: 'upcoming' },
        ]),
      },
      {
        key: 'fri',
        dayName: 'الجمعة',
        shortName: 'جمعة',
        dateNumber: '11',
        fullDateLabel: '11 ديسمبر',
        isToday: false,
        entries: [],
      },
    ],
  },
  {
    id: 'week-next',
    title: 'الأسبوع القادم',
    rangeLabel: '13 – 17 ديسمبر 2026',
    isCurrentWeek: false,
    days: [
      {
        key: 'sun',
        dayName: 'الأحد',
        shortName: 'أحد',
        dateNumber: '13',
        fullDateLabel: '13 ديسمبر',
        isToday: false,
        entries: makeDayEntries('nw-sun', [
          { subject: 'الرياضيات', teacher: 'أ. خالد السالمي', room: 'قاعة 204 (اختبار دوري)', state: 'upcoming' },
          { subject: 'التربية الإسلامية', teacher: 'أ. عبدالله المقطري', room: 'قاعة 204', state: 'upcoming' },
          { subject: 'اللغة الإنجليزية', teacher: 'أ. سامي الحميري', room: 'قاعة 204', state: 'upcoming' },
          { subject: 'الاجتماعيات', teacher: 'أ. طارق اليافعي', room: 'قاعة 204', state: 'upcoming' },
        ]),
      },
      {
        key: 'mon',
        dayName: 'الاثنين',
        shortName: 'اثنين',
        dateNumber: '14',
        fullDateLabel: '14 ديسمبر',
        isToday: false,
        entries: makeDayEntries('nw-mon', [
          { subject: 'العلوم', teacher: 'أ. أحمد الحضرمي', room: 'مختبر العلوم', state: 'upcoming' },
          { subject: 'اللغة العربية', teacher: 'أ. محمد العمري', room: 'قاعة 204', state: 'upcoming' },
          { subject: 'الرياضيات', teacher: 'أ. خالد السالمي', room: 'قاعة 204', state: 'upcoming' },
          { subject: 'الحاسوب', teacher: 'أ. يونس العبسي', room: 'معمل الحاسوب', state: 'upcoming' },
        ]),
      },
      {
        key: 'tue',
        dayName: 'الثلاثاء',
        shortName: 'ثلاثاء',
        dateNumber: '15',
        fullDateLabel: '15 ديسمبر',
        isToday: false,
        entries: makeDayEntries('nw-tue', [
          { subject: 'اللغة العربية', teacher: 'أ. محمد العمري', room: 'قاعة 204 (تقييم قواعد)', state: 'upcoming' },
          { subject: 'الرياضيات', teacher: 'أ. خالد السالمي', room: 'قاعة 204', state: 'upcoming' },
          { subject: 'العلوم', teacher: 'أ. أحمد الحضرمي', room: 'مختبر العلوم', state: 'upcoming' },
          { subject: 'اللغة الإنجليزية', teacher: 'أ. سامي الحميري', room: 'قاعة 204', state: 'upcoming' },
        ]),
      },
      {
        key: 'wed',
        dayName: 'الأربعاء',
        shortName: 'أربعاء',
        dateNumber: '16',
        fullDateLabel: '16 ديسمبر',
        isToday: false,
        entries: makeDayEntries('nw-wed', [
          { subject: 'العلوم', teacher: 'أ. أحمد الحضرمي', room: 'مختبر العلوم (عملي)', state: 'upcoming' },
          { subject: 'الرياضيات', teacher: 'أ. خالد السالمي', room: 'قاعة 204', state: 'upcoming' },
          { subject: 'اللغة العربية', teacher: 'أ. محمد العمري', room: 'قاعة 204', state: 'upcoming' },
          { subject: 'التربية الإسلامية', teacher: 'أ. عبدالله المقطري', room: 'قاعة 204', state: 'upcoming' },
        ]),
      },
      {
        key: 'thu',
        dayName: 'الخميس',
        shortName: 'خميس',
        dateNumber: '17',
        fullDateLabel: '17 ديسمبر',
        isToday: false,
        entries: makeDayEntries('nw-thu', [
          { subject: 'اللغة الإنجليزية', teacher: 'أ. سامي الحميري', room: 'قاعة 204 (استماع)', state: 'upcoming' },
          { subject: 'الاجتماعيات', teacher: 'أ. طارق اليافعي', room: 'قاعة 204', state: 'upcoming' },
          { subject: 'الحاسوب', teacher: 'أ. يونس العبسي', room: 'معمل الحاسوب', state: 'upcoming' },
          { subject: 'الذكاء الاصطناعي', teacher: 'أ. لقاء طارق التميمي', room: 'معمل الذكاء الاصطناعي', state: 'upcoming' },
          { subject: 'التربية الرياضية', teacher: 'أ. عادل السياغي', room: 'الملعب الرياضي', state: 'upcoming' },
        ]),
      },
      {
        key: 'fri',
        dayName: 'الجمعة',
        shortName: 'جمعة',
        dateNumber: '18',
        fullDateLabel: '18 ديسمبر',
        isToday: false,
        entries: [],
      },
    ],
  },
];
