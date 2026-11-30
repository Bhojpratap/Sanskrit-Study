import React, { useState } from 'react';
import {
  Box,
  Grid,
  Paper,
  Typography,
  Button,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Chip,
  Divider,
  useTheme,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import AutoStoriesIcon from '@mui/icons-material/AutoStories';
import { useLanguage } from '../../context/LanguageContext';
import { useCourses } from '../../context/CourseContext';
import { CourseBatch } from '../../types';
import { paletteTokens } from '../../theme';
import { notify } from '../../utils/notify';

export const CourseManagement: React.FC = () => {
  const { language } = useLanguage();
  const theme = useTheme();
  const { courses, updateCourse } = useCourses();

  const [editingCourse, setEditingCourse] = useState<CourseBatch | null>(null);
  const [priceInput, setPriceInput] = useState<number>(0);
  const [timingInput, setTimingInput] = useState<string>('');

  const handleOpenEdit = (course: CourseBatch) => {
    setEditingCourse(course);
    setPriceInput(course.price);
    setTimingInput(course.batchTiming);
  };

  const handleSaveEdit = () => {
    if (!editingCourse) return;
    updateCourse(editingCourse.id, {
      price: Number(priceInput),
      batchTiming: timingInput,
      batchTimingHi: timingInput,
    });
    notify.success(language === 'hi' ? 'बैच विवरण सफलतापूर्वक अपडेट हुआ!' : 'Batch details updated successfully!');
    setEditingCourse(null);
  };

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 900,
            color: theme.palette.mode === 'light' ? paletteTokens.textPrimary : paletteTokens.textLight,
            textTransform: 'uppercase',
            letterSpacing: '-0.01em',
          }}
        >
          {language === 'hi' ? 'तीनों संस्कृत बैच प्रबंधन' : 'Manage 3 Sanskrit Batches'}
        </Typography>
        <Typography variant="body2" sx={{ color: paletteTokens.textMuted }}>
          {language === 'hi'
            ? 'शुल्क, समय-सारिणी एवं व्याख्यान संख्या संपादित करें।'
            : 'Update batch pricing, schedule, and lecture counts.'}
        </Typography>
      </Box>

      <Grid container spacing={3}>
        {courses.map((course) => (
          <Grid item xs={12} md={4} key={course.id}>
            <Paper
              elevation={0}
              sx={{
                p: 3.5,
                borderRadius: '24px',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                backgroundColor: theme.palette.mode === 'light' ? paletteTokens.textLight : '#2A201B',
                border: `1px solid ${paletteTokens.borderDivider}`,
                boxShadow: '0 4px 20px rgba(44, 34, 30, 0.04)',
                transition: 'all 0.2s ease',
                '&:hover': {
                  transform: 'translateY(-3px)',
                  boxShadow: '0 8px 24px rgba(44, 34, 30, 0.08)',
                },
              }}
            >
              <Chip
                label={course.batchCode}
                size="small"
                sx={{
                  alignSelf: 'flex-start',
                  mb: 2,
                  fontWeight: 800,
                  borderRadius: 9999,
                  backgroundColor: paletteTokens.bgSecondary,
                  color: paletteTokens.coral,
                  border: `1px solid ${paletteTokens.borderDivider}`,
                }}
              />

              <Typography variant="h6" fontWeight={900} gutterBottom sx={{ letterSpacing: '-0.01em' }}>
                {language === 'hi' ? course.titleHi : course.title}
              </Typography>

              <Typography variant="body2" sx={{ color: paletteTokens.textMuted, mb: 2.5, flexGrow: 1, lineHeight: 1.5 }}>
                {language === 'hi' ? course.subtitleHi : course.subtitle}
              </Typography>

              <Divider sx={{ my: 1.5, borderColor: paletteTokens.borderDivider }} />

              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="caption" sx={{ color: paletteTokens.textMuted, fontWeight: 600 }}>
                  {language === 'hi' ? 'वर्तमान शुल्क:' : 'Current Price:'}
                </Typography>
                <Typography variant="subtitle2" fontWeight={900} sx={{ color: paletteTokens.coral }}>
                  ₹{course.price}
                </Typography>
              </Box>

              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="caption" sx={{ color: paletteTokens.textMuted, fontWeight: 600 }}>
                  {language === 'hi' ? 'कुल लेक्चर्स:' : 'Total Lectures:'}
                </Typography>
                <Typography variant="caption" fontWeight={800}>
                  {course.totalLectures}
                </Typography>
              </Box>

              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="caption" sx={{ color: paletteTokens.textMuted, fontWeight: 600 }}>
                  {language === 'hi' ? 'बैच समय:' : 'Timing:'}
                </Typography>
                <Typography variant="caption" fontWeight={700}>
                  {language === 'hi' ? course.batchTimingHi : course.batchTiming}
                </Typography>
              </Box>

              <Button
                variant="outlined"
                startIcon={<EditIcon />}
                onClick={() => handleOpenEdit(course)}
                fullWidth
                sx={{
                  borderRadius: 9999,
                  fontWeight: 800,
                  borderColor: paletteTokens.coral,
                  color: paletteTokens.coral,
                  '&:hover': {
                    borderColor: paletteTokens.coral,
                    backgroundColor: 'rgba(242, 84, 45, 0.08)',
                  },
                }}
              >
                {language === 'hi' ? 'बैच संपादित करें' : 'Edit Batch'}
              </Button>
            </Paper>
          </Grid>
        ))}
      </Grid>

      {/* Edit Batch Modal */}
      <Dialog
        open={!!editingCourse}
        onClose={() => setEditingCourse(null)}
        maxWidth="xs"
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
          {language === 'hi' ? 'बैच विवरण संपादन' : 'Edit Batch Details'}
        </DialogTitle>
        <DialogContent dividers sx={{ borderColor: paletteTokens.borderDivider }}>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, pt: 1 }}>
            <Typography variant="subtitle2" fontWeight={800} sx={{ color: paletteTokens.coral }}>
              {editingCourse && (language === 'hi' ? editingCourse.titleHi : editingCourse.title)}
            </Typography>

            <TextField
              fullWidth
              label={language === 'hi' ? 'शुल्क (₹)' : 'Price (INR)'}
              type="number"
              value={priceInput}
              onChange={(e) => setPriceInput(Number(e.target.value))}
              InputProps={{ sx: { borderRadius: '16px' } }}
            />

            <TextField
              fullWidth
              label={language === 'hi' ? 'बैच समय-सारिणी' : 'Batch Schedule / Timing'}
              value={timingInput}
              onChange={(e) => setTimingInput(e.target.value)}
              InputProps={{ sx: { borderRadius: '16px' } }}
            />
          </Box>
        </DialogContent>
        <DialogActions sx={{ p: 2.5, gap: 1 }}>
          <Button
            onClick={() => setEditingCourse(null)}
            sx={{ borderRadius: 9999, color: paletteTokens.textMuted, fontWeight: 700 }}
          >
            {language === 'hi' ? 'रद्द करें' : 'Cancel'}
          </Button>
          <Button
            variant="contained"
            onClick={handleSaveEdit}
            sx={{
              fontWeight: 800,
              borderRadius: 9999,
              backgroundColor: paletteTokens.coral,
              color: paletteTokens.textLight,
              px: 3,
              '&:hover': { backgroundColor: '#D9431E' },
            }}
          >
            {language === 'hi' ? 'सहेजें (Save Changes)' : 'Save Changes'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};
