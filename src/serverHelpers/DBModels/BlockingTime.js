import mongoose from 'mongoose'

const BlockingTimeSchema = new mongoose.Schema({
  title: { type: String, required: true },
  startTime: { type: Number, required: true }, // Unix timestamp (ثانیه)
  endTime: { type: Number, required: true },
  repeat: { type: String, enum: ['none', 'daily', 'weekly'], default: 'none' },
  salonId: { type: mongoose.Schema.Types.ObjectId, ref: 'Salon', required: true },
}, {
  timestamps: true,
})

export default mongoose.models.BlockingTime ||
  mongoose.model('BlockingTime', BlockingTimeSchema)
