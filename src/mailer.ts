'use server';

import nodemailer from 'nodemailer';


import dotenv from 'dotenv';
dotenv.config();

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USERNAME,
    pass: process.env.GOOGLE_APP_PASSWORD,
  },
});

var mail = {
  from: process.env.GMAIL_USERNAME,
  to: "", 
  subject: "Registration successful",
  text: "something happened",
  html: "<p>something happened</p>",
};

transporter.sendMail(mail, function (err, info) {
  if (err) {
    console.log(err);
  } else {
    console.log(info);
  }

  transporter.close();
});
