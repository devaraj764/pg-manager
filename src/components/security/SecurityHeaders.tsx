
import React, { useEffect } from "react";
import { Helmet } from "react-helmet";

/**
 * Security Headers Component
 * Adds important security headers to enhance the application's security posture
 */
export default function SecurityHeaders() {
  // Dynamic security policy based on environment
  const getContentSecurityPolicy = () => {
    const isDev = process.env.NODE_ENV === 'development';
    
    // Base CSP that applies to all environments
    const baseCSP = [
      "default-src 'self'",
      "img-src 'self' data: https:",
      "style-src 'self' 'unsafe-inline'",
      `script-src 'self' ${isDev ? "'unsafe-eval'" : ""}`,
      "connect-src 'self' https:",
      "font-src 'self' data:",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'self'",
      "manifest-src 'self'",
      "worker-src 'self' blob:",
    ];
    
    // In development, we need to be more permissive
    if (isDev) {
      baseCSP.push("upgrade-insecure-requests");
    }
    
    return baseCSP.join("; ");
  };

  useEffect(() => {
    // Add meta viewport if missing
    if (!document.querySelector('meta[name="viewport"]')) {
      const metaViewport = document.createElement('meta');
      metaViewport.name = 'viewport';
      metaViewport.content = 'width=device-width, initial-scale=1.0, maximum-scale=5.0';
      document.head.appendChild(metaViewport);
    }
    
    // Add theme color if missing
    if (!document.querySelector('meta[name="theme-color"]')) {
      const metaTheme = document.createElement('meta');
      metaTheme.name = 'theme-color';
      metaTheme.content = '#111827';
      document.head.appendChild(metaTheme);
    }
    
    // Add manifest link
    if (!document.querySelector('link[rel="manifest"]')) {
      const manifestLink = document.createElement('link');
      manifestLink.rel = 'manifest';
      manifestLink.href = '/manifest.json';
      document.head.appendChild(manifestLink);
    }
    
    // Add apple-touch-icon
    if (!document.querySelector('link[rel="apple-touch-icon"]')) {
      const appleIcon = document.createElement('link');
      appleIcon.rel = 'apple-touch-icon';
      appleIcon.href = '/apple-touch-icon.png';
      document.head.appendChild(appleIcon);
    }
  }, []);

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <meta httpEquiv="X-UA-Compatible" content="IE=edge" />
      <meta name="format-detection" content="telephone=no" />
      
      {/* Security Headers */}
      <meta httpEquiv="Content-Security-Policy" content={getContentSecurityPolicy()} />
      <meta httpEquiv="X-Content-Type-Options" content="nosniff" />
      <meta httpEquiv="X-Frame-Options" content="SAMEORIGIN" />
      <meta httpEquiv="X-XSS-Protection" content="1; mode=block" />
      <meta httpEquiv="Referrer-Policy" content="strict-origin-when-cross-origin" />
      <meta httpEquiv="Permissions-Policy" content="camera=(), microphone=(), geolocation=()" />
      <meta name="referrer" content="strict-origin-when-cross-origin" />
      
      {/* Basic SEO */}
      <meta name="description" content="PG Management System - A comprehensive solution for managing PG properties efficiently" />
      <meta name="keywords" content="PG management, property management, tenant management, rent collection" />
      <meta name="author" content="PG Management System" />
      
      {/* PWA related */}
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      <meta name="application-name" content="PG Manager" />
      
      {/* Preconnect to important domains */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      
      {/* No cache directive for sensitive pages - applied conditionally */}
      {(window.location.pathname.includes('/settings') || 
       window.location.pathname.includes('/finances')) && (
        <meta httpEquiv="Cache-Control" content="no-store, max-age=0" />
       )}
    </Helmet>
  );
}
