import React from 'react';
import Link from 'next/link';
import { Box, Container, Grid, Typography, Button, Divider, useTheme, Chip } from '@mui/material';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import AutoStoriesIcon from '@mui/icons-material/AutoStories';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useLanguage } from '../../context/LanguageContext';
import { useThemeMode } from '../../context/ThemeModeContext';

export const Footer: React.FC = () => {
  const { t, language } = useLanguage();
  const { mode } = useThemeMode();
  const theme = useTheme();

  return (
    <Box
      component="footer"
      sx={{
        backgroundColor: '#2C221E', // Deep Espresso Charcoal
        color: '#FFFDFB',
        pt: 8,
        pb: 5,
        borderTop: '2px solid #E8D5C8',
      }}
    >
      <Container maxWidth="xl">
        <Grid container spacing={5}>
          {/* Col 1: About & Guru Info */}
          <Grid item xs={12} md={4}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
              <Box
                sx={{
                  width: 38,
                  height: 38,
                  borderRadius: '50%',
                  backgroundColor: '#F2542D', // Vibrant Tangerine
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: '#FFFDFB',
                  fontWeight: 900,
                  fontSize: '1.2rem',
                }}
              >
                ✳
              </Box>
              <Typography variant="h5" fontWeight={900} color="#FFFDFB" sx={{ letterSpacing: '-0.02em' }}>
                {t.brand.name}
              </Typography>
            </Box>

            <Typography variant="body2" sx={{ color: '#D4C4BC', mb: 2.5, lineHeight: 1.7 }}>
              {language === 'hi'
                ? 'आचार्य गिरधारी नारायण साहु (संस्कृत में स्नातकोत्तर - एम.ए.) के २०+ वर्षों के अद्वितीय अध्यापन अनुभव से प्रेरित। आधुनिक डिजिटल तकनीक के माध्यम से देवभाषा संस्कृत की सुलभ शिक्षा।'
                : 'Mentored by Acharya Girdhari Narayan Sahu (M.A. in Sanskrit) with over 20+ years of dedicated teaching excellence. Making Sanskrit accessible, scientific, and scoring for all.'}
            </Typography>

            <Box
              sx={{
                p: 2,
                borderRadius: '16px',
                backgroundColor: 'rgba(246, 227, 213, 0.08)',
                border: '1px solid rgba(232, 213, 200, 0.2)',
              }}
            >
              <Typography variant="body2" sx={{ color: '#F6B882', fontWeight: 800, mb: 0.5 }}>
                ❝ {t.brand.shloka} ❞
              </Typography>
              <Typography variant="caption" sx={{ color: '#D4C4BC' }}>
                — {t.brand.shlokaMeaning}
              </Typography>
            </Box>
          </Grid>

          {/* Col 2: Three Batches */}
          <Grid item xs={12} sm={6} md={2.5}>
            <Typography variant="subtitle1" fontWeight={900} color="#FFFDFB" sx={{ mb: 2.5, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
              {language === 'hi' ? 'हमारे मुख्य बैच' : 'Dedicated Batches'}
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              <Link href="/#batches" style={{ textDecoration: 'none', color: '#D4C4BC', fontSize: '0.9rem', fontWeight: 500 }}>
                {t.batches.batch1.title}
              </Link>
              <Link href="/#batches" style={{ textDecoration: 'none', color: '#D4C4BC', fontSize: '0.9rem', fontWeight: 500 }}>
                {t.batches.batch2.title}
              </Link>
              <Link href="/#batches" style={{ textDecoration: 'none', color: '#D4C4BC', fontSize: '0.9rem', fontWeight: 500 }}>
                {t.batches.batch3.title}
              </Link>
              <Link href="/#curriculum" style={{ textDecoration: 'none', color: '#D4C4BC', fontSize: '0.9rem', fontWeight: 500 }}>
                {t.nav.curriculum}
              </Link>
            </Box>
          </Grid>

          {/* Col 3: Portals & Quick Links */}
          <Grid item xs={12} sm={6} md={2.5}>
            <Typography variant="subtitle1" fontWeight={900} color="#FFFDFB" sx={{ mb: 2.5, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
              {language === 'hi' ? 'पोर्टल व लिंक्स' : 'Portals & Links'}
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              <Link href="/login" style={{ textDecoration: 'none', color: '#D4C4BC', fontSize: '0.9rem', fontWeight: 500 }}>
                {t.nav.studentLogin}
              </Link>
              <Link href="/register" style={{ textDecoration: 'none', color: '#D4C4BC', fontSize: '0.9rem', fontWeight: 500 }}>
                {t.auth.registerHere}
              </Link>
              <Link href="/dashboard" style={{ textDecoration: 'none', color: '#D4C4BC', fontSize: '0.9rem', fontWeight: 500 }}>
                {t.dashboard.studentPortal}
              </Link>
              <Link href="/terms" style={{ textDecoration: 'none', color: '#D4C4BC', fontSize: '0.9rem', fontWeight: 500 }}>
                {language === 'hi' ? 'नियम एवं शर्तें (Terms)' : 'Terms & Conditions'}
              </Link>
              <Link href="/privacy" style={{ textDecoration: 'none', color: '#D4C4BC', fontSize: '0.9rem', fontWeight: 500 }}>
                {language === 'hi' ? 'गोपनीयता नीति (Privacy)' : 'Privacy Policy'}
              </Link>

              {/* Dedicated Admin Portal Login Button */}
              <Box sx={{ pt: 1 }}>
                <Button
                  component={Link}
                  href="/admin/login"
                  variant="contained"
                  size="small"
                  startIcon={<AdminPanelSettingsIcon sx={{ fontSize: 16 }} />}
                  endIcon={<ArrowForwardIcon sx={{ fontSize: 14 }} />}
                  sx={{
                    backgroundColor: '#F2542D',
                    color: '#FFFDFB',
                    borderRadius: 9999,
                    fontWeight: 900,
                    fontSize: '0.78rem',
                    letterSpacing: '0.04em',
                    textTransform: 'uppercase',
                    py: 0.8,
                    px: 2.2,
                    boxShadow: '0 4px 14px rgba(242, 84, 45, 0.35)',
                    '&:hover': {
                      backgroundColor: '#D9431E',
                    },
                  }}
                >
                  {t.nav.adminLogin}
                </Button>
              </Box>
            </Box>
          </Grid>

          {/* Col 4: Contact & Guru Contact */}
          <Grid item xs={12} md={3}>
            <Typography variant="subtitle1" fontWeight={900} color="#FFFDFB" sx={{ mb: 2.5, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
              {language === 'hi' ? 'सीधा संपर्क' : 'Contact Acharya Ji'}
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.8 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2 }}>
                <PhoneIcon fontSize="small" sx={{ color: '#F2542D' }} />
                <Typography variant="body2" color="#FFFDFB" fontWeight={700}>
                  +91 94123 45678 / WhatsApp
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2 }}>
                <EmailIcon fontSize="small" sx={{ color: '#F2542D' }} />
                <Typography variant="body2" color="#FFFDFB" fontWeight={700}>
                  contact@sanskritstudy.com
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2 }}>
                <LocationOnIcon fontSize="small" sx={{ color: '#F2542D' }} />
                <Typography variant="body2" color="#FFFDFB" fontWeight={700}>
                  {t.contact.location}
                </Typography>
              </Box>
            </Box>

            <Box sx={{ mt: 3 }}>
              <Chip
                icon={<AutoStoriesIcon sx={{ fontSize: '1rem !important', color: '#2C221E !important' }} />}
                label={t.brand.qualification}
                sx={{
                  backgroundColor: '#F6E3D5',
                  color: '#2C221E',
                  fontWeight: 800,
                  fontSize: '0.75rem',
                  py: 0.5,
                  borderRadius: 9999,
                }}
              />
            </Box>
          </Grid>
        </Grid>

        <Divider sx={{ my: 4, borderColor: 'rgba(232, 213, 200, 0.2)' }} />

        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 2,
          }}
        >
          <Typography variant="caption" sx={{ color: '#D4C4BC', fontWeight: 600 }}>
            © {new Date().getFullYear()} {t.brand.name}. {language === 'hi' ? 'सर्वाधिकार सुरक्षित।' : 'All rights reserved.'} Guided by Acharya Girdhari Narayan Sahu.
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2.5, flexWrap: 'wrap' }}>
            <Link
              href="/terms"
              style={{
                textDecoration: 'none',
                color: '#D4C4BC',
                fontSize: '0.78rem',
                fontWeight: 600,
              }}
            >
              {language === 'hi' ? 'नियम एवं शर्तें' : 'Terms & Conditions'}
            </Link>
            <Typography variant="caption" sx={{ color: '#8A7A71' }}>•</Typography>
            <Link
              href="/privacy"
              style={{
                textDecoration: 'none',
                color: '#D4C4BC',
                fontSize: '0.78rem',
                fontWeight: 600,
              }}
            >
              {language === 'hi' ? 'गोपनीयता नीति' : 'Privacy Policy'}
            </Link>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};
