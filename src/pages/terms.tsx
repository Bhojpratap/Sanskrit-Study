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
import GavelIcon from '@mui/icons-material/Gavel';
import SecurityIcon from '@mui/icons-material/Security';
import CopyrightIcon from '@mui/icons-material/Copyright';
import SchoolIcon from '@mui/icons-material/School';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import WarningAmberIcon from '@mui/icons-material/WarningAmber';
import BalanceIcon from '@mui/icons-material/Balance';
import { Navbar } from '../components/common/Navbar';
import { Footer } from '../components/common/Footer';
import { useLanguage } from '../context/LanguageContext';
import { paletteTokens } from '../theme';

export default function TermsPage() {
  const { t, language } = useLanguage();
  const theme = useTheme();

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: paletteTokens.bgPrimary }}>
      <Head>
        <title>
          {language === 'hi' ? 'सेवा की शर्तें एवं छात्र अनुबंध' : 'Terms & Conditions | Student Agreement'} | {t.brand.name}
        </title>
        <meta
          name="description"
          content="Terms and Conditions, Student Code of Conduct, and Intellectual Property Protection for Sanskrit Study by Acharya Girdhari Narayan Sahu."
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

          {/* Editorial Page Header Card */}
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
                backgroundColor: paletteTokens.coral,
                opacity: 0.18,
                filter: 'blur(60px)',
                pointerEvents: 'none',
              }}
            />

            <Box sx={{ position: 'relative', zIndex: 1, maxWidth: 800 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 1.8 }}>
                <Chip
                  icon={<GavelIcon sx={{ fontSize: '1rem !important', color: '#FFFDFB !important' }} />}
                  label={language === 'hi' ? 'कानूनी अनुबंध एवं नियम' : 'Legal Terms & Student Accord'}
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
                  label={language === 'hi' ? 'आईटी अधिनियम २००० व २०२१ संरेखित' : 'IT Act 2000 & 2021 Compliant'}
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
                {language === 'hi' ? 'सेवा की शर्तें एवं छात्र अनुबंध' : 'Terms & Conditions'}
              </Typography>

              <Typography variant="body1" sx={{ color: '#E8D5C8', lineHeight: 1.7, fontSize: { xs: '0.98rem', md: '1.08rem' } }}>
                {language === 'hi'
                  ? 'आचार्य गिरधारी नारायण साहु द्वारा संचालित संस्कृत स्टडी में आपका स्वागत है। यह अनुबंध भारत सरकार के सूचना प्रौद्योगिकी अधिनियम २००० तथा डिजिटल व्यक्तिगत डेटा संरक्षण अधिनियम २०२३ के अनुरूप छात्र, अभिभावक, शिक्षक एवं मंच के अधिकारों व सुरक्षा को सुनिश्चित करता है।'
                  : 'Welcome to Sanskrit Study, operated by Acharya Girdhari Narayan Sahu. This agreement establishes binding terms governed by the Indian Information Technology Act, 2000, and consumer protection mandates to safeguard the teacher, software platform, and students.'}
              </Typography>
              <Typography variant="caption" sx={{ display: 'block', mt: 2, color: paletteTokens.apricot, fontWeight: 700 }}>
                {language === 'hi' ? 'अंतिम अद्यतन: १५ नवम्बर २०२६ • प्रभावी तिथि: तत्काल' : 'Last Updated: November 15, 2026 • Effective Immediately'}
              </Typography>
            </Box>
          </Paper>

          {/* Legal Clauses Paper */}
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
            {/* Clause 1: Electronic Record & Acceptance */}
            <Box sx={{ mb: 5 }}>
              <Typography variant="h5" fontWeight={900} sx={{ color: paletteTokens.textPrimary, letterSpacing: '-0.02em', mb: 1.5 }}>
                1. {language === 'hi' ? 'इलेक्ट्रॉनिक अनुबंध एवं स्वीकृति (Acceptance of Terms)' : '1. Electronic Record & Acceptance of Terms'}
              </Typography>
              <Typography variant="body1" sx={{ color: paletteTokens.textMuted, lineHeight: 1.8, mb: 2 }}>
                {language === 'hi'
                  ? 'यह दस्तावेज सूचना प्रौद्योगिकी अधिनियम, २००० तथा उसके अंतर्गत लागू नियमों (IT Rules, 2021) के अनुसार एक वैध इलेक्ट्रॉनिक अनुबंध है। वेबसाइट पर पंजीकरण, पाठ्यक्रम क्रय अथवा किसी भी लाइव/रिकॉर्डेड क्लास में भाग लेकर आप इन शर्तों के प्रति अपनी पूर्ण सहमति व्यक्त करते हैं।'
                  : 'This document is an electronic record generated in terms of the Information Technology Act, 2000, and the relevant rules thereunder, including the Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021. By registering, enrolling, or accessing any service of Sanskrit Study, you agree to be bound by these terms.'}
              </Typography>
            </Box>

            <Divider sx={{ my: 4, borderColor: paletteTokens.borderDivider }} />

            {/* Clause 2: Student Age & Guardian Consent */}
            <Box sx={{ mb: 5 }}>
              <Typography variant="h5" fontWeight={900} sx={{ color: paletteTokens.coral, letterSpacing: '-0.02em', mb: 1.5 }}>
                2. {language === 'hi' ? 'अभिभावक सहमति एवं आयु पात्रता (Parental / Guardian Consent for Minors)' : '2. Age Eligibility & Parental / Guardian Consent'}
              </Typography>
              <Typography variant="body1" sx={{ color: paletteTokens.textMuted, lineHeight: 1.8, mb: 2 }}>
                {language === 'hi'
                  ? 'कक्षा ६ से १०वीं के विद्यार्थी सामान्यतः १८ वर्ष से कम आयु के होते हैं। डिजिटल व्यक्तिगत डेटा संरक्षण अधिनियम २०२३ (DPDP Act, 2023) के अनुपालन में, ऐसे सभी अवयस्क (Minor) छात्रों का पंजीकरण उनके माता-पिता अथवा विधिक अभिभावक की सहमति एवं देखरेख में होना अनिवार्य है। अभिभावक छात्र की फीस अदायगी एवं कक्षा आचरण हेतु उत्तरदायी होंगे।'
                  : 'Courses in Class 6th to 10th primarily serve minor students (under the age of 18). In compliance with the Digital Personal Data Protection Act, 2023 (DPDP Act, 2023), any registration or enrollment of a minor must be performed with the informed consent and supervision of a parent or lawful guardian, who assumes full responsibility for compliance.'}
              </Typography>
            </Box>

            <Divider sx={{ my: 4, borderColor: paletteTokens.borderDivider }} />

            {/* Clause 3: Intellectual Property & Copyright Protection (CRITICAL FOR TEACHER SAFETY) */}
            <Box sx={{ mb: 5 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2, mb: 1.5 }}>
                <CopyrightIcon sx={{ color: paletteTokens.coral, fontSize: 28 }} />
                <Typography variant="h5" fontWeight={900} sx={{ color: paletteTokens.textPrimary, letterSpacing: '-0.02em' }}>
                  3. {language === 'hi' ? 'बौद्धिक संपदा एवं कॉपीराइट संरक्षण (Proprietary IP & Anti-Piracy Protection)' : '3. Intellectual Property, Copyright & Anti-Piracy Protection'}
                </Typography>
              </Box>
              <Typography variant="body1" sx={{ color: paletteTokens.textMuted, lineHeight: 1.8, mb: 2 }}>
                {language === 'hi'
                  ? 'आचार्य गिरधारी नारायण साहु द्वारा निर्मित सभी लाइव व्याख्यान, रिकॉर्डेड वीडियो, पाणिनीय व्याकरण सूत्र, हस्तलिखित व मुद्रित पीडीएफ नोट्स, कार्यपत्रिकाएं, टेस्ट सीरीज एवं पाठ्यक्रम संरचना भारतीय कॉपीराइट अधिनियम, १९५७ (Copyright Act, 1957) के अंतर्गत पूर्णतः संरक्षित हैं।'
                  : 'All content, including live video sessions, recorded lectures, Paninian grammatical formulations, Devanagari notes, study worksheets, mock papers, video player mechanisms, and course materials, are the sole intellectual property of Acharya Girdhari Narayan Sahu and Sanskrit Study, protected under the Indian Copyright Act, 1957.'}
              </Typography>

              {/* Red Alert Warning Box */}
              <Box
                sx={{
                  p: 3,
                  borderRadius: '18px',
                  backgroundColor: 'rgba(242, 84, 45, 0.08)',
                  border: `2px solid ${paletteTokens.coral}`,
                  mb: 2,
                }}
              >
                <Typography variant="subtitle2" fontWeight={900} sx={{ color: paletteTokens.coral, mb: 1, display: 'flex', alignItems: 'center', gap: 1 }}>
                  <WarningAmberIcon fontSize="small" />
                  {language === 'hi' ? 'सख्त निषेध एवं कानूनी चेतावनी:' : 'Strictly Prohibited Actions & Legal Recourse:'}
                </Typography>
                <List dense disablePadding>
                  <ListItem disableGutters sx={{ py: 0.5 }}>
                    <ListItemIcon sx={{ minWidth: 28 }}>
                      <SecurityIcon sx={{ color: paletteTokens.coral, fontSize: 18 }} />
                    </ListItemIcon>
                    <ListItemText
                      primary={
                        language === 'hi'
                          ? 'कक्षा अथवा स्क्रीन की अनधिकृत रिकॉर्डिंग (Screen Recording), वीडियो डाउनलोडिंग, स्क्रीनशॉट का व्यावसायिक वितरण पूर्णतः निषिद्ध है।'
                          : 'Unauthorized screen recording, video extraction, software ripping, or sharing lecture clips on YouTube/Telegram/WhatsApp is strictly forbidden.'
                      }
                      primaryTypographyProps={{ fontSize: '0.9rem', fontWeight: 700, color: paletteTokens.textPrimary }}
                    />
                  </ListItem>
                  <ListItem disableGutters sx={{ py: 0.5 }}>
                    <ListItemIcon sx={{ minWidth: 28 }}>
                      <SecurityIcon sx={{ color: paletteTokens.coral, fontSize: 18 }} />
                    </ListItemIcon>
                    <ListItemText
                      primary={
                        language === 'hi'
                          ? 'एक लॉगिन क्रेडेंशियल को एक से अधिक व्यक्तियों द्वारा साझा (Account Sharing) करना वर्जित है।'
                          : 'Account sharing or transmitting login credentials to third parties is grounds for immediate termination without refund.'
                      }
                      primaryTypographyProps={{ fontSize: '0.9rem', fontWeight: 700, color: paletteTokens.textPrimary }}
                    />
                  </ListItem>
                  <ListItem disableGutters sx={{ py: 0.5 }}>
                    <ListItemIcon sx={{ minWidth: 28 }}>
                      <SecurityIcon sx={{ color: paletteTokens.coral, fontSize: 18 }} />
                    </ListItemIcon>
                    <ListItemText
                      primary={
                        language === 'hi'
                          ? 'उल्लंघन की स्थिति में बिना किसी पूर्व सूचना के छात्र का खाता स्थायी रूप से निष्कासित किया जाएगा तथा भारतीय कानून अंतर्गत दंडात्मक व आर्थिक क्षतिपूर्ति का कानूनी वाद दायर किया जाएगा।'
                          : 'Any infringement shall result in immediate account revocation without refund and prosecution under civil and criminal provisions of the Indian Copyright Act, 1957.'
                      }
                      primaryTypographyProps={{ fontSize: '0.9rem', fontWeight: 700, color: paletteTokens.textPrimary }}
                    />
                  </ListItem>
                </List>
              </Box>
            </Box>

            <Divider sx={{ my: 4, borderColor: paletteTokens.borderDivider }} />

            {/* Clause 4: Live Classroom Decorum & Code of Conduct */}
            <Box sx={{ mb: 5 }}>
              <Typography variant="h5" fontWeight={900} sx={{ color: paletteTokens.textPrimary, letterSpacing: '-0.02em', mb: 1.5 }}>
                4. {language === 'hi' ? 'लाइव क्लास मर्यादा एवं छात्र आचरण संहिता (Classroom Decorum & Code of Conduct)' : '4. Live Classroom Decorum & Code of Conduct'}
              </Typography>
              <Typography variant="body1" sx={{ color: paletteTokens.textMuted, lineHeight: 1.8, mb: 2 }}>
                {language === 'hi'
                  ? 'संस्कृत भाषा की गरिमा एवं गुरु-शिष्य परंपरा का सम्मान सर्वोच्च है। लाइव इंटरैक्टिव क्लास के दौरान किसी भी प्रकार की अनुचित टिप्पणी, अशालीन भाषा, सहपाठियों अथवा आचार्य जी के प्रति असम्मानजनक व्यवहार करने वाले छात्र को तत्काल लाइव सत्र से निष्कासित करने का पूर्ण अधिकार आचार्य जी एवं व्यवस्थापक के पास सुरक्षित है।'
                  : 'In upholding the sanctity of classical Sanskrit scholarship, students are expected to maintain courteous decorum during live interactive sessions. Sanskrit Study reserves the absolute right to suspend or remove any student who engages in cyberbullying, harassment, abusive language, or disruptive conduct, with zero refund liability.'}
              </Typography>
            </Box>

            <Divider sx={{ my: 4, borderColor: paletteTokens.borderDivider }} />

            {/* Clause 5: Fees, Access Duration & Refund Policy */}
            <Box sx={{ mb: 5 }}>
              <Typography variant="h5" fontWeight={900} sx={{ color: paletteTokens.textPrimary, letterSpacing: '-0.02em', mb: 1.5 }}>
                5. {language === 'hi' ? 'पाठ्यक्रम शुल्क, वैधता एवं रिफंड नीति (Fees, 3-Month Access & Refund Terms)' : '5. Fees, 3-Month Access & Refund Policy'}
              </Typography>
              <Typography variant="body1" sx={{ color: paletteTokens.textMuted, lineHeight: 1.8, mb: 1.5 }}>
                {language === 'hi'
                  ? 'प्रत्येक बैच में प्रवेश ३ माह (12 सप्ताह) के निर्धारित पाठ्यक्रम के लिए मान्य होता है। छात्र को लाइव कक्षाएं, रिकॉर्डेड वीडियो एवं नोट्स उपलब्ध कराए जाते हैं।'
                  : 'Enrollment grants personal, non-exclusive access to the specified 3-month (12-week) curriculum. Fees are payable in advance through secured electronic payment mechanisms.'}
              </Typography>
              <Typography variant="body1" sx={{ color: paletteTokens.textMuted, lineHeight: 1.8 }}>
                {language === 'hi'
                  ? 'रिफंड नीति: पाठ्यक्रम प्रारंभ होने से पूर्व यदि छात्र नामांकन रद्द करना चाहे तो ७ दिनों के भीतर शत-प्रतिशत शुल्क वापसी की जा सकती है। यदि छात्र ने लाइव कक्षाएं अथवा रिकॉर्डेड लेक्चर्स देखना प्रारंभ कर दिया है, तो डिजिटल सामग्री की खपत के कारण शुल्क वापसी देय नहीं होगी।'
                  : 'Refund Policy: A 100% money-back guarantee applies within 7 days of enrollment provided fewer than 2 live or recorded lectures have been accessed. Once comprehensive course recordings, downloadable PDFs, or curriculum assets have been extensively viewed, fees are non-refundable.'}
              </Typography>
            </Box>

            <Divider sx={{ my: 4, borderColor: paletteTokens.borderDivider }} />

            {/* Clause 6: Disclaimer of Academic Outcomes */}
            <Box sx={{ mb: 5 }}>
              <Typography variant="h5" fontWeight={900} sx={{ color: paletteTokens.textPrimary, letterSpacing: '-0.02em', mb: 1.5 }}>
                6. {language === 'hi' ? 'शैक्षणिक परीक्षा परिणाम अस्वीकरण (Academic Outcome Disclaimer)' : '6. Academic Outcome Disclaimer'}
              </Typography>
              <Typography variant="body1" sx={{ color: paletteTokens.textMuted, lineHeight: 1.8 }}>
                {language === 'hi'
                  ? 'यद्यपि आचार्य गिरधारी नारायण साहु जी विगत २०+ वर्षों के अपने अद्वितीय अध्यापन अनुभव द्वारा बोर्ड परीक्षा में १००/१०० अंक प्राप्त करने की सर्वोत्तम रणनीति प्रदान करते हैं, तथापि छात्र का अंतिम परीक्षा परिणाम छात्र के व्यक्तिगत स्वाध्याय, गृहकार्य, उपस्थिति एवं संबंधित शिक्षा बोर्ड (CBSE / State Board) के स्वतंत्र मूल्यांकन पर निर्भर करता है।'
                  : 'While Sanskrit Study and Acharya Girdhari Narayan Sahu provide verified pedagogical masterclasses aimed at achieving 100/100 board scores, actual academic performance is dependent upon the individual student’s diligent self-study, homework submission, consistency, and official examination board evaluation.'}
              </Typography>
            </Box>

            <Divider sx={{ my: 4, borderColor: paletteTokens.borderDivider }} />

            {/* Clause 7: Platform Uptime & Software Limitation of Liability */}
            <Box sx={{ mb: 5 }}>
              <Typography variant="h5" fontWeight={900} sx={{ color: paletteTokens.textPrimary, letterSpacing: '-0.02em', mb: 1.5 }}>
                7. {language === 'hi' ? 'सॉफ्टवेयर सेवा एवं दायित्व की सीमा (Platform Uptime & Limitation of Liability)' : '7. Platform Uptime & Software Limitation of Liability'}
              </Typography>
              <Typography variant="body1" sx={{ color: paletteTokens.textMuted, lineHeight: 1.8 }}>
                {language === 'hi'
                  ? 'सॉफ्टवेयर कंपनी एवं मंच निर्बाध सेवा प्रदान करने के लिए प्रतिबद्ध हैं। तथापि, इंटरनेट सेवा प्रदाता (ISP) की विफलता, विद्युत व्यवधान अथवा छात्र के डिवाइस में तकनीकी असंगति के कारण होने वाले किसी भी अस्थायी रुकावट के लिए मंच उत्तरदायी नहीं होगा।'
                  : 'Sanskrit Study operates with modern cloud infrastructure. However, the platform shall not be held liable for interruptions caused by student internet failures, third-party ISP outages, hardware incompatibilities, or force majeure events.'}
              </Typography>
            </Box>

            <Divider sx={{ my: 4, borderColor: paletteTokens.borderDivider }} />

            {/* Clause 8: Statutory Grievance Redressal Mechanism (Mandatory under Indian IT Rules) */}
            <Box sx={{ mb: 2 }}>
              <Typography variant="h5" fontWeight={900} sx={{ color: paletteTokens.coral, letterSpacing: '-0.02em', mb: 1.5 }}>
                8. {language === 'hi' ? 'शिकायत निवारण अधिकारी (Grievance Redressal Officer)' : '8. Grievance Redressal Officer (IT Rules, 2021)'}
              </Typography>
              <Typography variant="body1" sx={{ color: paletteTokens.textMuted, lineHeight: 1.8, mb: 2 }}>
                {language === 'hi'
                  ? 'सूचना प्रौद्योगिकी (मध्यवर्ती दिशानिर्देश एवं डिजिटल मीडिया आचार संहिता) नियम, २०२१ के अनुपालन में छात्र अथवा अभिभावक अपनी किसी भी वैधानिक शिकायत हेतु हमारे अधिकृत शिकायत अधिकारी से संपर्क कर सकते हैं:'
                  : 'In accordance with Rule 3(2) of the Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021, grievances may be directed to our designated Grievance Officer:'}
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
                  {language === 'hi' ? 'शिकायत अधिकारी: आचार्य गिरधारी नारायण साहु' : 'Grievance Officer: Acharya Girdhari Narayan Sahu'}
                </Typography>
                <Typography variant="body2" sx={{ color: paletteTokens.textMuted, mt: 0.5 }}>
                  Sanskrit Study EdTech Platform • Email: grievance@sanskritstudy.com / contact@sanskritstudy.com
                </Typography>
                <Typography variant="caption" sx={{ color: paletteTokens.coral, fontWeight: 800, display: 'block', mt: 0.5 }}>
                  {language === 'hi' ? 'प्राप्ति के २४ घंटे के भीतर पावती एवं १५ दिनों में पूर्ण समाधान।' : 'Acknowledgment within 24 hours; resolution within 15 days as prescribed by law.'}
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

