import express from 'express';
import Job from '../models/Job.js';
import HiringRequest from '../models/HiringRequest.js';
import Candidate from '../models/Candidate.js';
import Contact from '../models/Contact.js';

const router = express.Router();

// --- JOBS API ---

// Get all jobs
router.get('/jobs', async (req, res, next) => {
  try {
    const jobs = await Job.find().sort({ createdAt: -1 });
    res.json(jobs);
  } catch (error) {
    next(error);
  }
});

// Get single job details
router.get('/jobs/:id', async (req, res, next) => {
  try {
    const job = await Job.findById(req.params.id);
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }
    res.json(job);
  } catch (error) {
    next(error);
  }
});

// --- HIRING REQUEST API ---
router.post('/hiring-requests', async (req, res, next) => {
  try {
    const {
      companyName,
      contactPerson,
      email,
      phone,
      position,
      skills,
      experience,
      numberOfPositions,
      location,
      requirements
    } = req.body;

    if (!companyName || !contactPerson || !email || !phone || !position || !skills || !experience || !numberOfPositions || !location) {
      return res.status(400).json({ message: 'Please fill in all required fields.' });
    }

    const skillsArray = typeof skills === 'string' ? skills.split(',').map(s => s.trim()) : skills;

    const request = new HiringRequest({
      companyName,
      contactPerson,
      email,
      phone,
      position,
      skills: skillsArray,
      experience,
      numberOfPositions,
      location,
      requirements
    });

    const savedRequest = await request.save();
    res.status(201).json({ message: 'Hiring request submitted successfully!', data: savedRequest });
  } catch (error) {
    next(error);
  }
});

// --- CANDIDATE SUBMISSION API ---
router.post('/candidates', async (req, res, next) => {
  try {
    const {
      name,
      email,
      phone,
      skills,
      education,
      experience,
      preferredPosition,
      location,
      portfolio,
      introduction
    } = req.body;

    if (!name || !email || !phone || !skills || !education || !experience || !preferredPosition || !location) {
      return res.status(400).json({ message: 'Please fill in all required fields.' });
    }

    const skillsArray = typeof skills === 'string' ? skills.split(',').map(s => s.trim()) : skills;

    const candidate = new Candidate({
      name,
      email,
      phone,
      skills: skillsArray,
      education,
      experience,
      preferredPosition,
      location,
      portfolio,
      introduction
    });

    const savedCandidate = await candidate.save();
    res.status(201).json({ message: 'Candidate profile submitted successfully!', data: savedCandidate });
  } catch (error) {
    next(error);
  }
});

// --- CONTACT SUBMISSION API ---
router.post('/contacts', async (req, res, next) => {
  try {
    const { name, email, subject, message } = req.body;

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ message: 'Please fill in all fields.' });
    }

    const contact = new Contact({ name, email, subject, message });
    const savedContact = await contact.save();
    res.status(201).json({ message: 'Message sent successfully!', data: savedContact });
  } catch (error) {
    next(error);
  }
});

export default router;
