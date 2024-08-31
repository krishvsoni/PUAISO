import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const DATABASE_URL = process.env.DATABASE_URL || 'mongodb+srv://thepuaisocietyg:admin@platform.tq0o6.mongodb.net/PUAISO';

export default async function connectDB() {
  try {
    await mongoose.connect(DATABASE_URL, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('connected to PUAIDB...');
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }
}


