import React, { useState, useEffect } from 'react';
import { GameEngine } from '../utils/GameEngine';

const StoryMode = ({ gameState, setGameState, gameEngine }) => {
  const [currentEvent, setCurrentEvent] = useState(null);
  const [showChoices, setShowChoices] = useState(false);
  const [eventHistory, setEventHistory] = useState([]);
  const [socialEvent, setSocialEvent] = useState(null);

  useEffect(() => {
    // Trigger story events based on game progression
    const eventTimer = setInterval(() => {
      if (!currentEvent && Math.random() > 0.7) {
        const event = gameEngine.getRandomStoryEvent(gameState);
        if (event) {
          setCurrentEvent(event);
          setShowChoices(true);
        }
      }
      
      // Random social events
      if (!socialEvent && Math.random() > 0.85) {
        const event = gameEngine.getRandomSocialEvent();
        setSocialEvent(event);
        
        // Auto-apply social event after showing it
        setTimeout(() => {
          applyEffect(event.effect);
          setSocialEvent(null);
        }, 3000);
      }
    }, 8000);

    return () => clearInterval(eventTimer);
  }, [currentEvent, socialEvent, gameState, gameEngine]);

  const handleChoice = (choice) => {
    applyEffect(choice.effect);
    setEventHistory(prev => [...prev, {
      event: currentEvent,
      choice: choice.text,
      timestamp: Date.now()
    }]);
    setCurrentEvent(null);
    setShowChoices(false);
  };

  const applyEffect = (effect) => {
    setGameState(prev => ({
      ...prev,
      followers: Math.max(0, prev.followers + (effect.followers || 0)),
      mentalHealth: Math.max(0, Math.min(100, prev.mentalHealth + (effect.mentalHealth || 0))),
      authenticity: Math.max(0, Math.min(100, prev.authenticity + (effect.authenticity || 0)))
    }));
  };

  const dismissSocialEvent = () => {
    setSocialEvent(null);
  };

  if (socialEvent) {
    return (
      <div className="story-overlay">
        <div className="social-event-card">
          <div className="event-header">
            <h3>📱 Social Media Update</h3>
            <button className="close-btn" onClick={dismissSocialEvent}>×</button>
          </div>
          <p>{socialEvent.message}</p>
          <div className="effect-preview">
            {socialEvent.effect.followers && (
              <span className={socialEvent.effect.followers > 0 ? 'positive' : 'negative'}>
                {socialEvent.effect.followers > 0 ? '+' : ''}{socialEvent.effect.followers.toLocaleString()} followers
              </span>
            )}
            {socialEvent.effect.mentalHealth && (
              <span className={socialEvent.effect.mentalHealth > 0 ? 'positive' : 'negative'}>
                {socialEvent.effect.mentalHealth > 0 ? '+' : ''}{socialEvent.effect.mentalHealth}% mental health
              </span>
            )}
            {socialEvent.effect.authenticity && (
              <span className={socialEvent.effect.authenticity > 0 ? 'positive' : 'negative'}>
                {socialEvent.effect.authenticity > 0 ? '+' : ''}{socialEvent.effect.authenticity}% authenticity
              </span>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (currentEvent && showChoices) {
    return (
      <div className="story-overlay">
        <div className="story-event-card">
          <div className="event-header">
            <h3>{currentEvent.title}</h3>
          </div>
          <p className="event-description">{currentEvent.description}</p>
          
          <div className="choices-container">
            {currentEvent.choices.map((choice, index) => (
              <button
                key={index}
                className="choice-button"
                onClick={() => handleChoice(choice)}
              >
                <div className="choice-text">{choice.text}</div>
                <div className="choice-effects">
                  {choice.effect.followers && (
                    <span className={choice.effect.followers > 0 ? 'positive' : 'negative'}>
                      {choice.effect.followers > 0 ? '+' : ''}{choice.effect.followers.toLocaleString()} followers
                    </span>
                  )}
                  {choice.effect.mentalHealth && (
                    <span className={choice.effect.mentalHealth > 0 ? 'positive' : 'negative'}>
                      {choice.effect.mentalHealth > 0 ? '+' : ''}{choice.effect.mentalHealth}% mental health
                    </span>
                  )}
                  {choice.effect.authenticity && (
                    <span className={choice.effect.authenticity > 0 ? 'positive' : 'negative'}>
                      {choice.effect.authenticity > 0 ? '+' : ''}{choice.effect.authenticity}% authenticity
                    </span>
                  )}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return null;
};

export default StoryMode;