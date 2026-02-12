const express = require('express');
const leadController = require('../controllers/leadController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

// Public route for creating leads (from form submissions)
router.post('/', leadController.createLead);

// Protected routes (require authentication)
router.get('/', authMiddleware, leadController.getLeads);
router.get('/:id', authMiddleware, leadController.getLead);
router.put('/:id', authMiddleware, leadController.updateLead);
router.post('/:id/notes', authMiddleware, leadController.addNote);
router.delete('/:id', authMiddleware, leadController.deleteLead);
router.get('/stats/analytics', authMiddleware, leadController.getAnalytics);

module.exports = router;
