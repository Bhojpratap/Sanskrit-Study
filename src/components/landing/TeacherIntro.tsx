import React from 'react';
import { Box, Container, Grid, Typography, Paper, Chip, useTheme } from '@mui/material';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import SchoolIcon from '@mui/icons-material/School';
import RecordVoiceOverIcon from '@mui/icons-material/RecordVoiceOver';
import AutoStoriesIcon from '@mui/icons-material/AutoStories';
import FormatQuoteIcon from '@mui/icons-material/FormatQuote';
import { useLanguage } from '../../context/LanguageContext';
import { useThemeMode } from '../../context/ThemeModeContext';

export const TeacherIntro: React.FC = () => {
  const { t, language } = useLanguage();
  const { mode } = useThemeMode();
  const theme = useTheme();

  return (
    <Box
      id="about-guru"
      sx={{
        py: { xs: 8, md: 12 },
        backgroundColor: '#FDF7F0', // Canvas: Warm Alabaster / Soft Cream
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <Container maxWidth="xl">
        <Grid container spacing={{ xs: 5, md: 8 }} alignItems="center">
          {/* Left Column: Portrait in rounded container (border-radius: 20px to 24px) */}
          <Grid item xs={12} md={5}>
            <Box sx={{ position: 'relative' }}>
              <Paper
                elevation={3}
                sx={{
                  borderRadius: '24px', // border-radius: 20px to 24px
                  overflow: 'hidden',
                  position: 'relative',
                  border: '2px solid #E8D5C8',
                  boxShadow: '0 16px 36px rgba(44, 34, 30, 0.12)',
                  backgroundColor: '#FFFDFB',
                }}
              >
                <Box
                  component="img"
                  src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80"
                  alt="Acharya Girdhari Narayan Sahu"
                  sx={{
                    width: '100%',
                    height: { xs: 340, sm: 420 },
                    objectFit: 'cover',
                    display: 'block',
                  }}
                />
                <Box
                  sx={{
                    p: 3,
                    backgroundColor: '#F6E3D5', // Warm Sand / Soft Peach
                    borderTop: '1px solid #E8D5C8',
                  }}
                >
                  <Typography variant="h5" fontWeight={900} color="#2C221E" gutterBottom sx={{ letterSpacing: '-0.02em' }}>
                    {t.teacher.name}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#F2542D', fontWeight: 800 }} gutterBottom>
                    {t.teacher.degree}
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#6B5B53', display: 'block', fontWeight: 600 }}>
                    {language === 'hi'
                      ? '२ दशकों से अधिक का प्रतिष्ठित अध्यापन अनुभव • सहस्रों मेधावी छात्रों के मार्गदर्शक'
                      : '20+ years of dedicated teaching • Mentor to thousands of Board toppers'}
                  </Typography>
                </Box>
              </Paper>

              {/* Floating Pill Badge in Bubblegum Pink #F68CB4 & Deep Espresso #2C221E */}
              <Box
                sx={{
                  position: 'absolute',
                  top: 20,
                  right: 20,
                  backgroundColor: '#2C221E',
                  color: '#FFFDFB',
                  px: 2.2,
                  py: 0.9,
                  borderRadius: 9999,
                  boxShadow: '0 8px 24px rgba(44, 34, 30, 0.35)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 1,
                  border: '1.5px solid #F68CB4',
                }}
              >
                <WorkspacePremiumIcon sx={{ fontSize: 18, color: '#F6B882' }} />
                <Typography variant="caption" fontWeight={900} sx={{ letterSpacing: '0.06em', color: '#FFFDFB' }}>
                  20+ YRS EXP.
                </Typography>
              </Box>
            </Box>
          </Grid>

          {/* Right Column: Bio */}
          <Grid item xs={12} md={7}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
              <Typography
                component="span"
                sx={{
                  fontFamily: '"Caveat", cursive',
                  fontSize: '1.8rem',
                  color: '#F68CB4', // Bubblegum Pink
                  fontWeight: 700,
                  transform: 'rotate(-2deg)',
                  display: 'inline-block',
                }}
              >
                {language === 'hi' ? 'गुरुर्ब्रह्मा गुरुर्विष्णुः ~' : 'Meet your mentor ~'}
              </Typography>
              <Typography sx={{ color: '#F2542D', fontSize: '1.1rem' }}>✦</Typography>
            </Box>

            <Typography
              variant="h2"
              sx={{
                fontSize: { xs: '2rem', sm: '2.6rem', md: '3.2rem' },
                fontWeight: 900,
                letterSpacing: '-0.03em',
                color: '#2C221E', // Deep Espresso Charcoal
                textTransform: 'uppercase',
                mb: 2.5,
              }}
            >
              {t.teacher.title}
            </Typography>

            <Typography variant="body1" sx={{ color: '#6B5B53', lineHeight: 1.8, mb: 2.5, fontSize: '1.05rem' }}>
              {t.teacher.bio1}
            </Typography>

            <Typography variant="body1" sx={{ color: '#6B5B53', lineHeight: 1.8, mb: 3.5, fontSize: '1.05rem' }}>
              {t.teacher.bio2}
            </Typography>

            {/* Quote Box in Soft Peach #F6E3D5 Rounded Block */}
            <Box
              sx={{
                p: 3,
                borderRadius: '20px', // 20px to 24px
                backgroundColor: '#F6E3D5', // Secondary Card / Container Surface
                borderLeft: '4px solid #F2542D', // Primary Accent
                border: '1px solid #E8D5C8',
                mb: 4,
                position: 'relative',
              }}
            >
              <FormatQuoteIcon
                sx={{
                  fontSize: 40,
                  color: '#F2542D',
                  opacity: 0.25,
                  position: 'absolute',
                  top: 10,
                  right: 16,
                }}
              />
              <Typography variant="body1" sx={{ fontStyle: 'italic', fontWeight: 700, color: '#2C221E', mb: 1 }}>
                {t.teacher.quote}
              </Typography>
              <Typography variant="caption" sx={{ fontWeight: 900, color: '#F2542D', letterSpacing: '0.04em' }}>
                — {t.brand.founder} (M.A. Sanskrit)
              </Typography>
            </Box>

            {/* 3 Pillars in Crisp #FFFDFB Cards */}
            <Grid container spacing={2}>
              <Grid item xs={12} sm={4}>
                <Paper
                  variant="outlined"
                  sx={{
                    p: 2.2,
                    borderRadius: '20px',
                    textAlign: 'center',
                    backgroundColor: '#FFFDFB',
                    borderColor: '#E8D5C8',
                  }}
                >
                  <SchoolIcon sx={{ color: '#F2542D', fontSize: 28, mb: 0.8 }} />
                  <Typography variant="subtitle2" fontWeight={900} color="#2C221E">
                    {language === 'hi' ? 'एम.ए. संस्कृत' : 'M.A. Sanskrit'}
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#6B5B53', fontWeight: 600 }}>
                    {language === 'hi' ? 'प्रामाणिक व शास्त्रीय ज्ञान' : 'Authentic Pedagogy'}
                  </Typography>
                </Paper>
              </Grid>

              <Grid item xs={12} sm={4}>
                <Paper
                  variant="outlined"
                  sx={{
                    p: 2.2,
                    borderRadius: '20px',
                    textAlign: 'center',
                    backgroundColor: '#FFFDFB',
                    borderColor: '#E8D5C8',
                  }}
                >
                  <RecordVoiceOverIcon sx={{ color: '#F68CB4', fontSize: 28, mb: 0.8 }} />
                  <Typography variant="subtitle2" fontWeight={900} color="#2C221E">
                    {language === 'hi' ? 'शुद्ध उच्चारण' : 'Diction & Chants'}
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#6B5B53', fontWeight: 600 }}>
                    {language === 'hi' ? 'वैदिक छंद व श्लोक' : 'Flawless Vedic Meter'}
                  </Typography>
                </Paper>
              </Grid>

              <Grid item xs={12} sm={4}>
                <Paper
                  variant="outlined"
                  sx={{
                    p: 2.2,
                    borderRadius: '20px',
                    textAlign: 'center',
                    backgroundColor: '#FFFDFB',
                    borderColor: '#E8D5C8',
                  }}
                >
                  <AutoStoriesIcon sx={{ color: '#F6B882', fontSize: 28, mb: 0.8 }} />
                  <Typography variant="subtitle2" fontWeight={900} color="#2C221E">
                    {language === 'hi' ? '१००/१०० रणनीति' : 'Centum Score'}
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#6B5B53', fontWeight: 600 }}>
                    {language === 'hi' ? 'बोर्ड परीक्षा टॉपर्स' : 'Proven Board Record'}
                  </Typography>
                </Paper>
              </Grid>
            </Grid>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};
