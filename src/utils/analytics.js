/**
 * Analytics, UTM Attribution & Conversion Tracking Module
 * Ready for GA4, Google Tag Manager & Google Ads conversion tags.
 * Captures campaign parameters and tracks WhatsApp, Phone, and Inquiry events.
 */

// Retrieve UTM parameters from current URL or stored session
export const getUtmParams = () => {
    try {
        const urlParams = new URLSearchParams(window.location.search);
        const utmKeys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'gclid'];
        const currentUtms = {};
        let hasUtm = false;

        utmKeys.forEach(key => {
            const val = urlParams.get(key);
            if (val) {
                currentUtms[key] = val;
                hasUtm = true;
            }
        });

        if (hasUtm) {
            sessionStorage.setItem('ctt_utm_params', JSON.stringify(currentUtms));
            return currentUtms;
        }

        const stored = sessionStorage.getItem('ctt_utm_params');
        return stored ? JSON.parse(stored) : {};
    } catch {
        return {};
    }
};

/**
 * Track custom events in GA4 / gtag if loaded
 * Gracefully silent when gtag is not active yet (placeholder mode)
 */
export const trackEvent = (eventName, params = {}) => {
    try {
        const utms = getUtmParams();
        const payload = {
            ...params,
            ...utms,
            timestamp: new Date().toISOString(),
            page_path: window.location.pathname
        };

        if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
            window.gtag('event', eventName, payload);
            console.log(`[Analytics Event] ${eventName}:`, payload);
        } else {
            console.log(`[Analytics Event - Dev Placeholder] ${eventName}:`, payload);
        }
    } catch (e) {
        console.warn('Analytics event dispatch error:', e);
    }
};

/**
 * High-priority conversion handlers
 */
export const trackWhatsAppClick = (source = 'generic', label = '') => {
    trackEvent('whatsapp_inquiry_click', {
        event_category: 'Conversion',
        event_label: label || source,
        source
    });
};

export const trackPhoneCallClick = (source = 'generic') => {
    trackEvent('phone_call_click', {
        event_category: 'Conversion',
        event_label: source,
        source
    });
};

export const trackInquiryFormSubmit = (serviceName, travelers = 1) => {
    trackEvent('trip_inquiry_submit', {
        event_category: 'Lead',
        service_name: serviceName,
        travelers_count: travelers
    });
};

export const trackPackageView = (packageName) => {
    trackEvent('view_package_details', {
        event_category: 'Engagement',
        package_name: packageName
    });
};

// Google Ads Conversion Tracking (Verified Lead Submissions Only)
export const GOOGLE_ADS_CONVERSION_ID = 'AW-18646070249';
export const GOOGLE_ADS_CONTACT_SEND_TO = 'AW-18646070249/m0EHCOeArNEdEOnnkbtF';

const LEAD_DEDUPE_WINDOW_MS = 60_000;
const firedLeadTimestamps = new Map();

/**
 * Fires Google Ads Contact conversion + GA4 generate_lead event
 * ONLY after confirmed backend/Telegram lead delivery (data.ok === true).
 * Includes per-form + normalized-phone 60-second deduplication guard.
 */
export const trackLeadConversion = (formName, meta = {}) => {
    try {
        const normalizedPhone = String(meta.phone || '').replace(/\D/g, '');
        const dedupeKey = `${formName}:${normalizedPhone || meta.submissionId || ''}`;
        const now = Date.now();
        const lastFired = firedLeadTimestamps.get(dedupeKey);

        if (normalizedPhone && lastFired && now - lastFired < LEAD_DEDUPE_WINDOW_MS) {
            return false;
        }
        if (normalizedPhone || meta.submissionId) {
            firedLeadTimestamps.set(dedupeKey, now);
        }

        const utms = getUtmParams();
        const eventPayload = {
            form_name: formName,
            event_category: 'Lead',
            event_label: formName,
            service_name: meta.serviceName || '',
            ...utms,
            page_path: typeof window !== 'undefined' ? window.location.pathname : '',
            timestamp: meta.timestamp || new Date().toISOString(),
        };

        if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
            window.gtag('event', 'generate_lead', eventPayload);
            window.gtag('event', 'conversion', {
                send_to: GOOGLE_ADS_CONTACT_SEND_TO,
                value: 1.0,
                currency: 'INR',
                event_label: formName,
            });
            console.log(`[Google Ads Conversion] ${formName}:`, eventPayload);
        } else {
            console.log(`[Google Ads Conversion - Dev Placeholder] ${formName}:`, eventPayload);
        }
        return true;
    } catch (e) {
        console.warn('Conversion tracking error:', e);
        return false;
    }
};

