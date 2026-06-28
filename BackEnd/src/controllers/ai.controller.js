const aiService = require('../services/ai.service')

module.exports.getAIReview = async (req, res) => {
  const code = req.body.code
  if (!code) {
    return res.status(400).send({ error: 'Code is required' })
  }

  try {
    const response = await aiService.generateContent(code)
    res.send({ response })
  } catch (error) {
    console.error(error)
    res.status(500).send({ error: 'Failed to generate review' })
  }
}