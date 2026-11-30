import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import {
  Box,
  Typography,
  Paper,
  Grid,
  Button,
  Chip,
  Avatar,
  Divider,
  Tabs,
  Tab,
  LinearProgress,
  Tooltip,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  useTheme,
} from '@mui/material';
import PrintIcon from '@mui/icons-material/Print';
import ShareIcon from '@mui/icons-material/Share';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import AssessmentIcon from '@mui/icons-material/Assessment';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import StarIcon from '@mui/icons-material/Star';
import SchoolIcon from '@mui/icons-material/School';
import EventAvailableIcon from '@mui/icons-material/EventAvailable';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import LightbulbIcon from '@mui/icons-material/Lightbulb';
import AutoGraphIcon from '@mui/icons-material/AutoGraph';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import DownloadDoneIcon from '@mui/icons-material/DownloadDone';
import { DashboardLayout } from '../../components/dashboard/DashboardLayout';
import { useLanguage } from '../../context/LanguageContext';
import { useThemeMode } from '../../context/ThemeModeContext';
import { useAuth } from '../../context/AuthContext';
import { useCourses } from '../../context/CourseContext';
import { notify } from '../../utils/notify';
import { paletteTokens } from '../../theme';

interface SubjectMark {
  topic: string;
  topicHi: string;
  category: string;
  categoryHi: string;
  maxMarks: number;
  scoredMarks: number;
  grade: string;
  status: 'excellent' | 'good' | 'average';
}

