import React, { useState } from 'react';
import { useRouter } from 'next/router';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  Box,
  Typography,
  Button,
  TextField,
  Divider,
  RadioGroup,
  FormControlLabel,
  Radio,
  Paper,
  CircularProgress,
  IconButton,
  Chip,
  useTheme,
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import QrCode2Icon from '@mui/icons-material/QrCode2';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import confetti from 'canvas-confetti';
import { CourseBatch } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { useAuth } from '../../context/AuthContext';
import { useCourses } from '../../context/CourseContext';
import { notify } from '../../utils/notify';

interface CoursePurchaseModalProps {
  open: boolean;
  course: CourseBatch;
  onClose: () => void;
}

export const CoursePurchaseModal: React.FC<CoursePurchaseModalProps> = ({ open, course, onClose }) => {
  const { t, language } = useLanguage();
  const { user, enrollInCourse, isAuthenticated, loginAsStudent } = useAuth();
  const { recordTransaction } = useCourses();
  const router = useRouter();
  const theme = useTheme();

  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'Card' | 'NetBanking'>('UPI');
  const [couponCode, setCouponCode] = useState('');
  const [discountAmount, setDiscountAmount] = useState(0);
  const [couponSuccess, setCouponSuccess] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [txnId, setTxnId] = useState('');

  const finalPrice = Math.max(0, course.price - discountAmount);

  const handleApplyCoupon = () => {
    const code = couponCode.trim().toUpperCase();
    if (code === 'GURUJI' || code === 'SANSKRIT100') {
      setDiscountAmount(200);
      setCouponSuccess(true);
      notify.success(t.checkout.couponApplied);
    } else {
      notify.warning(language === 'hi' ? 'अमान्य कूपन कोड। कृपया GURUJI का उपयोग करें।' : 'Invalid coupon code. Try using GURUJI');
    }
  };

  const handleConfirmPayment = () => {
    if (!isAuthenticated) {
      loginAsStudent();
    }

    setIsProcessing(true);

    setTimeout(() => {
      const generatedTxnId = recordTransaction({
        courseId: course.id,
        courseTitle: course.title,
        amount: finalPrice,
        paymentMethod,
        status: 'Success',
        studentName: user?.name || 'Aarav Sharma',
        studentEmail: user?.email || 'student@sanskritstudy.com',
      });

      enrollInCourse(course.id);
      setTxnId(generatedTxnId);
      setIsProcessing(false);
      setIsCompleted(true);

      try {
        confetti({
          particleCount: 110,
          spread: 80,
          origin: { y: 0.6 },
          colors: ['#F2542D', '#F68CB4', '#F6B882', '#FFFDFB'],
        });
      } catch {
        // ignore
      }

      notify.success(t.checkout.successTitle);
    }, 1800);
  };

  const handleGoToDashboard = () => {
    onClose();
    router.push(`/dashboard/player/${course.id}`);
  };

  return (
    <Dialog
      open={open}
      onClose={isProcessing ? undefined : onClose}
      maxWidth="sm"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: '24px',
          p: { xs: 1.5, sm: 2.5 },
          overflow: 'hidden',
          backgroundColor: '#FFFDFB',
          border: '1px solid #E8D5C8',
        },
      }}
    >
      <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', pb: 1 }}>
        <Typography variant="h6" fontWeight={900} color="#2C221E">
          {isCompleted ? t.checkout.successTitle : t.checkout.modalTitle}
        </Typography>
        {!isProcessing && (
          <IconButton onClick={onClose} size="small" sx={{ borderRadius: '50%' }}>
            <CloseIcon />
          </IconButton>
        )}
      </DialogTitle>

      <DialogContent sx={{ pt: 1 }}>
        {isCompleted ? (
          /* SUCCESS STATE */
          <Box sx={{ textAlign: 'center', py: 3 }}>
            <Box
              sx={{
                width: 76,
                height: 76,
                borderRadius: '50%',
                backgroundColor: 'rgba(242, 84, 45, 0.12)',
                color: '#F2542D',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                mx: 'auto',
                mb: 2.5,
              }}
            >
              <CheckCircleOutlineIcon sx={{ fontSize: 48 }} />
            </Box>
            <Typography variant="h5" fontWeight={900} gutterBottom>
              {language === 'hi' ? 'प्रवेश सुनिश्चित हुआ!' : 'Enrollment Confirmed!'}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ maxWidth: 420, mx: 'auto', mb: 3 }}>
              {t.checkout.successMsg}
            </Typography>

            <Paper
              variant="outlined"
              sx={{
                p: 2.5,
                borderRadius: '20px',
                textAlign: 'left',
                backgroundColor: theme.palette.mode === 'light' ? '#F7F6FC' : 'rgba(255,255,255,0.03)',
                mb: 3,
                borderColor: theme.palette.divider,
              }}
            >
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="caption" color="text.secondary">
                  {language === 'hi' ? 'लेन-देन आईडी:' : 'Transaction ID:'}
                </Typography>
                <Typography variant="caption" fontWeight={800}>
                  {txnId}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="caption" color="text.secondary">
                  {language === 'hi' ? 'बैच:' : 'Batch:'}
                </Typography>
                <Typography variant="caption" fontWeight={800}>
                  {language === 'hi' ? course.titleHi : course.title}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                <Typography variant="caption" color="text.secondary">
                  {language === 'hi' ? 'भुगतान राशि:' : 'Amount Paid:'}
                </Typography>
                <Typography variant="caption" fontWeight={900} color="primary" sx={{ fontSize: '0.9rem' }}>
                  ₹{finalPrice}
                </Typography>
              </Box>
            </Paper>

            <Button
              variant="contained"
              color="secondary"
              fullWidth
              size="large"
              onClick={handleGoToDashboard}
              endIcon={<ArrowForwardIcon sx={{ fontSize: 16 }} />}
              sx={{ py: 1.5, fontWeight: 800, borderRadius: 9999 }}
            >
              {language === 'hi' ? 'अभी क्लास शुरू करें (Go to Player)' : 'Start Learning Now'}
            </Button>
          </Box>
        ) : (
          /* CHECKOUT STEP */
          <Box>
            <Paper
              variant="outlined"
              sx={{
                p: 2,
                borderRadius: '24px',
                mb: 2.5,
                display: 'flex',
                gap: 2,
                alignItems: 'center',
                backgroundColor: theme.palette.mode === 'light' ? '#F7F6FC' : 'rgba(255,255,255,0.02)',
                borderColor: theme.palette.divider,
              }}
            >
              <Box
                sx={{
                  width: 64,
                  height: 64,
                  borderRadius: '16px',
                  backgroundImage: `url(${course.thumbnail})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  flexShrink: 0,
                }}
              />
              <Box sx={{ flexGrow: 1 }}>
                <Typography variant="subtitle2" fontWeight={900}>
                  {language === 'hi' ? course.titleHi : course.title}
                </Typography>
                <Typography variant="caption" color="text.secondary" display="block">
                  {course.liveClassesPerWeek} {language === 'hi' ? 'लाइव क्लास / सप्ताह' : 'Live classes/wk'} • {course.totalLectures} {language === 'hi' ? 'लेक्चर्स' : 'Lectures'}
                </Typography>
                <Typography variant="body2" fontWeight={800} color="primary">
                  ₹{course.price}
                </Typography>
              </Box>
            </Paper>

            {/* Coupon Code Input */}
            <Box sx={{ mb: 2.5 }}>
              <Typography variant="caption" fontWeight={700} color="text.secondary" sx={{ display: 'block', mb: 0.8 }}>
                {t.checkout.enterCoupon}
              </Typography>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <TextField
                  size="small"
                  fullWidth
                  placeholder="e.g. GURUJI"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  disabled={couponSuccess}
                  InputProps={{
                    sx: { borderRadius: '16px' },
                    startAdornment: <LocalOfferIcon fontSize="small" sx={{ mr: 1, color: 'text.secondary' }} />,
                  }}
                />
                <Button
                  variant="outlined"
                  onClick={handleApplyCoupon}
                  disabled={couponSuccess || !couponCode.trim()}
                  sx={{ px: 2.5, fontWeight: 800, borderRadius: 9999 }}
                >
                  {couponSuccess ? 'Applied' : t.checkout.applyCoupon}
                </Button>
              </Box>
              {couponSuccess && (
                <Chip
                  label="✓ Extra ₹200 Guru Discount Applied"
                  size="small"
                  color="success"
                  sx={{ mt: 1, fontWeight: 700 }}
                />
              )}
            </Box>

            {/* Price Breakdown */}
            <Box sx={{ mb: 2.5, p: 2, borderRadius: '20px', backgroundColor: theme.palette.mode === 'light' ? '#F7F6FC' : 'rgba(255,255,255,0.03)' }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.8 }}>
                <Typography variant="body2" color="text.secondary">
                  {t.checkout.originalPrice}
                </Typography>
                <Typography variant="body2" sx={{ textDecoration: 'line-through' }}>
                  ₹{course.originalPrice}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.8 }}>
                <Typography variant="body2" color="text.secondary">
                  {t.checkout.discount}
                </Typography>
                <Typography variant="body2" color={theme.palette.primary.main} fontWeight={700}>
                  -₹{course.originalPrice - course.price}
                </Typography>
              </Box>
              {discountAmount > 0 && (
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.8 }}>
                  <Typography variant="body2" color={theme.palette.primary.main} fontWeight={700}>
                    Coupon (GURUJI)
                  </Typography>
                  <Typography variant="body2" color={theme.palette.primary.main} fontWeight={700}>
                    -₹{discountAmount}
                  </Typography>
                </Box>
              )}
              <Divider sx={{ my: 1 }} />
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Typography variant="subtitle1" fontWeight={900}>
                  {t.checkout.totalPayable}
                </Typography>
                <Typography variant="h5" fontWeight={900} color="primary">
                  ₹{finalPrice}
                </Typography>
              </Box>
            </Box>

            {/* Payment Options */}
            <Typography variant="subtitle2" fontWeight={800} sx={{ mb: 1 }}>
              {t.checkout.paymentMethod}
            </Typography>
            <RadioGroup
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value as any)}
              sx={{ mb: 3 }}
            >
              <Paper
                variant="outlined"
                sx={{
                  p: 1.2,
                  px: 1.8,
                  borderRadius: '16px',
                  mb: 1,
                  borderColor: paymentMethod === 'UPI' ? theme.palette.primary.main : theme.palette.divider,
                  backgroundColor: paymentMethod === 'UPI' ? (theme.palette.mode === 'light' ? 'rgba(124, 92, 238, 0.06)' : 'rgba(162, 135, 255, 0.1)') : 'transparent',
                }}
              >
                <FormControlLabel
                  value="UPI"
                  control={<Radio size="small" />}
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <QrCode2Icon sx={{ color: theme.palette.primary.main }} />
                      <Typography variant="body2" fontWeight={700}>
                        {t.checkout.upi}
                      </Typography>
                    </Box>
                  }
                  sx={{ width: '100%', m: 0 }}
                />
              </Paper>

              <Paper
                variant="outlined"
                sx={{
                  p: 1.2,
                  px: 1.8,
                  borderRadius: '16px',
                  mb: 1,
                  borderColor: paymentMethod === 'Card' ? theme.palette.primary.main : theme.palette.divider,
                  backgroundColor: paymentMethod === 'Card' ? (theme.palette.mode === 'light' ? 'rgba(124, 92, 238, 0.06)' : 'rgba(162, 135, 255, 0.1)') : 'transparent',
                }}
              >
                <FormControlLabel
                  value="Card"
                  control={<Radio size="small" />}
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <CreditCardIcon sx={{ color: '#8B5CF6' }} />
                      <Typography variant="body2" fontWeight={700}>
                        {t.checkout.card}
                      </Typography>
                    </Box>
                  }
                  sx={{ width: '100%', m: 0 }}
                />
              </Paper>

              <Paper
                variant="outlined"
                sx={{
                  p: 1.2,
                  px: 1.8,
                  borderRadius: '16px',
                  borderColor: paymentMethod === 'NetBanking' ? theme.palette.primary.main : theme.palette.divider,
                  backgroundColor: paymentMethod === 'NetBanking' ? (theme.palette.mode === 'light' ? 'rgba(124, 92, 238, 0.06)' : 'rgba(162, 135, 255, 0.1)') : 'transparent',
                }}
              >
                <FormControlLabel
                  value="NetBanking"
                  control={<Radio size="small" />}
                  label={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <AccountBalanceIcon sx={{ color: '#10B981' }} />
                      <Typography variant="body2" fontWeight={700}>
                        {t.checkout.netBanking}
                      </Typography>
                    </Box>
                  }
                  sx={{ width: '100%', m: 0 }}
                />
              </Paper>
            </RadioGroup>

            {/* Pay Button: Pill Button in Vibrant Tangerine (#F2542D) */}
            <Button
              variant="contained"
              fullWidth
              size="large"
              disabled={isProcessing}
              onClick={handleConfirmPayment}
              endIcon={!isProcessing ? <ArrowForwardIcon sx={{ fontSize: 16 }} /> : undefined}
              sx={{
                backgroundColor: '#F2542D',
                color: '#FFFDFB',
                py: 1.6,
                fontWeight: 900,
                fontSize: '0.95rem',
                letterSpacing: '0.04em',
                borderRadius: 9999,
                boxShadow: '0 8px 24px rgba(242, 84, 45, 0.35)',
                '&:hover': {
                  backgroundColor: '#D9431E',
                },
              }}
            >
              {isProcessing ? (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <CircularProgress size={20} color="inherit" />
                  <Typography variant="body2" fontWeight={700}>
                    {t.checkout.simulatingPayment}
                  </Typography>
                </Box>
              ) : (
                `${t.checkout.payNow} (₹${finalPrice})`
              )}
            </Button>
          </Box>
        )}
      </DialogContent>
    </Dialog>
  );
};
