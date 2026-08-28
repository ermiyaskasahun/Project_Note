/**
 * Email sender — uses Nodemailer + SMTP (Ethereal in development).
 * Credentials come from SMTP_* variables in .env.
 */
const nodemailer = require("nodemailer");
const config = require("../config");

let transporter;

function getTransporter() {
  if (transporter) return transporter;

  const { host, port, user, pass } = config.smtp;
  if (!host || !user || !pass) {
    throw new Error(
      "SMTP not configured. Set SMTP_HOST, SMTP_USER, SMTP_PASS in .env (see README — Ethereal)."
    );
  }

  transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  return transporter;
}

async function sendMail({ to, subject, html, text }) {
  const info = await getTransporter().sendMail({
    from: `"Profile Notes API" <${config.smtp.user}>`,
    to,
    subject,
    html,
    text,
  });

  return info;
}

module.exports = { sendMail };
