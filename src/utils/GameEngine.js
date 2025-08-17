// Story events and game logic
export const STORY_EVENTS = {
  BRAND_DEAL: {
    id: 'brand_deal',
    title: '💰 Brand Deal Opportunity',
    description: 'MegaCorp wants you to promote their new energy drink. The contract is worth 50K followers, but some fans might see you as a sellout.',
    choices: [
      { text: 'Take the deal', effect: { followers: 50000, authenticity: -15, mentalHealth: 5 } },
      { text: 'Decline politely', effect: { followers: -5000, authenticity: 10, mentalHealth: 3 } },
      { text: 'Negotiate terms', effect: { followers: 25000, authenticity: -5, mentalHealth: -2 } }
    ]
  },
  DRAMA_CALLOUT: {
    id: 'drama_callout',
    title: '🔥 Drama Alert',
    description: '@FakeInfluencer just posted a video calling you fake and claiming you bought followers. The internet is watching your response.',
    choices: [
      { text: 'Clap back hard', effect: { followers: 30000, authenticity: -10, mentalHealth: -15 } },
      { text: 'Stay classy', effect: { followers: 10000, authenticity: 15, mentalHealth: 5 } },
      { text: 'Ignore completely', effect: { followers: -20000, authenticity: 5, mentalHealth: 10 } }
    ]
  },
  MENTAL_HEALTH: {
    id: 'mental_health',
    title: '💙 Mental Health Check',
    description: 'Your fans noticed you seem stressed lately. They\'re asking if you\'re okay. This is a chance to be vulnerable.',
    choices: [
      { text: 'Open up honestly', effect: { followers: 15000, authenticity: 25, mentalHealth: 15 } },
      { text: 'Deflect with humor', effect: { followers: 5000, authenticity: -5, mentalHealth: -5 } },
      { text: 'Fake being fine', effect: { followers: -10000, authenticity: -20, mentalHealth: -10 } }
    ]
  },
  VIRAL_CHALLENGE: {
    id: 'viral_challenge',
    title: '🚀 Viral Challenge',
    description: 'The #AuthenticityChallenge is trending. Influencers are sharing their biggest failures. Perfect timing to show your real side.',
    choices: [
      { text: 'Share a deep story', effect: { followers: 40000, authenticity: 20, mentalHealth: 10 } },
      { text: 'Make up something', effect: { followers: 20000, authenticity: -25, mentalHealth: -5 } },
      { text: 'Skip the trend', effect: { followers: -15000, authenticity: 0, mentalHealth: 0 } }
    ]
  },
  PAPARAZZI: {
    id: 'paparazzi',
    title: '📸 Paparazzi Moment',
    description: 'You were caught off-guard at a coffee shop looking tired and stressed. The photos are everywhere. How do you handle it?',
    choices: [
      { text: 'Own the realness', effect: { followers: 25000, authenticity: 15, mentalHealth: 8 } },
      { text: 'Blame bad lighting', effect: { followers: -5000, authenticity: -10, mentalHealth: -3 } },
      { text: 'Post revenge glam', effect: { followers: 35000, authenticity: -8, mentalHealth: -5 } }
    ]
  }
};

export const AI_INFLUENCERS = [
  {
    id: 'perfectpixie',
    name: 'Perfect Pixie',
    followers: 8500000,
    personality: 'Always positive, never shows weakness',
    avatar: '✨',
    strategy: 'fake_positivity',
    mentalHealth: 30,
    authenticity: 15
  },
  {
    id: 'realrebel',
    name: 'Real Rebel',
    followers: 6200000,
    personality: 'Raw, honest, sometimes too much',
    avatar: '🔥',
    strategy: 'brutal_honesty',
    mentalHealth: 85,
    authenticity: 95
  },
  {
    id: 'brandbot',
    name: 'Brand Bot',
    followers: 12000000,
    personality: 'Pure commercialization, sells everything',
    avatar: '💰',
    strategy: 'sell_everything',
    mentalHealth: 60,
    authenticity: 5
  },
  {
    id: 'dramaqueenx',
    name: 'Drama Queen X',
    followers: 9800000,
    personality: 'Lives for controversy and chaos',
    avatar: '👑',
    strategy: 'create_drama',
    mentalHealth: 40,
    authenticity: 30
  }
];

export const SOCIAL_EVENTS = [
  {
    type: 'fan_support',
    message: 'Your fans started a hashtag supporting your mental health journey! #StayStrongWithYou is trending.',
    effect: { followers: 15000, mentalHealth: 20, authenticity: 5 }
  },
  {
    type: 'algorithm_boost',
    message: 'The algorithm loves your recent authentic content! Your reach has increased significantly.',
    effect: { followers: 25000, authenticity: 0, mentalHealth: 5 }
  },
  {
    type: 'competitor_drama',
    message: 'Another influencer got caught in a major scandal. Some of their followers are coming to you.',
    effect: { followers: 30000, authenticity: 0, mentalHealth: -5 }
  },
  {
    type: 'brand_blacklist',
    message: 'A major brand publicly said they won\'t work with "inauthentic" influencers. Ouch.',
    effect: { followers: -10000, authenticity: 0, mentalHealth: -10 }
  },
  {
    type: 'mental_health_awareness',
    message: 'Mental Health Awareness Week! Your honest posts about struggles are resonating.',
    effect: { followers: 20000, authenticity: 15, mentalHealth: 10 }
  },
  {
    type: 'cancel_attempt',
    message: 'Someone tried to cancel you over an old post, but your fans defended you. Community matters!',
    effect: { followers: 5000, authenticity: 10, mentalHealth: -15 }
  }
];

