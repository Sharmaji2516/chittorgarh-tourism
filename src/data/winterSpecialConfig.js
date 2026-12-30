export const WINTER_SPECIAL_CONFIG = {
  whatsappNumber: '917597451057',
  title: 'Chittorgarh Fort – Winter Special Tour Booking',
  tagline: 'Select only the services you need • Auto Rickshaw Only • Fixed Discounted Rates • Indian Nationals Only',
  duration: 'Approx. 2–3 Hours',
  minPersons: 1,
  maxPersons: 30,
  autoCapacity: 6,
  ticketRatePerAdult: 40,
  childFreeBelowAge: 15,
  lightAndSoundRatePerPerson: 185,
  advancePercentage: 0.25,
  nonRefundablePolicyShort:
    'Please Note: Monument Entry Tickets and Light & Sound Show Tickets, once booked, are non-refundable. If you do not arrive on your scheduled tour date, the ticket charges will not be refunded because the tickets have already been booked in advance.',
  nonRefundableCheckboxLabel: 'I have read and agree to the Non-Refundable Ticket Policy.',
  timeSlots: [
    '10:00 AM',
    '10:30 AM',
    '11:00 AM',
    '11:30 AM',
    '12:00 PM',
    '12:30 PM',
    '01:00 PM',
    '01:30 PM',
    '02:00 PM',
    '02:30 PM',
    '03:00 PM',
    '03:30 PM',
    '04:00 PM',
    '04:30 PM',
    '05:00 PM',
    '05:30 PM',
    '06:00 PM',
  ],
  slabs: [
    {
      id: 'slab-1',
      label: 'Slab 1 (1–4 Persons)',
      min: 1,
      max: 4,
      guideCharge: 1300,
      autoChargeType: 'fixed',
      autoFixedCharge: 1500,
    },
    {
      id: 'slab-2',
      label: 'Slab 2 (5–8 Persons)',
      min: 5,
      max: 8,
      guideCharge: 1700,
      autoChargeType: 'fixed',
      autoFixedCharge: 1800,
    },
    {
      id: 'slab-3',
      label: 'Slab 3 (9–30 Persons)',
      min: 9,
      max: 30,
      guideCharge: 2500,
      autoChargeType: 'perAuto',
      autoRatePerAuto: 1300,
    },
  ],
};

export function getCombinationName({ guide, auto, tickets, lightAndSound }) {
  if (guide && auto && tickets && lightAndSound) return 'Full Premium 4-Service Package';
  if (guide && auto && tickets) return 'Full 3-Service Package';
  const parts = [];
  if (guide) parts.push('Guide');
  if (auto) parts.push('Auto Rickshaw');
  if (tickets) parts.push('Fort Entry Tickets');
  if (lightAndSound) parts.push('Light & Sound Show');
  if (parts.length === 0) return 'No Service Selected';
  if (parts.length === 1) return `${parts[0]} Only`;
  return parts.join(' + ');
}

export function calculateWinterBooking({
  services = { guide: true, auto: true, tickets: true, lightAndSound: false },
  totalPersons = 4,
  childrenBelow15 = 0,
}) {
  const persons = Math.max(
    WINTER_SPECIAL_CONFIG.minPersons,
    Math.min(WINTER_SPECIAL_CONFIG.maxPersons, Number(totalPersons) || 1)
  );
  const children = Math.max(0, Math.min(persons, Number(childrenBelow15) || 0));
  const adults15Plus = persons - children;

  const slab =
    WINTER_SPECIAL_CONFIG.slabs.find((s) => persons >= s.min && persons <= s.max) ||
    WINTER_SPECIAL_CONFIG.slabs[WINTER_SPECIAL_CONFIG.slabs.length - 1];

  const autosRequired = Math.ceil(persons / WINTER_SPECIAL_CONFIG.autoCapacity);
  const guideCharge = services.guide ? slab.guideCharge : 0;
  const autoCharge = services.auto
    ? slab.autoChargeType === 'fixed'
      ? slab.autoFixedCharge
      : autosRequired * slab.autoRatePerAuto
    : 0;
  const ticketCharge = services.tickets
    ? adults15Plus * WINTER_SPECIAL_CONFIG.ticketRatePerAdult
    : 0;
  const lightAndSoundCharge = services.lightAndSound
    ? persons * WINTER_SPECIAL_CONFIG.lightAndSoundRatePerPerson
    : 0;

  const baseSubtotal = guideCharge + autoCharge + ticketCharge;
  const serviceSubtotal = baseSubtotal + lightAndSoundCharge;
  // Mandatory Convenience / Platform Fee: Rs. 100 per group of up to 4 travellers (incl. children)
  const platformFee = persons > 0 ? Math.ceil(persons / 4) * 100 : 0;
  const totalAmount = serviceSubtotal + platformFee;

  const baseAdvance25 = Math.round(baseSubtotal * WINTER_SPECIAL_CONFIG.advancePercentage);
  // Light & Sound Show tickets + Platform Fee included in advance payable
  const totalAdvancePayable = baseAdvance25 + lightAndSoundCharge + platformFee;
  const remainingBalance = totalAmount - totalAdvancePayable;
  const perPerson = persons > 0 ? Math.round(totalAmount / persons) : 0;

  const hasExtendedAutoNotice = Boolean(services.auto && services.lightAndSound);

  return {
    combinationName: getCombinationName(services),
    services,
    persons,
    children,
    adults15Plus,
    slabLabel: slab.label,
    autosRequired,
    guideCharge,
    autoCharge,
    ticketCharge,
    lightAndSoundCharge,
    baseSubtotal,
    serviceSubtotal,
    platformFee,
    baseAdvance25,
    totalAdvancePayable,
    remainingBalance,
    totalAmount,
    perPerson,
    hasExtendedAutoNotice,
  };
}

