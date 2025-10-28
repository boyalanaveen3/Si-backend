"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendContactFormEmail = void 0;
const nodemailer_1 = __importDefault(require("nodemailer"));
const config_1 = __importDefault(require("../config"));
const transporter = nodemailer_1.default.createTransport({
    host: config_1.default.email.host,
    port: config_1.default.email.port,
    secure: false,
    auth: {
        user: config_1.default.email.user,
        pass: config_1.default.email.pass,
    },
});
const sendContactFormEmail = async (customerData) => {
    const mailOptions = {
        from: config_1.default.email.from,
        to: config_1.default.adminEmail,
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
exports.sendContactFormEmail = sendContactFormEmail;
//# sourceMappingURL=email.js.map