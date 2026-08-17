import mongoose from 'mongoose';

const hiringRequestSchema = new mongoose.Schema(
  {
    companyName: { type: String, required: true },
    contactPerson: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    position: { type: String, required: true },
    skills: { type: [String], required: true },
    experience: { type: String, required: true },
    numberOfPositions: { type: Number, required: true },
    location: { type: String, required: true },
    requirements: { type: String }
  },
  { timestamps: true }
);

const HiringRequest = mongoose.model('HiringRequest', hiringRequestSchema);
export default HiringRequest;