export function buildWinterBookingWhatsAppUrl(
  calc,
  tourDate,
  tourTime,
  extras = [],
  contact = {},
  bookingRef = ''
) {
  const rows = [];
  if (bookingRef) rows.push(`Ref ID      : ${bookingRef}`);
  rows.push(
    `Package     : ${calc.combinationName}`,
    `Travellers  : ${calc.persons} (${calc.adults15Plus} x 15+, ${calc.children} x <15)`,
    `Slab        : ${calc.slabLabel}`
  );
  if (tourDate) rows.push(`Date        : ${tourDate}`);
  if (tourTime) rows.push(`Time        : ${tourTime}`);
  if (contact.name) rows.push(`Name        : ${contact.name}`);
  if (contact.phone) rows.push(`Phone       : ${contact.phone}`);
  if (contact.email) rows.push(`Email       : ${contact.email}`);
  if (contact.pickup) rows.push(`Pickup      : ${contact.pickup}`);
  if (contact.notes) rows.push(`Requests    : ${contact.notes}`);
  if (extras && extras.length > 0) {
    rows.push(`Extras      : ${extras.join(', ')} (Separate)`);
  }

  const priceRows = [];
  if (calc.services.guide) {
    priceRows.push(`Guide             : Rs. ${calc.guideCharge.toLocaleString('en-IN')}`);
  }
  if (calc.services.auto) {
    priceRows.push(
      `Auto (${calc.autosRequired})          : Rs. ${calc.autoCharge.toLocaleString('en-IN')}${calc.hasExtendedAutoNotice ? ' (Min.)' : ''}`
    );
  }
  if (calc.services.tickets) {
    priceRows.push(
      `Fort Tickets (${calc.adults15Plus})  : Rs. ${calc.ticketCharge.toLocaleString('en-IN')}`
    );
  }
  if (calc.services.lightAndSound) {
    priceRows.push(
      `Light & Sound (${calc.persons}) : Rs. ${calc.lightAndSoundCharge.toLocaleString('en-IN')}`
    );
  }

  const totalLabel = calc.hasExtendedAutoNotice ? 'EST. MIN. TOTAL   ' : 'TOTAL             ';
  const footerNotes = [
    'Indian Nationals Only | Fixed Discounted Rate | Non-Refundable Ticket Policy Accepted.',
  ];
  if (calc.hasExtendedAutoNotice) {
    footerNotes.push(
      'Note: Additional Auto Rickshaw charges may apply for evening Light & Sound Show waiting/return. Final charge to be confirmed by customer care.'
    );
  }

  const message = [
    '*VISIT CHITTORGARH - BOOKING REQUEST*',
    '```',
    ...rows,
    '-------------------------------',
    ...priceRows,
    `Service Subtotal  : Rs. ${calc.serviceSubtotal.toLocaleString('en-IN')}`,
    `Platform Fee      : Rs. ${calc.platformFee.toLocaleString('en-IN')}`,
    '-------------------------------',
    `${totalLabel}: Rs. ${calc.totalAmount.toLocaleString('en-IN')}`,
    `PER PERSON        : Rs. ${calc.perPerson.toLocaleString('en-IN')}`,
    `ADVANCE NOW       : Rs. ${calc.totalAdvancePayable.toLocaleString('en-IN')}`,
    `BALANCE LATER     : Rs. ${calc.remainingBalance.toLocaleString('en-IN')}`,
    '```',
    ...footerNotes,
  ].join('\r\n');

  return `https://wa.me/${WINTER_SPECIAL_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
