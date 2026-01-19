const express = require('express');
const fs = require('fs').promises;
const path = require('path');
const bcrypt = require('bcryptjs');
const cors = require('cors');
const rateLimit = require('express-rate-limit');

const app = express();
const PORT = 8002;

// Middleware
app.use(cors());
app.use(express.json());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use('/api/', limiter);

// Data file paths
const DATA_DIR = path.join(__dirname, 'data');
const PORTFOLIO_FILE = path.join(DATA_DIR, 'portfolio.json');
const CREDENTIALS_FILE = path.join(DATA_DIR, 'credentials.json');

// Helper functions
const readJSON = async (filePath) => {
  try {
    const data = await fs.readFile(filePath, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error(`Error reading ${filePath}:`, error);
    throw error;
  }
};

const writeJSON = async (filePath, data) => {
  try {
    await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf8');
  } catch (error) {
    console.error(`Error writing ${filePath}:`, error);
    throw error;
  }
};

// ==================== AUTH ROUTES ====================

// Login
app.post('/api/auth/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const credentials = await readJSON(CREDENTIALS_FILE);

    if (username === credentials.username) {
      const isValid = await bcrypt.compare(password, credentials.password);
      if (isValid) {
        return res.json({ success: true, message: 'Login successful' });
      }
    }

    res.status(401).json({ success: false, message: 'Invalid credentials' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Change password
app.post('/api/auth/change-password', async (req, res) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const credentials = await readJSON(CREDENTIALS_FILE);

    const isValid = await bcrypt.compare(currentPassword, credentials.password);
    if (!isValid) {
      return res.status(401).json({ success: false, message: 'Current password is incorrect' });
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);
    credentials.password = hashedPassword;
    await writeJSON(CREDENTIALS_FILE, credentials);

    res.json({ success: true, message: 'Password changed successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// ==================== PORTFOLIO DATA ROUTES ====================

// Get all portfolio data
app.get('/api/portfolio', async (req, res) => {
  try {
    const data = await readJSON(PORTFOLIO_FILE);
    res.json(data);
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error reading portfolio data' });
  }
});

// Update personal info
app.put('/api/portfolio/personal-info', async (req, res) => {
  try {
    const data = await readJSON(PORTFOLIO_FILE);
    data.personalInfo = { ...data.personalInfo, ...req.body };
    await writeJSON(PORTFOLIO_FILE, data);
    res.json({ success: true, data: data.personalInfo });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error updating personal info' });
  }
});

// Update stats
app.put('/api/portfolio/stats', async (req, res) => {
  try {
    const data = await readJSON(PORTFOLIO_FILE);
    data.stats = req.body;
    await writeJSON(PORTFOLIO_FILE, data);
    res.json({ success: true, data: data.stats });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error updating stats' });
  }
});

// ==================== SKILLS ROUTES ====================

app.get('/api/portfolio/skills', async (req, res) => {
  try {
    const data = await readJSON(PORTFOLIO_FILE);
    res.json(data.skills);
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error reading skills' });
  }
});

app.post('/api/portfolio/skills', async (req, res) => {
  try {
    const data = await readJSON(PORTFOLIO_FILE);
    const newSkill = { ...req.body, id: Date.now() };
    data.skills.push(newSkill);
    await writeJSON(PORTFOLIO_FILE, data);
    res.json({ success: true, data: newSkill });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error adding skill' });
  }
});

app.put('/api/portfolio/skills/:name', async (req, res) => {
  try {
    const data = await readJSON(PORTFOLIO_FILE);
    const index = data.skills.findIndex(s => s.name === req.params.name);
    if (index !== -1) {
      data.skills[index] = { ...data.skills[index], ...req.body };
      await writeJSON(PORTFOLIO_FILE, data);
      res.json({ success: true, data: data.skills[index] });
    } else {
      res.status(404).json({ success: false, message: 'Skill not found' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error updating skill' });
  }
});

app.delete('/api/portfolio/skills/:name', async (req, res) => {
  try {
    const data = await readJSON(PORTFOLIO_FILE);
    data.skills = data.skills.filter(s => s.name !== req.params.name);
    await writeJSON(PORTFOLIO_FILE, data);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error deleting skill' });
  }
});

// ==================== EXPERIENCE ROUTES ====================

app.get('/api/portfolio/experience', async (req, res) => {
  try {
    const data = await readJSON(PORTFOLIO_FILE);
    res.json(data.experience);
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error reading experience' });
  }
});

app.post('/api/portfolio/experience', async (req, res) => {
  try {
    const data = await readJSON(PORTFOLIO_FILE);
    const newExp = { ...req.body, id: Date.now() };
    data.experience.push(newExp);
    await writeJSON(PORTFOLIO_FILE, data);
    res.json({ success: true, data: newExp });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error adding experience' });
  }
});

app.put('/api/portfolio/experience/:id', async (req, res) => {
  try {
    const data = await readJSON(PORTFOLIO_FILE);
    const index = data.experience.findIndex(e => e.id === parseInt(req.params.id));
    if (index !== -1) {
      data.experience[index] = { ...data.experience[index], ...req.body };
      await writeJSON(PORTFOLIO_FILE, data);
      res.json({ success: true, data: data.experience[index] });
    } else {
      res.status(404).json({ success: false, message: 'Experience not found' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error updating experience' });
  }
});

app.delete('/api/portfolio/experience/:id', async (req, res) => {
  try {
    const data = await readJSON(PORTFOLIO_FILE);
    data.experience = data.experience.filter(e => e.id !== parseInt(req.params.id));
    await writeJSON(PORTFOLIO_FILE, data);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error deleting experience' });
  }
});

// ==================== PROJECTS ROUTES ====================

app.get('/api/portfolio/projects', async (req, res) => {
  try {
    const data = await readJSON(PORTFOLIO_FILE);
    res.json(data.projects);
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error reading projects' });
  }
});

app.post('/api/portfolio/projects', async (req, res) => {
  try {
    const data = await readJSON(PORTFOLIO_FILE);
    const newProject = { ...req.body, id: Date.now() };
    data.projects.push(newProject);
    await writeJSON(PORTFOLIO_FILE, data);
    res.json({ success: true, data: newProject });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error adding project' });
  }
});

app.put('/api/portfolio/projects/:id', async (req, res) => {
  try {
    const data = await readJSON(PORTFOLIO_FILE);
    const index = data.projects.findIndex(p => p.id === parseInt(req.params.id));
    if (index !== -1) {
      data.projects[index] = { ...data.projects[index], ...req.body };
      await writeJSON(PORTFOLIO_FILE, data);
      res.json({ success: true, data: data.projects[index] });
    } else {
      res.status(404).json({ success: false, message: 'Project not found' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error updating project' });
  }
});

app.delete('/api/portfolio/projects/:id', async (req, res) => {
  try {
    const data = await readJSON(PORTFOLIO_FILE);
    data.projects = data.projects.filter(p => p.id !== parseInt(req.params.id));
    await writeJSON(PORTFOLIO_FILE, data);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error deleting project' });
  }
});

// ==================== SERVICES ROUTES ====================

app.get('/api/portfolio/services', async (req, res) => {
  try {
    const data = await readJSON(PORTFOLIO_FILE);
    res.json(data.services);
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error reading services' });
  }
});

app.post('/api/portfolio/services', async (req, res) => {
  try {
    const data = await readJSON(PORTFOLIO_FILE);
    const newService = { ...req.body, id: Date.now() };
    data.services.push(newService);
    await writeJSON(PORTFOLIO_FILE, data);
    res.json({ success: true, data: newService });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error adding service' });
  }
});

app.put('/api/portfolio/services/:id', async (req, res) => {
  try {
    const data = await readJSON(PORTFOLIO_FILE);
    const index = data.services.findIndex(s => s.id === parseInt(req.params.id));
    if (index !== -1) {
      data.services[index] = { ...data.services[index], ...req.body };
      await writeJSON(PORTFOLIO_FILE, data);
      res.json({ success: true, data: data.services[index] });
    } else {
      res.status(404).json({ success: false, message: 'Service not found' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error updating service' });
  }
});

app.delete('/api/portfolio/services/:id', async (req, res) => {
  try {
    const data = await readJSON(PORTFOLIO_FILE);
    data.services = data.services.filter(s => s.id !== parseInt(req.params.id));
    await writeJSON(PORTFOLIO_FILE, data);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error deleting service' });
  }
});

// ==================== EDUCATION ROUTES ====================

app.get('/api/portfolio/education', async (req, res) => {
  try {
    const data = await readJSON(PORTFOLIO_FILE);
    res.json(data.education);
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error reading education' });
  }
});

app.post('/api/portfolio/education', async (req, res) => {
  try {
    const data = await readJSON(PORTFOLIO_FILE);
    const newEdu = { ...req.body, id: Date.now() };
    data.education.push(newEdu);
    await writeJSON(PORTFOLIO_FILE, data);
    res.json({ success: true, data: newEdu });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error adding education' });
  }
});

app.put('/api/portfolio/education/:id', async (req, res) => {
  try {
    const data = await readJSON(PORTFOLIO_FILE);
    const index = data.education.findIndex(e => e.id === parseInt(req.params.id));
    if (index !== -1) {
      data.education[index] = { ...data.education[index], ...req.body };
      await writeJSON(PORTFOLIO_FILE, data);
      res.json({ success: true, data: data.education[index] });
    } else {
      res.status(404).json({ success: false, message: 'Education not found' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error updating education' });
  }
});

app.delete('/api/portfolio/education/:id', async (req, res) => {
  try {
    const data = await readJSON(PORTFOLIO_FILE);
    data.education = data.education.filter(e => e.id !== parseInt(req.params.id));
    await writeJSON(PORTFOLIO_FILE, data);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Error deleting education' });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`Portfolio API server running on http://localhost:${PORT}`);
});

module.exports = app;
