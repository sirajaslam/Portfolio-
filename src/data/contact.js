import { profile } from './profile';

// A webmail link works even when the visitor has no default mail app.
export const emailSubject = 'Portfolio inquiry';
export const gmailComposeUrl = 'https://mail.google.com/mail/?' + new URLSearchParams({
  view: 'cm',
  fs: '1',
  to: profile.email,
  su: emailSubject,
}).toString();
export const mailtoUrl = 'mailto:' + profile.email + '?subject=' + encodeURIComponent(emailSubject);
