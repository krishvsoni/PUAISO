import { Schema, model, Document } from 'mongoose';

interface IUser extends Document {
  uid: string;
  firstName: string;
  lastName: string;
  enrollment: string;
  email: string;
  whatsappNumber: string;
  emailOTP: string;
  institute: string;
  department: string;
}

const userSchema = new Schema<IUser>({
  uid: { type: String, required: true, unique: true },
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  enrollment: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  whatsappNumber: { type: String, required: true },
  emailOTP: { type: String, required: true },
  institute: { type: String, required: true },
  department: { type: String, required: true },
});

const User = model<IUser>('User', userSchema);

export default User;
