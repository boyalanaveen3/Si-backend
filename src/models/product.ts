import mongoose, { Schema, Document } from "mongoose";

export interface IProduct extends Document {
    id: string;
    title: string;
    description: string;
    category?: string;
}
const ProductSchema: Schema = new Schema({
    id: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String },
    icon: { type: String },
})

export default mongoose.model<IProduct>("Products", ProductSchema)