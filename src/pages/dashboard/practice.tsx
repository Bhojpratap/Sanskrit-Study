import React, { useState, useEffect } from 'react';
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
  Divider,
  Tabs,
  Tab,
  LinearProgress,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  useTheme,
  useMediaQuery,
  Card,
  CardContent,
  Tooltip,
} from '@mui/material';
import SportsEsportsIcon from '@mui/icons-material/SportsEsports';
import ExtensionIcon from '@mui/icons-material/Extension';
import QuizIcon from '@mui/icons-material/Quiz';
import PsychologyIcon from '@mui/icons-material/Psychology';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import StarIcon from '@mui/icons-material/Star';
import RefreshIcon from '@mui/icons-material/Refresh';
import ShuffleIcon from '@mui/icons-material/Shuffle';
import TimerIcon from '@mui/icons-material/Timer';
import HelpOutlineIcon from '@mui/icons-material/HelpOutline';
import LightbulbIcon from '@mui/icons-material/Lightbulb';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import CloseIcon from '@mui/icons-material/Close';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import FlashOnIcon from '@mui/icons-material/FlashOn';
import FormatListNumberedIcon from '@mui/icons-material/FormatListNumbered';
import VolumeUpIcon from '@mui/icons-material/VolumeUp';
import VolumeOffIcon from '@mui/icons-material/VolumeOff';
import MenuBookIcon from '@mui/icons-material/MenuBook';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import { DashboardLayout } from '../../components/dashboard/DashboardLayout';
import { useLanguage } from '../../context/LanguageContext';
import { useThemeMode } from '../../context/ThemeModeContext';
import { useAuth } from '../../context/AuthContext';
import { notify } from '../../utils/notify';
import { paletteTokens } from '../../theme';
import { sounds } from '../../utils/soundEffects';
import {
  vocabularyDatabase,
  sandhiDatabase,
  generateDhatuRoopPool,
  generateShabdRoopPool,
  sentenceJumbleDatabase,
  riddlesDatabase,
  megaPracticeSets,
  PracticeSetMeta,
  DhatuRoopItem,
  ShabdRoopItem,
} from '../../data/sanskritGamesData';

// Confetti trigger helper
const fireConfetti = async () => {
  if (typeof window !== 'undefined') {
    try {
      const confetti = (await import('canvas-confetti')).default;
      confetti({
        particleCount: 60,
        spread: 70,
        origin: { y: 0.65 },
        colors: ['#F2542D', '#F68CB4', '#F6B882', '#16A34A', '#2563EB'],
      });
    } catch {
      // fallback
    }
  }
};

// =========================================================
// GAME 1: शब्द मिलाप (SANSKRIT MEMORY MATCH WITH CATEGORIES)
// =========================================================
interface MemoryCard {
  id: string;
  pairId: number;
  text: string;
  sub: string;
  isFlipped: boolean;
  isMatched: boolean;
}

