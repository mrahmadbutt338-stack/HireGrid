import mongoose from 'mongoose';

const candidateSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    skills: { type: [String], required: true },
    education: { type: String, required: true },
    experience: { type: String, required: true },
    preferredPosition: { type: String, required: true },
    location: { type: String, required: true },
    portfolio: { type: String },
    introduction: { type: String }
  },
  { timestamps: true }
);

const Candidate = mongoose.model('Candidate', candidateSchema);
export default Candidate;
