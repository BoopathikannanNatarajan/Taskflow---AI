import mongoose, { Schema, model, models } from 'mongoose';

const ActivitySchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  userName: { type: String, required: true },
  action: { type: String, required: true },
  target: { type: String, required: true },
  details: { type: String },
}, { timestamps: true });

const Activity = models.Activity || model('Activity', ActivitySchema);

export default Activity;
