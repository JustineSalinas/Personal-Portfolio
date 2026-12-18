import { portfolioData } from '@/data';

/**
 * Where every Contact button goes: a Gmail compose window already addressed to
 * the portfolio owner. Gmail's compose URL works in any desktop browser without
 * a configured mail app, which a plain mailto: link does not.
 */
const { email } = portfolioData.personal.contact;

export const CONTACT_EMAIL = email;

/** Cal.com page where visitors book a call straight into Adrian's calendar. */
export const BOOKING_HREF = portfolioData.personal.contact.booking;

export const CONTACT_HREF = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
  email
)}&su=${encodeURIComponent('Hello from your portfolio')}`;
