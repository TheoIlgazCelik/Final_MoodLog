import 'server-only';

import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USERNAME,
    pass: process.env.GOOGLE_APP_PASSWORD,
  },
});

function sendMail(to, subject, text, html): void {
  let mail = {
    from: process.env.GMAIL_USERNAME,
    to: to,
    subject: subject,
    text: text,
    html: html,
  };
  transporter.sendMail(mail, function (err, info) {
    if (err) {
      console.log('23', err);
    }
  });    
}

export { transporter, sendMail };

// var mail = {
//   from: process.env.GMAIL_USERNAME,
//   to: "", 
//   subject: "Registration successful",
//   text: "something happened",
//   html: "<p>something happened</p>",
// };

// transporter.sendMail(mail, function (err, info) {
//   if (err) {
//     console.log(err);
//   } else {
//     console.log(info);
//   }

//   transporter.close();
// });
