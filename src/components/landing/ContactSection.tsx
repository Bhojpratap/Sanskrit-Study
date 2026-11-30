import React from 'react';
import {
  Box,
  Container,
  Grid,
  Typography,
  TextField,
  Button,
  MenuItem,
  Paper,
  useTheme,
  CircularProgress,
} from '@mui/material';
import SendIcon from '@mui/icons-material/Send';
import PhoneIcon from '@mui/icons-material/Phone';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import EmailIcon from '@mui/icons-material/Email';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useLanguage } from '../../context/LanguageContext';
import { useThemeMode } from '../../context/ThemeModeContext';
import { notify } from '../../utils/notify';

export const ContactSection: React.FC = () => {
  const { t, language } = useLanguage();
  const { mode } = useThemeMode();
  const theme = useTheme();

  const validationSchema = Yup.object({
    fullName: Yup.string()
      .min(2, language === 'hi' ? 'कृपया कम से कम २ अक्षर दर्ज करें' : 'Name must be at least 2 characters')
      .required(language === 'hi' ? 'नाम आवश्यक है' : 'Full name is required'),
    phone: Yup.string()
      .matches(/^[0-9+ -]{10,14}$/, language === 'hi' ? 'वैध फोन नंबर दर्ज करें' : 'Enter a valid phone number')
      .required(language === 'hi' ? 'फोन नंबर आवश्यक है' : 'Phone number is required'),
    email: Yup.string()
      .email(language === 'hi' ? 'वैध ईमेल आईडी दर्ज करें' : 'Enter a valid email')
      .required(language === 'hi' ? 'ईमेल आवश्यक है' : 'Email is required'),
    batch: Yup.string().required(language === 'hi' ? 'बैच चुनें' : 'Please select a batch'),
    message: Yup.string().min(5, language === 'hi' ? 'कम से कम ५ अक्षर लिखें' : 'Please enter at least 5 characters'),
  });

  const formik = useFormik({
    initialValues: {
      fullName: '',
      phone: '',
      email: '',
      batch: 'batch_9_10',
      message: '',
    },
    validationSchema,
    onSubmit: (values, { resetForm, setSubmitting }) => {
      setTimeout(() => {
        setSubmitting(false);
        notify.success(t.contact.successMsg);
        resetForm();
      }, 1000);
    },
  });

  const batchOptions = [
    { value: 'batch_6_8', label: t.batches.batch1.title },
    { value: 'batch_9_10', label: t.batches.batch2.title },
    { value: 'batch_1_on_1', label: t.batches.batch3.title },
  ];

  return (
    <Box
      id="contact"
      sx={{
        py: { xs: 8, md: 12 },
        backgroundColor: '#FDF7F0', // Primary Page Background: Warm Alabaster
        position: 'relative',
      }}
    >
      <Container maxWidth="xl">
        <Grid container spacing={{ xs: 5, md: 8 }} alignItems="stretch">
          {/* Left Info Column */}
          <Grid item xs={12} md={5}>
            <Box sx={{ pr: { md: 2 } }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                <Typography sx={{ color: '#F2542D', fontSize: '1.2rem' }}>✦</Typography>
                <Typography
                  component="span"
                  sx={{
                    fontFamily: '"Caveat", cursive',
                    fontSize: '1.8rem',
                    color: '#F68CB4', // Bubblegum Pink accent
                    fontWeight: 700,
                  }}
                >
                  {language === 'hi' ? 'सीधा संपर्क सूत्र ~' : 'Direct Counseling ~'}
                </Typography>
              </Box>

              <Typography
                variant="h2"
                sx={{
                  fontSize: { xs: '2.2rem', sm: '2.8rem', md: '3.4rem' },
                  fontWeight: 900,
                  letterSpacing: '-0.03em',
                  color: '#2C221E', // Deep Espresso Charcoal
                  textTransform: 'uppercase',
                  mb: 2,
                }}
              >
                {t.contact.title}
              </Typography>
              <Typography variant="body1" sx={{ color: '#6B5B53', mb: 4, lineHeight: 1.7, fontSize: '1.05rem' }}>
                {t.contact.subtitle}
              </Typography>

              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                <Paper
                  variant="outlined"
                  sx={{
                    p: 2.5,
                    borderRadius: '24px', // border-radius: 20px to 24px
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                    borderColor: '#E8D5C8',
                    backgroundColor: '#F6E3D5', // Secondary Surface: Warm Sand
                  }}
                >
                  <Box
                    sx={{
                      width: 52,
                      height: 52,
                      borderRadius: '16px',
                      backgroundColor: '#F2542D',
                      color: '#FFFDFB',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <WhatsAppIcon />
                  </Box>
                  <Box>
                    <Typography variant="caption" sx={{ color: '#6B5B53', fontWeight: 700 }}>
                      {t.contact.callDirect}
                    </Typography>
                    <Typography variant="subtitle1" fontWeight={900} color="#2C221E">
                      +91 94123 45678
                    </Typography>
                  </Box>
                </Paper>

                <Paper
                  variant="outlined"
                  sx={{
                    p: 2.5,
                    borderRadius: '24px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                    borderColor: '#E8D5C8',
                    backgroundColor: '#F6E3D5',
                  }}
                >
                  <Box
                    sx={{
                      width: 52,
                      height: 52,
                      borderRadius: '16px',
                      backgroundColor: '#F68CB4',
                      color: '#2C221E',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <EmailIcon />
                  </Box>
                  <Box>
                    <Typography variant="caption" sx={{ color: '#6B5B53', fontWeight: 700 }}>
                      {t.contact.emailDirect}
                    </Typography>
                    <Typography variant="subtitle1" fontWeight={900} color="#2C221E">
                      acharya.girdhari@sanskritstudy.com
                    </Typography>
                  </Box>
                </Paper>

                <Paper
                  variant="outlined"
                  sx={{
                    p: 2.5,
                    borderRadius: '24px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 2,
                    borderColor: '#E8D5C8',
                    backgroundColor: '#F6E3D5',
                  }}
                >
                  <Box
                    sx={{
                      width: 52,
                      height: 52,
                      borderRadius: '16px',
                      backgroundColor: '#F6B882',
                      color: '#2C221E',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <LocationOnIcon />
                  </Box>
                  <Box>
                    <Typography variant="caption" sx={{ color: '#6B5B53', fontWeight: 700 }}>
                      {language === 'hi' ? 'कक्षा माध्यम' : 'Learning Mode'}
                    </Typography>
                    <Typography variant="subtitle1" fontWeight={900} color="#2C221E">
                      {t.contact.location}
                    </Typography>
                  </Box>
                </Paper>
              </Box>
            </Box>
          </Grid>

          {/* Right Form Column: Crisp #FFFDFB Card */}
          <Grid item xs={12} md={7}>
            <Paper
              elevation={4}
              sx={{
                p: { xs: 3, sm: 5 },
                borderRadius: '24px', // border-radius: 20px to 24px
                border: '1px solid #E8D5C8',
                backgroundColor: '#FFFDFB', // Crisp Off-White Inner Card
                boxShadow: '0 16px 36px rgba(44, 34, 30, 0.08)',
              }}
            >
              <Typography variant="h5" fontWeight={900} color="#2C221E" gutterBottom sx={{ letterSpacing: '-0.02em' }}>
                {language === 'hi' ? 'सत्र में प्रवेश हेतु पूछताछ फॉर्म' : 'Quick Inquiry & Demo Booking'}
              </Typography>
              <Typography variant="body2" sx={{ color: '#6B5B53', mb: 4, fontWeight: 500 }}>
                {language === 'hi'
                  ? 'अपना विवरण भरें, आचार्य जी या हमारी टीम २४ घंटे में आपसे संपर्क करेगी।'
                  : 'Fill in your details below and Acharya Ji will schedule your trial session.'}
              </Typography>

              <form onSubmit={formik.handleSubmit}>
                <Grid container spacing={2.5}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      id="fullName"
                      name="fullName"
                      label={t.contact.nameLabel}
                      value={formik.values.fullName}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={formik.touched.fullName && Boolean(formik.errors.fullName)}
                      helperText={formik.touched.fullName && formik.errors.fullName}
                    />
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      id="phone"
                      name="phone"
                      label={t.contact.phoneLabel}
                      placeholder="+91 98765 43210"
                      value={formik.values.phone}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={formik.touched.phone && Boolean(formik.errors.phone)}
                      helperText={formik.touched.phone && formik.errors.phone}
                    />
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      id="email"
                      name="email"
                      label={t.contact.emailLabel}
                      value={formik.values.email}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={formik.touched.email && Boolean(formik.errors.email)}
                      helperText={formik.touched.email && formik.errors.email}
                    />
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      select
                      id="batch"
                      name="batch"
                      label={t.contact.batchSelectLabel}
                      value={formik.values.batch}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={formik.touched.batch && Boolean(formik.errors.batch)}
                      helperText={formik.touched.batch && formik.errors.batch}
                    >
                      {batchOptions.map((opt) => (
                        <MenuItem key={opt.value} value={opt.value}>
                          {opt.label}
                        </MenuItem>
                      ))}
                    </TextField>
                  </Grid>

                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      multiline
                      rows={3}
                      id="message"
                      name="message"
                      label={t.contact.messageLabel}
                      placeholder={language === 'hi' ? 'उदा. मुझे कक्षा ९वीं संधि में समस्या है...' : 'e.g., Interested in Board exam preparation...'}
                      value={formik.values.message}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={formik.touched.message && Boolean(formik.errors.message)}
                      helperText={formik.touched.message && formik.errors.message}
                    />
                  </Grid>

                  <Grid item xs={12}>
                    {/* Primary Pill Button in Vibrant Tangerine (#F2542D) */}
                    <Button
                      type="submit"
                      variant="contained"
                      size="large"
                      fullWidth
                      disabled={formik.isSubmitting}
                      endIcon={formik.isSubmitting ? <CircularProgress size={20} color="inherit" /> : <ArrowForwardIcon sx={{ fontSize: 18 }} />}
                      sx={{
                        backgroundColor: '#F2542D',
                        color: '#FFFDFB',
                        py: 1.6,
                        fontWeight: 900,
                        fontSize: '0.92rem',
                        letterSpacing: '0.04em',
                        borderRadius: 9999,
                        boxShadow: '0 8px 24px rgba(242, 84, 45, 0.35)',
                        '&:hover': {
                          backgroundColor: '#D9431E',
                        },
                      }}
                    >
                      {formik.isSubmitting ? (language === 'hi' ? 'भेजा जा रहा है...' : 'Sending...') : t.contact.submitBtn}
                    </Button>
                  </Grid>
                </Grid>
              </form>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
};
