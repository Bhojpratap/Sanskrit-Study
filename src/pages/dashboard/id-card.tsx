import React, { useState } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import {
  Box,
  Typography,
  Paper,
  Grid,
  Button,
  Chip,
  Avatar,
  IconButton,
  Tooltip,
  useTheme,
  Divider,
} from '@mui/material';
import PrintIcon from '@mui/icons-material/Print';
import FlipCameraAndroidIcon from '@mui/icons-material/FlipCameraAndroid';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import ShareIcon from '@mui/icons-material/Share';
import SchoolIcon from '@mui/icons-material/School';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';
import QrCode2Icon from '@mui/icons-material/QrCode2';
import { DashboardLayout } from '../../components/dashboard/DashboardLayout';
import { useLanguage } from '../../context/LanguageContext';
import { useThemeMode } from '../../context/ThemeModeContext';
import { useAuth } from '../../context/AuthContext';
import { useCourses } from '../../context/CourseContext';
import { notify } from '../../utils/notify';
import { paletteTokens } from '../../theme';

export default function StudentIdCardPage() {
  const { t, language } = useLanguage();
  const { mode } = useThemeMode();
  const theme = useTheme();
  const { user } = useAuth();
  const { courses } = useCourses();

  const [isFlipped, setIsFlipped] = useState(false);
  const [copiedId, setCopiedId] = useState(false);

  // Determine student's active enrolled courses
  const enrolledCourses = courses.filter((c) => user?.enrolledCourseIds?.includes(c.id));
  const activeCourse = enrolledCourses.length > 0 ? enrolledCourses[0] : courses[1]; // default to Batch 2

  // Deterministic Student ID matching user reference: SKT-2024-1000
  const studentId =
    user?.id === 'user-std-1' || !user?.id
      ? 'SKT-2024-1000'
      : `SKT-2024-${user.id.replace(/\D/g, '').padEnd(4, '0').slice(-4) || '1000'}`;

  const handleCopyStudentId = () => {
    navigator.clipboard.writeText(studentId);
    setCopiedId(true);
    notify.success(language === 'hi' ? 'विद्यार्थी आईडी कॉपी की गई!' : 'Student ID copied to clipboard!');
    setTimeout(() => setCopiedId(false), 2500);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: `Student ID Card - ${user?.name || 'Aarav Sharma'}`,
          text: `Official Student ID Card from Sanskrit Study (Acharya Girdhari Narayan Sahu). Student ID: ${studentId}`,
          url: window.location.href,
        });
      } catch {
        // User cancelled share
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      notify.info(language === 'hi' ? 'कार्ड लिंक कॉपी किया गया!' : 'Card link copied to clipboard!');
    }
  };

  // Reusable Front Card Content
  const renderCardFront = (isPrint: boolean = false) => (
    <Box
      sx={{
        width: '100%',
        height: '100%',
        backgroundColor: '#FFFDFB',
        display: 'flex',
        flexDirection: 'column',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Lanyard Hole Punch Slot */}
      <Box
        sx={{
          position: 'absolute',
          top: isPrint ? 7 : 10,
          left: '50%',
          transform: 'translateX(-50%)',
          width: isPrint ? 38 : 44,
          height: isPrint ? 6 : 7,
          borderRadius: 9999,
          backgroundColor: 'rgba(44, 34, 30, 0.18)',
          boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.3)',
          zIndex: 5,
        }}
      />

      {/* Card Header with Brand Colors */}
      <Box
        sx={{
          pt: isPrint ? 2.5 : 3.2,
          pb: isPrint ? 1.6 : 2,
          px: isPrint ? 2 : 2.5,
          background: 'linear-gradient(135deg, #F2542D 0%, #D9431E 100%)',
          color: '#FFFDFB',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Subtle Background Sacred Pattern */}
        <Box
          sx={{
            position: 'absolute',
            right: -10,
            top: -10,
            fontSize: isPrint ? '4rem' : '5rem',
            opacity: 0.1,
            fontWeight: 900,
            userSelect: 'none',
          }}
        >
          ॐ
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1, mb: 0.4 }}>
          <Box
            sx={{
              width: isPrint ? 22 : 26,
              height: isPrint ? 22 : 26,
              borderRadius: '50%',
              backgroundColor: '#FFFDFB',
              color: '#F2542D',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 900,
              fontSize: isPrint ? '0.78rem' : '0.9rem',
              boxShadow: '0 2px 6px rgba(0,0,0,0.2)',
            }}
          >
            ✳
          </Box>
          <Typography
            variant="subtitle1"
            sx={{
              fontWeight: 900,
              letterSpacing: '0.04em',
              fontSize: isPrint ? '0.95rem' : '1.05rem',
              textTransform: 'uppercase',
              color: '#FFFDFB',
              lineHeight: 1.1,
            }}
          >
            {language === 'hi' ? 'संस्कृत स्टडी' : 'SANSKRIT STUDY'}
          </Typography>
        </Box>

        <Typography
          variant="caption"
          sx={{
            fontFamily: '"Caveat", cursive',
            fontSize: isPrint ? '0.85rem' : '0.95rem',
            display: 'block',
            color: '#F6E3D5',
            fontWeight: 700,
            letterSpacing: '0.02em',
            lineHeight: 1.1,
          }}
        >
          {language === 'hi' ? 'आचार्य गिरधारी नारायण साहु' : 'by Acharya Girdhari Narayan Sahu'}
        </Typography>

        <Typography
          variant="caption"
          sx={{
            display: 'block',
            fontSize: isPrint ? '0.56rem' : '0.62rem',
            textTransform: 'uppercase',
            letterSpacing: '0.1em',
            opacity: 0.9,
            mt: 0.4,
            fontWeight: 800,
          }}
        >
          सा विद्या या विमुक्तये • STUDENT IDENTITY CARD
        </Typography>
      </Box>

      {/* Student Photo & Identity Section */}
      <Box sx={{ p: isPrint ? 1.8 : 2.5, textAlign: 'center', flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        {/* Photo Container with Verified Badge */}
        <Box sx={{ position: 'relative', width: isPrint ? 88 : 104, height: isPrint ? 88 : 104, mx: 'auto', mb: isPrint ? 1.2 : 1.5 }}>
          <Avatar
            src={user?.avatar}
            alt={user?.name || 'Student'}
            sx={{
              width: isPrint ? 88 : 104,
              height: isPrint ? 88 : 104,
              border: isPrint ? '3px solid #F2542D' : '3.5px solid #F2542D',
              boxShadow: '0 6px 16px rgba(242, 84, 45, 0.25)',
              backgroundColor: '#F6B882',
              color: '#FFFDFB',
              fontSize: isPrint ? '2rem' : '2.4rem',
              fontWeight: 900,
            }}
          >
            {user?.name ? user.name[0] : 'S'}
          </Avatar>

          {/* Holographic Verification Seal */}
          <Box
            sx={{
              position: 'absolute',
              bottom: -3,
              right: -3,
              backgroundColor: '#16A34A',
              color: '#FFFDFB',
              borderRadius: '50%',
              p: '2px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 2px 6px rgba(0,0,0,0.3)',
              border: '2px solid #FFFDFB',
            }}
          >
            <CheckCircleIcon sx={{ fontSize: isPrint ? 15 : 18 }} />
          </Box>
        </Box>

        {/* Student Name */}
        <Typography
          variant="h6"
          fontWeight={900}
          sx={{
            fontSize: isPrint ? '1.1rem' : '1.25rem',
            letterSpacing: '-0.02em',
            color: '#2C221E',
            lineHeight: 1.2,
          }}
        >
          {user?.name || 'Aarav Sharma'}
        </Typography>

        {/* Badges: Class + Active Student */}
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0.8, mt: 0.4, mb: isPrint ? 1.2 : 1.5 }}>
          <Chip
            label={user?.gradeOrClass || 'Class 10th (CBSE)'}
            size="small"
            sx={{
              height: isPrint ? 20 : 22,
              fontSize: isPrint ? '0.62rem' : '0.68rem',
              fontWeight: 800,
              backgroundColor: '#F6E3D5',
              color: '#2C221E',
              borderRadius: 9999,
            }}
          />
          <Chip
            icon={<CheckCircleIcon sx={{ fontSize: '0.75rem !important', color: '#16A34A !important' }} />}
            label={language === 'hi' ? 'सत्यापित विद्यार्थी' : 'Active Student'}
            size="small"
            sx={{
              height: isPrint ? 20 : 22,
              fontSize: isPrint ? '0.62rem' : '0.68rem',
              fontWeight: 800,
              backgroundColor: 'rgba(22, 163, 74, 0.1)',
              color: '#16A34A',
              borderRadius: 9999,
            }}
          />
        </Box>

        {/* ID Details Field Grid */}
        <Box
          sx={{
            backgroundColor: '#FDF4ED',
            borderRadius: '16px',
            p: isPrint ? 1.4 : 1.8,
            border: '1px solid #E8D5C8',
            textAlign: 'left',
            mb: isPrint ? 1.4 : 2,
          }}
        >
          <Grid container spacing={1}>
            <Grid item xs={6}>
              <Typography variant="caption" sx={{ color: '#8A7A71', display: 'block', fontSize: '0.62rem', fontWeight: 700, textTransform: 'uppercase' }}>
                {language === 'hi' ? 'विद्यार्थी आईडी' : 'STUDENT ID'}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.4 }}>
                <Typography variant="body2" fontWeight={900} sx={{ color: '#2C221E', fontSize: isPrint ? '0.78rem' : '0.85rem' }}>
                  {studentId}
                </Typography>
                {!isPrint && (
                  <IconButton size="small" onClick={(e) => { e.stopPropagation(); handleCopyStudentId(); }} sx={{ p: 0.2 }}>
                    {copiedId ? <CheckCircleIcon sx={{ fontSize: 13, color: '#16A34A' }} /> : <ContentCopyIcon sx={{ fontSize: 12, color: '#8A7A71' }} />}
                  </IconButton>
                )}
              </Box>
            </Grid>

            <Grid item xs={6}>
              <Typography variant="caption" sx={{ color: '#8A7A71', display: 'block', fontSize: '0.62rem', fontWeight: 700, textTransform: 'uppercase' }}>
                {language === 'hi' ? 'सत्र' : 'SESSION'}
              </Typography>
              <Typography variant="body2" fontWeight={900} sx={{ color: '#2C221E', fontSize: isPrint ? '0.75rem' : '0.82rem', lineHeight: 1.25 }}>
                {language === 'hi' ? 'नवम्बर 2024 – जनवरी 2025' : 'Nov 2024 – Jan 2025'}
              </Typography>
            </Grid>

            <Grid item xs={12}>
              <Divider sx={{ my: 0.4, borderColor: 'rgba(232, 213, 200, 0.8)' }} />
            </Grid>

            <Grid item xs={12}>
              <Typography variant="caption" sx={{ color: '#8A7A71', display: 'block', fontSize: '0.62rem', fontWeight: 700, textTransform: 'uppercase' }}>
                {language === 'hi' ? 'नामांकित बैच' : 'ENROLLED BATCH'}
              </Typography>
              <Typography variant="body2" fontWeight={800} noWrap sx={{ color: '#F2542D', fontSize: isPrint ? '0.76rem' : '0.82rem' }}>
                {language === 'hi' ? activeCourse?.titleHi : activeCourse?.title}
              </Typography>
            </Grid>
          </Grid>
        </Box>

        {/* Bottom Security / Auth Bar */}
        <Box sx={{ mt: 'auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', pt: 1, borderTop: '1px solid #E8D5C8' }}>
          {/* QR Code Validation */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
            <Box
              sx={{
                p: 0.4,
                backgroundColor: '#FFFDFB',
                border: '1.5px solid #2C221E',
                borderRadius: '6px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <QrCode2Icon sx={{ fontSize: isPrint ? 32 : 38, color: '#2C221E' }} />
            </Box>
            <Box sx={{ textAlign: 'left' }}>
              <Typography variant="caption" sx={{ display: 'block', fontSize: '0.54rem', fontWeight: 800, color: '#8A7A71', textTransform: 'uppercase' }}>
                SCAN TO VERIFY
              </Typography>
              <Typography variant="caption" sx={{ display: 'block', fontSize: '0.58rem', fontWeight: 800, color: '#2C221E' }}>
                ID: {user?.id || 'user-std-1'}
              </Typography>
            </Box>
          </Box>

          {/* Authorized Signature Stamp */}
          <Box sx={{ textAlign: 'right' }}>
            <Typography
              sx={{
                fontFamily: '"Caveat", cursive',
                fontSize: isPrint ? '1.05rem' : '1.18rem',
                color: '#F2542D',
                fontWeight: 700,
                lineHeight: 1,
                mb: 0.2,
              }}
            >
              गिरधारी नारायण साहु
            </Typography>
            <Typography variant="caption" sx={{ display: 'block', fontSize: '0.56rem', fontWeight: 800, color: '#6B5B53' }}>
              Authorized Acharya Signature
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Bottom Decorative Gold Strip */}
      <Box sx={{ height: 5, background: 'linear-gradient(90deg, #F2542D, #F6B882, #F68CB4)' }} />
    </Box>
  );

  // Reusable Back Card Content
  const renderCardBack = (isPrint: boolean = false) => (
    <Box
      sx={{
        width: '100%',
        height: '100%',
        backgroundColor: '#FFFDFB',
        display: 'flex',
        flexDirection: 'column',
        p: isPrint ? 2.2 : 3,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Lanyard Hole Punch Slot */}
      <Box
        sx={{
          position: 'absolute',
          top: isPrint ? 7 : 10,
          left: '50%',
          transform: 'translateX(-50%)',
          width: isPrint ? 38 : 44,
          height: isPrint ? 6 : 7,
          borderRadius: 9999,
          backgroundColor: 'rgba(44, 34, 30, 0.18)',
          boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.3)',
          zIndex: 5,
        }}
      />

      {/* Back Top Header */}
      <Box sx={{ textAlign: 'center', mt: isPrint ? 1.2 : 1.5, mb: isPrint ? 1.5 : 2 }}>
        <Typography variant="subtitle2" fontWeight={900} sx={{ color: '#2C221E', textTransform: 'uppercase', letterSpacing: '0.08em', fontSize: isPrint ? '0.82rem' : '0.9rem' }}>
          INSTRUCTIONS & BLESSINGS
        </Typography>
        <Typography variant="caption" sx={{ color: '#8A7A71', fontSize: '0.68rem' }}>
          नियम, निर्देश एवं सद्प्रेरणा
        </Typography>
      </Box>

      {/* Holy Sanskrit Blessing Shloka */}
      <Box
        sx={{
          p: isPrint ? 1.4 : 2,
          borderRadius: '16px',
          backgroundColor: '#FDF4ED',
          border: '1px solid #E8D5C8',
          textAlign: 'center',
          mb: isPrint ? 1.8 : 2.5,
        }}
      >
        <Typography
          variant="body2"
          fontWeight={800}
          sx={{
            color: '#2C221E',
            fontSize: isPrint ? '0.78rem' : '0.85rem',
            lineHeight: 1.5,
            fontFamily: '"Mukta", serif',
          }}
        >
          विद्या ददाति विनयं विनयाद्याति पात्रताम् ।<br />
          पात्रत्वाद्धनमाप्नोति धनाद्धर्मं ततः सुखम् ॥
        </Typography>
        <Typography variant="caption" sx={{ display: 'block', mt: 0.6, color: '#6B5B53', fontSize: isPrint ? '0.65rem' : '0.72rem', fontStyle: 'italic' }}>
          "Knowledge bestows humility, humility brings worthiness, from worthiness comes righteousness, and thence supreme peace."
        </Typography>
      </Box>

      {/* Official Terms of Card */}
      <Box sx={{ mb: isPrint ? 1.5 : 2.5, textAlign: 'left' }}>
        <Typography variant="caption" fontWeight={900} sx={{ color: '#2C221E', display: 'block', mb: 0.6, textTransform: 'uppercase', fontSize: '0.68rem' }}>
          CARD GUIDELINES / नियम:
        </Typography>
        <Box component="ul" sx={{ m: 0, pl: 2, fontSize: isPrint ? '0.68rem' : '0.74rem', color: '#5C4D44', lineHeight: 1.55 }}>
          <li>This card is non-transferable and valid only for registered student.</li>
          <li>Required for verification in Live Doubt sessions & Test evaluations.</li>
          <li>Preserve digital ID safely; misuse may lead to account suspension.</li>
          <li>Issued under the authority of Acharya Girdhari Narayan Sahu.</li>
        </Box>
      </Box>

      {/* Helpdesk Contacts */}
      <Box sx={{ mt: 'auto', p: isPrint ? 1.2 : 1.5, borderRadius: '14px', backgroundColor: '#F6E3D5', border: '1px solid #E8D5C8', textAlign: 'left' }}>
        <Typography variant="caption" fontWeight={900} sx={{ color: '#2C221E', display: 'block', fontSize: '0.68rem', mb: 0.3 }}>
          SANSKRIT STUDY HELPDESK
        </Typography>
        <Typography variant="caption" sx={{ display: 'flex', alignItems: 'center', gap: 0.6, color: '#5C4D44', fontSize: isPrint ? '0.65rem' : '0.7rem', mb: 0.2 }}>
          <PhoneIcon sx={{ fontSize: 13, color: '#F2542D' }} /> +91 94123 45678 (WhatsApp / Call)
        </Typography>
        <Typography variant="caption" sx={{ display: 'flex', alignItems: 'center', gap: 0.6, color: '#5C4D44', fontSize: isPrint ? '0.65rem' : '0.7rem' }}>
          <EmailIcon sx={{ fontSize: 13, color: '#F2542D' }} /> support@sanskritstudy.com
        </Typography>
      </Box>

      {/* Barcode Simulation */}
      <Box sx={{ mt: isPrint ? 1.2 : 2, textAlign: 'center' }}>
        <Box
          sx={{
            height: isPrint ? 24 : 28,
            width: '80%',
            mx: 'auto',
            backgroundImage: 'repeating-linear-gradient(90deg, #2C221E, #2C221E 2px, transparent 2px, transparent 4px, #2C221E 4px, #2C221E 7px, transparent 7px, transparent 9px)',
            mb: 0.5,
          }}
        />
        <Typography variant="caption" sx={{ fontSize: '0.62rem', letterSpacing: '0.2em', fontWeight: 800, color: '#8A7A71' }}>
          * {studentId} *
        </Typography>
      </Box>
    </Box>
  );

  return (
    <DashboardLayout title={language === 'hi' ? 'विद्यार्थी पहचान पत्र' : 'Student ID Card'}>
      <Head>
        <title>{`${language === 'hi' ? 'पहचान पत्र' : 'Student ID Card'} | ${t.brand.name}`}</title>
        <style>{`
          /* Screen View: Hide Print-only area */
          #printable-side-by-side-area {
            display: none;
          }

          /* Print Settings: Print Front and Back Side by Side on a Single Sheet */
          @media print {
            @page {
              size: A4 portrait;
              margin: 0 !important; /* Suppresses default browser header & footer (removes '1/1' page number) */
            }

            *, *::before, *::after {
              -webkit-print-color-adjust: exact !important;
              print-color-adjust: exact !important;
              color-adjust: exact !important;
            }

            html, body {
              width: 100% !important;
              height: auto !important;
              min-height: auto !important;
              margin: 0 !important;
              padding: 0 !important;
              background: #FFFFFF !important;
              overflow: visible !important;
            }

            /* Completely hide all navigation, drawers, appbars and on-screen controls */
            header,
            nav,
            aside,
            footer,
            .MuiAppBar-root,
            .MuiDrawer-root,
            .no-print {
              display: none !important;
              visibility: hidden !important;
              height: 0 !important;
              width: 0 !important;
              overflow: hidden !important;
            }

            main {
              margin: 0 !important;
              padding: 0 !important;
              width: 100% !important;
              max-width: 100% !important;
              min-height: auto !important;
              background: transparent !important;
              display: block !important;
            }

            /* Expose ONLY the side-by-side print layout */
            #printable-side-by-side-area {
              display: flex !important;
              visibility: visible !important;
              flex-direction: column !important;
              align-items: center !important;
              justify-content: center !important;
              width: 100% !important;
              min-height: 100vh !important;
              max-width: 100% !important;
              margin: 0 auto !important;
              padding: 20mm 0 !important;
              box-sizing: border-box !important;
              background: #FFFFFF !important;
              page-break-inside: avoid !important;
              break-inside: avoid !important;
              page-break-before: avoid !important;
              break-before: avoid !important;
              page-break-after: avoid !important;
              break-after: avoid !important;
            }

            #printable-side-by-side-area * {
              visibility: visible !important;
            }

            .print-side-by-side-row {
              display: flex !important;
              flex-direction: row !important;
              justify-content: center !important;
              align-items: stretch !important;
              gap: 8mm !important;
              width: 100% !important;
              max-width: 180mm !important;
              margin: 0 auto !important;
              page-break-inside: avoid !important;
              break-inside: avoid !important;
              page-break-after: avoid !important;
              break-after: avoid !important;
            }

            .print-single-card-box {
              width: 84mm !important;
              min-width: 84mm !important;
              max-width: 84mm !important;
              min-height: 126mm !important;
              max-height: 128mm !important;
              border: 1.5px solid #C8B5A8 !important;
              border-radius: 16px !important;
              overflow: hidden !important;
              background-color: #FFFDFB !important;
              box-shadow: none !important;
              page-break-inside: avoid !important;
              break-inside: avoid !important;
              display: flex !important;
              flex-direction: column !important;
            }

            .print-fold-line {
              display: block !important;
              width: 0 !important;
              border-left: 1.5px dashed #A89588 !important;
              margin: 0 -4mm !important;
              align-self: stretch !important;
            }
          }
        `}</style>
      </Head>

      <Box sx={{ mb: 4 }} className="no-print">
        {/* Breadcrumb & Action Bar */}
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 2, mb: 3 }}>
          <Box>
            <Typography variant="h5" fontWeight={900} sx={{ letterSpacing: '-0.02em', color: theme.palette.text.primary }}>
              {language === 'hi' ? 'आधिकारिक विद्यार्थी पहचान पत्र' : 'Official Student Digital ID Card'}
            </Typography>
            <Typography variant="body2" sx={{ color: paletteTokens.textMuted, mt: 0.5 }}>
              {language === 'hi'
                ? 'आचार्य गिरधारी नारायण साहु द्वारा संचालित संस्कृत अध्ययन संस्थान का प्रामाणिक डिजिटल पहचान पत्र।'
                : 'Authenticated digital student identity card issued by Sanskrit Study under Acharya Girdhari Narayan Sahu.'}
            </Typography>
          </Box>

          {/* Quick Actions Bar */}
          <Box sx={{ display: 'flex', gap: 1.2, alignItems: 'center', flexWrap: 'wrap' }}>
            <Button
              variant="outlined"
              size="small"
              onClick={() => setIsFlipped(!isFlipped)}
              startIcon={<FlipCameraAndroidIcon />}
              sx={{
                borderRadius: 9999,
                fontWeight: 800,
                fontSize: '0.82rem',
                borderColor: '#E8D5C8',
                color: theme.palette.text.primary,
                backgroundColor: mode === 'light' ? '#FFFDFB' : 'rgba(255,255,255,0.04)',
                '&:hover': {
                  borderColor: paletteTokens.coral,
                  color: paletteTokens.coral,
                  backgroundColor: mode === 'light' ? '#FFF9F5' : 'rgba(242, 84, 45, 0.08)',
                },
              }}
            >
              {isFlipped
                ? (language === 'hi' ? 'सामने का भाग देखें' : 'View Front')
                : (language === 'hi' ? 'पीछे का भाग देखें' : 'View Back')}
            </Button>

            <Button
              variant="outlined"
              size="small"
              onClick={handleShare}
              startIcon={<ShareIcon />}
              sx={{
                borderRadius: 9999,
                fontWeight: 800,
                fontSize: '0.82rem',
                borderColor: '#E8D5C8',
                color: theme.palette.text.primary,
                backgroundColor: mode === 'light' ? '#FFFDFB' : 'rgba(255,255,255,0.04)',
                '&:hover': {
                  borderColor: paletteTokens.coral,
                  color: paletteTokens.coral,
                },
              }}
            >
              {language === 'hi' ? 'शेयर करें' : 'Share'}
            </Button>

            <Button
              variant="contained"
              size="small"
              onClick={handlePrint}
              startIcon={<PrintIcon />}
              sx={{
                borderRadius: 9999,
                fontWeight: 900,
                fontSize: '0.82rem',
                backgroundColor: paletteTokens.coral,
                color: '#FFFDFB',
                boxShadow: '0 4px 14px rgba(242, 84, 45, 0.35)',
                '&:hover': {
                  backgroundColor: '#D9431E',
                  boxShadow: '0 6px 18px rgba(242, 84, 45, 0.45)',
                },
              }}
            >
              {language === 'hi' ? 'पहचान पत्र प्रिंट करें' : 'Print / Save PDF'}
            </Button>
          </Box>
        </Box>
      </Box>

      {/* Main Grid: Interactive ID Card Display & Verification Details */}
      <Grid container spacing={4} justifyContent="center" alignItems="flex-start" className="no-print">
        {/* Left Column: 3D Flip ID Card Viewer */}
        <Grid item xs={12} md={6} lg={5} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <Box sx={{ width: '100%', maxWidth: 390, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            {/* Lanyard Simulation */}
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mb: -1.5, zIndex: 3 }}>
              <Box
                sx={{
                  width: 28,
                  height: 36,
                  backgroundColor: '#F2542D',
                  borderRadius: '4px 4px 0 0',
                  boxShadow: 'inset 0 0 6px rgba(0,0,0,0.3)',
                  backgroundImage: 'repeating-linear-gradient(45deg, transparent, transparent 4px, rgba(255,255,255,0.2) 4px, rgba(255,255,255,0.2) 8px)',
                }}
              />
              <Box
                sx={{
                  width: 18,
                  height: 18,
                  borderRadius: '50%',
                  border: '3px solid #B0A090',
                  backgroundColor: '#E0D8D0',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
                  mt: -0.5,
                }}
              />
            </Box>

            <Box
              sx={{
                perspective: '1200px',
                width: '100%',
                cursor: 'pointer',
              }}
              onClick={() => setIsFlipped(!isFlipped)}
            >
              <Box
                sx={{
                  position: 'relative',
                  width: '100%',
                  minHeight: 580,
                  borderRadius: '26px',
                  transition: 'transform 0.65s cubic-bezier(0.4, 0.2, 0.2, 1)',
                  transformStyle: 'preserve-3d',
                  transform: isFlipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                  boxShadow: '0 20px 50px rgba(44, 34, 30, 0.16), 0 4px 12px rgba(44, 34, 30, 0.08)',
                }}
              >
                {/* Front Card Face */}
                <Paper
                  elevation={0}
                  sx={{
                    position: isFlipped ? 'absolute' : 'relative',
                    width: '100%',
                    height: '100%',
                    backfaceVisibility: 'hidden',
                    borderRadius: '26px',
                    overflow: 'hidden',
                    border: '1.5px solid #E8D5C8',
                  }}
                >
                  {renderCardFront(false)}
                </Paper>

                {/* Back Card Face */}
                <Paper
                  elevation={0}
                  sx={{
                    position: isFlipped ? 'relative' : 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: '100%',
                    backfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                    borderRadius: '26px',
                    overflow: 'hidden',
                    border: '1.5px solid #E8D5C8',
                  }}
                >
                  {renderCardBack(false)}
                </Paper>
              </Box>
            </Box>

            <Typography
              variant="caption"
              sx={{
                mt: 2,
                color: paletteTokens.textMuted,
                display: 'flex',
                alignItems: 'center',
                gap: 0.6,
                fontSize: '0.78rem',
                fontWeight: 600,
              }}
            >
              <FlipCameraAndroidIcon sx={{ fontSize: 16, color: paletteTokens.coral }} />
              {language === 'hi'
                ? 'पहचान पत्र को पलटने के लिए कार्ड पर कहीं भी क्लिक करें'
                : 'Click on the ID card to flip between Front and Back'}
            </Typography>
          </Box>
        </Grid>

        {/* Right Column: Student Credential Verification Details & Guidance */}
        <Grid item xs={12} md={6} lg={7}>
            {/* Official Verification Summary */}
            <Paper
              elevation={0}
              sx={{
                p: 3.5,
                borderRadius: '24px',
                backgroundColor: mode === 'light' ? '#FFFDFB' : '#2A201B',
                border: `1px solid ${mode === 'light' ? '#E8D5C8' : 'rgba(255,255,255,0.08)'}`,
                boxShadow: '0 8px 24px rgba(44, 34, 30, 0.04)',
                mb: 3,
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
                <Box
                  sx={{
                    width: 44,
                    height: 44,
                    borderRadius: '50%',
                    backgroundColor: 'rgba(22, 163, 74, 0.12)',
                    color: '#16A34A',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <VerifiedUserIcon sx={{ fontSize: 26 }} />
                </Box>
                <Box>
                  <Typography variant="h6" fontWeight={900} sx={{ lineHeight: 1.2 }}>
                    {language === 'hi' ? 'सत्यापित विद्यार्थी क्रेडेंशियल' : 'Verified Student Credential'}
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#16A34A', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                    ● {language === 'hi' ? 'सक्रिय नामांकन स्थिति' : 'Active Enrollment Status'}
                  </Typography>
                </Box>
              </Box>

              <Typography variant="body2" sx={{ color: paletteTokens.textMuted, mb: 3, lineHeight: 1.6 }}>
                {language === 'hi'
                  ? 'यह डिजिटल पहचान पत्र आपकी सक्रिय सदस्यता और आचार्य गिरधारी नारायण साहु जी की कक्षा में उपस्थिति का आधिकारिक प्रमाण है। प्रिंट करने पर सामने व पीछे दोनों भाग एक ही पृष्ठ पर मुद्रित होंगे।'
                  : 'This digital ID card validates your authentic enrollment. When you click print, both Front and Back sides will print cleanly side by side on a single sheet for laminating.'}
              </Typography>

              {/* Quick Details Grid */}
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <Box sx={{ p: 2, borderRadius: '16px', backgroundColor: mode === 'light' ? '#FDF4ED' : 'rgba(255,255,255,0.03)', border: '1px solid #E8D5C8' }}>
                    <Typography variant="caption" sx={{ color: paletteTokens.textMuted, fontWeight: 700, display: 'block', mb: 0.5 }}>
                      {language === 'hi' ? 'विद्यार्थी आईडी' : 'Student ID'}
                    </Typography>
                    <Typography variant="subtitle1" fontWeight={900} sx={{ color: paletteTokens.coral }}>
                      {studentId}
                    </Typography>
                  </Box>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Box sx={{ p: 2, borderRadius: '16px', backgroundColor: mode === 'light' ? '#FDF4ED' : 'rgba(255,255,255,0.03)', border: '1px solid #E8D5C8' }}>
                    <Typography variant="caption" sx={{ color: paletteTokens.textMuted, fontWeight: 700, display: 'block', mb: 0.5 }}>
                      {language === 'hi' ? 'सत्र वैधता' : 'Academic Validity'}
                    </Typography>
                    <Typography variant="subtitle1" fontWeight={900} sx={{ color: theme.palette.text.primary, fontSize: '0.98rem' }}>
                      {language === 'hi' ? 'नवम्बर 2024 – जनवरी 2025 (सक्रिय)' : 'Nov 2024 – Jan 2025 (Active)'}
                    </Typography>
                  </Box>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Box sx={{ p: 2, borderRadius: '16px', backgroundColor: mode === 'light' ? '#FDF4ED' : 'rgba(255,255,255,0.03)', border: '1px solid #E8D5C8' }}>
                    <Typography variant="caption" sx={{ color: paletteTokens.textMuted, fontWeight: 700, display: 'block', mb: 0.5 }}>
                      {language === 'hi' ? 'पंजीकृत ईमेल' : 'Registered Email'}
                    </Typography>
                    <Typography variant="body2" fontWeight={800} noWrap sx={{ color: theme.palette.text.primary }}>
                      {user?.email || 'student@sanskritstudy.com'}
                    </Typography>
                  </Box>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Box sx={{ p: 2, borderRadius: '16px', backgroundColor: mode === 'light' ? '#FDF4ED' : 'rgba(255,255,255,0.03)', border: '1px solid #E8D5C8' }}>
                    <Typography variant="caption" sx={{ color: paletteTokens.textMuted, fontWeight: 700, display: 'block', mb: 0.5 }}>
                      {language === 'hi' ? 'पंजीकृत दूरभाष' : 'Registered Phone'}
                    </Typography>
                    <Typography variant="body2" fontWeight={800} sx={{ color: theme.palette.text.primary }}>
                      {user?.phone || '+91 98765 43210'}
                    </Typography>
                  </Box>
                </Grid>
              </Grid>

              {/* Quick Actions in Card */}
              <Box sx={{ mt: 3, pt: 2, borderTop: `1px solid ${paletteTokens.borderDivider}`, display: 'flex', gap: 1.5, flexWrap: 'wrap' }}>
                <Button
                  component={Link}
                  href="/dashboard/courses"
                  variant="outlined"
                  sx={{
                    borderRadius: 9999,
                    fontWeight: 800,
                    fontSize: '0.84rem',
                    borderColor: '#E8D5C8',
                    color: theme.palette.text.primary,
                    py: 1,
                    px: 2.5,
                    '&:hover': {
                      borderColor: paletteTokens.coral,
                      color: paletteTokens.coral,
                    },
                  }}
                >
                  {language === 'hi' ? 'मेरे बैच देखें' : 'View My Batches'}
                </Button>

                <Button
                  component={Link}
                  href="/dashboard/profile"
                  variant="outlined"
                  sx={{
                    borderRadius: 9999,
                    fontWeight: 800,
                    fontSize: '0.84rem',
                    borderColor: '#E8D5C8',
                    color: theme.palette.text.primary,
                    py: 1,
                    px: 2.5,
                    '&:hover': {
                      borderColor: paletteTokens.coral,
                      color: paletteTokens.coral,
                    },
                  }}
                >
                  {language === 'hi' ? 'प्रोफ़ाइल विवरण बदलें' : 'Update Profile Photo'}
                </Button>
              </Box>
            </Paper>

            {/* Acharya Ji Word Card */}
            <Paper
              elevation={0}
              sx={{
                p: 3,
                borderRadius: '24px',
                backgroundColor: '#FDF4ED',
                border: '1px solid #E8D5C8',
                display: 'flex',
                alignItems: 'center',
                gap: 2.5,
              }}
            >
              <Avatar
                src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=200&q=80"
                alt="Acharya Girdhari Narayan Sahu"
                sx={{
                  width: 64,
                  height: 64,
                  border: '2.5px solid #F2542D',
                  boxShadow: '0 4px 12px rgba(242, 84, 45, 0.25)',
                }}
              >
                गि
              </Avatar>
              <Box>
                <Typography variant="subtitle2" fontWeight={900} sx={{ color: '#2C221E' }}>
                  {language === 'hi' ? 'आचार्य जी का संदेश' : "Acharya Ji's Word for Students"}
                </Typography>
                <Typography variant="caption" sx={{ color: '#5C4D44', display: 'block', mt: 0.3, lineHeight: 1.5 }}>
                  {language === 'hi'
                    ? '‘संस्कृत अध्ययन’ परिवार में आपका स्वागत है। इस पहचान पत्र को विद्यार्जन के संकल्प के रूप में धारण करें और नित्य अभ्यास से संस्कृत में निपुणता प्राप्त करें।'
                    : 'Welcome to the Sanskrit Study family. Wear this credential as a pledge toward dedicated learning and effortless mastery of divine Sanskrit.'}
                </Typography>
              </Box>
            </Paper>
          </Grid>
      </Grid>

      {/* ============================================================== */}
      {/* DEDICATED PRINT AREA: FRONT & BACK SIDE BY SIDE ON SINGLE PAGE */}
      {/* ============================================================== */}
      <Box id="printable-side-by-side-area">
        {/* Side-by-Side Cards Row */}
        <Box className="print-side-by-side-row">
          {/* Card Front */}
          <Box className="print-single-card-box">
            {renderCardFront(true)}
          </Box>

          {/* Dotted Fold Line */}
          <Box className="print-fold-line" />

          {/* Card Back */}
          <Box className="print-single-card-box">
            {renderCardBack(true)}
          </Box>
        </Box>
      </Box>
    </DashboardLayout>
  );
}
