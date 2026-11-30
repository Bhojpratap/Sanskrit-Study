import React from 'react';
import { Box, Container, Grid, Typography, Card, CardContent, useTheme } from '@mui/material';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import LiveTvIcon from '@mui/icons-material/LiveTv';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import { useLanguage } from '../../context/LanguageContext';
import { useThemeMode } from '../../context/ThemeModeContext';

export const WhyLearnSection: React.FC = () => {
  const { t, language } = useLanguage();
  const { mode } = useThemeMode();
  const theme = useTheme();

  const features = [
    {
      icon: <AutoAwesomeIcon sx={{ fontSize: 32, color: '#F2542D' }} />,
      title: t.features.f1Title,
      desc: t.features.f1Desc,
      tagBg: '#F6E3D5',
    },
    {
      icon: <LiveTvIcon sx={{ fontSize: 32, color: '#F68CB4' }} />,
      title: t.features.f2Title,
      desc: t.features.f2Desc,
      tagBg: '#FDF7F0',
    },
    {
      icon: <MenuBookIcon sx={{ fontSize: 32, color: '#F6B882' }} />,
      title: t.features.f3Title,
      desc: t.features.f3Desc,
      tagBg: '#F6E3D5',
    },
    {
      icon: <TrendingUpIcon sx={{ fontSize: 32, color: '#F2542D' }} />,
      title: t.features.f4Title,
      desc: t.features.f4Desc,
      tagBg: '#FDF7F0',
    },
  ];

  return (
    <Box
      id="why-us"
      sx={{
        py: { xs: 8, md: 12 },
        backgroundColor: '#F6E3D5', // Alternate container block: Warm Sand / Soft Peach
        borderTop: '1px solid #E8D5C8',
        borderBottom: '1px solid #E8D5C8',
        position: 'relative',
      }}
    >
      <Container maxWidth="xl">
        <Box sx={{ textAlign: 'center', maxWidth: 760, mx: 'auto', mb: 8 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1, mb: 1.5 }}>
            <Typography sx={{ color: '#F2542D', fontSize: '1.2rem' }}>❋</Typography>
            <Typography
              component="span"
              sx={{
                fontFamily: '"Caveat", cursive',
                fontSize: '1.8rem',
                color: '#F2542D',
                fontWeight: 700,
              }}
            >
              {language === 'hi' ? 'विशेष शिक्षण पद्धति ~' : 'The Sanskrit Study way ~'}
            </Typography>
            <Typography sx={{ color: '#F68CB4', fontSize: '1.2rem' }}>✳</Typography>
          </Box>

          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: '2.2rem', sm: '2.8rem', md: '3.4rem' },
              fontWeight: 900,
              letterSpacing: '-0.03em',
              color: '#2C221E', // Deep Espresso Charcoal
              textTransform: 'uppercase',
              mb: 1.5,
            }}
          >
            {t.features.title}
          </Typography>
          <Typography variant="body1" sx={{ color: '#6B5B53', fontSize: '1.05rem', lineHeight: 1.7 }}>
            {t.features.subtitle}
          </Typography>
        </Box>

        <Grid container spacing={3.5}>
          {features.map((item, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <Card
                sx={{
                  height: '100%',
                  p: 2.2,
                  borderRadius: '24px', // border-radius: 20px to 24px
                  transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
                  backgroundColor: '#FFFDFB', // Crisp Off-White Inner Card
                  border: '1px solid #E8D5C8',
                  boxShadow: '0 8px 24px rgba(44, 34, 30, 0.05)',
                  '&:hover': {
                    borderColor: '#F2542D',
                    transform: 'translateY(-6px)',
                    boxShadow: '0 16px 36px rgba(242, 84, 45, 0.15)',
                  },
                }}
              >
                <CardContent sx={{ p: 2 }}>
                  <Box
                    sx={{
                      width: 58,
                      height: 58,
                      borderRadius: '18px',
                      backgroundColor: item.tagBg,
                      border: '1px solid #E8D5C8',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mb: 2.5,
                    }}
                  >
                    {item.icon}
                  </Box>
                  <Typography variant="h6" fontWeight={900} gutterBottom sx={{ fontSize: '1.18rem', color: '#2C221E' }}>
                    {item.title}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#6B5B53', lineHeight: 1.65, fontWeight: 500 }}>
                    {item.desc}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};
