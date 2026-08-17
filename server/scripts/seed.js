import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Job from '../models/Job.js';

dotenv.config();

const sampleJobs = [
  {
    title: 'Frontend Developer (React)',
    company: 'AlphaTech Solutions',
    location: 'Remote (US/Canada)',
    jobType: 'Full-time',
    experience: 'Mid Level',
    skills: ['React', 'TypeScript', 'Tailwind CSS', 'Redux'],
    description: 'We are seeking a talented Frontend Developer to build clean, intuitive user interfaces for our enterprise dashboard products. You will collaborate closely with UI/UX designers and backend developers.',
    requirements: [
      '3+ years of professional web development experience.',
      'Strong expertise in React, JavaScript, and TypeScript.',
      'Familiarity with tailwindCSS and modern responsive web design.',
      'Experience with state management libraries like Redux or Context API.'
    ]
  },
  {
    title: 'Backend Engineer (Node/Express)',
    company: 'FinFlow Systems',
    location: 'New York, NY',
    jobType: 'Full-time',
    experience: 'Senior Level',
    skills: ['Node.js', 'Express', 'MongoDB', 'Redis', 'Docker'],
    description: 'Join our core platform team to design and implement highly scalable microservices. You will work on robust transaction flows and real-time ledger synchronization APIs.',
    requirements: [
      '5+ years of software engineering experience.',
      'Deep knowledge of Node.js, asynchronous programming, and REST APIs.',
      'Experience scaling MongoDB database schemas and executing optimizations.',
      'Familiarity with containerization using Docker.'
    ]
  },
  {
    title: 'UI/UX Designer',
    company: 'CreativePulse Studios',
    location: 'Hybrid (San Francisco, CA)',
    jobType: 'Contract',
    experience: 'Mid Level',
    skills: ['Figma', 'Adobe XD', 'Prototyping', 'Design Systems'],
    description: 'We are looking for a UI/UX Designer to own the visual direction of our suite of mobile and web applications. You will create user personas, wireframes, and high-fidelity prototypes.',
    requirements: [
      '3+ years of experience as a UI/UX Designer with a strong portfolio.',
      'Proficiency in Figma and component library creation.',
      'Experience executing user testing and iterating designs based on feedback.',
      'Basic understanding of HTML/CSS is a plus.'
    ]
  },
  {
    title: 'Marketing & Growth Intern',
    company: 'LaunchPad Co.',
    location: 'Remote',
    jobType: 'Internship',
    experience: 'Entry Level',
    skills: ['SEO', 'Google Analytics', 'Content Writing', 'Social Media'],
    description: 'Gain hands-on experience in growth marketing, copy writing, SEO campaigns, and digital analytics in a fast-growing tech startup environment.',
    requirements: [
      'Currently enrolled in or recently graduated with a marketing, communications, or business degree.',
      'Excellent written and verbal communication skills.',
      'Familiarity with popular social media platforms and basic SEO principles.',
      'Highly motivated to learn and execute new marketing experiments.'
    ]
  },
  {
    title: 'Full Stack Software Engineer',
    company: 'MediLink Health',
    location: 'Boston, MA',
    jobType: 'Full-time',
    experience: 'Senior Level',
    skills: ['Next.js', 'PostgreSQL', 'Node.js', 'GraphQL', 'AWS'],
    description: 'Help build the future of telehealth platforms. You will work across the entire stack, optimizing web performance, creating new API routes, and maintaining AWS server infrastructure.',
    requirements: [
      '5+ years of full-stack engineering experience.',
      'Proficiency in Next.js, React, and Node.js.',
      'Experience with database schema design (PostgreSQL/SQL or MongoDB).',
      'Hands-on experience deploying and monitoring applications on AWS.'
    ]
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/hiregrid');
    console.log('Database connected for seeding.');

    // Clear existing jobs
    await Job.deleteMany({});
    console.log('Cleared existing jobs.');

    // Insert sample jobs
    await Job.insertMany(sampleJobs);
    console.log('Sample jobs inserted successfully!');

    mongoose.connection.close();
    console.log('Database connection closed.');
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDB();
