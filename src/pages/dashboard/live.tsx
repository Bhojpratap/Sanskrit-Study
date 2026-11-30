import React from 'react';
import Head from 'next/head';
import { Box, Typography } from '@mui/material';
import { DashboardLayout } from '../../components/dashboard/DashboardLayout';
import { LiveClassRoom } from '../../components/student/LiveClassRoom';
import { useLanguage } from '../../context/LanguageContext';

export default function LiveClassPage() {
  const { t, language } = useLanguage();

  return (
    <DashboardLayout title={language === 'hi' ? 'लाइव क्लास रूम' : 'Interactive Live Classroom'}>
      <Head>
        <title>{t.liveRoom.roomTitle} | {t.brand.name}</title>
      </Head>

      <Box sx={{ mb: 2 }}>
        <LiveClassRoom />
      </Box>
    </DashboardLayout>
  );
}

