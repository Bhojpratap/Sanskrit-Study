import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import {
  Box,
  Drawer,
  AppBar,
  Toolbar,
  List,
  Typography,
  Divider,
  IconButton,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Avatar,
  Chip,
  Tooltip,
  Menu,
  MenuItem,
  Popover,
  Tabs,
  Tab,
  useTheme,
  useMediaQuery,
  Badge,
  Button,
  Paper,
} from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import DashboardIcon from '@mui/icons-material/Dashboard';
import VideoLibraryIcon from '@mui/icons-material/VideoLibrary';
import LiveTvIcon from '@mui/icons-material/LiveTv';
import PersonIcon from '@mui/icons-material/Person';
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings';
import PeopleIcon from '@mui/icons-material/People';
import AutoStoriesIcon from '@mui/icons-material/AutoStories';
import EventAvailableIcon from '@mui/icons-material/EventAvailable';
import CampaignIcon from '@mui/icons-material/Campaign';
import NotificationsNoneIcon from '@mui/icons-material/NotificationsNone';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import LogoutIcon from '@mui/icons-material/Logout';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import LightModeIcon from '@mui/icons-material/LightMode';
import TranslateIcon from '@mui/icons-material/Translate';
import HomeIcon from '@mui/icons-material/Home';
import SchoolIcon from '@mui/icons-material/School';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';
import BadgeIcon from '@mui/icons-material/Badge';
import AssessmentIcon from '@mui/icons-material/Assessment';
import SportsEsportsIcon from '@mui/icons-material/SportsEsports';
import { useLanguage } from '../../context/LanguageContext';
import { useThemeMode } from '../../context/ThemeModeContext';
import { useAuth } from '../../context/AuthContext';
import { useCourses } from '../../context/CourseContext';

const DRAWER_WIDTH = 260;

interface DashboardLayoutProps {
  children: React.ReactNode;
  title?: string;
}

