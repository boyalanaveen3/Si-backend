"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendContactFormEmail = void 0;
const nodemailer_1 = __importDefault(require("nodemailer"));
const transporter = nodemailer_1.default.createTransport({
    host: process.env.EMAIL_HOST,
    port: Number(process.env.EMAIL_PORT) || 587,
    secure: Number(process.env.EMAIL_PORT) === 465, // ✅ auto match port
    auth: {
        user: process.env.EMAIL_USER || process.env.EMAIL_FROM,
        pass: process.env.EMAIL_PASS,
    },
});
const sendContactFormEmail = async (data) => {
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
    }
    catch (error) {
        console.error(" Email send failed:", error);
        throw error;
    }
};
exports.sendContactFormEmail = sendContactFormEmail;
//# sourceMappingURL=email.js.map