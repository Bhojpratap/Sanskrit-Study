import React, { useState } from 'react';
import Link from 'next/link';
import {
  Box,
  Grid,
  Typography,
  Paper,
  Button,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Checkbox,
  LinearProgress,
  Chip,
  Tabs,
  Tab,
  TextField,
  IconButton,
  Tooltip,
  useTheme,
} from '@mui/material';
import PlayCircleFilledWhiteIcon from '@mui/icons-material/PlayCircleFilledWhite';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import PictureAsPdfIcon from '@mui/icons-material/PictureAsPdf';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import SpeedIcon from '@mui/icons-material/Speed';
import SendIcon from '@mui/icons-material/Send';
import { CourseBatch, Lecture } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { useThemeMode } from '../../context/ThemeModeContext';
import { useCourses } from '../../context/CourseContext';
import { paletteTokens } from '../../theme';
import { notify } from '../../utils/notify';

interface CoursePlayerProps {
  course: CourseBatch;
}

export const CoursePlayer: React.FC<CoursePlayerProps> = ({ course }) => {
  const { t, language } = useLanguage();
  const { mode } = useThemeMode();
  const theme = useTheme();
  const { completedLectureIds, toggleLectureCompleted, getCourseProgress } = useCourses();

  // Find all lectures
  const allLectures: Lecture[] = [];
  course.chapters.forEach((ch) => ch.lectures.forEach((l) => allLectures.push(l)));

  const [activeLecture, setActiveLecture] = useState<Lecture>(allLectures[0]);
  const [tabIndex, setTabIndex] = useState(0);
  const [doubtText, setDoubtText] = useState('');
  const [speed, setSpeed] = useState('1.0x');

  const progress = getCourseProgress(course.id);
  const isCurrentCompleted = completedLectureIds.includes(activeLecture.id);

  const handleToggleComplete = () => {
    toggleLectureCompleted(activeLecture.id);
    if (!isCurrentCompleted) {
      notify.success(language === 'hi' ? 'शाबाश! व्याख्यान पूर्ण हुआ।' : 'Lesson marked as completed!');
    }
  };

  const handleSendDoubt = (e: React.FormEvent) => {
    e.preventDefault();
    if (!doubtText.trim()) return;
    notify.success(
      language === 'hi'
        ? 'आपकी शंका आचार्य जी को प्रेषित कर दी गई है।'
        : 'Your question has been forwarded to Acharya Ji.'
    );
    setDoubtText('');
  };

  const handleSpeedCycle = () => {
    const speeds = ['1.0x', '1.25x', '1.5x', '1.75x', '2.0x'];
    const nextIdx = (speeds.indexOf(speed) + 1) % speeds.length;
    setSpeed(speeds[nextIdx]);
    notify.info(`${language === 'hi' ? 'प्लेबैक गति' : 'Playback Speed'}: ${speeds[nextIdx]}`);
  };

  return (
    <Box>
      {/* Back button and Course Header */}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', mb: 3, gap: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Button
            component={Link}
            href="/dashboard/courses"
            startIcon={<ArrowBackIcon />}
            variant="outlined"
            size="small"
            sx={{
              borderRadius: 9999,
              color: paletteTokens.textMuted,
              borderColor: paletteTokens.borderDivider,
              fontWeight: 700,
              textTransform: 'none',
              '&:hover': { color: paletteTokens.coral, borderColor: paletteTokens.coral },
            }}
          >
            {language === 'hi' ? ' कोर्स सूची' : ' All Courses'}
          </Button>
          <Box>
            <Typography variant="h5" fontWeight={900} sx={{ letterSpacing: '-0.02em', textTransform: 'uppercase' }}>
              {language === 'hi' ? course.titleHi : course.title}
            </Typography>
            <Typography variant="caption" sx={{ color: paletteTokens.textMuted }}>
              {language === 'hi' ? course.subtitleHi : course.subtitle}
            </Typography>
          </Box>
        </Box>

        {/* Progress meter */}
        <Box sx={{ width: 190, display: { xs: 'none', sm: 'block' } }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
            <Typography variant="caption" fontWeight={700} sx={{ color: paletteTokens.textMuted }}>
              {t.dashboard.progress}
            </Typography>
            <Typography variant="caption" fontWeight={900} sx={{ color: paletteTokens.coral }}>
              {progress}%
            </Typography>
          </Box>
          <LinearProgress
            variant="determinate"
            value={progress}
            sx={{
              height: 8,
              borderRadius: 9999,
              backgroundColor: 'rgba(242, 84, 45, 0.15)',
              '& .MuiLinearProgress-bar': {
                backgroundColor: paletteTokens.coral,
              },
            }}
          />
        </Box>
      </Box>

      {/* Main Grid: Video Player on Left, Playlist on Right */}
      <Grid container spacing={3}>
        {/* Left Column: Player & Interactive Panels */}
        <Grid item xs={12} lg={8}>
          {/* Simulated Video Player Screen */}
          <Paper
            elevation={0}
            sx={{
              borderRadius: '24px',
              overflow: 'hidden',
              backgroundColor: '#1C1512',
              position: 'relative',
              aspectRatio: '16/9',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              boxShadow: '0 12px 36px rgba(44, 34, 30, 0.25)',
              border: `1px solid ${paletteTokens.borderDivider}`,
            }}
          >
            {/* Simulated Stream / Video */}
            <Box
              sx={{
                position: 'absolute',
                inset: 0,
                backgroundImage:
                  'url(https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=80)',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                filter: 'brightness(0.72)',
              }}
            />

            {/* Top Overlay Badge */}
            <Box sx={{ position: 'relative', zIndex: 2, p: 2.5, display: 'flex', justifyContent: 'space-between' }}>
              <Chip
                label={`Acharya Girdhari Narayan Sahu • ${activeLecture.duration}`}
                size="small"
                sx={{
                  backgroundColor: 'rgba(44, 34, 30, 0.85)',
                  backdropFilter: 'blur(8px)',
                  color: paletteTokens.textLight,
                  fontWeight: 700,
                  fontSize: '0.75rem',
                  borderRadius: 9999,
                }}
              />
              <Tooltip title={language === 'hi' ? 'प्लेबैक गति बदलें' : 'Change playback speed'}>
                <Chip
                  icon={<SpeedIcon sx={{ fontSize: '1rem !important', color: '#fff !important' }} />}
                  label={speed}
                  size="small"
                  onClick={handleSpeedCycle}
                  sx={{
                    backgroundColor: paletteTokens.coral,
                    color: '#fff',
                    fontWeight: 800,
                    borderRadius: 9999,
                    cursor: 'pointer',
                    '&:hover': { backgroundColor: '#D9431E' },
                  }}
                />
              </Tooltip>
            </Box>

            {/* Center Play Button Overlay */}
            <Box
              sx={{
                position: 'relative',
                zIndex: 2,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <IconButton
                sx={{
                  width: 78,
                  height: 78,
                  backgroundColor: paletteTokens.coral,
                  color: paletteTokens.textLight,
                  '&:hover': {
                    backgroundColor: '#D9431E',
                    transform: 'scale(1.08)',
                  },
                  transition: 'transform 0.2s ease',
                  boxShadow: '0 8px 24px rgba(242, 84, 45, 0.5)',
                }}
              >
                <PlayCircleFilledWhiteIcon sx={{ fontSize: 52 }} />
              </IconButton>
              <Typography
                variant="body2"
                sx={{
                  color: '#fff',
                  mt: 1.5,
                  fontWeight: 700,
                  textShadow: '0 2px 6px rgba(0,0,0,0.85)',
                  backgroundColor: 'rgba(44, 34, 30, 0.6)',
                  px: 2,
                  py: 0.5,
                  borderRadius: 9999,
                }}
              >
                {language === 'hi' ? activeLecture.titleHi : activeLecture.title}
              </Typography>
            </Box>

            {/* Bottom Controls Bar */}
            <Box
              sx={{
                position: 'relative',
                zIndex: 2,
                p: 2,
                px: 2.5,
                background: 'linear-gradient(to top, rgba(44, 34, 30, 0.95) 0%, transparent 100%)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <Typography variant="caption" sx={{ color: '#E8D5C8', fontWeight: 700 }}>
                HD 1080p • Sanskrit Study Editorial Studio
              </Typography>
              <Button
                size="small"
                variant="contained"
                onClick={handleToggleComplete}
                startIcon={isCurrentCompleted ? <CheckCircleIcon /> : <RadioButtonUncheckedIcon />}
                sx={{
                  backgroundColor: isCurrentCompleted ? '#16A34A' : paletteTokens.coral,
                  color: '#fff',
                  fontWeight: 800,
                  fontSize: '0.75rem',
                  borderRadius: 9999,
                  '&:hover': {
                    backgroundColor: isCurrentCompleted ? '#15803D' : '#D9431E',
                  },
                }}
              >
                {isCurrentCompleted ? t.dashboard.completed : t.dashboard.markCompleted}
              </Button>
            </Box>
          </Paper>

          {/* Lecture Info & Tabs */}
          <Paper
            elevation={0}
            sx={{
              mt: 3,
              p: 3.5,
              borderRadius: '24px',
              backgroundColor: mode === 'light' ? paletteTokens.textLight : '#2A201B',
              border: `1px solid ${paletteTokens.borderDivider}`,
              boxShadow: '0 4px 20px rgba(44, 34, 30, 0.04)',
            }}
          >
            <Box
              sx={{
                mb: 3,
                p: 0.5,
                borderRadius: '9999px',
                backgroundColor: paletteTokens.bgSecondary,
                display: 'inline-block',
                border: `1px solid ${paletteTokens.borderDivider}`,
              }}
            >
              <Tabs
                value={tabIndex}
                onChange={(_, val) => setTabIndex(val)}
                sx={{
                  minHeight: 38,
                  '& .MuiTabs-indicator': { display: 'none' },
                  '& .MuiTab-root': {
                    minHeight: 38,
                    borderRadius: '9999px',
                    fontWeight: 800,
                    fontSize: '0.78rem',
                    px: 2,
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
                <Tab label={t.player.lectureNotes} />
                <Tab label={t.player.askQuestion} />
                <Tab label={t.player.downloadNotes} />
              </Tabs>
            </Box>

            {/* Tab 0: Notes & Description */}
            {tabIndex === 0 && (
              <Box>
                <Typography variant="h6" fontWeight={900} gutterBottom sx={{ letterSpacing: '-0.01em' }}>
                  {language === 'hi' ? activeLecture.titleHi : activeLecture.title}
                </Typography>
                <Typography variant="body1" sx={{ color: paletteTokens.textMuted, lineHeight: 1.8, mb: 3 }}>
                  {language === 'hi' ? activeLecture.descriptionHi : activeLecture.description}
                </Typography>

                {/* Shloka Breakdown Box */}
                <Box
                  sx={{
                    p: 3,
                    borderRadius: '20px',
                    backgroundColor: paletteTokens.bgSecondary,
                    borderLeft: `5px solid ${paletteTokens.coral}`,
                  }}
                >
                  <Typography variant="subtitle2" fontWeight={800} sx={{ color: paletteTokens.coral, mb: 1 }}>
                    {language === 'hi' ? 'पाठ का प्रमुख श्लोक एवं अन्वय:' : 'Key Shloka & Grammatical Analysis:'}
                  </Typography>
                  <Typography variant="body2" sx={{ fontStyle: 'italic', fontWeight: 700, mb: 1, color: paletteTokens.textPrimary }}>
                    "अष्टाध्यायी जगन्माता अमरकोशो जगत्पिता। साक्षात् सरस्वती सा च यत्र पाणिनीयसूत्रम्॥"
                  </Typography>
                  <Typography variant="caption" sx={{ color: paletteTokens.textMuted, lineHeight: 1.6, display: 'block' }}>
                    {language === 'hi'
                      ? 'अन्वय: पाणिनीय व्याकरण संपूर्ण भाषा विज्ञान का आधार है। प्रस्तुत पाठ में संधि व विसर्ग के प्रयोग को ध्यान से समझें।'
                      : 'Meaning: Panini’s grammar formulas constitute the scientific foundation of all phonetic rules.'}
                  </Typography>
                </Box>
              </Box>
            )}

            {/* Tab 1: Ask Question Form */}
            {tabIndex === 1 && (
              <Box component="form" onSubmit={handleSendDoubt}>
                <Typography variant="subtitle2" fontWeight={800} gutterBottom>
                  {language === 'hi' ? 'आचार्य जी से सीधे शंका पूछें' : 'Send Doubt directly to Acharya Ji'}
                </Typography>
                <Typography variant="caption" sx={{ color: paletteTokens.textMuted, display: 'block', mb: 2 }}>
                  {language === 'hi'
                    ? 'अपने प्रश्न या जिस श्लोक में कठिनाई हो रही है, यहाँ लिखें। आचार्य जी अगली कक्षा में या पोर्टल पर उत्तर देंगे।'
                    : 'Write your doubt regarding this lecture. Guruji will clarify in the next session.'}
                </Typography>
                <TextField
                  fullWidth
                  multiline
                  rows={3}
                  placeholder={
                    language === 'hi'
                      ? 'गुरुजी, इस संधि में यण् संधि का नियम समझ नहीं आया...'
                      : 'Guruji, please explain the Yan Sandhi formula again...'
                  }
                  value={doubtText}
                  onChange={(e) => setDoubtText(e.target.value)}
                  sx={{ mb: 2 }}
                  InputProps={{ sx: { borderRadius: '16px' } }}
                />
                <Button
                  type="submit"
                  variant="contained"
                  endIcon={<SendIcon />}
                  sx={{
                    fontWeight: 800,
                    borderRadius: 9999,
                    backgroundColor: paletteTokens.coral,
                    color: paletteTokens.textLight,
                    px: 3,
                    '&:hover': { backgroundColor: '#D9431E' },
                  }}
                >
                  {language === 'hi' ? 'शंका प्रेषित करें' : 'Submit Question'}
                </Button>
              </Box>
            )}

            {/* Tab 2: Download Notes */}
            {tabIndex === 2 && (
              <Box>
                <Typography variant="subtitle2" fontWeight={800} gutterBottom>
                  {language === 'hi' ? 'हस्तलिखित नोट्स एवं कार्यपत्रिका' : 'Downloadable PDF Notes & Worksheets'}
                </Typography>
                <Box
                  sx={{
                    p: 2.5,
                    borderRadius: '20px',
                    border: `1px solid ${paletteTokens.borderDivider}`,
                    backgroundColor: paletteTokens.bgPrimary,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    mt: 1.5,
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <PictureAsPdfIcon sx={{ color: paletteTokens.coral, fontSize: 36 }} />
                    <Box>
                      <Typography variant="body2" fontWeight={800}>
                        {language === 'hi' ? `${activeLecture.titleHi} - नोट्स.pdf` : `${activeLecture.title} - Notes.pdf`}
                      </Typography>
                      <Typography variant="caption" sx={{ color: paletteTokens.textMuted }}>
                        PDF • 2.4 MB • Acharya Girdhari Narayan Sahu
                      </Typography>
                    </Box>
                  </Box>
                  <Button
                    variant="outlined"
                    size="small"
                    onClick={() =>
                      notify.success(
                        language === 'hi' ? 'पीडीएफ नोट्स डाउनलोड हो रहा है...' : 'Downloading PDF notes...'
                      )
                    }
                    sx={{
                      borderRadius: 9999,
                      fontWeight: 800,
                      borderColor: paletteTokens.coral,
                      color: paletteTokens.coral,
                      '&:hover': { borderColor: paletteTokens.coral, backgroundColor: 'rgba(242, 84, 45, 0.08)' },
                    }}
                  >
                    {language === 'hi' ? 'डाउनलोड' : 'Download'}
                  </Button>
                </Box>
              </Box>
            )}
          </Paper>
        </Grid>

        {/* Right Column: Chapters & Lectures Playlist */}
        <Grid item xs={12} lg={4}>
          <Paper
            elevation={0}
            sx={{
              p: 3,
              borderRadius: '24px',
              position: 'sticky',
              top: 90,
              backgroundColor: mode === 'light' ? paletteTokens.textLight : '#2A201B',
              border: `1px solid ${paletteTokens.borderDivider}`,
              boxShadow: '0 4px 20px rgba(44, 34, 30, 0.04)',
            }}
          >
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2.5 }}>
              <Typography variant="h6" fontWeight={900} sx={{ textTransform: 'uppercase', letterSpacing: '-0.01em' }}>
                {t.player.courseOutline}
              </Typography>
              <Chip
                label={`${allLectures.length} ${language === 'hi' ? 'पाठ' : 'Lessons'}`}
                size="small"
                sx={{
                  fontWeight: 800,
                  backgroundColor: paletteTokens.bgSecondary,
                  color: paletteTokens.coral,
                  borderRadius: 9999,
                  border: `1px solid ${paletteTokens.borderDivider}`,
                }}
              />
            </Box>

            <Box sx={{ maxHeight: 600, overflowY: 'auto', pr: 0.5 }}>
              {course.chapters.map((chapter) => (
                <Box key={chapter.id} sx={{ mb: 2.5 }}>
                  <Typography
                    variant="caption"
                    fontWeight={900}
                    sx={{
                      textTransform: 'uppercase',
                      letterSpacing: '0.04em',
                      display: 'block',
                      mb: 1.2,
                      color: paletteTokens.coral,
                    }}
                  >
                    {language === 'hi' ? chapter.titleHi : chapter.title}
                  </Typography>

                  <List sx={{ py: 0 }}>
                    {chapter.lectures.map((lec) => {
                      const isActive = activeLecture.id === lec.id;
                      const isCompleted = completedLectureIds.includes(lec.id);

                      return (
                        <ListItem key={lec.id} disablePadding sx={{ mb: 1 }}>
                          <ListItemButton
                            onClick={() => setActiveLecture(lec)}
                            sx={{
                              p: 1.4,
                              borderRadius: '16px',
                              backgroundColor: isActive
                                ? paletteTokens.bgSecondary
                                : mode === 'light'
                                  ? paletteTokens.bgPrimary
                                  : 'rgba(255,255,255,0.03)',
                              border: '1px solid',
                              borderColor: isActive ? paletteTokens.coral : paletteTokens.borderDivider,
                              transition: 'all 0.2s ease',
                              '&:hover': {
                                backgroundColor: paletteTokens.bgSecondary,
                              },
                            }}
                          >
                            <ListItemIcon sx={{ minWidth: 32 }}>
                              <Checkbox
                                checked={isCompleted}
                                onChange={(e) => {
                                  e.stopPropagation();
                                  toggleLectureCompleted(lec.id);
                                }}
                                size="small"
                                sx={{
                                  p: 0,
                                  color: isCompleted ? '#16A34A' : paletteTokens.textMuted,
                                  '&.Mui-checked': { color: '#16A34A' },
                                }}
                              />
                            </ListItemIcon>
                            <ListItemText
                              primary={language === 'hi' ? lec.titleHi : lec.title}
                              secondary={lec.duration}
                              primaryTypographyProps={{
                                fontWeight: isActive ? 900 : 700,
                                fontSize: '0.82rem',
                                color: isActive ? paletteTokens.coral : paletteTokens.textPrimary,
                              }}
                              secondaryTypographyProps={{ fontSize: '0.72rem', color: paletteTokens.textMuted }}
                            />
                          </ListItemButton>
                        </ListItem>
                      );
                    })}
                  </List>
                </Box>
              ))}
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};
