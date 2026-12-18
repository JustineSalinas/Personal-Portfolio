import { describe, expect, it } from 'vitest';
import { BOOKING_HREF, CONTACT_EMAIL, CONTACT_HREF } from './contact';

describe('contact link', () => {
  it('opens a Gmail compose window addressed to the contact email', () => {
    const url = new URL(CONTACT_HREF);
    expect(url.hostname).toBe('mail.google.com');
    expect(url.searchParams.get('to')).toBe(CONTACT_EMAIL);
    expect(url.searchParams.get('view')).toBe('cm');
  });

  it('points the booking link at a Cal.com page', () => {
    const url = new URL(BOOKING_HREF);
    expect(url.protocol).toBe('https:');
    expect(url.hostname).toBe('cal.com');
  });

  it('sets a subject so the message is easy to spot', () => {
    expect(new URL(CONTACT_HREF).searchParams.get('su')).toBeTruthy();
  });
});
