const express = require('express');
const router = express.Router();
const supportController = require('../controllers/supportController');

router.post('/form', supportController.submitContactForm);
router.post('/chat/start', supportController.startChatSession);
router.post('/chat/message', supportController.handleChatMessage);
router.post('/chat/end', supportController.endChatSession);
router.post('/chat/escalate', supportController.escalateChat);

module.exports = router;
