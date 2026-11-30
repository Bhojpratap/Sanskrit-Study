export type Role = 'student' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
  phone?: string;
  enrolledCourseIds: string[];
  gradeOrClass?: string;
}

export interface Lecture {
  id: string;
  title: string;
  titleHi: string;
  duration: string;
  videoUrl: string; // Embed or stream link
  completed: boolean;
  notesPdfUrl?: string;
  description: string;
  descriptionHi: string;
}

export interface Chapter {
  id: string;
  title: string;
  titleHi: string;
  lectures: Lecture[];
}

export interface SyllabusWeek {
  weekNumber: number;
  topic: string;
  topicHi: string;
  details: string[];
  detailsHi: string[];
}

export interface SyllabusMonth {
  monthNumber: number;
  monthTitle: string;
  monthTitleHi: string;
  theme: string;
  themeHi: string;
  weeks: SyllabusWeek[];
}

export interface CourseBatch {
  id: string;
  batchCode: 'batch_6_8' | 'batch_9_10' | 'batch_1_on_1';
  title: string;
  titleHi: string;
  subtitle: string;
  subtitleHi: string;
  targetAudience: string;
  targetAudienceHi: string;
  price: number;
  originalPrice: number;
  rating: number;
  reviewsCount: number;
  durationWeeks: number;
  totalLectures: number;
  liveClassesPerWeek: number;
  batchTiming: string;
  batchTimingHi: string;
  features: string[];
  featuresHi: string[];
  tag: string;
  tagHi: string;
  badge?: string;
  chapters: Chapter[];
  thumbnail: string;
  syllabusMonths?: SyllabusMonth[];
}

export interface LiveClass {
  id: string;
  courseBatchId: string;
  courseTitle: string;
  courseTitleHi: string;
  topic: string;
  topicHi: string;
  instructorName: string;
  date: string;
  time: string;
  durationMinutes: number;
  status: 'upcoming' | 'live' | 'completed';
  meetingRoomId: string;
  activeStudentsCount: number;
}

export interface ChatMessage {
  id: string;
  senderName: string;
  senderRole: Role;
  text: string;
  timestamp: string;
  isTeacher?: boolean;
}

export interface Notice {
  id: string;
  title: string;
  titleHi: string;
  message: string;
  messageHi: string;
  date: string;
  urgent?: boolean;
}

export interface PaymentTransaction {
  id: string;
  courseId: string;
  courseTitle: string;
  amount: number;
  paymentMethod: 'UPI' | 'Card' | 'NetBanking';
  status: 'Success' | 'Pending' | 'Failed';
  date: string;
  studentName: string;
  studentEmail: string;
}

