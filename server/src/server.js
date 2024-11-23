import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import nodemailer from 'nodemailer';
import crypto from 'crypto'; 
import connectDB from './db/index.js';
import { deptCodes, instituteCodes } from './memberShipID.js';
import { getCurrentIST } from '../authHistory/getCurrentIST.js';
import eventRoutes from './event/eventRoutes.js';
import hackRoute from './event/Hackathon/hackRoute.js';
import profileRoute from './profile.js';
// import rateLimit from 'express-rate-limit';
import helmet from 'helmet'; 
// import csurf from 'csurf';
import cookieParser from 'cookie-parser'; 
import dotenv from 'dotenv';
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// app.use(helmet.contentSecurityPolicy({
//   directives: {
//     defaultSrc: ["'self'"],
//     scriptSrc: ["'self'", "'http://localhost:3000'", "'https://puaiso.paruluniversity.ac.in'","'http://localhost:5173'"],
//     objectSrc: ["'none'"],
//     upgradeInsecureRequests: [],
//   },
// }));
// app.use(helmet.referrerPolicy({ policy: 'same-origin' }));

app.use(cors({
  origin: ['http://localhost:5173','https://puaiso.paruluniversity.ac.in'],
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
}));

app.use(bodyParser.json());
app.use(express.json());
app.use(cookieParser()); 
app.use(helmet()); 

// const csrfProtection = csurf({ cookie: true });
// app.use(csrfProtection);

connectDB();



const tempUserSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  emailOTP: { type: String, required: true },
  otpExpires: { type: Date } 
});
const TempUser = mongoose.model('TempUser', tempUserSchema);



const userSchema = new mongoose.Schema({
  uniqueID: { type: String, required: true, unique: true },
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  enrollment: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  whatsappNumber: { type: String, required: true },
  institute: { type: String, required: true },
  department: { type: String, required: true },
  password: { type: String, required: true },
  registeredEvents: [
    {
      eventId: { type: mongoose.Schema.Types.ObjectId, ref: 'Event' },
      eventTitle: String,
      eventDate: Date,
    },
  ],
  hackathons: [{
    hackathonId: { type: String, ref: 'Hackathon' }, 
    teamId: { type: String, ref: 'Team' }, 
    role: { type: String }, 
  }],
  resetToken: { type: String },
  resetTokenExpires: { type: Date },
});




userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();

  try {
    const salt = await bcrypt.genSalt(10);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (err) {
    next(err);
  }
});

const User = mongoose.model('User', userSchema);


export { User };

const idSchema = new mongoose.Schema({
  generatedID: String,
});

const IDModel = mongoose.model('IDModel', idSchema);

function mapInstituteCode(institute) {
  return instituteCodes[institute] || 'xxxx';
}

function mapDepartmentCode(department) {
  return deptCodes[department] || 'yyyy';
}

async function generateUniqueID(institute, department) {
  const instituteCode = mapInstituteCode(institute);
  const departmentCode = mapDepartmentCode(department);
  const uniqueNumber = Math.floor(100000 + Math.random() * 900000);

  const generatedID = instituteCode + departmentCode + uniqueNumber;

  const existingID = await IDModel.findOne({ generatedID });
  if (existingID) {
    return await generateUniqueID(institute, department);
  }

  const newID = new IDModel({ generatedID });
  await newID.save();

  return generatedID;
}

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

function generateOTP() {
  return Math.floor(Math.random() * 10000).toString().padStart(4, '0');
}

async function sendOTP(email, otp) {
  const mailOptions = {
    from: process.env.EMAIL,
    to: email,
    subject: 'Your OTP Code',
    text: `Your OTP code is ${otp}`,
  };

  try {
    await transporter.sendMail(mailOptions);
    return true;
  } catch (error) {
    console.error("Failed to send OTP: ", error);
    return false;
  }
}

app.use('/api', eventRoutes); 
app.use('/api', hackRoute)
app.use('/api/profile', profileRoute);


app.post('/api/auth/send-otp', async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ error: 'Email is required' });
  }

  try {
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({ error: 'Email is already registered. Please login instead.' });
    }

    const otp = generateOTP();
    const otpExpires = Date.now() + 10 * 60 * 1000;

    const tempUser = await TempUser.findOneAndUpdate(
      { email },
      { emailOTP: otp, otpExpires },
      { new: true, upsert: true } 
    );

    const otpSent = await sendOTP(email, otp);

    if (!otpSent) {
      return res.status(500).json({ error: 'Failed to send OTP. Please try again.' });
    }

    res.status(201).json({ message: 'OTP sent to your email. Please verify to continue.' });
  } catch (error) {
    console.error(error);
    if (error.code === 11000) {
      return res.status(409).json({ error: 'This email is already associated with an OTP request.' });
    }
    res.status(500).json({ error: 'Server error' });
  }
});

