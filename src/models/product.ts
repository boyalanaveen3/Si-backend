import mongoose, { Schema, Document } from "mongoose";

export interface IProduct extends Document {
    pid: string;
    name: string;
    description: string;
    price: number;
    category?: string;
}
const ProductSchema: Schema = new Schema({
    pid: { type: String, required: true },
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    category: { type: String }
})

export default mongoose.model<IProduct>("Products", ProductSchema)