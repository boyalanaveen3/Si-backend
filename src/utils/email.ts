import nodemailer from "nodemailer";
import config from "../config";

//  Create reusable transporter for Brevo
const transporter = nodemailer.createTransport({
  host: config.email.host || "smtp-relay.brevo.com",
  port: Number(config.email.port) || 587,
  secure: false, // STARTTLS
  auth: {
    user: config.email.user, // your verified Brevo sender email
    pass: config.email.pass, // Brevo SMTP key
  },
});

//  Verify SMTP connection (optional but useful in dev)
(async () => {
  try {
    await transporter.verify();
    console.log(" SMTP Server is ready to take messages ✉️");
  } catch (error) {
    console.error(" SMTP Connection Error:", error);
  }
})();

// Function to send contact form emails
export const sendContactFormEmail = async (data: {
  name: string;
  email: string;
  phone: number;
  message: string;
}) => {
  const mailOptions = {
    from: `"NP Hub" <${config.email.from}>`, // must match verified Brevo sender
    to: "nphub33@gmail.com",
    subject: "📩 New Contact Form Submission",
    html: `
      <h2>New Contact Form Submission</h2>
      <p><strong>Name:</strong> ${data.name}</p>
      <p><strong>Email:</strong> ${data.email}</p>
      <p><strong>Phone:</strong> ${data.phone}</p>
      <p><strong>Message:</strong></p>
      <p>${data.message}</p>
    `,
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log(" Email sent successfully:", info.messageId);
    return info;
  } catch (error) {
    console.error(" Failed to send email notification:", error);
    throw error;
  }
};
