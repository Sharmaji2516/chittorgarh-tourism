import React, { useState } from 'react';
import { MessageCircle, PhoneCall, CheckCircle2, ShieldCheck } from 'lucide-react';
import { trackWhatsAppClick, trackLeadConversion } from '../utils/analytics';
import { INDIAN_STATES_AND_CITIES } from '../data/indianStatesCities';

const STATE_DESTINATIONS_MAP = INDIAN_STATES_AND_CITIES;

const DEPARTURE_CITIES = [
  'Chittorgarh, Rajasthan',
  'Udaipur, Rajasthan',
  'Jaipur, Rajasthan',
  'Jodhpur, Rajasthan',
  'Kota, Rajasthan',
  'Ajmer, Rajasthan',
  'Bhilwara, Rajasthan',
  'Delhi / NCR',
  'Mumbai, Maharashtra',
  'Pune, Maharashtra',
  'Ahmedabad, Gujarat',
  'Surat, Gujarat',
  'Vadodara, Gujarat',
  'Indore, Madhya Pradesh',
  'Bhopal, Madhya Pradesh',
  'Bengaluru, Karnataka',
  'Hyderabad, Telangana',
  'Kolkata, West Bengal',
  'Chennai, Tamil Nadu',
  'Chandigarh / Punjab',
  'Other City',
];

const VERIFIED_WHATSAPP = '917597451057';

