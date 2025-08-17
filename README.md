# Face of Fame 🎭

A React-based interactive game that explores the world of social media influence through real-time face tracking and AI-driven storytelling.

## 🎮 About

Face of Fame is an innovative web application that combines computer vision, artificial intelligence, and gamification to create an immersive experience about the life of a social media influencer. Players navigate the challenges of maintaining authenticity while growing their following, all through real-time facial expression tracking.

## ✨ Features

- **Real-time Face Tracking**: Uses MediaPipe and TensorFlow.js for accurate facial expression detection
- **Interactive Gameplay**: React to in-game events using facial expressions (smile, eyebrow raise, wink, frown)
- **AI Influencers**: Dynamic AI characters that compete and interact with the player
- **Story Mode**: Engaging narrative-driven gameplay with multiple endings
- **Authenticity System**: Balance between follower growth and maintaining your true self
- **Mental Health Mechanics**: Realistic portrayal of influencer lifestyle challenges

## 🚀 Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn
- Modern web browser with camera access
- Webcam for face tracking functionality

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd face-of-fame
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` and allow camera access when prompted.

## 🎯 How to Play

1. **Camera Setup**: Allow camera access to enable face tracking
2. **Choose Game Mode**: Select between Story Mode, Free Play, or VS Mode
3. **React Naturally**: Use facial expressions to respond to in-game events
4. **Balance Your Stats**: Manage followers, mental health, and authenticity
5. **Achieve Your Goals**: Reach different endings based on your choices

### Game Mechanics

- **Followers**: Your social media following (aim to grow this)
- **Mental Health**: Your psychological well-being (keep this high)
- **Authenticity**: How true you stay to yourself (important for long-term success)

### Facial Expressions

- **Smile**: Gain followers, but fake smiles reduce authenticity
- **Eyebrow Raise**: Moderate follower gain with slight mental health cost
- **Wink**: High follower gain but reduces authenticity
- **Frown**: Loses followers but increases authenticity

## 🛠️ Tech Stack

- **Frontend**: React 18.2.0
- **Face Detection**: MediaPipe Face Mesh, TensorFlow.js
- **AI Models**: Face Landmarks Detection
- **Styling**: CSS3 with custom animations
- **Build Tool**: Create React App

## 📁 Project Structure

```
face-of-fame/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── components/
│   │   ├── FaceTracker.js      # Real-time face tracking component
│   │   ├── GameUI.js           # Main game interface
│   │   ├── StoryMode.js        # Story-driven gameplay
│   │   └── AIInfluencers.js    # AI competitor system
│   ├── utils/
│   │   ├── FaceDetection.js    # Face detection utilities
│   │   └── GameEngine.js       # Core game logic
│   ├── App.js                  # Main application component
│   ├── App.css                 # Application styles
│   └── index.js                # Application entry point
├── package.json
└── README.md
```

## 🎨 Game Modes

### Story Mode
Experience a narrative-driven journey through the influencer lifestyle with branching storylines and multiple endings.

### Free Play
Practice your facial expressions and experiment with different strategies without story constraints.

### VS Mode
Compete against AI influencers in real-time challenges and events.

## 🔧 Development

### Available Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run test suite
- `npm run eject` - Eject from Create React App

### Building for Production

```bash
npm run build
npm start
```

## 🌟 Key Features Explained

### Face Tracking System
The application uses MediaPipe's Face Mesh API combined with TensorFlow.js for real-time facial landmark detection. This enables:

- Smile detection with confidence scoring
- Eyebrow position tracking
- Eye wink detection
- Frown and expression analysis

### AI Influencer System
Dynamic AI characters that:
- Compete for followers
- React to player actions
- Have their own personalities and strategies
- Update every 15 seconds

### Game Engine
Sophisticated game logic that:
- Calculates win conditions
- Manages game phases
- Balances multiple statistics
- Generates random events

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👤 Contact

**Name**: Your Name  
**Email**: your.email@example.com  
**Portfolio**: YourWebsite.com  
**GitHub**: @yourusername

## 🙏 Acknowledgments

- MediaPipe for face tracking technology
- TensorFlow.js for machine learning capabilities
- React team for the amazing framework
- All contributors and testers

---

**Note**: This game requires camera access for full functionality. Please ensure your browser supports WebRTC and camera permissions are enabled.

## 🎯 Future Enhancements

- [ ] Mobile responsiveness improvements
- [ ] Additional facial expressions
- [ ] Multiplayer mode
- [ ] Custom AI influencer creation
- [ ] Social media integration
- [ ] Advanced analytics dashboard
