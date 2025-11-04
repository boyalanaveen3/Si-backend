import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: Number(process.env.EMAIL_PORT) || 587,
  secure: Number(process.env.EMAIL_PORT) === 465, // ✅ auto match port
  auth: {
    user: process.env.EMAIL_USER || process.env.EMAIL_FROM,
    pass: process.env.EMAIL_PASS,
  },
});


export const sendContactFormEmail = async (data: {
  name: string;
  email: string;
  phone: number;
  message: string;
}) => {
  const mailOptions = {
    from: `"NP Hub" <${process.env.EMAIL_FROM}>`,
    to: process.env.EMAIL_FROM,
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
    console.log(" Email sent:", info.messageId);
    return info;
  } catch (error) {
    console.error(" Email send failed:", error);
    throw error;
  }
};
