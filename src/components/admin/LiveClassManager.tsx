import React, { useState } from 'react';
import Link from 'next/link';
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
  MenuItem,
  useTheme,
} from '@mui/material';
import VideoCameraFrontIcon from '@mui/icons-material/VideoCameraFront';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useLanguage } from '../../context/LanguageContext';
import { useCourses } from '../../context/CourseContext';
import { paletteTokens } from '../../theme';
import { notify } from '../../utils/notify';

export const LiveClassManager: React.FC = () => {
  const { t, language } = useLanguage();
  const theme = useTheme();
  const { liveClasses, scheduleLiveClass, courses } = useCourses();

  const [openModal, setOpenModal] = useState(false);

  const formik = useFormik({
    initialValues: {
      topic: '',
      courseBatchId: 'course-batch-2',
      date: 'Today',
      time: '07:00 PM - 08:00 PM IST',
      durationMinutes: 60,
    },
    validationSchema: Yup.object({
      topic: Yup.string().required(language === 'hi' ? 'विषय आवश्यक है' : 'Topic is required'),
      courseBatchId: Yup.string().required(),
      date: Yup.string().required(),
      time: Yup.string().required(),
    }),
    onSubmit: (values, { resetForm }) => {
      const targetCourse = courses.find((c) => c.id === values.courseBatchId);
      scheduleLiveClass({
        topic: values.topic,
        topicHi: values.topic,
        courseBatchId: values.courseBatchId,
        courseTitle: targetCourse?.title || 'Sanskrit Batch',
        courseTitleHi: targetCourse?.titleHi || 'संस्कृत बैच',
        instructorName: 'Acharya Girdhari Narayan Sahu',
        date: values.date,
        time: values.time,
        durationMinutes: values.durationMinutes,
        status: 'upcoming',
        meetingRoomId: 'room-' + Date.now(),
      });
      notify.success(language === 'hi' ? 'लाइव क्लास सफलतापूर्वक शेड्यूल हुई!' : 'Live class scheduled successfully!');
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
            {language === 'hi' ? 'लाइव क्लास शेड्यूलर एवं ब्रॉडकास्ट' : 'Live Class Scheduling & Broadcast'}
          </Typography>
          <Typography variant="body2" sx={{ color: paletteTokens.textMuted }}>
            {language === 'hi' ? 'कक्षाएं प्रारंभ करें या आगामी सत्र शेड्यूल करें' : 'Schedule upcoming live lectures or start immediate broadcast'}
          </Typography>
        </Box>

        <Button
          variant="contained"
          startIcon={<AddCircleIcon />}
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
          {t.admin.scheduleClass}
        </Button>
      </Box>

      {/* Grid of Live Classes */}
      <Grid container spacing={3}>
        {liveClasses.map((lc) => (
          <Grid item xs={12} md={6} key={lc.id}>
            <Paper
              elevation={0}
              sx={{
                p: 3.5,
                borderRadius: '24px',
                border: '1px solid',
                borderColor: lc.status === 'live' ? paletteTokens.coral : paletteTokens.borderDivider,
                backgroundColor: theme.palette.mode === 'light' ? paletteTokens.textLight : '#2A201B',
                boxShadow: '0 4px 20px rgba(44, 34, 30, 0.04)',
                position: 'relative',
              }}
            >
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Chip
                  icon={
                    lc.status === 'live' ? (
                      <FiberManualRecordIcon sx={{ fontSize: '0.8rem !important', color: '#fff !important' }} />
                    ) : (
                      <AccessTimeIcon sx={{ fontSize: '0.9rem !important' }} />
                    )
                  }
                  label={
                    lc.status === 'live'
                      ? language === 'hi'
                        ? 'लाइव जारी है'
                        : 'LIVE NOW'
                      : language === 'hi'
                      ? 'आगामी'
                      : 'Upcoming'
                  }
                  size="small"
                  sx={{
                    fontWeight: 800,
                    borderRadius: 9999,
                    backgroundColor: lc.status === 'live' ? paletteTokens.coral : paletteTokens.bgSecondary,
                    color: lc.status === 'live' ? paletteTokens.textLight : paletteTokens.textPrimary,
                    fontSize: '0.7rem',
                  }}
                />
                <Typography variant="caption" fontWeight={700} sx={{ color: paletteTokens.textMuted }}>
                  {lc.date} • {lc.time}
                </Typography>
              </Box>

              <Typography variant="h6" fontWeight={900} gutterBottom sx={{ letterSpacing: '-0.01em' }}>
                {language === 'hi' ? lc.topicHi : lc.topic}
              </Typography>

              <Typography variant="body2" sx={{ color: paletteTokens.coral, fontWeight: 800, mb: 3 }}>
                {language === 'hi' ? lc.courseTitleHi : lc.courseTitle}
              </Typography>

              <Box sx={{ display: 'flex', gap: 1.5 }}>
                <Button
                  component={Link}
                  href="/dashboard/live"
                  variant="contained"
                  startIcon={<VideoCameraFrontIcon />}
                  sx={{
                    fontWeight: 800,
                    borderRadius: 9999,
                    flexGrow: 1,
                    backgroundColor: lc.status === 'live' ? paletteTokens.coral : paletteTokens.textPrimary,
                    color: paletteTokens.textLight,
                    '&:hover': {
                      backgroundColor: lc.status === 'live' ? '#D9431E' : '#1C1512',
                      boxShadow: '0 6px 18px rgba(44, 34, 30, 0.25)',
                    },
                  }}
                >
                  {lc.status === 'live'
                    ? language === 'hi'
                      ? 'लाइव क्लास में प्रवेश करें (Enter Stream)'
                      : 'Join Stream'
                    : language === 'hi'
                    ? 'क्लास प्रारंभ करें (Start Class)'
                    : 'Start Class'}
                </Button>
              </Box>
            </Paper>
          </Grid>
        ))}
      </Grid>

      {/* Schedule Live Class Modal */}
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
          {t.admin.scheduleClass}
        </DialogTitle>
        <form onSubmit={formik.handleSubmit}>
          <DialogContent dividers sx={{ borderColor: paletteTokens.borderDivider }}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  id="topic"
                  name="topic"
                  label={language === 'hi' ? 'लाइव क्लास का विषय' : 'Topic / Chapter Title'}
                  value={formik.values.topic}
                  onChange={formik.handleChange}
                  error={formik.touched.topic && Boolean(formik.errors.topic)}
                  helperText={formik.touched.topic && formik.errors.topic}
                  InputProps={{ sx: { borderRadius: '16px' } }}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  select
                  id="courseBatchId"
                  name="courseBatchId"
                  label={t.admin.batch}
                  value={formik.values.courseBatchId}
                  onChange={formik.handleChange}
                  InputProps={{ sx: { borderRadius: '16px' } }}
                >
                  {courses.map((c) => (
                    <MenuItem key={c.id} value={c.id}>
                      {language === 'hi' ? c.titleHi : c.title}
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  id="date"
                  name="date"
                  label={language === 'hi' ? 'दिनांक (उदा. Today, 16 Nov)' : 'Date'}
                  value={formik.values.date}
                  onChange={formik.handleChange}
                  InputProps={{ sx: { borderRadius: '16px' } }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  id="time"
                  name="time"
                  label={language === 'hi' ? 'समय (उदा. 6:30 PM - 7:30 PM)' : 'Time Slot'}
                  value={formik.values.time}
                  onChange={formik.handleChange}
                  InputProps={{ sx: { borderRadius: '16px' } }}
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
              {language === 'hi' ? 'शेड्यूल सुनिश्चित करें' : 'Confirm Schedule'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
};
