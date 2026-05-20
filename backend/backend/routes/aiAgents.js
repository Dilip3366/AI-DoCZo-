const express = require('express');
const router = express.Router();

const { receptionistChat } = require('../ai-agents/receptionistAgent');

router.post('/chat', async (req, res) => {
  try {
    const { message } = req.body;

    const reply = await receptionistChat(message);

    res.json({
      success: true,
      response: reply,
    });
  } catch (error) {
    console.error('AI ROUTE ERROR:', error);

    res.status(500).json({
      success: false,
      message: 'AI assistant unavailable.',
    });
  }
});

module.exports = router;