export default function StudentProgressReportPage() {
  const { t, language } = useLanguage();
  const { mode } = useThemeMode();
  const theme = useTheme();
  const { user } = useAuth();
  const { courses } = useCourses();

  const [activeTab, setActiveTab] = useState<'all' | 'reportCard' | 'progress' | 'analysis'>('all');
  const [hoveredPoint, setHoveredPoint] = useState<{ week: string; score: number; avg: number } | null>(null);

  // Active enrolled course
  const enrolledCourses = courses.filter((c) => user?.enrolledCourseIds?.includes(c.id));
  const activeCourse = enrolledCourses.length > 0 ? enrolledCourses[0] : courses[1];

  const studentId =
    user?.id === 'user-std-1' || !user?.id
      ? 'SKT-2024-1000'
      : `SKT-2024-${user.id.replace(/\D/g, '').padEnd(4, '0').slice(-4) || '1000'}`;

  // Subject-wise Marks Data
  const marksData: SubjectMark[] = [
    {
      topic: 'Sandhi Prakaran (Swar, Vyanjan, Visarga)',
      topicHi: 'संधि प्रकरण (स्वर, व्यंजन, विसर्ग संधि)',
      category: 'Grammar',
      categoryHi: 'व्याकरण',
      maxMarks: 50,
      scoredMarks: 48,
      grade: 'A+',
      status: 'excellent',
    },
    {
      topic: 'Samas & Karak Vibhakti Rules',
      topicHi: 'समास एवं कारक विभक्ति नियम',
      category: 'Grammar',
      categoryHi: 'व्याकरण',
      maxMarks: 50,
      scoredMarks: 46,
      grade: 'A+',
      status: 'excellent',
    },
    {
      topic: 'Shabd Roop & Dhatu Roop Memorization',
      topicHi: 'शब्द रूप एवं धातु रूप (राम, लता, भू, गम् आदि)',
      category: 'Vocabulary',
      categoryHi: 'शब्द ज्ञान',
      maxMarks: 50,
      scoredMarks: 49,
      grade: 'A+',
      status: 'excellent',
    },
    {
      topic: 'Hindi to Sanskrit Translation (Anuvad)',
      topicHi: 'हिंदी से संस्कृत अनुवाद एवं वाक्य विन्यास',
      category: 'Composition',
      categoryHi: 'रचना',
      maxMarks: 50,
      scoredMarks: 44,
      grade: 'A',
      status: 'good',
    },
    {
      topic: 'Shemushi Textbook Literature & Shloka Arth',
      topicHi: 'शेमुषी पाठ्यपुस्तक साहित्य एवं श्लोकार्थ',
      category: 'Literature',
      categoryHi: 'साहित्य',
      maxMarks: 50,
      scoredMarks: 47,
      grade: 'A+',
      status: 'excellent',
    },
    {
      topic: 'Unseen Prose & Poetry Comprehension',
      topicHi: 'अपठित गद्यांश एवं पद्यांश अवबोधन',
      category: 'Comprehension',
      categoryHi: 'बोध',
      maxMarks: 50,
      scoredMarks: 45,
      grade: 'A',
      status: 'good',
    },
    {
      topic: 'Oral Sanskrit Recitation & Shloka Pronunciation',
      topicHi: 'मौखिक संस्कृत उच्चारण एवं सस्वर श्लोक पाठन',
      category: 'Oral / Viva',
      categoryHi: 'मौखिक',
      maxMarks: 50,
      scoredMarks: 49,
      grade: 'A+',
      status: 'excellent',
    },
  ];

  const totalMaxMarks = marksData.reduce((acc, m) => acc + m.maxMarks, 0);
  const totalScoredMarks = marksData.reduce((acc, m) => acc + m.scoredMarks, 0);
  const overallPercentage = ((totalScoredMarks / totalMaxMarks) * 100).toFixed(1);
  const cgpa = (parseFloat(overallPercentage) / 9.5).toFixed(1);

  // Weekly Progress Tests Data (Line Chart)
  const weeklyTests = [
    { week: 'W1', label: 'Week 1', score: 78, avg: 72 },
    { week: 'W2', label: 'Week 2', score: 82, avg: 74 },
    { week: 'W3', label: 'Week 3', score: 85, avg: 76 },
    { week: 'W4', label: 'Week 4', score: 83, avg: 75 },
    { week: 'W5', label: 'Week 5', score: 89, avg: 78 },
    { week: 'W6', label: 'Week 6', score: 91, avg: 79 },
    { week: 'W7', label: 'Week 7', score: 94, avg: 81 },
    { week: 'W8', label: 'Week 8', score: 95, avg: 82 },
  ];

  // Daily Study Hours Data (Bar Chart)
  const studyHours = [
    { day: 'Mon', dayHi: 'सोम', hours: 2.5 },
    { day: 'Tue', dayHi: 'मंगल', hours: 3.0 },
    { day: 'Wed', dayHi: 'बुध', hours: 2.0 },
    { day: 'Thu', dayHi: 'गुरु', hours: 3.5 },
    { day: 'Fri', dayHi: 'शुक्र', hours: 4.0 },
    { day: 'Sat', dayHi: 'शनि', hours: 5.0 },
    { day: 'Sun', dayHi: 'रवि', hours: 3.5 },
  ];
  const maxStudyHours = Math.max(...studyHours.map((s) => s.hours));

  // Competency Analysis Data
  const competencies = [
    { name: 'Sanskrit Grammar (व्याकरण)', score: 96, avg: 78, highlight: 'उत्कृष्ट (Exceptional)' },
    { name: 'Shabd & Dhatu Knowledge (शब्द ज्ञान)', score: 98, avg: 80, highlight: 'सर्वोच्च (Mastery)' },
    { name: 'Pronunciation & Recitation (उच्चारण)', score: 98, avg: 75, highlight: 'स्पष्ट एवं शुद्ध' },
    { name: 'Literature & Shloka Context (साहित्य)', score: 94, avg: 82, highlight: 'गहन समझ' },
    { name: 'Unseen Passages (अपठित बोध)', score: 90, avg: 76, highlight: 'सटीक उत्तर' },
    { name: 'Sentence Translation (अनुवाद एवं रचना)', score: 88, avg: 70, highlight: 'अभ्यास की आवश्यकता' },
  ];

  const handlePrint = () => {
    window.print();
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Academic Report Card - ${user?.name || 'Aarav Sharma'}`,
          text: `Sanskrit Study Official Report Card: ${overallPercentage}% (Grade A+). Acharya Girdhari Narayan Sahu.`,
          url: window.location.href,
        });
      } catch {
        // user cancel
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      notify.info(language === 'hi' ? 'रिपोर्ट लिंक कॉपी किया गया!' : 'Report link copied to clipboard!');
    }
  };

  // SVG Chart Dimensions
  const chartWidth = 580;
  const chartHeight = 220;
  const paddingX = 45;
  const paddingY = 30;
  const plotWidth = chartWidth - paddingX * 2;
  const plotHeight = chartHeight - paddingY * 2;

  // Calculate points for line chart
  const minScore = 65;
  const maxScore = 100;

  const getX = (index: number) => paddingX + (index / (weeklyTests.length - 1)) * plotWidth;
  const getY = (val: number) => chartHeight - paddingY - ((val - minScore) / (maxScore - minScore)) * plotHeight;

  const scorePoints = weeklyTests.map((pt, i) => `${getX(i)},${getY(pt.score)}`).join(' ');
  const avgPoints = weeklyTests.map((pt, i) => `${getX(i)},${getY(pt.avg)}`).join(' ');
  const areaPoints = `${getX(0)},${chartHeight - paddingY} ${scorePoints} ${getX(weeklyTests.length - 1)},${chartHeight - paddingY}`;

  return (
    <DashboardLayout title={language === 'hi' ? 'प्रगति पत्रक एवं विश्लेषण' : 'Report Card & Analytics'}>
      <Head>
        <title>{`${language === 'hi' ? 'प्रगति पत्रक एवं विश्लेषण' : 'Report Card & Analytics'} | ${t.brand.name}`}</title>
        <style>{`
          @media print {
            @page {
              size: A4 portrait;
              margin: 8mm 10mm;
            }

            *, *::before, *::after {
              -webkit-print-color-adjust: exact !important;
              print-color-adjust: exact !important;
            }

            header, nav, aside, footer, .MuiAppBar-root, .MuiDrawer-root, .no-print {
              display: none !important;
              visibility: hidden !important;
              height: 0 !important;
            }

            main {
              margin: 0 !important;
              padding: 0 !important;
              width: 100% !important;
              min-height: auto !important;
              background: transparent !important;
            }

            #printable-report-card-area {
              display: block !important;
              visibility: visible !important;
              width: 100% !important;
              max-width: 190mm !important;
              margin: 0 auto !important;
              padding: 0 !important;
              background: #FFFFFF !important;
              page-break-inside: avoid !important;
              break-inside: avoid !important;
              page-break-after: avoid !important;
              break-after: avoid !important;
            }

            .print-table {
              width: 100% !important;
              border-collapse: collapse !important;
            }

            .print-table th, .print-table td {
              border: 1px solid #D9C8BC !important;
              padding: 6px 8px !important;
              font-size: 8.5pt !important;
            }
          }
        `}</style>
      </Head>

      {/* Screen Header & Action Bar */}
      <Box sx={{ mb: 3 }} className="no-print">
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2, mb: 2 }}>
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2, mb: 0.5 }}>
              <Box
                sx={{
                  width: 36,
                  height: 36,
                  borderRadius: '50%',
                  backgroundColor: paletteTokens.coral,
                  color: '#FFFDFB',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 900,
                  fontSize: '1rem',
                  boxShadow: '0 4px 12px rgba(242, 84, 45, 0.3)',
                }}
              >
                📊
              </Box>
              <Typography variant="h5" fontWeight={900} sx={{ letterSpacing: '-0.02em', color: theme.palette.text.primary }}>
                {language === 'hi' ? 'विद्यार्थी प्रगति पत्रक एवं विश्लेषण' : 'Student Report Card & Progress Analytics'}
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ color: paletteTokens.textMuted }}>
              {language === 'hi'
                ? 'आचार्य गिरधारी नारायण साहु द्वारा सत्यापित अधिकृत अंकतालिका, साप्ताहिक परीक्षा प्रगति एवं दक्षता विश्लेषण।'
                : 'Verified academic progress transcript, weekly test trends, and competency analysis under Acharya Girdhari Narayan Sahu.'}
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', gap: 1.2, alignItems: 'center', flexWrap: 'wrap' }}>
            <Button
              variant="outlined"
              size="small"
              onClick={handleShare}
              startIcon={<ShareIcon />}
              sx={{
                borderRadius: 9999,
                fontWeight: 800,
                fontSize: '0.82rem',
                borderColor: '#E8D5C8',
                color: theme.palette.text.primary,
                backgroundColor: mode === 'light' ? '#FFFDFB' : 'rgba(255,255,255,0.04)',
                '&:hover': {
                  borderColor: paletteTokens.coral,
                  color: paletteTokens.coral,
                },
              }}
            >
              {language === 'hi' ? 'शेयर करें' : 'Share'}
            </Button>

            <Button
              variant="contained"
              size="small"
              onClick={handlePrint}
              startIcon={<PrintIcon />}
              sx={{
                borderRadius: 9999,
                fontWeight: 800,
                fontSize: '0.82rem',
                backgroundColor: paletteTokens.coral,
                color: '#FFFDFB',
                boxShadow: '0 4px 12px rgba(242, 84, 45, 0.3)',
                '&:hover': {
                  backgroundColor: '#D9431E',
                },
              }}
            >
              {language === 'hi' ? 'प्रिंट / पीडीएफ सेव करें' : 'Print / Save PDF'}
            </Button>
          </Box>
        </Box>

        {/* Tab Controls */}
        <Box sx={{ borderBottom: `1px solid ${paletteTokens.borderDivider}`, mb: 3 }}>
          <Tabs
            value={activeTab}
            onChange={(_, val) => setActiveTab(val)}
            variant="scrollable"
            scrollButtons="auto"
            sx={{
              '& .MuiTab-root': {
                fontWeight: 800,
                fontSize: '0.88rem',
                textTransform: 'none',
                minHeight: 46,
                color: paletteTokens.textMuted,
                '&.Mui-selected': {
                  color: paletteTokens.coral,
                },
              },
              '& .MuiTabs-indicator': {
                backgroundColor: paletteTokens.coral,
                height: 3,
                borderRadius: '3px 3px 0 0',
              },
            }}
          >
            <Tab value="all" label={language === 'hi' ? 'समग्र अवलोकन (All)' : 'Complete Overview'} icon={<AssessmentIcon sx={{ fontSize: 18 }} />} iconPosition="start" />
            <Tab value="reportCard" label={language === 'hi' ? 'प्रगति पत्रक (Report Card)' : 'Official Report Card'} icon={<EmojiEventsIcon sx={{ fontSize: 18 }} />} iconPosition="start" />
            <Tab value="progress" label={language === 'hi' ? 'प्रगति चार्ट (Progress Charts)' : 'Weekly Progress Charts'} icon={<TrendingUpIcon sx={{ fontSize: 18 }} />} iconPosition="start" />
            <Tab value="analysis" label={language === 'hi' ? 'दक्षता विश्लेषण (Analysis)' : 'Topic & Strength Analysis'} icon={<AutoGraphIcon sx={{ fontSize: 18 }} />} iconPosition="start" />
          </Tabs>
        </Box>
      </Box>

      {/* Screen & Print Content Area */}
      <Box id="printable-report-card-area">
        {/* Top 4 KPI Metric Cards (Visible on screen and in complete report) */}
        <Grid container spacing={2.5} sx={{ mb: 3.5 }}>
          {/* Overall Percentage */}
          <Grid item xs={12} sm={6} md={3}>
            <Paper
              elevation={0}
              sx={{
                p: 2.5,
                borderRadius: '20px',
                backgroundColor: mode === 'light' ? '#FFFDFB' : '#2A201B',
                border: '1px solid #E8D5C8',
                display: 'flex',
                alignItems: 'center',
                gap: 2,
                boxShadow: '0 4px 16px rgba(44, 34, 30, 0.04)',
              }}
            >
              <Box
                sx={{
                  width: 52,
                  height: 52,
                  borderRadius: '16px',
                  backgroundColor: 'rgba(242, 84, 45, 0.12)',
                  color: paletteTokens.coral,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 900,
                  fontSize: '1.4rem',
                }}
              >
                🏆
              </Box>
              <Box>
                <Typography variant="caption" sx={{ color: paletteTokens.textMuted, fontWeight: 700, textTransform: 'uppercase', fontSize: '0.68rem', display: 'block' }}>
                  {language === 'hi' ? 'समग्र प्राप्तांक' : 'Overall Score'}
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 0.8 }}>
                  <Typography variant="h5" fontWeight={900} sx={{ color: paletteTokens.coral }}>
                    {overallPercentage}%
                  </Typography>
                  <Chip
                    label="Grade A+"
                    size="small"
                    sx={{
                      height: 18,
                      fontSize: '0.62rem',
                      fontWeight: 800,
                      backgroundColor: 'rgba(22, 163, 74, 0.12)',
                      color: '#16A34A',
                    }}
                  />
                </Box>
                <Typography variant="caption" sx={{ color: '#16A34A', fontWeight: 800, fontSize: '0.72rem' }}>
                  {language === 'hi' ? 'उत्कृष्ट (CGPA: ' + cgpa + ')' : 'Outstanding (CGPA: ' + cgpa + ')'}
                </Typography>
              </Box>
            </Paper>
          </Grid>

          {/* Academic Rank */}
          <Grid item xs={12} sm={6} md={3}>
            <Paper
              elevation={0}
              sx={{
                p: 2.5,
                borderRadius: '20px',
                backgroundColor: mode === 'light' ? '#FFFDFB' : '#2A201B',
                border: '1px solid #E8D5C8',
                display: 'flex',
                alignItems: 'center',
                gap: 2,
                boxShadow: '0 4px 16px rgba(44, 34, 30, 0.04)',
              }}
            >
              <Box
                sx={{
                  width: 52,
                  height: 52,
                  borderRadius: '16px',
                  backgroundColor: 'rgba(246, 184, 130, 0.25)',
                  color: '#D97706',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 900,
                  fontSize: '1.4rem',
                }}
              >
                🎖️
              </Box>
              <Box>
                <Typography variant="caption" sx={{ color: paletteTokens.textMuted, fontWeight: 700, textTransform: 'uppercase', fontSize: '0.68rem', display: 'block' }}>
                  {language === 'hi' ? 'बैच में स्थान' : 'Batch Rank'}
                </Typography>
                <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 0.8 }}>
                  <Typography variant="h5" fontWeight={900} sx={{ color: theme.palette.text.primary }}>
                    Rank #3
                  </Typography>
                  <Typography variant="caption" sx={{ color: paletteTokens.textMuted, fontWeight: 700 }}>
                    / 148
                  </Typography>
                </Box>
                <Typography variant="caption" sx={{ color: '#D97706', fontWeight: 800, fontSize: '0.72rem' }}>
                  {language === 'hi' ? 'शीर्ष 2% विद्यार्थी' : 'Top 2% Percentile'}
                </Typography>
              </Box>
            </Paper>
          </Grid>

          {/* Attendance Rate */}
          <Grid item xs={12} sm={6} md={3}>
            <Paper
              elevation={0}
              sx={{
                p: 2.5,
                borderRadius: '20px',
                backgroundColor: mode === 'light' ? '#FFFDFB' : '#2A201B',
                border: '1px solid #E8D5C8',
                display: 'flex',
                alignItems: 'center',
                gap: 2,
                boxShadow: '0 4px 16px rgba(44, 34, 30, 0.04)',
              }}
            >
              <Box
                sx={{
                  width: 52,
                  height: 52,
                  borderRadius: '16px',
                  backgroundColor: 'rgba(22, 163, 74, 0.12)',
                  color: '#16A34A',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 900,
                  fontSize: '1.4rem',
                }}
              >
                📅
              </Box>
              <Box>
                <Typography variant="caption" sx={{ color: paletteTokens.textMuted, fontWeight: 700, textTransform: 'uppercase', fontSize: '0.68rem', display: 'block' }}>
                  {language === 'hi' ? 'लाइव क्लास उपस्थिति' : 'Live Attendance'}
                </Typography>
                <Typography variant="h5" fontWeight={900} sx={{ color: '#16A34A' }}>
                  95.8%
                </Typography>
                <Typography variant="caption" sx={{ color: paletteTokens.textMuted, fontWeight: 700, fontSize: '0.72rem' }}>
                  {language === 'hi' ? '46/48 सत्र उपस्थित' : '46 / 48 Sessions'}
                </Typography>
              </Box>
            </Paper>
          </Grid>

          {/* Assignments / Homework Completion */}
          <Grid item xs={12} sm={6} md={3}>
            <Paper
              elevation={0}
              sx={{
                p: 2.5,
                borderRadius: '20px',
                backgroundColor: mode === 'light' ? '#FFFDFB' : '#2A201B',
                border: '1px solid #E8D5C8',
                display: 'flex',
                alignItems: 'center',
                gap: 2,
                boxShadow: '0 4px 16px rgba(44, 34, 30, 0.04)',
              }}
            >
              <Box
                sx={{
                  width: 52,
                  height: 52,
                  borderRadius: '16px',
                  backgroundColor: 'rgba(37, 99, 235, 0.12)',
                  color: '#2563EB',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 900,
                  fontSize: '1.4rem',
                }}
              >
                📝
              </Box>
              <Box>
                <Typography variant="caption" sx={{ color: paletteTokens.textMuted, fontWeight: 700, textTransform: 'uppercase', fontSize: '0.68rem', display: 'block' }}>
                  {language === 'hi' ? 'अभ्यास व गृहकार्य' : 'Homework Completed'}
                </Typography>
                <Typography variant="h5" fontWeight={900} sx={{ color: '#2563EB' }}>
                  19 / 20
                </Typography>
                <Typography variant="caption" sx={{ color: '#2563EB', fontWeight: 800, fontSize: '0.72rem' }}>
                  {language === 'hi' ? '95% समय पर जमा' : '95% On-Time Submission'}
                </Typography>
              </Box>
            </Paper>
          </Grid>
        </Grid>

        {/* ========================================================= */}
        {/* SECTION 1: OFFICIAL STUDENT REPORT CARD (प्रगति पत्रक)   */}
        {/* ========================================================= */}
        {(activeTab === 'all' || activeTab === 'reportCard') && (
          <Paper
            elevation={0}
            sx={{
              p: { xs: 2.5, sm: 4 },
              borderRadius: '24px',
              backgroundColor: mode === 'light' ? '#FFFDFB' : '#2A201B',
              border: '2px solid #E8D5C8',
              mb: 4,
              boxShadow: '0 8px 30px rgba(44, 34, 30, 0.06)',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Top Certificate Watermark Decorator */}
            <Box
              sx={{
                position: 'absolute',
                right: 20,
                top: 20,
                fontSize: '8rem',
                opacity: 0.04,
                fontWeight: 900,
                userSelect: 'none',
                pointerEvents: 'none',
              }}
            >
              ॐ
            </Box>

            {/* Official Report Card Header */}
            <Box
              sx={{
                display: 'flex',
                flexDirection: { xs: 'column', sm: 'row' },
                alignItems: { xs: 'flex-start', sm: 'center' },
                justifyContent: 'space-between',
                borderBottom: '2px solid #F2542D',
                pb: 2.5,
                mb: 3,
                gap: 2,
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                <Box
                  sx={{
                    width: 58,
                    height: 58,
                    borderRadius: '16px',
                    backgroundColor: '#F2542D',
                    color: '#FFFDFB',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 900,
                    fontSize: '1.8rem',
                    boxShadow: '0 4px 14px rgba(242, 84, 45, 0.35)',
                  }}
                >
                  ✳
                </Box>
                <Box>
                  <Typography variant="h5" fontWeight={900} sx={{ letterSpacing: '0.02em', color: '#2C221E' }}>
                    SANSKRIT STUDY (संस्कृत अध्ययन)
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#F2542D', fontWeight: 800, letterSpacing: '0.08em', textTransform: 'uppercase', display: 'block' }}>
                    आचार्य गिरधारी नारायण साहु • आधिकारिक विद्यार्थी प्रगति पत्रक
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#6B5B53', fontStyle: 'italic' }}>
                    "सा विद्या या विमुक्तये" • Official Academic Performance Transcript
                  </Typography>
                </Box>
              </Box>

              <Box sx={{ textAlign: { xs: 'left', sm: 'right' } }}>
                <Chip
                  label={language === 'hi' ? 'सत्र 2024-25 (सक्रिय)' : 'Session: Nov 2024 – Jan 2025'}
                  sx={{
                    fontWeight: 800,
                    fontSize: '0.74rem',
                    backgroundColor: '#F6E3D5',
                    color: '#2C221E',
                    border: '1px solid #E8D5C8',
                    mb: 0.5,
                  }}
                />
                <Typography variant="caption" sx={{ display: 'block', color: '#6B5B53', fontWeight: 700 }}>
                  Date of Evaluation: 15 Nov 2024
                </Typography>
              </Box>
            </Box>

            {/* Student Credential Header Strip */}
            <Box
              sx={{
                p: 2,
                borderRadius: '16px',
                backgroundColor: '#FDF4ED',
                border: '1px solid #E8D5C8',
                mb: 3,
              }}
            >
              <Grid container spacing={2} alignItems="center">
                <Grid item xs={12} sm={3}>
                  <Typography variant="caption" sx={{ color: '#8A7A71', fontWeight: 700, textTransform: 'uppercase', fontSize: '0.65rem' }}>
                    {language === 'hi' ? 'विद्यार्थी का नाम' : 'STUDENT NAME'}
                  </Typography>
                  <Typography variant="subtitle1" fontWeight={900} sx={{ color: '#2C221E' }}>
                    {user?.name || 'Aarav Sharma'}
                  </Typography>
                </Grid>

                <Grid item xs={6} sm={3}>
                  <Typography variant="caption" sx={{ color: '#8A7A71', fontWeight: 700, textTransform: 'uppercase', fontSize: '0.65rem' }}>
                    {language === 'hi' ? 'विद्यार्थी आईडी' : 'STUDENT ID'}
                  </Typography>
                  <Typography variant="subtitle2" fontWeight={900} sx={{ color: '#F2542D' }}>
                    {studentId}
                  </Typography>
                </Grid>

                <Grid item xs={6} sm={3}>
                  <Typography variant="caption" sx={{ color: '#8A7A71', fontWeight: 700, textTransform: 'uppercase', fontSize: '0.65rem' }}>
                    {language === 'hi' ? 'कक्षा / स्तर' : 'CLASS / LEVEL'}
                  </Typography>
                  <Typography variant="subtitle2" fontWeight={800} sx={{ color: '#2C221E' }}>
                    {user?.gradeOrClass || 'Class 10th (CBSE)'}
                  </Typography>
                </Grid>

                <Grid item xs={12} sm={3}>
                  <Typography variant="caption" sx={{ color: '#8A7A71', fontWeight: 700, textTransform: 'uppercase', fontSize: '0.65rem' }}>
                    {language === 'hi' ? 'संबद्ध बैच' : 'ENROLLED BATCH'}
                  </Typography>
                  <Typography variant="subtitle2" fontWeight={800} noWrap sx={{ color: '#2C221E' }}>
                    {language === 'hi' ? activeCourse?.titleHi : activeCourse?.title}
                  </Typography>
                </Grid>
              </Grid>
            </Box>

            {/* Subject Marks Table */}
            <Typography variant="subtitle1" fontWeight={900} sx={{ color: '#2C221E', mb: 1.5, display: 'flex', alignItems: 'center', gap: 1 }}>
              <MenuBookIcon sx={{ color: '#F2542D', fontSize: 20 }} />
              {language === 'hi' ? 'विषयवार मूल्यांकन एवं अंक विवरण' : 'Topic-Wise Marks Breakdown & Evaluation'}
            </Typography>

            <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid #E8D5C8', borderRadius: '16px', mb: 3 }}>
              <Table className="print-table" size="small">
                <TableHead sx={{ backgroundColor: '#F6E3D5' }}>
                  <TableRow>
                    <TableCell sx={{ fontWeight: 900, color: '#2C221E', fontSize: '0.78rem' }}>#</TableCell>
                    <TableCell sx={{ fontWeight: 900, color: '#2C221E', fontSize: '0.78rem' }}>
                      {language === 'hi' ? 'पाठ्यक्रम विषय / टॉपिक' : 'Topic / Learning Domain'}
                    </TableCell>
                    <TableCell sx={{ fontWeight: 900, color: '#2C221E', fontSize: '0.78rem' }}>
                      {language === 'hi' ? 'श्रेणी' : 'Category'}
                    </TableCell>
                    <TableCell align="center" sx={{ fontWeight: 900, color: '#2C221E', fontSize: '0.78rem' }}>
                      {language === 'hi' ? 'पूर्णांक' : 'Max Marks'}
                    </TableCell>
                    <TableCell align="center" sx={{ fontWeight: 900, color: '#2C221E', fontSize: '0.78rem' }}>
                      {language === 'hi' ? 'प्राप्तांक' : 'Marks Scored'}
                    </TableCell>
                    <TableCell align="center" sx={{ fontWeight: 900, color: '#2C221E', fontSize: '0.78rem' }}>
                      %
                    </TableCell>
                    <TableCell align="center" sx={{ fontWeight: 900, color: '#2C221E', fontSize: '0.78rem' }}>
                      {language === 'hi' ? 'ग्रेड' : 'Grade'}
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {marksData.map((mark, index) => {
                    const percentage = Math.round((mark.scoredMarks / mark.maxMarks) * 100);
                    return (
                      <TableRow key={index} sx={{ '&:nth-of-type(even)': { backgroundColor: '#FFFDFB' }, '&:hover': { backgroundColor: '#FDF4ED' } }}>
                        <TableCell sx={{ fontWeight: 800, color: '#8A7A71', fontSize: '0.8rem' }}>{index + 1}</TableCell>
                        <TableCell sx={{ fontWeight: 800, color: '#2C221E', fontSize: '0.84rem' }}>
                          {language === 'hi' ? mark.topicHi : mark.topic}
                        </TableCell>
                        <TableCell sx={{ color: '#6B5B53', fontSize: '0.78rem' }}>
                          {language === 'hi' ? mark.categoryHi : mark.category}
                        </TableCell>
                        <TableCell align="center" sx={{ fontWeight: 700, color: '#6B5B53', fontSize: '0.82rem' }}>
                          {mark.maxMarks}
                        </TableCell>
                        <TableCell align="center" sx={{ fontWeight: 900, color: '#F2542D', fontSize: '0.88rem' }}>
                          {mark.scoredMarks}
                        </TableCell>
                        <TableCell align="center" sx={{ fontWeight: 800, color: '#2C221E', fontSize: '0.82rem' }}>
                          {percentage}%
                        </TableCell>
                        <TableCell align="center">
                          <Chip
                            label={mark.grade}
                            size="small"
                            sx={{
                              height: 20,
                              fontWeight: 900,
                              fontSize: '0.68rem',
                              backgroundColor: mark.grade === 'A+' ? 'rgba(22, 163, 74, 0.12)' : 'rgba(242, 84, 45, 0.12)',
                              color: mark.grade === 'A+' ? '#16A34A' : '#F2542D',
                            }}
                          />
                        </TableCell>
                      </TableRow>
                    );
                  })}
                  {/* Total Aggregate Row */}
                  <TableRow sx={{ backgroundColor: '#FDF4ED', borderTop: '2px solid #E8D5C8' }}>
                    <TableCell colSpan={3} sx={{ fontWeight: 900, color: '#2C221E', fontSize: '0.88rem', textTransform: 'uppercase' }}>
                      {language === 'hi' ? 'कुल योग (Aggregate Total)' : 'Grand Total Score'}
                    </TableCell>
                    <TableCell align="center" sx={{ fontWeight: 900, color: '#2C221E', fontSize: '0.92rem' }}>
                      {totalMaxMarks}
                    </TableCell>
                    <TableCell align="center" sx={{ fontWeight: 900, color: '#F2542D', fontSize: '1rem' }}>
                      {totalScoredMarks}
                    </TableCell>
                    <TableCell align="center" sx={{ fontWeight: 900, color: '#16A34A', fontSize: '0.95rem' }}>
                      {overallPercentage}%
                    </TableCell>
                    <TableCell align="center">
                      <Chip
                        label="A+ (उत्कृष्ट)"
                        size="small"
                        sx={{
                          height: 22,
                          fontWeight: 900,
                          fontSize: '0.72rem',
                          backgroundColor: '#16A34A',
                          color: '#FFFDFB',
                        }}
                      />
                    </TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </TableContainer>

            {/* Acharya Ji's Official Remarks & Stamp Section */}
            <Grid container spacing={3} alignItems="stretch">
              <Grid item xs={12} md={8}>
                <Box
                  sx={{
                    p: 2.5,
                    borderRadius: '16px',
                    backgroundColor: '#FDF4ED',
                    border: '1.5px solid #E8D5C8',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                  }}
                >
                  <Typography variant="caption" sx={{ fontWeight: 900, color: '#F2542D', textTransform: 'uppercase', letterSpacing: '0.04em', display: 'flex', alignItems: 'center', gap: 0.8, mb: 0.8 }}>
                    <StarIcon sx={{ fontSize: 16 }} />
                    {language === 'hi' ? 'आचार्य जी का व्यक्तिगत मूल्यांकन एवं शुभाशीर्वाद' : "Acharya Ji's Official Remarks & Blessing"}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#2C221E', lineHeight: 1.6, fontStyle: 'italic', fontWeight: 600 }}>
                    {language === 'hi'
                      ? '“आरव का संस्कृत व्याकरण, शब्द रूप और श्लोक उच्चारण अत्यंत प्रशंसनीय एवं सुदृढ़ है। केवल वाक्य रचना एवं हिंदी से संस्कृत अनुवाद में थोड़ा और अभ्यास अपेक्षित है, जिससे आगामी बोर्ड परीक्षा में 100/100 अंक सुनिश्चित हो सकें। मेरी ओर से उज्ज्वल भविष्य हेतु हार्दिक शुभाशीर्वाद!”'
                      : '"Aarav has shown outstanding dedication. His mastery over Sandhi, Shabd Roop, and oral recitation is phenomenal. Practicing rapid sentence translation will make his upcoming exams seamless. Heartiest blessings for scholarly brilliance!"'}
                  </Typography>
                </Box>
              </Grid>

              <Grid item xs={12} md={4}>
                <Box
                  sx={{
                    p: 2.5,
                    borderRadius: '16px',
                    border: '1.5px dashed #D9C8BC',
                    textAlign: 'center',
                    backgroundColor: '#FFFDFB',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}
                >
                  {/* Signature */}
                  <Typography
                    sx={{
                      fontFamily: '"Caveat", cursive',
                      fontSize: '1.45rem',
                      color: '#F2542D',
                      fontWeight: 700,
                      lineHeight: 1,
                      mb: 0.5,
                    }}
                  >
                    गिरधारी नारायण साहु
                  </Typography>
                  <Typography variant="caption" sx={{ display: 'block', fontWeight: 900, color: '#2C221E', fontSize: '0.72rem' }}>
                    Acharya Girdhari Narayan Sahu
                  </Typography>
                  <Typography variant="caption" sx={{ display: 'block', color: '#6B5B53', fontSize: '0.65rem' }}>
                    Founder & Head Acharya • Sanskrit Study
                  </Typography>
                  <Chip
                    icon={<CheckCircleIcon sx={{ fontSize: '0.75rem !important', color: '#16A34A !important' }} />}
                    label="Digitally Verified Transcript"
                    size="small"
                    sx={{
                      mt: 1,
                      height: 19,
                      fontSize: '0.62rem',
                      fontWeight: 800,
                      backgroundColor: 'rgba(22, 163, 74, 0.08)',
                      color: '#16A34A',
                    }}
                  />
                </Box>
              </Grid>
            </Grid>
          </Paper>
        )}

        {/* ========================================================= */}
        {/* SECTION 2: PROGRESS CHARTS (साप्ताहिक प्रगति चार्ट)       */}
        {/* ========================================================= */}
        {(activeTab === 'all' || activeTab === 'progress') && (
          <Box sx={{ mb: 4 }}>
            <Typography variant="h6" fontWeight={900} sx={{ color: theme.palette.text.primary, mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
              <TrendingUpIcon sx={{ color: paletteTokens.coral }} />
              {language === 'hi' ? 'साप्ताहिक प्रगति एवं अध्ययन रुझान चार्ट' : 'Progress Charts & Timeline Analytics'}
            </Typography>

            <Grid container spacing={3}>
              {/* Weekly Test Score Progression Line Chart */}
              <Grid item xs={12} lg={8}>
                <Paper
                  elevation={0}
                  sx={{
                    p: { xs: 2.5, sm: 3 },
                    borderRadius: '24px',
                    backgroundColor: mode === 'light' ? '#FFFDFB' : '#2A201B',
                    border: '1px solid #E8D5C8',
                    boxShadow: '0 4px 20px rgba(44, 34, 30, 0.04)',
                  }}
                >
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2, flexWrap: 'wrap', gap: 1 }}>
                    <Box>
                      <Typography variant="subtitle1" fontWeight={900} sx={{ color: theme.palette.text.primary }}>
                        {language === 'hi' ? 'साप्ताहिक टेस्ट स्कोर प्रगति (W1 – W8)' : 'Weekly Test Progression Line Chart'}
                      </Typography>
                      <Typography variant="caption" sx={{ color: paletteTokens.textMuted }}>
                        {language === 'hi' ? 'आपका स्कोर लगातार 78% से बढ़कर 95% पहुंचा है (+17% सुधार)' : 'Continuous score upward trajectory from 78% to 95% (+17% Growth)'}
                      </Typography>
                    </Box>

                    {/* Chart Legend */}
                    <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
                        <Box sx={{ width: 12, height: 4, borderRadius: 2, backgroundColor: paletteTokens.coral }} />
                        <Typography variant="caption" sx={{ fontWeight: 800, color: theme.palette.text.primary, fontSize: '0.72rem' }}>
                          {user?.name || 'Aarav'} (Student)
                        </Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
                        <Box sx={{ width: 12, height: 2, borderRadius: 1, backgroundColor: '#9CA3AF', borderTop: '2px dashed #9CA3AF' }} />
                        <Typography variant="caption" sx={{ fontWeight: 700, color: paletteTokens.textMuted, fontSize: '0.72rem' }}>
                          Batch Average (81%)
                        </Typography>
                      </Box>
                    </Box>
                  </Box>

                  {/* Responsive SVG Line Chart */}
                  <Box sx={{ width: '100%', overflowX: 'auto', textAlign: 'center' }}>
                    <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} style={{ width: '100%', maxWidth: 650, height: 'auto', display: 'inline-block' }}>
                      <defs>
                        <linearGradient id="coralAreaGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#F2542D" stopOpacity="0.28" />
                          <stop offset="100%" stopColor="#F2542D" stopOpacity="0.0" />
                        </linearGradient>
                      </defs>

                      {/* Horizontal Grid lines */}
                      {[70, 80, 90, 100].map((gridVal) => (
                        <g key={gridVal}>
                          <line
                            x1={paddingX}
                            y1={getY(gridVal)}
                            x2={chartWidth - paddingX}
                            y2={getY(gridVal)}
                            stroke={mode === 'light' ? '#EAE0D6' : 'rgba(255,255,255,0.08)'}
                            strokeDasharray="4 4"
                          />
                          <text
                            x={paddingX - 8}
                            y={getY(gridVal) + 4}
                            textAnchor="end"
                            fontSize="10"
                            fontWeight="700"
                            fill={mode === 'light' ? '#8A7A71' : '#A09088'}
                          >
                            {gridVal}%
                          </text>
                        </g>
                      ))}

                      {/* Batch Average Line (Dotted Gray) */}
                      <polyline
                        points={avgPoints}
                        fill="none"
                        stroke="#9CA3AF"
                        strokeWidth="2"
                        strokeDasharray="4 4"
                      />

                      {/* Student Score Area Fill */}
                      <polygon points={areaPoints} fill="url(#coralAreaGrad)" />

                      {/* Student Score Main Polyline */}
                      <polyline
                        points={scorePoints}
                        fill="none"
                        stroke="#F2542D"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />

                      {/* Interactive Data Points */}
                      {weeklyTests.map((pt, i) => {
                        const cx = getX(i);
                        const cy = getY(pt.score);
                        const isHovered = hoveredPoint?.week === pt.week;

                        return (
                          <g
                            key={pt.week}
                            style={{ cursor: 'pointer' }}
                            onMouseEnter={() => setHoveredPoint(pt)}
                            onMouseLeave={() => setHoveredPoint(null)}
                          >
                            <circle
                              cx={cx}
                              cy={cy}
                              r={isHovered ? 7 : 5}
                              fill="#FFFDFB"
                              stroke="#F2542D"
                              strokeWidth={isHovered ? 4 : 3}
                              style={{ transition: 'all 0.2s ease' }}
                            />
                            {/* Score Tag above node */}
                            <text
                              x={cx}
                              y={cy - 10}
                              textAnchor="middle"
                              fontSize="11"
                              fontWeight="900"
                              fill="#F2542D"
                            >
                              {pt.score}%
                            </text>
                            {/* X-axis Label */}
                            <text
                              x={cx}
                              y={chartHeight - 10}
                              textAnchor="middle"
                              fontSize="11"
                              fontWeight="800"
                              fill={mode === 'light' ? '#2C221E' : '#E0D8D0'}
                            >
                              {pt.week}
                            </text>
                          </g>
                        );
                      })}
                    </svg>
                  </Box>

                  {/* Interactive Status Pill */}
                  <Box sx={{ mt: 1, p: 1.2, borderRadius: '12px', backgroundColor: '#FDF4ED', border: '1px solid #E8D5C8', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Typography variant="caption" sx={{ color: '#2C221E', fontWeight: 800 }}>
                      💡 {language === 'hi' ? 'सटीक परिणाम: सभी 8 टेस्ट में लगातार वृद्धि।' : 'Insight: Consistent positive slope across all 8 mock evaluations.'}
                    </Typography>
                    <Chip
                      label="+17% Overall Gain"
                      size="small"
                      sx={{ height: 20, fontSize: '0.65rem', fontWeight: 900, backgroundColor: 'rgba(22, 163, 74, 0.15)', color: '#16A34A' }}
                    />
                  </Box>
                </Paper>
              </Grid>

              {/* Weekly Study Hours Bar Chart */}
              <Grid item xs={12} lg={4}>
                <Paper
                  elevation={0}
                  sx={{
                    p: { xs: 2.5, sm: 3 },
                    borderRadius: '24px',
                    backgroundColor: mode === 'light' ? '#FFFDFB' : '#2A201B',
                    border: '1px solid #E8D5C8',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    boxShadow: '0 4px 20px rgba(44, 34, 30, 0.04)',
                  }}
                >
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="subtitle1" fontWeight={900} sx={{ color: theme.palette.text.primary }}>
                      {language === 'hi' ? 'दैनिक अध्ययन समय (घंटे)' : 'Daily Practice Hours'}
                    </Typography>
                    <Typography variant="caption" sx={{ color: paletteTokens.textMuted }}>
                      {language === 'hi' ? 'इस सप्ताह कुल 23.5 घंटे संस्कृत स्वाध्याय' : 'Total 23.5 Hours Dedicated this week'}
                    </Typography>
                  </Box>

                  {/* Vertical Column Bars */}
                  <Box sx={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 1, height: 160, pb: 1, pt: 2 }}>
                    {studyHours.map((sh, idx) => {
                      const heightPercent = Math.round((sh.hours / maxStudyHours) * 100);
                      const isHigh = sh.hours >= 4;

                      return (
                        <Box key={idx} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1, height: '100%', justifyContent: 'flex-end' }}>
                          <Typography variant="caption" sx={{ fontSize: '0.65rem', fontWeight: 900, color: isHigh ? '#F2542D' : paletteTokens.textMuted, mb: 0.4 }}>
                            {sh.hours}h
                          </Typography>
                          <Box
                            sx={{
                              width: '100%',
                              maxWidth: 24,
                              height: `${heightPercent}%`,
                              borderRadius: '8px 8px 3px 3px',
                              backgroundColor: isHigh ? '#F2542D' : '#F6B882',
                              transition: 'all 0.3s ease',
                              '&:hover': {
                                backgroundColor: '#D9431E',
                                transform: 'scaleY(1.05)',
                              },
                            }}
                          />
                          <Typography variant="caption" sx={{ fontSize: '0.7rem', fontWeight: 800, mt: 0.8, color: theme.palette.text.primary }}>
                            {language === 'hi' ? sh.dayHi : sh.day}
                          </Typography>
                        </Box>
                      );
                    })}
                  </Box>

                  <Box sx={{ mt: 2, pt: 1.5, borderTop: `1px solid ${paletteTokens.borderDivider}`, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <Typography variant="caption" sx={{ color: paletteTokens.textMuted, fontWeight: 700 }}>
                      {language === 'hi' ? 'दैनिक औसत: 3.3 घंटे' : 'Daily Avg: 3.3 Hours'}
                    </Typography>
                    <Chip
                      icon={<StarIcon sx={{ fontSize: '0.75rem !important', color: '#D97706 !important' }} />}
                      label="Top Consistency"
                      size="small"
                      sx={{ height: 20, fontSize: '0.65rem', fontWeight: 800, backgroundColor: 'rgba(217, 119, 6, 0.1)', color: '#D97706' }}
                    />
                  </Box>
                </Paper>
              </Grid>
            </Grid>
          </Box>
        )}

        {/* ========================================================= */}
        {/* SECTION 3: TOPIC ANALYSIS CHARTS (दक्षता विश्लेषण)        */}
        {/* ========================================================= */}
        {(activeTab === 'all' || activeTab === 'analysis') && (
          <Box sx={{ mb: 4 }}>
            <Typography variant="h6" fontWeight={900} sx={{ color: theme.palette.text.primary, mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
              <AutoGraphIcon sx={{ color: paletteTokens.coral }} />
              {language === 'hi' ? 'विषयवार दक्षता एवं शक्ति विश्लेषण' : 'Topic Competency & Strength Analysis'}
            </Typography>

            <Grid container spacing={3}>
              {/* Competency Mastery Bars */}
              <Grid item xs={12} md={7}>
                <Paper
                  elevation={0}
                  sx={{
                    p: { xs: 2.5, sm: 3 },
                    borderRadius: '24px',
                    backgroundColor: mode === 'light' ? '#FFFDFB' : '#2A201B',
                    border: '1px solid #E8D5C8',
                    boxShadow: '0 4px 20px rgba(44, 34, 30, 0.04)',
                  }}
                >
                  <Typography variant="subtitle1" fontWeight={900} sx={{ color: theme.palette.text.primary, mb: 0.5 }}>
                    {language === 'hi' ? 'संस्कृत अध्ययन के 6 मुख्य स्तंभों में दक्षता' : 'Mastery Across 6 Core Pillars of Sanskrit'}
                  </Typography>
                  <Typography variant="caption" sx={{ color: paletteTokens.textMuted, display: 'block', mb: 2.5 }}>
                    {language === 'hi' ? 'प्रत्येक विषय में आपका प्रतिशत बनाम बैच औसत का तुलनात्मक अध्ययन' : 'Benchmarked student competency against cohort averages'}
                  </Typography>

                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.2 }}>
                    {competencies.map((comp, idx) => (
                      <Box key={idx}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.6 }}>
                          <Typography variant="body2" fontWeight={800} sx={{ color: theme.palette.text.primary }}>
                            {comp.name}
                          </Typography>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                            <Typography variant="caption" sx={{ color: paletteTokens.textMuted, fontSize: '0.72rem' }}>
                              Avg: {comp.avg}%
                            </Typography>
                            <Typography variant="body2" fontWeight={900} sx={{ color: comp.score >= 90 ? '#16A34A' : paletteTokens.coral }}>
                              {comp.score}%
                            </Typography>
                          </Box>
                        </Box>

                        {/* Double Progress Bar: Student vs Cohort */}
                        <Box sx={{ position: 'relative', height: 10, borderRadius: 5, backgroundColor: mode === 'light' ? '#EAE0D6' : 'rgba(255,255,255,0.08)', overflow: 'hidden' }}>
                          <Box
                            sx={{
                              position: 'absolute',
                              left: 0,
                              top: 0,
                              bottom: 0,
                              width: `${comp.score}%`,
                              borderRadius: 5,
                              backgroundColor: comp.score >= 92 ? '#16A34A' : paletteTokens.coral,
                              transition: 'width 0.8s ease-in-out',
                            }}
                          />
                        </Box>
                        <Typography variant="caption" sx={{ color: comp.score >= 90 ? '#16A34A' : '#D97706', fontWeight: 700, fontSize: '0.68rem', mt: 0.4, display: 'block' }}>
                          ✓ {comp.highlight}
                        </Typography>
                      </Box>
                    ))}
                  </Box>
                </Paper>
              </Grid>

              {/* Strengths & Actionable Recommendations */}
              <Grid item xs={12} md={5}>
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                  {/* Strong Pillars Card */}
                  <Paper
                    elevation={0}
                    sx={{
                      p: 2.5,
                      borderRadius: '20px',
                      backgroundColor: mode === 'light' ? '#F6FAF7' : 'rgba(22, 163, 74, 0.08)',
                      border: '1.5px solid rgba(22, 163, 74, 0.25)',
                    }}
                  >
                    <Typography variant="subtitle2" fontWeight={900} sx={{ color: '#16A34A', display: 'flex', alignItems: 'center', gap: 0.8, mb: 1 }}>
                      <CheckCircleIcon sx={{ fontSize: 18 }} />
                      {language === 'hi' ? 'सबल पक्ष (Key Academic Strengths)' : 'Key Academic Strengths'}
                    </Typography>
                    <Box component="ul" sx={{ m: 0, pl: 2.2, color: theme.palette.text.primary, fontSize: '0.8rem', lineHeight: 1.6 }}>
                      <li><strong>स्वर एवं विसर्ग संधि:</strong> नियमों की त्वरित पहचान व विच्छेद (96%)</li>
                      <li><strong>शब्द व धातु रूप:</strong> अकारांत, आकारांत एवं लट्/लृट् लकार कंठस्थ (98%)</li>
                      <li><strong>श्लोक सस्वर वाचन:</strong> शुद्ध छंद एवं उदात्त-अनुदात्त उच्चारण</li>
                    </Box>
                  </Paper>

                  {/* Areas for Improvement */}
                  <Paper
                    elevation={0}
                    sx={{
                      p: 2.5,
                      borderRadius: '20px',
                      backgroundColor: mode === 'light' ? '#FFF8F5' : 'rgba(242, 84, 45, 0.08)',
                      border: '1.5px solid rgba(242, 84, 45, 0.25)',
                    }}
                  >
                    <Typography variant="subtitle2" fontWeight={900} sx={{ color: paletteTokens.coral, display: 'flex', alignItems: 'center', gap: 0.8, mb: 1 }}>
                      <LightbulbIcon sx={{ fontSize: 18 }} />
                      {language === 'hi' ? 'सुधार के अवसर (Focus Areas)' : 'Actionable Focus Areas'}
                    </Typography>
                    <Box component="ul" sx={{ m: 0, pl: 2.2, color: theme.palette.text.primary, fontSize: '0.8rem', lineHeight: 1.6 }}>
                      <li><strong>दीर्घ वाक्य अनुवाद:</strong> कारक विभक्ति के अनुसार कारक चिह्न बैठाने में अभ्यास करें</li>
                      <li><strong>समय प्रबंधन (Time Management):</strong> 3 घंटे के मॉक टेस्ट को 2h 40m में हल करने का लक्ष्य रखें</li>
                    </Box>
                  </Paper>

                  {/* Next Milestone Action Card */}
                  <Paper
                    elevation={0}
                    sx={{
                      p: 2.5,
                      borderRadius: '20px',
                      backgroundColor: mode === 'light' ? '#FDF4ED' : '#2A201B',
                      border: '1px solid #E8D5C8',
                    }}
                  >
                    <Typography variant="subtitle2" fontWeight={900} sx={{ color: '#2C221E', mb: 1 }}>
                      🎯 {language === 'hi' ? 'आगामी लक्ष्य व माइलस्टोन' : 'Next Milestones'}
                    </Typography>
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <DownloadDoneIcon sx={{ color: '#16A34A', fontSize: 18 }} />
                        <Typography variant="caption" fontWeight={800} sx={{ color: theme.palette.text.primary }}>
                          Mock Exam 9: Target 98%+ (Next Sunday)
                        </Typography>
                      </Box>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        <DownloadDoneIcon sx={{ color: '#F2542D', fontSize: 18 }} />
                        <Typography variant="caption" fontWeight={800} sx={{ color: theme.palette.text.primary }}>
                          Daily 15-Minute Sanskrit Translation Drill
                        </Typography>
                      </Box>
                    </Box>
                  </Paper>
                </Box>
              </Grid>
            </Grid>
          </Box>
        )}
      </Box>
    </DashboardLayout>
  );
}

