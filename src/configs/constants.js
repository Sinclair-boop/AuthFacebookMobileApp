// API Configuration
export const API_CONFIG = {
  BASE_URL: 'https://your-api.com/api', 
  ENDPOINTS: {
    // Auth
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    ME: '/auth/me',
    
    // Services
    SERVICES: '/services',
    SERVICE_DETAIL: '/services/:id',
  },
};

// Storage Keys
export const STORAGE_KEYS = {
  AUTH_TOKEN: 'authToken',
  USER_DATA: 'userData',
  LANGUAGE: 'language',
  SELECTED_PROJECT: 'selectedProject',
};

// Supported Languages
export const LANGUAGES = {
  EN: 'en',
  FR: 'fr',
};

export const LANGUAGE_OPTIONS = [
  { code: 'en', name: 'English', flag: 'EN' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
];

export const AUTH_METHODS = {
  WHATSAPP: 'whatsapp',
  LINKEDIN: 'linkedin',
  FACEBOOK: 'facebook',
  EMAIL: 'email',
};

export const LOGIN_OPTIONS = [
  {
    id: AUTH_METHODS.WHATSAPP,
    name: 'WhatsApp',
    icon: 'logo-whatsapp', // Ionicons name
    color: '#25D366',
    bgColor: '#E8F5E9',
    translationKey: 'auth.continueWithWhatsApp',
    descriptionKey: 'auth.useWhatsAppAccount',
  },
  {
    id: AUTH_METHODS.LINKEDIN,
    name: 'LinkedIn',
    icon: 'logo-linkedin',
    color: '#0077B5',
    bgColor: '#E3F2FD',
    translationKey: 'auth.continueWithLinkedIn',
    descriptionKey: 'auth.useLinkedInAccount',
  },
  {
    id: AUTH_METHODS.FACEBOOK,
    name: 'Facebook',
    icon: 'logo-facebook',
    color: '#1877F2',
    bgColor: '#E3F2FD',
    translationKey: 'auth.continueWithFacebook',
    descriptionKey: 'auth.useFacebookAccount',
  },
];
// Default values
export const DEFAULTS = {
  LANGUAGE: LANGUAGES.FR,
};

// App Info
export const APP_INFO = {
  NAME: 'PORTAIL CREDIX',
  VERSION: '1.0.0',
};
