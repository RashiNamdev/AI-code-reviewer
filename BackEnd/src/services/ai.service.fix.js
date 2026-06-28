const { GoogleGenerativeAI } = require('@google/generative-ai')

function getModel() {
  const apiKey = process.env.GOOGLE_GEMINI_KEY
  if (!apiKey) {
    throw new Error('GOOGLE_GEMINI_KEY is not set')
  }

  const genAI = new GoogleGenerativeAI(apiKey)
  return genAI.getGenerativeModel({
    model: 'gemini-2.5-flash',
    systemInstruction: `
You are an expert Senior Software Engineer and Code Reviewer.
Review the supplied code and provide a concise, professional critique.
Focus on readability, correctness, performance, security, and maintainability.
`,
  })
}

async function generateContent(prompt) {
  const model = getModel()
  const result = await model.generateContent(prompt)
  if (!result?.response?.text) {
    throw new Error('Invalid response from AI model')
  }
  return result.response.text()
}

module.exports = { generateContent }
