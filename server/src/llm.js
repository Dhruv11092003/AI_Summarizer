// const OpenAI = require('openai');  #USE THIS TO SWITCH TO OPEN AI APIs
const { GoogleGenerativeAI } = require("@google/generative-ai");
require("dotenv").config();
const { buildPrompt } = require("./prompt");

// const openai = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY    #USE THIS TO SWITCH TO OPEN AI APIs
// });

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);    //used gemini because of free tier access

async function summarizeText(text) {
  try {
    const prompt = buildPrompt(text);

    const model = genAI.getGenerativeModel({ model: "gemini-3-flash-preview" });
    const result = await model.generateContent(prompt);
    const response = await result.response;
    // console.log(response.candidates[0].content.parts[0].text)
    const aiResponse = response.candidates[0].content.parts[0].text;

    let parsedResult;
    try {
      parsedResult = JSON.parse(aiResponse);
    } catch (parseError) {
      throw new Error("AI returned invalid JSON. Please try again.");
    }

    if (
      !parsedResult.summary ||
      !parsedResult.keyPoints ||
      !parsedResult.sentiment
    ) {
      throw new Error("AI response is missing required fields");
    }

    if (!Array.isArray(parsedResult.keyPoints)) {
      throw new Error("Key points should be an array");
    }

    if (parsedResult.keyPoints.length !== 3) {
      throw new Error("Expected exactly 3 key points");
    }

    return parsedResult;
  } catch (error) {
    console.error("LLM Error:", error.message);
    throw new Error(`Failed to get summary from AI: ${error.message}`);
  }
}

module.exports = { summarizeText };
