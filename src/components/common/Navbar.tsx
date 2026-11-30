import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Box,
  Container,
  Drawer,
  List,
  ListItem,
  ListItemText,
  ListItemButton,
  Chip,
  Tooltip,
  useTheme,
  Divider,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import TranslateIcon from '@mui/icons-material/Translate';
import SchoolIcon from '@mui/icons-material/School';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import DashboardIcon from '@mui/icons-material/Dashboard';
import LogoutIcon from '@mui/icons-material/Logout';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { useLanguage } from '../../context/LanguageContext';
import { useThemeMode } from '../../context/ThemeModeContext';
import { useAuth } from '../../context/AuthContext';

export const Navbar: React.FC = () => {
  const { t, language, toggleLanguage } = useLanguage();
  const { mode, toggleTheme } = useThemeMode();
  const { user, isAuthenticated, logout } = useAuth();
  const theme = useTheme();

  const [mobileOpen, setMobileOpen] = useState(false);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const navLinks = [
    { label: t.nav.batches, href: '/#batches' },
    { label: t.nav.about, href: '/#about-guru' },
    { label: t.nav.features, href: '/#why-us' },
    { label: t.nav.contact, href: '/#contact' },
  ];

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        backgroundColor: mode === 'light' ? 'rgba(253, 247, 240, 0.94)' : 'rgba(28, 21, 18, 0.94)',
        backdropFilter: 'blur(16px)',
        borderBottom: `1px solid ${theme.palette.divider}`,
        color: theme.palette.text.primary,
        zIndex: theme.zIndex.drawer + 1,
      }}
    >
      <Container maxWidth="xl">
        <Toolbar
          disableGutters
          sx={{
            minHeight: { xs: 68, md: 80 },
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            position: 'relative',
          }}
        >
          {/* Left: Minimalist Nav Links (Desktop) & Menu Trigger (Mobile) */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1, md: 2.5 }, zIndex: 2 }}>
            <IconButton
              onClick={handleDrawerToggle}
              size="small"
              sx={{ display: { md: 'none' }, border: '1px solid #E8D5C8', p: 0.8 }}
            >
              {mobileOpen ? <CloseIcon fontSize="small" /> : <MenuIcon fontSize="small" />}
            </IconButton>

            <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 2.5 }}>
              {navLinks.map((link) => (
                <Button
                  key={link.label}
                  component={Link}
                  href={link.href}
                  sx={{
                    color: theme.palette.text.primary,
                    fontWeight: 700,
                    fontSize: '0.88rem',
                    letterSpacing: '0.02em',
                    px: 1,
                    minWidth: 'auto',
                    borderRadius: 9999,
                    '&:hover': {
                      color: '#F2542D',
                      backgroundColor: 'rgba(242, 84, 45, 0.06)',
                    },
                  }}
                >
                  {link.label}
                </Button>
              ))}
            </Box>
          </Box>

          {/* Center: Brand Logo ALWAYS Centered */}
          <Box
            sx={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              transform: 'translate(-50%, -50%)',
              zIndex: 3,
              pointerEvents: 'auto',
              whiteSpace: 'nowrap',
            }}
          >
            <Link href="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 10 }}>
              <Box
                sx={{
                  width: { xs: 30, sm: 34 },
                  height: { xs: 30, sm: 34 },
                  borderRadius: '50%',
                  backgroundColor: '#F2542D',
                  color: '#FFFDFB',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 900,
                  fontSize: { xs: '1rem', sm: '1.2rem' },
                  boxShadow: '0 4px 14px rgba(242, 84, 45, 0.35)',
                  flexShrink: 0,
                }}
              >
                ✳
              </Box>
              <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: 900,
                    letterSpacing: '-0.02em',
                    color: theme.palette.text.primary,
                    textTransform: 'uppercase',
                    fontSize: { xs: '1.02rem', sm: '1.2rem', md: '1.35rem' },
                    lineHeight: 1,
                  }}
                >
                  {language === 'hi' ? 'संस्कृत स्टडी' : 'SANSKRIT STUDY'}
                </Typography>
                <Typography
                  variant="caption"
                  sx={{
                    fontFamily: '"Caveat", cursive',
                    fontSize: { xs: '0.82rem', sm: '0.95rem' },
                    color: '#F68CB4',
                    fontWeight: 700,
                    lineHeight: 1,
                    mt: '2px',
                  }}
                >
                  {language === 'hi' ? 'आचार्य गिरधारी नारायण साहु' : 'by Acharya Girdhari Narayan Sahu'}
                </Typography>
              </Box>
            </Link>
          </Box>

          {/* Right: Controls & Pill Buttons */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 0.8, sm: 1.5 }, zIndex: 2 }}>
            {/* Language Toggle in Warm Peach Pill */}
            <Button
              onClick={toggleLanguage}
              variant="outlined"
              size="small"
              startIcon={<TranslateIcon sx={{ fontSize: 16, color: '#F2542D' }} />}
              sx={{
                borderColor: '#E8D5C8',
                color: theme.palette.text.primary,
                fontWeight: 800,
                fontSize: '0.78rem',
                px: 1.8,
                py: 0.6,
                borderRadius: 9999,
                backgroundColor: mode === 'light' ? '#F6E3D5' : 'rgba(246, 227, 213, 0.08)',
                '&:hover': {
                  borderColor: '#F2542D',
                  backgroundColor: mode === 'light' ? '#EED7C6' : 'rgba(246, 227, 213, 0.15)',
                },
              }}
            >
              {language === 'hi' ? 'English' : 'हिन्दी'}
            </Button>

            {/* Dark / Light Mode */}
            <Tooltip title={mode === 'light' ? 'Dark Mode' : 'Light Mode'}>
              <IconButton
                onClick={toggleTheme}
                size="small"
                sx={{
                  p: 0.9,
                  borderRadius: '50%',
                  border: '1px solid #E8D5C8',
                  backgroundColor: mode === 'light' ? '#FFFDFB' : 'rgba(255,255,255,0.05)',
                }}
              >
                {mode === 'light' ? <DarkModeIcon fontSize="small" sx={{ color: '#2C221E' }} /> : <LightModeIcon fontSize="small" sx={{ color: '#F6B882' }} />}
              </IconButton>
            </Tooltip>

            {/* Auth Pill Buttons */}
            {isAuthenticated ? (
              <Box sx={{ display: { xs: 'none', sm: 'flex' }, alignItems: 'center', gap: 1 }}>
                <Button
                  component={Link}
                  href={user?.role === 'admin' ? '/admin/dashboard' : '/dashboard'}
                  variant="contained"
                  color="primary"
                  size="small"
                  startIcon={<DashboardIcon sx={{ fontSize: 18 }} />}
                  sx={{
                    px: 2.4,
                    py: 0.9,
                    fontWeight: 800,
                    borderRadius: 9999,
                    backgroundColor: '#F2542D',
                    color: '#FFFDFB',
                  }}
                >
                  {t.nav.dashboard}
                </Button>
                <IconButton
                  onClick={logout}
                  size="small"
                  sx={{ border: '1px solid #E8D5C8' }}
                  title={t.nav.logout}
                >
                  <LogoutIcon fontSize="small" sx={{ color: theme.palette.text.secondary }} />
                </IconButton>
              </Box>
            ) : (
              <Box sx={{ display: { xs: 'none', sm: 'flex' }, alignItems: 'center', gap: 1.2 }}>
                {/* Primary Student Login Pill Button */}
                <Button
                  component={Link}
                  href="/login"
                  variant="contained"
                  size="small"
                  endIcon={<ArrowForwardIcon sx={{ fontSize: 16 }} />}
                  sx={{
                    backgroundColor: '#F2542D',
                    color: '#FFFDFB',
                    px: 2.8,
                    py: 0.9,
                    fontWeight: 800,
                    fontSize: '0.82rem',
                    borderRadius: 9999,
                    boxShadow: '0 4px 14px rgba(242, 84, 45, 0.3)',
                    '&:hover': {
                      backgroundColor: '#D9431E',
                    },
                  }}
                >
                  {t.nav.studentLogin}
                </Button>
              </Box>
            )}
          </Box>
        </Toolbar>
      </Container>

      {/* Mobile Drawer */}
      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        PaperProps={{
          sx: {
            width: 300,
            backgroundColor: theme.palette.background.default,
            p: 3,
            borderRadius: '24px 0 0 24px',
          },
        }}
      >
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
          <Typography variant="h6" fontWeight={900} color="#2C221E">
            {t.brand.name}
          </Typography>
          <IconButton onClick={handleDrawerToggle} size="small">
            <CloseIcon />
          </IconButton>
        </Box>

        <Divider sx={{ my: 1.5, borderColor: '#E8D5C8' }} />

        <List sx={{ py: 0 }}>
          {navLinks.map((link) => (
            <ListItem key={link.label} disablePadding sx={{ mb: 0.8 }}>
              <ListItemButton
                component={Link}
                href={link.href}
                onClick={handleDrawerToggle}
                sx={{ borderRadius: 9999 }}
              >
                <ListItemText primary={link.label} primaryTypographyProps={{ fontWeight: 800, color: theme.palette.text.primary }} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>

        <Divider sx={{ my: 2, borderColor: '#E8D5C8' }} />

        {isAuthenticated ? (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
            <Button
              component={Link}
              href={user?.role === 'admin' ? '/admin/dashboard' : '/dashboard'}
              onClick={handleDrawerToggle}
              variant="contained"
              fullWidth
              sx={{ backgroundColor: '#F2542D', color: '#FFFDFB' }}
            >
              {t.nav.dashboard}
            </Button>
            <Button
              onClick={() => {
                logout();
                handleDrawerToggle();
              }}
              variant="outlined"
              color="error"
              fullWidth
            >
              {t.nav.logout}
            </Button>
          </Box>
        ) : (
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
            <Button
              component={Link}
              href="/login"
              onClick={handleDrawerToggle}
              variant="contained"
              fullWidth
              sx={{ backgroundColor: '#F2542D', color: '#FFFDFB', borderRadius: 9999, py: 1 }}
            >
              {t.nav.studentLogin}
            </Button>
          </Box>
        )}
      </Drawer>
    </AppBar>
  );
};
