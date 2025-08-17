import React, { useState } from 'react';

const AIInfluencers = ({ aiInfluencers, playerState }) => {
  const [selectedInfluencer, setSelectedInfluencer] = useState(null);
  const [vsMode, setVsMode] = useState(false);
  const [battleResult, setBattleResult] = useState(null);

  const formatFollowers = (count) => {
    if (count >= 1000000) {
      return `${(count / 1000000).toFixed(1)}M`;
    } else if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}K`;
    }
    return count.toString();
  };

  const startBattle = (influencer) => {
    setSelectedInfluencer(influencer);
    setVsMode(true);
    
    const playerScore = (playerState.followers / 1000000) + 
                       (playerState.authenticity / 100) + 
                       (playerState.mentalHealth / 100);
    
    const aiScore = (influencer.followers / 1000000) + 
                   (influencer.authenticity / 100) + 
                   (influencer.mentalHealth / 100);
    
    const playerWins = playerScore > aiScore;
    
    setTimeout(() => {
      setBattleResult({
        winner: playerWins ? 'player' : 'ai',
        playerScore: playerScore.toFixed(1),
        aiScore: aiScore.toFixed(1)
      });
    }, 2000);
  };

  const closeBattle = () => {
    setVsMode(false);
    setSelectedInfluencer(null);
    setBattleResult(null);
  };

  if (vsMode && selectedInfluencer) {
    return (
      <div className="vs-mode-overlay">
        <div className="vs-battle-card">
          <div className="battle-header">
            <h2>🥊 Influencer Battle</h2>
            <button className="close-btn" onClick={closeBattle}>×</button>
          </div>
          
          <div className="battle-arena">
            <div className="fighter player-fighter">
              <div className="fighter-avatar">👤</div>
              <h3>You</h3>
              <div className="fighter-stats">
                <div>Followers: {formatFollowers(playerState.followers)}</div>
                <div>Authenticity: {playerState.authenticity}%</div>
                <div>Mental Health: {playerState.mentalHealth}%</div>
              </div>
            </div>
            
            <div className="vs-divider">
              <div className="vs-text">VS</div>
              {!battleResult && <div className="battle-loading">⚡</div>}
            </div>
            
            <div className="fighter ai-fighter">
              <div className="fighter-avatar">{selectedInfluencer.avatar}</div>
              <h3>{selectedInfluencer.name}</h3>
              <div className="fighter-stats">
                <div>Followers: {formatFollowers(selectedInfluencer.followers)}</div>
                <div>Authenticity: {selectedInfluencer.authenticity}%</div>
                <div>Mental Health: {selectedInfluencer.mentalHealth}%</div>
              </div>
            </div>
          </div>
          
          {battleResult && (
            <div className="battle-result">
              <h3 className={battleResult.winner === 'player' ? 'victory' : 'defeat'}>
                {battleResult.winner === 'player' ? '🏆 Victory!' : '💔 Defeat!'}
              </h3>
              <p>Score: You {battleResult.playerScore} vs {selectedInfluencer.name} {battleResult.aiScore}</p>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="ai-influencers">
      <h3>🤖 Rival Influencers</h3>
      <div className="influencers-grid">
        {aiInfluencers.map(influencer => (
          <div key={influencer.id} className="influencer-card">
            <div className="influencer-header">
              <span className="influencer-avatar">{influencer.avatar}</span>
              <div>
                <h4>{influencer.name}</h4>
                <p className="followers">{formatFollowers(influencer.followers)} followers</p>
              </div>
            </div>
            <p className="personality">{influencer.personality}</p>
            <button 
              className="battle-btn"
              onClick={() => startBattle(influencer)}
            >
              Challenge 🥊
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AIInfluencers;