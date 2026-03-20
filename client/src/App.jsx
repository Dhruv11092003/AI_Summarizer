import { useState } from 'react';
import axios from 'axios';
import ResultCard from '../components/ResultCard/result';
import './App.css';

function App() {
  const [inputText, setInputText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async () => {
    setError(null);
    setResult(null);

    if (!inputText.trim()) {
      setError('Please enter some text to analyze');
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(`${import.meta.env.VITE_BASE_API_URI}/api/summarize`, {
        text: inputText
      });

      setResult(response.data);
    } catch (err) {
      if (err.response && err.response.data && err.response.data.error) {
        setError(err.response.data.error);
      } else {
        setError('Failed to connect to server. Make sure backend is running.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app-container">
      <h1 className="app-title">AI Text Summarizer</h1>

      <p className="app-description">
        Paste any text below and get an AI-powered summary, key points, and sentiment analysis
      </p>

      <textarea
        className="text-input"
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        placeholder="Paste your text here... (e.g., product reviews, articles, emails)"
        rows={10}
      />

      <button
        className="submit-button"
        onClick={handleSubmit}
        disabled={loading}
      >
        {loading ? 'Analyzing...' : 'Analyze Text'}
      </button>

      {loading && (
        <p className="loading-message">
          Processing your text with AI...
        </p>
      )}

      {error && (
        <div className="error-container">
          {error}
        </div>
      )}

      {result && (
        <ResultCard
          summary={result.summary}
          keyPoints={result.keyPoints}
          sentiment={result.sentiment}
        />
      )}
    </div>
  );
}

export default App;