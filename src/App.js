import React, { useState, useEffect } from 'react';
import FaceTracker from './components/FaceTracker';
import GameUI from './components/GameUI';
import StoryMode from './components/StoryMode';
import AIInfluencers from './components/AIInfluencers';
import { GameEngine } from './utils/GameEngine';
import './App.css';

function App() {
  const [gameEngine] = useState(() => new GameEngine());
  const [gameState, setGameState] = useState({
    followers: 1000,
    mentalHealth: 100,
    authenticity: 50,
    currentEvent: null,
    isLive: true,
    gamePhase: 'rising'
  });

  const [faceData, setFaceData] = useState({
    isSmiling: false,
    eyebrowRaised: false,
    isWinking: false,
    isFrowning: false,
    confidence: 0
  });

  const [gameMode, setGameMode] = useState('story'); // story, freeplay, vs
  const [gameEnded, setGameEnded] = useState(false);
  const [endingResult, setEndingResult] = useState(null);

  useEffect(() => {
    // Update AI influencers periodically
    const aiUpdateTimer = setInterval(() => {
      gameEngine.updateAIInfluencers(gameState);
    }, 15000);

    // Check win conditions - only check if game hasn't ended yet
    if (!gameEnded) {
      const winCheck = gameEngine.checkWinConditions(gameState);
      if (winCheck.ending && winCheck.message) {
        setGameEnded(true);
        setEndingResult(winCheck);
      }
    }

    // Update game phase
    const newPhase = gameEngine.calculateGamePhase(gameState);
    if (newPhase !== gameState.gamePhase) {
      setGameState(prev => ({ ...prev, gamePhase: newPhase }));
    }

    return () => clearInterval(aiUpdateTimer);
  }, [gameState, gameEngine, gameEnded]);

  const handleFaceUpdate = (newFaceData) => {
    setFaceData(newFaceData);
  };

  const handleReaction = (reactionType) => {
    if (gameEnded) return;
    
    setGameState(prev => {
      const newState = { ...prev };
      
      // Enhanced reaction system with authenticity detection
      switch(reactionType) {
        case 'smile':
          const smileBonus = Math.floor(Math.random() * 50) + 10;
          newState.followers += smileBonus;
          // Fake smile penalty based on confidence
          if (faceData.confidence < 0.6) {
            newState.authenticity -= 3;
            newState.mentalHealth -= 1;
          } else {
            newState.authenticity += 1;
            newState.mentalHealth += 1;
          }
          break;
        case 'eyebrow':
          newState.followers += Math.floor(Math.random() * 30) + 5;
          newState.mentalHealth -= 1;
          newState.authenticity += 1; // Sass is authentic
          break;
        case 'wink':
          newState.followers += Math.floor(Math.random() * 40) + 15;
          newState.authenticity -= 2; // Performative
          newState.mentalHealth -= 1;
          break;
        case 'frown':
          newState.followers -= Math.floor(Math.random() * 20);
          newState.authenticity += 3; // Showing real emotions
          newState.mentalHealth -= 2;
          break;
      }
      
      // Clamp values
      newState.followers = Math.max(0, newState.followers);
      newState.mentalHealth = Math.max(0, Math.min(100, newState.mentalHealth));
      newState.authenticity = Math.max(0, Math.min(100, newState.authenticity));
      
      return newState;
    });
  };

  const resetGame = () => {
    setGameState({
      followers: 1000,
      mentalHealth: 100,
      authenticity: 50,
      currentEvent: null,
      isLive: true,
      gamePhase: 'rising'
    });
    setGameEnded(false);
    setEndingResult(null);
  };

  if (gameEnded && endingResult) {
    return (
      <div className="App">
        <div className="game-over-screen">
          <h1>🎭 Game Over</h1>
          <div className="ending-card">
            <h2>{endingResult.message}</h2>
            <div className="final-stats">
              <div className="final-stat">
                <span>Final Followers:</span>
                <span>{gameState.followers.toLocaleString()}</span>
              </div>
              <div className="final-stat">
                <span>Mental Health:</span>
                <span>{gameState.mentalHealth}%</span>
              </div>
              <div className="final-stat">
                <span>Authenticity:</span>
                <span>{gameState.authenticity}%</span>
              </div>
            </div>
            <button className="restart-btn" onClick={resetGame}>
              🔄 Play Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="App">
      <header className="App-header">
        <h1>🎭 Face of Fame</h1>
        <p>{gameEngine.getPhaseDescription(gameState.gamePhase)}</p>
        
        <div className="game-mode-selector">
          <button 
            className={gameMode === 'story' ? 'active' : ''}
            onClick={() => setGameMode('story')}
          >
            📖 Story Mode
          </button>
          <button 
            className={gameMode === 'freeplay' ? 'active' : ''}
            onClick={() => setGameMode('freeplay')}
          >
            🎮 Free Play
          </button>
          <button 
            className={gameMode === 'vs' ? 'active' : ''}
            onClick={() => setGameMode('vs')}
          >
            🥊 VS Mode
          </button>
        </div>
      </header>
      
      <div className="game-container">
        <div className="left-panel">
          <FaceTracker onFaceUpdate={handleFaceUpdate} onReaction={handleReaction} />
          {gameMode === 'vs' && (
            <AIInfluencers 
              aiInfluencers={gameEngine.aiInfluencers} 
              playerState={gameState} 
            />
          )}
        </div>
        
        <div className="right-panel">
          <GameUI gameState={gameState} faceData={faceData} gameMode={gameMode} />
        </div>
      </div>
      
      {gameMode === 'story' && (
        <StoryMode 
          gameState={gameState} 
          setGameState={setGameState}
          gameEngine={gameEngine}
        />
      )}
    </div>
  );
}

export default App;