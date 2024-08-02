import { Router } from 'express';
import User from '../database/authSchema';

const router = Router();

router.post('/signup', async (req, res) => {
  const {
    uid,
    firstName,
    lastName,
    enrollment,
    email,
    whatsappNumber,
    emailOTP,
    institute,
    department,
  } = req.body;

  try {
    const newUser = new User({
      uid,
      firstName,
      lastName,
      enrollment,
      email,
      whatsappNumber,
      emailOTP,
      institute,
      department,
    });

    await newUser.save();
    res.status(201).json({ message: 'User created successfully', user: newUser });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Server error' });
  }
});




export default router;
