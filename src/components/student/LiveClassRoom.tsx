import React, { useState } from 'react';
import Link from 'next/link';
import {
  Box,
  Grid,
  Typography,
  Paper,
  Button,
  TextField,
  IconButton,
  Chip,
  Avatar,
  Tooltip,
  useTheme,
} from '@mui/material';
import MicIcon from '@mui/icons-material/Mic';
import MicOffIcon from '@mui/icons-material/MicOff';
import VideocamIcon from '@mui/icons-material/Videocam';
import VideocamOffIcon from '@mui/icons-material/VideocamOff';
import PanToolIcon from '@mui/icons-material/PanTool';
import CallEndIcon from '@mui/icons-material/CallEnd';
import SendIcon from '@mui/icons-material/Send';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';
import PeopleAltIcon from '@mui/icons-material/PeopleAlt';
import DrawIcon from '@mui/icons-material/Draw';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { useLanguage } from '../../context/LanguageContext';
import { useThemeMode } from '../../context/ThemeModeContext';
import { useAuth } from '../../context/AuthContext';
import { useCourses } from '../../context/CourseContext';
import { paletteTokens } from '../../theme';
import { notify } from '../../utils/notify';

export const LiveClassRoom: React.FC = () => {
  const { t, language } = useLanguage();
  const { mode } = useThemeMode();
  const theme = useTheme();
  const { user, role } = useAuth();
  const { activeLiveClass, chatMessages, sendChatMessage } = useCourses();

  const [messageText, setMessageText] = useState('');
  const [isMicMuted, setIsMicMuted] = useState(true);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [isHandRaised, setIsHandRaised] = useState(false);
  const [showWhiteboard, setShowWhiteboard] = useState(false);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageText.trim()) return;

    sendChatMessage(
      user?.name || (role === 'admin' ? 'Acharya Girdhari Narayan Sahu' : 'Aarav Sharma'),
      role,
      messageText.trim()
    );
    setMessageText('');
  };

  const handleToggleHand = () => {
    const nextState = !isHandRaised;
    setIsHandRaised(nextState);
    if (nextState) {
      notify.info(
        language === 'hi'
          ? 'आपने हाथ उठाया (Raise Hand) - आचार्य जी को सूचित किया गया'
          : 'Hand Raised! Acharya Ji has been notified.'
      );
    } else {
      notify.info(language === 'hi' ? 'हाथ नीचे किया गया' : 'Hand lowered');
    }
  };

  const handleToggleMic = () => {
    setIsMicMuted(!isMicMuted);
    notify.info(!isMicMuted ? 'Mic Muted' : 'Mic Unmuted');
  };

  const handleToggleVideo = () => {
    setIsVideoOff(!isVideoOff);
    notify.info(!isVideoOff ? 'Camera Off' : 'Camera On');
  };

  return (
    <Box>
      {/* Top Banner with Classroom Header & Controls */}
      <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', mb: 2.5, gap: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Button
            component={Link}
            href={role === 'admin' ? '/admin/dashboard?tab=live' : '/dashboard'}
            startIcon={<ArrowBackIcon />}
            variant="outlined"
            size="small"
            sx={{
              borderRadius: 9999,
              color: paletteTokens.textMuted,
              borderColor: paletteTokens.borderDivider,
              fontWeight: 700,
              textTransform: 'none',
              '&:hover': { color: paletteTokens.coral, borderColor: paletteTokens.coral },
            }}
          >
            {language === 'hi' ? ' वापस' : ' Exit to Dashboard'}
          </Button>
          <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Chip
                icon={<FiberManualRecordIcon sx={{ fontSize: '0.8rem !important', color: '#fff !important' }} />}
                label={t.liveRoom.liveNow}
                size="small"
                sx={{
                  fontWeight: 800,
                  fontSize: '0.72rem',
                  backgroundColor: paletteTokens.coral,
                  color: paletteTokens.textLight,
                  borderRadius: 9999,
                }}
              />
              <Typography variant="h6" fontWeight={900} sx={{ letterSpacing: '-0.01em' }}>
                {activeLiveClass ? (language === 'hi' ? activeLiveClass.topicHi : activeLiveClass.topic) : t.liveRoom.roomTitle}
              </Typography>
            </Box>
            <Typography variant="caption" sx={{ color: paletteTokens.textMuted }}>
              {t.liveRoom.instructor} • {activeLiveClass?.time}
            </Typography>
          </Box>
        </Box>

        {/* Live Attendance Counter & Whiteboard Toggle */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
          <Chip
            icon={<PeopleAltIcon sx={{ fontSize: '1rem !important', color: `${paletteTokens.coral} !important` }} />}
            label={`${activeLiveClass?.activeStudentsCount || 42} ${language === 'hi' ? 'छात्र उपस्थित' : 'Students Online'}`}
            sx={{
              fontWeight: 800,
              backgroundColor: paletteTokens.bgSecondary,
              color: paletteTokens.textPrimary,
              borderRadius: 9999,
              border: `1px solid ${paletteTokens.borderDivider}`,
            }}
          />
          <Button
            variant="contained"
            size="small"
            onClick={() => setShowWhiteboard(!showWhiteboard)}
            startIcon={<DrawIcon />}
            sx={{
              fontWeight: 800,
              borderRadius: 9999,
              backgroundColor: showWhiteboard ? paletteTokens.coral : paletteTokens.textPrimary,
              color: paletteTokens.textLight,
              '&:hover': {
                backgroundColor: showWhiteboard ? '#D9431E' : '#1C1512',
              },
            }}
          >
            {showWhiteboard
              ? language === 'hi'
                ? 'गुरुजी वीडियो देखें'
                : 'Show Teacher Cam'
              : language === 'hi'
                ? 'डिजिटल स्लेट'
                : 'Digital Whiteboard'}
          </Button>
        </Box>
      </Box>

      {/* Main Grid: Video Room on Left, Live Chat on Right */}
      <Grid container spacing={2.5}>
        {/* Left Screen: Live Broadcast Stream */}
        <Grid item xs={12} lg={8}>
          <Paper
            elevation={0}
            sx={{
              borderRadius: '24px',
              overflow: 'hidden',
              backgroundColor: '#1C1512',
              position: 'relative',
              aspectRatio: '16/9',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              boxShadow: '0 12px 36px rgba(44, 34, 30, 0.25)',
              border: `1px solid ${paletteTokens.borderDivider}`,
            }}
          >
            {/* Main Stage: Either Whiteboard or Live Video */}
            {showWhiteboard ? (
              /* Digital Slate / Whiteboard view */
              <Box
                sx={{
                  position: 'absolute',
                  inset: 0,
                  backgroundColor: '#1E1612',
                  p: 3,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  alignItems: 'center',
                  color: paletteTokens.textLight,
                  backgroundImage:
                    'radial-gradient(circle at 50% 50%, rgba(246, 184, 130, 0.05) 0%, transparent 60%)',
                }}
              >
                <Chip
                  label="Digital Slate • महर्षि पाणिनि सूत्रमाला"
                  size="small"
                  sx={{
                    mb: 2,
                    fontWeight: 800,
                    backgroundColor: paletteTokens.coral,
                    color: paletteTokens.textLight,
                    borderRadius: 9999,
                  }}
                />
                <Typography
                  variant="h4"
                  fontWeight={900}
                  sx={{ color: paletteTokens.apricot, mb: 2, textAlign: 'center', letterSpacing: '0.02em' }}
                >
                  अइउण् । ऋऌक् । एओङ् । ऐऔच् ।
                </Typography>
                <Typography variant="h6" sx={{ color: '#E8D5C8', mb: 2, textAlign: 'center' }}>
                  हयवरट् । लण् । ञमङणनम् । झभञ् ।
                </Typography>
                <Typography variant="body2" sx={{ color: '#D4C4BC', textAlign: 'center', maxWidth: 520, fontStyle: 'italic' }}>
                  [Acharya Girdhari Narayan Sahu is writing live: स्वर संधि के सूत्र एवं प्रत्याहार निर्माण]
                </Typography>
              </Box>
            ) : (
              /* Acharya Ji Live Camera Stream */
              <Box
                sx={{
                  position: 'absolute',
                  inset: 0,
                  backgroundImage:
                    'url(https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=1200&q=80)',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              />
            )}

            {/* Top Stream Indicators */}
            <Box sx={{ position: 'relative', zIndex: 2, p: 2.5, display: 'flex', justifyContent: 'space-between' }}>
              <Chip
                label="Acharya Girdhari Narayan Sahu (Host)"
                size="small"
                sx={{
                  backgroundColor: 'rgba(44, 34, 30, 0.85)',
                  backdropFilter: 'blur(8px)',
                  color: paletteTokens.apricot,
                  fontWeight: 800,
                  borderRadius: 9999,
                  border: `1px solid ${paletteTokens.apricot}`,
                }}
              />

              {isHandRaised && (
                <Chip
                  icon={<PanToolIcon sx={{ fontSize: '0.9rem !important', color: '#fff !important' }} />}
                  label={t.liveRoom.handRaised}
                  size="small"
                  sx={{
                    fontWeight: 800,
                    borderRadius: 9999,
                    backgroundColor: '#F59E0B',
                    color: '#fff',
                  }}
                />
              )}
            </Box>

            {/* Student's Own Small PiP Box */}
            <Box
              sx={{
                position: 'absolute',
                bottom: 80,
                right: 20,
                width: 140,
                height: 95,
                borderRadius: '16px',
                backgroundColor: 'rgba(44, 34, 30, 0.9)',
                backdropFilter: 'blur(8px)',
                border: `1.5px solid ${paletteTokens.coral}`,
                zIndex: 3,
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                p: 1.2,
              }}
            >
              <Typography variant="caption" sx={{ color: '#fff', fontSize: '0.65rem', fontWeight: 700 }}>
                {user?.name || 'You (Aarav)'}
              </Typography>
              <Box sx={{ alignSelf: 'center' }}>
                <Avatar sx={{ width: 32, height: 32, bgcolor: paletteTokens.coral, fontSize: '0.8rem', fontWeight: 800 }}>
                  {user?.name ? user.name[0] : 'S'}
                </Avatar>
              </Box>
              <Typography variant="caption" sx={{ color: isMicMuted ? '#EF4444' : '#16A34A', fontSize: '0.65rem', fontWeight: 700 }}>
                {isMicMuted ? 'Muted' : 'Unmuted'}
              </Typography>
            </Box>

            {/* Bottom Stream Meeting Controls */}
            <Box
              sx={{
                position: 'relative',
                zIndex: 2,
                p: 2,
                background: 'linear-gradient(to top, rgba(44, 34, 30, 0.95) 0%, transparent 100%)',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                gap: 2,
              }}
            >
              <Tooltip title={isMicMuted ? t.liveRoom.unmute : t.liveRoom.mute}>
                <IconButton
                  onClick={handleToggleMic}
                  sx={{
                    backgroundColor: isMicMuted ? '#EF4444' : 'rgba(255,255,255,0.2)',
                    color: '#fff',
                    '&:hover': { backgroundColor: isMicMuted ? '#DC2626' : 'rgba(255,255,255,0.3)' },
                  }}
                >
                  {isMicMuted ? <MicOffIcon /> : <MicIcon />}
                </IconButton>
              </Tooltip>

              <Tooltip title={isVideoOff ? 'Turn Video On' : 'Turn Video Off'}>
                <IconButton
                  onClick={handleToggleVideo}
                  sx={{
                    backgroundColor: isVideoOff ? '#EF4444' : 'rgba(255,255,255,0.2)',
                    color: '#fff',
                    '&:hover': { backgroundColor: isVideoOff ? '#DC2626' : 'rgba(255,255,255,0.3)' },
                  }}
                >
                  {isVideoOff ? <VideocamOffIcon /> : <VideocamIcon />}
                </IconButton>
              </Tooltip>

              <Tooltip title={isHandRaised ? 'Lower Hand' : t.liveRoom.raiseHand}>
                <Button
                  variant="contained"
                  onClick={handleToggleHand}
                  startIcon={<PanToolIcon />}
                  sx={{
                    backgroundColor: isHandRaised ? '#F59E0B' : 'rgba(255,255,255,0.2)',
                    color: '#fff',
                    fontWeight: 800,
                    borderRadius: 9999,
                    '&:hover': { backgroundColor: isHandRaised ? '#D97706' : 'rgba(255,255,255,0.3)' },
                  }}
                >
                  {isHandRaised ? t.liveRoom.handRaised : t.liveRoom.raiseHand}
                </Button>
              </Tooltip>

              <Button
                component={Link}
                href={role === 'admin' ? '/admin/dashboard?tab=live' : '/dashboard'}
                variant="contained"
                startIcon={<CallEndIcon />}
                sx={{
                  fontWeight: 800,
                  borderRadius: 9999,
                  backgroundColor: '#EF4444',
                  color: '#fff',
                  '&:hover': { backgroundColor: '#DC2626' },
                }}
              >
                {t.liveRoom.leave}
              </Button>
            </Box>
          </Paper>
        </Grid>

        {/* Right Column: Live Chat & Discussion */}
        <Grid item xs={12} lg={4}>
          <Paper
            elevation={0}
            sx={{
              borderRadius: '24px',
              height: { xs: 450, lg: 'calc(100% - 10px)' },
              display: 'flex',
              flexDirection: 'column',
              p: 2.5,
              backgroundColor: mode === 'light' ? paletteTokens.textLight : '#2A201B',
              border: `1px solid ${paletteTokens.borderDivider}`,
              boxShadow: '0 4px 20px rgba(44, 34, 30, 0.04)',
            }}
          >
            <Box sx={{ pb: 1.5, borderBottom: `1px solid ${paletteTokens.borderDivider}` }}>
              <Typography variant="subtitle1" fontWeight={900} sx={{ textTransform: 'uppercase', letterSpacing: '-0.01em' }}>
                {t.liveRoom.liveChat}
              </Typography>
              <Typography variant="caption" sx={{ color: paletteTokens.textMuted }}>
                {language === 'hi' ? 'संस्कृत व्याकरण शंका एवं प्रश्नोत्तर' : 'Real-time Q&A with Guru & peers'}
              </Typography>
            </Box>

            {/* Chat Messages List */}
            <Box sx={{ flexGrow: 1, overflowY: 'auto', py: 1.5, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
              {chatMessages.map((msg) => {
                const isGuru = msg.senderRole === 'admin';
                return (
                  <Box
                    key={msg.id}
                    sx={{
                      p: 1.5,
                      px: 2,
                      borderRadius: '18px',
                      backgroundColor: isGuru
                        ? paletteTokens.bgSecondary
                        : mode === 'light'
                          ? paletteTokens.bgPrimary
                          : 'rgba(255,255,255,0.04)',
                      border: '1px solid',
                      borderColor: isGuru ? paletteTokens.coral : paletteTokens.borderDivider,
                    }}
                  >
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.5 }}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.8 }}>
                        <Typography
                          variant="caption"
                          fontWeight={800}
                          sx={{ color: isGuru ? paletteTokens.coral : paletteTokens.textPrimary }}
                        >
                          {msg.senderName}
                        </Typography>
                        {isGuru && (
                          <Chip
                            label="Guru"
                            size="small"
                            sx={{
                              height: 18,
                              fontSize: '0.62rem',
                              fontWeight: 800,
                              backgroundColor: paletteTokens.coral,
                              color: paletteTokens.textLight,
                              borderRadius: 9999,
                            }}
                          />
                        )}
                      </Box>
                      <Typography variant="caption" sx={{ color: paletteTokens.textMuted, fontSize: '0.68rem' }}>
                        {msg.timestamp}
                      </Typography>
                    </Box>
                    <Typography variant="body2" sx={{ lineHeight: 1.5, fontSize: '0.86rem' }}>
                      {msg.text}
                    </Typography>
                  </Box>
                );
              })}
            </Box>

            {/* Message Input Box */}
            <Box component="form" onSubmit={handleSendMessage} sx={{ pt: 1.5, borderTop: `1px solid ${paletteTokens.borderDivider}` }}>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <TextField
                  fullWidth
                  size="small"
                  placeholder={t.liveRoom.typeMessage}
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  InputProps={{ sx: { borderRadius: '9999px' } }}
                />
                <IconButton
                  type="submit"
                  disabled={!messageText.trim()}
                  sx={{
                    backgroundColor: paletteTokens.coral,
                    color: paletteTokens.textLight,
                    '&:hover': { backgroundColor: '#D9431E' },
                    '&.Mui-disabled': { backgroundColor: 'rgba(0,0,0,0.12)' },
                  }}
                >
                  <SendIcon fontSize="small" />
                </IconButton>
              </Box>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};
