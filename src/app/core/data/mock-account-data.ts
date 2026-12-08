import {
  FamilyAccountInfo,
  StudentExtendedProfile,
  SupportTicket,
} from '../models/account.models';

export const FAMILY_ACCOUNT: FamilyAccountInfo = {
  accountCode: 'FAM-1447-082',
  guardianName: 'أ. محمد علي السالمي',
  phone: '777 450 218',
  email: 'm.alsalmi@anwar-school.edu.ye',
  city: 'صنعاء — الجمهورية اليمنية',
};

export const STUDENT_EXTENDED_PROFILES: Record<string, StudentExtendedProfile> = {
  'student-ahmed': {
    studentId: 'student-ahmed',
    fullName: 'أحمد محمد علي السالمي',
    studentNumber: '2026-0714',
    birthDate: '14 مارس 2013',
    gender: 'ذكر',
    grade: 'الصف السابع الأساسي',
    classroom: 'الشعبة أ — قاعة 204',
    academicYear: '1447 - 1448 هـ',
    enrollmentStatus: 'منتظم ومقيّد',
    guardianName: 'أ. محمد علي السالمي',
    guardianRelation: 'الأب (ولي الأمر)',
    guardianPhone: '777 450 218',
    guardianEmail: 'm.alsalmi@anwar-school.edu.ye',
  },
  'student-sara': {
    studentId: 'student-sara',
    fullName: 'سارة محمد علي السالمي',
    studentNumber: '2026-0428',
    birthDate: '22 سبتمبر 2016',
    gender: 'أنثى',
    grade: 'الصف الرابع الأساسي',
    classroom: 'الشعبة ب — قاعة 108',
    academicYear: '1447 - 1448 هـ',
    enrollmentStatus: 'منتظمة ومقيّدة',
    guardianName: 'أ. محمد علي السالمي',
    guardianRelation: 'الأب (ولي الأمر)',
    guardianPhone: '777 450 218',
    guardianEmail: 'm.alsalmi@anwar-school.edu.ye',
  },
};

export const SCHOOL_CONTACT_INFO = {
  phone: '01-458-920',
  mobile: '777 100 880',
  email: 'info@anwar-almaarifa.edu.ye',
  workingHours: 'الأحد – الخميس • 07:30 ص – 01:30 م',
  address: 'محافظة تعز - دمنة خدير - الشارع العام - عمارة العثماني',
  aboutVision:
    'صرح تعليمي يسعى إلى بناء جيل واعٍ ومتميز بالعلم والمعرفة، من خلال توفير بيئة تعليمية محفزة تهتم بالتحصيل العلمي وتنمية مهارات الطلاب وقدراتهم، وتشجع على الإبداع والمشاركة في الأنشطة والمسابقات التعليمية، لإعداد جيل يساهم في بناء المجتمع وصناعة المستقبل.',
  aboutPhones: ['777666814', '777666815'] as readonly string[],
  aboutSlogan: 'صرح تربوي ... لمستقبل مشرق ✨✨✨',
  appVersion: 'الإصدار 1.0 • نموذج العرض التفاعلي',
};

export const APP_COPYRIGHT_INFO = {
  statement: 'جميع الحقوق محفوظة ومملوكة للمهندس تركي محمد الشميري',
  phone: '779341222',
} as const;

export const MOCK_SUPPORT_TICKETS: SupportTicket[] = [
  {
    id: 'tk-1',
    ticketCode: 'SUP-2041',
    title: 'استفسار حول خط الحافلة المدرسية للفصل الأول',
    category: 'admin',
    categoryLabel: 'تواصل إداري',
    status: 'in_progress',
    statusLabel: 'قيد المعالجة',
    createdAt: 'أمس • 10:15 ص',
    messages: [
      {
        id: 'm-1',
        senderRole: 'parent',
        senderName: 'أ. محمد السالمي',
        text: 'السلام عليكم، نرجو توضيح إمكانية تعديل نقطة استلام الطالب أحمد صباحاً إلى الشارع المجاور.',
        timestamp: 'أمس • 10:15 ص',
      },
      {
        id: 'm-2',
        senderRole: 'school',
        senderName: 'إدارة شؤون الطلاب',
        text: 'وعليكم السلام ورحمة الله، تم استلام طلبكم وتحويله لمشرف النقل المدرسي لمراجعة المسار وإفادتكم اليوم بإذن الله.',
        timestamp: 'أمس • 11:40 ص',
      },
    ],
  },
  {
    id: 'tk-2',
    ticketCode: 'SUP-2038',
    title: 'طلب نسخة مصدّقة من شهادة القيد الدراسي',
    category: 'admin',
    categoryLabel: 'تواصل إداري',
    status: 'new',
    statusLabel: 'جديد',
    createdAt: 'اليوم • 08:30 ص',
    attachmentName: 'بيانات-الطالب.pdf',
    messages: [
      {
        id: 'm-3',
        senderRole: 'parent',
        senderName: 'أ. محمد السالمي',
        text: 'نرجو تجهيز شهادة قيد رسمية مختومة للطالب أحمد محمد في الصف السابع الشعبة أ.',
        timestamp: 'اليوم • 08:30 ص',
      },
    ],
  },
  {
    id: 'tk-3',
    ticketCode: 'SUP-2019',
    title: 'تأخر وصول إشعارات الواجبات على الجوال',
    category: 'technical',
    categoryLabel: 'مشكلة تقنية',
    status: 'resolved',
    statusLabel: 'تم الحل',
    createdAt: '3 ديسمبر • 04:20 م',
    messages: [
      {
        id: 'm-4',
        senderRole: 'parent',
        senderName: 'أ. محمد السالمي',
        text: 'لاحظت أن تنبيه واجب الرياضيات وصل متأخراً، يرجى المراجعة.',
        timestamp: '3 ديسمبر • 04:20 م',
      },
      {
        id: 'm-5',
        senderRole: 'school',
        senderName: 'الدعم الفني',
        text: 'شكراً لتواصلكم، تم تحديث إعدادات الإشعارات الفورية لحسابكم والتحقق من وصولها بنجاح.',
        timestamp: '3 ديسمبر • 05:05 م',
      },
    ],
  },
];
