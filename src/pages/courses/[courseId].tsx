import React, { useState } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import Link from 'next/link';
import {
  Box,
  Container,
  Grid,
  Typography,
  Button,
  Chip,
  Paper,
  Tabs,
  Tab,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Divider,
  Avatar,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  useTheme,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import VideoLibraryIcon from '@mui/icons-material/VideoLibrary';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import StarIcon from '@mui/icons-material/Star';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import LiveTvIcon from '@mui/icons-material/LiveTv';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import QuestionAnswerIcon from '@mui/icons-material/QuestionAnswer';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { Navbar } from '../../components/common/Navbar';
import { Footer } from '../../components/common/Footer';
import { CoursePurchaseModal } from '../../components/student/CoursePurchaseModal';
import { useLanguage } from '../../context/LanguageContext';
import { useThemeMode } from '../../context/ThemeModeContext';
import { useCourses } from '../../context/CourseContext';
import { paletteTokens } from '../../theme';
import { CourseBatch } from '../../types';

export default function CourseDetailPage() {
  const router = useRouter();
  const { courseId } = router.query;
  const { t, language } = useLanguage();
  const { mode } = useThemeMode();
  const theme = useTheme();
  const { getCourseById, courses } = useCourses();

  const [selectedMonth, setSelectedMonth] = useState(0);
  const [purchaseModalOpen, setPurchaseModalOpen] = useState(false);

  const course: CourseBatch =
    (courseId && typeof courseId === 'string' ? getCourseById(courseId) : null) || courses[0];

  if (!course) {
    return (
      <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar />
        <Container sx={{ py: 12, textAlign: 'center', flexGrow: 1 }}>
          <Typography variant="h5" fontWeight={800} gutterBottom>
            {language === 'hi' ? 'कोर्स नहीं मिला' : 'Course Not Found'}
          </Typography>
          <Button component={Link} href="/#batches" variant="contained" sx={{ mt: 2, borderRadius: 9999 }}>
            {language === 'hi' ? 'सभी बैच देखें' : 'View All Batches'}
          </Button>
        </Container>
        <Footer />
      </Box>
    );
  }

  const syllabusMonths = course.syllabusMonths || [];

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: paletteTokens.bgPrimary }}>
      <Head>
        <title>
          {language === 'hi' ? course.titleHi : course.title} | {t.brand.name}
        </title>
        <meta
          name="description"
          content={language === 'hi' ? course.subtitleHi : course.subtitle}
        />
      </Head>

      <Navbar />

      <Box component="main" sx={{ flexGrow: 1, py: { xs: 4, md: 6 } }}>
        <Container maxWidth="xl">
          {/* Breadcrumbs & Back Link */}
          <Box sx={{ mb: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
            <Button
              component={Link}
              href="/#batches"
              startIcon={<ArrowBackIcon />}
              size="small"
              sx={{
                borderRadius: 9999,
                color: paletteTokens.textMuted,
                fontWeight: 700,
                textTransform: 'none',
                '&:hover': { color: paletteTokens.coral, backgroundColor: 'rgba(242, 84, 45, 0.06)' },
              }}
            >
              {language === 'hi' ? ' सभी बैच सूची पर वापस' : 'Back to Batches'}
            </Button>
          </Box>

          {/* Top Hero Showcase Block (Editorial Retro-Modern Style) */}
          <Paper
            elevation={0}
            sx={{
              p: { xs: 3.5, sm: 5, md: 6 },
              borderRadius: '24px',
              backgroundColor: paletteTokens.textPrimary,
              color: paletteTokens.textLight,
              border: `1px solid ${paletteTokens.borderDivider}`,
              mb: 5,
              position: 'relative',
              overflow: 'hidden',
              boxShadow: '0 16px 40px rgba(44, 34, 30, 0.15)',
            }}
          >
            {/* Background Blob Accents */}
            <Box
              sx={{
                position: 'absolute',
                top: -60,
                right: -60,
                width: 320,
                height: 320,
                borderRadius: '50%',
                backgroundColor: paletteTokens.coral,
                opacity: 0.18,
                filter: 'blur(55px)',
                pointerEvents: 'none',
              }}
            />
            <Box
              sx={{
                position: 'absolute',
                bottom: -50,
                left: '20%',
                width: 280,
                height: 280,
                borderRadius: '50%',
                backgroundColor: paletteTokens.pink,
                opacity: 0.12,
                filter: 'blur(50px)',
                pointerEvents: 'none',
              }}
            />

            <Grid container spacing={4} alignItems="center">
              <Grid item xs={12} md={7.5} sx={{ zIndex: 1 }}>
                {/* Batch Tag / Code Pill */}
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2, flexWrap: 'wrap' }}>
                  <Chip
                    label={language === 'hi' ? course.tagHi : course.tag}
                    size="small"
                    sx={{
                      fontWeight: 800,
                      borderRadius: 9999,
                      backgroundColor: paletteTokens.coral,
                      color: paletteTokens.textLight,
                      fontSize: '0.72rem',
                      letterSpacing: '0.04em',
                      textTransform: 'uppercase',
                    }}
                  />
                  <Chip
                    icon={<CalendarMonthIcon sx={{ fontSize: '0.9rem !important', color: `${paletteTokens.apricot} !important` }} />}
                    label={language === 'hi' ? '३ माह का संपूर्ण पाठ्यक्रम (१२ सप्ताह)' : '3 Months Comprehensive Curriculum (12 Weeks)'}
                    size="small"
                    sx={{
                      fontWeight: 800,
                      borderRadius: 9999,
                      backgroundColor: 'rgba(255, 253, 251, 0.12)',
                      color: paletteTokens.apricot,
                      border: `1px solid ${paletteTokens.apricot}`,
                      fontSize: '0.72rem',
                    }}
                  />
                </Box>

                {/* Course Title */}
                <Typography
                  variant="h2"
                  sx={{
                    fontSize: { xs: '2.2rem', sm: '3rem', md: '3.6rem' },
                    fontWeight: 900,
                    letterSpacing: '-0.03em',
                    lineHeight: 1.1,
                    color: paletteTokens.textLight,
                    mb: 2,
                    textTransform: 'uppercase',
                  }}
                >
                  {language === 'hi' ? course.titleHi : course.title}
                </Typography>

                {/* Subtitle */}
                <Typography
                  variant="body1"
                  sx={{
                    color: '#E8D5C8',
                    lineHeight: 1.7,
                    fontSize: { xs: '1rem', md: '1.15rem' },
                    mb: 3.5,
                    maxWidth: 680,
                  }}
                >
                  {language === 'hi' ? course.subtitleHi : course.subtitle}
                </Typography>

                {/* Meta Highlights Pill Grid */}
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, alignItems: 'center' }}>
                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1.2,
                      px: 2,
                      py: 0.8,
                      borderRadius: 9999,
                      backgroundColor: 'rgba(255, 253, 251, 0.1)',
                      border: '1px solid rgba(255, 253, 251, 0.2)',
                    }}
                  >
                    <StarIcon sx={{ fontSize: 18, color: '#FBBF24' }} />
                    <Typography variant="caption" sx={{ color: paletteTokens.textLight, fontWeight: 800 }}>
                      {course.rating} / 5.0 ({course.reviewsCount} {language === 'hi' ? 'समीक्षाएं' : 'reviews'})
                    </Typography>
                  </Box>

                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1.2,
                      px: 2,
                      py: 0.8,
                      borderRadius: 9999,
                      backgroundColor: 'rgba(255, 253, 251, 0.1)',
                      border: '1px solid rgba(255, 253, 251, 0.2)',
                    }}
                  >
                    <VideoLibraryIcon sx={{ fontSize: 18, color: paletteTokens.coral }} />
                    <Typography variant="caption" sx={{ color: paletteTokens.textLight, fontWeight: 800 }}>
                      {course.totalLectures} {language === 'hi' ? 'लेक्चर्स' : 'Lectures'} • {course.liveClassesPerWeek} {language === 'hi' ? 'लाइव क्लास/सप्ताह' : 'Live / Week'}
                    </Typography>
                  </Box>

                  <Box
                    sx={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1.2,
                      px: 2,
                      py: 0.8,
                      borderRadius: 9999,
                      backgroundColor: 'rgba(255, 253, 251, 0.1)',
                      border: '1px solid rgba(255, 253, 251, 0.2)',
                    }}
                  >
                    <AccessTimeIcon sx={{ fontSize: 18, color: paletteTokens.pink }} />
                    <Typography variant="caption" sx={{ color: paletteTokens.textLight, fontWeight: 800 }}>
                      {language === 'hi' ? course.batchTimingHi : course.batchTiming}
                    </Typography>
                  </Box>
                </Box>
              </Grid>

              {/* Right Side Instructor Box */}
              <Grid item xs={12} md={4.5} sx={{ zIndex: 1 }}>
                <Paper
                  elevation={0}
                  sx={{
                    p: 3,
                    borderRadius: '20px',
                    backgroundColor: 'rgba(255, 253, 251, 0.08)',
                    backdropFilter: 'blur(12px)',
                    border: '1px solid rgba(255, 253, 251, 0.2)',
                    textAlign: 'center',
                  }}
                >
                  <Avatar
                    src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=400&q=80"
                    alt="Acharya Girdhari Narayan Sahu"
                    sx={{
                      width: 84,
                      height: 84,
                      mx: 'auto',
                      mb: 1.5,
                      border: `3px solid ${paletteTokens.coral}`,
                    }}
                  />
                  <Typography variant="h6" fontWeight={900} sx={{ color: paletteTokens.textLight }}>
                    {t.brand.founder}
                  </Typography>
                  <Typography variant="caption" sx={{ color: paletteTokens.apricot, fontWeight: 800, display: 'block', mb: 1 }}>
                    {t.brand.qualification}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#D4C4BC', fontSize: '0.85rem', lineHeight: 1.5 }}>
                    {language === 'hi'
                      ? '२ दशकों के अध्यापन अनुभव से संस्कृत व्याकरण और श्लोक पठन को अत्यंत सरल, वैज्ञानिक और रुचिकर बनाते हैं।'
                      : 'Demystifying Paninian grammar and shloka chanting through 20+ years of dedicated teaching excellence.'}
                  </Typography>
                </Paper>
              </Grid>
            </Grid>
          </Paper>

          {/* Main Layout: Left Side Syllabus & Content, Right Side Sticky Enrollment Card */}
          <Grid container spacing={4}>
            {/* Left 8 Columns: Comprehensive 3-Month Syllabus & Modules */}
            <Grid item xs={12} lg={8}>
              {/* SECTION: PROPER 3-MONTH SYLLABUS */}
              <Paper
                elevation={0}
                sx={{
                  p: { xs: 3, sm: 4.5 },
                  borderRadius: '24px',
                  backgroundColor: theme.palette.mode === 'light' ? paletteTokens.textLight : '#2A201B',
                  border: `1px solid ${paletteTokens.borderDivider}`,
                  mb: 4,
                  boxShadow: '0 8px 30px rgba(44, 34, 30, 0.04)',
                }}
              >
                <Box sx={{ mb: 3.5 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                    <Typography sx={{ color: paletteTokens.coral, fontSize: '1.2rem' }}>✳</Typography>
                    <Typography
                      component="span"
                      sx={{
                        fontFamily: '"Caveat", cursive',
                        fontSize: '1.8rem',
                        color: paletteTokens.coral,
                        fontWeight: 700,
                      }}
                    >
                      {language === 'hi' ? '३ माह की संपूर्ण योजना ~' : '3-Month Step-by-Step Roadmap ~'}
                    </Typography>
                  </Box>
                  <Typography
                    variant="h4"
                    sx={{
                      fontWeight: 900,
                      color: mode === 'light' ? paletteTokens.textPrimary : paletteTokens.textLight,
                      letterSpacing: '-0.02em',
                      textTransform: 'uppercase',
                    }}
                  >
                    {language === 'hi' ? 'सप्ताहिक ३-माह विस्तृत पाठ्यक्रम' : 'Comprehensive 3-Month Weekly Syllabus'}
                  </Typography>
                  <Typography variant="body2" sx={{ color: paletteTokens.textMuted, mt: 0.5 }}>
                    {language === 'hi'
                      ? 'प्रत्येक माह का चरणबद्ध लक्ष्य, व्याकरण सूत्र, पाठ्यपुस्तक के अंश एवं मूल्यांकन परीक्षा।'
                      : 'Clear monthly goals, Paninian formula breakdown, textbook chapters, and weekly drills.'}
                  </Typography>
                </Box>

                {/* 3 Month Tabs */}
                <Box
                  sx={{
                    mb: 4,
                    p: 0.5,
                    borderRadius: 9999,
                    backgroundColor: paletteTokens.bgSecondary,
                    display: 'inline-flex',
                    border: `1px solid ${paletteTokens.borderDivider}`,
                    maxWidth: '100%',
                    overflowX: 'auto',
                  }}
                >
                  <Tabs
                    value={selectedMonth}
                    onChange={(_, val) => setSelectedMonth(val)}
                    variant="scrollable"
                    scrollButtons="auto"
                    sx={{
                      minHeight: 44,
                      '& .MuiTabs-indicator': { display: 'none' },
                      '& .MuiTab-root': {
                        minHeight: 44,
                        borderRadius: 9999,
                        fontWeight: 900,
                        fontSize: '0.82rem',
                        px: { xs: 2, sm: 3 },
                        textTransform: 'uppercase',
                        color: paletteTokens.textMuted,
                        transition: 'all 0.2s ease',
                        '&.Mui-selected': {
                          backgroundColor: paletteTokens.coral,
                          color: `${paletteTokens.textLight} !important`,
                          boxShadow: '0 4px 14px rgba(242, 84, 45, 0.28)',
                        },
                      },
                    }}
                  >
                    {syllabusMonths.map((m, idx) => (
                      <Tab
                        key={idx}
                        label={
                          language === 'hi'
                            ? `माह ${m.monthNumber}`
                            : `Month ${m.monthNumber}`
                        }
                      />
                    ))}
                  </Tabs>
                </Box>

                {/* Active Month Syllabus Display */}
                {syllabusMonths[selectedMonth] && (
                  <Box>
                    {/* Month Header Banner */}
                    <Box
                      sx={{
                        p: 3,
                        borderRadius: '20px',
                        backgroundColor: paletteTokens.bgSecondary,
                        border: `1px solid ${paletteTokens.borderDivider}`,
                        mb: 3,
                      }}
                    >
                      <Typography
                        variant="h6"
                        fontWeight={900}
                        sx={{ color: paletteTokens.textPrimary, letterSpacing: '-0.01em', mb: 0.5 }}
                      >
                        {language === 'hi'
                          ? syllabusMonths[selectedMonth].monthTitleHi
                          : syllabusMonths[selectedMonth].monthTitle}
                      </Typography>
                      <Typography variant="body2" sx={{ color: paletteTokens.coral, fontWeight: 800 }}>
                        ✦ {language === 'hi' ? syllabusMonths[selectedMonth].themeHi : syllabusMonths[selectedMonth].theme}
                      </Typography>
                    </Box>

                    {/* 4 Weekly Breakdown Accordions/Cards */}
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                      {syllabusMonths[selectedMonth].weeks.map((week) => (
                        <Paper
                          key={week.weekNumber}
                          elevation={0}
                          sx={{
                            p: 3,
                            borderRadius: '20px',
                            backgroundColor: mode === 'light' ? paletteTokens.bgPrimary : 'rgba(255,255,255,0.02)',
                            border: `1px solid ${paletteTokens.borderDivider}`,
                            transition: 'all 0.2s ease',
                            '&:hover': {
                              borderColor: paletteTokens.coral,
                              boxShadow: '0 6px 18px rgba(44, 34, 30, 0.05)',
                            },
                          }}
                        >
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.5 }}>
                            <Chip
                              label={language === 'hi' ? `सप्ताह ${week.weekNumber}` : `Week ${week.weekNumber}`}
                              size="small"
                              sx={{
                                fontWeight: 900,
                                borderRadius: 9999,
                                backgroundColor: paletteTokens.coral,
                                color: paletteTokens.textLight,
                                fontSize: '0.7rem',
                              }}
                            />
                            <Typography variant="subtitle1" fontWeight={900} sx={{ color: paletteTokens.textPrimary }}>
                              {language === 'hi' ? week.topicHi : week.topic}
                            </Typography>
                          </Box>

                          <List disablePadding>
                            {(language === 'hi' ? week.detailsHi : week.details).map((detail, dIdx) => (
                              <ListItem key={dIdx} disableGutters sx={{ py: 0.4, alignItems: 'flex-start' }}>
                                <ListItemIcon sx={{ minWidth: 24, mt: '3px' }}>
                                  <CheckCircleIcon sx={{ fontSize: 16, color: paletteTokens.coral }} />
                                </ListItemIcon>
                                <ListItemText
                                  primary={detail}
                                  primaryTypographyProps={{
                                    fontSize: '0.88rem',
                                    color: paletteTokens.textMuted,
                                    lineHeight: 1.5,
                                    fontWeight: 600,
                                  }}
                                />
                              </ListItem>
                            ))}
                          </List>
                        </Paper>
                      ))}
                    </Box>
                  </Box>
                )}
              </Paper>

              {/* SECTION: WHAT YOU WILL LEARN & KEY OUTCOMES */}
              <Paper
                elevation={0}
                sx={{
                  p: { xs: 3, sm: 4.5 },
                  borderRadius: '24px',
                  backgroundColor: theme.palette.mode === 'light' ? paletteTokens.textLight : '#2A201B',
                  border: `1px solid ${paletteTokens.borderDivider}`,
                  mb: 4,
                  boxShadow: '0 8px 30px rgba(44, 34, 30, 0.04)',
                }}
              >
                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: 900,
                    color: mode === 'light' ? paletteTokens.textPrimary : paletteTokens.textLight,
                    letterSpacing: '-0.02em',
                    textTransform: 'uppercase',
                    mb: 3,
                  }}
                >
                  {language === 'hi' ? 'इस बैच में आपको क्या प्राप्त होगा' : 'What You Will Master in This Batch'}
                </Typography>

                <Grid container spacing={2.5}>
                  {(language === 'hi' ? course.featuresHi : course.features).map((feat, idx) => (
                    <Grid item xs={12} sm={6} key={idx}>
                      <Box
                        sx={{
                          p: 2.5,
                          borderRadius: '18px',
                          backgroundColor: paletteTokens.bgSecondary,
                          border: `1px solid ${paletteTokens.borderDivider}`,
                          height: '100%',
                          display: 'flex',
                          alignItems: 'flex-start',
                          gap: 1.5,
                        }}
                      >
                        <Box
                          sx={{
                            width: 28,
                            height: 28,
                            borderRadius: '50%',
                            backgroundColor: paletteTokens.coral,
                            color: paletteTokens.textLight,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                            fontWeight: 900,
                            fontSize: '0.78rem',
                          }}
                        >
                          ✓
                        </Box>
                        <Typography variant="body2" sx={{ color: paletteTokens.textPrimary, fontWeight: 700, lineHeight: 1.5 }}>
                          {feat}
                        </Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </Paper>

              {/* SECTION: CHAPTERS & RECORDED LECTURES OUTLINE */}
              <Paper
                elevation={0}
                sx={{
                  p: { xs: 3, sm: 4.5 },
                  borderRadius: '24px',
                  backgroundColor: theme.palette.mode === 'light' ? paletteTokens.textLight : '#2A201B',
                  border: `1px solid ${paletteTokens.borderDivider}`,
                  boxShadow: '0 8px 30px rgba(44, 34, 30, 0.04)',
                }}
              >
                <Typography
                  variant="h5"
                  sx={{
                    fontWeight: 900,
                    color: mode === 'light' ? paletteTokens.textPrimary : paletteTokens.textLight,
                    letterSpacing: '-0.02em',
                    textTransform: 'uppercase',
                    mb: 3,
                  }}
                >
                  {language === 'hi' ? 'अध्याय एवं व्याख्यान सूची' : 'Curriculum Modules & Lecture Outline'}
                </Typography>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                  {course.chapters.map((chapter) => (
                    <Accordion
                      key={chapter.id}
                      elevation={0}
                      defaultExpanded
                      sx={{
                        borderRadius: '18px !important',
                        border: `1px solid ${paletteTokens.borderDivider}`,
                        backgroundColor: mode === 'light' ? paletteTokens.bgPrimary : 'rgba(255,255,255,0.02)',
                        '&::before': { display: 'none' },
                        overflow: 'hidden',
                      }}
                    >
                      <AccordionSummary expandIcon={<ExpandMoreIcon sx={{ color: paletteTokens.coral }} />}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                          <MenuBookIcon sx={{ color: paletteTokens.coral, fontSize: 20 }} />
                          <Typography variant="subtitle2" fontWeight={800}>
                            {language === 'hi' ? chapter.titleHi : chapter.title}
                          </Typography>
                        </Box>
                      </AccordionSummary>
                      <AccordionDetails sx={{ pt: 0 }}>
                        <List disablePadding>
                          {chapter.lectures.map((lec) => (
                            <ListItem
                              key={lec.id}
                              sx={{
                                py: 1,
                                px: 1.5,
                                my: 0.5,
                                borderRadius: '12px',
                                backgroundColor: theme.palette.mode === 'light' ? paletteTokens.textLight : '#2A201B',
                                border: `1px solid ${paletteTokens.borderDivider}`,
                                display: 'flex',
                                justifyContent: 'space-between',
                              }}
                            >
                              <Box>
                                <Typography variant="body2" fontWeight={700}>
                                  {language === 'hi' ? lec.titleHi : lec.title}
                                </Typography>
                                <Typography variant="caption" sx={{ color: paletteTokens.textMuted }}>
                                  {language === 'hi' ? lec.descriptionHi : lec.description}
                                </Typography>
                              </Box>
                              <Chip
                                label={lec.duration}
                                size="small"
                                sx={{
                                  borderRadius: 9999,
                                  backgroundColor: paletteTokens.bgSecondary,
                                  color: paletteTokens.textPrimary,
                                  fontWeight: 700,
                                  fontSize: '0.7rem',
                                  alignSelf: 'center',
                                }}
                              />
                            </ListItem>
                          ))}
                        </List>
                      </AccordionDetails>
                    </Accordion>
                  ))}
                </Box>
              </Paper>
            </Grid>

            {/* Right 4 Columns: Sticky Enrollment Card & Quick Actions */}
            <Grid item xs={12} lg={4}>
              <Box sx={{ position: 'sticky', top: 90 }}>
                <Paper
                  elevation={0}
                  sx={{
                    borderRadius: '24px',
                    overflow: 'hidden',
                    backgroundColor: theme.palette.mode === 'light' ? paletteTokens.textLight : '#2A201B',
                    border: `2px solid ${paletteTokens.coral}`,
                    boxShadow: '0 12px 36px rgba(242, 84, 45, 0.14)',
                    mb: 3,
                  }}
                >
                  {/* Full-Bleed Edge-to-Edge Thumbnail */}
                  <Box
                    sx={{
                      height: 200,
                      width: '100%',
                      backgroundImage: `url(${course.thumbnail})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                    }}
                  />

                  <Box sx={{ p: 3.5 }}>
                    {/* Pricing Display */}
                    <Box sx={{ mb: 3 }}>
                      <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1.5, mb: 0.5 }}>
                        <Typography variant="h3" fontWeight={900} sx={{ color: paletteTokens.coral }}>
                          ₹{course.price}
                        </Typography>
                        <Typography
                          variant="h6"
                          sx={{ textDecoration: 'line-through', color: paletteTokens.textMuted, fontWeight: 700 }}
                        >
                          ₹{course.originalPrice}
                        </Typography>
                        <Chip
                          label="50% OFF"
                          size="small"
                          sx={{
                            backgroundColor: 'rgba(22, 163, 74, 0.12)',
                            color: '#16A34A',
                            fontWeight: 900,
                            borderRadius: 9999,
                            fontSize: '0.7rem',
                          }}
                        />
                      </Box>
                      <Typography variant="caption" sx={{ color: paletteTokens.textMuted, fontWeight: 600 }}>
                        {language === 'hi'
                          ? 'संपूर्ण ३-माह पाठ्यक्रम, लाइव कक्षाएं, रिकॉर्डिंग व नोट्स सहित'
                          : 'Complete 3-month access including live sessions, recordings & notes'}
                      </Typography>
                    </Box>

                    {/* Main Pill Enrollment CTA */}
                    <Button
                      fullWidth
                      variant="contained"
                      size="large"
                      startIcon={<ShoppingBagIcon />}
                      onClick={() => setPurchaseModalOpen(true)}
                      sx={{
                        py: 1.5,
                        borderRadius: 9999,
                        fontWeight: 900,
                        letterSpacing: '0.04em',
                        textTransform: 'uppercase',
                        backgroundColor: paletteTokens.coral,
                        color: paletteTokens.textLight,
                        boxShadow: '0 8px 24px rgba(242, 84, 45, 0.35)',
                        mb: 2,
                        '&:hover': {
                          backgroundColor: '#D9431E',
                          boxShadow: '0 12px 28px rgba(242, 84, 45, 0.45)',
                        },
                      }}
                    >
                      {t.batches.enrollBtn}
                    </Button>

                    {/* Direct Contact Button */}
                    <Button
                      component={Link}
                      href="/#contact"
                      fullWidth
                      variant="outlined"
                      startIcon={<QuestionAnswerIcon />}
                      sx={{
                        borderRadius: 9999,
                        fontWeight: 800,
                        borderColor: paletteTokens.borderDivider,
                        color: paletteTokens.textPrimary,
                        '&:hover': {
                          borderColor: paletteTokens.coral,
                          color: paletteTokens.coral,
                          backgroundColor: 'rgba(242, 84, 45, 0.04)',
                        },
                      }}
                    >
                      {language === 'hi' ? 'आचार्य जी से बात करें' : 'Talk to Acharya Ji'}
                    </Button>

                    <Divider sx={{ my: 3, borderColor: paletteTokens.borderDivider }} />

                    {/* Batch Highlights List */}
                    <Typography variant="caption" fontWeight={900} sx={{ textTransform: 'uppercase', letterSpacing: '0.06em', color: paletteTokens.textMuted, display: 'block', mb: 1.5 }}>
                      {language === 'hi' ? 'बैच की प्रमुख विशेषताएं:' : 'Batch Inclusions:'}
                    </Typography>

                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.2 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <LiveTvIcon sx={{ fontSize: 16, color: paletteTokens.coral }} />
                        <Typography variant="caption" fontWeight={700} sx={{ color: paletteTokens.textPrimary }}>
                          {course.liveClassesPerWeek} {language === 'hi' ? 'लाइव इंटरैक्टिव कक्षाएं प्रति सप्ताह' : 'Live Interactive Classes / Week'}
                        </Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <VideoLibraryIcon sx={{ fontSize: 16, color: paletteTokens.coral }} />
                        <Typography variant="caption" fontWeight={700} sx={{ color: paletteTokens.textPrimary }}>
                          {language === 'hi' ? 'सभी लाइव कक्षाओं की असीमित एचडी रिकॉर्डिंग' : 'Unlimited HD Replays of all sessions'}
                        </Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <WorkspacePremiumIcon sx={{ fontSize: 16, color: paletteTokens.coral }} />
                        <Typography variant="caption" fontWeight={700} sx={{ color: paletteTokens.textPrimary }}>
                          {language === 'hi' ? 'आचार्य जी द्वारा हस्ताक्षरित पूर्णता प्रमाण-पत्र' : 'Signed Certificate of Completion'}
                        </Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <MenuBookIcon sx={{ fontSize: 16, color: paletteTokens.coral }} />
                        <Typography variant="caption" fontWeight={700} sx={{ color: paletteTokens.textPrimary }}>
                          {language === 'hi' ? 'अध्याय-वार मुद्रण योग्य पीडीएफ नोट्स व कार्यपत्रिकाएं' : 'Chapterwise Printable PDF Notes & Worksheets'}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                </Paper>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Enrollment Purchase Flow Modal */}
      {purchaseModalOpen && (
        <CoursePurchaseModal
          open={purchaseModalOpen}
          course={course}
          onClose={() => setPurchaseModalOpen(false)}
        />
      )}

      <Footer />
    </Box>
  );
}

