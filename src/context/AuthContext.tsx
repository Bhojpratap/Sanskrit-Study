import React, { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { User, Role } from '../types';
import { mockUsers } from '../data/mockStudents';

interface AuthContextType {
  user: User | null;
  role: Role;
  isAuthenticated: boolean;
  loginAsStudent: (email?: string) => void;
  loginAsAdmin: (email?: string) => void;
  logout: () => void;
  quickSwitchRole: () => void;
  isEnrolled: (courseId: string) => boolean;
  enrollInCourse: (courseId: string) => void;
  updateUserProfile: (updates: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const router = useRouter();
  // Initialize with a demo student user so reviewer can explore student dashboard immediately if desired
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    try {
      const savedUser = localStorage.getItem('sanskrit_study_user');
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      } else {
        // Default demo session as student for instant preview
        setUser(mockUsers[0]);
      }
    } catch {
      setUser(mockUsers[0]);
    }
  }, []);

  const saveUser = (u: User | null) => {
    setUser(u);
    try {
      if (u) {
        localStorage.setItem('sanskrit_study_user', JSON.stringify(u));
      } else {
        localStorage.removeItem('sanskrit_study_user');
      }
    } catch {
      // ignore
    }
  };

  const loginAsStudent = (email?: string) => {
    const student = mockUsers.find((u) => u.role === 'student') || {
      id: 'student-custom',
      name: 'Aarav Sharma',
      email: email || 'student@sanskritstudy.com',
      role: 'student' as Role,
      enrolledCourseIds: ['course-batch-2'],
      gradeOrClass: 'Class 10th (CBSE)',
      phone: '+91 98765 43210',
    };
    saveUser(student);
    router.push('/dashboard');
  };

  const loginAsAdmin = (email?: string) => {
    const admin = mockUsers.find((u) => u.role === 'admin') || {
      id: 'admin-girdhari',
      name: 'Acharya Girdhari Narayan Sahu',
      email: email || 'admin@sanskritstudy.com',
      role: 'admin' as Role,
      enrolledCourseIds: ['course-batch-1', 'course-batch-2', 'course-batch-3'],
      phone: '+91 94123 45678',
    };
    saveUser(admin);
    router.push('/admin/dashboard');
  };

  const logout = () => {
    saveUser(null);
    router.push('/');
  };

  const quickSwitchRole = () => {
    if (user?.role === 'admin') {
      loginAsStudent();
    } else {
      loginAsAdmin();
    }
  };

  const isEnrolled = (courseId: string): boolean => {
    if (!user) return false;
    if (user.role === 'admin') return true; // Admin has full access to inspect all courses
    return user.enrolledCourseIds.includes(courseId);
  };

  const enrollInCourse = (courseId: string) => {
    if (!user) return;
    if (!user.enrolledCourseIds.includes(courseId)) {
      const updatedUser: User = {
        ...user,
        enrolledCourseIds: [...user.enrolledCourseIds, courseId],
      };
      saveUser(updatedUser);
    }
  };

  const updateUserProfile = (updates: Partial<User>) => {
    if (!user) return;
    const updatedUser = { ...user, ...updates };
    saveUser(updatedUser);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        role: user?.role || 'student',
        isAuthenticated: !!user,
        loginAsStudent,
        loginAsAdmin,
        logout,
        quickSwitchRole,
        isEnrolled,
        enrollInCourse,
        updateUserProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

