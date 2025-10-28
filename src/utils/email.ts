import nodemailer from 'nodemailer';
import config from '../config';

const transporter = nodemailer.createTransport({
  host: config.email.host,
  port: config.email.port,
  secure: false,
  auth: {
    user: config.email.user,
    pass: config.email.pass,
  },
});

export const sendContactFormEmail = async (customerData: {
  name: string;
  email: string;
  phone: number;
  message: string;
}) => {
  const mailOptions = {
    from: config.email.from,
    to: config.adminEmail,
    subject: 'New Contact Form Submission',
    html: `
      <h2>New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${customerData.name}</p>
      <p><strong>Email:</strong> ${customerData.email}</p>
      <p><strong>Phone:</strong> ${customerData.phone}</p>
      <p><strong>Message:</strong></p>
      <p>${customerData.message}</p>
    `,
  };

  await transporter.sendMail(mailOptions);
};