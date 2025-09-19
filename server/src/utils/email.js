import nodemailer from "nodemailer";
import dotevn from "dotenv";

dotevn.config();

const hasSMTP = !!process.env.SMTP_HOST;

const transporter = hasSMTP
  ? nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 589),
      secure: false,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    })
  : null;

export async function sendCredentails(email, accessPass, deletePass, mnemonic) {
  const html = `
    <p> Your vault account has been created.</p>
    <p> <b>Access password</b> (one-time): <code>${accessPass}</code></p>
    <p> <b>delete password</b> (one-time): <code>${deletePass}</code></p>
    <p> <b>mnemonic</b> (one-time): <code>${mnemonic}</code></p>
    <p>Store these securely. if you lose them you will lose access to encrypted files.</p>
   `;
  if (!transporter) {
    console.log("=== DEV EMAIL ===");
    console.log("To:", email);
    console.log(html);
    console.log("=== END EMAIL ===");
    return;
  }
  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to: email,
    subject: "Your Vault credentials",
    html,
  });
}
