import React, { useState } from 'react';
import Link from 'next/link';
import Head from 'next/head';
import {
  Box,
  Grid,
  Card,
  CardContent,
  Typography,
  Button,
  Chip,
  Tabs,
  Tab,
  LinearProgress,
  useTheme,
} from '@mui/material';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import { DashboardLayout } from '../../components/dashboard/DashboardLayout';
import { useLanguage } from '../../context/LanguageContext';
import { useThemeMode } from '../../context/ThemeModeContext';
import { useAuth } from '../../context/AuthContext';
import { useCourses } from '../../context/CourseContext';
import { CoursePurchaseModal } from '../../components/student/CoursePurchaseModal';
import { CourseBatch } from '../../types';
import { paletteTokens } from '../../theme';

export default function MyCoursesPage() {
  const { t, language } = useLanguage();
  const { mode } = useThemeMode();
  const theme = useTheme();
  const { user } = useAuth();
  const { courses, getCourseProgress } = useCourses();

  const [tab, setTab] = useState(0); // 0: All, 1: Enrolled, 2: Available
  const [selectedForPurchase, setSelectedForPurchase] = useState<CourseBatch | null>(null);

  const enrolledCourseIds = user?.enrolledCourseIds || [];

  const filteredCourses = courses.filter((c) => {
    const isEnrolled = enrolledCourseIds.includes(c.id);
    if (tab === 1) return isEnrolled;
    if (tab === 2) return !isEnrolled;
    return true;
  });

  return (
    <DashboardLayout title={t.dashboard.myCourses}>
      <Head>
        <title>{t.dashboard.myCourses} | {t.brand.name}</title>
      </Head>

      <Box sx={{ mb: 4 }}>
        <Box sx={{ mb: 3 }}>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 900,
              color: mode === 'light' ? paletteTokens.textPrimary : paletteTokens.textLight,
              textTransform: 'uppercase',
              letterSpacing: '-0.02em',
            }}
          >
            {language === 'hi' ? 'संस्कृत अध्ययन बैच' : 'Sanskrit Study Batches'}
          </Typography>
          <Typography variant="body2" sx={{ color: paletteTokens.textMuted }}>
            {language === 'hi'
              ? 'अपने नामांकित बैच का अध्ययन जारी रखें या नए ३-माह बैच में प्रवेश लें।'
              : 'Access your active curriculums, 3-month syllabi, or enroll in new programs.'}
          </Typography>
        </Box>

        <Box
          sx={{
            mb: 4,
            p: 0.5,
            borderRadius: '9999px',
            backgroundColor: paletteTokens.bgSecondary,
            display: 'inline-block',
            border: `1px solid ${paletteTokens.borderDivider}`,
          }}
        >
          <Tabs
            value={tab}
            onChange={(_, val) => setTab(val)}
            sx={{
              minHeight: 40,
              '& .MuiTabs-indicator': { display: 'none' },
              '& .MuiTab-root': {
                minHeight: 40,
                borderRadius: '9999px',
                fontWeight: 800,
                fontSize: '0.8rem',
                px: 2.5,
                textTransform: 'uppercase',
                color: paletteTokens.textMuted,
                '&.Mui-selected': {
                  backgroundColor: paletteTokens.coral,
                  color: `${paletteTokens.textLight} !important`,
                  boxShadow: '0 4px 12px rgba(242, 84, 45, 0.25)',
                },
              },
            }}
          >
            <Tab label={language === 'hi' ? 'सभी बैच (3)' : 'All Batches (3)'} />
            <Tab
              label={`${language === 'hi' ? 'मेरे नामांकित' : 'My Enrolled'} (${enrolledCourseIds.length})`}
            />
            <Tab
              label={`${language === 'hi' ? 'उपलब्ध बैच' : 'Explore New'} (${courses.length - enrolledCourseIds.length})`}
            />
          </Tabs>
        </Box>

        {/* Small Compact Course Cards with Minimum Content */}
        <Grid container spacing={3}>
          {filteredCourses.map((course) => {
            const isEnrolled = enrolledCourseIds.includes(course.id);
            const progress = getCourseProgress(course.id);

            return (
              <Grid item xs={12} md={4} key={course.id}>
                <Card
                  elevation={0}
                  sx={{
                    borderRadius: '24px',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    overflow: 'hidden',
                    p: 0,
                    backgroundColor: mode === 'light' ? paletteTokens.textLight : '#2A201B',
                    border: '1px solid',
                    borderColor: isEnrolled ? paletteTokens.coral : paletteTokens.borderDivider,
                    boxShadow: '0 8px 24px rgba(44, 34, 30, 0.05)',
                    transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: '0 16px 34px rgba(44, 34, 30, 0.09)',
                      '& .course-thumb-img': {
                        transform: 'scale(1.06)',
                      },
                    },
                  }}
                >
                  {/* Full-Bleed Edge-to-Edge Image */}
                  <Box
                    sx={{
                      height: 170,
                      width: '100%',
                      position: 'relative',
                      overflow: 'hidden',
                    }}
                  >
                    <Box
                      component="img"
                      src={course.thumbnail}
                      alt={course.title}
                      className="course-thumb-img"
                      sx={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        display: 'block',
                        transition: 'transform 0.4s ease',
                      }}
                    />
                    <Box
                      sx={{
                        position: 'absolute',
                        inset: 0,
                        background: 'linear-gradient(to top, rgba(44, 34, 30, 0.75) 0%, rgba(44, 34, 30, 0.05) 50%, rgba(44, 34, 30, 0.3) 100%)',
                        pointerEvents: 'none',
                      }}
                    />

                    <Box sx={{ position: 'absolute', top: 14, left: 14, zIndex: 1 }}>
                      <Chip
                        label={course.batchCode}
                        size="small"
                        sx={{
                          backgroundColor: 'rgba(255,255,255,0.92)',
                          color: '#2C221E',
                          fontWeight: 800,
                          fontSize: '0.68rem',
                          borderRadius: 9999,
                        }}
                      />
                    </Box>

                    {isEnrolled && (
                      <Chip
                        icon={<CheckCircleIcon sx={{ fontSize: '0.9rem !important', color: '#fff !important' }} />}
                        label={language === 'hi' ? 'नामांकित' : 'Enrolled'}
                        size="small"
                        sx={{
                          position: 'absolute',
                          top: 14,
                          right: 14,
                          zIndex: 1,
                          fontWeight: 800,
                          borderRadius: 9999,
                          backgroundColor: '#16A34A',
                          color: '#fff',
                        }}
                      />
                    )}
                  </Box>

                  {/* Compact Card Content */}
                  <CardContent sx={{ p: 2.5, flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <Box sx={{ mb: 1.5 }}>
                      <Typography variant="h6" fontWeight={900} sx={{ lineHeight: 1.25, mb: 0.8, fontSize: '1.02rem', letterSpacing: '-0.01em' }}>
                        {language === 'hi' ? course.titleHi : course.title}
                      </Typography>
                      <Typography variant="body2" sx={{ color: paletteTokens.textMuted, lineHeight: 1.45, fontSize: '0.82rem', mb: 1.5, minHeight: 38 }}>
                        {language === 'hi' ? course.subtitleHi : course.subtitle}
                      </Typography>

                      <Box
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          p: 1,
                          px: 1.4,
                          borderRadius: '12px',
                          backgroundColor: paletteTokens.bgSecondary,
                          mb: 1.5,
                        }}
                      >
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
                          <CalendarMonthIcon sx={{ fontSize: 15, color: paletteTokens.coral }} />
                          <Typography variant="caption" fontWeight={800} sx={{ color: paletteTokens.textPrimary }}>
                            {language === 'hi' ? '३ माह का कोर्स' : '3-Month Batch'}
                          </Typography>
                        </Box>
                        <Typography variant="caption" fontWeight={800} sx={{ color: paletteTokens.coral }}>
                          {course.totalLectures} {language === 'hi' ? 'लेक्चर्स' : 'Lecs'}
                        </Typography>
                      </Box>
                    </Box>

                    {isEnrolled ? (
                      <Box sx={{ pt: 1.5, borderTop: `1px solid ${paletteTokens.borderDivider}` }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                          <Typography variant="caption" sx={{ color: paletteTokens.textMuted, fontWeight: 700 }}>
                            {t.dashboard.syllabusProgress}
                          </Typography>
                          <Typography variant="caption" fontWeight={900} sx={{ color: paletteTokens.coral }}>
                            {progress}%
                          </Typography>
                        </Box>
                        <LinearProgress
                          variant="determinate"
                          value={progress}
                          sx={{
                            height: 6,
                            borderRadius: 9999,
                            mb: 1.5,
                            backgroundColor: 'rgba(242, 84, 45, 0.15)',
                            '& .MuiLinearProgress-bar': {
                              backgroundColor: paletteTokens.coral,
                            },
                          }}
                        />
                        <Box sx={{ display: 'flex', gap: 1 }}>
                          <Button
                            component={Link}
                            href={`/dashboard/player/${course.id}`}
                            variant="contained"
                            fullWidth
                            size="small"
                            startIcon={<PlayArrowIcon />}
                            sx={{
                              fontWeight: 800,
                              borderRadius: 9999,
                              backgroundColor: paletteTokens.coral,
                              color: paletteTokens.textLight,
                              py: 0.8,
                              fontSize: '0.75rem',
                              '&:hover': { backgroundColor: '#D9431E' },
                            }}
                          >
                            {t.dashboard.resumeLecture}
                          </Button>
                          <Button
                            component={Link}
                            href={`/courses/${course.id}`}
                            variant="outlined"
                            size="small"
                            sx={{
                              borderRadius: 9999,
                              fontWeight: 700,
                              fontSize: '0.72rem',
                              borderColor: paletteTokens.borderDivider,
                              color: paletteTokens.textMuted,
                              whiteSpace: 'nowrap',
                              '&:hover': { borderColor: paletteTokens.coral, color: paletteTokens.coral },
                            }}
                          >
                            {language === 'hi' ? 'विवरण' : 'Details'}
                          </Button>
                        </Box>
                      </Box>
                    ) : (
                      <Box sx={{ pt: 1.5, borderTop: `1px solid ${paletteTokens.borderDivider}` }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
                          <Typography variant="caption" sx={{ color: paletteTokens.textMuted, fontWeight: 600 }}>
                            {language === 'hi' ? '३ माह संपूर्ण शुल्क:' : '3-Month Fee:'}
                          </Typography>
                          <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 0.8 }}>
                            <Typography variant="caption" sx={{ textDecoration: 'line-through', color: paletteTokens.textMuted, fontWeight: 600 }}>
                              ₹{course.originalPrice}
                            </Typography>
                            <Typography variant="subtitle1" fontWeight={900} sx={{ color: paletteTokens.coral }}>
                              ₹{course.price}
                            </Typography>
                          </Box>
                        </Box>
                        <Box sx={{ display: 'flex', gap: 1.2, alignItems: 'stretch' }}>
                          <Button
                            component={Link}
                            href={`/courses/${course.id}`}
                            variant="outlined"
                            sx={{
                              flex: 1,
                              borderRadius: 9999,
                              fontWeight: 800,
                              fontSize: '0.82rem',
                              py: 1,
                              border: `1.5px solid ${mode === 'light' ? '#D5C2B5' : 'rgba(255,255,255,0.2)'}`,
                              backgroundColor: mode === 'light' ? '#FFFDFB' : 'transparent',
                              color: mode === 'light' ? '#2C221E' : '#FFFDFB',
                              textTransform: 'none',
                              letterSpacing: '0.01em',
                              boxShadow: '0 2px 6px rgba(44, 34, 30, 0.04)',
                              transition: 'all 0.2s ease',
                              '&:hover': {
                                borderColor: paletteTokens.coral,
                                color: paletteTokens.coral,
                                backgroundColor: mode === 'light' ? '#FFF9F5' : 'rgba(242, 84, 45, 0.08)',
                                transform: 'translateY(-1px)',
                              },
                            }}
                          >
                            {language === 'hi' ? 'पाठ्यक्रम देखें' : 'View Syllabus'}
                          </Button>
                          <Button
                            variant="contained"
                            onClick={() => setSelectedForPurchase(course)}
                            sx={{
                              flex: 1.15,
                              fontWeight: 900,
                              fontSize: '0.84rem',
                              py: 1,
                              borderRadius: 9999,
                              backgroundColor: paletteTokens.coral,
                              color: '#FFFDFB',
                              textTransform: 'none',
                              letterSpacing: '0.01em',
                              boxShadow: '0 4px 14px rgba(242, 84, 45, 0.35)',
                              transition: 'all 0.2s ease',
                              '&:hover': {
                                backgroundColor: '#D9431E',
                                boxShadow: '0 6px 18px rgba(242, 84, 45, 0.45)',
                                transform: 'translateY(-1px)',
                              },
                            }}
                          >
                            {language === 'hi' ? 'प्रवेश लें' : 'Enroll Now'}
                          </Button>
                        </Box>
                      </Box>
                    )}
                  </CardContent>
                </Card>
              </Grid>
            );
          })}
        </Grid>
      </Box>

      {/* Course Purchase Flow Modal */}
      {selectedForPurchase && (
        <CoursePurchaseModal
          open={!!selectedForPurchase}
          course={selectedForPurchase}
          onClose={() => setSelectedForPurchase(null)}
        />
      )}
    </DashboardLayout>
  );
}