const QuickCallbackForm = ({
  defaultDestination = '',
  defaultPackage = '',
  sourcePage = '/',
  title = 'Get a Free Customized Quote / Request a Callback',
  subtitle = 'Share your trip details and receive a tailored itinerary & transparent quotation on WhatsApp.',
}) => {
  const [form, setForm] = useState({
    name: '',
    phone: '',
    departureCity: '',
    destinationState: defaultDestination && STATE_DESTINATIONS_MAP[defaultDestination] ? defaultDestination : 'Rajasthan',
    destination: defaultDestination || 'Chittorgarh',
    travelDate: '',
    travellers: '2 Adults',
    budget: 'Flexible / Standard',
    requirements: '',
    website: '', // honeypot
  });
  const [error, setError] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'destinationState') {
      const districts = STATE_DESTINATIONS_MAP[value] || [];
      setForm((prev) => ({
        ...prev,
        destinationState: value,
        destination: districts[0] || '',
      }));
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.website) return;

    const cleanDigits = form.phone.replace(/\D/g, '');
    if (!form.name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (cleanDigits.length < 7 || cleanDigits.length > 15) {
      setError('Please enter a valid 7 to 15 digit mobile / WhatsApp number.');
      return;
    }
    if (!form.destination.trim()) {
      setError('Please enter your preferred destination.');
      return;
    }

    const timestamp = new Date().toISOString();
    const msgLines = [
      '*New Travel Quote & Callback Request — Visit Chittorgarh*',
      '',
      `*Name:* ${form.name.trim()}`,
      `*Phone / WhatsApp:* ${form.phone.trim()}`,
      `*Destination State:* ${form.destinationState}`,
      `*District / Place:* ${form.destination.trim()}`,
    ];
    if (defaultPackage) msgLines.push(`*Package:* ${defaultPackage}`);
    if (form.departureCity.trim()) msgLines.push(`*Departure City:* ${form.departureCity.trim()}`);
    if (form.travelDate) msgLines.push(`*Travel Date:* ${form.travelDate}`);
    if (form.travellers.trim()) msgLines.push(`*Travellers:* ${form.travellers.trim()}`);
    if (form.budget) msgLines.push(`*Budget Preference:* ${form.budget}`);
    if (form.requirements.trim()) msgLines.push(`*Requirements:* ${form.requirements.trim()}`);
    msgLines.push(`*Source Page:* ${sourcePage}`, `*Timestamp:* ${timestamp}`);

    const waUrl = `https://api.whatsapp.com/send?phone=${VERIFIED_WHATSAPP}&text=${encodeURIComponent(
      msgLines.join('\n\n')
    )}`;

    const leadPayload = {
      name: form.name.trim(),
      phone: form.phone.trim(),
      pillarTitle: defaultPackage || `Pan-India Quote: ${form.destination.trim()}`,
      destination: `${form.destinationState} — ${form.destination.trim()}`,
      date: form.travelDate || 'Flexible',
      travelers: form.travellers.trim(),
      budget: form.budget,
      notes: form.requirements.trim(),
      sourcePage,
      timestamp,
    };

    try {
      const tgRes = await fetch('/api/telegram', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(leadPayload),
      });
      const tgData = await tgRes.json().catch(() => null);
      if (tgRes.ok && tgData?.ok === true) {
        trackLeadConversion('quick_callback_form', {
          phone: leadPayload.phone,
          serviceName: leadPayload.pillarTitle,
          timestamp,
        });
      }
    } catch (err) {
      console.warn('Telegram relay notice (non-fatal):', err);
    }

    trackWhatsAppClick('pan_india_quote_form');
    setSubmittedUrl(waUrl);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="bg-white rounded-3xl border-2 border-[#C49A32]/50 shadow-xl p-6 sm:p-8 space-y-5">
      <div className="text-center max-w-2xl mx-auto space-y-1.5">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-900 text-[10px] font-black uppercase tracking-widest">
          <PhoneCall className="w-3.5 h-3.5" /> Free Quote &amp; Callback
        </span>
        <h3 className="text-xl sm:text-2xl font-serif font-black text-[#25231F]">{title}</h3>
        <p className="text-xs sm:text-sm text-[#25231F]/75">{subtitle}</p>
      </div>

      {submittedUrl ? (
        <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
          <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
          <h4 className="text-lg font-serif font-bold text-[#25231F]">
            Enquiry Ready on WhatsApp!
          </h4>
          <p className="text-xs sm:text-sm text-[#25231F]/75">
            If WhatsApp did not open automatically, click below to send your enquiry directly to our travel desk.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={submittedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-black uppercase tracking-wider inline-flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4" /> Open WhatsApp Now
            </a>
            <button
              type="button"
              onClick={() => setSubmittedUrl('')}
              className="px-5 py-3 bg-white border border-[#EFE7D9] text-[#25231F] rounded-xl text-xs font-bold"
            >
              Send Another Enquiry
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <input
            type="text"
            name="website"
            value={form.website}
            onChange={handleChange}
            className="hidden"
            tabIndex={-1}
            autoComplete="off"
          />

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-[#25231F]/80 mb-1">
              Your Name *
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              placeholder="Full Name"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#EFE7D9] focus:border-[#C49A32] focus:outline-none text-sm"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-[#25231F]/80 mb-1">
              Mobile / WhatsApp Number *
            </label>
            <input
              type="tel"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              required
              placeholder="+91 XXXXX XXXXX"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#EFE7D9] focus:border-[#C49A32] focus:outline-none text-sm"
            />
          </div>

          <div>
            <label htmlFor="qc-state" className="block text-[11px] font-bold uppercase tracking-wider text-[#25231F]/80 mb-1">
              Destination State *
            </label>
            <select
              id="qc-state"
              aria-label="Destination State"
              name="destinationState"
              value={form.destinationState}
              onChange={handleChange}
              required
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#EFE7D9] focus:border-[#C49A32] focus:outline-none text-sm"
            >
              {Object.keys(STATE_DESTINATIONS_MAP).map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="qc-destination" className="block text-[11px] font-bold uppercase tracking-wider text-[#25231F]/80 mb-1">
              District / Where to Go *
            </label>
            <select
              id="qc-destination"
              aria-label="District or Where to Go"
              name="destination"
              value={form.destination}
              onChange={handleChange}
              required
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#EFE7D9] focus:border-[#C49A32] focus:outline-none text-sm"
            >
              {(STATE_DESTINATIONS_MAP[form.destinationState] || []).map((dist) => (
                <option key={dist} value={dist}>
                  {dist}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="qc-departure" className="block text-[11px] font-bold uppercase tracking-wider text-[#25231F]/80 mb-1">
              Departure City / State
            </label>
            <select
              id="qc-departure"
              aria-label="Departure City or State"
              name="departureCity"
              value={form.departureCity}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#EFE7D9] focus:border-[#C49A32] focus:outline-none text-sm"
            >
              <option value="">Select Departure City</option>
              {DEPARTURE_CITIES.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="qc-date" className="block text-[11px] font-bold uppercase tracking-wider text-[#25231F]/80 mb-1">
              Travel Date
            </label>
            <input
              id="qc-date"
              aria-label="Travel Date"
              type="date"
              name="travelDate"
              value={form.travelDate}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#EFE7D9] focus:border-[#C49A32] focus:outline-none text-sm"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-[#25231F]/80 mb-1">
              Travellers
            </label>
            <input
              type="text"
              name="travellers"
              value={form.travellers}
              onChange={handleChange}
              placeholder="e.g., 2 Adults, 1 Child"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#EFE7D9] focus:border-[#C49A32] focus:outline-none text-sm"
            />
          </div>

          <div className="sm:col-span-2 lg:col-span-3">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-[#25231F]/80 mb-1">
              Additional Requirements (Optional)
            </label>
            <input
              type="text"
              name="requirements"
              value={form.requirements}
              onChange={handleChange}
              placeholder="Hotel category, cab type, or special requests"
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F8F5EF] border border-[#EFE7D9] focus:border-[#C49A32] focus:outline-none text-sm"
            />
          </div>

          {error && (
            <div className="sm:col-span-2 lg:col-span-3 p-3 rounded-xl bg-amber-50 border border-amber-300 text-amber-900 text-xs font-semibold">
              {error}
            </div>
          )}

          <div className="sm:col-span-2 lg:col-span-3 flex flex-col sm:flex-row items-center justify-between gap-3 pt-1">
            <span className="text-[11px] text-[#25231F]/70 inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-700" />
              No Forced Shopping • Transparent Customized Quotations
            </span>
            <button
              type="submit"
              className="w-full sm:w-auto px-7 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-black uppercase tracking-wider inline-flex items-center justify-center gap-2 shadow-md transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Get Free Quote on WhatsApp
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default QuickCallbackForm;