export const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children, title }) => {
  const { t, language, toggleLanguage } = useLanguage();
  const { mode, toggleTheme } = useThemeMode();
  const { user, role, logout } = useAuth();
  const { liveClasses, notices } = useCourses();
  const router = useRouter();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    handleMenuClose();
    logout();
  };

  const hasLiveActive = liveClasses.some((c) => c.status === 'live');

  // Student Navigation Items
  const studentNavItems = [
    { label: language === 'hi' ? 'डैशबोर्ड अवलोकन' : 'Dashboard', href: '/dashboard', icon: <DashboardIcon /> },
    { label: language === 'hi' ? 'मेरे कोर्स व बैच' : 'My Courses', href: '/dashboard/courses', icon: <VideoLibraryIcon /> },
    {
      label: language === 'hi' ? 'लाइव क्लास रूम' : 'Live Classroom',
      href: '/dashboard/live',
      icon: (
        <Badge color="error" variant="dot" invisible={!hasLiveActive}>
          <LiveTvIcon />
        </Badge>
      ),
    },
    { label: language === 'hi' ? 'अभ्यास व खेल (Games)' : 'Practice & Games', href: '/dashboard/practice', icon: <SportsEsportsIcon /> },
    { label: language === 'hi' ? 'पहचान पत्र (ID Card)' : 'Student ID Card', href: '/dashboard/id-card', icon: <BadgeIcon /> },
    { label: language === 'hi' ? 'प्रगति पत्रक व विश्लेषण' : 'Report & Analytics', href: '/dashboard/progress', icon: <AssessmentIcon /> },
    { label: language === 'hi' ? 'सूचनाएं एवं अपडेट' : 'Notifications', href: '/dashboard/notifications', icon: <NotificationsNoneIcon /> },
    { label: language === 'hi' ? 'विद्यार्थी प्रोफ़ाइल' : 'My Profile', href: '/dashboard/profile', icon: <PersonIcon /> },
  ];

  // Admin Navigation Items
  const adminNavItems = [
    { label: language === 'hi' ? 'एडमिन ओवरव्यू' : 'Admin Overview', href: '/admin/dashboard', icon: <DashboardIcon /> },
    { label: language === 'hi' ? 'विद्यार्थी डायरेक्टरी' : 'Students List', href: '/admin/dashboard?tab=students', icon: <PeopleIcon /> },
    { label: language === 'hi' ? 'बैच व कोर्स प्रबंधक' : 'Manage Courses', href: '/admin/dashboard?tab=courses', icon: <AutoStoriesIcon /> },
    { label: language === 'hi' ? 'लाइव क्लास शेड्यूलर' : 'Live Scheduler', href: '/admin/dashboard?tab=live', icon: <EventAvailableIcon /> },
    { label: language === 'hi' ? 'सूचना पट्ट' : 'Announcements', href: '/admin/dashboard?tab=notices', icon: <CampaignIcon /> },
  ];

  const currentNavItems = role === 'admin' ? adminNavItems : studentNavItems;

  const drawerContent = (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Brand Header */}
      <Box sx={{ p: 2.5, display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <Box
          sx={{
            width: 38,
            height: 38,
            borderRadius: '50%',
            backgroundColor: '#F2542D',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFFDFB',
            fontWeight: 900,
            fontSize: '1.2rem',
            boxShadow: '0 4px 12px rgba(242, 84, 45, 0.35)',
          }}
        >
          ✳
        </Box>
        <Box>
          <Typography variant="subtitle1" fontWeight={900} sx={{ lineHeight: 1.1, letterSpacing: '-0.02em', color: theme.palette.text.primary }}>
            {t.brand.name}
          </Typography>
          <Chip
            size="small"
            label={
              role === 'admin'
                ? (language === 'hi' ? 'व्यवस्थापक (Admin)' : 'Admin Console')
                : (language === 'hi' ? 'विद्यार्थी पोर्टल' : 'Student Portal')
            }
            sx={{
              height: 22,
              fontSize: '0.68rem',
              fontWeight: 800,
              mt: 0.5,
              borderRadius: 9999,
              backgroundColor: role === 'admin' ? 'rgba(242, 84, 45, 0.12)' : '#F6E3D5',
              color: role === 'admin' ? '#F2542D' : '#2C221E',
              border: `1px solid ${role === 'admin' ? 'rgba(242, 84, 45, 0.25)' : '#E8D5C8'}`,
            }}
          />
        </Box>
      </Box>

      <Divider sx={{ borderColor: '#E8D5C8' }} />

      {/* Navigation Links */}
      <List sx={{ px: 1.5, py: 2, flexGrow: 1 }}>
        {currentNavItems.map((item) => {
          const isActive = router.asPath === item.href || router.pathname === item.href;
          return (
            <ListItem key={item.label} disablePadding sx={{ mb: 0.8 }}>
              <ListItemButton
                component={Link}
                href={item.href}
                onClick={isMobile ? handleDrawerToggle : undefined}
                sx={{
                  borderRadius: 9999,
                  py: 1.1,
                  px: 2,
                  backgroundColor: isActive
                    ? mode === 'light'
                      ? '#F6E3D5'
                      : 'rgba(246, 227, 213, 0.15)'
                    : 'transparent',
                  color: isActive ? '#F2542D' : theme.palette.text.primary,
                  '&:hover': {
                    backgroundColor: mode === 'light' ? 'rgba(246, 227, 213, 0.5)' : 'rgba(255,255,255,0.04)',
                  },
                }}
              >
                <ListItemIcon
                  sx={{
                    minWidth: 38,
                    color: isActive ? '#F2542D' : theme.palette.text.secondary,
                  }}
                >
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{
                    fontWeight: isActive ? 900 : 600,
                    fontSize: '0.9rem',
                    letterSpacing: '0.01em',
                  }}
                />
              </ListItemButton>
            </ListItem>
          );
        })}
      </List>

      <Divider sx={{ borderColor: mode === 'light' ? '#E8D5C8' : 'rgba(255,255,255,0.08)' }} />

      {/* Bottom User Status Card with Account Type Flag */}
      <Box sx={{ p: 2, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
        <Box
          sx={{
            p: 1.5,
            borderRadius: '16px',
            backgroundColor: mode === 'light' ? '#FFFDFB' : 'rgba(255,255,255,0.03)',
            border: `1px solid ${mode === 'light' ? '#E8D5C8' : 'rgba(255,255,255,0.08)'}`,
            display: 'flex',
            alignItems: 'center',
            gap: 1.2,
          }}
        >
          <Avatar
            src={user?.avatar}
            alt={user?.name || 'User'}
            sx={{
              width: 34,
              height: 34,
              backgroundColor: role === 'admin' ? '#F2542D' : '#F6B882',
              color: '#FFFDFB',
              fontWeight: 900,
              fontSize: '0.95rem',
              border: `2px solid ${role === 'admin' ? '#F2542D' : '#F68CB4'}`,
            }}
          >
            {user?.name ? user.name[0] : (role === 'admin' ? 'A' : 'S')}
          </Avatar>
          <Box sx={{ flexGrow: 1, minWidth: 0 }}>
            <Typography variant="body2" fontWeight={800} noWrap sx={{ lineHeight: 1.2, color: theme.palette.text.primary }}>
              {user?.name || (role === 'admin' ? 'Acharya Ji' : 'Student')}
            </Typography>
            {/* Account Type Flag */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.6, mt: 0.4 }}>
              <Box
                sx={{
                  width: 7,
                  height: 7,
                  borderRadius: '50%',
                  backgroundColor: role === 'admin' ? '#F2542D' : '#16A34A',
                  boxShadow: role === 'admin' ? '0 0 6px rgba(242, 84, 45, 0.6)' : '0 0 6px rgba(22, 163, 74, 0.6)',
                }}
              />
              <Typography
                variant="caption"
                sx={{
                  fontWeight: 800,
                  fontSize: '0.72rem',
                  color: role === 'admin' ? '#F2542D' : '#16A34A',
                  letterSpacing: '0.02em',
                  textTransform: 'uppercase',
                }}
              >
                {role === 'admin'
                  ? (language === 'hi' ? 'आचार्य जी (एडमिन)' : 'Admin / Teacher')
                  : (language === 'hi' ? 'सत्यापित विद्यार्थी' : 'Verified Student')}
              </Typography>
            </Box>
          </Box>
        </Box>

        <Button
          component={Link}
          href="/"
          startIcon={<HomeIcon />}
          size="small"
          variant="outlined"
          sx={{
            borderColor: mode === 'light' ? '#E8D5C8' : theme.palette.divider,
            color: theme.palette.text.secondary,
            justifyContent: 'flex-start',
            borderRadius: '12px',
            py: 0.8,
            fontWeight: 700,
            fontSize: '0.8rem',
            '&:hover': {
              borderColor: '#F2542D',
              color: '#F2542D',
              backgroundColor: 'rgba(242, 84, 45, 0.05)',
            },
          }}
        >
          {language === 'hi' ? 'वेबसाइट मुख्य पृष्ठ' : 'Back to Website'}
        </Button>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', backgroundColor: theme.palette.background.default }}>
      {/* Top App Bar */}
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          width: { md: `calc(100% - ${DRAWER_WIDTH}px)` },
          ml: { md: `${DRAWER_WIDTH}px` },
          backgroundColor: mode === 'light' ? 'rgba(253, 247, 240, 0.94)' : 'rgba(28, 21, 18, 0.94)',
          backdropFilter: 'blur(16px)',
          borderBottom: `1px solid ${theme.palette.divider}`,
          color: theme.palette.text.primary,
        }}
      >
        <Toolbar sx={{ justifyContent: 'space-between', px: { xs: 2, sm: 3 } }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
            <IconButton
              color="inherit"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ display: { md: 'none' } }}
            >
              <MenuIcon />
            </IconButton>
            <Typography variant="h6" fontWeight={800} sx={{ fontSize: { xs: '1rem', sm: '1.2rem' } }}>
              {title || (role === 'admin' ? t.dashboard.adminPortal : t.dashboard.studentPortal)}
            </Typography>
          </Box>

          {/* Right Header Controls */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: { xs: 1, sm: 1.5 } }}>
            {/* Sleek Modern Live Class Beacon */}
            {hasLiveActive && (
              <Box
                component={Link}
                href="/dashboard/live"
                sx={{
                  display: { xs: 'none', sm: 'inline-flex' },
                  alignItems: 'center',
                  gap: 0.9,
                  px: 1.6,
                  py: 0.65,
                  borderRadius: 9999,
                  textDecoration: 'none',
                  backgroundColor: mode === 'light' ? 'rgba(242, 84, 45, 0.08)' : 'rgba(242, 84, 45, 0.18)',
                  border: '1.5px solid rgba(242, 84, 45, 0.35)',
                  color: '#F2542D',
                  transition: 'all 0.22s ease',
                  cursor: 'pointer',
                  '&:hover': {
                    backgroundColor: '#F2542D',
                    borderColor: '#F2542D',
                    color: '#FFFDFB',
                    transform: 'translateY(-1px)',
                    boxShadow: '0 4px 14px rgba(242, 84, 45, 0.35)',
                    '& .live-beacon-dot': {
                      backgroundColor: '#FFFDFB',
                      boxShadow: '0 0 8px #FFFDFB',
                    },
                  },
                }}
              >
                {/* Glowing Pulsing Beacon Dot */}
                <Box
                  className="live-beacon-dot"
                  sx={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    backgroundColor: '#F2542D',
                    boxShadow: '0 0 0 0 rgba(242, 84, 45, 0.7)',
                    animation: 'liveBeaconPulse 1.8s infinite ease-in-out',
                    '@keyframes liveBeaconPulse': {
                      '0%': {
                        transform: 'scale(0.95)',
                        boxShadow: '0 0 0 0 rgba(242, 84, 45, 0.7)',
                      },
                      '70%': {
                        transform: 'scale(1)',
                        boxShadow: '0 0 0 8px rgba(242, 84, 45, 0)',
                      },
                      '100%': {
                        transform: 'scale(0.95)',
                        boxShadow: '0 0 0 0 rgba(242, 84, 45, 0)',
                      },
                    },
                  }}
                />

                <LiveTvIcon sx={{ fontSize: 16, color: 'inherit' }} />

                <Typography
                  component="span"
                  sx={{
                    fontWeight: 900,
                    fontSize: '0.74rem',
                    letterSpacing: '0.04em',
                    textTransform: 'uppercase',
                    color: 'inherit',
                    lineHeight: 1,
                  }}
                >
                  {language === 'hi' ? 'लाइव क्लास जारी है' : 'Live Class Active'}
                </Typography>
              </Box>
            )}

            {/* Single Notification Bell Icon Button linking to dedicated /dashboard/notifications */}
            <Tooltip title={language === 'hi' ? 'सूचनाएं एवं अपडेट' : 'Notifications & Updates'}>
              <IconButton
                component={Link}
                href="/dashboard/notifications"
                size="small"
                sx={{
                  border: `1px solid ${mode === 'light' ? '#E8D5C8' : theme.palette.divider}`,
                  backgroundColor: mode === 'light' ? '#FFFDFB' : 'rgba(255,255,255,0.03)',
                  color: mode === 'light' ? '#2C221E' : '#FFFDFB',
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    borderColor: '#F2542D',
                    color: '#F2542D',
                    backgroundColor: mode === 'light' ? '#FFF9F5' : 'rgba(242, 84, 45, 0.08)',
                    transform: 'translateY(-1px)',
                  },
                }}
              >
                <Badge
                  badgeContent={3}
                  sx={{
                    '& .MuiBadge-badge': {
                      backgroundColor: '#F2542D',
                      color: '#FFFDFB',
                      fontSize: '0.65rem',
                      height: 17,
                      minWidth: 17,
                      fontWeight: 900,
                    },
                  }}
                >
                  <NotificationsNoneIcon fontSize="small" sx={{ color: 'inherit' }} />
                </Badge>
              </IconButton>
            </Tooltip>

            {/* Language Switch */}
            <Tooltip title={language === 'hi' ? 'Switch to English' : 'हिन्दी'}>
              <IconButton
                onClick={toggleLanguage}
                size="small"
                sx={{ border: `1px solid ${theme.palette.divider}` }}
              >
                <TranslateIcon fontSize="small" />
              </IconButton>
            </Tooltip>

            {/* Dark / Light Mode */}
            <Tooltip title={mode === 'light' ? 'Dark Mode' : 'Light Mode'}>
              <IconButton
                onClick={toggleTheme}
                size="small"
                sx={{ border: `1px solid ${theme.palette.divider}` }}
              >
                {mode === 'light' ? <DarkModeIcon fontSize="small" /> : <LightModeIcon fontSize="small" sx={{ color: '#F59E0B' }} />}
              </IconButton>
            </Tooltip>

            {/* User Profile Rounded Avatar Button */}
            <Tooltip title={user?.name || (role === 'admin' ? 'Acharya Ji' : 'Student')}>
              <IconButton
                onClick={handleMenuOpen}
                size="small"
                sx={{
                  p: '3px',
                  border: `2px solid ${role === 'admin' ? '#F2542D' : '#F68CB4'}`,
                  borderRadius: '50%',
                  transition: 'all 0.2s ease',
                  '&:hover': {
                    transform: 'scale(1.06)',
                    boxShadow: '0 4px 14px rgba(242, 84, 45, 0.25)',
                  },
                }}
              >
                <Avatar
                  src={user?.avatar}
                  alt={user?.name || 'User'}
                  sx={{
                    width: 36,
                    height: 36,
                    fontSize: '0.95rem',
                    fontWeight: 800,
                    backgroundColor: role === 'admin' ? '#F2542D' : '#F6B882',
                    color: '#FFFDFB',
                  }}
                >
                  {user?.name ? user.name[0] : (role === 'admin' ? 'A' : 'S')}
                </Avatar>
              </IconButton>
            </Tooltip>

            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleMenuClose}
              PaperProps={{
                elevation: 0,
                sx: {
                  minWidth: 230,
                  borderRadius: '18px',
                  mt: 1.5,
                  p: 1,
                  backgroundColor: mode === 'light' ? '#FFFDFB' : '#2A201B',
                  border: `1px solid ${mode === 'light' ? '#E8D5C8' : 'rgba(255,255,255,0.08)'}`,
                  boxShadow: '0 12px 32px rgba(44, 34, 30, 0.12)',
                },
              }}
            >
              {/* Account Identity & Type Flag Header */}
              <Box sx={{ p: 1.5, pb: 1.2 }}>
                <Typography variant="subtitle2" fontWeight={900} sx={{ lineHeight: 1.2, color: theme.palette.text.primary }}>
                  {user?.name || (role === 'admin' ? 'Acharya Girdhari Narayan Sahu' : 'Student')}
                </Typography>
                <Typography variant="caption" sx={{ color: theme.palette.text.secondary, display: 'block', mb: 1, fontSize: '0.75rem' }}>
                  {user?.email || (role === 'admin' ? 'admin@sanskritstudy.com' : 'student@sanskritstudy.com')}
                </Typography>

                {/* Explicit Type Flag Badge */}
                <Chip
                  size="small"
                  icon={
                    <Box
                      sx={{
                        width: 7,
                        height: 7,
                        borderRadius: '50%',
                        backgroundColor: role === 'admin' ? '#F2542D' : '#16A34A',
                        ml: '8px !important',
                      }}
                    />
                  }
                  label={
                    role === 'admin'
                      ? (language === 'hi' ? 'व्यवस्थापक (Admin)' : 'Admin / Teacher Account')
                      : (language === 'hi' ? 'विद्यार्थी (Student)' : 'Student Account')
                  }
                  sx={{
                    fontWeight: 800,
                    fontSize: '0.7rem',
                    borderRadius: 9999,
                    backgroundColor: role === 'admin' ? 'rgba(242, 84, 45, 0.12)' : 'rgba(22, 163, 74, 0.12)',
                    color: role === 'admin' ? '#F2542D' : '#16A34A',
                    border: `1px solid ${role === 'admin' ? 'rgba(242, 84, 45, 0.25)' : 'rgba(22, 163, 74, 0.25)'}`,
                  }}
                />
              </Box>

              <Divider sx={{ my: 0.8, borderColor: mode === 'light' ? '#E8D5C8' : 'rgba(255,255,255,0.08)' }} />

              <MenuItem
                component={Link}
                href={role === 'admin' ? '/admin/dashboard' : '/dashboard/profile'}
                onClick={handleMenuClose}
                sx={{ borderRadius: '10px', py: 1 }}
              >
                <ListItemIcon>
                  {role === 'admin' ? (
                    <AdminPanelSettingsIcon fontSize="small" sx={{ color: '#F2542D' }} />
                  ) : (
                    <PersonIcon fontSize="small" sx={{ color: '#F2542D' }} />
                  )}
                </ListItemIcon>
                <Typography variant="body2" fontWeight={700}>
                  {role === 'admin'
                    ? (language === 'hi' ? 'एडमिन कंसोल' : 'Admin Console')
                    : (language === 'hi' ? 'मेरी प्रोफ़ाइल' : 'My Profile')}
                </Typography>
              </MenuItem>

              {role === 'student' && (
                <MenuItem
                  component={Link}
                  href="/dashboard/id-card"
                  onClick={handleMenuClose}
                  sx={{ borderRadius: '10px', py: 1 }}
                >
                  <ListItemIcon>
                    <BadgeIcon fontSize="small" sx={{ color: '#F2542D' }} />
                  </ListItemIcon>
                  <Typography variant="body2" fontWeight={700}>
                    {language === 'hi' ? 'पहचान पत्र (ID Card)' : 'Student ID Card'}
                  </Typography>
                </MenuItem>
              )}

              <MenuItem
                component={Link}
                href="/dashboard/notifications"
                onClick={handleMenuClose}
                sx={{ borderRadius: '10px', py: 1 }}
              >
                <ListItemIcon>
                  <NotificationsNoneIcon fontSize="small" sx={{ color: '#F2542D' }} />
                </ListItemIcon>
                <Typography variant="body2" fontWeight={700}>
                  {language === 'hi' ? 'सूचनाएं (Notifications)' : 'Notifications'}
                </Typography>
              </MenuItem>

              <Divider sx={{ my: 0.8, borderColor: mode === 'light' ? '#E8D5C8' : 'rgba(255,255,255,0.08)' }} />

              <MenuItem onClick={handleLogout} sx={{ borderRadius: '10px', py: 1, color: 'error.main' }}>
                <ListItemIcon>
                  <LogoutIcon fontSize="small" color="error" />
                </ListItemIcon>
                <Typography variant="body2" fontWeight={800}>
                  {t.nav.logout}
                </Typography>
              </MenuItem>
            </Menu>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Sidebar for Desktop */}
      <Box
        component="nav"
        sx={{ width: { md: DRAWER_WIDTH }, flexShrink: { md: 0 } }}
      >
        {/* Mobile Temporary Drawer */}
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{ keepMounted: true }}
          sx={{
            display: { xs: 'block', md: 'none' },
            '& .MuiDrawer-paper': {
              boxSizing: 'border-box',
              width: DRAWER_WIDTH,
              backgroundColor: theme.palette.background.paper,
            },
          }}
        >
          {drawerContent}
        </Drawer>

        {/* Desktop Permanent Drawer */}
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', md: 'block' },
            '& .MuiDrawer-paper': {
              boxSizing: 'border-box',
              width: DRAWER_WIDTH,
              borderRight: `1px solid ${theme.palette.divider}`,
              backgroundColor: theme.palette.background.paper,
            },
          }}
          open
        >
          {drawerContent}
        </Drawer>
      </Box>

      {/* Main Content Viewport */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: { xs: 2, sm: 3, md: 4 },
          width: { md: `calc(100% - ${DRAWER_WIDTH}px)` },
          mt: '64px',
          minHeight: 'calc(100vh - 64px)',
          backgroundColor: theme.palette.background.default,
        }}
      >
        {children}
      </Box>
    </Box>
  );
};
