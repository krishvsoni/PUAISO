import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import connectDB from './db/index.js';
import mongoose from 'mongoose';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { deptCodes, instituteCodes } from './memberShipID.js';
const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.json());

connectDB();

const idSchema = new mongoose.Schema({
  generatedID: String,
});
const IDModel = mongoose.model('IDModel', idSchema);

const userSchema = new mongoose.Schema({
  uniqueID: { type: String, required: true, unique: true },
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  enrollment: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  whatsappNumber: { type: String, required: true },
  emailOTP: { type: String, required: true },
  institute: { type: String, required: true },
  department: { type: String, required: true },
  password: { type: String, required: true }, 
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


const eventSchema = new mongoose.Schema({
  eventId: { type: String, required: true, unique: true },
  eventTitle: { type: String, required: true },
  eventDescription: { type: String, required: true },
  eventDate: { type: Date, required: true },
  eventStatus: { type: String, required: true }, // e.g., "Upcoming", "Ongoing", "Completed"
  eventCoverImage: { type: String, required: true }, // URL to the cover image
  eventTime: { type: String, required: true }, // e.g., "10:00 AM - 2:00 PM"
  isRegisterButtonVisible: { type: Boolean, required: true }, // Indicates if the register button is shown
  eventType: { type: String }, // Optional, e.g., "Workshop", "Seminar"
  eventVenue: { type: String, required: true },
});

const Event = mongoose.model('Event', eventSchema);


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

app.post('/api/auth/register', async (req, res) => {
  const { firstName, lastName, enrollment, email, whatsappNumber, emailOTP, institute, department, password } = req.body;

  if (!firstName || !lastName || !enrollment || !email || !whatsappNumber || !emailOTP || !institute || !department || !password) {
    return res.status(400).json({ error: 'All fields are required' });
  }

  try {
    const uniqueID = await generateUniqueID(institute, department);

    const newUser = new User({
      uniqueID,
      firstName,
      lastName,
      enrollment,
      email,
      whatsappNumber,
      emailOTP,
      institute,
      department,
      password, 
    });

    await newUser.save();
    res.status(201).json({ message: 'User registered successfully', user: newUser });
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



app.get('/', (req, res) => {
  res.send('Welcome To The PUAISO API');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
