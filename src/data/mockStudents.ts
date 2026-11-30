import { User, Notice, PaymentTransaction } from '../types';

export const mockUsers: User[] = [
  {
    id: 'user-std-1',
    name: 'Aarav Sharma',
    email: 'student@sanskritstudy.com',
    role: 'student',
    phone: '+91 98765 43210',
    gradeOrClass: 'Class 10th (CBSE)',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
    enrolledCourseIds: ['course-batch-2'],
  },
  {
    id: 'user-admin-1',
    name: 'Acharya Girdhari Narayan Sahu',
    email: 'admin@sanskritstudy.com',
    role: 'admin',
    phone: '+91 94123 45678',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    enrolledCourseIds: ['course-batch-1', 'course-batch-2', 'course-batch-3'],
  },
];

export const mockEnrolledStudents = [
  {
    id: 'std-101',
    name: 'Aarav Sharma',
    email: 'aarav.sharma@gmail.com',
    batchName: 'Class 9th & 10th Board + Advanced',
    batchId: 'course-batch-2',
    enrollDate: '12 Oct 2024',
    progress: 68,
    status: 'Active',
    phone: '+91 98765 43210',
  },
  {
    id: 'std-102',
    name: 'Priyanka Patel',
    email: 'priyanka.p@yahoo.com',
    batchName: 'Class 6th to 8th Sanskrit (Foundation)',
    batchId: 'course-batch-1',
    enrollDate: '15 Oct 2024',
    progress: 85,
    status: 'Active',
    phone: '+91 98111 22233',
  },
  {
    id: 'std-103',
    name: 'Siddharth Iyer',
    email: 'siddharth.iyer@gmail.com',
    batchName: '1-on-1 Sanskrit Mentorship',
    batchId: 'course-batch-3',
    enrollDate: '20 Oct 2024',
    progress: 45,
    status: 'Active',
    phone: '+91 99000 88776',
  },
  {
    id: 'std-104',
    name: 'Meera Deshmukh',
    email: 'meera.d@outlook.com',
    batchName: 'Class 9th & 10th Board + Advanced',
    batchId: 'course-batch-2',
    enrollDate: '24 Oct 2024',
    progress: 92,
    status: 'Active',
    phone: '+91 97654 32190',
  },
  {
    id: 'std-105',
    name: 'Devendra Pandey',
    email: 'dev.pandey@gmail.com',
    batchName: '1-on-1 Sanskrit Mentorship',
    batchId: 'course-batch-3',
    enrollDate: '01 Nov 2024',
    progress: 30,
    status: 'Active',
    phone: '+91 94321 09876',
  },
];

export const mockNotices: Notice[] = [
  {
    id: 'not-1',
    title: 'Special Pre-Board Sandhi Revision Class Scheduled',
    titleHi: 'विशेष प्री-बोर्ड संधि पुनरावृत्ति कक्षा का आयोजन',
    message: 'Acharya Ji will take an extra 90-minute marathon class this Saturday at 6:00 PM on Sandhi shortcuts.',
    messageHi: 'आचार्य जी इस शनिवार सायं ६:०० बजे संधि के सरल सूत्रों पर ९० मिनट की विशेष मैराथन क्लास लेंगे।',
    date: '14 Nov 2024',
    urgent: true,
  },
  {
    id: 'not-2',
    title: 'Download New Shemushi Chapter 5 Notes & Sample Questions',
    titleHi: 'शेमुषी पाठ ५ के नवीन हस्तलिखित नोट्स और प्रश्नोत्तर डाउनलोड करें',
    message: 'Handwritten Hindi translation with grammatical analysis of all shlokas has been uploaded to the notes section.',
    messageHi: 'सभी श्लोकों के व्याकरणिक विश्लेषण एवं हिंदी अनुवाद सहित नोट्स अध्ययन सामग्री अनुभाग में अपलोड कर दिए गए हैं।',
    date: '11 Nov 2024',
    urgent: false,
  },
];

export const mockTransactions: PaymentTransaction[] = [
  {
    id: 'TXN-9841',
    courseId: 'course-batch-2',
    courseTitle: 'Class 9th & 10th Board + Advanced',
    amount: 2499,
    paymentMethod: 'UPI',
    status: 'Success',
    date: '14 Nov 2024, 02:15 PM',
    studentName: 'Aarav Sharma',
    studentEmail: 'student@sanskritstudy.com',
  },
  {
    id: 'TXN-9840',
    courseId: 'course-batch-3',
    courseTitle: '1-on-1 Sanskrit Mentorship',
    amount: 9499,
    paymentMethod: 'Card',
    status: 'Success',
    date: '13 Nov 2024, 11:30 AM',
    studentName: 'Siddharth Iyer',
    studentEmail: 'siddharth.iyer@gmail.com',
  },
];