function MemoryGame({ onEarnPoints }: { onEarnPoints: (xp: number, gems?: number) => void }) {
  const { language } = useLanguage();
  const theme = useTheme();
  const [category, setCategory] = useState<'all' | 'animals' | 'nature' | 'daily' | 'family'>('all');
  const [cards, setCards] = useState<MemoryCard[]>([]);
  const [selected, setSelected] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [matches, setMatches] = useState(0);

  const initGame = (selectedCat = category) => {
    sounds.playFlip();
    const pool =
      selectedCat === 'all'
        ? vocabularyDatabase
        : vocabularyDatabase.filter((w) => w.category === selectedCat);

    // Pick 4 random words from pool
    const picked = [...pool].sort(() => Math.random() - 0.5).slice(0, 4);

    const generated: MemoryCard[] = [];
    picked.forEach((w) => {
      generated.push({
        id: `skt-${w.id}`,
        pairId: w.id,
        text: w.sanskrit,
        sub: 'संस्कृत',
        isFlipped: false,
        isMatched: false,
      });
      generated.push({
        id: `trans-${w.id}`,
        pairId: w.id,
        text: language === 'hi' ? w.hindi : w.english,
        sub: language === 'hi' ? w.english : w.hindi,
        isFlipped: false,
        isMatched: false,
      });
    });

    setCards(generated.sort(() => Math.random() - 0.5));
    setSelected([]);
    setMoves(0);
    setMatches(0);
  };

  useEffect(() => {
    initGame(category);
  }, [category, language]);

  const handleCardClick = (index: number) => {
    if (selected.length === 2 || cards[index].isFlipped || cards[index].isMatched) return;

    sounds.playFlip();
    const newCards = [...cards];
    newCards[index].isFlipped = true;
    setCards(newCards);

    const newSelected = [...selected, index];
    setSelected(newSelected);

    if (newSelected.length === 2) {
      setMoves((m) => m + 1);
      const [firstIdx, secondIdx] = newSelected;
      if (cards[firstIdx].pairId === cards[secondIdx].pairId) {
        // Matched!
        sounds.playCorrect(matches + 1);
        onEarnPoints(15, 2);
        setTimeout(() => {
          const matchedCards = [...newCards];
          matchedCards[firstIdx].isMatched = true;
          matchedCards[secondIdx].isMatched = true;
          setCards(matchedCards);
          setSelected([]);
          setMatches((m) => {
            const next = m + 1;
            if (next === 4) {
              sounds.playFanfare();
              fireConfetti();
              onEarnPoints(40, 5);
              notify.success(language === 'hi' ? 'शाबाश! आपने सभी 4 जोड़े मिला लिए (+40 XP)!' : 'Awesome! All 4 pairs matched (+40 XP)!');
            }
            return next;
          });
        }, 400);
      } else {
        sounds.playWrong();
        setTimeout(() => {
          const resetCards = [...newCards];
          resetCards[firstIdx].isFlipped = false;
          resetCards[secondIdx].isFlipped = false;
          setCards(resetCards);
          setSelected([]);
        }, 800);
      }
    }
  };

  return (
    <Box>
      {/* Category Pills & Shuffle Button */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 1, mb: 1.5 }}>
        <Box sx={{ display: 'flex', gap: 0.8, overflowX: 'auto', pb: 0.5, scrollbarWidth: 'none' }}>
          {[
            { key: 'all', label: language === 'hi' ? 'सभी शब्द (All)' : 'All Words' },
            { key: 'animals', label: language === 'hi' ? 'पशु-पक्षी' : 'Animals' },
            { key: 'nature', label: language === 'hi' ? 'प्रकृति' : 'Nature' },
            { key: 'daily', label: language === 'hi' ? 'दैनिक वस्तुएं' : 'Daily' },
            { key: 'family', label: language === 'hi' ? 'सम्बन्धी' : 'Family' },
          ].map((c) => (
            <Chip
              key={c.key}
              label={c.label}
              size="small"
              clickable
              onClick={() => setCategory(c.key as any)}
              sx={{
                fontWeight: 800,
                fontSize: '0.72rem',
                backgroundColor: category === c.key ? paletteTokens.coral : '#FDF4ED',
                color: category === c.key ? '#FFFDFB' : '#2C221E',
                border: '1px solid #E8D5C8',
              }}
            />
          ))}
        </Box>

        <Button
          size="small"
          onClick={() => initGame()}
          startIcon={<ShuffleIcon sx={{ fontSize: 16 }} />}
          sx={{
            fontWeight: 800,
            fontSize: '0.74rem',
            color: paletteTokens.coral,
            backgroundColor: '#FFFDFB',
            border: '1px solid #E8D5C8',
            borderRadius: 9999,
            px: 1.5,
            py: 0.4,
            '&:hover': { backgroundColor: '#FDF4ED', borderColor: paletteTokens.coral },
          }}
        >
          {language === 'hi' ? '🔀 नए 4 शब्द लाएं' : '🔀 Shuffle Words'}
        </Button>
      </Box>

      {/* Stats Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="caption" sx={{ color: paletteTokens.textMuted, fontWeight: 700 }}>
          {language === 'hi' ? 'कार्ड पलटें और सही अर्थ वाले कार्ड से जोड़ें' : 'Flip cards to match Sanskrit with English/Hindi'}
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Chip label={`${language === 'hi' ? 'प्रयास' : 'Moves'}: ${moves}`} size="small" sx={{ fontWeight: 800, backgroundColor: '#F6E3D5', height: 22 }} />
          <Chip label={`${matches}/4`} size="small" sx={{ fontWeight: 900, backgroundColor: 'rgba(22, 163, 74, 0.15)', color: '#16A34A', height: 22 }} />
        </Box>
      </Box>

      {/* Responsive Grid */}
      <Grid container spacing={1.5}>
        {cards.map((card, idx) => (
          <Grid item xs={6} sm={3} key={card.id}>
            <Box
              onClick={() => handleCardClick(idx)}
              sx={{
                minHeight: { xs: 84, sm: 96 },
                borderRadius: '16px',
                cursor: card.isMatched ? 'default' : 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                p: 1.2,
                textAlign: 'center',
                border: card.isMatched ? '2px solid #16A34A' : card.isFlipped ? '2px solid #F2542D' : '1.5px solid #E8D5C8',
                backgroundColor: card.isMatched ? 'rgba(22, 163, 74, 0.12)' : card.isFlipped ? '#FFFDFB' : '#FDF4ED',
                boxShadow: card.isFlipped ? '0 6px 16px rgba(242, 84, 45, 0.15)' : 'none',
                transition: 'all 0.25s ease',
                userSelect: 'none',
                '&:hover': {
                  transform: card.isMatched ? 'none' : 'translateY(-2px)',
                },
              }}
            >
              {card.isFlipped || card.isMatched ? (
                <>
                  <Typography variant="body1" fontWeight={900} sx={{ color: card.isMatched ? '#16A34A' : '#2C221E', fontSize: { xs: '0.92rem', sm: '1.05rem' } }}>
                    {card.text}
                  </Typography>
                  <Typography variant="caption" sx={{ color: '#8A7A71', fontSize: '0.68rem', mt: 0.3 }}>
                    {card.sub}
                  </Typography>
                </>
              ) : (
                <Typography variant="h5" sx={{ color: '#F2542D', fontWeight: 900 }}>
                  ✳
                </Typography>
              )}
            </Box>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

// =========================================================
// GAME 2: संधि जोड़ो पहेली (SANDHI PUZZLE WITH SHUFFLE & AUDIO)
// =========================================================
function SandhiPuzzleGame({ onEarnPoints }: { onEarnPoints: (xp: number, gems?: number) => void }) {
  const { language } = useLanguage();
  const theme = useTheme();
  const [category, setCategory] = useState<'सभी' | 'स्वर संधि' | 'व्यंजन संधि' | 'विसर्ग संधि'>('सभी');
  const [shuffledPool, setShuffledPool] = useState(sandhiDatabase);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAns, setSelectedAns] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);

  const handleShufflePool = (cat = category) => {
    sounds.playFlip();
    const filtered = sandhiDatabase.filter((s) => (cat === 'सभी' ? true : s.category === cat));
    setShuffledPool([...filtered].sort(() => Math.random() - 0.5));
    setCurrentIdx(0);
    setSelectedAns(null);
    setIsCorrect(null);
  };

  useEffect(() => {
    handleShufflePool(category);
  }, [category]);

  const activeQ = shuffledPool[currentIdx % shuffledPool.length] || sandhiDatabase[0];

  const handleSelect = (option: string) => {
    if (selectedAns !== null) return;
    setSelectedAns(option);
    if (option === activeQ.answer) {
      setIsCorrect(true);
      sounds.playCorrect(2);
      onEarnPoints(20, 1);
      fireConfetti();
    } else {
      setIsCorrect(false);
      sounds.playWrong();
    }
  };

  const handleNext = () => {
    sounds.playFlip();
    setSelectedAns(null);
    setIsCorrect(null);
    setCurrentIdx((prev) => (prev + 1) % shuffledPool.length);
  };

  return (
    <Box>
      {/* Category Tabs & Shuffle Control */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 1, mb: 1.5 }}>
        <Box sx={{ display: 'flex', gap: 0.8, overflowX: 'auto', pb: 0.5, scrollbarWidth: 'none' }}>
          {['सभी', 'स्वर संधि', 'व्यंजन संधि', 'विसर्ग संधि'].map((cat) => (
            <Chip
              key={cat}
              label={cat}
              size="small"
              clickable
              onClick={() => setCategory(cat as any)}
              sx={{
                fontWeight: 800,
                fontSize: '0.72rem',
                backgroundColor: category === cat ? '#D97706' : '#FDF4ED',
                color: category === cat ? '#FFFDFB' : '#2C221E',
                border: '1px solid #E8D5C8',
              }}
            />
          ))}
        </Box>

        <Button
          size="small"
          onClick={() => handleShufflePool(category)}
          startIcon={<ShuffleIcon sx={{ fontSize: 16 }} />}
          sx={{
            fontWeight: 800,
            fontSize: '0.74rem',
            color: '#D97706',
            backgroundColor: '#FFFDFB',
            border: '1px solid #E8D5C8',
            borderRadius: 9999,
            px: 1.5,
            py: 0.4,
            '&:hover': { backgroundColor: '#FDF4ED', borderColor: '#D97706' },
          }}
        >
          {language === 'hi' ? '🔀 नए संधि प्रश्न (Shuffle)' : '🔀 Shuffle Sandhi'}
        </Button>
      </Box>

      {/* Progress Counter */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
        <Typography variant="caption" sx={{ color: '#8A7A71', fontWeight: 800 }}>
          {language === 'hi' ? `प्रश्न ${(currentIdx % shuffledPool.length) + 1} / ${shuffledPool.length}` : `Question ${(currentIdx % shuffledPool.length) + 1} of ${shuffledPool.length}`}
        </Typography>
        <Chip label={`+20 XP प्रति सही उत्तर`} size="small" sx={{ fontWeight: 800, backgroundColor: 'rgba(217, 119, 6, 0.12)', color: '#D97706', height: 22 }} />
      </Box>

      {/* Puzzle Box */}
      <Box sx={{ p: 2.5, borderRadius: '20px', backgroundColor: '#FDF4ED', border: '1.5px solid #E8D5C8', textAlign: 'center', mb: 2 }}>
        <Typography variant="h5" fontWeight={900} sx={{ color: '#F2542D', mb: 2, fontSize: { xs: '1.25rem', sm: '1.5rem' } }}>
          {activeQ.parts} = ?
        </Typography>

        <Grid container spacing={1.5}>
          {activeQ.options.map((option, idx) => {
            const isChosen = selectedAns === option;
            const isRight = option === activeQ.answer;
            let bgColor = '#FFFDFB';
            let borderColor = '#E8D5C8';
            let textColor = '#2C221E';

            if (selectedAns !== null) {
              if (isRight) {
                bgColor = 'rgba(22, 163, 74, 0.15)';
                borderColor = '#16A34A';
                textColor = '#16A34A';
              } else if (isChosen) {
                bgColor = 'rgba(239, 68, 68, 0.15)';
                borderColor = '#EF4444';
                textColor = '#EF4444';
              }
            }

            return (
              <Grid item xs={12} sm={6} key={idx}>
                <Button
                  fullWidth
                  variant="outlined"
                  onClick={() => handleSelect(option)}
                  sx={{
                    py: 1.2,
                    borderRadius: '14px',
                    fontWeight: 900,
                    fontSize: '0.94rem',
                    backgroundColor: bgColor,
                    borderColor: borderColor,
                    color: textColor,
                    textTransform: 'none',
                    minHeight: 48,
                    '&:hover': {
                      borderColor: '#F2542D',
                      backgroundColor: selectedAns ? bgColor : '#FFF9F5',
                    },
                  }}
                >
                  {option}
                </Button>
              </Grid>
            );
          })}
        </Grid>

        {selectedAns !== null && (
          <Box sx={{ mt: 2, p: 1.5, borderRadius: '12px', backgroundColor: isCorrect ? 'rgba(22, 163, 74, 0.1)' : 'rgba(239, 68, 68, 0.1)', textAlign: 'left' }}>
            <Typography variant="caption" fontWeight={900} sx={{ color: isCorrect ? '#16A34A' : '#EF4444', display: 'block' }}>
              {isCorrect ? '✓ उत्कृष्ट! शुद्ध उत्तर।' : '✗ अशुद्ध उत्तर!'}
            </Typography>
            <Typography variant="caption" sx={{ color: '#5C4D44', display: 'block', mt: 0.3, lineHeight: 1.4 }}>
              <strong>नियम:</strong> {activeQ.rule} ({activeQ.category})
            </Typography>
          </Box>
        )}
      </Box>

      {selectedAns !== null && (
        <Box sx={{ textAlign: 'right' }}>
          <Button
            variant="contained"
            size="small"
            onClick={handleNext}
            endIcon={<ArrowForwardIcon />}
            sx={{
              borderRadius: 9999,
              fontWeight: 800,
              backgroundColor: '#F2542D',
              '&:hover': { backgroundColor: '#D9431E' },
            }}
          >
            {language === 'hi' ? 'अगला संधि प्रश्न →' : 'Next Sandhi Question →'}
          </Button>
        </Box>
      )}
    </Box>
  );
}

// =========================================================
// GAME 3: धातु रूप द्रुत गति (MASSIVE 500+ DHATU POOL WITH SHUFFLE)
// =========================================================
function DhatuSpeedGame({ onEarnPoints }: { onEarnPoints: (xp: number, gems?: number) => void }) {
  const { language } = useLanguage();
  const theme = useTheme();
  const [dhatuPool, setDhatuPool] = useState<DhatuRoopItem[]>([]);
  const [index, setIndex] = useState(0);
  const [selectedAns, setSelectedAns] = useState<string | null>(null);
  const [combo, setCombo] = useState(0);

  const shufflePool = () => {
    sounds.playFlip();
    const generated = generateDhatuRoopPool().sort(() => Math.random() - 0.5);
    setDhatuPool(generated);
    setIndex(0);
    setSelectedAns(null);
    setCombo(0);
  };

  useEffect(() => {
    shufflePool();
  }, []);

  const activeVerb = dhatuPool[index] || {
    verbWord: 'पठति',
    dhatu: 'पठ्',
    meaning: 'पढ़ना',
    options: ['लट् लकार, प्रथम पुरुष, एकवचन'],
    answer: 'लट् लकार, प्रथम पुरुष, एकवचन',
    explanation: 'पठ् धातु लट् लकार एकवचन',
  };

  const handleSelect = (option: string) => {
    if (selectedAns !== null) return;
    setSelectedAns(option);
    if (option === activeVerb.answer) {
      const nextCombo = combo + 1;
      setCombo(nextCombo);
      sounds.playCorrect(nextCombo);
      onEarnPoints(15 + nextCombo * 5, 1);
      fireConfetti();
    } else {
      sounds.playWrong();
      setCombo(0);
    }
  };

  const handleNext = () => {
    sounds.playFlip();
    setSelectedAns(null);
    setIndex((prev) => (prev + 1) % dhatuPool.length);
  };

  return (
    <Box>
      {/* Top Header with Shuffle Button */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5, flexWrap: 'wrap', gap: 1 }}>
        <Box>
          <Typography variant="caption" sx={{ color: '#8A7A71', fontWeight: 800 }}>
            {dhatuPool.length} {language === 'hi' ? 'धातु रूप डेटा बैंक' : 'Dhatu Forms Available'}
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          {combo > 1 && (
            <Chip label={`🔥 ${combo}x Combo!`} size="small" sx={{ fontWeight: 900, backgroundColor: 'rgba(242, 84, 45, 0.15)', color: '#F2542D' }} />
          )}
          <Button
            size="small"
            onClick={shufflePool}
            startIcon={<ShuffleIcon sx={{ fontSize: 16 }} />}
            sx={{
              fontWeight: 800,
              fontSize: '0.74rem',
              color: '#F2542D',
              backgroundColor: '#FFFDFB',
              border: '1px solid #E8D5C8',
              borderRadius: 9999,
              px: 1.5,
              py: 0.4,
              '&:hover': { backgroundColor: '#FDF4ED', borderColor: '#F2542D' },
            }}
          >
            {language === 'hi' ? '🔀 नए 500+ रूप' : '🔀 Shuffle Verbs'}
          </Button>
        </Box>
      </Box>

      {/* Target Word Display */}
      <Box sx={{ p: 2.5, borderRadius: '20px', backgroundColor: '#FDF4ED', border: '1.5px solid #E8D5C8', textAlign: 'center', mb: 2 }}>
        <Typography variant="caption" sx={{ color: '#8A7A71', fontWeight: 800, textTransform: 'uppercase' }}>
          मूल धातु: {activeVerb.dhatu} • अर्थ: {activeVerb.meaning}
        </Typography>
        <Typography variant="h4" fontWeight={900} sx={{ color: '#F2542D', my: 1 }}>
          {activeVerb.verbWord}
        </Typography>

        <Grid container spacing={1.5} sx={{ mt: 1 }}>
          {activeVerb.options.map((opt, i) => {
            const isRight = opt === activeVerb.answer;
            const isChosen = selectedAns === opt;
            let bgColor = '#FFFDFB';
            let borderColor = '#E8D5C8';
            let textColor = '#2C221E';

            if (selectedAns !== null) {
              if (isRight) {
                bgColor = 'rgba(22, 163, 74, 0.15)';
                borderColor = '#16A34A';
                textColor = '#16A34A';
              } else if (isChosen) {
                bgColor = 'rgba(239, 68, 68, 0.15)';
                borderColor = '#EF4444';
                textColor = '#EF4444';
              }
            }

            return (
              <Grid item xs={12} sm={6} key={i}>
                <Button
                  fullWidth
                  variant="outlined"
                  onClick={() => handleSelect(opt)}
                  sx={{
                    py: 1.2,
                    borderRadius: '14px',
                    fontWeight: 900,
                    fontSize: '0.9rem',
                    backgroundColor: bgColor,
                    borderColor: borderColor,
                    color: textColor,
                    textTransform: 'none',
                    minHeight: 48,
                    '&:hover': {
                      borderColor: '#F2542D',
                      backgroundColor: selectedAns ? bgColor : '#FFF9F5',
                    },
                  }}
                >
                  {opt}
                </Button>
              </Grid>
            );
          })}
        </Grid>

        {selectedAns !== null && (
          <Box sx={{ mt: 2, p: 1.5, borderRadius: '12px', backgroundColor: '#FFFDFB', border: '1px solid #E8D5C8', textAlign: 'left' }}>
            <Typography variant="caption" sx={{ color: '#5C4D44', display: 'block', lineHeight: 1.5 }}>
              💡 <strong>व्याख्या:</strong> {activeVerb.explanation}
            </Typography>
          </Box>
        )}
      </Box>

      {selectedAns !== null && (
        <Box sx={{ textAlign: 'right' }}>
          <Button
            variant="contained"
            size="small"
            onClick={handleNext}
            endIcon={<ArrowForwardIcon />}
            sx={{
              borderRadius: 9999,
              fontWeight: 800,
              backgroundColor: '#F2542D',
              '&:hover': { backgroundColor: '#D9431E' },
            }}
          >
            {language === 'hi' ? 'अगला धातु रूप →' : 'Next Verb →'}
          </Button>
        </Box>
      )}
    </Box>
  );
}

// =========================================================
// GAME 4: शब्द रूप चक्र (400+ NOUN DECLENSION IDENTIFIER)
// =========================================================
function ShabdRoopGame({ onEarnPoints }: { onEarnPoints: (xp: number, gems?: number) => void }) {
  const { language } = useLanguage();
  const theme = useTheme();
  const [shabdPool, setShabdPool] = useState<ShabdRoopItem[]>([]);
  const [index, setIndex] = useState(0);
  const [selectedAns, setSelectedAns] = useState<string | null>(null);

  const shufflePool = () => {
    sounds.playFlip();
    const generated = generateShabdRoopPool().sort(() => Math.random() - 0.5);
    setShabdPool(generated);
    setIndex(0);
    setSelectedAns(null);
  };

  useEffect(() => {
    shufflePool();
  }, []);

  const activeShabd = shabdPool[index] || {
    word: 'रामेण',
    baseShabd: 'राम',
    gender: 'पुंल्लिंग',
    options: ['तृतीया विभक्ति, एकवचन'],
    answer: 'तृतीया विभक्ति, एकवचन',
    explanation: 'राम शब्द तृतीया एकवचन',
  };

  const handleSelect = (option: string) => {
    if (selectedAns !== null) return;
    setSelectedAns(option);
    if (option === activeShabd.answer) {
      sounds.playCorrect();
      onEarnPoints(20, 1);
      fireConfetti();
    } else {
      sounds.playWrong();
    }
  };

  const handleNext = () => {
    sounds.playFlip();
    setSelectedAns(null);
    setIndex((prev) => (prev + 1) % shabdPool.length);
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5, flexWrap: 'wrap', gap: 1 }}>
        <Typography variant="caption" sx={{ color: '#8A7A71', fontWeight: 800 }}>
          {shabdPool.length} {language === 'hi' ? 'शब्द रूप डेटा बैंक (राम, लता, फल, गुरु, नदी...)' : 'Noun Declensions Pool'}
        </Typography>
        <Button
          size="small"
          onClick={shufflePool}
          startIcon={<ShuffleIcon sx={{ fontSize: 16 }} />}
          sx={{
            fontWeight: 800,
            fontSize: '0.74rem',
            color: '#2563EB',
            backgroundColor: '#FFFDFB',
            border: '1px solid #E8D5C8',
            borderRadius: 9999,
            px: 1.5,
            py: 0.4,
            '&:hover': { backgroundColor: '#FDF4ED', borderColor: '#2563EB' },
          }}
        >
          {language === 'hi' ? '🔀 नए 400+ शब्द रूप' : '🔀 Shuffle Nouns'}
        </Button>
      </Box>

      {/* Target Word Display */}
      <Box sx={{ p: 2.5, borderRadius: '20px', backgroundColor: '#FDF4ED', border: '1.5px solid #E8D5C8', textAlign: 'center', mb: 2 }}>
        <Typography variant="caption" sx={{ color: '#8A7A71', fontWeight: 800, textTransform: 'uppercase' }}>
          मूल शब्द: {activeShabd.baseShabd} ({activeShabd.gender})
        </Typography>
        <Typography variant="h4" fontWeight={900} sx={{ color: '#2563EB', my: 1 }}>
          {activeShabd.word}
        </Typography>

        <Grid container spacing={1.5} sx={{ mt: 1 }}>
          {activeShabd.options.map((opt, i) => {
            const isRight = opt === activeShabd.answer;
            const isChosen = selectedAns === opt;
            let bgColor = '#FFFDFB';
            let borderColor = '#E8D5C8';
            let textColor = '#2C221E';

            if (selectedAns !== null) {
              if (isRight) {
                bgColor = 'rgba(22, 163, 74, 0.15)';
                borderColor = '#16A34A';
                textColor = '#16A34A';
              } else if (isChosen) {
                bgColor = 'rgba(239, 68, 68, 0.15)';
                borderColor = '#EF4444';
                textColor = '#EF4444';
              }
            }

            return (
              <Grid item xs={12} sm={6} key={i}>
                <Button
                  fullWidth
                  variant="outlined"
                  onClick={() => handleSelect(opt)}
                  sx={{
                    py: 1.2,
                    borderRadius: '14px',
                    fontWeight: 900,
                    fontSize: '0.9rem',
                    backgroundColor: bgColor,
                    borderColor: borderColor,
                    color: textColor,
                    textTransform: 'none',
                    minHeight: 48,
                    '&:hover': {
                      borderColor: '#2563EB',
                      backgroundColor: selectedAns ? bgColor : '#FFF9F5',
                    },
                  }}
                >
                  {opt}
                </Button>
              </Grid>
            );
          })}
        </Grid>

        {selectedAns !== null && (
          <Box sx={{ mt: 2, p: 1.5, borderRadius: '12px', backgroundColor: '#FFFDFB', border: '1px solid #E8D5C8', textAlign: 'left' }}>
            <Typography variant="caption" sx={{ color: '#5C4D44', display: 'block', lineHeight: 1.5 }}>
              💡 <strong>व्याख्या:</strong> {activeShabd.explanation}
            </Typography>
          </Box>
        )}
      </Box>

      {selectedAns !== null && (
        <Box sx={{ textAlign: 'right' }}>
          <Button
            variant="contained"
            size="small"
            onClick={handleNext}
            endIcon={<ArrowForwardIcon />}
            sx={{
              borderRadius: 9999,
              fontWeight: 800,
              backgroundColor: '#2563EB',
              '&:hover': { backgroundColor: '#1D4ED8' },
            }}
          >
            {language === 'hi' ? 'अगला शब्द रूप →' : 'Next Noun →'}
          </Button>
        </Box>
      )}
    </Box>
  );
}

