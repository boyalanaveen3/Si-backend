import mongoose, { Document } from "mongoose";
export interface IProduct extends Document {
    id: string;
    title: string;
    description: string;
    category?: string;
}
declare const _default: mongoose.Model<IProduct, {}, {}, {}, mongoose.Document<unknown, {}, IProduct> & IProduct & {
    _id: mongoose.Types.ObjectId;
}, any>;
export default _default;
//# sourceMappingURL=product.d.ts.map