import React from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import { Box, Typography, Button } from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { DashboardLayout } from '../../../components/dashboard/DashboardLayout';
import { CoursePlayer } from '../../../components/student/CoursePlayer';
import { useCourses } from '../../../context/CourseContext';
import { useLanguage } from '../../../context/LanguageContext';

export default function CoursePlayerPage() {
  const router = useRouter();
  const { courseId } = router.query;
  const { getCourseById, courses } = useCourses();
  const { t, language } = useLanguage();

  const course = (courseId && typeof courseId === 'string' ? getCourseById(courseId) : null) || courses[0];

  return (
    <DashboardLayout title={language === 'hi' ? 'संस्कृत व्याख्यान प्लेयर' : 'Course Video Player'}>
      <Head>
        <title>
          {course ? (language === 'hi' ? course.titleHi : course.title) : 'Course Player'} | {t.brand.name}
        </title>
      </Head>

      {course ? (
        <CoursePlayer course={course} />
      ) : (
        <Box sx={{ p: 4, textAlign: 'center' }}>
          <Typography variant="h6" gutterBottom>
            {language === 'hi' ? 'कोर्स नहीं मिला' : 'Course not found'}
          </Typography>
          <Button
            variant="contained"
            color="primary"
            startIcon={<ArrowBackIcon />}
            onClick={() => router.push('/dashboard/courses')}
          >
            {language === 'hi' ? 'कोर्स सूची पर जाएं' : 'Back to Courses'}
          </Button>
        </Box>
      )}
    </DashboardLayout>
  );
}

