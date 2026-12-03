import nodemailer from "nodemailer";
import { ContactMessage } from "../models/index.js";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export const submitContact = async (req, res) => {
  try {
    const { name, email, phone, subject, message } = req.body || {};
    if (!name || !email || !message) {
      return res.status(400).json({ error: "Name, Email and Message are required." });
    }

    const ip = req.headers["x-forwarded-for"] || req.socket?.remoteAddress || null;

    // save in DB
    const row = await ContactMessage.create({ name, email, phone, subject, message, ip });

    // send email to receiver
    const mailOptions = {
      from: `"Avena InfoTech Contact" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_RECEIVER,
      subject: `New Contact Message: ${subject || "No subject"}`,
      html: `
        <h3>New Contact Form Submission</h3>
        <p><b>Name:</b> ${name}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Phone:</b> ${phone || "-"}</p>
        <p><b>Subject:</b> ${subject || "-"}</p>
        <p><b>Message:</b></p>
        <p>${message}</p>
        <hr>
        <small>IP: ${ip || "Unknown"}</small>
      `,
    };

    await transporter.sendMail(mailOptions);

    return res.json({ ok: true, id: row.id });
  } catch (e) {
    console.error(e);
    return res.status(500).json({ error: e.message || "Failed to submit contact form." });
  }
};
