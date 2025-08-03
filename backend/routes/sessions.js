const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/auth');
const {
  getPublicSessions,
  getUserSessions,
  getSessionById,
  saveDraft,
  publishSession,
} = require('../controllers/sessionController');

router.get('/sessions', getPublicSessions);
router.get('/my-sessions', authMiddleware, getUserSessions);
router.get('/my-sessions/:id', authMiddleware, getSessionById);
router.post('/my-sessions/save-draft', authMiddleware, saveDraft);
router.post('/my-sessions/publish', authMiddleware, publishSession);

module.exports = router;