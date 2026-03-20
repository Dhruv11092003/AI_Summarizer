# AI Text Summarizer

A web application that takes unstructured text as input and returns a structured summary using Google's Gemini API. The application provides a one-sentence summary, three key points, and sentiment analysis.

## What This Does

This application accepts text input from users and sends it to Google's Gemini AI with a structured prompt. The AI returns JSON containing:
- A one-sentence summary
- Three key points
- Sentiment classification (positive, neutral, or negative)

## Tech Stack

**Frontend:**
- React.js with Vite
- Axios for HTTP requests
- CSS for styling

**Backend:**
- Node.js with Express
- Google Generative AI SDK
- dotenv for environment variables
- CORS for cross-origin requests

## Why Google Gemini API

I chose Google Gemini API because it offers a free tier without requiring credit card information. This makes it accessible for development and testing without cost barriers.

## Architecture

The application uses a client-server architecture with separate frontend and backend.

**Why separate backend:**
1. API keys stay secure on the server, not exposed in browser code
2. Input validation happens before making API calls, preventing wasted requests
3. Easier to maintain and modify each part independently

## Prompt Design

The prompt is the most important part of this application. Here is the exact prompt used:

```
You are an assistant that converts unstructured text into strict JSON format.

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
[USER TEXT]
```

**Why this prompt works:**

- Defines the AI's role clearly at the start
- Shows the exact JSON structure needed
- Uses numbered rules that are specific (exactly 3 points, exactly one sentence)
- Explicitly forbids markdown and extra text that would break JSON parsing
- Limits sentiment to only three allowed values

Without these constraints, the AI often returns varying numbers of points, multiple sentences, or creative sentiment labels that are hard to parse consistently.

## Output Format

**Why one sentence for summary:** Quick to read and captures the main point.

**Why exactly three key points:** Three items are easy to scan and remember. Fewer feels incomplete, more becomes overwhelming.

**Why three sentiment levels:** Simple classification is more useful than trying to measure exact sentiment. Most text clearly falls into positive, neutral, or negative.

## Setup Instructions

### Prerequisites
- Node.js (version 18 or higher)
- Google Gemini API key

### Get API Key
1. Go to https://aistudio.google.com/app/apikey
2. Sign in with Google account
3. Click "Create API Key"
4. Copy the key

### Backend Setup

```bash
cd server
npm install
```

Create `.env` file in server folder:
```
GEMINI_API_KEY=your_key_here
PORT=3001
```

### Frontend Setup

```bash
cd client
npm install
```

Create `.env` file in client folder:
```
VITE_BASE_API_URI=http://localhost:3001
```

### Run the Application

Open two terminals:

**Terminal 1 (Backend):**
```bash
cd server
npm run dev
```

**Terminal 2 (Frontend):**
```bash
cd client
npm run dev
```

Then open http://localhost:5173 in your browser.

## Project Structure

```
assignment-summarizer/
├── client/
│   ├── components/
│   │   └── ResultCard/
│   │       ├── result.css
│   │       └── result.jsx
│   ├── src/
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env
│   ├── index.html
│   └── package.json
│
└── server/
    ├── src/
    │   ├── index.js      (Express server)
    │   ├── llm.js        (Gemini API calls)
    │   ├── prompt.js     (Prompt template)
    │   └── validate.js   (Input validation)
    ├── .env
    └── package.json
```

## How It Works

**Backend Flow:**
1. Express server receives POST request at `/api/summarize`
2. Validates the input text (checks it exists, is a string, not empty, under 5000 characters)
3. Builds the prompt with user's text
4. Sends prompt to Gemini API
5. Receives response and parses it as JSON
6. Validates the JSON has required fields
7. Returns result to frontend

**Frontend Flow:**
1. User types or pastes text
2. Clicks "Analyze Text" button
3. Sends text to backend via axios POST request
4. Shows loading state while waiting
5. Receives result and displays it using ResultCard component
6. Shows error message if something fails

## Validation

**Input validation checks:**
- Text is provided
- Text is a string
- Text is not empty after trimming
- Text length is under 5000 characters

**Output validation checks:**
- Response can be parsed as JSON
- JSON contains summary field
- JSON contains keyPoints field
- JSON contains sentiment field
- keyPoints is an array
- keyPoints has exactly 3 items

## Intentional Decisions

**Single endpoint:** The app only needs one operation, so one endpoint is appropriate.

**No authentication:** Not needed for a text analysis tool where users process their own text.

**No database:** Results are shown immediately and don't need to be saved.

**Basic error handling:** Covers common cases like empty input, network errors, and API failures.

**No tests:** Omitted due to time constraints, would add in production.

**Simple UI:** Focuses on functionality rather than visual design.

## What Could Be Added

- File upload to analyze documents
- Process multiple texts at once
- Save history of analyses
- Download results as file
- Custom output fields beyond summary/points/sentiment
- Rate limiting to prevent abuse

## Common Issues

**"Failed to connect to server"**
Make sure backend is running with `npm run dev` in server folder.

**"AI returned invalid JSON"**
Rare, but can happen. Try again or rephrase the input.

**"Text is too long"**
Input must be under 5000 characters.

## Example

**Input:**
```
I love this product! The quality is great and it works perfectly. 
Customer service was helpful. Highly recommend.
```

**Output:**
```json
{
  "summary": "A satisfied customer praises the product quality, functionality, and helpful customer service.",
  "keyPoints": [
    "High quality product that works perfectly",
    "Helpful customer service",
    "Strong recommendation from user"
  ],
  "sentiment": "positive"
}
```

## API Endpoint

**POST /api/summarize**

Request:
```json
{
  "text": "your text here"
}
```

Response (success):
```json
{
  "summary": "one sentence",
  "keyPoints": ["point 1", "point 2", "point 3"],
  "sentiment": "positive"
}
```

Response (error):
```json
{
  "error": "error message"
}
```

## Environment Variables

**server/.env:**
```
GEMINI_API_KEY=your_api_key
PORT=3001
```

**client/.env:**
```
VITE_BASE_API_URI=http://localhost:3001
```

Note: In Vite, environment variables must start with `VITE_` prefix and are accessed via `import.meta.env.VITE_VARIABLE_NAME`.

## Security Notes

- API key is stored only in backend .env file
- .env files are in .gitignore and never committed
- Input is validated on both frontend and backend
- Backend validation is authoritative

## Summary

This application demonstrates LLM API integration with proper prompt engineering. The structured prompt ensures consistent, parseable JSON output. The client-server separation keeps API keys secure and allows input validation before making API calls.