// =========================================================
// GAME 5: संस्कृत वाक्य विन्यास (SENTENCE JUMBLE BUILDER)
// =========================================================
function SentenceJumbleGame({ onEarnPoints }: { onEarnPoints: (xp: number, gems?: number) => void }) {
  const { language } = useLanguage();
  const theme = useTheme();
  const [index, setIndex] = useState(0);
  const activeJumble = sentenceJumbleDatabase[index % sentenceJumbleDatabase.length];

  const [availableWords, setAvailableWords] = useState<string[]>([]);
  const [selectedWords, setSelectedWords] = useState<string[]>([]);
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');

  const shuffleSentence = () => {
    sounds.playFlip();
    setAvailableWords([...activeJumble.scrambled].sort(() => Math.random() - 0.5));
    setSelectedWords([]);
    setStatus('idle');
  };

  useEffect(() => {
    shuffleSentence();
  }, [index]);

  const handleWordSelect = (word: string, wordIdx: number) => {
    if (status === 'correct') return;
    sounds.playFlip();
    setSelectedWords([...selectedWords, word]);
    const updated = [...availableWords];
    updated.splice(wordIdx, 1);
    setAvailableWords(updated);
    setStatus('idle');
  };

  const handleWordDeselect = (word: string, wordIdx: number) => {
    if (status === 'correct') return;
    sounds.playFlip();
    setAvailableWords([...availableWords, word]);
    const updated = [...selectedWords];
    updated.splice(wordIdx, 1);
    setSelectedWords(updated);
    setStatus('idle');
  };

  const handleCheck = () => {
    const isMatched =
      selectedWords.length === activeJumble.correctOrder.length &&
      selectedWords.every((w, i) => w === activeJumble.correctOrder[i]);

    if (isMatched) {
      sounds.playCorrect(3);
      onEarnPoints(25, 2);
      setStatus('correct');
      fireConfetti();
    } else {
      sounds.playWrong();
      setStatus('wrong');
    }
  };

  const handleNext = () => {
    sounds.playFlip();
    setIndex((prev) => (prev + 1) % sentenceJumbleDatabase.length);
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5, flexWrap: 'wrap', gap: 1 }}>
        <Typography variant="caption" sx={{ color: '#8A7A71', fontWeight: 800 }}>
          वाक्य {index + 1} / {sentenceJumbleDatabase.length}
        </Typography>
        <Button
          size="small"
          onClick={() => setIndex((prev) => (prev + 1) % sentenceJumbleDatabase.length)}
          startIcon={<ShuffleIcon sx={{ fontSize: 16 }} />}
          sx={{
            fontWeight: 800,
            fontSize: '0.74rem',
            color: '#16A34A',
            backgroundColor: '#FFFDFB',
            border: '1px solid #E8D5C8',
            borderRadius: 9999,
            px: 1.5,
            py: 0.4,
            '&:hover': { backgroundColor: '#FDF4ED', borderColor: '#16A34A' },
          }}
        >
          {language === 'hi' ? '🔀 नया वाक्य बदलें' : '🔀 Shuffle Sentence'}
        </Button>
      </Box>

      {/* Target Meaning */}
      <Box sx={{ p: 2, borderRadius: '16px', backgroundColor: '#FDF4ED', border: '1px solid #E8D5C8', mb: 2 }}>
        <Typography variant="caption" sx={{ color: '#8A7A71', fontWeight: 800, textTransform: 'uppercase' }}>
          वाक्य का अर्थ:
        </Typography>
        <Typography variant="subtitle1" fontWeight={900} sx={{ color: '#2C221E' }}>
          “{activeJumble.hindiMeaning}”
        </Typography>
        <Typography variant="caption" sx={{ color: '#6B5B53', fontStyle: 'italic' }}>
          {activeJumble.englishMeaning}
        </Typography>
      </Box>

      {/* Drop Slot */}
      <Box
        sx={{
          minHeight: 64,
          p: 1.5,
          borderRadius: '16px',
          border: status === 'correct' ? '2px solid #16A34A' : status === 'wrong' ? '2px solid #EF4444' : '2px dashed #E8D5C8',
          backgroundColor: status === 'correct' ? 'rgba(22, 163, 74, 0.08)' : status === 'wrong' ? 'rgba(239, 68, 68, 0.08)' : '#FFFDFB',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: 1.2,
          mb: 2.5,
        }}
      >
        {selectedWords.length === 0 ? (
          <Typography variant="caption" sx={{ color: '#8A7A71', fontStyle: 'italic', px: 1 }}>
            {language === 'hi' ? 'नीचे दिए गए शब्दों पर क्लिक करके यहाँ वाक्य बनाएं...' : 'Tap the words below to build the sentence...'}
          </Typography>
        ) : (
          selectedWords.map((word, idx) => (
            <Chip
              key={idx}
              label={word}
              onDelete={() => handleWordDeselect(word, idx)}
              sx={{
                fontWeight: 900,
                fontSize: '0.92rem',
                py: 2,
                backgroundColor: '#F2542D',
                color: '#FFFDFB',
                '& .MuiChip-deleteIcon': { color: 'rgba(255,255,255,0.8)' },
              }}
            />
          ))
        )}
      </Box>

      {/* Available Word Bank */}
      <Typography variant="caption" sx={{ color: '#8A7A71', fontWeight: 800, display: 'block', mb: 1, textTransform: 'uppercase' }}>
        उपलब्ध शब्द (Word Bank):
      </Typography>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.2, mb: 2 }}>
        {availableWords.map((word, idx) => (
          <Button
            key={idx}
            variant="outlined"
            onClick={() => handleWordSelect(word, idx)}
            sx={{
              borderRadius: 9999,
              fontWeight: 900,
              fontSize: '0.92rem',
              borderColor: '#E8D5C8',
              backgroundColor: '#FFFDFB',
              color: '#2C221E',
              py: 0.8,
              px: 2,
              '&:hover': {
                borderColor: '#F2542D',
                backgroundColor: '#FFF9F5',
              },
            }}
          >
            + {word}
          </Button>
        ))}
      </Box>

      {/* Actions and Feedback */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 1 }}>
        <Button
          variant="contained"
          size="small"
          disabled={selectedWords.length === 0 || status === 'correct'}
          onClick={handleCheck}
          sx={{
            borderRadius: 9999,
            fontWeight: 800,
            backgroundColor: '#16A34A',
            '&:hover': { backgroundColor: '#15803D' },
          }}
        >
          {language === 'hi' ? 'वाक्य जांचें (Check)' : 'Check Sentence'}
        </Button>

        {status === 'correct' && (
          <Button
            variant="contained"
            size="small"
            onClick={handleNext}
            endIcon={<ArrowForwardIcon />}
            sx={{
              borderRadius: 9999,
              fontWeight: 800,
              backgroundColor: '#F2542D',
              '&:hover': { backgroundColor: '#D9431E' },
            }}
          >
            {language === 'hi' ? 'अगला वाक्य →' : 'Next Sentence →'}
          </Button>
        )}
      </Box>

      {status === 'correct' && (
        <Box sx={{ mt: 2, p: 1.5, borderRadius: '12px', backgroundColor: 'rgba(22, 163, 74, 0.1)' }}>
          <Typography variant="caption" fontWeight={900} sx={{ color: '#16A34A', display: 'block' }}>
            ✓ शुद्ध वाक्य रचना! {activeJumble.correctOrder.join(' ')}। (+25 XP)
          </Typography>
          <Typography variant="caption" sx={{ color: '#5C4D44', display: 'block', mt: 0.3 }}>
            <strong>व्याकरण नियम:</strong> {activeJumble.grammarNote}
          </Typography>
        </Box>
      )}

      {status === 'wrong' && (
        <Box sx={{ mt: 2, p: 1.5, borderRadius: '12px', backgroundColor: 'rgba(239, 68, 68, 0.1)' }}>
          <Typography variant="caption" fontWeight={900} sx={{ color: '#EF4444', display: 'block' }}>
            ✗ क्रम अशुद्ध है! कृपया कर्ता, कर्म और क्रिया के क्रम पर पुनः विचार करें।
          </Typography>
        </Box>
      )}
    </Box>
  );
}

