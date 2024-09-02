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
import rateLimit from 'express-rate-limit';

const app = express();
const PORT = process.env.PORT || 3000;

// Rate limiting
const limiter = rateLimit({
  windowMs: 10 * 60 * 1000, // 10 minutes
  max: 5, // Limit each IP to 5 requests per windowMs
  message: 'Too many requests from this IP, please try again later.',
});

app.use(cors({
  origin: process.env.CLIENT_ORIGIN || 'http://localhost:5173', 
  credentials: true
}));
app.use(bodyParser.json());
app.use(express.json());
app.use(limiter);

connectDB();

const tempUserSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },
  emailOTP: { type: String, required: true },
  otpExpires: { type: Date },  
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
  loginAt: { type: Date },  
  location: { type: String },  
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

// Email transport setup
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
    from: process.env.EMAIL_USER,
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
    const otpExpires = Date.now() + 10 * 60 * 1000; // OTP expires in 10 minutes

    const tempUser = new TempUser({
      email,
      emailOTP: otp,
      otpExpires,
    });

    const otpSent = await sendOTP(email, otp);

    if (!otpSent) {
      await TempUser.deleteOne({ email });
      return res.status(500).json({ error: 'Failed to send OTP. Please try again.' });
    }

    await tempUser.save();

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
  const { email, otp } = req.body;

  if (!email || !otp) {
    return res.status(400).json({ success: false, error: 'Email and OTP are required' });
  }

  try {
    const tempUser = await TempUser.findOne({ email, emailOTP: otp });

    if (!tempUser) {
      return res.status(400).json({ success: false, error: 'Invalid OTP or Email' });
    }

    if (tempUser.otpExpires < Date.now()) {
      return res.status(400).json({ success: false, error: 'OTP has expired' });
    }

    await TempUser.deleteOne({ email });

    res.status(200).json({ success: true, message: 'OTP verified successfully. You can now complete your registration.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: 'Server error' });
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
      location: tempUser.location,  
    });

    await newUser.save();
    await TempUser.deleteOne({ email });

    res.status(201).json({ message: 'User registered successfully. You can now log in.' });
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
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid credentials' });
    }

    user.loginAt = getCurrentIST();  
    user.location = req.location;    
    await user.save();

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });

    res.json({ message: 'Login successful', token });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});

 {/*Announcements*/ }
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
  res.send('Welcome To Api');
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
