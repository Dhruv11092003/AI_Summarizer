function buildPrompt(userText) {
  const prompt = `You are an assistant that converts unstructured text into strict JSON format.

Your job: Analyze the text below and return ONLY valid JSON with this exact structure:

{
  "summary": "one sentence summarizing the main point",
  "keyPoints": ["first key point", "second key point", "third key point"],
  "sentiment": "positive OR neutral OR negative"
}

STRICT RULES YOU MUST FOLLOW:
1. summary must be EXACTLY one sentence - no more, no less
2. keyPoints must contain EXACTLY 3 bullet-style points
3. sentiment must be ONLY one of these three words: "positive" or "neutral" or "negative"
4. Return ONLY the JSON - no markdown, no backticks, no explanations
5. Do not add any extra keys to the JSON

Text to analyze:
${userText}`;

  return prompt;
}

module.exports = { buildPrompt };