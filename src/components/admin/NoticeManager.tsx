import React, { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  Grid,
  Button,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControlLabel,
  Checkbox,
  useTheme,
} from '@mui/material';
import CampaignIcon from '@mui/icons-material/Campaign';
import AddAlertIcon from '@mui/icons-material/AddAlert';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useLanguage } from '../../context/LanguageContext';
import { useCourses } from '../../context/CourseContext';
import { paletteTokens } from '../../theme';
import { notify } from '../../utils/notify';

export const NoticeManager: React.FC = () => {
  const { t, language } = useLanguage();
  const theme = useTheme();
  const { notices, addNotice } = useCourses();

  const [openModal, setOpenModal] = useState(false);

  const formik = useFormik({
    initialValues: {
      title: '',
      message: '',
      urgent: false,
    },
    validationSchema: Yup.object({
      title: Yup.string().required(language === 'hi' ? 'शीर्षक आवश्यक है' : 'Title is required'),
      message: Yup.string().required(language === 'hi' ? 'संदेश आवश्यक है' : 'Message is required'),
    }),
    onSubmit: (values, { resetForm }) => {
      addNotice({
        title: values.title,
        titleHi: values.title,
        message: values.message,
        messageHi: values.message,
        urgent: values.urgent,
      });
      notify.success(language === 'hi' ? 'सूचना सफलतापूर्वक प्रकाशित हुई!' : 'Announcement posted successfully!');
      resetForm();
      setOpenModal(false);
    },
  });

  return (
    <Box>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', mb: 3, gap: 2 }}>
        <Box>
          <Typography
            variant="h6"
            sx={{
              fontWeight: 900,
              color: theme.palette.mode === 'light' ? paletteTokens.textPrimary : paletteTokens.textLight,
              textTransform: 'uppercase',
              letterSpacing: '-0.01em',
            }}
          >
            {language === 'hi' ? 'सूचना पट्ट एवं विद्यार्थी अलर्ट' : 'Notice Board & Student Announcements'}
          </Typography>
          <Typography variant="body2" sx={{ color: paletteTokens.textMuted }}>
            {language === 'hi' ? 'सभी विद्यार्थियों के डैशबोर्ड पर सूचना प्रसारित करें' : 'Broadcast updates to student portals'}
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<AddAlertIcon />}
          onClick={() => setOpenModal(true)}
          sx={{
            fontWeight: 800,
            borderRadius: 9999,
            backgroundColor: paletteTokens.coral,
            color: paletteTokens.textLight,
            px: 3,
            '&:hover': {
              backgroundColor: '#D9431E',
              boxShadow: '0 6px 18px rgba(242, 84, 45, 0.35)',
            },
          }}
        >
          {t.admin.createNotice}
        </Button>
      </Box>

      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        {notices.map((n) => (
          <Paper
            key={n.id}
            elevation={0}
            sx={{
              p: 3,
              borderRadius: '20px',
              backgroundColor: theme.palette.mode === 'light' ? paletteTokens.textLight : '#2A201B',
              border: `1px solid ${paletteTokens.borderDivider}`,
              borderLeft: n.urgent ? `6px solid ${paletteTokens.coral}` : `6px solid ${paletteTokens.pink}`,
              boxShadow: '0 4px 16px rgba(44, 34, 30, 0.04)',
            }}
          >
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Typography variant="subtitle1" fontWeight={900}>
                  {language === 'hi' ? n.titleHi : n.title}
                </Typography>
                {n.urgent && (
                  <Chip
                    label={language === 'hi' ? 'अति महत्वपूर्ण' : 'Urgent'}
                    size="small"
                    sx={{
                      fontWeight: 800,
                      height: 22,
                      fontSize: '0.65rem',
                      borderRadius: 9999,
                      backgroundColor: 'rgba(242, 84, 45, 0.15)',
                      color: paletteTokens.coral,
                      border: `1px solid ${paletteTokens.coral}`,
                    }}
                  />
                )}
              </Box>
              <Typography variant="caption" sx={{ color: paletteTokens.textMuted, fontWeight: 700 }}>
                {n.date}
              </Typography>
            </Box>
            <Typography variant="body2" sx={{ color: paletteTokens.textMuted, lineHeight: 1.6 }}>
              {language === 'hi' ? n.messageHi : n.message}
            </Typography>
          </Paper>
        ))}
      </Box>

      {/* Post Notice Dialog */}
      <Dialog
        open={openModal}
        onClose={() => setOpenModal(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: '24px',
            p: 1,
            backgroundColor: theme.palette.mode === 'light' ? paletteTokens.textLight : '#2A201B',
            border: `1px solid ${paletteTokens.borderDivider}`,
          },
        }}
      >
        <DialogTitle sx={{ fontWeight: 900, textTransform: 'uppercase', letterSpacing: '-0.01em' }}>
          {t.admin.createNotice}
        </DialogTitle>
        <form onSubmit={formik.handleSubmit}>
          <DialogContent dividers sx={{ borderColor: paletteTokens.borderDivider }}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  id="title"
                  name="title"
                  label={language === 'hi' ? 'सूचना का शीर्षक' : 'Notice Title'}
                  value={formik.values.title}
                  onChange={formik.handleChange}
                  error={formik.touched.title && Boolean(formik.errors.title)}
                  helperText={formik.touched.title && formik.errors.title}
                  InputProps={{ sx: { borderRadius: '16px' } }}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  multiline
                  rows={3}
                  id="message"
                  name="message"
                  label={language === 'hi' ? 'विस्तृत संदेश' : 'Announcement Message'}
                  value={formik.values.message}
                  onChange={formik.handleChange}
                  error={formik.touched.message && Boolean(formik.errors.message)}
                  helperText={formik.touched.message && formik.errors.message}
                  InputProps={{ sx: { borderRadius: '16px' } }}
                />
              </Grid>
              <Grid item xs={12}>
                <FormControlLabel
                  control={
                    <Checkbox
                      checked={formik.values.urgent}
                      onChange={(e) => formik.setFieldValue('urgent', e.target.checked)}
                      sx={{ color: paletteTokens.coral, '&.Mui-checked': { color: paletteTokens.coral } }}
                    />
                  }
                  label={language === 'hi' ? 'अति महत्वपूर्ण अलर्ट के रूप में चिह्नित करें' : 'Mark as Urgent Announcement'}
                />
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions sx={{ p: 2.5, gap: 1 }}>
            <Button
              onClick={() => setOpenModal(false)}
              sx={{ borderRadius: 9999, color: paletteTokens.textMuted, fontWeight: 700 }}
            >
              {language === 'hi' ? 'रद्द करें' : 'Cancel'}
            </Button>
            <Button
              type="submit"
              variant="contained"
              sx={{
                fontWeight: 800,
                borderRadius: 9999,
                backgroundColor: paletteTokens.coral,
                color: paletteTokens.textLight,
                px: 3,
                '&:hover': { backgroundColor: '#D9431E' },
              }}
            >
              {language === 'hi' ? 'प्रकाशित करें' : 'Publish Notice'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
};
