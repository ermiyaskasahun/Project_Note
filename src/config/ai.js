/**
 * AI config — switch provider with AI_PROVIDER=openai or gemini in .env.
 */
require("dotenv").config();

module.exports = {
  provider: (process.env.AI_PROVIDER || "gemini").toLowerCase(),
  openaiApiKey: process.env.OPENAI_API_KEY,
  openaiModel: process.env.OPENAI_MODEL || "gpt-4o-mini",
  geminiApiKey: process.env.GEMINI_API_KEY,
  geminiModel: process.env.GEMINI_MODEL || "gemini-3.6-flash",
  maxContentLength: Number(process.env.AI_MAX_CONTENT_LENGTH) || 2000,
};
