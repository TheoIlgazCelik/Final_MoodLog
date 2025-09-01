import "server-only";

import nodemailer from "nodemailer";

let transporter: nodemailer.Transporter;

if (process.env.USE_MAILDEV != null) {
  transporter = nodemailer.createTransport({
    host: "localhost",
    port: 1025,
    secure: false,
  });
} else {
  transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.GMAIL_USERNAME,
      pass: process.env.GOOGLE_APP_PASSWORD,
    },
  });
}

async function sendMail(
  to: string,
  subject: string,
  text: string,
  html: string,
): Promise<void> {
  const mail = {
    from: process.env.GMAIL_USERNAME,
    to: to,
    subject: subject,
    text: text,
    html: html,
  };
  await transporter.sendMail(mail);
}

export { transporter, sendMail };
