"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendContactFormEmail = void 0;
const nodemailer_1 = __importDefault(require("nodemailer"));
const config_1 = __importDefault(require("../config"));
// ✅ Create reusable transporter for Brevo
const transporter = nodemailer_1.default.createTransport({
    host: config_1.default.email.host || "smtp-relay.brevo.com",
    port: Number(config_1.default.email.port) || 587,
    secure: false, // STARTTLS
    auth: {
        user: config_1.default.email.user, // your verified Brevo sender email
        pass: config_1.default.email.pass, // Brevo SMTP key
    },
});
// ✅ Verify SMTP connection (optional but useful in dev)
(async () => {
    try {
        await transporter.verify();
        console.log("✅ SMTP Server is ready to take messages ✉️");
    }
    catch (error) {
        console.error("❌ SMTP Connection Error:", error);
    }
})();
// ✅ Function to send contact form emails
const sendContactFormEmail = async (data) => {
    const mailOptions = {
        from: `"NP Hub" <${config_1.default.email.from}>`, // must match verified Brevo sender
        to: config_1.default.email.user, // receiver email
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
        console.log("✅ Email sent successfully:", info.messageId);
        return info;
    }
    catch (error) {
        console.error("❌ Failed to send email notification:", error);
        throw error;
    }
};
exports.sendContactFormEmail = sendContactFormEmail;
//# sourceMappingURL=email.js.map