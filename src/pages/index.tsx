import React from 'react';
import Head from 'next/head';
import { Box } from '@mui/material';
import { Navbar } from '../components/common/Navbar';
import { HeroSection } from '../components/landing/HeroSection';
import { TeacherIntro } from '../components/landing/TeacherIntro';
import { BatchesSection } from '../components/landing/BatchesSection';
import { WhyLearnSection } from '../components/landing/WhyLearnSection';
import { TestimonialsSection } from '../components/landing/TestimonialsSection';
import { FaqSection } from '../components/landing/FaqSection';
import { ContactSection } from '../components/landing/ContactSection';
import { Footer } from '../components/common/Footer';
import { useLanguage } from '../context/LanguageContext';

export default function HomePage() {
  const { t, language } = useLanguage();

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Head>
        <title>{`${t.brand.name} | ${t.brand.founder} - ${t.brand.qualification}`}</title>
        <meta
          name="description"
          content={language === 'hi'
            ? 'आचार्य गिरधारी नारायण साहु (संस्कृत एम.ए.) के साथ कक्षा ६-८, ९-१०वीं बोर्ड एवं १-ऑन-१ संस्कृत सीखें।'
            : 'Master Sanskrit with Acharya Girdhari Narayan Sahu (M.A. Sanskrit, 20+ years exp). 3 Batches: Class 6-8th, 9-10th Board & 1-on-1 Mentorship.'
          }
        />
      </Head>

      {/* Navigation */}
      <Navbar />

      {/* Main Landing Sections */}
      <Box component="main" sx={{ flexGrow: 1 }}>
        <HeroSection />
        <BatchesSection />
        <TeacherIntro />
        <WhyLearnSection />
        <TestimonialsSection />
        <FaqSection />
        <ContactSection />
      </Box>

      {/* Footer */}
      <Footer />
    </Box>
  );
}

