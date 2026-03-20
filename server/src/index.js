const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { validateText } = require('./validate');
const { summarizeText } = require('./llm');

const app = express();

app.use(cors());
app.use(express.json());

app.post('/api/summarize', async (req, res) => {
  const text = req.body.text;

  const validation = validateText(text);
  if (!validation.valid) {
    return res.status(400).json({
      error: validation.error
    });
  }

  try {
    const result = await summarizeText(text);
    return res.status(200).json(result);
  } catch (error) {
    console.error("Summarization error:", error.message);
    return res.status(500).json({
      error: "Failed to summarize text. Please try again."
    });
  }
});

app.get('/health', (req, res) => {
  res.json({ status: 'Server is running!' });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`API endpoint: http://localhost:${PORT}/api/summarize`);
});