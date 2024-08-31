import express from 'express';
import jwt from 'jsonwebtoken';
import { User } from './server.js'; 

const router = express.Router();

const authenticate = async (req, res, next) => {
  const token = req.headers['authorization'];

  if (!token) {
    return res.status(401).json({ message: 'No token provided' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.userId;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid token' });
  }
};

router.get('/', authenticate, async (req, res) => {
  try {
    const user = await User.findById(req.userId).populate('registeredEvents.eventId');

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
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching user profile', error: error.message });
  }
});

export default router;
