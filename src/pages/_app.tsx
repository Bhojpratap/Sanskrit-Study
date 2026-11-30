import React from 'react';
import type { AppProps } from 'next/app';
import Head from 'next/head';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { LanguageProvider } from '../context/LanguageContext';
import { ThemeModeProvider } from '../context/ThemeModeContext';
import { AuthProvider } from '../context/AuthContext';
import { CourseProvider } from '../context/CourseContext';

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <title>Sanskrit Study | Acharya Girdhari Narayan Sahu</title>
        <meta name="viewport" content="initial-scale=1, width=device-width" />
        <meta
          name="description"
          content="Learn Sanskrit with Acharya Girdhari Narayan Sahu (M.A. in Sanskrit, 20+ years of teaching excellence). Foundation Class 6-8, Board 9-10th & 1-on-1 Mentorship."
        />
        <link rel="icon" href="/favicon.ico" />
        <style>{`
          /* Toastify UI & Signature Rainbow Timeline Progress Bar */
          .Toastify__toast-container {
            z-index: 999999 !important;
          }

          .Toastify__toast {
            border-radius: 8px !important;
            font-family: inherit !important;
            background: #FFFFFF !important;
            color: #333333 !important;
            box-shadow: 0 4px 18px rgba(0, 0, 0, 0.09), 0 1px 4px rgba(0, 0, 0, 0.05) !important;
            border: 1px solid rgba(0, 0, 0, 0.06) !important;
            padding: 14px 16px !important;
            min-height: 56px !important;
          }

          .Toastify__toast-body {
            padding: 0 4px !important;
            margin: 0 !important;
            color: #2D3748 !important;
            font-size: 0.92rem !important;
            font-weight: 600 !important;
          }

          .Toastify__close-button {
            color: #A0AEC0 !important;
            opacity: 0.7 !important;
            transition: all 0.2s ease !important;
            align-self: center !important;
          }

          .Toastify__close-button:hover {
            color: #4A5568 !important;
            opacity: 1 !important;
          }

          /* Signature Multi-Color Rainbow Timeline Progress Bar */
          .Toastify__progress-bar,
          .Toastify__progress-bar--info,
          .Toastify__progress-bar--success,
          .Toastify__progress-bar--warning,
          .Toastify__progress-bar--error,
          .Toastify__progress-bar-theme--light,
          .Toastify__progress-bar-theme--colored {
            background: linear-gradient(
              to right,
              #4cd964,
              #5ac8fa,
              #007aff,
              #34aadc,
              #5856d6,
              #ff2d55
            ) !important;
            height: 4.5px !important;
            opacity: 1 !important;
            border-bottom-left-radius: 8px !important;
            border-bottom-right-radius: 8px !important;
          }

          .Toastify__progress-bar--bg {
            background: rgba(0, 0, 0, 0.04) !important;
          }
        `}</style>
      </Head>

      <LanguageProvider>
        <ThemeModeProvider>
          <AuthProvider>
            <CourseProvider>
              <Component {...pageProps} />
              <ToastContainer
                position="top-right"
                autoClose={3500}
                hideProgressBar={false}
                newestOnTop
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
              />
            </CourseProvider>
          </AuthProvider>
        </ThemeModeProvider>
      </LanguageProvider>
    </>
  );
}