export class GameEngine {
  constructor() {
    this.currentStoryEvent = null;
    this.aiInfluencers = [...AI_INFLUENCERS];
    this.eventHistory = [];
    this.gamePhase = 'rising'; // rising, peak, decline, comeback
  }

  getRandomStoryEvent(gameState) {
    const events = Object.values(STORY_EVENTS);
    const availableEvents = events.filter(event => 
      !this.eventHistory.includes(event.id) || this.eventHistory.length > 10
    );
    
    if (availableEvents.length === 0) return null;
    
    const event = availableEvents[Math.floor(Math.random() * availableEvents.length)];
    this.eventHistory.push(event.id);
    
    if (this.eventHistory.length > 15) {
      this.eventHistory = this.eventHistory.slice(-10);
    }
    
    return event;
  }

  getRandomSocialEvent() {
    return SOCIAL_EVENTS[Math.floor(Math.random() * SOCIAL_EVENTS.length)];
  }

  updateAIInfluencers(playerState) {
    this.aiInfluencers.forEach(ai => {
      // AI influencers react to player's success
      const playerThreat = playerState.followers / 10000000; // 0-1 scale
      
      switch(ai.strategy) {
        case 'fake_positivity':
          ai.followers += Math.floor(Math.random() * 10000) + 5000;
          if (playerThreat > 0.8) ai.followers += 20000; // Panic mode
          break;
        case 'brutal_honesty':
          ai.followers += Math.floor(Math.random() * 8000) + 3000;
          if (playerState.authenticity < 30) ai.followers += 15000; // Benefits from player being fake
          break;
        case 'sell_everything':
          ai.followers += Math.floor(Math.random() * 15000) + 8000;
          if (playerState.authenticity > 70) ai.followers -= 5000; // Loses to authentic players
          break;
        case 'create_drama':
          ai.followers += Math.floor(Math.random() * 12000) + 6000;
          if (Math.random() > 0.9) ai.followers -= 50000; // Sometimes drama backfires
          break;
      }
      
      // Keep AI followers realistic
      ai.followers = Math.max(1000000, Math.min(15000000, ai.followers));
    });
  }

  calculateGamePhase(gameState) {
    const { followers, mentalHealth, authenticity } = gameState;
    
    if (followers < 100000) return 'rising';
    if (followers > 5000000 && mentalHealth > 60) return 'peak';
    if (mentalHealth < 30 || authenticity < 20) return 'decline';
    if (followers > 8000000) return 'superstar';
    
    return 'established';
  }

  getPhaseDescription(phase) {
    const descriptions = {
      rising: 'You\'re climbing the ladder of fame. Every decision matters.',
      established: 'You\'ve made it, but staying relevant is the real challenge.',
      peak: 'You\'re at the top of your game. Can you maintain this success?',
      decline: 'The pressure is getting to you. Time for a comeback?',
      superstar: 'You\'ve transcended social media. You\'re a cultural icon.',
      comeback: 'Rising from the ashes. Your authenticity is your strength.'
    };
    
    return descriptions[phase] || descriptions.rising;
  }

  checkWinConditions(gameState) {
    const { followers, mentalHealth, authenticity } = gameState;
    
    // Only trigger endings for extreme conditions to avoid constant game over
    if (followers >= 10000000 && mentalHealth >= 70 && authenticity >= 70) {
      return { won: true, ending: 'perfect', message: '🏆 Perfect Ending: You reached 10M followers while staying authentic and mentally healthy!' };
    }
    
    if (followers >= 10000000 && authenticity < 20) {
      return { won: true, ending: 'sellout', message: '💰 Sellout Ending: You got the followers, but at what cost to your soul?' };
    }
    
    if (followers >= 10000000) {
      return { won: true, ending: 'famous', message: '⭐ Fame Ending: You made it to 10M! But the journey took its toll.' };
    }
    
    // Only end game for very extreme conditions
    if (mentalHealth <= 5) {
      return { won: false, ending: 'burnout', message: '😔 Burnout Ending: The pressure was too much. Time to step away and heal.' };
    }
    
    if (followers <= 10) {
      return { won: false, ending: 'cancelled', message: '❌ Cancelled Ending: You lost everything. Maybe authenticity will help you rebuild?' };
    }
    
    // Continue playing - no ending yet
    return { won: false, ending: null, message: null };
  }
}