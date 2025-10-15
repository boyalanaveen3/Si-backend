import { Schema, model } from 'mongoose';

interface IBlog {
  title: string;
  slug: string;
  summary?: string;
  content: string;
  author?: string;
  category:string,
  image:string,
  published: boolean;
  bid:string
}

const BlogSchema = new Schema<IBlog>({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  summary: { type: String },
  content: { type: String, required: true },
  author: { type: String },
  category:{type:String,required:true},
  image:{type:String,required:true},
  published: { type: Boolean, default: true },
  bid: { type: String, required: true, unique: true },
}, { timestamps: true });

export default model<IBlog>('Blog', BlogSchema);
