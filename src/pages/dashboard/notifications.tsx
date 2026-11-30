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
  Tabs,
  Tab,
  IconButton,
  Tooltip,
  Divider,
  useTheme,
} from '@mui/material';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import CampaignIcon from '@mui/icons-material/Campaign';
import LiveTvIcon from '@mui/icons-material/LiveTv';
import AutoStoriesIcon from '@mui/icons-material/AutoStories';
import BadgeIcon from '@mui/icons-material/Badge';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import DoneAllIcon from '@mui/icons-material/DoneAll';
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline';
import LaunchIcon from '@mui/icons-material/Launch';
import SchoolIcon from '@mui/icons-material/School';
import { DashboardLayout } from '../../components/dashboard/DashboardLayout';
import { useLanguage } from '../../context/LanguageContext';
import { useThemeMode } from '../../context/ThemeModeContext';
import { useAuth } from '../../context/AuthContext';
import { useCourses } from '../../context/CourseContext';
import { notify } from '../../utils/notify';
import { paletteTokens } from '../../theme';

interface NotificationItem {
  id: string;
  category: 'announcement' | 'live' | 'materials' | 'system';
  title: string;
  titleHi: string;
  description: string;
  descriptionHi: string;
  date: string;
  time?: string;
  urgent?: boolean;
  read: boolean;
  actionText?: string;
  actionTextHi?: string;
  actionLink?: string;
  author?: string;
}

