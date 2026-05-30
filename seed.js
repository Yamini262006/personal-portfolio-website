require('dotenv').config();
const mongoose = require('mongoose');
const Project = require('./models/Project');
const connectDB = require('./config/db');

const sampleProjects = [
  {
    title: 'Personal Portfolio Website',
    description: 'A responsive full-stack portfolio showcasing skills, projects, and contact details.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express'],
    liveUrl: '',
    repoUrl: ''
  },
  {
    title: 'Dashboard Project',
    description: 'A project dashboard with analytic cards and user activity summaries.',
    tech: ['Node.js', 'Express', 'MongoDB', 'CSS'],
    liveUrl: '',
    repoUrl: ''
  },
  {
    title: 'Website Project',
    description: 'A modern website built for improved user experience and performance.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    liveUrl: '',
    repoUrl: ''
  },
  {
    title: 'Agriculture Social Internship Report',
    description: 'A detailed report and summary of an agriculture-focused internship experience.',
    tech: ['SQL', 'Git', 'GitHub'],
    liveUrl: '',
    repoUrl: ''
  }
];

const seedProjects = async () => {
  try {
    await connectDB();
    await Project.deleteMany({});
    await Project.insertMany(sampleProjects);
    console.log('Seed data created successfully.');
    process.exit(0);
  } catch (error) {
    console.error('Seeding failed:', error);
    process.exit(1);
  }
};

seedProjects();
