import { Schema, model } from 'mongoose';

interface IUser {
  email: string;
  password: string;
  role?: 'admin' | 'editor';
}

const UserSchema = new Schema<IUser>({
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, default: 'admin' },
}, { timestamps: true });

export default model<IUser>('User', UserSchema);
