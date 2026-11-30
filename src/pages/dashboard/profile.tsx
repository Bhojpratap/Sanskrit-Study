import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import {
  Box,
  Grid,
  Paper,
  Typography,
  Avatar,
  TextField,
  Button,
  Chip,
  Divider,
  useTheme,
} from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import BadgeIcon from '@mui/icons-material/Badge';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { DashboardLayout } from '../../components/dashboard/DashboardLayout';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import { paletteTokens } from '../../theme';
import { notify } from '../../utils/notify';

export default function StudentProfilePage() {
  const { t, language } = useLanguage();
  const theme = useTheme();
  const { user, updateUserProfile } = useAuth();

  const formik = useFormik({
    initialValues: {
      name: user?.name || 'Aarav Sharma',
      email: user?.email || 'student@sanskritstudy.com',
      phone: user?.phone || '+91 98765 43210',
      gradeOrClass: user?.gradeOrClass || 'Class 10th (CBSE)',
    },
    enableReinitialize: true,
    validationSchema: Yup.object({
      name: Yup.string().required(),
      email: Yup.string().email().required(),
      phone: Yup.string().required(),
    }),
    onSubmit: (values) => {
      updateUserProfile(values);
      notify.success(language === 'hi' ? 'प्रोफ़ाइल विवरण सफलतापूर्वक अपडेट हुआ!' : 'Profile details saved successfully!');
    },
  });

  return (
    <DashboardLayout title={language === 'hi' ? 'विद्यार्थी प्रोफ़ाइल' : 'Student Profile'}>
      <Head>
        <title>{language === 'hi' ? 'मेरी प्रोफ़ाइल' : 'My Profile'} | {t.brand.name}</title>
      </Head>

      <Grid container spacing={3.5}>
        {/* Left Column: Avatar & Certificate Status */}
        <Grid item xs={12} md={4}>
          <Paper
            elevation={0}
            sx={{
              p: 3.5,
              borderRadius: '24px',
              textAlign: 'center',
              backgroundColor: theme.palette.mode === 'light' ? paletteTokens.textLight : '#2A201B',
              border: `1px solid ${paletteTokens.borderDivider}`,
              boxShadow: '0 4px 20px rgba(44, 34, 30, 0.04)',
            }}
          >
            <Avatar
              src={user?.avatar}
              alt={user?.name || 'Student'}
              sx={{
                width: 96,
                height: 96,
                mx: 'auto',
                mb: 2,
                border: `3px solid ${paletteTokens.coral}`,
                fontSize: '2.2rem',
                fontWeight: 900,
                bgcolor: paletteTokens.coral,
                color: paletteTokens.textLight,
              }}
            >
              {user?.name ? user.name[0] : 'S'}
            </Avatar>

            <Typography variant="h6" fontWeight={900} gutterBottom sx={{ letterSpacing: '-0.01em' }}>
              {user?.name || 'Aarav Sharma'}
            </Typography>

            <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, mb: 2, flexWrap: 'wrap' }}>
              <Chip
                label={user?.gradeOrClass || 'Class 10th'}
                size="small"
                sx={{
                  fontWeight: 800,
                  borderRadius: 9999,
                  backgroundColor: paletteTokens.bgSecondary,
                  color: paletteTokens.coral,
                  border: `1px solid ${paletteTokens.borderDivider}`,
                }}
              />
              <Chip
                size="small"
                icon={<Box sx={{ width: 6, height: 6, borderRadius: '50%', backgroundColor: '#16A34A', ml: '8px !important' }} />}
                label={language === 'hi' ? 'सत्यापित विद्यार्थी खाता' : 'Verified Student Account'}
                sx={{
                  fontWeight: 800,
                  fontSize: '0.72rem',
                  borderRadius: 9999,
                  backgroundColor: 'rgba(22, 163, 74, 0.12)',
                  color: '#16A34A',
                  border: '1px solid rgba(22, 163, 74, 0.25)',
                }}
              />
            </Box>

            <Typography variant="body2" sx={{ color: paletteTokens.textMuted, mb: 3 }}>
              {user?.email}
            </Typography>

            <Divider sx={{ mb: 3, borderColor: paletteTokens.borderDivider }} />

            {/* Certificate Badge */}
            <Box
              sx={{
                p: 2.5,
                borderRadius: '20px',
                backgroundColor: paletteTokens.bgSecondary,
                border: `1px solid ${paletteTokens.borderDivider}`,
              }}
            >
              <WorkspacePremiumIcon sx={{ color: paletteTokens.coral, fontSize: 36, mb: 0.5 }} />
              <Typography variant="subtitle2" fontWeight={800} sx={{ color: paletteTokens.textPrimary }}>
                {language === 'hi' ? 'संस्कृत प्रवीण प्रमाण-पत्र' : 'Sanskrit Praveen Certificate'}
              </Typography>
              <Typography variant="caption" sx={{ color: paletteTokens.textMuted, display: 'block', mt: 0.5, lineHeight: 1.5 }}>
                {language === 'hi'
                  ? '८०% से अधिक कोर्स पूर्ण करने पर आचार्य जी द्वारा हस्ताक्षरित ई-सर्टिफिकेट प्राप्त होगा।'
                  : 'Eligible upon completing 80% syllabus with Acharya Ji verification.'}
              </Typography>
            </Box>

            {/* Official Student ID Card Quick Access */}
            <Box
              sx={{
                mt: 2.5,
                p: 2,
                borderRadius: '20px',
                backgroundColor: '#FDF4ED',
                border: '1px solid #E8D5C8',
                textAlign: 'center',
              }}
            >
              <Typography variant="subtitle2" fontWeight={800} sx={{ color: '#2C221E', mb: 0.5 }}>
                {language === 'hi' ? 'आधिकारिक विद्यार्थी पहचान पत्र' : 'Official Student ID Card'}
              </Typography>
              <Typography variant="caption" sx={{ color: '#6B5B53', display: 'block', mb: 1.5, fontSize: '0.74rem' }}>
                {language === 'hi' ? 'डिजिटल आईडी कार्ड देखें, डाउनलोड करें अथवा प्रिंट करें।' : 'View, download, or print your official student ID card.'}
              </Typography>
              <Button
                component={Link}
                href="/dashboard/id-card"
                variant="contained"
                size="small"
                fullWidth
                startIcon={<BadgeIcon />}
                sx={{
                  borderRadius: 9999,
                  fontWeight: 900,
                  fontSize: '0.8rem',
                  py: 0.9,
                  backgroundColor: paletteTokens.coral,
                  color: '#FFFDFB',
                  boxShadow: '0 4px 12px rgba(242, 84, 45, 0.3)',
                  '&:hover': {
                    backgroundColor: '#D9431E',
                  },
                }}
              >
                {language === 'hi' ? 'पहचान पत्र देखें' : 'View ID Card'}
              </Button>
            </Box>
          </Paper>
        </Grid>

        {/* Right Column: Edit Profile Details Form */}
        <Grid item xs={12} md={8}>
          <Paper
            elevation={0}
            sx={{
              p: { xs: 3, sm: 4 },
              borderRadius: '24px',
              backgroundColor: theme.palette.mode === 'light' ? paletteTokens.textLight : '#2A201B',
              border: `1px solid ${paletteTokens.borderDivider}`,
              boxShadow: '0 4px 20px rgba(44, 34, 30, 0.04)',
            }}
          >
            <Typography variant="h6" fontWeight={900} sx={{ textTransform: 'uppercase', letterSpacing: '-0.01em' }} gutterBottom>
              {language === 'hi' ? 'व्यक्तिगत जानकारी संपादित करें' : 'Edit Account Details'}
            </Typography>
            <Typography variant="body2" sx={{ color: paletteTokens.textMuted, mb: 3.5 }}>
              {language === 'hi'
                ? 'यह जानकारी आपके प्रमाणपत्र और उपस्थिति रजिस्टर में उपयोग होगी।'
                : 'This information appears on your certificates and attendance logs.'}
            </Typography>

            <form onSubmit={formik.handleSubmit}>
              <Grid container spacing={2.5}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    id="name"
                    name="name"
                    label={t.auth.fullName}
                    value={formik.values.name}
                    onChange={formik.handleChange}
                    InputProps={{ sx: { borderRadius: '16px' } }}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    id="email"
                    name="email"
                    label={t.auth.emailLabel}
                    value={formik.values.email}
                    onChange={formik.handleChange}
                    InputProps={{ sx: { borderRadius: '16px' } }}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    id="phone"
                    name="phone"
                    label={t.auth.phoneLabel}
                    value={formik.values.phone}
                    onChange={formik.handleChange}
                    InputProps={{ sx: { borderRadius: '16px' } }}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    id="gradeOrClass"
                    name="gradeOrClass"
                    label={language === 'hi' ? 'कक्षा / स्तर' : 'Class / Grade'}
                    value={formik.values.gradeOrClass}
                    onChange={formik.handleChange}
                    InputProps={{ sx: { borderRadius: '16px' } }}
                  />
                </Grid>
                <Grid item xs={12}>
                  <Button
                    type="submit"
                    variant="contained"
                    startIcon={<SaveIcon />}
                    sx={{
                      py: 1.3,
                      px: 3.5,
                      fontWeight: 800,
                      borderRadius: 9999,
                      backgroundColor: paletteTokens.coral,
                      color: paletteTokens.textLight,
                      '&:hover': {
                        backgroundColor: '#D9431E',
                        boxShadow: '0 6px 18px rgba(242, 84, 45, 0.35)',
                      },
                    }}
                  >
                    {language === 'hi' ? 'परिवर्तन सहेजें' : 'Save Changes'}
                  </Button>
                </Grid>
              </Grid>
            </form>
          </Paper>
        </Grid>
      </Grid>
    </DashboardLayout>
  );
}
