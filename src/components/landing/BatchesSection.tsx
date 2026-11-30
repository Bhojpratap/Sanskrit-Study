import React, { useState } from 'react';
import Link from 'next/link';
import {
  Box,
  Container,
  Grid,
  Typography,
  Chip,
} from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import AutoStoriesIcon from '@mui/icons-material/AutoStories';
import SchoolIcon from '@mui/icons-material/School';
import PersonPinIcon from '@mui/icons-material/PersonPin';
import { useLanguage } from '../../context/LanguageContext';
import { useThemeMode } from '../../context/ThemeModeContext';
import { useCourses } from '../../context/CourseContext';
import { CourseBatch } from '../../types';
import { CoursePurchaseModal } from '../student/CoursePurchaseModal';
import { paletteTokens } from '../../theme';

interface BatchCardTheme {
  topBg: string;
  bottomBg: string;
  badgeText: string;
  badgeTextHi: string;
  title: string;
  titleHi: string;
  subtitle: string;
  subtitleHi: string;
  icon: React.ReactNode;
  heroImg: string;
}

const batchThemes: Record<string, BatchCardTheme> = {
  'course-batch-1': {
    topBg: '#F6B882', // Warm Apricot / Soft Amber (Theme Tertiary Accent)
    bottomBg: '#FDF4ED', // Very light warm apricot cream
    badgeText: 'Foundation',
    badgeTextHi: 'फाउंडेशन बैच',
    title: 'Class 6th to 8th Sanskrit (Foundation)',
    titleHi: 'कक्षा ६ठी से ८वीं',
    subtitle: 'Grammar roots, shabd roop & NCERT solutions.',
    subtitleHi: 'व्याकरण, शब्द रूप, धातु रूप व पाठ्यपुस्तक की मजबूत नींव।',
    icon: <AutoStoriesIcon sx={{ fontSize: 36, color: '#FFFFFF' }} />,
    heroImg: '/images/batches/batch-1.jpg',
  },
  'course-batch-2': {
    topBg: '#F2542D', // Vibrant Tangerine / Vermilion Coral (Theme Primary Brand Accent)
    bottomBg: '#fdebe5ff', // Very light coral-peach tint
    badgeText: 'Most popular', // Exact text from reference image
    badgeTextHi: 'Most popular',
    title: '9th, 10th & College · Basic to Advanced',
    titleHi: '९वीं, १०वीं व कॉलेज · बेसिक से एडवांस',
    subtitle: 'School boards, college exams & full grammar mastery.',
    subtitleHi: 'बोर्ड, कॉलेज परीक्षा व संपूर्ण व्याकरण में दक्षता।',
    icon: <SchoolIcon sx={{ fontSize: 36, color: '#FFFFFF' }} />,
    heroImg: '/images/batches/batch-2.jpg',
  },
  'course-batch-3': {
    topBg: '#F68CB4', // Bubblegum / Retro Pink (Theme Secondary Accent)
    bottomBg: '#f68cb518', // Very light rose blush tint
    badgeText: 'VIP 1-on-1',
    badgeTextHi: '१-ऑन-१ मेंटरशिप',
    title: '1-on-1 Mentorship',
    titleHi: '१-ऑन-१ मेंटरशिप',
    subtitle: 'Private exclusive sessions at your personal pace.',
    subtitleHi: 'आचार्य जी के साथ पूर्णतः निजी कक्षाएं, आपकी गति व लक्ष्य।',
    icon: <PersonPinIcon sx={{ fontSize: 36, color: '#FFFFFF' }} />,
    heroImg: '/images/batches/batch-3.jpg',
  },
};

