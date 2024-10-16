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

// Send registration confirmation email
export const sendHackathonRegistrationEmail = async (team) => {
  // Ensure team has members and filter out members without email addresses
  const recipientEmails = team.members
    .filter(member => member.email) // Only include members with valid email addresses
    .map(member => member.email)
    .join(',');

  // Check if recipientEmails is not empty before sending
  if (!recipientEmails) {
    console.error('Error: No valid email recipients found');
    return;
  }

  const mailOptions = {
    from: process.env.EMAIL,
    to: recipientEmails,
    subject: `Hackathon Registration Confirmation for Team: ${team.teamName}`,
    html: `
      <div style="font-family: Arial, sans-serif; color: #333;">
        <h1 style="color: #4CAF50;">Your team "${team.teamName}" has been registered for the Hackathon</h1>
        <p>Here are the details of your team:</p>
        <ul>
          <li><strong>Team Name:</strong> ${team.teamName}</li>
          <li><strong>Team Code:</strong> ${team.teamCode}</li>
          <li><strong>PPT Link:</strong> <a href="${team.ppt}" style="color: #1E90FF;">${team.ppt}</a></li>
        </ul>
        <p>Best of luck in the hackathon!</p>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`Hackathon registration email sent to team members: ${recipientEmails}`);
  } catch (error) {
    console.error('Error sending hackathon registration email:', error);
  }
};

// Send team join notification email
export const sendTeamJoinNotificationEmail = async (participant, team) => {
  // Ensure the participant has a valid email
  if (!participant.email) {
    console.error('Error: Participant email not defined');
    return;
  }

  const mailOptions = {
    from: process.env.EMAIL,
    to: participant.email,
    subject: `Welcome to the Team: ${team.teamName}`,
    html: `
      <div style="font-family: Arial, sans-serif; color: #333;">
        <h1 style="color: #4CAF50;">Hello ${participant.name},</h1>
        <p>You have successfully joined the team "${team.teamName}". Here are the team details:</p>
        <ul>
          <li><strong>Team Name:</strong> ${team.teamName}</li>
          <li><strong>Team Code:</strong> ${team.teamCode}</li>
        </ul>
        <p>Best of luck in the hackathon!</p>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log(`Team join notification email sent to ${participant.name}`);
  } catch (error) {
    console.error('Error sending team join notification email:', error);
  }
};
