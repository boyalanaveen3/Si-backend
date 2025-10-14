import { Schema, model } from 'mongoose';

interface IUser {
  name: string;
  phone: number;
  email:string
  message?: string ;
}

const CustomerSubmitformSchema = new Schema<IUser>({
  name: { type: String, required: true},
  email: { type: String, required:true },
  phone: { type: Number, required: true },
  message:{type: String, required:true}
}, { timestamps: true });

export default model<IUser>('CustomerSubmitform', CustomerSubmitformSchema);
