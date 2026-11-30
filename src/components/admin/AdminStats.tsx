import React from 'react';
import { Box, Grid, Paper, Typography, useTheme } from '@mui/material';
import PeopleIcon from '@mui/icons-material/People';
import CurrencyRupeeIcon from '@mui/icons-material/CurrencyRupee';
import LiveTvIcon from '@mui/icons-material/LiveTv';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import { useLanguage } from '../../context/LanguageContext';
import { useThemeMode } from '../../context/ThemeModeContext';
import { useCourses } from '../../context/CourseContext';
import { paletteTokens } from '../../theme';

export const AdminStats: React.FC = () => {
  const { t, language } = useLanguage();
  const { mode } = useThemeMode();
  const theme = useTheme();
  const { studentsList, transactions } = useCourses();

  const totalRevenue = transactions.reduce((acc, curr) => acc + curr.amount, 0);

  const stats = [
    {
      title: t.admin.statsTotalStudents,
      value: studentsList.length.toString(),
      subtext: language === 'hi' ? '+12 इस सप्ताह' : '+12 this week',
      icon: <PeopleIcon sx={{ color: paletteTokens.coral, fontSize: 26 }} />,
      bgColor: 'rgba(242, 84, 45, 0.12)',
    },
    {
      title: t.admin.statsTotalRevenue,
      value: `₹${(totalRevenue + 45000).toLocaleString()}`,
      subtext: language === 'hi' ? 'बैच प्रवेश से प्राप्त' : 'From course enrollments',
      icon: <CurrencyRupeeIcon sx={{ color: '#16A34A', fontSize: 26 }} />,
      bgColor: 'rgba(22, 163, 74, 0.12)',
    },
    {
      title: t.admin.statsLiveAttendance,
      value: '94.6%',
      subtext: language === 'hi' ? 'उच्च उपस्थिति दर' : 'High engagement rate',
      icon: <LiveTvIcon sx={{ color: paletteTokens.pink, fontSize: 26 }} />,
      bgColor: 'rgba(246, 140, 180, 0.15)',
    },
    {
      title: t.admin.statsCompletionRate,
      value: '88.2%',
      subtext: language === 'hi' ? 'सिलेबस पूर्णता' : 'Curriculum completion',
      icon: <CheckCircleIcon sx={{ color: paletteTokens.apricot, fontSize: 26 }} />,
      bgColor: 'rgba(246, 184, 130, 0.2)',
    },
  ];

  return (
    <Grid container spacing={2.5} sx={{ mb: 4 }}>
      {stats.map((stat, idx) => (
        <Grid item xs={12} sm={6} md={3} key={idx}>
          <Paper
            elevation={0}
            sx={{
              p: 2.5,
              borderRadius: '22px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              backgroundColor: mode === 'light' ? paletteTokens.textLight : '#2A201B',
              border: '1px solid',
              borderColor: paletteTokens.borderDivider,
              boxShadow: '0 4px 16px rgba(44, 34, 30, 0.04)',
              transition: 'transform 0.2s ease, box-shadow 0.2s ease',
              '&:hover': {
                transform: 'translateY(-2px)',
                boxShadow: '0 8px 24px rgba(44, 34, 30, 0.08)',
              },
            }}
          >
            <Box>
              <Typography
                variant="caption"
                sx={{
                  color: paletteTokens.textMuted,
                  fontWeight: 700,
                  display: 'block',
                  mb: 0.5,
                  textTransform: 'uppercase',
                  fontSize: '0.7rem',
                  letterSpacing: '0.04em',
                }}
              >
                {stat.title}
              </Typography>
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 900,
                  mb: 0.3,
                  color: mode === 'light' ? paletteTokens.textPrimary : paletteTokens.textLight,
                }}
              >
                {stat.value}
              </Typography>
              <Typography variant="caption" sx={{ color: '#16A34A', fontWeight: 700 }}>
                {stat.subtext}
              </Typography>
            </Box>
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: '16px',
                backgroundColor: stat.bgColor,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {stat.icon}
            </Box>
          </Paper>
        </Grid>
      ))}
    </Grid>
  );
};
