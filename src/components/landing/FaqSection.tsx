import React, { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  useTheme,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useLanguage } from '../../context/LanguageContext';
import { useThemeMode } from '../../context/ThemeModeContext';

export const FaqSection: React.FC = () => {
  const { t, language } = useLanguage();
  const { mode } = useThemeMode();
  const theme = useTheme();

  const [expanded, setExpanded] = useState<string | false>('panel1');

  const handleChange = (panel: string) => (event: React.SyntheticEvent, isExpanded: boolean) => {
    setExpanded(isExpanded ? panel : false);
  };

  const faqs = [
    { id: 'panel1', q: t.faq.q1, a: t.faq.a1 },
    { id: 'panel2', q: t.faq.q2, a: t.faq.a2 },
    { id: 'panel3', q: t.faq.q3, a: t.faq.a3 },
    { id: 'panel4', q: t.faq.q4, a: t.faq.a4 },
  ];

  return (
    <Box
      id="faq"
      sx={{
        py: { xs: 8, md: 12 },
        backgroundColor: '#F6E3D5', // Warm Sand / Soft Peach
        borderTop: '1px solid #E8D5C8',
        borderBottom: '1px solid #E8D5C8',
      }}
    >
      <Container maxWidth="md">
        <Box sx={{ textAlign: 'center', mb: 6 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1, mb: 1 }}>
            <Typography sx={{ color: '#F2542D', fontSize: '1.2rem' }}>✳</Typography>
            <Typography
              component="span"
              sx={{
                fontFamily: '"Caveat", cursive',
                fontSize: '1.8rem',
                color: '#F2542D',
                fontWeight: 700,
              }}
            >
              {language === 'hi' ? 'शंका समाधान ~' : 'Clear answers ~'}
            </Typography>
            <Typography sx={{ color: '#F68CB4', fontSize: '1.2rem' }}>✦</Typography>
          </Box>

          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: '2.2rem', sm: '2.8rem', md: '3.2rem' },
              fontWeight: 900,
              letterSpacing: '-0.03em',
              color: '#2C221E', // Deep Espresso Charcoal
              textTransform: 'uppercase',
              mb: 1.5,
            }}
          >
            {t.faq.title}
          </Typography>
          <Typography variant="body1" sx={{ color: '#6B5B53', fontSize: '1.05rem' }}>
            {t.faq.subtitle}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {faqs.map((faq) => (
            <Accordion
              key={faq.id}
              expanded={expanded === faq.id}
              onChange={handleChange(faq.id)}
              elevation={2}
              sx={{
                borderRadius: '20px !important', // border-radius: 20px to 24px
                border: '1px solid',
                borderColor: expanded === faq.id ? '#F2542D' : '#E8D5C8',
                backgroundColor: '#FFFDFB', // Crisp Off-White Inner Card
                boxShadow: expanded === faq.id ? '0 10px 25px rgba(242, 84, 45, 0.12)' : '0 4px 14px rgba(44, 34, 30, 0.04)',
                '&::before': { display: 'none' },
                transition: 'all 0.2s ease',
              }}
            >
              <AccordionSummary
                expandIcon={<ExpandMoreIcon sx={{ color: '#F2542D' }} />}
                sx={{ px: 3, py: 1.2 }}
              >
                <Typography variant="subtitle1" fontWeight={800} sx={{ color: '#2C221E' }}>
                  {faq.q}
                </Typography>
              </AccordionSummary>
              <AccordionDetails sx={{ px: 3, pb: 3, pt: 0 }}>
                <Typography variant="body2" sx={{ color: '#6B5B53', lineHeight: 1.7, fontSize: '0.96rem', fontWeight: 500 }}>
                  {faq.a}
                </Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </Box>
      </Container>
    </Box>
  );
};
