import { Schema, model } from 'mongoose';

interface IContact {
  name: string;
  email: string;
  subject?: string;
  message: string;
  read: boolean;
}

const ContactSchema = new Schema<IContact>({
  name: { type: String, required: true },
  email: { type: String, required: true },
  subject: { type: String },
  message: { type: String, required: true },
  read: { type: Boolean, default: false },
}, { timestamps: true });

export default model<IContact>('Contact', ContactSchema);
