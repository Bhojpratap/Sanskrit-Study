import React, { useState } from 'react';
import Link from 'next/link';
import {
  Box,
  Container,
  Typography,
  Button,
  Grid,
  Chip,
  Avatar,
  AvatarGroup,
  useTheme,
  Paper,
} from '@mui/material';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import SchoolIcon from '@mui/icons-material/School';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import FavoriteIcon from '@mui/icons-material/Favorite';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import { useLanguage } from '../../context/LanguageContext';
import { useThemeMode } from '../../context/ThemeModeContext';
import { useCourses } from '../../context/CourseContext';
import { CoursePurchaseModal } from '../student/CoursePurchaseModal';
import { CourseBatch } from '../../types';

export const HeroSection: React.FC = () => {
  const { t, language } = useLanguage();
  const { mode } = useThemeMode();
  const theme = useTheme();
  const { courses } = useCourses();

  const featuredCourse = courses.find((c) => c.batchCode === 'batch_9_10') || courses[0];
  const [selectedBatchForPurchase, setSelectedBatchForPurchase] = useState<CourseBatch | null>(null);

  return (
    <Box
      sx={{
        pt: { xs: 4, md: 6 },
        pb: { xs: 8, md: 10 },
        backgroundColor: '#FDF7F0', // Primary Page Background: Warm Alabaster / Soft Cream
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {/* Decorative Organic Blob Shapes in Retro Pink & Apricot */}
      <Box
        sx={{
          position: 'absolute',
          top: -80,
          right: -80,
          width: 320,
          height: 320,
          borderRadius: '64% 36% 48% 52% / 45% 62% 38% 55%',
          backgroundColor: '#F68CB4', // Soft Bubblegum Pink
          opacity: 0.15,
          filter: 'blur(45px)',
          pointerEvents: 'none',
        }}
      />
      <Box
        sx={{
          position: 'absolute',
          top: '30%',
          left: -100,
          width: 300,
          height: 300,
          borderRadius: '40% 60% 70% 30% / 40% 50% 60% 50%',
          backgroundColor: '#F6B882', // Warm Apricot
          opacity: 0.2,
          filter: 'blur(50px)',
          pointerEvents: 'none',
        }}
      />

      <Container maxWidth="xl">
        {/* Top Editorial Split Headlines with Script Accent Emphasis */}
        <Box
          sx={{
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            justifyContent: 'space-between',
            alignItems: { xs: 'flex-start', md: 'flex-end' },
            mb: { xs: 3.5, md: 4.5 },
            px: { xs: 1, md: 2 },
          }}
        >
          {/* Left: Script Accent + Heavy Condensed Headline in #F2542D */}
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Typography
                component="span"
                sx={{
                  fontFamily: '"Caveat", cursive',
                  fontSize: { xs: '2rem', sm: '2.8rem', md: '3.6rem' },
                  color: '#F68CB4', // Bubblegum Pink script accent
                  fontWeight: 700,
                  transform: 'rotate(-2deg)',
                  display: 'inline-block',
                  lineHeight: 1,
                }}
              >
                {language === 'hi' ? 'परंपरा से प्रेरित ~' : 'Define your'}
              </Typography>
              <Typography sx={{ color: '#F2542D', fontSize: '1.4rem' }}>✳</Typography>
            </Box>

            <Typography
              variant="h1"
              sx={{
                fontSize: { xs: '3.4rem', sm: '5rem', md: '6.8rem' },
                fontWeight: 900,
                color: '#F2542D', // Vibrant Tangerine / Vermilion Coral
                letterSpacing: '-0.04em',
                lineHeight: 0.92,
                textTransform: 'uppercase',
              }}
            >
              {language === 'hi' ? 'संस्कृतम्' : 'SANSKRIT'}
            </Typography>
          </Box>

          {/* Right: Own Your WORLD with 8-Point Asterisk */}
          <Box sx={{ mt: { xs: 1.5, md: 0 }, textAlign: { xs: 'left', md: 'right' } }}>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: { md: 'flex-end' }, gap: 1 }}>
              <Typography sx={{ color: '#F6B882', fontSize: '1.4rem' }}>❋</Typography>
              <Typography
                component="span"
                sx={{
                  fontFamily: '"Caveat", cursive',
                  fontSize: { xs: '2rem', sm: '2.8rem', md: '3.6rem' },
                  color: '#F68CB4', // Bubblegum Pink script accent
                  fontWeight: 700,
                  transform: 'rotate(2deg)',
                  display: 'inline-block',
                  lineHeight: 1,
                }}
              >
                {language === 'hi' ? '~ शत-प्रतिशत लक्ष्य' : 'Own your'}
              </Typography>
            </Box>

            <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1.2 }}>
              <Typography
                variant="h1"
                sx={{
                  fontSize: { xs: '3.4rem', sm: '5rem', md: '6.8rem' },
                  fontWeight: 900,
                  color: '#F2542D', // Vibrant Tangerine
                  letterSpacing: '-0.04em',
                  lineHeight: 0.92,
                  textTransform: 'uppercase',
                }}
              >
                {language === 'hi' ? 'भविष्यम्' : 'FUTURE'}
              </Typography>
              <Typography
                component="span"
                sx={{
                  fontSize: { xs: '2.8rem', md: '4.8rem' },
                  color: '#F68CB4', // Retro pink starburst
                  lineHeight: 0.8,
                  fontWeight: 900,
                }}
              >
                ✦
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* Full-width Vibrant Coral Showcase Container (#F2542D) housing crisp #FFFDFB inner cards */}
        <Paper
          elevation={0}
          sx={{
            position: 'relative',
            borderRadius: '24px', // distinct rounded container block (border-radius: 20px to 24px)
            backgroundColor: '#F2542D', // Primary Brand Accent: Vibrant Tangerine / Vermilion Coral
            color: '#FFFDFB', // Light Text
            p: { xs: 3, sm: 4.5, md: 6 },
            overflow: 'hidden',
            boxShadow: '0 18px 45px rgba(242, 84, 45, 0.28)',
          }}
        >
          {/* Subtle Organic Background Blobs in Retro Pink */}
          <Box
            sx={{
              position: 'absolute',
              top: '-15%',
              left: '25%',
              width: 380,
              height: 380,
              borderRadius: '50%',
              backgroundColor: '#F68CB4',
              opacity: 0.2,
              filter: 'blur(60px)',
              pointerEvents: 'none',
            }}
          />
          <Box
            sx={{
              position: 'absolute',
              bottom: '-20%',
              right: '20%',
              width: 320,
              height: 320,
              borderRadius: '50%',
              backgroundColor: '#F6B882',
              opacity: 0.25,
              filter: 'blur(50px)',
              pointerEvents: 'none',
            }}
          />

          <Grid container spacing={4} alignItems="center">
            {/* Left Column: Badge, Headline, Subtitle, Pill Button & Social Proof */}
            <Grid item xs={12} md={4.2} sx={{ zIndex: 2 }}>
              {/* Badge in Warm Apricot & Bubblegum Pink accent */}
              <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, mb: 2.5 }}>
                <Chip
                  icon={<AutoAwesomeIcon sx={{ fontSize: '1rem !important', color: '#2C221E !important' }} />}
                  label={language === 'hi' ? 'सत्र २०२४-२५ नवीन बैच प्रारंभ' : 'New Session 2024-25 Batches'}
                  sx={{
                    backgroundColor: '#F6E3D5', // Warm Sand / Soft Peach
                    color: '#2C221E', // Deep Espresso Charcoal
                    fontWeight: 800,
                    fontSize: '0.78rem',
                    letterSpacing: '0.04em',
                    borderRadius: 9999,
                    border: '1px solid rgba(255, 253, 251, 0.4)',
                  }}
                />
              </Box>

              {/* Main Headline */}
              <Typography
                variant="h2"
                sx={{
                  fontSize: { xs: '2.1rem', sm: '2.6rem', md: '3rem' },
                  fontWeight: 900,
                  lineHeight: 1.12,
                  color: '#FFFDFB', // Light Text
                  mb: 2,
                  letterSpacing: '-0.02em',
                }}
              >
                {language === 'hi' ? 'जहाँ पाणिनीय व्याकरण सहज बनता है' : 'Where Sanskrit Meets Confidence'}
              </Typography>

              {/* Script Accent Subheading */}
              <Typography
                sx={{
                  fontFamily: '"Caveat", cursive',
                  fontSize: '1.45rem',
                  color: '#F6E3D5', // Soft Peach accent
                  fontWeight: 700,
                  mb: 1.5,
                  display: 'block',
                }}
              >
                {language === 'hi' ? '२ दशकों का अद्वितीय अध्यापन अनुभव ~' : 'Demystifying Sanskrit for 20+ years ~'}
              </Typography>

              {/* Subtitle */}
              <Typography
                variant="body1"
                sx={{
                  color: '#FFFDFB',
                  opacity: 0.94,
                  lineHeight: 1.7,
                  mb: 4,
                  fontSize: { xs: '0.95rem', md: '1.02rem' },
                  maxWidth: 400,
                }}
              >
                {language === 'hi'
                  ? 'आचार्य गिरधारी नारायण साहु (संस्कृत में एम.ए.) के साथ कक्षा ६-८वीं, ९-१०वीं बोर्ड १००/१०० अंक की अचूक तैयारी एवं १-ऑन-१ वैयक्तिक मेंटरशिप।'
                  : 'Master grammar formulas, score 100/100 in Board Exams, and enjoy personalized 1-on-1 mentorship with Acharya Girdhari Narayan Sahu.'}
              </Typography>

              {/* Pill-shaped Button in #2C221E Espresso Charcoal (or Warm Alabaster) with Arrow */}
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 4.5, flexWrap: 'wrap' }}>
                <Button
                  component={Link}
                  href="/#batches"
                  variant="contained"
                  sx={{
                    backgroundColor: '#2C221E', // Deep Espresso Charcoal for stark retro contrast
                    color: '#FFFDFB',
                    borderRadius: 9999,
                    px: 3.5,
                    py: 1.5,
                    fontSize: '0.85rem',
                    fontWeight: 900,
                    letterSpacing: '0.06em',
                    textTransform: 'uppercase',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 1.2,
                    boxShadow: '0 8px 20px rgba(44, 34, 30, 0.35)',
                    '&:hover': {
                      backgroundColor: '#191310',
                      transform: 'translateY(-2px)',
                    },
                  }}
                >
                  {language === 'hi' ? 'तीनों बैच देखें' : 'Explore 3 Batches'}
                  <Box
                    sx={{
                      width: 24,
                      height: 24,
                      borderRadius: '50%',
                      backgroundColor: '#F2542D',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: '#FFFDFB',
                    }}
                  >
                    <ArrowForwardIcon sx={{ fontSize: 14 }} />
                  </Box>
                </Button>

                {/* Minimal Ghost Link */}
                <Button
                  component={Link}
                  href="/#about-guru"
                  sx={{
                    color: '#FFFDFB',
                    fontWeight: 800,
                    fontSize: '0.82rem',
                    letterSpacing: '0.04em',
                    textTransform: 'uppercase',
                    borderRadius: 9999,
                    '&:hover': {
                      backgroundColor: 'rgba(255, 253, 251, 0.12)',
                    },
                  }}
                >
                  {language === 'hi' ? 'आचार्य जी परिचय' : 'About Acharya Ji'}
                </Button>
              </Box>

              {/* Social Proof Pill Card in Warm Peach #F6E3D5 Surface */}
              <Box
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 1.5,
                  px: 2,
                  py: 1,
                  borderRadius: 9999,
                  backgroundColor: 'rgba(255, 253, 251, 0.18)',
                  backdropFilter: 'blur(12px)',
                  border: '1px solid rgba(255, 253, 251, 0.35)',
                }}
              >
                <AvatarGroup max={3} sx={{ '& .MuiAvatar-root': { width: 30, height: 30, border: '2px solid #F2542D' } }}>
                  <Avatar src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80" />
                  <Avatar src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=80&q=80" />
                  <Avatar src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80" />
                </AvatarGroup>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.6 }}>
                  <Typography variant="caption" sx={{ color: '#FFFDFB', fontWeight: 800, fontSize: '0.8rem', letterSpacing: '0.02em' }}>
                    {language === 'hi' ? '१५,०००+ छात्रों द्वारा अनुशंसित' : 'Loved by 15,000+ Scholars'}
                  </Typography>
                  <FavoriteIcon sx={{ fontSize: 15, color: '#F68CB4' }} />
                </Box>
              </Box>
            </Grid>

            {/* Center Column: Acharya Ji Portrait in Rounded Card Block */}
            <Grid item xs={12} md={4.3} sx={{ zIndex: 1, textAlign: 'center', position: 'relative' }}>
              <Box
                sx={{
                  position: 'relative',
                  display: 'inline-block',
                  maxWidth: { xs: 290, sm: 340, md: 390 },
                  mx: 'auto',
                }}
              >
                {/* Organic decorative backdrop ring */}
                <Box
                  sx={{
                    position: 'absolute',
                    top: '-5%',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '106%',
                    height: '106%',
                    borderRadius: '28px',
                    border: '2px dashed rgba(255, 253, 251, 0.35)',
                    pointerEvents: 'none',
                  }}
                />

                <Box
                  component="img"
                  src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80"
                  alt="Acharya Girdhari Narayan Sahu"
                  sx={{
                    width: '100%',
                    height: { xs: 350, sm: 420, md: 470 },
                    objectFit: 'cover',
                    borderRadius: '24px', // border-radius: 20px to 24px
                    position: 'relative',
                    zIndex: 1,
                    boxShadow: '0 20px 45px rgba(44, 34, 30, 0.3)',
                  }}
                />

                {/* Acharya Ji Signature Tag */}
                <Box
                  sx={{
                    position: 'absolute',
                    bottom: 18,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    zIndex: 2,
                    backgroundColor: '#2C221E', // Deep Espresso Charcoal
                    color: '#FFFDFB',
                    px: 3,
                    py: 1,
                    borderRadius: 9999,
                    border: '1.5px solid #F6B882',
                    boxShadow: '0 8px 24px rgba(0, 0, 0, 0.4)',
                    whiteSpace: 'nowrap',
                  }}
                >
                  <Typography variant="body2" sx={{ fontWeight: 900, color: '#FFFDFB', fontSize: '0.88rem', letterSpacing: '0.03em' }}>
                    {t.brand.founder}
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#F6B882', display: 'block', fontSize: '0.72rem', fontWeight: 700 }}>
                    M.A. in Sanskrit • 20+ Yrs Teaching Exp.
                  </Typography>
                </Box>
              </Box>
            </Grid>

            {/* Right Column: 3 Top Stat Badges & Crisp #FFFDFB Inner "Featured Batch" Card */}
            <Grid item xs={12} md={3.5} sx={{ zIndex: 2 }}>
              {/* Top 3 Stat Cards in Soft Peach #F6E3D5 */}
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  mb: 4,
                  backgroundColor: 'rgba(255, 253, 251, 0.15)',
                  backdropFilter: 'blur(10px)',
                  p: 1.5,
                  borderRadius: '20px',
                  border: '1px solid rgba(255, 253, 251, 0.25)',
                }}
              >
                <Box sx={{ textAlign: 'center', flex: 1 }}>
                  <WorkspacePremiumIcon sx={{ fontSize: 24, color: '#F6E3D5', mb: 0.3 }} />
                  <Typography variant="caption" sx={{ display: 'block', fontWeight: 900, color: '#FFFDFB', fontSize: '0.78rem' }}>
                    M.A. Sanskrit
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#F6E3D5', fontSize: '0.68rem', fontWeight: 600 }}>
                    Gold Faculty
                  </Typography>
                </Box>

                <Box sx={{ width: '1px', height: 28, backgroundColor: 'rgba(255, 253, 251, 0.3)' }} />

                <Box sx={{ textAlign: 'center', flex: 1 }}>
                  <SchoolIcon sx={{ fontSize: 24, color: '#F6E3D5', mb: 0.3 }} />
                  <Typography variant="caption" sx={{ display: 'block', fontWeight: 900, color: '#FFFDFB', fontSize: '0.78rem' }}>
                    20+ Years
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#F6E3D5', fontSize: '0.68rem', fontWeight: 600 }}>
                    Experience
                  </Typography>
                </Box>

                <Box sx={{ width: '1px', height: 28, backgroundColor: 'rgba(255, 253, 251, 0.3)' }} />

                <Box sx={{ textAlign: 'center', flex: 1 }}>
                  <EmojiEventsIcon sx={{ fontSize: 24, color: '#F6E3D5', mb: 0.3 }} />
                  <Typography variant="caption" sx={{ display: 'block', fontWeight: 900, color: '#FFFDFB', fontSize: '0.78rem' }}>
                    100/100
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#F6E3D5', fontSize: '0.68rem', fontWeight: 600 }}>
                    Board Rate
                  </Typography>
                </Box>
              </Box>

              {/* Crisp #FFFDFB Inner "Featured Batch" Card (Rounded 20px-24px) */}
              <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: { xs: 'center' } }}>
                <Typography
                  variant="caption"
                  sx={{
                    fontWeight: 900,
                    color: '#F6E3D5',
                    mb: 1.2,
                    textTransform: 'uppercase',
                    letterSpacing: '0.08em',
                    alignSelf: 'flex-start',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 0.5,
                    textAlign: "center",
                    width: "100%"
                  }}
                >
                  ✦ Featured Batch Spotlight
                </Typography>

                <Paper
                  elevation={6}
                  sx={{
                    width: '100%',
                    maxWidth: 310,
                    borderRadius: '24px', // border-radius: 20px to 24px
                    overflow: 'hidden',
                    backgroundColor: '#FFFDFB', // Crisp Off-White Inner Card
                    color: '#2C221E', // Deep Espresso Charcoal
                    border: '1px solid #E8D5C8',
                    boxShadow: '0 16px 36px rgba(44, 34, 30, 0.22)',
                  }}
                >
                  {/* Full-Bleed Edge-to-Edge Card Thumbnail */}
                  <Box
                    sx={{
                      height: 155,
                      width: '100%',
                      backgroundImage: `url(${featuredCourse.thumbnail})`,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                      position: 'relative',
                    }}
                  >
                    <Chip
                      label="Most Enrolled"
                      size="small"
                      sx={{
                        position: 'absolute',
                        top: 10,
                        right: 10,
                        backgroundColor: '#F2542D', // Vibrant Tangerine
                        color: '#FFFDFB',
                        fontWeight: 900,
                        fontSize: '0.68rem',
                        borderRadius: 9999,
                      }}
                    />
                  </Box>

                  <Box sx={{ p: 2.2 }}>
                    <Typography variant="subtitle1" fontWeight={900} sx={{ lineHeight: 1.2, mb: 0.4, color: '#2C221E' }}>
                      {language === 'hi' ? featuredCourse.titleHi : featuredCourse.title}
                    </Typography>
                    <Typography variant="caption" sx={{ color: '#6B5B53', display: 'block', mb: 2, fontWeight: 600 }}>
                      {language === 'hi' ? 'संधि, समास व बोर्ड परीक्षा मास्टरक्लास' : 'Sandhi, Samas & Board Exam Drill'}
                    </Typography>

                    {/* Actions: View Syllabus & Enroll */}
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                      <Button
                        component={Link}
                        href={`/courses/${featuredCourse.id}`}
                        variant="outlined"
                        fullWidth
                        size="small"
                        endIcon={<ArrowForwardIcon sx={{ fontSize: '13px !important' }} />}
                        sx={{
                          borderRadius: 9999,
                          fontWeight: 800,
                          fontSize: '0.74rem',
                          letterSpacing: '0.03em',
                          py: 0.8,
                          borderColor: '#F2542D',
                          color: '#F2542D',
                          '&:hover': {
                            backgroundColor: 'rgba(242, 84, 45, 0.08)',
                            borderColor: '#F2542D',
                          },
                        }}
                      >
                        {language === 'hi' ? '३-माह पाठ्यक्रम विवरण' : 'View 3-Month Syllabus'}
                      </Button>

                      <Button
                        fullWidth
                        variant="contained"
                        startIcon={<ShoppingBagIcon sx={{ fontSize: 16 }} />}
                        onClick={() => setSelectedBatchForPurchase(featuredCourse)}
                        sx={{
                          backgroundColor: '#F2542D',
                          color: '#FFFDFB',
                          borderRadius: 9999,
                          py: 0.9,
                          fontWeight: 900,
                          fontSize: '0.78rem',
                          letterSpacing: '0.04em',
                          '&:hover': {
                            backgroundColor: '#D9431E',
                          },
                        }}
                      >
                        ₹{featuredCourse.price} • {t.batches.enrollBtn}
                      </Button>
                    </Box>
                  </Box>
                </Paper>
              </Box>
            </Grid>
          </Grid>
        </Paper>
      </Container>

      {/* Course Purchase Modal */}
      {selectedBatchForPurchase && (
        <CoursePurchaseModal
          open={!!selectedBatchForPurchase}
          course={selectedBatchForPurchase}
          onClose={() => setSelectedBatchForPurchase(null)}
        />
      )}
    </Box>
  );
};
