const Session = require('../models/Session');

const getPublicSessions = async (req, res) => {
  try {
    const sessions = await Session.find({ status: 'published' }).select('-user_id');
    res.json(sessions);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching sessions', error: error.message });
  }
};

const getUserSessions = async (req, res) => {
  try {
    const sessions = await Session.find({ user_id: req.user.userId });
    res.json(sessions);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching user sessions', error: error.message });
  }
};

const getSessionById = async (req, res) => {
  try {
    const session = await Session.findOne({ _id: req.params.id, user_id: req.user.userId });
    if (!session) {
      return res.status(404).json({ message: 'Session not found' });
    }
    res.json(session);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching session', error: error.message });
  }
};

const saveDraft = async (req, res) => {
  try {
    const { _id, title, tags, json_file_url } = req.body;
    if (!title || !json_file_url) {
      return res.status(400).json({ message: 'Title and JSON file URL are required' });
    }

    const sessionData = {
      title,
      tags: tags ? tags.split(',').map(tag => tag.trim()) : [],
      json_file_url,
      user_id: req.user.userId,
      status: 'draft',
      updated_at: Date.now(),
    };

    let session;
    if (_id) {
      // Update existing session
      session = await Session.findOneAndUpdate(
        { _id, user_id: req.user.userId },
        sessionData,
        { new: true }
      );
      if (!session) {
        return res.status(404).json({ message: 'Session not found' });
      }
    } else {
      // Create new session
      session = new Session({ ...sessionData, created_at: Date.now() });
      await session.save();
    }

    res.json(session);
  } catch (error) {
    res.status(500).json({ message: 'Error saving draft', error: error.message });
  }
};

const publishSession = async (req, res) => {
  try {
    const { id } = req.body;
    if (!id) {
      return res.status(400).json({ message: 'Session ID is required' });
    }

    const session = await Session.findOneAndUpdate(
      { _id: id, user_id: req.user.userId },
      { status: 'published', updated_at: Date.now() },
      { new: true }
    );

    if (!session) {
      return res.status(404).json({ message: 'Session not found' });
    }

    res.json(session);
  } catch (error) {
    res.status(500).json({ message: 'Error publishing session', error: error.message });
  }
};

module.exports = {
  getPublicSessions,
  getUserSessions,
  getSessionById,
  saveDraft,
  publishSession,
};