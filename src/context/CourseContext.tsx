import React, { createContext, useContext, useState } from 'react';
import { CourseBatch, LiveClass, ChatMessage, Notice, PaymentTransaction } from '../types';
import { mockCourses } from '../data/mockCourses';
import { mockLiveClasses, initialLiveChatMessages } from '../data/mockLiveClasses';
import { mockNotices, mockTransactions, mockEnrolledStudents } from '../data/mockStudents';

interface CourseContextType {
  courses: CourseBatch[];
  liveClasses: LiveClass[];
  chatMessages: ChatMessage[];
  notices: Notice[];
  transactions: PaymentTransaction[];
  studentsList: typeof mockEnrolledStudents;
  completedLectureIds: string[];
  activeLiveClass: LiveClass | null;
  toggleLectureCompleted: (lectureId: string) => void;
  sendChatMessage: (senderName: string, role: 'student' | 'admin', text: string) => void;
  scheduleLiveClass: (newClass: Omit<LiveClass, 'id' | 'activeStudentsCount'>) => void;
  updateCourse: (courseId: string, updates: Partial<CourseBatch>) => void;
  addNotice: (notice: Omit<Notice, 'id' | 'date'>) => void;
  recordTransaction: (transaction: Omit<PaymentTransaction, 'id' | 'date'>) => string;
  addStudent: (student: any) => void;
  getCourseById: (courseId: string) => CourseBatch | undefined;
  getCourseProgress: (courseId: string) => number;
}

const CourseContext = createContext<CourseContextType | undefined>(undefined);

export const CourseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [courses, setCourses] = useState<CourseBatch[]>(mockCourses);
  const [liveClasses, setLiveClasses] = useState<LiveClass[]>(mockLiveClasses);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(initialLiveChatMessages);
  const [notices, setNotices] = useState<Notice[]>(mockNotices);
  const [transactions, setTransactions] = useState<PaymentTransaction[]>(mockTransactions);
  const [studentsList, setStudentsList] = useState(mockEnrolledStudents);
  const [completedLectureIds, setCompletedLectureIds] = useState<string[]>(['lec-101', 'lec-102', 'lec-201']);

  const toggleLectureCompleted = (lectureId: string) => {
    setCompletedLectureIds((prev) =>
      prev.includes(lectureId) ? prev.filter((id) => id !== lectureId) : [...prev, lectureId]
    );
  };

  const sendChatMessage = (senderName: string, role: 'student' | 'admin', text: string) => {
    const newMsg: ChatMessage = {
      id: 'msg-' + Date.now(),
      senderName,
      senderRole: role,
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isTeacher: role === 'admin',
    };
    setChatMessages((prev) => [...prev, newMsg]);
  };

  const scheduleLiveClass = (newClass: Omit<LiveClass, 'id' | 'activeStudentsCount'>) => {
    const created: LiveClass = {
      ...newClass,
      id: 'live-' + Date.now(),
      activeStudentsCount: 0,
    };
    setLiveClasses((prev) => [created, ...prev]);
  };

  const updateCourse = (courseId: string, updates: Partial<CourseBatch>) => {
    setCourses((prev) =>
      prev.map((c) => (c.id === courseId ? { ...c, ...updates } : c))
    );
  };

  const addNotice = (notice: Omit<Notice, 'id' | 'date'>) => {
    const created: Notice = {
      ...notice,
      id: 'not-' + Date.now(),
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
    };
    setNotices((prev) => [created, ...prev]);
  };

  const recordTransaction = (transaction: Omit<PaymentTransaction, 'id' | 'date'>): string => {
    const txnId = 'TXN-' + Math.floor(1000 + Math.random() * 9000);
    const created: PaymentTransaction = {
      ...transaction,
      id: txnId,
      date: new Date().toLocaleString(),
    };
    setTransactions((prev) => [created, ...prev]);
    return txnId;
  };

  const addStudent = (student: any) => {
    const newStudent = {
      id: 'std-' + Date.now(),
      enrollDate: 'Today',
      progress: 0,
      status: 'Active',
      ...student,
    };
    setStudentsList((prev) => [newStudent, ...prev]);
  };

  const getCourseById = (courseId: string) => {
    return courses.find((c) => c.id === courseId);
  };

  const getCourseProgress = (courseId: string): number => {
    const course = getCourseById(courseId);
    if (!course) return 0;
    const allLectures: string[] = [];
    course.chapters.forEach((ch) => {
      ch.lectures.forEach((lec) => allLectures.push(lec.id));
    });
    if (allLectures.length === 0) return 0;
    const completedCount = allLectures.filter((id) => completedLectureIds.includes(id)).length;
    return Math.round((completedCount / allLectures.length) * 100);
  };

  const activeLiveClass = liveClasses.find((lc) => lc.status === 'live') || liveClasses[0];

  return (
    <CourseContext.Provider
      value={{
        courses,
        liveClasses,
        chatMessages,
        notices,
        transactions,
        studentsList,
        completedLectureIds,
        activeLiveClass,
        toggleLectureCompleted,
        sendChatMessage,
        scheduleLiveClass,
        updateCourse,
        addNotice,
        recordTransaction,
        addStudent,
        getCourseById,
        getCourseProgress,
      }}
    >
      {children}
    </CourseContext.Provider>
  );
};

export const useCourses = () => {
  const context = useContext(CourseContext);
  if (!context) {
    throw new Error('useCourses must be used within a CourseProvider');
  }
  return context;
};