export default function NotificationsPage() {
  const { t, language } = useLanguage();
  const { mode } = useThemeMode();
  const theme = useTheme();
  const { user } = useAuth();
  const { notices, liveClasses } = useCourses();

  const hasLiveActive = liveClasses.some((c) => c.status === 'live');

  // Initial notifications array merging live notices and student alerts
  const initialNotifications: NotificationItem[] = [
    ...(hasLiveActive
      ? [
          {
            id: 'notif-live-1',
            category: 'live' as const,
            title: 'Live Classroom is Active Now!',
            titleHi: 'लाइव क्लास रूम में सत्र प्रारंभ हो चुका है!',
            description: 'Acharya Ji has started today’s interactive Sanskrit Grammar doubt solving session.',
            descriptionHi: 'आचार्य गिरधारी नारायण साहु जी द्वारा आज का लाइव शंका समाधान सत्र प्रारंभ हो चुका है। तुरंत जुड़ें।',
            date: 'Today',
            time: 'Just now',
            urgent: true,
            read: false,
            actionText: 'Join Live Session',
            actionTextHi: 'लाइव क्लास में जुड़ें',
            actionLink: '/dashboard/live',
          },
        ]
      : []),
    {
      id: 'notif-ann-1',
      category: 'announcement' as const,
      title: 'Special Pre-Board Sandhi Revision Marathon',
      titleHi: 'विशेष प्री-बोर्ड संधि पुनरावृत्ति मैराथन कक्षा',
      description: 'Acharya Ji will take an extra 90-minute marathon class this Saturday at 6:00 PM on Sandhi shortcut formulas.',
      descriptionHi: 'आचार्य जी इस शनिवार सायं ६:०० बजे संधि के सरल सूत्रों पर ९० मिनट की विशेष मैराथन क्लास लेंगे।',
      date: '14 Nov 2024',
      time: '6:00 PM',
      urgent: true,
      read: false,
      author: 'Acharya Girdhari Narayan Sahu',
      actionText: 'View Batch Timetable',
      actionTextHi: 'समय सारणी देखें',
      actionLink: '/dashboard/courses',
    },
    {
      id: 'notif-id-1',
      category: 'system' as const,
      title: 'Official Student Digital ID Card Issued',
      titleHi: 'आधिकारिक डिजिटल विद्यार्थी पहचान पत्र जारी हुआ',
      description: 'Your verified Sanskrit Study identity card for session 2024-25 is available. You can print or download the PDF.',
      descriptionHi: 'सत्र 2024-25 हेतु आपका प्रमाणित विद्यार्थी पहचान पत्र तैयार है। इसे आप फोन में सुरक्षित रख सकते हैं या प्रिंट कर सकते हैं।',
      date: '12 Nov 2024',
      time: '11:30 AM',
      urgent: false,
      read: false,
      actionText: 'Open ID Card',
      actionTextHi: 'पहचान पत्र देखें',
      actionLink: '/dashboard/id-card',
    },
    {
      id: 'notif-mat-1',
      category: 'materials' as const,
      title: 'New Handwritten Notes: Shemushi & Ruchira Chapter 5',
      titleHi: 'नवीन हस्तलिखित नोट्स: शेमुषी एवं रुचिरा पाठ ५',
      description: 'Full Devanagari word-by-word grammatical breakdown and practice questions uploaded to study library.',
      descriptionHi: 'पाठ्यपुस्तक के संपूर्ण श्लोकों का व्याकरणिक विश्लेषण एवं प्रश्नोत्तर अध्ययन सामग्री अनुभाग में अपलोड कर दिए गए हैं।',
      date: '10 Nov 2024',
      time: '4:15 PM',
      urgent: false,
      read: true,
      actionText: 'Browse Notes',
      actionTextHi: 'नोट्स डाउनलोड करें',
      actionLink: '/dashboard/courses',
    },
    {
      id: 'notif-ann-2',
      category: 'announcement' as const,
      title: 'Bi-Weekly Sanskrit Shloka Recitation Competition',
      titleHi: 'द्विसाप्ताहिक संस्कृत श्लोकोच्चारण प्रतियोगिता',
      description: 'Submit your audio recording of Bhagavad Gita Chapter 2 Shlokas 47-50 by Sunday for Acharya Ji’s personalized evaluation.',
      descriptionHi: 'श्रीमद्भगवद्गीता के द्वितीय अध्याय के श्लोकों का सस्वर पाठ रिकॉर्ड कर रविवार तक प्रेषित करें।',
      date: '08 Nov 2024',
      time: '2:00 PM',
      urgent: false,
      read: true,
      author: 'Acharya Girdhari Narayan Sahu',
      actionText: 'Record & Submit',
      actionTextHi: 'प्रतियोगिता विवरण',
      actionLink: '/dashboard/courses',
    },
  ];

  const [notifications, setNotifications] = useState<NotificationItem[]>(initialNotifications);
  const [selectedTab, setSelectedTab] = useState<number>(0);

  // Tabs: 0 = All, 1 = Announcements, 2 = Live/Tests, 3 = Materials & ID
  const filteredNotifications = notifications.filter((item) => {
    if (selectedTab === 0) return true;
    if (selectedTab === 1) return item.category === 'announcement';
    if (selectedTab === 2) return item.category === 'live';
    if (selectedTab === 3) return item.category === 'materials' || item.category === 'system';
    return true;
  });

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    notify.success(language === 'hi' ? 'सभी सूचनाएं पढ़ी हुई चिह्नित की गईं।' : 'All notifications marked as read.');
  };

  const handleToggleRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: !n.read } : n))
    );
  };

  const handleDelete = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
    notify.info(language === 'hi' ? 'सूचना हटा दी गई।' : 'Notification dismissed.');
  };

  return (
    <DashboardLayout title={language === 'hi' ? 'सूचनाएं एवं घोषणाएं' : 'Notifications & Announcements'}>
      <Head>
        <title>{language === 'hi' ? 'सूचनाएं' : 'Notifications'} | {t.brand.name}</title>
      </Head>

      <Box sx={{ mb: 4 }}>
        {/* Header Title & Actions */}
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2, mb: 3 }}>
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2 }}>
              <Typography variant="h5" fontWeight={900} sx={{ letterSpacing: '-0.02em', color: theme.palette.text.primary }}>
                {language === 'hi' ? 'सूचनाएं एवं घोषणाएं' : 'Notifications & Announcements'}
              </Typography>
              {unreadCount > 0 && (
                <Chip
                  label={`${unreadCount} ${language === 'hi' ? 'नया' : 'new'}`}
                  size="small"
                  sx={{
                    fontWeight: 900,
                    fontSize: '0.7rem',
                    backgroundColor: paletteTokens.coral,
                    color: '#FFFDFB',
                    borderRadius: 9999,
                  }}
                />
              )}
            </Box>
            <Typography variant="body2" sx={{ color: paletteTokens.textMuted, mt: 0.5 }}>
              {language === 'hi'
                ? 'आचार्य गिरधारी नारायण साहु जी द्वारा कक्षा अपडेट, लाइव सत्र सूचनाएं एवं अध्ययन संदेश।'
                : 'Official announcements, class alerts, and learning updates from Acharya Girdhari Narayan Sahu.'}
            </Typography>
          </Box>

          {/* Action: Mark All Read */}
          {unreadCount > 0 && (
            <Button
              variant="outlined"
              size="small"
              onClick={handleMarkAllRead}
              startIcon={<DoneAllIcon />}
              sx={{
                borderRadius: 9999,
                fontWeight: 800,
                fontSize: '0.8rem',
                borderColor: '#E8D5C8',
                color: theme.palette.text.primary,
                backgroundColor: mode === 'light' ? '#FFFDFB' : 'rgba(255,255,255,0.03)',
                '&:hover': {
                  borderColor: paletteTokens.coral,
                  color: paletteTokens.coral,
                  backgroundColor: mode === 'light' ? '#FFF9F5' : 'rgba(242, 84, 45, 0.08)',
                },
              }}
            >
              {language === 'hi' ? 'सभी को पढ़ा हुआ चिह्नित करें' : 'Mark All as Read'}
            </Button>
          )}
        </Box>

        {/* Category Tabs Filter */}
        <Box
          sx={{
            borderBottom: `1px solid ${mode === 'light' ? '#E8D5C8' : 'rgba(255,255,255,0.08)'}`,
            mb: 3,
          }}
        >
          <Tabs
            value={selectedTab}
            onChange={(_, val) => setSelectedTab(val)}
            variant="scrollable"
            scrollButtons="auto"
            textColor="primary"
            indicatorColor="primary"
            sx={{
              minHeight: 44,
              '& .MuiTab-root': {
                minHeight: 44,
                fontWeight: 800,
                fontSize: '0.84rem',
                textTransform: 'none',
                mr: 2,
              },
            }}
          >
            <Tab
              icon={<NotificationsNoneIcon sx={{ fontSize: 18 }} />}
              iconPosition="start"
              label={`${language === 'hi' ? 'सभी' : 'All Updates'} (${notifications.length})`}
            />
            <Tab
              icon={<CampaignIcon sx={{ fontSize: 18 }} />}
              iconPosition="start"
              label={language === 'hi' ? 'आचार्य जी की घोषणाएं' : 'Announcements'}
            />
            <Tab
              icon={<LiveTvIcon sx={{ fontSize: 18 }} />}
              iconPosition="start"
              label={language === 'hi' ? 'लाइव क्लास व टेस्ट' : 'Live & Tests'}
            />
            <Tab
              icon={<AutoStoriesIcon sx={{ fontSize: 18 }} />}
              iconPosition="start"
              label={language === 'hi' ? 'अध्ययन सामग्री व आईडी' : 'Materials & ID Card'}
            />
          </Tabs>
        </Box>
      </Box>

      {/* Main Grid: Notifications Feed + Help Info */}
      <Grid container spacing={3.5}>
        {/* Left Column: Notifications Cards Feed */}
        <Grid item xs={12} md={8}>
          {filteredNotifications.length === 0 ? (
            <Paper
              elevation={0}
              sx={{
                p: 5,
                textAlign: 'center',
                borderRadius: '24px',
                backgroundColor: mode === 'light' ? '#FFFDFB' : '#2A201B',
                border: `1px solid ${mode === 'light' ? '#E8D5C8' : 'rgba(255,255,255,0.08)'}`,
              }}
            >
              <CheckCircleOutlineIcon sx={{ fontSize: 52, color: '#16A34A', mb: 1.5 }} />
              <Typography variant="h6" fontWeight={800} gutterBottom sx={{ color: theme.palette.text.primary }}>
                {language === 'hi' ? 'कोई नई सूचना नहीं है' : 'No notifications in this category'}
              </Typography>
              <Typography variant="body2" sx={{ color: paletteTokens.textMuted }}>
                {language === 'hi' ? 'आप सभी महत्वपूर्ण संदेश देख चुके हैं।' : 'You are all caught up with recent updates!'}
              </Typography>
            </Paper>
          ) : (
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              {filteredNotifications.map((item) => {
                const isAnnouncement = item.category === 'announcement';
                const isLive = item.category === 'live';

                return (
                  <Paper
                    key={item.id}
                    elevation={0}
                    sx={{
                      p: { xs: 2.2, sm: 2.8 },
                      borderRadius: '22px',
                      backgroundColor: item.read
                        ? mode === 'light'
                          ? '#FFFDFB'
                          : '#2A201B'
                        : mode === 'light'
                        ? '#FDF4ED'
                        : 'rgba(242, 84, 45, 0.08)',
                      border: '1.5px solid',
                      borderColor: !item.read
                        ? item.urgent
                          ? paletteTokens.coral
                          : '#E8D5C8'
                        : mode === 'light'
                        ? '#E8D5C8'
                        : 'rgba(255,255,255,0.06)',
                      boxShadow: !item.read ? '0 6px 20px rgba(44, 34, 30, 0.06)' : 'none',
                      transition: 'all 0.22s ease',
                      position: 'relative',
                      overflow: 'hidden',
                      '&:hover': {
                        transform: 'translateY(-2px)',
                        boxShadow: '0 10px 28px rgba(44, 34, 30, 0.09)',
                      },
                    }}
                  >
                    {/* Unread Accent Bar */}
                    {!item.read && (
                      <Box
                        sx={{
                          position: 'absolute',
                          left: 0,
                          top: 0,
                          bottom: 0,
                          width: 5,
                          backgroundColor: item.urgent ? paletteTokens.coral : '#F6B882',
                        }}
                      />
                    )}

                    {/* Top Meta Header */}
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.2 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                        {/* Category Icon */}
                        <Box
                          sx={{
                            width: 32,
                            height: 32,
                            borderRadius: '50%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            backgroundColor: isLive
                              ? 'rgba(242, 84, 45, 0.15)'
                              : isAnnouncement
                              ? 'rgba(246, 184, 130, 0.25)'
                              : 'rgba(22, 163, 74, 0.12)',
                            color: isLive ? paletteTokens.coral : isAnnouncement ? '#D47024' : '#16A34A',
                          }}
                        >
                          {isLive ? (
                            <LiveTvIcon sx={{ fontSize: 18 }} />
                          ) : isAnnouncement ? (
                            <CampaignIcon sx={{ fontSize: 18 }} />
                          ) : item.category === 'system' ? (
                            <BadgeIcon sx={{ fontSize: 18 }} />
                          ) : (
                            <AutoStoriesIcon sx={{ fontSize: 18 }} />
                          )}
                        </Box>

                        <Typography
                          variant="caption"
                          sx={{
                            fontWeight: 800,
                            textTransform: 'uppercase',
                            letterSpacing: '0.04em',
                            fontSize: '0.68rem',
                            color: isLive ? paletteTokens.coral : isAnnouncement ? '#D47024' : paletteTokens.textMuted,
                          }}
                        >
                          {isLive
                            ? (language === 'hi' ? 'लाइव क्लास' : 'Live Class')
                            : isAnnouncement
                            ? (language === 'hi' ? 'आचार्य जी की घोषणा' : 'Announcement')
                            : item.category === 'system'
                            ? (language === 'hi' ? 'पहचान पत्र' : 'ID Card')
                            : (language === 'hi' ? 'अध्ययन सामग्री' : 'Notes')}
                        </Typography>

                        {item.urgent && (
                          <Chip
                            label={language === 'hi' ? 'तत्काल' : 'URGENT'}
                            size="small"
                            sx={{
                              height: 20,
                              fontSize: '0.62rem',
                              fontWeight: 900,
                              backgroundColor: paletteTokens.coral,
                              color: '#FFFDFB',
                              borderRadius: 9999,
                            }}
                          />
                        )}
                      </Box>

                      {/* Date & Quick Dismiss */}
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
                        <Typography variant="caption" sx={{ color: paletteTokens.textMuted, fontSize: '0.72rem' }}>
                          {item.date} {item.time ? `• ${item.time}` : ''}
                        </Typography>
                        <Tooltip title={item.read ? (language === 'hi' ? 'अपठित चिह्नित करें' : 'Mark unread') : (language === 'hi' ? 'पढ़ा हुआ चिह्नित करें' : 'Mark read')}>
                          <IconButton size="small" onClick={() => handleToggleRead(item.id)} sx={{ p: 0.4 }}>
                            <CheckCircleOutlineIcon sx={{ fontSize: 16, color: item.read ? '#16A34A' : '#8A7A71' }} />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title={language === 'hi' ? 'हटाएं' : 'Dismiss'}>
                          <IconButton size="small" onClick={() => handleDelete(item.id)} sx={{ p: 0.4 }}>
                            <DeleteOutlineIcon sx={{ fontSize: 16, color: '#8A7A71' }} />
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </Box>

                    {/* Title */}
                    <Typography
                      variant="h6"
                      fontWeight={900}
                      sx={{
                        fontSize: { xs: '1.02rem', sm: '1.12rem' },
                        lineHeight: 1.3,
                        color: theme.palette.text.primary,
                        mb: 0.8,
                        letterSpacing: '-0.01em',
                      }}
                    >
                      {language === 'hi' ? item.titleHi : item.title}
                    </Typography>

                    {/* Description */}
                    <Typography
                      variant="body2"
                      sx={{
                        color: mode === 'light' ? '#6B5B53' : '#BCAFA7',
                        fontSize: '0.86rem',
                        lineHeight: 1.5,
                        mb: 2,
                      }}
                    >
                      {language === 'hi' ? item.descriptionHi : item.description}
                    </Typography>

                    {/* Footer: Author / Direct Action Button */}
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1.5, pt: 1, borderTop: `1px solid ${mode === 'light' ? '#E8D5C8' : 'rgba(255,255,255,0.06)'}` }}>
                      {item.author ? (
                        <Typography variant="caption" sx={{ fontStyle: 'italic', color: paletteTokens.coral, fontWeight: 700, fontSize: '0.75rem' }}>
                          ~ {language === 'hi' ? 'आचार्य गिरधारी नारायण साहु' : item.author}
                        </Typography>
                      ) : (
                        <Box />
                      )}

                      {item.actionLink && (
                        <Button
                          component={Link}
                          href={item.actionLink}
                          variant={item.urgent ? 'contained' : 'outlined'}
                          size="small"
                          sx={{
                            borderRadius: 9999,
                            fontWeight: 800,
                            fontSize: '0.78rem',
                            py: 0.6,
                            px: 2,
                            ...(item.urgent
                              ? {
                                  backgroundColor: paletteTokens.coral,
                                  color: '#FFFDFB',
                                  boxShadow: '0 4px 12px rgba(242, 84, 45, 0.3)',
                                  '&:hover': { backgroundColor: '#D9431E' },
                                }
                              : {
                                  borderColor: '#E8D5C8',
                                  color: theme.palette.text.primary,
                                  backgroundColor: mode === 'light' ? '#FFFDFB' : 'transparent',
                                  '&:hover': {
                                    borderColor: paletteTokens.coral,
                                    color: paletteTokens.coral,
                                  },
                                }),
                          }}
                        >
                          {language === 'hi' ? item.actionTextHi : item.actionText}
                        </Button>
                      )}
                    </Box>
                  </Paper>
                );
              })}
            </Box>
          )}
        </Grid>

        {/* Right Column: Information & Helpdesk Card */}
        <Grid item xs={12} md={4}>
          <Box sx={{ position: 'sticky', top: 90, display: 'flex', flexDirection: 'column', gap: 3 }}>
            {/* Acharya Ji Word Card */}
            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: '24px',
                backgroundColor: '#FDF4ED',
                border: '1px solid #E8D5C8',
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2, mb: 1.5 }}>
                <SchoolIcon sx={{ color: paletteTokens.coral, fontSize: 24 }} />
                <Typography variant="subtitle1" fontWeight={900} sx={{ color: '#2C221E' }}>
                  {language === 'hi' ? 'सूचना पट्ट के नियम' : 'Notice Board Guidelines'}
                </Typography>
              </Box>

              <Typography variant="body2" sx={{ color: '#5C4D44', fontSize: '0.84rem', lineHeight: 1.55, mb: 2 }}>
                {language === 'hi'
                  ? 'आचार्य जी द्वारा लाइव क्लास, टेस्ट तथा नवीन पाठ्य सामग्री के महत्वपूर्ण संदेश इसी पृष्ठ पर प्रसारित किए जाते हैं। नित्य इसका अवलोकन करें।'
                  : 'All official announcements regarding live batches, term tests, and notes revisions are posted here directly by Acharya Ji. Please check regularly.'}
              </Typography>

              <Divider sx={{ my: 1.5, borderColor: '#E8D5C8' }} />

              {/* Direct WhatsApp Broadcast info */}
              <Typography variant="caption" sx={{ fontWeight: 800, color: '#2C221E', display: 'block', mb: 0.5 }}>
                {language === 'hi' ? 'व्हाट्सएप एवं हेल्पलाइन' : 'WhatsApp & Helpdesk'}
              </Typography>
              <Typography variant="body2" fontWeight={800} sx={{ color: paletteTokens.coral, fontSize: '0.86rem' }}>
                +91 94123 45678
              </Typography>
              <Typography variant="caption" sx={{ color: '#8A7A71', display: 'block', mt: 0.3 }}>
                support@sanskritstudy.com
              </Typography>
            </Paper>

            {/* Quick Links Card */}
            <Paper
              elevation={0}
              sx={{
                p: 2.5,
                borderRadius: '24px',
                backgroundColor: mode === 'light' ? '#FFFDFB' : '#2A201B',
                border: `1px solid ${mode === 'light' ? '#E8D5C8' : 'rgba(255,255,255,0.08)'}`,
              }}
            >
              <Typography variant="subtitle2" fontWeight={900} sx={{ mb: 1.5, color: theme.palette.text.primary }}>
                {language === 'hi' ? 'त्वरित लिंक' : 'Quick Shortcuts'}
              </Typography>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                <Button
                  component={Link}
                  href="/dashboard/live"
                  variant="outlined"
                  size="small"
                  startIcon={<LiveTvIcon sx={{ color: paletteTokens.coral }} />}
                  sx={{
                    justifyContent: 'flex-start',
                    borderRadius: '12px',
                    borderColor: '#E8D5C8',
                    color: theme.palette.text.primary,
                    py: 1,
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    '&:hover': { borderColor: paletteTokens.coral, color: paletteTokens.coral },
                  }}
                >
                  {language === 'hi' ? 'लाइव क्लास रूम' : 'Live Classroom'}
                </Button>

                <Button
                  component={Link}
                  href="/dashboard/id-card"
                  variant="outlined"
                  size="small"
                  startIcon={<BadgeIcon sx={{ color: paletteTokens.coral }} />}
                  sx={{
                    justifyContent: 'flex-start',
                    borderRadius: '12px',
                    borderColor: '#E8D5C8',
                    color: theme.palette.text.primary,
                    py: 1,
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    '&:hover': { borderColor: paletteTokens.coral, color: paletteTokens.coral },
                  }}
                >
                  {language === 'hi' ? 'विद्यार्थी पहचान पत्र' : 'Student ID Card'}
                </Button>

                <Button
                  component={Link}
                  href="/dashboard/courses"
                  variant="outlined"
                  size="small"
                  startIcon={<AutoStoriesIcon sx={{ color: paletteTokens.coral }} />}
                  sx={{
                    justifyContent: 'flex-start',
                    borderRadius: '12px',
                    borderColor: '#E8D5C8',
                    color: theme.palette.text.primary,
                    py: 1,
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    '&:hover': { borderColor: paletteTokens.coral, color: paletteTokens.coral },
                  }}
                >
                  {language === 'hi' ? 'मेरे कोर्स व नोट्स' : 'My Courses & Notes'}
                </Button>
              </Box>
            </Paper>
          </Box>
        </Grid>
      </Grid>
    </DashboardLayout>
  );
}

