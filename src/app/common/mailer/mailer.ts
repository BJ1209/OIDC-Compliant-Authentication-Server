import nodemailer from 'nodemailer';
import { env } from '../../../env.js';

interface MailOptions {
  to: string | string[];
  subject: string;
  text?: string;
  html?: string;
}

const testAccount = await nodemailer.createTestAccount();

const transporter = nodemailer.createTransport({
  host: env.SMTP_HOST,
  port: Number(env.SMTP_PORT) || 465,
  secure: false,
  auth: {
    user: testAccount.user,
    pass: testAccount.pass,
  },
});


export const sendMail = async ({ to, subject, text, html }: MailOptions) => {
  const info = await transporter.sendMail({
    from: `"My App" <${testAccount.user}>`,
    to,
    subject,
    text,
    html,
  });

  console.log("Test mail url:", nodemailer.getTestMessageUrl(info));

  return info;
};