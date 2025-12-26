import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

const transporter = nodemailer.createTransport({
  service: "Gmail",
  port: 465,
  secure: true,
  auth: {
    user: process.env.USER_EMAIL,
    pass: process.env.USER_PASSWORD,
  },
});

const sendMail = async (to, otp) => {
  await transporter.sendMail({
    from: `"Support Team" <${process.env.USER_EMAIL}>`,
    to,
    subject: "Reset Your Password",
    html: `
      <div style="font-family: Arial, sans-serif; background:#f4f4f4; padding:20px;">
        <div style="max-width:500px; margin:auto; background:#ffffff; padding:24px; border-radius:8px;">
          <h2 style="color:#333;">Password Reset</h2>
          <p style="color:#555; font-size:14px;">
            We received a request to reset your password.
          </p>

          <div style="margin:20px 0; text-align:center;">
            <span style="
              display:inline-block;
              font-size:24px;
              letter-spacing:4px;
              font-weight:bold;
              color:#222;
              background:#f0f0f0;
              padding:12px 20px;
              border-radius:6px;
            ">
              ${otp}
            </span>
          </div>

          <p style="color:#555; font-size:14px;">
            This OTP is valid for <b>5 minutes</b>.
          </p>

          <p style="color:#888; font-size:12px;">
            If you didn’t request this, you can safely ignore this email.
          </p>

          <hr style="margin:20px 0; border:none; border-top:1px solid #eee;" />

          <p style="font-size:12px; color:#aaa;">
            © ${new Date().getFullYear()} Your App Name
          </p>
        </div>
      </div>
    `,
  });
};

export { sendMail };