export const BatchesSection: React.FC = () => {
  const { t, language } = useLanguage();
  const { mode } = useThemeMode();
  const { courses } = useCourses();

  const [selectedBatchForPurchase, setSelectedBatchForPurchase] = useState<CourseBatch | null>(null);

  return (
    <Box
      id="batches"
      sx={{
        py: { xs: 8, md: 12 },
        backgroundColor: paletteTokens.bgPrimary, // Primary Clean Canvas
        borderTop: `1px solid ${paletteTokens.borderDivider}`,
        borderBottom: `1px solid ${paletteTokens.borderDivider}`,
        position: 'relative',
      }}
    >
      <Container maxWidth="xl">
        {/* Section Header */}
        <Box sx={{ textAlign: 'center', maxWidth: 760, mx: 'auto', mb: { xs: 5, md: 8 } }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1, mb: 1.2 }}>
            <Typography sx={{ color: paletteTokens.coral, fontSize: '1.2rem' }}>✳</Typography>
            <Typography
              component="span"
              sx={{
                fontFamily: '"Caveat", cursive',
                fontSize: { xs: '1.6rem', md: '2rem' },
                color: paletteTokens.coral,
                fontWeight: 700,
              }}
            >
              {language === 'hi' ? 'विशेष ३-माह पाठ्यक्रम ~' : 'Curated 3-Month Batches ~'}
            </Typography>
            <Typography sx={{ color: paletteTokens.pink, fontSize: '1.2rem' }}>✦</Typography>
          </Box>

          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: '2.2rem', sm: '2.8rem', md: '3.4rem' },
              fontWeight: 900,
              letterSpacing: '-0.03em',
              color: paletteTokens.textPrimary,
              textTransform: 'uppercase',
              mb: 1.5,
            }}
          >
            {t.batches.title}
          </Typography>
          <Typography variant="body1" sx={{ color: paletteTokens.textMuted, fontSize: '1.05rem', lineHeight: 1.6 }}>
            {t.batches.subtitle}
          </Typography>
        </Box>

        {/* 3 Batches Grid - Exact Design from Reference Image */}
        <Grid container spacing={3.5} alignItems="stretch">
          {courses.map((course) => {
            const themeStyle = batchThemes[course.id] || batchThemes['course-batch-1'];

            return (
              <Grid item xs={12} md={4} key={course.id}>
                <Box
                  component={Link}
                  href={`/courses/${course.id}`}
                  sx={{
                    textDecoration: 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    height: '100%',
                    borderRadius: '28px', // Distinct rounded container blocks (exact to reference)
                    overflow: 'hidden',
                    backgroundColor: themeStyle.bottomBg,
                    boxShadow: '0 10px 28px rgba(44, 34, 30, 0.08)',
                    transition: 'all 0.28s cubic-bezier(0.4, 0, 0.2, 1)',
                    border: '1px solid #E8D5C8',
                    cursor: 'pointer',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                      boxShadow: '0 20px 42px rgba(44, 34, 30, 0.16)',
                      '& .action-circle-btn': {
                        transform: 'scale(1.1)',
                        backgroundColor: '#000000',
                      },
                      '& .batch-card-img': {
                        transform: 'scale(1.08)',
                      },
                    },
                  }}
                >
                  {/* Top Full-Bleed Image Section (Full image, NOT card in card) */}
                  <Box
                    sx={{
                      height: { xs: 230, sm: 290, md: 400 },
                      position: 'relative',
                      overflow: 'hidden',
                      width: '100%',
                      backgroundColor: themeStyle.topBg,
                    }}
                  >
                    {/* Full Edge-to-Edge Image */}
                    <Box
                      component="img"
                      src={themeStyle.heroImg}
                      alt={language === 'hi' ? themeStyle.titleHi : themeStyle.title}
                      className="batch-card-img"
                      sx={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        display: 'block',
                        transition: 'transform 0.45s cubic-bezier(0.4, 0, 0.2, 1)',
                      }}
                    />

                    {/* Gradient Overlay for Editorial Contrast */}
                    <Box
                      sx={{
                        position: 'absolute',
                        inset: 0,
                        background:
                          'linear-gradient(to top, rgba(44, 34, 30, 0.55) 0%, rgba(44, 34, 30, 0.04) 50%, rgba(44, 34, 30, 0.3) 100%)',
                        pointerEvents: 'none',
                      }}
                    />

                    {/* Top-Left Floating Pill Badge (e.g. "Most popular") */}
                    <Box sx={{ position: 'absolute', top: 16, left: 16, zIndex: 2 }}>
                      <Chip
                        label={language === 'hi' ? themeStyle.badgeTextHi : themeStyle.badgeText}
                        size="small"
                        sx={{
                          backgroundColor: '#FFFFFF',
                          color: '#2C221E',
                          fontWeight: 800,
                          fontSize: '0.76rem',
                          borderRadius: 9999,
                          px: 1.2,
                          py: 0.4,
                          boxShadow: '0 4px 14px rgba(0,0,0,0.18)',
                        }}
                      />
                    </Box>

                    {/* Top-Right Floating Duration Badge */}
                    <Box sx={{ position: 'absolute', top: 16, right: 16, zIndex: 2 }}>
                      <Chip
                        label={language === 'hi' ? '३ माह' : '3 Months'}
                        size="small"
                        sx={{
                          backgroundColor: 'rgba(44, 34, 30, 0.8)',
                          backdropFilter: 'blur(8px)',
                          color: '#FFFDFB',
                          fontWeight: 800,
                          fontSize: '0.72rem',
                          borderRadius: 9999,
                          border: '1px solid rgba(255, 253, 251, 0.25)',
                          px: 0.8,
                        }}
                      />
                    </Box>
                  </Box>

                  {/* Bottom Tinted Content Section with Left Info & Right Circular Arrow Button */}
                  <Box
                    sx={{
                      p: { xs: 2.5, sm: 3 },
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 2,
                      backgroundColor: themeStyle.bottomBg,
                      flexGrow: 1,
                    }}
                  >
                    {/* Left: Title, Subtitle, and Subtle Price Tag */}
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography
                        variant="h5"
                        sx={{
                          fontWeight: 900,
                          color: '#2C221E',
                          letterSpacing: '-0.02em',
                          fontSize: { xs: '1.25rem', sm: '1.38rem' },
                          lineHeight: 1.2,
                          mb: 0.6,
                        }}
                      >
                        {language === 'hi' ? themeStyle.titleHi : themeStyle.title}
                      </Typography>

                      <Typography
                        variant="body2"
                        sx={{
                          color: '#5C4D44',
                          fontSize: '0.86rem',
                          lineHeight: 1.45,
                          maxWidth: 240,
                          mb: 1,
                        }}
                      >
                        {language === 'hi' ? themeStyle.subtitleHi : themeStyle.subtitle}
                      </Typography>

                      {/* Price & Duration: Discount Price, Real Strikethrough Price, and 3 Months Access */}
                      <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1, flexWrap: 'wrap' }}>
                        <Typography
                          component="span"
                          sx={{
                            fontWeight: 900,
                            color: '#2C221E',
                            fontSize: { xs: '1rem', sm: '1.08rem' },
                            letterSpacing: '-0.01em',
                          }}
                        >
                          ₹{course.price.toLocaleString('en-IN')}
                        </Typography>

                        {course.originalPrice && (
                          <Typography
                            component="span"
                            sx={{
                              textDecoration: 'line-through',
                              color: '#8A7A71',
                              fontWeight: 600,
                              fontSize: '0.82rem',
                            }}
                          >
                            ₹{course.originalPrice.toLocaleString('en-IN')}
                          </Typography>
                        )}

                        <Typography
                          component="span"
                          sx={{
                            color: '#6B5B53',
                            fontSize: '0.78rem',
                            fontWeight: 700,
                          }}
                        >
                          • {language === 'hi' ? '३ माह संपूर्ण' : '3 Months Access'}
                        </Typography>
                      </Box>
                    </Box>

                    {/* Right: Circular Dark Button with White Arrow (Exact to Reference Image) */}
                    <Box
                      className="action-circle-btn"
                      sx={{
                        width: { xs: 46, sm: 50 },
                        height: { xs: 46, sm: 50 },
                        borderRadius: '50%',
                        backgroundColor: '#2C221E', // Dark espresso circle
                        color: '#FFFDFB',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                        boxShadow: '0 6px 16px rgba(44, 34, 30, 0.28)',
                        transition: 'all 0.22s ease',
                      }}
                    >
                      <ArrowForwardIcon sx={{ fontSize: 20 }} />
                    </Box>
                  </Box>
                </Box>
              </Grid>
            );
          })}
        </Grid>
      </Container>

      {/* Course Purchase Modal (optional trigger) */}
      {selectedBatchForPurchase && (
        <CoursePurchaseModal
          open={!!selectedBatchForPurchase}
          course={selectedBatchForPurchase}
          onClose={() => setSelectedBatchForPurchase(null)}
        />
      )}
    </Box>
  );
};
