import mongoose, { Schema, Document } from 'mongoose';

export interface IDatesheet extends Document {
  title: string;
  fileUrl: string;
  fileType: string;
  createdAt: Date;
}

const DatesheetSchema: Schema = new Schema({
  title: { type: String, required: true },
  fileUrl: { type: String, required: true },
  fileType: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Datesheet || mongoose.model<IDatesheet>('Datesheet', DatesheetSchema);