// =========================================================
// GAME 6: ANCIENT SANSKRIT RIDDLES (प्रहेलिका वाटिका)
// =========================================================
function RiddlesGame({ onEarnPoints }: { onEarnPoints: (xp: number, gems?: number) => void }) {
  const { language } = useLanguage();
  const theme = useTheme();
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const r = riddlesDatabase[index % riddlesDatabase.length];

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2, flexWrap: 'wrap', gap: 1 }}>
        <Box>
          <Typography variant="subtitle1" fontWeight={900} sx={{ color: theme.palette.text.primary, display: 'flex', alignItems: 'center', gap: 0.8 }}>
            <LightbulbIcon sx={{ color: '#F2542D' }} />
            {language === 'hi' ? 'प्राचीन संस्कृत प्रहेलिका (Ancient Sanskrit Riddles)' : 'Ancient Sanskrit Riddles'}
          </Typography>
          <Typography variant="caption" sx={{ color: paletteTokens.textMuted }}>
            {language === 'hi' ? 'सुभाषित ग्रन्थों की प्रसिद्ध श्लोक पहेलियों का अर्थ समझकर उत्तर खोजें।' : 'Solve witty traditional Sanskrit verse riddles.'}
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Chip label={`पहेली ${(index % riddlesDatabase.length) + 1} / ${riddlesDatabase.length}`} size="small" sx={{ fontWeight: 800, backgroundColor: '#F6E3D5' }} />
          <Button
            size="small"
            onClick={() => {
              sounds.playFlip();
              setRevealed(false);
              setShowHint(false);
              setIndex((prev) => (prev + 1) % riddlesDatabase.length);
            }}
            startIcon={<ShuffleIcon sx={{ fontSize: 16 }} />}
            sx={{
              fontWeight: 800,
              fontSize: '0.74rem',
              color: '#F2542D',
              backgroundColor: '#FFFDFB',
              border: '1px solid #E8D5C8',
              borderRadius: 9999,
              px: 1.5,
              py: 0.4,
              '&:hover': { backgroundColor: '#FDF4ED', borderColor: '#F2542D' },
            }}
          >
            {language === 'hi' ? '🔀 अगली पहेली' : '🔀 Shuffle Riddle'}
          </Button>
        </Box>
      </Box>

      <Paper
        elevation={0}
        sx={{
          p: { xs: 2.2, sm: 3 },
          borderRadius: '20px',
          backgroundColor: '#FFFDFB',
          border: '1.5px solid #E8D5C8',
        }}
      >
        {/* Shloka Card */}
        <Box sx={{ p: 2, borderRadius: '16px', backgroundColor: '#FDF4ED', border: '1px dashed #E8D5C8', mb: 2.5, textAlign: 'center' }}>
          <Typography
            sx={{
              fontFamily: '"Mukta", serif',
              fontSize: { xs: '1rem', sm: '1.15rem' },
              fontWeight: 800,
              color: '#2C221E',
              lineHeight: 1.65,
              whiteSpace: 'pre-line',
            }}
          >
            {r.shloka}
          </Typography>
        </Box>

        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5, flexWrap: 'wrap', gap: 1 }}>
          <Typography variant="subtitle2" fontWeight={900} sx={{ color: '#2C221E' }}>
            {r.question}
          </Typography>
          <Button
            size="small"
            onClick={() => {
              sounds.playFlip();
              setShowHint(!showHint);
            }}
            sx={{ fontSize: '0.74rem', fontWeight: 800, color: '#D97706' }}
          >
            💡 {showHint ? 'संकेत छुपाएं' : 'संकेत देखें (Hint)'}
          </Button>
        </Box>

        {showHint && (
          <Box sx={{ mb: 2, p: 1.2, borderRadius: '10px', backgroundColor: 'rgba(217, 119, 6, 0.08)', border: '1px dashed #D97706' }}>
            <Typography variant="caption" fontWeight={800} sx={{ color: '#D97706' }}>
              🔍 संकेत: {r.hint}
            </Typography>
          </Box>
        )}

        <Grid container spacing={1.5}>
          {r.options.map((opt, i) => (
            <Grid item xs={12} sm={6} key={i}>
              <Box
                onClick={() => {
                  sounds.playFlip();
                  setRevealed(true);
                  if (i === r.correct) {
                    sounds.playCorrect();
                    onEarnPoints(30, 3);
                    fireConfetti();
                  } else {
                    sounds.playWrong();
                  }
                }}
                sx={{
                  p: 1.5,
                  minHeight: 48,
                  borderRadius: '14px',
                  border: '1.5px solid #E8D5C8',
                  backgroundColor: revealed && i === r.correct ? 'rgba(22, 163, 74, 0.12)' : '#FFFDFB',
                  borderColor: revealed && i === r.correct ? '#16A34A' : '#E8D5C8',
                  cursor: 'pointer',
                  fontWeight: 800,
                  fontSize: '0.9rem',
                  display: 'flex',
                  alignItems: 'center',
                  color: revealed && i === r.correct ? '#16A34A' : '#2C221E',
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    borderColor: '#F2542D',
                  },
                }}
              >
                {opt}
              </Box>
            </Grid>
          ))}
        </Grid>

        {revealed && (
          <Box sx={{ mt: 2.5, p: 1.8, borderRadius: '14px', backgroundColor: '#FDF4ED', border: '1px solid #E8D5C8' }}>
            <Typography variant="caption" fontWeight={900} sx={{ color: '#16A34A', display: 'block', fontSize: '0.8rem' }}>
              ✓ व्याख्या एवं श्लोकार्थ (+30 XP):
            </Typography>
            <Typography variant="caption" sx={{ color: '#5C4D44', display: 'block', mt: 0.5, lineHeight: 1.55 }}>
              {r.explanation}
            </Typography>
          </Box>
        )}
      </Paper>
    </Box>
  );
}

