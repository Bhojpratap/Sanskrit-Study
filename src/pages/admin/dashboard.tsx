import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import Head from 'next/head';
import {
  Box,
  Typography,
  Tabs,
  Tab,
  Paper,
  Grid,
  Button,
  Chip,
  useTheme,
} from '@mui/material';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleIcon from '@mui/icons-material/People';
import AutoStoriesIcon from '@mui/icons-material/AutoStories';
import EventAvailableIcon from '@mui/icons-material/EventAvailable';
import CampaignIcon from '@mui/icons-material/Campaign';
import ReceiptLongIcon from '@mui/icons-material/ReceiptLong';
import LiveTvIcon from '@mui/icons-material/LiveTv';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import Link from 'next/link';

import { DashboardLayout } from '../../components/dashboard/DashboardLayout';
import { AdminStats } from '../../components/admin/AdminStats';
import { StudentManagement } from '../../components/admin/StudentManagement';
import { CourseManagement } from '../../components/admin/CourseManagement';
import { LiveClassManager } from '../../components/admin/LiveClassManager';
import { NoticeManager } from '../../components/admin/NoticeManager';
import { useLanguage } from '../../context/LanguageContext';
import { useCourses } from '../../context/CourseContext';
import { paletteTokens } from '../../theme';

export default function AdminDashboardPage() {
  const router = useRouter();
  const { t, language } = useLanguage();
  const theme = useTheme();
  const { transactions, activeLiveClass, notices } = useCourses();

  const [currentTab, setCurrentTab] = useState(0);

  useEffect(() => {
    const { tab } = router.query;
    if (tab === 'students') setCurrentTab(1);
    else if (tab === 'courses') setCurrentTab(2);
    else if (tab === 'live') setCurrentTab(3);
    else if (tab === 'notices') setCurrentTab(4);
    else setCurrentTab(0);
  }, [router.query]);

  const handleTabChange = (_: React.SyntheticEvent, newValue: number) => {
    setCurrentTab(newValue);
    const tabMap: Record<number, string> = {
      0: '',
      1: 'students',
      2: 'courses',
      3: 'live',
      4: 'notices',
    };
    const tabName = tabMap[newValue];
    if (tabName) {
      router.push(`/admin/dashboard?tab=${tabName}`, undefined, { shallow: true });
    } else {
      router.push('/admin/dashboard', undefined, { shallow: true });
    }
  };

  return (
    <DashboardLayout title={t.dashboard.adminPortal}>
      <Head>
        <title>{t.dashboard.adminPortal} | {t.brand.name}</title>
      </Head>

      {/* Top Banner with Acharya Ji info - Editorial Coral/Dark Showcase Block */}
      <Paper
        elevation={0}
        sx={{
          p: { xs: 3, sm: 4 },
          borderRadius: '24px',
          mb: 4,
          backgroundColor: paletteTokens.textPrimary,
          color: paletteTokens.textLight,
          border: `1px solid ${paletteTokens.borderDivider}`,
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 2.5,
          boxShadow: '0 12px 32px rgba(44, 34, 30, 0.12)',
        }}
      >
        <Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1 }}>
            <Box
              sx={{
                width: 36,
                height: 36,
                borderRadius: '50%',
                backgroundColor: paletteTokens.coral,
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
            <Typography
              variant="h4"
              sx={{
                fontWeight: 900,
                color: paletteTokens.textLight,
                letterSpacing: '-0.02em',
                textTransform: 'uppercase',
              }}
            >
              {t.brand.founder}
            </Typography>
            <Chip
              label="Master Admin Console"
              size="small"
              sx={{
                bgcolor: 'rgba(242, 84, 45, 0.2)',
                color: paletteTokens.pink,
                border: `1px solid ${paletteTokens.pink}`,
                fontWeight: 800,
                fontSize: '0.68rem',
                borderRadius: 9999,
                textTransform: 'uppercase',
              }}
            />
          </Box>
          <Typography variant="body2" sx={{ color: '#D4C4BC', maxWidth: 600 }}>
            {t.brand.qualification} • {language === 'hi' ? 'समग्र प्लेटफॉर्म एवं विद्यार्थी प्रबंधन' : 'Platform & Student Management'}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', gap: 1.5 }}>
          <Button
            component={Link}
            href="/dashboard/live"
            variant="contained"
            endIcon={<ArrowForwardIcon />}
            sx={{
              fontWeight: 800,
              borderRadius: 9999,
              backgroundColor: paletteTokens.coral,
              color: paletteTokens.textLight,
              px: 3,
              '&:hover': {
                backgroundColor: '#D9431E',
                boxShadow: '0 6px 20px rgba(242, 84, 45, 0.4)',
              },
            }}
          >
            {language === 'hi' ? 'लाइव क्लास रूम खोलें' : 'Open Live Studio'}
          </Button>
        </Box>
      </Paper>

      {/* Navigation Tabs */}
      <Paper
        elevation={0}
        sx={{
          mb: 4,
          borderRadius: '20px',
          backgroundColor: paletteTokens.bgSecondary,
          border: `1px solid ${paletteTokens.borderDivider}`,
          p: 0.5,
        }}
      >
        <Tabs
          value={currentTab}
          onChange={handleTabChange}
          variant="scrollable"
          scrollButtons="auto"
          sx={{
            '& .MuiTabs-indicator': {
              display: 'none',
            },
            '& .MuiTab-root': {
              borderRadius: '9999px',
              fontWeight: 800,
              fontSize: '0.85rem',
              minHeight: 44,
              px: 2.5,
              mx: 0.5,
              textTransform: 'uppercase',
              color: paletteTokens.textMuted,
              transition: 'all 0.2s ease',
              '&.Mui-selected': {
                backgroundColor: paletteTokens.coral,
                color: `${paletteTokens.textLight} !important`,
                boxShadow: '0 4px 12px rgba(242, 84, 45, 0.25)',
              },
            },
          }}
        >
          <Tab icon={<DashboardIcon />} iconPosition="start" label={language === 'hi' ? 'ओवरव्यू' : 'Overview'} />
          <Tab icon={<PeopleIcon />} iconPosition="start" label={t.admin.tabStudents} />
          <Tab icon={<AutoStoriesIcon />} iconPosition="start" label={t.admin.tabCourses} />
          <Tab icon={<EventAvailableIcon />} iconPosition="start" label={t.admin.tabLive} />
          <Tab icon={<CampaignIcon />} iconPosition="start" label={t.admin.tabNotices} />
        </Tabs>
      </Paper>

      {/* Tab 0: OVERVIEW */}
      {currentTab === 0 && (
        <Box>
          {/* Key Metric Cards */}
          <AdminStats />

          <Grid container spacing={3.5}>
            {/* Left: Recent Course Purchase Transactions */}
            <Grid item xs={12} md={7}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  borderRadius: '22px',
                  height: '100%',
                  backgroundColor: theme.palette.mode === 'light' ? paletteTokens.textLight : '#2A201B',
                  border: `1px solid ${paletteTokens.borderDivider}`,
                  boxShadow: '0 4px 20px rgba(44, 34, 30, 0.04)',
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2.5 }}>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 900,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                      textTransform: 'uppercase',
                      letterSpacing: '-0.01em',
                    }}
                  >
                    <ReceiptLongIcon sx={{ color: paletteTokens.coral }} />{' '}
                    {language === 'hi' ? 'हाल के भुगतान एवं प्रवेश' : 'Recent Enrollments & Payments'}
                  </Typography>
                  <Chip
                    label="Live Transactions"
                    size="small"
                    sx={{
                      fontWeight: 800,
                      backgroundColor: 'rgba(22, 163, 74, 0.1)',
                      color: '#16A34A',
                      borderRadius: 9999,
                    }}
                  />
                </Box>

                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                  {transactions.slice(0, 5).map((txn) => (
                    <Box
                      key={txn.id}
                      sx={{
                        p: 1.8,
                        px: 2,
                        borderRadius: '16px',
                        backgroundColor:
                          theme.palette.mode === 'light' ? paletteTokens.bgPrimary : 'rgba(255,255,255,0.03)',
                        border: `1px solid ${paletteTokens.borderDivider}`,
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                      }}
                    >
                      <Box>
                        <Typography variant="body2" fontWeight={800}>
                          {txn.studentName}
                        </Typography>
                        <Typography variant="caption" sx={{ color: paletteTokens.textMuted }}>
                          {txn.courseTitle} • {txn.paymentMethod} • {txn.date}
                        </Typography>
                      </Box>
                      <Box sx={{ textAlign: 'right' }}>
                        <Typography variant="subtitle2" fontWeight={900} sx={{ color: paletteTokens.coral }}>
                          ₹{txn.amount}
                        </Typography>
                        <Chip
                          label={txn.status}
                          size="small"
                          sx={{
                            height: 20,
                            fontSize: '0.65rem',
                            fontWeight: 800,
                            backgroundColor: 'rgba(22, 163, 74, 0.12)',
                            color: '#16A34A',
                            borderRadius: 9999,
                          }}
                        />
                      </Box>
                    </Box>
                  ))}
                </Box>
              </Paper>
            </Grid>

            {/* Right: Quick Live Session Launch & Announcements */}
            <Grid item xs={12} md={5}>
              <Paper
                elevation={0}
                sx={{
                  p: 3,
                  borderRadius: '22px',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  backgroundColor: theme.palette.mode === 'light' ? paletteTokens.textLight : '#2A201B',
                  border: `1px solid ${paletteTokens.borderDivider}`,
                  boxShadow: '0 4px 20px rgba(44, 34, 30, 0.04)',
                }}
              >
                <Box>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 900,
                      display: 'flex',
                      alignItems: 'center',
                      gap: 1,
                      mb: 2,
                      textTransform: 'uppercase',
                      letterSpacing: '-0.01em',
                    }}
                  >
                    <LiveTvIcon sx={{ color: paletteTokens.coral }} />{' '}
                    {language === 'hi' ? 'सक्रिय लाइव प्रसारण' : 'Active Live Broadcast'}
                  </Typography>

                  {activeLiveClass ? (
                    <Box
                      sx={{
                        p: 2.5,
                        borderRadius: '20px',
                        backgroundColor: paletteTokens.bgSecondary,
                        border: `1px solid ${paletteTokens.borderDivider}`,
                        mb: 3,
                      }}
                    >
                      <Chip
                        label="LIVE STREAM ACTIVE"
                        size="small"
                        sx={{
                          fontWeight: 800,
                          mb: 1.2,
                          backgroundColor: paletteTokens.coral,
                          color: paletteTokens.textLight,
                          borderRadius: 9999,
                          fontSize: '0.68rem',
                        }}
                      />
                      <Typography variant="subtitle2" fontWeight={800} gutterBottom>
                        {language === 'hi' ? activeLiveClass.topicHi : activeLiveClass.topic}
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{ color: paletteTokens.textMuted, display: 'block', mb: 2 }}
                      >
                        {activeLiveClass.courseTitle} • {activeLiveClass.time}
                      </Typography>
                      <Button
                        component={Link}
                        href="/dashboard/live"
                        variant="contained"
                        fullWidth
                        startIcon={<LiveTvIcon />}
                        sx={{
                          fontWeight: 800,
                          borderRadius: 9999,
                          backgroundColor: paletteTokens.coral,
                          color: paletteTokens.textLight,
                          '&:hover': {
                            backgroundColor: '#D9431E',
                          },
                        }}
                      >
                        {language === 'hi' ? 'लाइव कक्षा में प्रवेश करें' : 'Enter Live Classroom'}
                      </Button>
                    </Box>
                  ) : null}

                  <Typography
                    variant="subtitle2"
                    fontWeight={800}
                    gutterBottom
                    sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1 }}
                  >
                    <CampaignIcon sx={{ color: paletteTokens.pink }} />{' '}
                    {language === 'hi' ? 'सूचना पट्ट त्वरित स्थिति' : 'Notice Board Status'}
                  </Typography>
                  <Typography variant="body2" sx={{ color: paletteTokens.textMuted, mb: 2 }}>
                    {notices.length}{' '}
                    {language === 'hi'
                      ? 'सूचनाएं विद्यार्थियों के पोर्टल पर सक्रिय हैं।'
                      : 'active announcements published on student dashboards.'}
                  </Typography>
                </Box>

                <Button
                  variant="outlined"
                  onClick={() => setCurrentTab(4)}
                  sx={{
                    borderRadius: 9999,
                    fontWeight: 800,
                    borderColor: paletteTokens.coral,
                    color: paletteTokens.coral,
                    '&:hover': {
                      borderColor: paletteTokens.coral,
                      backgroundColor: 'rgba(242, 84, 45, 0.08)',
                    },
                  }}
                >
                  {t.admin.createNotice}
                </Button>
              </Paper>
            </Grid>
          </Grid>
        </Box>
      )}

      {/* Tab 1: STUDENTS DIRECTORY */}
      {currentTab === 1 && <StudentManagement />}

      {/* Tab 2: COURSE & BATCH MANAGEMENT */}
      {currentTab === 2 && <CourseManagement />}

      {/* Tab 3: LIVE CLASS SCHEDULER */}
      {currentTab === 3 && <LiveClassManager />}

      {/* Tab 4: NOTICE BOARD */}
      {currentTab === 4 && <NoticeManager />}
    </DashboardLayout>
  );
}
