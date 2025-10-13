import { Schema, model } from 'mongoose';

interface IPage {
  slug: string;
  title: string;
  content: string;
  meta?: { [k: string]: any };
}

const PageSchema = new Schema<IPage>({
  slug: { type: String, required: true, unique: true },
  title: { type: String, required: true },
  content: { type: String, default: '' },
  meta: { type: Schema.Types.Mixed, default: {} },
}, { timestamps: true });

export default model<IPage>('Page', PageSchema);
