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

import eventRoutes from './event/eventRoutes.js';
import profileRoute from './profile.js';
import { announcements } from './AnnouncementFiles/AnounceJson.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.json());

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
  return crypto.randomBytes(3).toString('hex'); // Generate a 6-digit OTP
}

async function sendOTP(email, otp) {
  const mailOptions = {
    from: process.env.EMAIL,
    to: email,
    subject: 'Your OTP Code',
    text: `Your OTP code is ${otp}`,
  };

  await transporter.sendMail(mailOptions);
}

app.use('/api', eventRoutes); 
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

    const tempUser = new TempUser({
      email,
      emailOTP: otp,
      otpExpires,
    });

    await sendOTP(email, otp);
    await tempUser.save();

    res.status(201).json({ message: 'OTP sent to your email. Please verify to continue.' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});


app.post('/api/auth/verify-otp', async (req, res) => {
  const { email, otp } = req.body;

  if (!email || !otp) {
    return res.status(400).json({ error: 'Email and OTP are required' });
  }

  try {
    const tempUser = await TempUser.findOne({ email, emailOTP: otp });

    if (!tempUser) {
      return res.status(400).json({ error: 'Invalid OTP or Email' });
    }

    if (tempUser.otpExpires < Date.now()) {
      return res.status(400).json({ error: 'OTP has expired' });
    }

    await TempUser.deleteOne({ email });

    res.status(200).json({ message: 'OTP verified successfully. You can now complete your registration.' });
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
  res.send('Welcome To PUAISO API');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});