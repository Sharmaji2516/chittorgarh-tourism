/**
 * Frontend-Only Booking & Lead Relay Module
 * (Firebase client SDK safely decoupled for pure frontend architecture)
 * Relays lead notifications through server-side /api/telegram without exposing secrets.
 */

export const db = null;
export const storage = null;
export const isFirebaseConfigured = false;

/**
 * Dispatches lead alert to server-side /api/telegram (non-blocking)
 * so frontend components proceed to WhatsApp concierge without exposing tokens.
 */
export const saveBookingToFirebase = async (bookingData) => {
  try {
    fetch('/api/telegram', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(bookingData || {}),
    }).catch((err) => console.warn('Telegram relay notice (non-fatal):', err));

    return `frontend-lead-${Date.now()}`;
  } catch (e) {
    console.warn('Lead relay notice:', e);
    return `frontend-lead-${Date.now()}`;
  }
};