app.post('/api/auth/verify-otp', async (req, res) => {
  const { email, otp, firstName, lastName, enrollment, whatsappNumber, institute, department, password } = req.body;

  // Check all required fields
  if (!email || !otp) {
    return res.status(400).json({ error: 'Email and OTP are required' });
  }
  if (!firstName || !lastName || !enrollment || !whatsappNumber || !institute || !department || !password) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  try {
    const tempUser = await TempUser.findOne({ email, emailOTP: otp });

    if (!tempUser) {
      return res.status(400).json({ error: 'Invalid OTP' });
    }

    if (tempUser.otpExpires < Date.now()) {
      return res.status(400).json({ error: 'OTP has expired' });
    }

    // Delete temporary user once verified
    await TempUser.deleteOne({ email });

    // Generate a unique ID based on institute and department
    const uniqueID = await generateUniqueID(institute, department);

    const newUser = new User({
      uniqueID,
      firstName,
      lastName,
      enrollment,
      email,
      whatsappNumber,
      institute,
      department,
      password,
    });

    // Save the new user to the database
    await newUser.save();

    res.status(200).json({ message: 'OTP verified and user registered successfully.', success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});


app.post('/api/auth/forgot-password', async (req, res) => {
  const { email } = req.body;

  if (!email) {
    return res.status(400).json({ error: 'Email is required' });
  }

  try {
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const resetToken = crypto.randomBytes(32).toString('hex');
    const resetTokenExpires = Date.now() + 2 * 60 * 1000;

    user.resetToken = resetToken;
    user.resetTokenExpires = resetTokenExpires;
    console.log(user + "user.save()");
    
    await user.save();

    console.log(`Gebretated token ${resetToken} for user: ${email}`);
    

    const resetUrl = `http://localhost:5173/reset-password/${resetToken}`;
    const mailOptions = {
      from: process.env.EMAIL,
      to: email,
      subject: 'Password Reset Request',
      text: `Reset your password using this link: ${resetUrl}`,
    };

    await transporter.sendMail(mailOptions);

    res.status(200).json({ message: 'Password reset link sent to your email.', resetToken: resetToken });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

// app.get('/reset-password/:token', async (req, res) => {
//   // const { token, newPassword } = req.body;
//   const { token } = req.params;
  

//   // if (!token || !newPassword) {
//   //   return res.status(400).json({ error: 'Token and new password are required' });
//   // }

//   try {
//     console.log(`Looking for user with token ${token} /reset-password/:token`);
    
//     const user = await User.findOne({
//       resetToken: token,
//       resetTokenExpires: { $gt: Date.now() },
//     });

//     console.log(`User found: ${user} for token ${token} /reset-password/:token`);
    

//     if (!user) {
//       return res.status(400).json({ error: 'Invalid or expired token' });
//     }

//     res.send(`
//       <form method="post" action="/api/auth/reset-password/${token}">
//         <input type="hidden" name="token" value="${token}" />
//         <input type="password" name="password" required placeholder="Enter new password" />
//         <input type="submit" value="Reset Password" />
//       </form>
//     `);
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ error: 'Server error' });
//   }
// });

app.post('/api/auth/reset-password/:token', async (req, res) => {
  const { password: newPassword } = req.body;
  const { token } = req.params;

  if (!token || !newPassword) {
    return res.status(400).json({ error: 'Token and new password are required' });
  }

  try {
    console.log(`Looking for user with token ${token} /api/auth/reset-password/:token`);
    
    const user = await User.findOne({
      resetToken: token,
      resetTokenExpires: { $gt: Date.now() },
    });

    console.log(`User found for token ${token}: ${user} /api/auth/reset-password/:token`);

    if (!user) {
      return res.status(400).json({ error: 'Invalid or expired token' });
    }

    // const salt = await bcrypt.genSalt(10);
    // user.password = await bcrypt.hash(password, salt);
    user.password = newPassword;
    user.resetToken = undefined;
    user.resetTokenExpires = undefined;
    await user.save();

    console.log("res of reset token: " + res);
    

    res.status(200).json({ message: 'Password reset successful' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

app.post('/api/auth/register', async (req, res) => {
  const { firstName, lastName, enrollment, email, whatsappNumber, institute, department, password } = req.body;

  if (!firstName || !lastName || !enrollment || !email || !whatsappNumber || !institute || !department || !password) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  try {
    const tempUser = await TempUser.findOne({ email });

    if (!tempUser) {
      return res.status(400).json({ error: 'Email not verified. Please verify your email with the OTP sent.' });
    }

    const uniqueID = await generateUniqueID(institute, department);

    const newUser = new User({
      uniqueID,
      firstName,
      lastName,
      enrollment,
      email,
      whatsappNumber,
      institute,
      department,
      password,
    });

    await newUser.save();

    res.status(201).json({ message: 'User registered successfully. You can now log in.', user: newUser });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required' });
  }

  try {
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ error: 'Invalid email' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid password' });
    }

    user.loginAt = getCurrentIST();  
    user.location = req.location;    
    await user.save();

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '2m' });

    res.cookie('token', token, { httpOnly: true, maxAge: 120000 }); // 2 minutes
    res.cookie('uniqueID', user.uniqueID, { httpOnly: true, maxAge: 120000 }); // 2 minutes

    res.json({ 
      message: 'Login successful', 
      token,
      uniqueID: user.uniqueID 
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

app.post('/api/auth/logout', (req, res) => {
  res.clearCookie('token'); 

  res.status(200).json({ message: 'Logged out successfully' });
});

app.get('/api/announcements', (req, res) => {
  res.json(announcements);
});

app.post('/api/announcements', (req, res) => {
  const { eventTitle, eventDescription, eventDate } = req.body;
  const newAnnouncement = { eventTitle, eventDescription, eventDate };
  announcements.push(newAnnouncement);
  res.status(201).json(newAnnouncement);
});

app.get('/', (req, res) => {
  res.send('Welcome To PUAISO API');
});

app.listen(PORT,'0.0.0.0', () => {
  console.log(`Server is running on port ${PORT}`);
});