import { useEffect, useState } from 'react';

export default function ConfidenceScore({ 
  score, 
  verdict, 
  reasoning, 
  finalShare, 
  initialShare,
  competitorAction,
  competitorMagnitude
}) {
  const [displayScore, setDisplayScore] = useState(0);
  
  useEffect(() => {
    let current = 0;
    const increment = score / 30;
    const timer = setInterval(() => {
      current += increment;
      if (current >= score) {
        setDisplayScore(score);
        clearInterval(timer);
      } else {
        setDisplayScore(Math.floor(current));
      }
    }, 33);
    
    return () => clearInterval(timer);
  }, [score]);

  const getScoreColor = () => {
    if (displayScore >= 60) return '#22c55e';
    if (displayScore >= 40) return '#eab308';
    return '#ef4444';
  };

  const getVerdictColor = () => {
    if (verdict === 'Success') return '#22c55e';
    if (verdict === 'Risky Move') return '#eab308';
    return '#ef4444';
  };

  const shareChange = finalShare - initialShare;
  const shareChangeText = shareChange >= 0 ? `+${shareChange.toFixed(1)}%` : `${shareChange.toFixed(1)}%`;

  const getActionLabel = () => {
    if (competitorAction === 'price_cut') {
      return `Price Cut (${(competitorMagnitude * 100).toFixed(0)}%)`;
    }
    if (competitorAction === 'launch_campaign') {
      return 'Marketing Campaign';
    }
    return 'No Response';
  };

  return (
    <div className="results-container">
      <div className="results-card">
        <div className="score-section">
          <div className="score-label">Confidence Score</div>
          <div 
            className="score-value" 
            style={{ color: getScoreColor() }}
          >
            {displayScore}%
          </div>
        </div>
        
        <div className="verdict-section">
          <span 
            className="verdict-badge"
            style={{ backgroundColor: getVerdictColor() }}
          >
            {verdict}
          </span>
        </div>

        <div className="details-section">
          <div className="detail-row">
            <span className="detail-label">Competitor Response:</span>
            <span className="detail-value">{getActionLabel()}</span>
          </div>
          
          <div className="reasoning-box">
            <p>"{reasoning}"</p>
          </div>
          
          <div className="detail-row final-share">
            <span className="detail-label">Final Market Share:</span>
            <span className="detail-value">
              {finalShare.toFixed(1)}% 
              <span 
                className="share-change"
                style={{ color: shareChange >= 0 ? '#22c55e' : '#ef4444' }}
              >
                ({shareChangeText})
              </span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
