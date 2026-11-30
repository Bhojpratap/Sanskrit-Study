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
  Divider,
  Chip,
  useTheme,
} from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';
import LockOpenIcon from '@mui/icons-material/LockOpen';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useLanguage } from '../context/LanguageContext';
import { useThemeMode } from '../context/ThemeModeContext';
import { useAuth } from '../context/AuthContext';
import { paletteTokens } from '../theme';
import { notify } from '../utils/notify';

export default function StudentLoginPage() {
  const { t, language } = useLanguage();
  const { mode } = useThemeMode();
  const theme = useTheme();
  const { loginAsStudent } = useAuth();

  const formik = useFormik({
    initialValues: {
      email: 'student@sanskritstudy.com',
      password: 'password123',
    },
    validationSchema: Yup.object({
      email: Yup.string()
        .email(language === 'hi' ? 'वैध ईमेल आईडी दर्ज करें' : 'Enter a valid email')
        .required(language === 'hi' ? 'ईमेल आवश्यक है' : 'Email is required'),
      password: Yup.string()
        .min(6, language === 'hi' ? 'कम से कम ६ अक्षर होने चाहिए' : 'Must be at least 6 characters')
        .required(language === 'hi' ? 'पासवर्ड आवश्यक है' : 'Password is required'),
    }),
    onSubmit: (values) => {
      loginAsStudent(values.email);
      notify.success(
        language === 'hi'
          ? 'नमस्ते! विद्यार्थी पोर्टल में आपका स्वागत है।'
          : 'Welcome back to your Sanskrit Portal!'
      );
    },
  });

  const handleDemoStudent = () => {
    formik.setValues({
      email: 'student@sanskritstudy.com',
      password: 'studentpassword',
    });
    loginAsStudent('student@sanskritstudy.com');
    notify.success(
      language === 'hi' ? 'डेमो विद्यार्थी के रूप में लॉगिन सफल!' : 'Demo student logged in successfully!'
    );
  };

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
        <title>{t.auth.studentLoginTitle} | {t.brand.name}</title>
      </Head>

      <Container maxWidth="xs">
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
            {t.auth.studentLoginTitle}
          </Typography>
          <Typography variant="body2" sx={{ color: paletteTokens.textMuted }}>
            {t.auth.studentLoginSubtitle}
          </Typography>
        </Box>

        <Paper
          elevation={0}
          sx={{
            p: { xs: 3, sm: 4 },
            borderRadius: '24px',
            border: '1px solid',
            borderColor: paletteTokens.borderDivider,
            backgroundColor: mode === 'light' ? paletteTokens.textLight : '#2A201B',
            boxShadow: '0 12px 36px rgba(44, 34, 30, 0.06)',
          }}
        >
          {/* Quick Demo Fill Button */}
          <Button
            fullWidth
            variant="outlined"
            onClick={handleDemoStudent}
            startIcon={<SchoolIcon sx={{ color: paletteTokens.coral }} />}
            sx={{
              mb: 3,
              py: 1.3,
              fontWeight: 800,
              borderRadius: 9999,
              borderColor: paletteTokens.coral,
              color: paletteTokens.coral,
              backgroundColor: 'rgba(242, 84, 45, 0.04)',
              '&:hover': {
                backgroundColor: 'rgba(242, 84, 45, 0.1)',
                borderColor: paletteTokens.coral,
              },
            }}
          >
            {t.auth.demoStudentBtn}
          </Button>

          <Divider sx={{ mb: 3, borderColor: paletteTokens.borderDivider }}>
            <Chip
              label={language === 'hi' ? 'अथवा क्रेडेंशियल्स दर्ज करें' : 'OR SIGN IN WITH DETAILS'}
              size="small"
              sx={{
                fontSize: '0.68rem',
                fontWeight: 800,
                backgroundColor: paletteTokens.bgSecondary,
                color: paletteTokens.textPrimary,
                borderRadius: 9999,
              }}
            />
          </Divider>

          <form onSubmit={formik.handleSubmit}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
              <TextField
                fullWidth
                id="email"
                name="email"
                label={t.auth.emailLabel}
                value={formik.values.email}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.email && Boolean(formik.errors.email)}
                helperText={formik.touched.email && formik.errors.email}
                InputProps={{ sx: { borderRadius: '16px' } }}
              />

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
                startIcon={<LockOpenIcon />}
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
                {t.auth.loginBtn}
              </Button>
            </Box>
          </form>

          <Box sx={{ mt: 3, textAlign: 'center' }}>
            <Typography variant="body2" sx={{ color: paletteTokens.textMuted }}>
              {t.auth.dontHaveAccount}{' '}
              <Link
                href="/register"
                style={{
                  color: paletteTokens.coral,
                  fontWeight: 800,
                  textDecoration: 'none',
                }}
              >
                {t.auth.registerHere}
              </Link>
            </Typography>
          </Box>
        </Paper>

        {/* Switch to Admin Login */}
        <Box sx={{ mt: 3, textAlign: 'center' }}>
          <Button
            component={Link}
            href="/admin/login"
            size="small"
            startIcon={<AdminPanelSettingsIcon sx={{ color: paletteTokens.coral }} />}
            sx={{
              color: paletteTokens.textMuted,
              fontWeight: 700,
              borderRadius: 9999,
              textTransform: 'none',
              '&:hover': {
                color: paletteTokens.coral,
                backgroundColor: 'rgba(242, 84, 45, 0.05)',
              },
            }}
          >
            {t.auth.switchToAdmin}
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
