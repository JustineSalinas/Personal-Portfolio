import { portfolioData } from '@/data';

/**
 * Where every Contact button goes: a Gmail compose window already addressed to
 * the portfolio owner. Gmail's compose URL works in any desktop browser without
 * a configured mail app, which a plain mailto: link does not.
 */
const { email } = portfolioData.personal.contact;

export const CONTACT_EMAIL = email;

export const CONTACT_HREF = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
  email
)}&su=${encodeURIComponent('Hello from your portfolio')}`;
