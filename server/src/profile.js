import express from 'express';
import jwt from 'jsonwebtoken';
import { User } from './server.js';
import { getCurrentIST } from '../authHistory/getCurrentIST.js'; 
import { configDotenv } from 'dotenv';
const router = express.Router();



const authenticate = async (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];
configDotenv();
  if (!token) {
    return res.status(401).json({ message: 'No token provided' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.uniqueID;
    req.user = await User.findById(decoded.userId)
    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid or expired token' });
}
};


router.get('/', authenticate, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate('registeredEvents.eventId');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.status(200).json({
      uniqueID: user.uniqueID,
      firstName: user.firstName,
      lastName: user.lastName,
      enrollment: user.enrollment,
      email: user.email,
      whatsappNumber: user.whatsappNumber,
      institute: user.institute,
      department: user.department,
      registeredEvents: user.registeredEvents,
      hackathons: user.hackathons,
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching user profile', error: error.message });
  }
});

router.put('/', authenticate, async (req, res) => {
  const {
    firstName,
    lastName,
    enrollment,
    email,
    whatsappNumber,
    institute,
    department,
  } = req.body;

  try {
    const user = req.user;

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.firstName = firstName || user.firstName;
    user.lastName = lastName || user.lastName;
    user.enrollment = enrollment || user.enrollment;
    user.email = email || user.email;
    user.whatsappNumber = whatsappNumber || user.whatsappNumber;
    user.institute = institute || user.institute;
    user.department = department || user.department;

    await user.save();

    res.status(200).json({ message: 'User profile updated successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error updating user profile', error: error.message });
  }
});

router.get('/login-history', authenticate, async (req, res) => {
  try {
    const user =req.user;

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const loginHistory = Array.isArray(user.loginHistory) ? user.loginHistory : [];

    const formattedHistory = loginHistory.map((login) => ({
      time: login.time || getCurrentIST(), 
      ip: login.ip || 'IP not recorded',
    }));

    res.status(200).json({ loginHistory: formattedHistory });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching login history', error: error.message });
  }
});

router.get("/profileDetails", authenticate, async (req, res) => {
  try {
    // const user = await User.findOne({ uniqueID: req.user.uniqueID }).populate("hackathons.hackathonId").populate("hackathons.teamId");
    const user = req.user;
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const teamDetails = user.hackathons.length > 0 ? user.hackathons[0] : null;

    res.status(200).json({
      uniqueID: user.uniqueID,
      applicationStatus: user.applicationStatus,
      teamDetails,
    });
  } catch (error) {
    console.error("Error fetching profile:", error);
    res.status(500).json({
      message: "Error fetching profile",
      error: error.message,
    });
  }
});

export { authenticate}

export default router;