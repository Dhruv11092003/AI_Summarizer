import './result.css';

function ResultCard({ summary, keyPoints, sentiment }) {
  const getSentimentClass = () => {
    if (sentiment === 'positive') return 'sentiment-positive';
    if (sentiment === 'negative') return 'sentiment-negative';
    return 'sentiment-neutral';
  };

  return (
    <div className="result-card">
      <div className="section">
        <h3 className="section-title">Summary</h3>
        <p className="summary-text">{summary}</p>
      </div>

      <div className="section">
        <h3 className="section-title"> Key Points</h3>
        <ul className="key-points-list">
          {keyPoints.map((point, index) => (
            <li key={index} className="key-point-item">
              {point}
            </li>
          ))}
        </ul>
      </div>

      <div className="section">
        <h3 className="section-title">Sentiment</h3>
        <span className={`sentiment-badge ${getSentimentClass()}`}>
          {sentiment}
        </span>
      </div>
    </div>
  );
}

export default ResultCard;