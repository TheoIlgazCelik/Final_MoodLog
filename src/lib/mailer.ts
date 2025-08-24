import 'server-only';

import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USERNAME,
    pass: process.env.GOOGLE_APP_PASSWORD,
  },
});

async function sendMail(to, subject, text, html): void {
  let mail = {
    from: process.env.GMAIL_USERNAME,
    to: to,
    subject: subject,
    text: text,
    html: html,
  };
  await transporter.sendMail(mail);
}

export { transporter, sendMail };

