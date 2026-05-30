const express = require('express');
const Project = require('../models/Project');
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    if (projects.length === 0) {
      return res.json({ projects: [] });
    }
    res.json({ projects });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to load project list' });
  }
});

module.exports = router;
