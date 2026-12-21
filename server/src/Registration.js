import mongoose from 'mongoose'

const schema = new mongoose.Schema(
  {
    name: { type: String, required: true, maxlength: 100 },
    email: { type: String, required: true, maxlength: 200 },
    phone: { type: String, required: true, maxlength: 40 },
    location: { type: String, required: true, maxlength: 120 },
    careFor: { type: String, required: true },
    contactBy: { type: String, required: true },
    message: { type: String, default: '', maxlength: 1000 },
    consent: { type: Boolean, required: true },
  },
  { timestamps: true },
)

export default mongoose.model('Registration', schema)
