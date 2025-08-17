import React from 'react';

const GameUI = ({ gameState, faceData, gameMode }) => {
  const { followers, mentalHealth, authenticity } = gameState;
  
  const formatFollowers = (count) => {
    if (count >= 1000000) {
      return `${(count / 1000000).toFixed(1)}M`;
    } else if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}K`;
    }
    return count.toString();
  };

  const getFollowerProgress = () => {
    const target = 10000000; // 10M goal
    return Math.min((followers / target) * 100, 100);
  };

  const events = [
    "A brand wants to sponsor your next post! React authentically to seal the deal.",
    "Drama alert! Another influencer is calling you out. How do you respond?",
    "Your fans are asking about your mental health. Time to be real or fake it?",
    "Trending challenge alert! Everyone's watching your reaction.",
    "Paparazzi caught you off-guard. Your genuine reaction could make or break you."
  ];

  const currentEvent = events[Math.floor(Math.random() * events.length)];

  return (
    <div className="game-ui">
      <div className="live-indicator">
        <div className="live-dot"></div>
        LIVE
      </div>
      
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{formatFollowers(followers)}</div>
          <div className="stat-label">Followers</div>
          <div className="progress-bar">
            <div 
              className="progress-fill followers" 
              style={{ width: `${getFollowerProgress()}%` }}
            ></div>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-value">{mentalHealth}%</div>
          <div className="stat-label">Mental Health</div>
          <div className="progress-bar">
            <div 
              className="progress-fill mental-health" 
              style={{ width: `${mentalHealth}%` }}
            ></div>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-value">{authenticity}%</div>
          <div className="stat-label">Authenticity</div>
          <div className="progress-bar">
            <div 
              className="progress-fill authenticity" 
              style={{ width: `${authenticity}%` }}
            ></div>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-value">{(faceData.confidence * 100).toFixed(0)}%</div>
          <div className="stat-label">Expression Confidence</div>
          <div className="progress-bar">
            <div 
              className="progress-fill authenticity" 
              style={{ width: `${faceData.confidence * 100}%` }}
            ></div>
          </div>
        </div>
      </div>

      <div className="event-card">
        <div className="event-title">🎬 Current Situation</div>
        <p>{currentEvent}</p>
      </div>

      <div className="tips">
        <h3>💡 Pro Tips</h3>
        <ul>
          <li><strong>Smile:</strong> Charms audience but fake smiles hurt authenticity</li>
          <li><strong>Eyebrow raise:</strong> Shows sass, slight mental health cost</li>
          <li><strong>Wink:</strong> Flirty influencer move, reduces authenticity</li>
          <li><strong>Frown:</strong> Loses followers but gains authenticity points</li>
          <li><strong>Balance is key:</strong> Fame vs mental health vs staying true</li>
        </ul>
      </div>
    </div>
  );
};

export default GameUI;