import Portfolio, { Project } from '../models/Portfolio.js';

export const createPortfolio = async (req, res) => {
  try {
    const { userId, skills } = req.body;

    const newPortfolio = new Portfolio({
      userId,
      skills,
    });

    const savedPortfolio = await newPortfolio.save();
    res.status(201).json(savedPortfolio);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getPortfolioByUserId = async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ userId: req.params.userId })
      .populate('projects');
    if (!portfolio) {
      return res.status(404).json({ message: 'Portfolio not found' });
    }
    res.json(portfolio);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createProject = async (req, res) => {
  try {
    const { portfolioId, ...projectData } = req.body;

    const newProject = new Project(projectData);
    const savedProject = await newProject.save();

    if (portfolioId) {
      await Portfolio.findByIdAndUpdate(
        portfolioId,
        { $push: { projects: savedProject._id } },
        { new: true }
      );
    }

    res.status(201).json(savedProject);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getProjectsByUserId = async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ userId: req.params.userId })
      .populate('projects');
    if (!portfolio) {
      return res.status(404).json({ message: 'Portfolio not found' });
    }
    res.json(portfolio.projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateProject = async (req, res) => {
  try {
    const project = await Project.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    res.json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteProject = async (req, res) => {
  try {
    const project = await Project.findByIdAndDelete(req.params.id);
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }

    await Portfolio.updateMany(
      { projects: req.params.id },
      { $pull: { projects: req.params.id } }
    );

    res.json({ message: 'Project deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updatePortfolio = async (req, res) => {
  try {
    const { skills } = req.body;

    const portfolio = await Portfolio.findByIdAndUpdate(
      req.params.id,
      { skills, updatedAt: Date.now() },
      { new: true, runValidators: true }
    ).populate('projects');

    if (!portfolio) {
      return res.status(404).json({ message: 'Portfolio not found' });
    }

    res.json(portfolio);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
