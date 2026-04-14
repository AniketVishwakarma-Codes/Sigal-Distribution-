import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req) {
  const { name, email, mobile, message } = await req.json();

  // Validate input
  if (!name || !email || !mobile || !message) {
    return NextResponse.json({ error: "All fields are required" }, { status: 400 });
  }

  // Create Nodemailer transporter with one.com SMTP settings
  const transporter = nodemailer.createTransport({
    host: process.env.MAIL_HOST, // send.one.com
    port: parseInt(process.env.MAIL_PORT), // 587
    secure: false, // false for STARTTLS (port 587)
    auth: {
      user: process.env.MAIL_USERNAME, // sigal@sigaldistribution.com
      pass: process.env.MAIL_PASSWORD, // your password
    },
    tls: {
      ciphers: "SSLv3", // Optional: Ensures compatibility with one.com
    },
  });

  try {
    // Send confirmation email to the user
    await transporter.sendMail({
      from: `"${process.env.MAIL_FROM_NAME}" <${process.env.MAIL_FROM_ADDRESS}>`, // "Sigal Distribution" <sigal@sigaldistribution.com>
      to: email,
      subject: "Thank You for Contacting Sigal Distribution",
      html: `
        <h3>Hello ${name},</h3>
        <p>Thank you for reaching out to us! We have received your message and will get back to you soon.</p>
        <p><strong>Your Details:</strong></p>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Mobile:</strong> ${mobile}</p>
        <p><strong>Message:</strong> ${message}</p>
        <p>Best regards,<br/>Sigal Distribution Team</p>
      `,
    });

    // Send notification email to the admin
    await transporter.sendMail({
      from: `"${process.env.MAIL_FROM_NAME}" <${process.env.MAIL_FROM_ADDRESS}>`, // "Sigal Distribution" <sigal@sigaldistribution.com>
      to: process.env.ADMIN_EMAIL, // info@sigaldistribution.com
      subject: "New Contact Form Submission",
      html: `
        <h3>New Contact Form Submission</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Mobile:</strong> ${mobile}</p>
        <p><strong>Message:</strong> ${message}</p>
      `,
    });

    return NextResponse.json({ message: "Emails sent successfully" }, { status: 200 });
  } catch (error) {
    console.error("Error sending email:", error);
    return NextResponse.json({ error: "Failed to send emails", details: error.message }, { status: 500 });
  }
}