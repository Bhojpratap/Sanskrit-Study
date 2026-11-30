import React from 'react';
import { Box, Container, Grid, Typography, Card, CardContent, Avatar, Rating, useTheme } from '@mui/material';
import { useLanguage } from '../../context/LanguageContext';
import { useThemeMode } from '../../context/ThemeModeContext';

export const TestimonialsSection: React.FC = () => {
  const { t, language } = useLanguage();
  const { mode } = useThemeMode();
  const theme = useTheme();

  const reviews = [
    {
      name: language === 'hi' ? 'रोहन मल्होत्रा' : 'Rohan Malhotra',
      role: language === 'hi' ? 'कक्षा १० बोर्ड टॉपर (९९/१०० संस्कृत)' : 'Class 10 CBSE (99/100 in Sanskrit)',
      feedback: language === 'hi'
        ? 'आचार्य गिरधारी नारायण साहु जी के सान्निध्य में मैंने संधि और समास इतने सरल तरीके से सीखे कि बोर्ड परीक्षा में मेरा एक भी अंक नहीं कटा। साहु सर का अध्यापन अप्रतिम है!'
        : 'Acharya Girdhari Narayan Sahu’s memory tricks for Sandhi and Samas were unbelievable. I scored 99/100 in CBSE Class 10 Boards! Highly recommended.',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=120&q=80',
      rating: 5,
    },
    {
      name: language === 'hi' ? 'डॉ. वंदना शर्मा (अभिभावक)' : 'Dr. Vandana Sharma (Parent)',
      role: language === 'hi' ? 'कक्षा ७ की छात्रा अनन्या की माताजी' : 'Mother of Ananya (Class 7)',
      feedback: language === 'hi'
        ? 'मेरी बेटी कक्षा ६ में संस्कृत से बहुत डरती थी। फाउंडेशन बैच में आचार्य जी के प्रेमपूर्वक पढ़ाने के ढंग ने उसकी रुचि इतनी बढ़ा दी कि अब वह घर में भी श्लोक गाती है।'
        : 'My daughter used to dread Sanskrit grammar in school. Under Guruji’s gentle guidance in the Foundation batch, it has become her favorite scoring subject!',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80',
      rating: 5,
    },
    {
      name: language === 'hi' ? 'विवेक कृष्णन' : 'Vivek Krishnan',
      role: language === 'hi' ? '१-ऑन-१ मेंटरशिप शिक्षार्थी (सॉफ्टवेयर इंजीनियर)' : '1-on-1 Mentorship (Adult Learner)',
      feedback: language === 'hi'
        ? 'मुझे भगवद्गीता के मूल श्लोक और पाणिनि व्याकरण सीखना था। आचार्य जी ने मेरी व्यस्त दिनचर्या के अनुसार मुझे समय दिया। २० वर्षों का उनका अनुभव हर कक्षा में झलकता है।'
        : 'Wanted to learn Sanskrit conversation and Vedic chanting at my own pace. The 1-on-1 batch with Guruji is worth every second. His 20+ years of mastery shines through.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
      rating: 5,
    },
  ];

  return (
    <Box
      id="testimonials"
      sx={{
        py: { xs: 8, md: 12 },
        backgroundColor: '#FDF7F0', // Primary Page Background: Warm Alabaster
        position: 'relative',
      }}
    >
      <Container maxWidth="xl">
        <Box sx={{ textAlign: 'center', maxWidth: 760, mx: 'auto', mb: 8 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1, mb: 1.5 }}>
            <Typography sx={{ color: '#F68CB4', fontSize: '1.2rem' }}>✦</Typography>
            <Typography
              component="span"
              sx={{
                fontFamily: '"Caveat", cursive',
                fontSize: '1.8rem',
                color: '#F68CB4', // Bubblegum Pink accent
                fontWeight: 700,
              }}
            >
              {language === 'hi' ? 'छात्रों की जुबानी ~' : 'Real success stories ~'}
            </Typography>
            <Typography sx={{ color: '#F2542D', fontSize: '1.2rem' }}>❋</Typography>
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
            {t.testimonials.title}
          </Typography>
          <Typography variant="body1" sx={{ color: '#6B5B53', fontSize: '1.05rem', lineHeight: 1.7 }}>
            {t.testimonials.subtitle}
          </Typography>
        </Box>

        <Grid container spacing={3.5}>
          {reviews.map((rev, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card
                sx={{
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  borderRadius: '24px', // border-radius: 20px to 24px
                  p: 2.5,
                  backgroundColor: '#FFFDFB', // Crisp Off-White Inner Card
                  border: '1px solid #E8D5C8',
                  boxShadow: '0 8px 24px rgba(44, 34, 30, 0.05)',
                  transition: 'all 0.25s ease',
                  '&:hover': {
                    borderColor: '#F2542D',
                    transform: 'translateY(-4px)',
                    boxShadow: '0 16px 36px rgba(44, 34, 30, 0.1)',
                  },
                }}
              >
                <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
                  <Rating value={rev.rating} readOnly size="small" sx={{ mb: 2, color: '#F2542D' }} />
                  <Typography variant="body2" sx={{ color: '#2C221E', lineHeight: 1.75, mb: 3, flexGrow: 1, fontSize: '0.96rem', fontWeight: 500 }}>
                    "{rev.feedback}"
                  </Typography>

                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.8, pt: 2, borderTop: '1px solid #E8D5C8' }}>
                    <Avatar src={rev.avatar} alt={rev.name} sx={{ width: 48, height: 48, borderRadius: '50%', border: '2px solid #F6B882' }} />
                    <Box>
                      <Typography variant="subtitle2" fontWeight={900} color="#2C221E">
                        {rev.name}
                      </Typography>
                      <Typography variant="caption" sx={{ color: '#6B5B53', display: 'block', fontWeight: 600 }}>
                        {rev.role}
                      </Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};
