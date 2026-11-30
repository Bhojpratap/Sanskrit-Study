import React, { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Button,
  Chip,
  LinearProgress,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Grid,
  MenuItem,
  InputAdornment,
  useTheme,
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useLanguage } from '../../context/LanguageContext';
import { useCourses } from '../../context/CourseContext';
import { paletteTokens } from '../../theme';
import { notify } from '../../utils/notify';

export const StudentManagement: React.FC = () => {
  const { t, language } = useLanguage();
  const theme = useTheme();
  const { studentsList, addStudent, courses } = useCourses();

  const [searchTerm, setSearchTerm] = useState('');
  const [openAddModal, setOpenAddModal] = useState(false);

  const filteredStudents = studentsList.filter(
    (s) =>
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.batchName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formik = useFormik({
    initialValues: {
      name: '',
      email: '',
      phone: '',
      batchId: 'course-batch-2',
    },
    validationSchema: Yup.object({
      name: Yup.string().required(language === 'hi' ? 'नाम आवश्यक है' : 'Name is required'),
      email: Yup.string().email(language === 'hi' ? 'वैध ईमेल लिखें' : 'Valid email is required').required(),
      phone: Yup.string().required(language === 'hi' ? 'फोन आवश्यक है' : 'Phone is required'),
      batchId: Yup.string().required(),
    }),
    onSubmit: (values, { resetForm }) => {
      const selectedCourse = courses.find((c) => c.id === values.batchId);
      addStudent({
        name: values.name,
        email: values.email,
        phone: values.phone,
        batchName: selectedCourse ? (language === 'hi' ? selectedCourse.titleHi : selectedCourse.title) : 'Class 9th & 10th',
        batchId: values.batchId,
      });
      notify.success(language === 'hi' ? 'नया विद्यार्थी सफलतापूर्वक नामांकित हुआ!' : 'Student enrolled successfully!');
      resetForm();
      setOpenAddModal(false);
    },
  });

  return (
    <Box>
      {/* Top search & Add student action */}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', mb: 3, gap: 2 }}>
        <TextField
          size="small"
          placeholder={language === 'hi' ? 'विद्यार्थी नाम, ईमेल या बैच खोजें...' : 'Search student by name, email or batch...'}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          sx={{
            width: { xs: '100%', sm: 340 },
            backgroundColor: theme.palette.mode === 'light' ? paletteTokens.textLight : '#2A201B',
            borderRadius: '9999px',
            '& .MuiOutlinedInput-root': {
              borderRadius: '9999px',
            },
          }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon fontSize="small" sx={{ color: paletteTokens.coral }} />
              </InputAdornment>
            ),
          }}
        />

        <Button
          variant="contained"
          startIcon={<PersonAddIcon />}
          onClick={() => setOpenAddModal(true)}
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
          {t.admin.addStudent}
        </Button>
      </Box>

      {/* Students Data Table */}
      <TableContainer
        component={Paper}
        elevation={0}
        sx={{
          borderRadius: '24px',
          border: `1px solid ${paletteTokens.borderDivider}`,
          backgroundColor: theme.palette.mode === 'light' ? paletteTokens.textLight : '#2A201B',
          boxShadow: '0 4px 20px rgba(44, 34, 30, 0.04)',
          overflow: 'hidden',
        }}
      >
        <Table sx={{ minWidth: 650 }}>
          <TableHead sx={{ backgroundColor: theme.palette.mode === 'light' ? paletteTokens.bgSecondary : 'rgba(255,255,255,0.04)' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 800, color: paletteTokens.textPrimary, textTransform: 'uppercase', fontSize: '0.75rem' }}>
                {t.admin.studentName}
              </TableCell>
              <TableCell sx={{ fontWeight: 800, color: paletteTokens.textPrimary, textTransform: 'uppercase', fontSize: '0.75rem' }}>
                {t.admin.email}
              </TableCell>
              <TableCell sx={{ fontWeight: 800, color: paletteTokens.textPrimary, textTransform: 'uppercase', fontSize: '0.75rem' }}>
                {t.admin.batch}
              </TableCell>
              <TableCell sx={{ fontWeight: 800, color: paletteTokens.textPrimary, textTransform: 'uppercase', fontSize: '0.75rem' }}>
                {t.admin.progressCol}
              </TableCell>
              <TableCell sx={{ fontWeight: 800, color: paletteTokens.textPrimary, textTransform: 'uppercase', fontSize: '0.75rem' }}>
                {t.admin.statusCol}
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredStudents.map((std) => (
              <TableRow key={std.id} hover sx={{ '&:hover': { backgroundColor: 'rgba(242, 84, 45, 0.03)' } }}>
                <TableCell sx={{ fontWeight: 600 }}>
                  <Typography variant="body2" fontWeight={800}>
                    {std.name}
                  </Typography>
                  <Typography variant="caption" sx={{ color: paletteTokens.textMuted }}>
                    {std.phone}
                  </Typography>
                </TableCell>
                <TableCell sx={{ color: paletteTokens.textMuted, fontSize: '0.85rem' }}>{std.email}</TableCell>
                <TableCell>
                  <Chip
                    label={std.batchName}
                    size="small"
                    sx={{
                      fontWeight: 700,
                      backgroundColor: paletteTokens.bgSecondary,
                      color: paletteTokens.textPrimary,
                      borderRadius: 9999,
                      border: `1px solid ${paletteTokens.borderDivider}`,
                    }}
                  />
                </TableCell>
                <TableCell sx={{ width: 180 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <LinearProgress
                      variant="determinate"
                      value={std.progress}
                      sx={{
                        flexGrow: 1,
                        height: 7,
                        borderRadius: 9999,
                        backgroundColor: 'rgba(242, 84, 45, 0.15)',
                        '& .MuiLinearProgress-bar': {
                          backgroundColor: paletteTokens.coral,
                        },
                      }}
                    />
                    <Typography variant="caption" fontWeight={800} sx={{ color: paletteTokens.coral }}>
                      {std.progress}%
                    </Typography>
                  </Box>
                </TableCell>
                <TableCell>
                  <Chip
                    label={std.status === 'Active' ? t.admin.activeStatus : t.admin.pendingStatus}
                    size="small"
                    sx={{
                      fontWeight: 800,
                      fontSize: '0.7rem',
                      borderRadius: 9999,
                      backgroundColor: std.status === 'Active' ? 'rgba(22, 163, 74, 0.12)' : 'rgba(245, 158, 11, 0.12)',
                      color: std.status === 'Active' ? '#16A34A' : '#D97706',
                    }}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Add Student Modal */}
      <Dialog
        open={openAddModal}
        onClose={() => setOpenAddModal(false)}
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
          {t.admin.addStudent}
        </DialogTitle>
        <form onSubmit={formik.handleSubmit}>
          <DialogContent dividers sx={{ borderColor: paletteTokens.borderDivider }}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  id="name"
                  name="name"
                  label={t.admin.studentName}
                  value={formik.values.name}
                  onChange={formik.handleChange}
                  error={formik.touched.name && Boolean(formik.errors.name)}
                  helperText={formik.touched.name && formik.errors.name}
                  InputProps={{ sx: { borderRadius: '16px' } }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  id="email"
                  name="email"
                  label={t.admin.email}
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  error={formik.touched.email && Boolean(formik.errors.email)}
                  helperText={formik.touched.email && formik.errors.email}
                  InputProps={{ sx: { borderRadius: '16px' } }}
                />
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  id="phone"
                  name="phone"
                  label={language === 'hi' ? 'फोन / व्हाट्सएप' : 'Phone / WhatsApp'}
                  value={formik.values.phone}
                  onChange={formik.handleChange}
                  error={formik.touched.phone && Boolean(formik.errors.phone)}
                  helperText={formik.touched.phone && formik.errors.phone}
                  InputProps={{ sx: { borderRadius: '16px' } }}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  select
                  id="batchId"
                  name="batchId"
                  label={t.admin.batch}
                  value={formik.values.batchId}
                  onChange={formik.handleChange}
                  InputProps={{ sx: { borderRadius: '16px' } }}
                >
                  {courses.map((c) => (
                    <MenuItem key={c.id} value={c.id}>
                      {language === 'hi' ? c.titleHi : c.title} (₹{c.price})
                    </MenuItem>
                  ))}
                </TextField>
              </Grid>
            </Grid>
          </DialogContent>
          <DialogActions sx={{ p: 2.5, gap: 1 }}>
            <Button
              onClick={() => setOpenAddModal(false)}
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
              {language === 'hi' ? 'नामांकन जोड़ें' : 'Confirm Enrollment'}
            </Button>
          </DialogActions>
        </form>
      </Dialog>
    </Box>
  );
};
