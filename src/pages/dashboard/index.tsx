import React, { useState } from 'react';
import Link from 'next/link';
import Head from 'next/head';
import {
  Box,
  Grid,
  Paper,
  Typography,
  Button,
  LinearProgress,
  Chip,
  Card,
  CardContent,
  useTheme,
} from '@mui/material';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import LiveTvIcon from '@mui/icons-material/LiveTv';
import AutoStoriesIcon from '@mui/icons-material/AutoStories';
import SchoolIcon from '@mui/icons-material/School';
import CampaignIcon from '@mui/icons-material/Campaign';
import VideoLibraryIcon from '@mui/icons-material/VideoLibrary';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { DashboardLayout } from '../../components/dashboard/DashboardLayout';
import { useLanguage } from '../../context/LanguageContext';
import { useThemeMode } from '../../context/ThemeModeContext';
import { useAuth } from '../../context/AuthContext';
import { useCourses } from '../../context/CourseContext';
import { CoursePurchaseModal } from '../../components/student/CoursePurchaseModal';
import { CourseBatch } from '../../types';
import { paletteTokens } from '../../theme';

export default function StudentDashboardOverview() {
  const { t, language } = useLanguage();
  const { mode } = useThemeMode();
  const theme = useTheme();
  const { user } = useAuth();
  const { courses, notices, activeLiveClass, getCourseProgress } = useCourses();

  const [purchaseModalCourse, setPurchaseModalCourse] = useState<CourseBatch | null>(null);

  // User's enrolled courses
  const enrolledCourses = courses.filter((c) => user?.enrolledCourseIds.includes(c.id));
  const otherCourses = courses.filter((c) => !user?.enrolledCourseIds.includes(c.id));

  // Compute average progress
  const totalProg = enrolledCourses.reduce((acc, c) => acc + getCourseProgress(c.id), 0);
  const avgProgress = enrolledCourses.length > 0 ? Math.round(totalProg / enrolledCourses.length) : 0;

  return (
    <DashboardLayout title={t.dashboard.studentPortal}>
      <Head>
        <title>{`${t.dashboard.studentPortal} | ${t.brand.name}`}</title>
      </Head>

      {/* Welcome Greeting Banner in Vibrant Tangerine Showcase Container */}
      <Paper
        elevation={0}
        sx={{
          p: { xs: 3, sm: 4 },
          borderRadius: '24px', // border-radius: 20px to 24px
          mb: 4,
          backgroundColor: paletteTokens.coral, // Primary Brand Accent: Vibrant Tangerine
          color: paletteTokens.textLight,
          border: '1px solid rgba(255,253,251,0.25)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 2.5,
          boxShadow: '0 12px 32px rgba(242, 84, 45, 0.28)',
        }}
      >
        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
            <Box
              sx={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                backgroundColor: 'rgba(255,255,255,0.25)',
                color: paletteTokens.textLight,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 900,
                fontSize: '1rem',
              }}
            >
              ✳
            </Box>
            <Typography variant="h4" fontWeight={900} sx={{ color: paletteTokens.textLight, letterSpacing: '-0.02em' }}>
              {t.dashboard.welcome}, {user?.name || 'Aarav'}!
            </Typography>
            <Chip
              label={user?.gradeOrClass || 'Class 10th'}
              size="small"
              sx={{
                backgroundColor: paletteTokens.bgSecondary,
                color: paletteTokens.textPrimary,
                fontWeight: 800,
                borderRadius: 9999,
                fontSize: '0.72rem',
              }}
            />
          </Box>
          <Typography variant="body2" sx={{ color: paletteTokens.textLight, opacity: 0.95, fontWeight: 500, maxWidth: 600 }}>
            {language === 'hi'
              ? 'आचार्य गिरधारी नारायण साहु जी की कक्षा में आपका अध्ययन निरंतर प्रगति पर है।'
              : 'Continue your Sanskrit studies with Acharya Girdhari Narayan Sahu.'}
          </Typography>
        </Box>

        {/* Live CTA Button */}
        {activeLiveClass && (
          <Button
            component={Link}
            href="/dashboard/live"
            variant="contained"
            startIcon={<LiveTvIcon />}
            size="large"
            sx={{
              backgroundColor: paletteTokens.textPrimary,
              color: paletteTokens.textLight,
              py: 1.3,
              px: 3.5,
              fontWeight: 900,
              borderRadius: 9999,
              boxShadow: '0 6px 20px rgba(44, 34, 30, 0.35)',
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              '&:hover': {
                backgroundColor: '#191310',
              },
            }}
          >
            {t.dashboard.joinLiveNow}
          </Button>
        )}
      </Paper>

      {/* 4 Metrics Cards */}
      <Grid container spacing={2.5} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Paper
            elevation={0}
            sx={{
              p: 2.5,
              borderRadius: '22px',
              border: `1px solid ${paletteTokens.borderDivider}`,
              backgroundColor: mode === 'light' ? paletteTokens.textLight : '#2A201B',
              boxShadow: '0 4px 16px rgba(44, 34, 30, 0.04)',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="caption" sx={{ color: paletteTokens.textMuted, fontWeight: 800, textTransform: 'uppercase', fontSize: '0.7rem' }}>
                {t.dashboard.myCourses}
              </Typography>
              <VideoLibraryIcon sx={{ color: paletteTokens.coral, fontSize: 22 }} />
            </Box>
            <Typography variant="h5" fontWeight={900} sx={{ color: mode === 'light' ? paletteTokens.textPrimary : paletteTokens.textLight }}>
              {enrolledCourses.length} {language === 'hi' ? 'बैच' : 'Batches'}
            </Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Paper
            component={Link}
            href="/dashboard/progress"
            elevation={0}
            sx={{
              display: 'block',
              textDecoration: 'none',
              p: 2.5,
              borderRadius: '22px',
              border: `1px solid ${paletteTokens.borderDivider}`,
              backgroundColor: mode === 'light' ? paletteTokens.textLight : '#2A201B',
              boxShadow: '0 4px 16px rgba(44, 34, 30, 0.04)',
              transition: 'all 0.2s ease',
              '&:hover': {
                borderColor: paletteTokens.coral,
                transform: 'translateY(-2px)',
                boxShadow: '0 8px 24px rgba(242, 84, 45, 0.12)',
              },
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="caption" sx={{ color: paletteTokens.textMuted, fontWeight: 800, textTransform: 'uppercase', fontSize: '0.7rem' }}>
                {t.dashboard.progress}
              </Typography>
              <AutoStoriesIcon sx={{ color: paletteTokens.pink, fontSize: 22 }} />
            </Box>
            <Box sx={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
              <Typography variant="h5" fontWeight={900} sx={{ color: paletteTokens.coral }}>
                {avgProgress}%
              </Typography>
              <Typography variant="caption" sx={{ color: paletteTokens.coral, fontWeight: 800, fontSize: '0.72rem' }}>
                {language === 'hi' ? 'रिपोर्ट कार्ड →' : 'Report Card →'}
              </Typography>
            </Box>
          </Paper>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Paper
            elevation={0}
            sx={{
              p: 2.5,
              borderRadius: '22px',
              border: `1px solid ${paletteTokens.borderDivider}`,
              backgroundColor: mode === 'light' ? paletteTokens.textLight : '#2A201B',
              boxShadow: '0 4px 16px rgba(44, 34, 30, 0.04)',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="caption" sx={{ color: paletteTokens.textMuted, fontWeight: 800, textTransform: 'uppercase', fontSize: '0.7rem' }}>
                {t.dashboard.attendance}
              </Typography>
              <SchoolIcon sx={{ color: '#16A34A', fontSize: 22 }} />
            </Box>
            <Typography variant="h5" fontWeight={900} sx={{ color: '#16A34A' }}>
              96%
            </Typography>
          </Paper>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Paper
            elevation={0}
            sx={{
              p: 2.5,
              borderRadius: '22px',
              border: `1px solid ${paletteTokens.borderDivider}`,
              backgroundColor: mode === 'light' ? paletteTokens.textLight : '#2A201B',
              boxShadow: '0 4px 16px rgba(44, 34, 30, 0.04)',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="caption" sx={{ color: paletteTokens.textMuted, fontWeight: 800, textTransform: 'uppercase', fontSize: '0.7rem' }}>
                {t.dashboard.totalStudyHours}
              </Typography>
              <AccessTimeIcon sx={{ color: paletteTokens.apricot, fontSize: 22 }} />
            </Box>
            <Typography variant="h5" fontWeight={900} sx={{ color: mode === 'light' ? paletteTokens.textPrimary : paletteTokens.textLight }}>
              38.5 {language === 'hi' ? 'घंटे' : 'Hrs'}
            </Typography>
          </Paper>
        </Grid>
      </Grid>

      {/* Main Enrolled Courses Grid */}
      <Box sx={{ mb: 5 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2.5 }}>
          <Typography variant="h6" fontWeight={900} sx={{ textTransform: 'uppercase', letterSpacing: '-0.01em' }}>
            {t.dashboard.myCourses}
          </Typography>
          <Button
            component={Link}
            href="/dashboard/courses"
            endIcon={<ArrowForwardIcon />}
            size="small"
            sx={{
              fontWeight: 800,
              borderRadius: 9999,
              color: paletteTokens.coral,
              textTransform: 'none',
              '&:hover': { backgroundColor: 'rgba(242, 84, 45, 0.08)' },
            }}
          >
            {language === 'hi' ? 'सभी देखें' : 'View All'}
          </Button>
        </Box>

        {enrolledCourses.length > 0 ? (
          <Grid container spacing={3}>
            {enrolledCourses.map((course) => {
              const courseProgress = getCourseProgress(course.id);
              return (
                <Grid item xs={12} md={6} key={course.id}>
                  <Card
                    elevation={0}
                    sx={{
                      borderRadius: '24px',
                      display: 'flex',
                      flexDirection: { xs: 'column', sm: 'row' },
                      overflow: 'hidden',
                      backgroundColor: mode === 'light' ? paletteTokens.textLight : '#2A201B',
                      border: `1px solid ${paletteTokens.borderDivider}`,
                      boxShadow: '0 6px 20px rgba(44, 34, 30, 0.04)',
                      transition: 'all 0.2s ease',
                      '&:hover': {
                        transform: 'translateY(-2px)',
                        boxShadow: '0 10px 28px rgba(44, 34, 30, 0.08)',
                      },
                    }}
                  >
                    <Box
                      sx={{
                        width: { xs: '100%', sm: 190 },
                        minHeight: 150,
                        backgroundImage: `url(${course.thumbnail})`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        position: 'relative',
                      }}
                    />
                    <CardContent sx={{ p: 3, flexGrow: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                      <Box>
                        <Chip
                          label={course.batchCode}
                          size="small"
                          sx={{
                            fontSize: '0.65rem',
                            fontWeight: 800,
                            mb: 1.2,
                            borderRadius: 9999,
                            backgroundColor: paletteTokens.bgSecondary,
                            color: paletteTokens.coral,
                            border: `1px solid ${paletteTokens.borderDivider}`,
                          }}
                        />
                        <Typography variant="subtitle1" fontWeight={900} sx={{ lineHeight: 1.25, mb: 0.5, letterSpacing: '-0.01em' }}>
                          {language === 'hi' ? course.titleHi : course.title}
                        </Typography>
                        <Typography variant="caption" sx={{ color: paletteTokens.textMuted, display: 'block', mb: 2 }}>
                          {course.totalLectures} {language === 'hi' ? 'लेक्चर्स' : 'Lectures'} • {course.batchTiming}
                        </Typography>
                      </Box>

                      <Box>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                          <Typography variant="caption" fontWeight={700} sx={{ color: paletteTokens.textMuted }}>
                            {t.dashboard.syllabusProgress}
                          </Typography>
                          <Typography variant="caption" fontWeight={900} sx={{ color: paletteTokens.coral }}>
                            {courseProgress}%
                          </Typography>
                        </Box>
                        <LinearProgress
                          variant="determinate"
                          value={courseProgress}
                          sx={{
                            height: 7,
                            borderRadius: 9999,
                            mb: 2,
                            backgroundColor: 'rgba(242, 84, 45, 0.15)',
                            '& .MuiLinearProgress-bar': {
                              backgroundColor: paletteTokens.coral,
                            },
                          }}
                        />

                        <Button
                          component={Link}
                          href={`/dashboard/player/${course.id}`}
                          variant="contained"
                          size="small"
                          fullWidth
                          startIcon={<PlayArrowIcon />}
                          sx={{
                            fontWeight: 800,
                            borderRadius: 9999,
                            backgroundColor: paletteTokens.coral,
                            color: paletteTokens.textLight,
                            '&:hover': { backgroundColor: '#D9431E' },
                          }}
                        >
                          {courseProgress > 0 ? t.dashboard.resumeLecture : t.dashboard.playLecture}
                        </Button>
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>
              );
            })}
          </Grid>
        ) : (
          <Paper
            elevation={0}
            sx={{
              p: 4,
              textAlign: 'center',
              borderRadius: '24px',
              backgroundColor: mode === 'light' ? paletteTokens.textLight : '#2A201B',
              border: `1px solid ${paletteTokens.borderDivider}`,
            }}
          >
            <Typography variant="body1" sx={{ color: paletteTokens.textMuted, mb: 2 }}>
              {language === 'hi' ? 'आपने अभी किसी बैच में प्रवेश नहीं लिया है।' : 'You have not enrolled in any batch yet.'}
            </Typography>
            <Button
              component={Link}
              href="/dashboard/courses"
              variant="contained"
              sx={{
                fontWeight: 800,
                borderRadius: 9999,
                backgroundColor: paletteTokens.coral,
                color: paletteTokens.textLight,
              }}
            >
              {t.dashboard.browseCourses}
            </Button>
          </Paper>
        )}
      </Box>

      {/* Sanskrit Practice Sets & Games Showcase Banner */}
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2.5, sm: 3.5 },
          borderRadius: '24px',
          mb: 5,
          backgroundColor: '#FDF4ED',
          border: '1.5px solid #E8D5C8',
          display: 'flex',
          flexDirection: { xs: 'column', md: 'row' },
          alignItems: { xs: 'flex-start', md: 'center' },
          justifyContent: 'space-between',
          gap: 2.5,
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box
            sx={{
              width: 56,
              height: 56,
              borderRadius: '18px',
              backgroundColor: paletteTokens.coral,
              color: '#FFFDFB',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.8rem',
              boxShadow: '0 6px 16px rgba(242, 84, 45, 0.3)',
            }}
          >
            🎮
          </Box>
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.3 }}>
              <Typography variant="h6" fontWeight={900} sx={{ color: '#2C221E' }}>
                {language === 'hi' ? 'संस्कृत अभ्यास वाटिका एवं ज्ञानवर्धक खेल' : 'Sanskrit Practice & Games Arena'}
              </Typography>
              <Chip label="NEW" size="small" sx={{ fontWeight: 900, fontSize: '0.62rem', height: 18, backgroundColor: '#16A34A', color: '#FFFDFB' }} />
            </Box>
            <Typography variant="body2" sx={{ color: '#5C4D44' }}>
              {language === 'hi'
                ? 'शब्द मिलाप, संधि पहेली, धातु रूप क्विज़ और अनेक अभ्यास पत्रकों के साथ खेलें।'
                : 'Play Memory Match, Sandhi Solver, Dhatu drills, and curated interactive practice papers.'}
            </Typography>
          </Box>
        </Box>

        <Button
          component={Link}
          href="/dashboard/practice"
          variant="contained"
          endIcon={<ArrowForwardIcon />}
          sx={{
            borderRadius: 9999,
            fontWeight: 800,
            backgroundColor: paletteTokens.coral,
            color: '#FFFDFB',
            px: 3,
            py: 1.2,
            whiteSpace: 'nowrap',
            '&:hover': { backgroundColor: '#D9431E' },
          }}
        >
          {language === 'hi' ? 'खेलें व अभ्यास करें' : 'Play & Practice Now'}
        </Button>
      </Paper>

      {/* Recommended / Other Available Batches */}
      {otherCourses.length > 0 && (
        <Box sx={{ mb: 5 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2.5 }}>
            <Box>
              <Typography variant="h6" fontWeight={900} sx={{ textTransform: 'uppercase', letterSpacing: '-0.01em', color: theme.palette.text.primary }}>
                {language === 'hi' ? 'अन्य उपलब्ध बैच में प्रवेश लें' : 'Enroll in More Batches'}
              </Typography>
              <Typography variant="body2" sx={{ color: paletteTokens.textMuted, mt: 0.3, fontSize: '0.88rem' }}>
                {language === 'hi'
                  ? 'आचार्य जी के मार्गदर्शन में अन्य कक्षाओं के लिए विशेष ३-माह बैच'
                  : 'Special 3-Month batches guided personally by Acharya Girdhari Narayan Sahu'}
              </Typography>
            </Box>
          </Box>

          <Grid container spacing={3}>
            {otherCourses.map((c) => {
              const batchCardBg =
                mode === 'light'
                  ? c.id === 'course-batch-1'
                    ? '#FDF4ED'
                    : c.id === 'course-batch-2'
                    ? '#FDF2EE'
                    : c.id === 'course-batch-3'
                    ? '#FDF2F7'
                    : '#FFFDFB'
                  : '#2A201B';

              const discountPercent = c.originalPrice
                ? Math.round(((c.originalPrice - c.price) / c.originalPrice) * 100)
                : 0;

              return (
                <Grid item xs={12} sm={6} md={4} key={c.id}>
                  <Paper
                    elevation={0}
                    sx={{
                      borderRadius: '26px',
                      overflow: 'hidden',
                      display: 'flex',
                      flexDirection: 'column',
                      height: '100%',
                      backgroundColor: batchCardBg,
                      border: `1px solid ${mode === 'light' ? '#E8D5C8' : 'rgba(255,255,255,0.08)'}`,
                      boxShadow: '0 8px 24px rgba(44, 34, 30, 0.05)',
                      transition: 'all 0.28s cubic-bezier(0.4, 0, 0.2, 1)',
                      '&:hover': {
                        transform: 'translateY(-5px)',
                        boxShadow: '0 16px 36px rgba(44, 34, 30, 0.12)',
                        '& .batch-card-img': {
                          transform: 'scale(1.06)',
                        },
                      },
                    }}
                  >
                    {/* Full-Bleed Image Header with Floating Badges */}
                    <Box
                      sx={{
                        position: 'relative',
                        height: { xs: 160, sm: 170 },
                        width: '100%',
                        overflow: 'hidden',
                      }}
                    >
                      <Box
                        component="img"
                        src={c.thumbnail}
                        alt={c.title}
                        className="batch-card-img"
                        sx={{
                          width: '100%',
                          height: '100%',
                          objectFit: 'cover',
                          transition: 'transform 0.4s ease',
                        }}
                      />

                      {/* Top-Left: Batch Code + Category Pill */}
                      <Box
                        sx={{
                          position: 'absolute',
                          top: 12,
                          left: 12,
                          display: 'flex',
                          gap: 0.8,
                          alignItems: 'center',
                          zIndex: 2,
                        }}
                      >
                        <Chip
                          label={c.batchCode}
                          size="small"
                          sx={{
                            backgroundColor: 'rgba(44, 34, 30, 0.72)',
                            backdropFilter: 'blur(8px)',
                            color: '#FFFDFB',
                            fontWeight: 800,
                            fontSize: '0.68rem',
                            borderRadius: 9999,
                            border: '1px solid rgba(255, 255, 255, 0.25)',
                          }}
                        />
                        {c.badge && (
                          <Chip
                            label={
                              language === 'hi'
                                ? c.id === 'course-batch-2'
                                  ? 'सर्वाधिक लोकप्रिय'
                                  : c.id === 'course-batch-1'
                                  ? 'फाउंडेशन'
                                  : '१-ऑन-१ मेंटरशिप'
                                : c.badge
                            }
                            size="small"
                            sx={{
                              backgroundColor: c.id === 'course-batch-2' ? '#F2542D' : 'rgba(44, 34, 30, 0.72)',
                              backdropFilter: 'blur(8px)',
                              color: '#FFFDFB',
                              fontWeight: 800,
                              fontSize: '0.68rem',
                              borderRadius: 9999,
                            }}
                          />
                        )}
                      </Box>

                      {/* Top-Right: 3 Months Access Pill */}
                      <Chip
                        label={language === 'hi' ? '३ माह संपूर्ण' : '3 Months Access'}
                        size="small"
                        sx={{
                          position: 'absolute',
                          top: 12,
                          right: 12,
                          zIndex: 2,
                          backgroundColor: 'rgba(255, 253, 251, 0.94)',
                          backdropFilter: 'blur(8px)',
                          color: '#2C221E',
                          fontWeight: 800,
                          fontSize: '0.68rem',
                          borderRadius: 9999,
                          boxShadow: '0 2px 8px rgba(44, 34, 30, 0.12)',
                        }}
                      />
                    </Box>

                    {/* Card Content */}
                    <Box
                      sx={{
                        p: { xs: 2.2, sm: 2.6 },
                        flexGrow: 1,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                      }}
                    >
                      <Box sx={{ mb: 2 }}>
                        <Typography
                          variant="h6"
                          fontWeight={900}
                          sx={{
                            fontSize: { xs: '1.05rem', sm: '1.15rem' },
                            letterSpacing: '-0.015em',
                            lineHeight: 1.28,
                            color: mode === 'light' ? '#2C221E' : '#FFFDFB',
                            mb: 0.8,
                          }}
                        >
                          {language === 'hi' ? c.titleHi : c.title}
                        </Typography>

                        <Typography
                          variant="body2"
                          sx={{
                            color: mode === 'light' ? '#6B5B53' : '#BCAFA7',
                            fontSize: '0.84rem',
                            lineHeight: 1.45,
                            display: '-webkit-box',
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden',
                          }}
                        >
                          {language === 'hi' ? c.subtitleHi : c.subtitle}
                        </Typography>
                      </Box>

                      {/* Pricing & Duration Bar */}
                      <Box sx={{ pt: 1.8, borderTop: `1px solid ${mode === 'light' ? '#E8D5C8' : 'rgba(255,255,255,0.08)'}` }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                          <Box>
                            <Typography
                              variant="caption"
                              sx={{
                                color: mode === 'light' ? '#8A7A71' : '#A0938A',
                                display: 'block',
                                fontSize: '0.7rem',
                                fontWeight: 700,
                                textTransform: 'uppercase',
                                letterSpacing: '0.04em',
                                lineHeight: 1,
                                mb: 0.5,
                              }}
                            >
                              {language === 'hi' ? '३ माह संपूर्ण शुल्क' : '3-Month Fee'}
                            </Typography>
                            <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1 }}>
                              <Typography
                                variant="h6"
                                fontWeight={900}
                                sx={{
                                  color: mode === 'light' ? '#2C221E' : '#FFFDFB',
                                  fontSize: '1.25rem',
                                  lineHeight: 1,
                                }}
                              >
                                ₹{c.price.toLocaleString('en-IN')}
                              </Typography>
                              {c.originalPrice && (
                                <Typography
                                  variant="body2"
                                  sx={{
                                    textDecoration: 'line-through',
                                    color: '#8A7A71',
                                    fontWeight: 600,
                                    fontSize: '0.85rem',
                                    lineHeight: 1,
                                  }}
                                >
                                  ₹{c.originalPrice.toLocaleString('en-IN')}
                                </Typography>
                              )}
                            </Box>
                          </Box>

                          {discountPercent > 0 && (
                            <Chip
                              label={language === 'hi' ? `${discountPercent}% छूट` : `${discountPercent}% OFF`}
                              size="small"
                              sx={{
                                fontWeight: 800,
                                fontSize: '0.7rem',
                                backgroundColor: 'rgba(242, 84, 45, 0.12)',
                                color: '#F2542D',
                                borderRadius: 9999,
                                border: '1px solid rgba(242, 84, 45, 0.25)',
                              }}
                            />
                          )}
                        </Box>

                        {/* Balanced Premium Pill Buttons */}
                        <Box sx={{ display: 'flex', gap: 1.2, alignItems: 'stretch' }}>
                          <Button
                            component={Link}
                            href={`/courses/${c.id}`}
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
                            onClick={() => setPurchaseModalCourse(c)}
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
                    </Box>
                  </Paper>
                </Grid>
              );
            })}
          </Grid>
        </Box>
      )}

      {/* Notice Board Feed */}
      <Box sx={{ mb: 4 }}>
        <Typography
          variant="h6"
          fontWeight={900}
          sx={{ mb: 2, display: 'flex', alignItems: 'center', gap: 1, textTransform: 'uppercase', letterSpacing: '-0.01em' }}
        >
          <CampaignIcon sx={{ color: paletteTokens.coral }} />{' '}
          {language === 'hi' ? 'आचार्य जी की नवीनतम सूचनाएं' : 'Announcements & Updates'}
        </Typography>

        <Grid container spacing={2}>
          {notices.map((n) => (
            <Grid item xs={12} md={6} key={n.id}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  borderRadius: '20px',
                  backgroundColor: mode === 'light' ? paletteTokens.textLight : '#2A201B',
                  border: `1px solid ${paletteTokens.borderDivider}`,
                  borderLeft: n.urgent ? `5px solid ${paletteTokens.coral}` : `5px solid ${paletteTokens.pink}`,
                  boxShadow: '0 4px 16px rgba(44, 34, 30, 0.04)',
                }}
              >
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.8 }}>
                  <Typography variant="subtitle2" fontWeight={800}>
                    {language === 'hi' ? n.titleHi : n.title}
                  </Typography>
                  <Typography variant="caption" sx={{ color: paletteTokens.textMuted, fontWeight: 700 }}>
                    {n.date}
                  </Typography>
                </Box>
                <Typography variant="body2" sx={{ color: paletteTokens.textMuted, lineHeight: 1.5 }}>
                  {language === 'hi' ? n.messageHi : n.message}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Purchase Modal */}
      {purchaseModalCourse && (
        <CoursePurchaseModal
          open={!!purchaseModalCourse}
          course={purchaseModalCourse}
          onClose={() => setPurchaseModalCourse(null)}
        />
      )}
    </DashboardLayout>
  );
}
