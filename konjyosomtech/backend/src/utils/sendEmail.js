import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransporter({
  host: process.env.SMTP_HOST,
  port: process.env.SMTP_PORT,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  }
});

export const sendEmail = async ({ to, subject, html, text }) => {
  try {
    const info = await transporter.sendMail({
      from: `"KonjyosomTech" <${process.env.SMTP_USER}>`,
      to,
      subject,
      text,
      html
    });
    console.log('Email sent:', info.messageId);
    return info;
  } catch (error) {
    console.error('Email send error:', error);
    throw error;
  }
};

export const sendBookingConfirmation = async (booking, user) => {
  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
      <h2 style="color: #2563eb;">Booking Confirmation</h2>
      <p>Hello ${user.name},</p>
      <p>Your booking has been received successfully!</p>
      <div style="background: #f3f4f6; padding: 20px; border-radius: 8px; margin: 20px 0;">
        <p><strong>Booking Number:</strong> ${booking.bookingNumber}</p>
        <p><strong>Service:</strong> ${booking.service?.title || 'N/A'}</p>
        <p><strong>Date:</strong> ${new Date(booking.scheduledDate).toLocaleDateString()}</p>
        <p><strong>Time:</strong> ${booking.scheduledTime}</p>
        <p><strong>Status:</strong> ${booking.status}</p>
      </div>
      <p>We will contact you shortly to confirm the details.</p>
      <p>Thank you for choosing KonjyosomTech!</p>
    </div>
  `;

  await sendEmail({
    to: user.email,
    subject: `Booking Confirmation - ${booking.bookingNumber}`,
    html
  });
};
