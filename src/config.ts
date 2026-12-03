// ============================================
// STORE LINKS
// Every download button, the QR code and the /get page read from here.
// ============================================

// iPhone — no storefront in the path, so Canadian visitors land in the
// Canadian App Store and US visitors in the US one.
export const APP_STORE_URL = 'https://apps.apple.com/app/id6785659924';

// Android — the public Google Play listing.
// This one value drives the buttons, the /get redirect and every QR code.
// (If it is ever emptied, Android visitors fall back to ANDROID_FALLBACK.)
export const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=ca.pickupsports.app';

// The link inside the QR code (website, in-app Settings, posters, cards).
// It never changes — /get decides where to send each phone.
export const GET_URL = 'https://pickuphq.app/get';

// Where Android visitors go until PLAY_STORE_URL is filled in.
export const ANDROID_FALLBACK = '/#android';