// =========================================================
// MAIN PAGE COMPONENT: SANSKRIT PRACTICE & GAMES ARENA
// =========================================================
export default function SanskritPracticeAndGamesPage() {
  const { t, language } = useLanguage();
  const { mode } = useThemeMode();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'));

  // Live Persistent Player Tracking
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [playerXp, setPlayerXp] = useState(1450);
  const [playerGems, setPlayerGems] = useState(320);
  const [recentGain, setRecentGain] = useState<{ xp: number; key: number } | null>(null);

  // Load from local storage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('sanskrit_player_xp');
      if (saved) setPlayerXp(parseInt(saved, 10));
      const savedGems = localStorage.getItem('sanskrit_player_gems');
      if (savedGems) setPlayerGems(parseInt(savedGems, 10));
      const savedSound = localStorage.getItem('sanskrit_sound_enabled');
      if (savedSound !== null) {
        const isMuted = savedSound === 'false';
        setSoundEnabled(!isMuted);
        sounds.enabled = !isMuted;
      }
    } catch {
      // ignore
    }
  }, []);

  const handleEarnPoints = (xp: number, gems: number = 0) => {
    sounds.playCoin();
    setRecentGain({ xp, key: Date.now() });
    setTimeout(() => setRecentGain(null), 1800);

    setPlayerXp((curr) => {
      const next = curr + xp;
      try {
        localStorage.setItem('sanskrit_player_xp', next.toString());
      } catch {}
      return next;
    });

    if (gems > 0) {
      setPlayerGems((g) => {
        const next = g + gems;
        try {
          localStorage.setItem('sanskrit_player_gems', next.toString());
        } catch {}
        return next;
      });
    }
  };

  const toggleSound = () => {
    const nextState = !soundEnabled;
    setSoundEnabled(nextState);
    sounds.enabled = nextState;
    try {
      localStorage.setItem('sanskrit_sound_enabled', nextState.toString());
    } catch {}
    if (nextState) sounds.playCoin();
  };

  const calculatedLevel = Math.floor(playerXp / 300) + 1;
  const xpToNextLevel = 300 - (playerXp % 300);

  // Topic View Tabs
  const [activeTab, setActiveTab] = useState<'all' | 'sandhi' | 'dhatu' | 'shabd' | 'jumble' | 'memory' | 'riddles' | 'practice'>('all');

  // Practice Quiz Modal State
  const [activeQuizModal, setActiveQuizModal] = useState<PracticeSetMeta | null>(null);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [isQuizCompleted, setIsQuizCompleted] = useState(false);

  const handleStartPractice = (set: PracticeSetMeta) => {
    sounds.playFlip();
    setActiveQuizModal(set);
    setCurrentQIndex(0);
    setSelectedOption(null);
    setQuizScore(0);
    setIsAnswerSubmitted(false);
    setIsQuizCompleted(false);
  };

  const handleSelectQuizOption = (idx: number) => {
    if (isAnswerSubmitted) return;
    sounds.playFlip();
    setSelectedOption(idx);
  };

  const handleSubmitQuizAnswer = () => {
    if (selectedOption === null || !activeQuizModal) return;
    setIsAnswerSubmitted(true);
    const curr = activeQuizModal.questions[currentQIndex];
    if (selectedOption === curr.answer) {
      sounds.playCorrect(2);
      setQuizScore((s) => s + 1);
      handleEarnPoints(25, 2);
      fireConfetti();
    } else {
      sounds.playWrong();
    }
  };

  const handleNextQuizQuestion = () => {
    sounds.playFlip();
    if (!activeQuizModal) return;
    if (currentQIndex + 1 < activeQuizModal.questions.length) {
      setCurrentQIndex((i) => i + 1);
      setSelectedOption(null);
      setIsAnswerSubmitted(false);
    } else {
      sounds.playFanfare();
      setIsQuizCompleted(true);
      handleEarnPoints(50, 5);
      fireConfetti();
    }
  };

  return (
    <DashboardLayout title={language === 'hi' ? 'संस्कृत अभ्यास व खेल' : 'Practice & Games'}>
      <Head>
        <title>{`${language === 'hi' ? 'संस्कृत अभ्यास एवं खेल वाटिका' : 'Sanskrit Practice & Games Arena'} | ${t.brand.name}`}</title>
      </Head>

      {/* Main Top Header Banner with Live Persistent Gamification Bar */}
      <Paper
        elevation={0}
        sx={{
          p: { xs: 2.2, sm: 3.5 },
          borderRadius: { xs: '20px', sm: '24px' },
          mb: 3,
          background: 'linear-gradient(135deg, #F2542D 0%, #D9431E 100%)',
          color: '#FFFDFB',
          position: 'relative',
          overflow: 'hidden',
          boxShadow: '0 12px 32px rgba(242, 84, 45, 0.28)',
        }}
      >
        {/* Background Sacred Motif */}
        <Box
          sx={{
            position: 'absolute',
            right: -10,
            top: -20,
            fontSize: '9rem',
            opacity: 0.1,
            fontWeight: 900,
            userSelect: 'none',
            pointerEvents: 'none',
          }}
        >
          ॐ
        </Box>

        <Box sx={{ position: 'relative', zIndex: 2 }}>
          {/* Title Row with Sound ON/OFF Toggle */}
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1, flexWrap: 'wrap', gap: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.2 }}>
              <Box
                sx={{
                  width: 38,
                  height: 38,
                  borderRadius: '50%',
                  backgroundColor: 'rgba(255,255,255,0.25)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.25rem',
                }}
              >
                🎮
              </Box>
              <Typography variant="h5" fontWeight={900} sx={{ letterSpacing: '-0.02em', color: '#FFFDFB', fontSize: { xs: '1.15rem', sm: '1.5rem' } }}>
                {language === 'hi' ? 'संस्कृत अभ्यास वाटिका एवं ज्ञानवर्धक खेल' : 'Sanskrit Practice & Games Arena'}
              </Typography>
            </Box>

            {/* Audio Toggle Button */}
            <Tooltip title={soundEnabled ? 'ध्वनि म्यूट करें (Mute Audio)' : 'ध्वनि चालू करें (Unmute Audio)'}>
              <IconButton
                onClick={toggleSound}
                sx={{
                  backgroundColor: 'rgba(255,255,255,0.2)',
                  color: '#FFFDFB',
                  '&:hover': { backgroundColor: 'rgba(255,255,255,0.35)' },
                }}
              >
                {soundEnabled ? <VolumeUpIcon /> : <VolumeOffIcon />}
              </IconButton>
            </Tooltip>
          </Box>

          <Typography variant="body2" sx={{ color: '#F6E3D5', maxWidth: 700, mb: 2.5, lineHeight: 1.5, fontSize: { xs: '0.8rem', sm: '0.88rem' } }}>
            {language === 'hi'
              ? 'ध्वनि प्रभाव (Audio SFX), 1,000+ यादृच्छिक संस्कृत डेटा और लाइव पॉइंट ट्रैकिंग के साथ खेलें व सीखें।'
              : 'Interactive game audio SFX, 1,000+ shuffleable Sanskrit data entries, and live XP tracking.'}
          </Typography>

          {/* Gamification Stats Strip - Mobile Responsive */}
          <Grid container spacing={1.2} alignItems="center">
            {/* Level */}
            <Grid item xs={6} sm={3}>
              <Box sx={{ p: 1.2, borderRadius: '14px', backgroundColor: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(8px)', textAlign: 'center' }}>
                <Typography variant="caption" sx={{ color: '#F6E3D5', fontWeight: 800, fontSize: '0.65rem', display: 'block', textTransform: 'uppercase' }}>
                  {language === 'hi' ? 'विद्या स्तर' : 'Level'}
                </Typography>
                <Typography variant="subtitle2" fontWeight={900} sx={{ color: '#FFFDFB' }}>
                  ⭐ Lvl {calculatedLevel} • ज्ञानी
                </Typography>
              </Box>
            </Grid>

            {/* Daily Streak */}
            <Grid item xs={6} sm={3}>
              <Box sx={{ p: 1.2, borderRadius: '14px', backgroundColor: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(8px)', textAlign: 'center' }}>
                <Typography variant="caption" sx={{ color: '#F6E3D5', fontWeight: 800, fontSize: '0.65rem', display: 'block', textTransform: 'uppercase' }}>
                  {language === 'hi' ? 'नित्य स्ट्रीक' : 'Daily Streak'}
                </Typography>
                <Typography variant="subtitle2" fontWeight={900} sx={{ color: '#FFFDFB' }}>
                  🔥 7 Days
                </Typography>
              </Box>
            </Grid>

            {/* Vidya Gems */}
            <Grid item xs={6} sm={3}>
              <Box sx={{ p: 1.2, borderRadius: '14px', backgroundColor: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(8px)', textAlign: 'center' }}>
                <Typography variant="caption" sx={{ color: '#F6E3D5', fontWeight: 800, fontSize: '0.65rem', display: 'block', textTransform: 'uppercase' }}>
                  {language === 'hi' ? 'विद्या रत्न' : 'Vidya Gems'}
                </Typography>
                <Typography variant="subtitle2" fontWeight={900} sx={{ color: '#FFFDFB' }}>
                  💎 {playerGems} Gems
                </Typography>
              </Box>
            </Grid>

            {/* Total XP with Floating Gain Indicator */}
            <Grid item xs={6} sm={3}>
              <Box sx={{ p: 1.2, borderRadius: '14px', backgroundColor: 'rgba(255,255,255,0.18)', backdropFilter: 'blur(8px)', textAlign: 'center', position: 'relative' }}>
                <Typography variant="caption" sx={{ color: '#F6E3D5', fontWeight: 800, fontSize: '0.65rem', display: 'block', textTransform: 'uppercase' }}>
                  {language === 'hi' ? 'कुल एक्सपी' : 'Total XP'}
                </Typography>
                <Typography variant="subtitle2" fontWeight={900} sx={{ color: '#FFFDFB' }}>
                  ⚡ {playerXp} XP
                </Typography>
                {recentGain && (
                  <Chip
                    label={`+${recentGain.xp} XP!`}
                    size="small"
                    sx={{
                      position: 'absolute',
                      top: -12,
                      right: 10,
                      backgroundColor: '#16A34A',
                      color: '#FFFDFB',
                      fontWeight: 900,
                      fontSize: '0.65rem',
                      height: 18,
                      animation: 'pulse 1s ease',
                    }}
                  />
                )}
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Paper>

      {/* TOPIC-WISE GAMES SELECTOR BAR (Interactive Chips) */}
      <Box sx={{ mb: 3.5, borderBottom: `1px solid ${paletteTokens.borderDivider}` }}>
        <Tabs
          value={activeTab}
          onChange={(_, val) => {
            sounds.playFlip();
            setActiveTab(val);
          }}
          variant="scrollable"
          scrollButtons="auto"
          sx={{
            '& .MuiTab-root': {
              fontWeight: 800,
              fontSize: '0.86rem',
              textTransform: 'none',
              minHeight: 46,
              color: paletteTokens.textMuted,
              '&.Mui-selected': {
                color: paletteTokens.coral,
              },
            },
            '& .MuiTabs-indicator': {
              backgroundColor: paletteTokens.coral,
              height: 3,
              borderRadius: '3px 3px 0 0',
            },
          }}
        >
          <Tab value="all" label={language === 'hi' ? 'समग्र वाटिका (All)' : 'All Arena'} icon={<SportsEsportsIcon sx={{ fontSize: 18 }} />} iconPosition="start" />
          <Tab value="sandhi" label={language === 'hi' ? '१. संधि पहेली' : '1. Sandhi'} icon={<PsychologyIcon sx={{ fontSize: 18 }} />} iconPosition="start" />
          <Tab value="dhatu" label={language === 'hi' ? '२. धातु रूप द्रुत गति' : '2. Dhatu Run'} icon={<FlashOnIcon sx={{ fontSize: 18 }} />} iconPosition="start" />
          <Tab value="shabd" label={language === 'hi' ? '३. शब्द रूप चक्र' : '3. Shabd Roop'} icon={<MenuBookIcon sx={{ fontSize: 18 }} />} iconPosition="start" />
          <Tab value="memory" label={language === 'hi' ? '४. शब्द मिलाप' : '4. Word Match'} icon={<ExtensionIcon sx={{ fontSize: 18 }} />} iconPosition="start" />
          <Tab value="jumble" label={language === 'hi' ? '५. वाक्य विन्यास' : '5. Sentence Builder'} icon={<FormatListNumberedIcon sx={{ fontSize: 18 }} />} iconPosition="start" />
          <Tab value="riddles" label={language === 'hi' ? '६. प्रहेलिका' : '6. Riddles'} icon={<LightbulbIcon sx={{ fontSize: 18 }} />} iconPosition="start" />
          <Tab value="practice" label={language === 'hi' ? '७. अभ्यास पत्रक' : '7. Practice Sets'} icon={<QuizIcon sx={{ fontSize: 18 }} />} iconPosition="start" />
        </Tabs>
      </Box>

      {/* ========================================================= */}
      {/* SECTION 1: TOPIC-WISE GAMES DISPLAY                       */}
      {/* ========================================================= */}
      <Box sx={{ mb: 5 }}>
        <Grid container spacing={3}>
          {/* Game 1: Sandhi Solver */}
          {(activeTab === 'all' || activeTab === 'sandhi') && (
            <Grid item xs={12} lg={6}>
              <Paper
                elevation={0}
                sx={{
                  p: { xs: 2.2, sm: 3 },
                  borderRadius: '24px',
                  backgroundColor: mode === 'light' ? '#FFFDFB' : '#2A201B',
                  border: '1px solid #E8D5C8',
                  boxShadow: '0 6px 20px rgba(44, 34, 30, 0.05)',
                  height: '100%',
                }}
              >
                <SandhiPuzzleGame onEarnPoints={handleEarnPoints} />
              </Paper>
            </Grid>
          )}

          {/* Game 2: Dhatu Roop Rapid Challenge (500+ items pool) */}
          {(activeTab === 'all' || activeTab === 'dhatu') && (
            <Grid item xs={12} lg={6}>
              <Paper
                elevation={0}
                sx={{
                  p: { xs: 2.2, sm: 3 },
                  borderRadius: '24px',
                  backgroundColor: mode === 'light' ? '#FFFDFB' : '#2A201B',
                  border: '1px solid #E8D5C8',
                  boxShadow: '0 6px 20px rgba(44, 34, 30, 0.05)',
                  height: '100%',
                }}
              >
                <DhatuSpeedGame onEarnPoints={handleEarnPoints} />
              </Paper>
            </Grid>
          )}

          {/* Game 3: Shabd Roop Declension Challenge (400+ items pool) */}
          {(activeTab === 'all' || activeTab === 'shabd') && (
            <Grid item xs={12} lg={6}>
              <Paper
                elevation={0}
                sx={{
                  p: { xs: 2.2, sm: 3 },
                  borderRadius: '24px',
                  backgroundColor: mode === 'light' ? '#FFFDFB' : '#2A201B',
                  border: '1px solid #E8D5C8',
                  boxShadow: '0 6px 20px rgba(44, 34, 30, 0.05)',
                  height: '100%',
                }}
              >
                <ShabdRoopGame onEarnPoints={handleEarnPoints} />
              </Paper>
            </Grid>
          )}

          {/* Game 4: Word Match Memory Game */}
          {(activeTab === 'all' || activeTab === 'memory') && (
            <Grid item xs={12} lg={6}>
              <Paper
                elevation={0}
                sx={{
                  p: { xs: 2.2, sm: 3 },
                  borderRadius: '24px',
                  backgroundColor: mode === 'light' ? '#FFFDFB' : '#2A201B',
                  border: '1px solid #E8D5C8',
                  boxShadow: '0 6px 20px rgba(44, 34, 30, 0.05)',
                  height: '100%',
                }}
              >
                <MemoryGame onEarnPoints={handleEarnPoints} />
              </Paper>
            </Grid>
          )}

          {/* Game 5: Sentence Jumble Builder */}
          {(activeTab === 'all' || activeTab === 'jumble') && (
            <Grid item xs={12} lg={6}>
              <Paper
                elevation={0}
                sx={{
                  p: { xs: 2.2, sm: 3 },
                  borderRadius: '24px',
                  backgroundColor: mode === 'light' ? '#FFFDFB' : '#2A201B',
                  border: '1px solid #E8D5C8',
                  boxShadow: '0 6px 20px rgba(44, 34, 30, 0.05)',
                  height: '100%',
                }}
              >
                <SentenceJumbleGame onEarnPoints={handleEarnPoints} />
              </Paper>
            </Grid>
          )}

          {/* Game 6: Ancient Sanskrit Riddles (प्रहेलिका) */}
          {(activeTab === 'all' || activeTab === 'riddles') && (
            <Grid item xs={12}>
              <Paper
                elevation={0}
                sx={{
                  p: { xs: 2.2, sm: 3.5 },
                  borderRadius: '24px',
                  backgroundColor: mode === 'light' ? '#FFFDFB' : '#2A201B',
                  border: '1px solid #E8D5C8',
                  boxShadow: '0 6px 20px rgba(44, 34, 30, 0.05)',
                }}
              >
                <RiddlesGame onEarnPoints={handleEarnPoints} />
              </Paper>
            </Grid>
          )}
        </Grid>
      </Box>

      {/* ========================================================= */}
      {/* SECTION 2: TOPIC-WISE CURATED PRACTICE SETS               */}
      {/* ========================================================= */}
      {(activeTab === 'all' || activeTab === 'practice') && (
        <Box sx={{ mb: 4 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2.5, flexWrap: 'wrap', gap: 1 }}>
            <Box>
              <Typography variant="h6" fontWeight={900} sx={{ color: theme.palette.text.primary, display: 'flex', alignItems: 'center', gap: 1 }}>
                <QuizIcon sx={{ color: paletteTokens.coral }} />
                {language === 'hi' ? 'संस्कृत अभ्यास पत्रक (Curated Practice Sets)' : 'Curated Sanskrit Practice Sets'}
              </Typography>
              <Typography variant="caption" sx={{ color: paletteTokens.textMuted }}>
                {language === 'hi' ? 'समय-बद्ध अभ्यास, तुरंत परिणाम एवं आचार्य जी द्वारा सत्यापित व्याख्या।' : 'Timed practice sets with instant evaluation & Acharya Ji’s explanations.'}
              </Typography>
            </Box>
            <Typography variant="caption" sx={{ color: paletteTokens.textMuted, fontWeight: 700 }}>
              {megaPracticeSets.length} {language === 'hi' ? 'अभ्यास पत्रक उपलब्ध' : 'Sets Available'}
            </Typography>
          </Box>

          <Grid container spacing={2.5}>
            {megaPracticeSets.map((set) => {
              const difficultyColor =
                set.difficulty === 'सरल' ? '#16A34A' : set.difficulty === 'मध्यम' ? '#D97706' : '#DC2626';

              return (
                <Grid item xs={12} sm={6} md={4} key={set.id}>
                  <Card
                    elevation={0}
                    sx={{
                      borderRadius: '22px',
                      border: '1px solid #E8D5C8',
                      backgroundColor: mode === 'light' ? '#FFFDFB' : '#2A201B',
                      boxShadow: '0 4px 16px rgba(44, 34, 30, 0.04)',
                      transition: 'all 0.25s ease',
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      '&:hover': {
                        borderColor: paletteTokens.coral,
                        transform: 'translateY(-3px)',
                        boxShadow: '0 10px 28px rgba(242, 84, 45, 0.12)',
                      },
                    }}
                  >
                    <CardContent sx={{ p: 2.5 }}>
                      {/* Top Badges */}
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
                        <Chip
                          label={language === 'hi' ? set.categoryHi : set.category}
                          size="small"
                          sx={{
                            fontWeight: 800,
                            fontSize: '0.68rem',
                            backgroundColor: '#F6E3D5',
                            color: '#2C221E',
                          }}
                        />
                        <Chip
                          label={language === 'hi' ? set.difficulty : set.difficultyEn}
                          size="small"
                          sx={{
                            fontWeight: 800,
                            fontSize: '0.65rem',
                            backgroundColor: `${difficultyColor}18`,
                            color: difficultyColor,
                            border: `1px solid ${difficultyColor}35`,
                          }}
                        />
                      </Box>

                      {/* Title */}
                      <Typography variant="subtitle1" fontWeight={900} sx={{ color: theme.palette.text.primary, lineHeight: 1.3, mb: 1.2 }}>
                        {language === 'hi' ? set.titleHi : set.title}
                      </Typography>

                      <Typography variant="caption" sx={{ display: 'block', color: paletteTokens.coral, fontWeight: 800, mb: 1.5 }}>
                        🎯 {set.targetClass}
                      </Typography>

                      {/* Meta Details: Questions, Time, High Score */}
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, color: paletteTokens.textMuted, fontSize: '0.74rem', mb: 2 }}>
                        <Typography variant="caption" sx={{ display: 'flex', alignItems: 'center', gap: 0.4, fontWeight: 700 }}>
                          <HelpOutlineIcon sx={{ fontSize: 14 }} /> {set.questionsCount} {language === 'hi' ? 'प्रश्न' : 'Q’s'}
                        </Typography>
                        <Typography variant="caption" sx={{ display: 'flex', alignItems: 'center', gap: 0.4, fontWeight: 700 }}>
                          <TimerIcon sx={{ fontSize: 14 }} /> {set.timeMinutes} {language === 'hi' ? 'मिनट' : 'Mins'}
                        </Typography>
                        <Typography variant="caption" sx={{ display: 'flex', alignItems: 'center', gap: 0.4, fontWeight: 800, color: '#16A34A' }}>
                          <StarIcon sx={{ fontSize: 14, color: '#D97706' }} /> {set.highScore}%
                        </Typography>
                      </Box>

                      <Divider sx={{ my: 1.5, borderColor: '#E8D5C8' }} />

                      {/* Action Button */}
                      <Button
                        fullWidth
                        variant="contained"
                        onClick={() => handleStartPractice(set)}
                        startIcon={<PlayArrowIcon />}
                        sx={{
                          borderRadius: 9999,
                          fontWeight: 800,
                          fontSize: '0.84rem',
                          backgroundColor: paletteTokens.coral,
                          color: '#FFFDFB',
                          minHeight: 44,
                          boxShadow: '0 4px 12px rgba(242, 84, 45, 0.25)',
                          '&:hover': {
                            backgroundColor: '#D9431E',
                          },
                        }}
                      >
                        {language === 'hi' ? 'अभ्यास प्रारंभ करें' : 'Start Practice'}
                      </Button>
                    </CardContent>
                  </Card>
                </Grid>
              );
            })}
          </Grid>
        </Box>
      )}

      {/* ========================================================= */}
      {/* INTERACTIVE PRACTICE RUNNER MODAL                         */}
      {/* ========================================================= */}
      <Dialog
        open={Boolean(activeQuizModal)}
        onClose={() => setActiveQuizModal(null)}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: '24px',
            p: { xs: 1, sm: 2 },
            backgroundColor: mode === 'light' ? '#FFFDFB' : '#2A201B',
            border: '1px solid #E8D5C8',
          },
        }}
      >
        {activeQuizModal && (
          <>
            <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', pb: 1 }}>
              <Box>
                <Typography variant="subtitle1" fontWeight={900} sx={{ color: theme.palette.text.primary, lineHeight: 1.2 }}>
                  {language === 'hi' ? activeQuizModal.titleHi : activeQuizModal.title}
                </Typography>
                <Typography variant="caption" sx={{ color: paletteTokens.textMuted }}>
                  {language === 'hi'
                    ? `प्रश्न ${currentQIndex + 1} / ${activeQuizModal.questions.length}`
                    : `Question ${currentQIndex + 1} of ${activeQuizModal.questions.length}`}
                </Typography>
              </Box>
              <IconButton size="small" onClick={() => setActiveQuizModal(null)}>
                <CloseIcon />
              </IconButton>
            </DialogTitle>

            <DialogContent dividers sx={{ borderColor: '#E8D5C8' }}>
              {!isQuizCompleted ? (
                <>
                  {/* Progress Line */}
                  <LinearProgress
                    variant="determinate"
                    value={((currentQIndex + 1) / activeQuizModal.questions.length) * 100}
                    sx={{
                      height: 6,
                      borderRadius: 3,
                      mb: 2.5,
                      backgroundColor: '#F6E3D5',
                      '& .MuiLinearProgress-bar': {
                        backgroundColor: '#F2542D',
                      },
                    }}
                  />

                  {/* Question Prompt */}
                  <Typography variant="h6" fontWeight={900} sx={{ color: '#2C221E', mb: 2.5, fontSize: { xs: '1rem', sm: '1.15rem' } }}>
                    {activeQuizModal.questions[currentQIndex].q}
                  </Typography>

                  {/* Options List */}
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                    {activeQuizModal.questions[currentQIndex].options.map((opt, oIdx) => {
                      const isChosen = selectedOption === oIdx;
                      const isCorrect = oIdx === activeQuizModal.questions[currentQIndex].answer;
                      let borderCol = '#E8D5C8';
                      let bgCol = '#FFFDFB';

                      if (isAnswerSubmitted) {
                        if (isCorrect) {
                          borderCol = '#16A34A';
                          bgCol = 'rgba(22, 163, 74, 0.12)';
                        } else if (isChosen) {
                          borderCol = '#EF4444';
                          bgCol = 'rgba(239, 68, 68, 0.12)';
                        }
                      } else if (isChosen) {
                        borderCol = '#F2542D';
                        bgCol = '#FFF9F5';
                      }

                      return (
                        <Box
                          key={oIdx}
                          onClick={() => handleSelectQuizOption(oIdx)}
                          sx={{
                            p: 1.8,
                            borderRadius: '14px',
                            border: `2px solid ${borderCol}`,
                            backgroundColor: bgCol,
                            cursor: isAnswerSubmitted ? 'default' : 'pointer',
                            display: 'flex',
                            alignItems: 'center',
                            gap: 1.5,
                            transition: 'all 0.2s ease',
                          }}
                        >
                          <Box
                            sx={{
                              width: 24,
                              height: 24,
                              borderRadius: '50%',
                              border: `2px solid ${isChosen ? '#F2542D' : '#D9C8BC'}`,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              backgroundColor: isChosen ? '#F2542D' : 'transparent',
                              color: '#FFFDFB',
                              fontWeight: 900,
                              fontSize: '0.7rem',
                            }}
                          >
                            {String.fromCharCode(65 + oIdx)}
                          </Box>
                          <Typography variant="body2" fontWeight={800} sx={{ color: '#2C221E' }}>
                            {opt}
                          </Typography>
                        </Box>
                      );
                    })}
                  </Box>

                  {/* Feedback Explanation */}
                  {isAnswerSubmitted && (
                    <Box sx={{ mt: 2.5, p: 1.8, borderRadius: '14px', backgroundColor: '#FDF4ED', border: '1px solid #E8D5C8' }}>
                      <Typography variant="subtitle2" fontWeight={900} sx={{ color: selectedOption === activeQuizModal.questions[currentQIndex].answer ? '#16A34A' : '#EF4444', mb: 0.3 }}>
                        {selectedOption === activeQuizModal.questions[currentQIndex].answer ? '✓ उत्तमम्! सही उत्तर।' : '✗ ध्यान दें: अशुद्ध उत्तर।'}
                      </Typography>
                      <Typography variant="caption" sx={{ color: '#5C4D44', lineHeight: 1.5, display: 'block' }}>
                        <strong>आचार्य जी का स्पष्टीकरण:</strong> {activeQuizModal.questions[currentQIndex].explanation}
                      </Typography>
                    </Box>
                  )}
                </>
              ) : (
                /* Completion Screen */
                <Box sx={{ textAlign: 'center', py: 3 }}>
                  <Box
                    sx={{
                      width: 72,
                      height: 72,
                      borderRadius: '50%',
                      backgroundColor: 'rgba(22, 163, 74, 0.12)',
                      color: '#16A34A',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      mx: 'auto',
                      mb: 2,
                    }}
                  >
                    <EmojiEventsIcon sx={{ fontSize: 44 }} />
                  </Box>
                  <Typography variant="h5" fontWeight={900} sx={{ color: '#2C221E', mb: 0.5 }}>
                    {language === 'hi' ? 'अभ्यास पत्रक संपन्न!' : 'Practice Set Completed!'}
                  </Typography>
                  <Typography variant="body2" sx={{ color: '#6B5B53', mb: 2 }}>
                    {language === 'hi' ? 'आपने इस अभ्यास सेट में उत्कृष्ट प्रदर्शन किया।' : 'You have completed this drill with flying colors.'}
                  </Typography>
                  <Chip
                    label={`स्कोर: ${quizScore} / ${activeQuizModal.questions.length} अंक (+${quizScore * 10} XP)`}
                    sx={{
                      fontWeight: 900,
                      fontSize: '0.95rem',
                      py: 2,
                      px: 2,
                      backgroundColor: '#F6E3D5',
                      color: '#2C221E',
                    }}
                  />
                </Box>
              )}
            </DialogContent>

            <DialogActions sx={{ p: 2 }}>
              {!isQuizCompleted ? (
                !isAnswerSubmitted ? (
                  <Button
                    variant="contained"
                    onClick={handleSubmitQuizAnswer}
                    disabled={selectedOption === null}
                    sx={{
                      borderRadius: 9999,
                      fontWeight: 800,
                      backgroundColor: '#F2542D',
                      '&:hover': { backgroundColor: '#D9431E' },
                    }}
                  >
                    {language === 'hi' ? 'उत्तर जांचें' : 'Check Answer'}
                  </Button>
                ) : (
                  <Button
                    variant="contained"
                    onClick={handleNextQuizQuestion}
                    sx={{
                      borderRadius: 9999,
                      fontWeight: 800,
                      backgroundColor: '#F2542D',
                      '&:hover': { backgroundColor: '#D9431E' },
                    }}
                  >
                    {currentQIndex + 1 < activeQuizModal.questions.length
                      ? (language === 'hi' ? 'अगला प्रश्न →' : 'Next Question →')
                      : (language === 'hi' ? 'परिणाम देखें' : 'View Results')}
                  </Button>
                )
              ) : (
                <Button
                  variant="contained"
                  onClick={() => setActiveQuizModal(null)}
                  sx={{
                    borderRadius: 9999,
                    fontWeight: 800,
                    backgroundColor: '#F2542D',
                    '&:hover': { backgroundColor: '#D9431E' },
                  }}
                >
                  {language === 'hi' ? 'संपन्न करें' : 'Done'}
                </Button>
              )}
            </DialogActions>
          </>
        )}
      </Dialog>
    </DashboardLayout>
  );
}
