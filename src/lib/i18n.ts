
/**
 * Internationalization (i18n) Utilities
 * Provides translation and localization capabilities for the application
 * Even with only one language enabled initially, this foundation makes
 * adding languages easier in the future
 */

// Define supported locales
export const SUPPORTED_LOCALES = ['en-US'];
export const DEFAULT_LOCALE = 'en-US';

// Type for translation messages
export type TranslationMessages = Record<string, string>;

// Translation storage by locale
const translations: Record<string, TranslationMessages> = {
  'en-US': {
    // Common UI elements
    'app.title': 'PG Management System',
    'app.loading': 'Loading...',
    'app.error': 'An error occurred',
    'app.save': 'Save',
    'app.cancel': 'Cancel',
    'app.delete': 'Delete',
    'app.edit': 'Edit',
    'app.view': 'View',
    'app.back': 'Back',
    'app.next': 'Next',
    'app.submit': 'Submit',
    'app.retry': 'Retry',
    
    // Navigation and sections
    'nav.dashboard': 'Dashboard',
    'nav.tenants': 'Tenants',
    'nav.rooms': 'Rooms',
    'nav.finances': 'Finances',
    'nav.maintenance': 'Maintenance',
    'nav.settings': 'Settings',
    
    // Auth
    'auth.login': 'Login',
    'auth.logout': 'Logout',
    'auth.username': 'Username',
    'auth.password': 'Password',
    'auth.forgotPassword': 'Forgot Password?',
    'auth.unauthorized': 'Unauthorized Access',
    
    // Dashboard
    'dashboard.welcome': 'Welcome back',
    'dashboard.overview': 'Overview',
    'dashboard.totalTenants': 'Total Tenants',
    'dashboard.occupancyRate': 'Occupancy Rate',
    'dashboard.recentActivity': 'Recent Activity',
    
    // Tenants
    'tenants.all': 'All Tenants',
    'tenants.add': 'Add Tenant',
    'tenants.details': 'Tenant Details',
    'tenants.name': 'Name',
    'tenants.phone': 'Phone',
    'tenants.email': 'Email',
    'tenants.status': 'Status',
    
    // Rooms
    'rooms.all': 'All Rooms',
    'rooms.add': 'Add Room',
    'rooms.details': 'Room Details',
    'rooms.number': 'Room Number',
    'rooms.capacity': 'Capacity',
    'rooms.occupants': 'Current Occupants',
    'rooms.status': 'Status',
    
    // Finances
    'finances.overview': 'Financial Overview',
    'finances.revenue': 'Revenue',
    'finances.expenses': 'Expenses',
    'finances.balance': 'Balance',
    'finances.transactions': 'Transactions',
    
    // Errors and notifications
    'error.generic': 'Something went wrong. Please try again.',
    'error.network': 'Network error. Please check your connection.',
    'error.unauthorized': 'You are not authorized to perform this action.',
    'error.notFound': 'The requested resource was not found.',
    'success.saved': 'Successfully saved!',
    'success.updated': 'Successfully updated!',
    'success.deleted': 'Successfully deleted!',
    
    // Empty states
    'empty.noData': 'No data available',
    'empty.noResults': 'No results found',
    'empty.noTenants': 'No tenants found',
    'empty.noRooms': 'No rooms found',
    'empty.noTransactions': 'No transactions found',
  }
};

// Get current locale from browser or storage
export const getCurrentLocale = (): string => {
  const savedLocale = localStorage.getItem('pg_locale');
  
  if (savedLocale && SUPPORTED_LOCALES.includes(savedLocale)) {
    return savedLocale;
  }
  
  // Try to match browser locale to supported locales
  const browserLocale = navigator.language;
  
  if (SUPPORTED_LOCALES.includes(browserLocale)) {
    return browserLocale;
  }
  
  // Fall back to default locale
  return DEFAULT_LOCALE;
};

// Set locale preference
export const setLocale = (locale: string): void => {
  if (SUPPORTED_LOCALES.includes(locale)) {
    localStorage.setItem('pg_locale', locale);
    // In a real app, you might want to trigger a re-render or event
  } else {
    console.warn(`Unsupported locale: ${locale}`);
  }
};

// Translate a message key
export const translate = (key: string, locale = getCurrentLocale()): string => {
  // Get translations for the locale, fallback to default locale
  const messages = translations[locale] || translations[DEFAULT_LOCALE];
  
  // Return the translated message or the key itself if not found
  return messages[key] || key;
};

// Shorthand function for translate
export const t = translate;

// Format date according to locale
export const formatDate = (date: Date | string, options: Intl.DateTimeFormatOptions = {}): string => {
  const dateObj = typeof date === 'string' ? new Date(date) : date;
  return new Intl.DateTimeFormat(getCurrentLocale(), options).format(dateObj);
};

// Format number according to locale
export const formatNumber = (num: number, options: Intl.NumberFormatOptions = {}): string => {
  return new Intl.NumberFormat(getCurrentLocale(), options).format(num);
};

// Format currency
export const formatCurrency = (amount: number): string => {
  return formatNumber(amount, {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  });
};
