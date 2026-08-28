/**
 * AI helper — summarize note text using OpenAI or Google Gemini.
 *
 * Switch provider in .env:
 *   AI_PROVIDER=openai   + OPENAI_API_KEY
 *   AI_PROVIDER=gemini   + GEMINI_API_KEY
 *
 * API keys stay on the server — never expose to frontend.
 */
const OpenAI = require("openai");
const { GoogleGenerativeAI } = require("@google/generative-ai");
const aiConfig = require("../config/ai");

const SUMMARIZE_PROMPT =
  "Summarize the following note in 2-4 clear sentences for a student. Be concise.";

function ensureConfigured() {
  if (aiConfig.provider === "gemini") {
    if (!aiConfig.geminiApiKey) {
      throw new Error("GEMINI_API_KEY is missing. Add it to .env or switch AI_PROVIDER=openai");
    }
    return;
  }

  if (!aiConfig.openaiApiKey) {
    throw new Error("OPENAI_API_KEY is missing. Add it to .env or switch AI_PROVIDER=gemini");
  }
}

async function summarizeWithOpenAI(text) {
  const client = new OpenAI({ apiKey: aiConfig.openaiApiKey });

  const response = await client.chat.completions.create({
    model: aiConfig.openaiModel,
    messages: [
      { role: "system", content: SUMMARIZE_PROMPT },
      { role: "user", content: text },
    ],
    max_tokens: 200,
  });

  return response.choices[0]?.message?.content?.trim() || "No summary generated.";
}

async function summarizeWithGemini(text) {
  const genAI = new GoogleGenerativeAI(aiConfig.geminiApiKey);
  const model = genAI.getGenerativeModel({ model: aiConfig.geminiModel });

  const result = await model.generateContent(`${SUMMARIZE_PROMPT}\n\nNote:\n${text}`);
  const response = await result.response;

  return response.text().trim() || "No summary generated.";
}

async function summarize(text) {
  ensureConfigured();

  if (aiConfig.provider === "gemini") {
    return summarizeWithGemini(text);
  }

  return summarizeWithOpenAI(text);
}

module.exports = { summarize };
