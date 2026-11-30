import React from 'react';
import Head from 'next/head';
import Link from 'next/link';
import {
  Box,
  Container,
  Typography,
  Paper,
  Button,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  useTheme,
  Chip,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import PrivacyTipIcon from '@mui/icons-material/PrivacyTip';
import LockIcon from '@mui/icons-material/Lock';
import ChildCareIcon from '@mui/icons-material/ChildCare';
import StorageIcon from '@mui/icons-material/Storage';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import MarkEmailReadIcon from '@mui/icons-material/MarkEmailRead';
import { Navbar } from '../components/common/Navbar';
import { Footer } from '../components/common/Footer';
import { useLanguage } from '../context/LanguageContext';
import { paletteTokens } from '../theme';

export default function PrivacyPolicyPage() {
  const { t, language } = useLanguage();
  const theme = useTheme();

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: paletteTokens.bgPrimary }}>
      <Head>
        <title>
          {language === 'hi' ? 'गोपनीयता नीति (Privacy Policy)' : 'Privacy Policy | Data Protection'} | {t.brand.name}
        </title>
        <meta
          name="description"
          content="Privacy Policy and Digital Personal Data Protection (DPDP Act 2023) commitments for Sanskrit Study."
        />
      </Head>

      <Navbar />

      <Box component="main" sx={{ flexGrow: 1, py: { xs: 5, md: 8 } }}>
        <Container maxWidth="lg">
          {/* Back Button */}
          <Box sx={{ mb: 3 }}>
            <Button
              component={Link}
              href="/"
              startIcon={<ArrowBackIcon />}
              size="small"
              sx={{
                borderRadius: 9999,
                color: paletteTokens.textMuted,
                fontWeight: 800,
                textTransform: 'none',
                '&:hover': { color: paletteTokens.coral, backgroundColor: 'rgba(242, 84, 45, 0.06)' },
              }}
            >
              {language === 'hi' ? 'मुख्य पृष्ठ पर वापस' : 'Back to Home'}
            </Button>
          </Box>

          {/* Page Banner Header */}
          <Paper
            elevation={0}
            sx={{
              p: { xs: 4, sm: 5, md: 6 },
              borderRadius: '24px',
              backgroundColor: '#2C221E',
              color: '#FFFDFB',
              border: `1px solid ${paletteTokens.borderDivider}`,
              mb: 5,
              position: 'relative',
              overflow: 'hidden',
              boxShadow: '0 16px 40px rgba(44, 34, 30, 0.16)',
            }}
          >
            {/* Ambient Background Glows */}
            <Box
              sx={{
                position: 'absolute',
                top: -80,
                right: -80,
                width: 320,
                height: 320,
                borderRadius: '50%',
                backgroundColor: paletteTokens.pink,
                opacity: 0.18,
                filter: 'blur(60px)',
                pointerEvents: 'none',
              }}
            />

            <Box sx={{ position: 'relative', zIndex: 1, maxWidth: 820 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.8, flexWrap: 'wrap' }}>
                <Chip
                  icon={<PrivacyTipIcon sx={{ fontSize: '1rem !important', color: '#FFFDFB !important' }} />}
                  label={language === 'hi' ? 'गोपनीयता एवं डेटा सुरक्षा' : 'Data Privacy & Security'}
                  size="small"
                  sx={{
                    backgroundColor: paletteTokens.coral,
                    color: '#FFFDFB',
                    fontWeight: 900,
                    borderRadius: 9999,
                    fontSize: '0.72rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.04em',
                  }}
                />
                <Chip
                  label={language === 'hi' ? 'DPDP अधिनियम २०२३ अनुपालन' : 'DPDP Act 2023 Compliant'}
                  size="small"
                  sx={{
                    backgroundColor: 'rgba(255, 253, 251, 0.12)',
                    color: paletteTokens.apricot,
                    border: `1px solid ${paletteTokens.apricot}`,
                    fontWeight: 800,
                    borderRadius: 9999,
                    fontSize: '0.72rem',
                  }}
                />
              </Box>

              <Typography
                variant="h2"
                sx={{
                  fontSize: { xs: '2.2rem', sm: '3rem', md: '3.6rem' },
                  fontWeight: 900,
                  letterSpacing: '-0.03em',
                  lineHeight: 1.1,
                  color: '#FFFDFB',
                  mb: 2,
                  textTransform: 'uppercase',
                }}
              >
                {language === 'hi' ? 'गोपनीयता नीति (Privacy Policy)' : 'Privacy Policy'}
              </Typography>

              <Typography variant="body1" sx={{ color: '#E8D5C8', lineHeight: 1.7, fontSize: { xs: '0.98rem', md: '1.08rem' } }}>
                {language === 'hi'
                  ? 'संस्कृत स्टडी भारत के डिजिटल व्यक्तिगत डेटा संरक्षण अधिनियम २०२३ (DPDP Act, 2023) तथा सूचना प्रौद्योगिकी अधिनियम २००० के अंतर्गत छात्रों एवं अभिभावकों के डेटा की संपूर्ण गोपनीयता, सुरक्षा एवं पारदर्शिता की रक्षा के प्रति दृढ़ता से समर्पित है।'
                  : 'Sanskrit Study is committed to the highest standards of data security, lawful processing, and child privacy under the Digital Personal Data Protection Act, 2023 (DPDP Act, 2023) and the Information Technology Act, 2000.'}
              </Typography>
              <Typography variant="caption" sx={{ display: 'block', mt: 2, color: paletteTokens.apricot, fontWeight: 700 }}>
                {language === 'hi' ? 'अंतिम अद्यतन: १५ नवम्बर २०२६ • प्रभावी तिथि: तत्काल' : 'Last Updated: November 15, 2026 • Effective Immediately'}
              </Typography>
            </Box>
          </Paper>

          {/* Privacy Content Details */}
          <Paper
            elevation={0}
            sx={{
              p: { xs: 3.5, sm: 5, md: 6 },
              borderRadius: '24px',
              backgroundColor: theme.palette.mode === 'light' ? '#FFFDFB' : '#2A201B',
              border: `1px solid ${paletteTokens.borderDivider}`,
              boxShadow: '0 8px 32px rgba(44, 34, 30, 0.05)',
            }}
          >
            {/* Section 1: Information Collected */}
            <Box sx={{ mb: 5 }}>
              <Typography variant="h5" fontWeight={900} sx={{ color: paletteTokens.textPrimary, letterSpacing: '-0.02em', mb: 1.5 }}>
                1. {language === 'hi' ? 'हम कौन-सी जानकारी एकत्र करते हैं (Information We Collect)' : '1. Information We Collect'}
              </Typography>
              <Typography variant="body1" sx={{ color: paletteTokens.textMuted, lineHeight: 1.8, mb: 2 }}>
                {language === 'hi'
                  ? 'हम केवल वही जानकारी एकत्र करते हैं जो छात्र की शिक्षा, लाइव क्लास प्रविष्टि तथा पोर्टल संचालन हेतु अनिवार्य है:'
                  : 'We collect only the minimal information strictly required to deliver academic services and maintain platform security:'}
              </Typography>
              <List dense disablePadding>
                <ListItem disableGutters sx={{ py: 0.5 }}>
                  <ListItemIcon sx={{ minWidth: 28 }}>
                    <VerifiedUserIcon sx={{ color: paletteTokens.coral, fontSize: 18 }} />
                  </ListItemIcon>
                  <ListItemText
                    primary={language === 'hi' ? 'पहचान एवं संपर्क विवरण: छात्र का नाम, ईमेल पता, मोबाइल नंबर (व्हाट्सएप हेतु) एवं कक्षा/ग्रेड।' : 'Identity & Contact Data: Student full name, email address, WhatsApp mobile number, grade/class.'}
                    primaryTypographyProps={{ fontSize: '0.9rem', color: paletteTokens.textPrimary, fontWeight: 600 }}
                  />
                </ListItem>
                <ListItem disableGutters sx={{ py: 0.5 }}>
                  <ListItemIcon sx={{ minWidth: 28 }}>
                    <VerifiedUserIcon sx={{ color: paletteTokens.coral, fontSize: 18 }} />
                  </ListItemIcon>
                  <ListItemText
                    primary={language === 'hi' ? 'अकादमिक प्रगति डेटा: लाइव क्लास उपस्थिति, वीडियो वॉच टाइम, अध्याय टेस्ट स्कोर एवं शंका निवारण संदेश।' : 'Academic Progress Data: Live attendance logs, video replay watch-time percentage, chapter quiz scores.'}
                    primaryTypographyProps={{ fontSize: '0.9rem', color: paletteTokens.textPrimary, fontWeight: 600 }}
                  />
                </ListItem>
                <ListItem disableGutters sx={{ py: 0.5 }}>
                  <ListItemIcon sx={{ minWidth: 28 }}>
                    <VerifiedUserIcon sx={{ color: paletteTokens.coral, fontSize: 18 }} />
                  </ListItemIcon>
                  <ListItemText
                    primary={language === 'hi' ? 'तकनीकी डेटा: आईपी पता, ब्राउज़र प्रकार, डिवाइस विनिर्देश (केवल सुरक्षा व एकल-उपयोगकर्ता सत्यापन हेतु)।' : 'Technical Data: IP address, device type, browser specifications (used exclusively for fraud prevention and single-user session authentication).'}
                    primaryTypographyProps={{ fontSize: '0.9rem', color: paletteTokens.textPrimary, fontWeight: 600 }}
                  />
                </ListItem>
              </List>
            </Box>

            <Divider sx={{ my: 4, borderColor: paletteTokens.borderDivider }} />

            {/* Section 2: Special Child Protection under DPDP Act 2023 */}
            <Box sx={{ mb: 5 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2, mb: 1.5 }}>
                <ChildCareIcon sx={{ color: paletteTokens.coral, fontSize: 28 }} />
                <Typography variant="h5" fontWeight={900} sx={{ color: paletteTokens.coral, letterSpacing: '-0.02em' }}>
                  2. {language === 'hi' ? 'अवयस्क छात्रों की विशेष सुरक्षा (Protection of Children’s Personal Data - DPDP Act, 2023)' : '2. Protection of Children’s Personal Data (DPDP Act, 2023)'}
                </Typography>
              </Box>
              <Typography variant="body1" sx={{ color: paletteTokens.textMuted, lineHeight: 1.8, mb: 2 }}>
                {language === 'hi'
                  ? 'डिजिटल व्यक्तिगत डेटा संरक्षण अधिनियम २०२३ की धारा ९ के अनुपालन में, हम किसी भी अवयस्क (१८ वर्ष से कम आयु) छात्र के डेटा पर कोई लक्षित विज्ञापन (Targeted Advertising), व्यवहारिक ट्रैकिंग (Behavioral Profiling) अथवा ऐसा कोई कार्य नहीं करते जिससे छात्र के शारीरिक या मानसिक हित पर प्रतिकूल प्रभाव पड़े।'
                  : 'In rigorous compliance with Section 9 of the DPDP Act, 2023, Sanskrit Study does not engage in targeted behavioral advertising, psychological profiling, or commercial exploitation directed at any child or school-age student.'}
              </Typography>
            </Box>

            <Divider sx={{ my: 4, borderColor: paletteTokens.borderDivider }} />

            {/* Section 3: Absolute Prohibition on Selling Student Data */}
            <Box sx={{ mb: 5 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2, mb: 1.5 }}>
                <LockIcon sx={{ color: paletteTokens.coral, fontSize: 28 }} />
                <Typography variant="h5" fontWeight={900} sx={{ color: paletteTokens.textPrimary, letterSpacing: '-0.02em' }}>
                  3. {language === 'hi' ? 'डेटा की गोपनीयता: शून्य विक्रय नीति (We NEVER Sell Student Data)' : '3. Absolute Non-Disclosure: We Never Sell Student Data'}
                </Typography>
              </Box>
              <Typography variant="body1" sx={{ color: paletteTokens.textMuted, lineHeight: 1.8, mb: 2 }}>
                {language === 'hi'
                  ? 'संस्कृत स्टडी किसी भी तीसरे पक्ष (Third-Party Advertisers / Marketing Agencies) को छात्रों अथवा अभिभावकों का डेटा कभी नहीं बेचती और न ही किराए पर देती है। डेटा का उपयोग केवल और केवल संस्कृत अध्ययन की कक्षाएं संचालित करने के लिए किया जाता है।'
                  : 'Sanskrit Study maintains a zero-tolerance policy against commercializing student or parent contact details. We never sell, lease, or monetize personal information to external telemarketers, brokers, or ad platforms.'}
              </Typography>
            </Box>

            <Divider sx={{ my: 4, borderColor: paletteTokens.borderDivider }} />

            {/* Section 4: Secure Payment Gateway Compliance */}
            <Box sx={{ mb: 5 }}>
              <Typography variant="h5" fontWeight={900} sx={{ color: paletteTokens.textPrimary, letterSpacing: '-0.02em', mb: 1.5 }}>
                4. {language === 'hi' ? 'भुगतान सुरक्षा एवं वित्तीय डेटा (RBI & PCI-DSS Payment Gateway Security)' : '4. Payment Security & RBI Compliance'}
              </Typography>
              <Typography variant="body1" sx={{ color: paletteTokens.textMuted, lineHeight: 1.8 }}>
                {language === 'hi'
                  ? 'सभी ऑनलाइन लेनदेन (UPI, क्रेडिट/डेबिट कार्ड, नेट बैंकिंग) भारतीय रिज़र्व बैंक (RBI) द्वारा मान्यता प्राप्त एवं PCI-DSS प्रमाणित सुरक्षित पेमेंट गेटवे के माध्यम से संसाधित किए जाते हैं। संस्कृत स्टडी किसी भी छात्र या अभिभावक का कार्ड नंबर, सीवीवी या यूपीआई पिन कभी भी अपने सर्वर पर स्टोर नहीं करती।'
                  : 'All financial transactions (UPI, Credit/Debit cards, Net Banking) are securely routed through RBI-authorized, PCI-DSS Level 1 certified payment gateways. Sanskrit Study never stores or logs credit card numbers, CVVs, or banking credentials.'}
              </Typography>
            </Box>

            <Divider sx={{ my: 4, borderColor: paletteTokens.borderDivider }} />

            {/* Section 5: Student & Parent Rights under DPDP Act 2023 */}
            <Box sx={{ mb: 5 }}>
              <Typography variant="h5" fontWeight={900} sx={{ color: paletteTokens.textPrimary, letterSpacing: '-0.02em', mb: 1.5 }}>
                5. {language === 'hi' ? 'छात्र एवं अभिभावक के विधिक अधिकार (Your Rights as a Data Principal)' : '5. Student & Parent Rights (Data Principal Rights)'}
              </Typography>
              <Typography variant="body1" sx={{ color: paletteTokens.textMuted, lineHeight: 1.8, mb: 2 }}>
                {language === 'hi'
                  ? 'डीपीडीपी अधिनियम २०२३ के तहत प्रत्येक छात्र एवं अभिभावक को निम्नलिखित अधिकार प्राप्त हैं:'
                  : 'Under the DPDP Act, 2023, parents and students retain the following statutory rights:'}
              </Typography>
              <List dense disablePadding>
                <ListItem disableGutters sx={{ py: 0.5 }}>
                  <ListItemIcon sx={{ minWidth: 28 }}>
                    <VerifiedUserIcon sx={{ color: paletteTokens.coral, fontSize: 18 }} />
                  </ListItemIcon>
                  <ListItemText
                    primary={language === 'hi' ? 'अभिगम का अधिकार (Right to Access): अपनी व्यक्तिगत जानकारी का विवरण प्राप्त करना।' : 'Right to Access: Review summary of personal data held on record.'}
                    primaryTypographyProps={{ fontSize: '0.9rem', color: paletteTokens.textPrimary, fontWeight: 600 }}
                  />
                </ListItem>
                <ListItem disableGutters sx={{ py: 0.5 }}>
                  <ListItemIcon sx={{ minWidth: 28 }}>
                    <VerifiedUserIcon sx={{ color: paletteTokens.coral, fontSize: 18 }} />
                  </ListItemIcon>
                  <ListItemText
                    primary={language === 'hi' ? 'संशोधन एवं विलोपन का अधिकार (Right to Correction & Erasure): त्रुटिपूर्ण डेटा को ठीक कराना अथवा पाठ्यक्रम समाप्ति पश्चात डेटा हटवाना।' : 'Right to Correction & Erasure: Request immediate update or deletion of obsolete records.'}
                    primaryTypographyProps={{ fontSize: '0.9rem', color: paletteTokens.textPrimary, fontWeight: 600 }}
                  />
                </ListItem>
                <ListItem disableGutters sx={{ py: 0.5 }}>
                  <ListItemIcon sx={{ minWidth: 28 }}>
                    <VerifiedUserIcon sx={{ color: paletteTokens.coral, fontSize: 18 }} />
                  </ListItemIcon>
                  <ListItemText
                    primary={language === 'hi' ? 'सहमति वापस लेने का अधिकार (Right to Withdraw Consent): किसी भी समय अपनी सहमति वापस लेना।' : 'Right to Withdraw Consent: Revoke processing permissions at any time subject to legal retention obligations.'}
                    primaryTypographyProps={{ fontSize: '0.9rem', color: paletteTokens.textPrimary, fontWeight: 600 }}
                  />
                </ListItem>
              </List>
            </Box>

            <Divider sx={{ my: 4, borderColor: paletteTokens.borderDivider }} />

            {/* Section 6: Grievance Officer & Data Protection Contact */}
            <Box sx={{ mb: 2 }}>
              <Typography variant="h5" fontWeight={900} sx={{ color: paletteTokens.coral, letterSpacing: '-0.02em', mb: 1.5 }}>
                6. {language === 'hi' ? 'डेटा सुरक्षा एवं शिकायत संपर्क (Data Protection Officer & Redressal)' : '6. Data Protection & Grievance Contact'}
              </Typography>
              <Typography variant="body1" sx={{ color: paletteTokens.textMuted, lineHeight: 1.8, mb: 2 }}>
                {language === 'hi'
                  ? 'अपनी किसी भी गोपनीयता संबंधित शंका, डेटा हटाने की प्रार्थना अथवा वैधानिक शिकायत हेतु हमारे डेटा सुरक्षा अधिकारी से संपर्क करें:'
                  : 'For privacy requests, data deletion, or grievances, please reach our Data Protection Officer:'}
              </Typography>
              <Box
                sx={{
                  p: 2.5,
                  borderRadius: '16px',
                  backgroundColor: paletteTokens.bgSecondary,
                  border: `1px solid ${paletteTokens.borderDivider}`,
                }}
              >
                <Typography variant="subtitle2" fontWeight={900} sx={{ color: paletteTokens.textPrimary }}>
                  {language === 'hi' ? 'डेटा संरक्षण अधिकारी: आचार्य गिरधारी नारायण साहु' : 'Data Protection Officer: Acharya Girdhari Narayan Sahu'}
                </Typography>
                <Typography variant="body2" sx={{ color: paletteTokens.textMuted, mt: 0.5 }}>
                  Sanskrit Study Platform • Email: privacy@sanskritstudy.com / contact@sanskritstudy.com
                </Typography>
                <Typography variant="caption" sx={{ color: paletteTokens.coral, fontWeight: 800, display: 'block', mt: 0.5 }}>
                  {language === 'hi' ? 'कानून अनुसार सभी अनुरोधों का समाधान ३० दिनों के भीतर अनिवार्य रूप से किया जाता है।' : 'Statutory response turnaround within 30 days as prescribed by the DPDP Act, 2023.'}
                </Typography>
              </Box>
            </Box>
          </Paper>
        </Container>
      </Box>

      <Footer />
    </Box>
  );
}

