import mongoose, { Schema, Document } from 'mongoose';

export interface IResult extends Document {
  title: string;
  fileUrl: string;
  fileType: string;
  createdAt: Date;
}

const ResultSchema: Schema = new Schema({
  title: { type: String, required: true },
  fileUrl: { type: String, required: true },
  fileType: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Result || mongoose.model<IResult>('Result', ResultSchema);
