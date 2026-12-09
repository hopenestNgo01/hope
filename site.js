/**
 * ─────────────────────────────────────────────────────────────
 *  HopeNest Foundation: one place for every real-world detail.
 *  Fill these in as they get confirmed. Empty values are hidden
 *  automatically, so the site never shows a fake number or link.
 * ─────────────────────────────────────────────────────────────
 */
export const site = {
  name: 'HopeNest Foundation',
  tagline: 'A Little Hope. A Brighter Tomorrow.',
  city: 'Pune',
  state: 'Maharashtra',
  url: 'https://hopenestfoundation.org', // change to your final domain

  contact: {
    email: '', // e.g. 'hello@hopenestfoundation.org'
    phone: '', // e.g. '+91 98xxx xxxxx' (shown as written)
    whatsapp: '', // digits only with country code, e.g. '9198xxxxxxxx'
    address: '', // full postal address once confirmed
    mapUrl: '', // Google Maps share link
    hours: 'Mon to Sat, 10 am to 6 pm',
  },

  social: {
    instagram: '',
    facebook: '',
    linkedin: '',
    youtube: '',
  },

  founder: {
    name: '', // e.g. 'Your Name'
    role: 'Founder, HopeNest Foundation',
    message:
      'I started HopeNest because I kept meeting children who had a roof over their heads but very little else: no steady meals, no one to help with homework, no one asking how their day went. We are starting small and doing it properly. Every rupee and every hour you give will be accounted for.',
  },

  /**
   * Contact form delivery. Paste a Formspree endpoint
   * (https://formspree.io/f/xxxxxx) or any URL that accepts a JSON POST.
   * Left empty, the form falls back to opening the visitor's email app
   * (if contact.email is set).
   */
  formEndpoint: '',

  donations: {
    enabled: false, // switch to true only after bank + legal setup is verified

    // Donation form. Until a gateway is connected, donations are recorded as
    // pledges (sent to formEndpoint) and the donor is contacted personally.
    presets: [500, 1000, 2500, 5000],
    monthlyPresets: [300, 500, 1000, 2500],
    minAmount: 100,
    eightyG: false, // true once the 80G certificate is approved

    /**
     * Payment gateway: leave '' for pledge mode. When ready:
     *   gateway: 'razorpay', razorpayKeyId: 'rzp_live_xxx',
     *   orderEndpoint + verifyEndpoint: your small backend (see README).
     */
    gateway: '',
    razorpayKeyId: '',
    orderEndpoint: '',
    verifyEndpoint: '',

    upiId: '',
    upiQrImage: '', // path inside /public, e.g. '/upi-qr.png'
    bank: { accountName: '', accountNumber: '', ifsc: '', bankName: '', branch: '' },
    paymentLink: '', // Razorpay / Instamojo payment page, if any
  },

  /**
   * Registration and compliance. status: 'done' | 'in-progress' | 'planned'
   * Add the number once you have it; it is shown publicly.
   */
  compliance: [
    { label: 'Legal registration (Trust / Section 8 company)', status: 'in-progress', number: '' },
    { label: 'PAN of the organisation', status: 'planned', number: '' },
    { label: '12A registration (income tax exemption)', status: 'planned', number: '' },
    { label: '80G certificate (tax benefit for donors)', status: 'planned', number: '' },
    { label: 'NGO Darpan (NITI Aayog) ID', status: 'planned', number: '' },
    { label: 'CSR-1 registration (for company CSR funds)', status: 'planned', number: '' },
  ],
}

export const hasValue = (v) => typeof v === 'string' && v.trim().length > 0
