import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: 'Gmail',
  host: 'smtp.gmail.com',
  port: 465,
  secure: true,
  auth: {
    user: process.env.EMAIL,
    pass: process.env.EMAIL_PASSWORD,
  },
  tls: {
    rejectUnauthorized: false,
  },
});

export const sendEventRegistrationEmail = async (user, event) => {
  const mailOptions = {
    from: process.env.EMAIL,
    to: user.email,
    subject: `Registration Confirmation for ${event.eventTitle}`,
    html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
        <h1 style="color: #4CAF50;">Thank you for registering for ${event.eventTitle}</h1>
        <p>Here are the event details:</p>
        <ul style="list-style-type: none; padding: 0;">
          <li><strong>Title:</strong> ${event.eventTitle}</li>
          <li><strong>Description:</strong> ${event.eventDescription}</li>
          <li><strong>Date:</strong> ${new Date(event.eventDate).toDateString()}</li>
          <li><strong>Time:</strong> ${event.eventTime}</li>
          <li><strong>Venue:</strong> ${event.eventVenue}</li>
        </ul>
        <p>We look forward to your participation!</p>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`Registration email sent to ${user.email}`);
  } catch (error) {
    console.error('Error sending registration email:', error);
  }
};
