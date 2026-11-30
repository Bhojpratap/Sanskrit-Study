import React from 'react';
import Link from 'next/link';
import Head from 'next/head';
import {
  Box,
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  MenuItem,
  useTheme,
} from '@mui/material';
import HowToRegIcon from '@mui/icons-material/HowToReg';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useLanguage } from '../context/LanguageContext';
import { useThemeMode } from '../context/ThemeModeContext';
import { useAuth } from '../context/AuthContext';
import { paletteTokens } from '../theme';
import { notify } from '../utils/notify';

export default function RegisterPage() {
  const { t, language } = useLanguage();
  const { mode } = useThemeMode();
  const theme = useTheme();
  const { loginAsStudent } = useAuth();

  const formik = useFormik({
    initialValues: {
      name: '',
      email: '',
      phone: '',
      grade: 'Class 10th',
      password: '',
    },
    validationSchema: Yup.object({
      name: Yup.string().required(language === 'hi' ? 'पूरा नाम लिखें' : 'Full name is required'),
      email: Yup.string().email().required(language === 'hi' ? 'ईमेल आवश्यक है' : 'Email is required'),
      phone: Yup.string().required(language === 'hi' ? 'फोन आवश्यक है' : 'Phone is required'),
      password: Yup.string().min(6).required(language === 'hi' ? 'कम से कम ६ अक्षर' : 'At least 6 chars'),
    }),
    onSubmit: (values) => {
      loginAsStudent(values.email);
      notify.success(
        language === 'hi'
          ? 'आपका खाता सफलतापूर्वक निर्मित हुआ! संस्कृत स्टडी में स्वागत है।'
          : 'Registration successful! Welcome to Sanskrit Study.'
      );
    },
  });

  const gradeOptions = [
    { value: 'Class 6th', label: language === 'hi' ? 'कक्षा ६ठी (Class 6th)' : 'Class 6th' },
    { value: 'Class 7th', label: language === 'hi' ? 'कक्षा ७वीं (Class 7th)' : 'Class 7th' },
    { value: 'Class 8th', label: language === 'hi' ? 'कक्षा ८वीं (Class 8th)' : 'Class 8th' },
    { value: 'Class 9th', label: language === 'hi' ? 'कक्षा ९वीं (Class 9th)' : 'Class 9th' },
    { value: 'Class 10th', label: language === 'hi' ? 'कक्षा १०वीं (Class 10th Board)' : 'Class 10th Board' },
    { value: 'Other / 1-on-1', label: language === 'hi' ? 'अन्य / १-ऑन-१ मेंटरशिप' : 'Other / 1-on-1 Learner' },
  ];

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        py: 6,
        px: 2,
        backgroundColor: theme.palette.background.default,
        background:
          mode === 'light'
            ? `radial-gradient(ellipse 70% 50% at 50% 0%, rgba(242, 84, 45, 0.08), transparent 70%), ${paletteTokens.bgPrimary}`
            : `radial-gradient(ellipse 70% 50% at 50% 0%, rgba(242, 84, 45, 0.15), transparent 70%), #1C1512`,
      }}
    >
      <Head>
        <title>{t.auth.registerTitle} | {t.brand.name}</title>
      </Head>

      <Container maxWidth="sm">
        <Box sx={{ mb: 3, textAlign: 'center' }}>
          <Button
            component={Link}
            href="/"
            startIcon={<ArrowBackIcon />}
            size="small"
            sx={{
              color: paletteTokens.textMuted,
              mb: 2,
              borderRadius: 9999,
              textTransform: 'none',
              fontWeight: 700,
              '&:hover': { color: paletteTokens.coral, backgroundColor: 'rgba(242, 84, 45, 0.06)' },
            }}
          >
            {language === 'hi' ? ' मुख्य पृष्ठ पर वापस' : ' Back to Website'}
          </Button>

          <Box
            sx={{
              width: 54,
              height: 54,
              borderRadius: '50%',
              backgroundColor: paletteTokens.coral,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: paletteTokens.textLight,
              fontWeight: 900,
              fontSize: '1.4rem',
              mx: 'auto',
              mb: 1.5,
              boxShadow: '0 8px 24px rgba(242, 84, 45, 0.35)',
            }}
          >
            ✳
          </Box>
          <Typography
            variant="h5"
            sx={{
              fontWeight: 900,
              color: mode === 'light' ? paletteTokens.textPrimary : paletteTokens.textLight,
              letterSpacing: '-0.02em',
              textTransform: 'uppercase',
            }}
            gutterBottom
          >
            {t.auth.registerTitle}
          </Typography>
          <Typography variant="body2" sx={{ color: paletteTokens.textMuted }}>
            {t.auth.registerSubtitle}
          </Typography>
        </Box>

        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, sm: 4.5 },
            borderRadius: '24px',
            border: '1px solid',
            borderColor: paletteTokens.borderDivider,
            backgroundColor: mode === 'light' ? paletteTokens.textLight : '#2A201B',
            boxShadow: '0 12px 36px rgba(44, 34, 30, 0.06)',
          }}
        >
          <form onSubmit={formik.handleSubmit}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
              <TextField
                fullWidth
                id="name"
                name="name"
                label={t.auth.fullName}
                placeholder="Aarav Sharma"
                value={formik.values.name}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.name && Boolean(formik.errors.name)}
                helperText={formik.touched.name && formik.errors.name}
                InputProps={{ sx: { borderRadius: '16px' } }}
              />

              <TextField
                fullWidth
                id="email"
                name="email"
                label={t.auth.emailLabel}
                placeholder="student@example.com"
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.email && Boolean(formik.errors.email)}
                helperText={formik.touched.email && formik.errors.email}
                InputProps={{ sx: { borderRadius: '16px' } }}
              />

              <TextField
                fullWidth
                id="phone"
                name="phone"
                label={t.auth.phoneLabel}
                placeholder="+91 98765 43210"
                value={formik.values.phone}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.phone && Boolean(formik.errors.phone)}
                helperText={formik.touched.phone && formik.errors.phone}
                InputProps={{ sx: { borderRadius: '16px' } }}
              />

              <TextField
                select
                fullWidth
                id="grade"
                name="grade"
                label={language === 'hi' ? 'कक्षा / स्तर चुनें' : 'Select Class / Grade Level'}
                value={formik.values.grade}
                onChange={formik.handleChange}
                InputProps={{ sx: { borderRadius: '16px' } }}
              >
                {gradeOptions.map((option) => (
                  <MenuItem key={option.value} value={option.value}>
                    {option.label}
                  </MenuItem>
                ))}
              </TextField>

              <TextField
                fullWidth
                type="password"
                id="password"
                name="password"
                label={t.auth.passwordLabel}
                value={formik.values.password}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.password && Boolean(formik.errors.password)}
                helperText={formik.touched.password && formik.errors.password}
                InputProps={{ sx: { borderRadius: '16px' } }}
              />

              <Button
                type="submit"
                variant="contained"
                size="large"
                startIcon={<HowToRegIcon />}
                sx={{
                  py: 1.4,
                  fontWeight: 800,
                  borderRadius: 9999,
                  backgroundColor: paletteTokens.coral,
                  color: paletteTokens.textLight,
                  '&:hover': {
                    backgroundColor: '#D9431E',
                    boxShadow: '0 8px 24px rgba(242, 84, 45, 0.35)',
                  },
                }}
              >
                {t.auth.createAccountBtn}
              </Button>
            </Box>
          </form>

          <Box sx={{ mt: 3, textAlign: 'center' }}>
            <Typography variant="body2" sx={{ color: paletteTokens.textMuted }}>
              {t.auth.alreadyHaveAccount}{' '}
              <Link
                href="/login"
                style={{
                  color: paletteTokens.coral,
                  fontWeight: 800,
                  textDecoration: 'none',
                }}
              >
                {t.auth.loginHere}
              </Link>
            </Typography>
          </Box>
        </Paper>
      </Container>
    </Box>
  );
}
