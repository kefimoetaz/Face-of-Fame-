import React, { useRef, useEffect, useState } from 'react';

const FaceTracker = ({ onFaceUpdate, onReaction }) => {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const [isLoading, setIsLoading] = useState(true);
  const [cameraError, setCameraError] = useState(null);
  const [expressions, setExpressions] = useState({
    smile: false,
    eyebrow: false,
    wink: false,
    frown: false
  });

  useEffect(() => {
    let mounted = true;

    const initCamera = async () => {
      try {
        console.log('Requesting camera permission...');
        
        const constraints = {
          video: {
            width: { ideal: 640 },
            height: { ideal: 480 },
            facingMode: 'user'
          },
          audio: false
        };

        const stream = await navigator.mediaDevices.getUserMedia(constraints);
        
        if (!mounted) {
          stream.getTracks().forEach(track => track.stop());
          return;
        }

        console.log('Camera stream obtained');
        streamRef.current = stream;

        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          
          // Handle video events with multiple fallbacks
          videoRef.current.onloadedmetadata = () => {
            console.log('✅ Video metadata loaded');
            if (mounted) {
              setIsLoading(false);
              setCameraError(null);
            }
          };

          videoRef.current.oncanplay = () => {
            console.log('✅ Video can play');
            if (mounted) {
              setIsLoading(false);
              setCameraError(null);
            }
          };

          videoRef.current.onloadeddata = () => {
            console.log('✅ Video data loaded');
            if (videoRef.current && mounted) {
              videoRef.current.play().catch(err => {
                console.log('⚠️ Autoplay blocked - this is normal');
              });
            }
          };

          videoRef.current.onerror = (e) => {
            console.error('❌ Video error:', e);
            if (mounted) {
              setCameraError('Video playback error');
              setIsLoading(false);
            }
          };

          // Timeout fallback - force ready state after 3 seconds
          setTimeout(() => {
            if (mounted) {
              console.log('⏰ Timeout fallback - setting camera ready');
              setIsLoading(false);
            }
          }, 3000);
        }

      } catch (error) {
        console.error('Camera initialization failed:', error);
        if (mounted) {
          setCameraError(`Camera access denied: ${error.name}`);
          setIsLoading(false);
        }
      }
    };

    initCamera();

    return () => {
      mounted = false;
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => {
          track.stop();
          console.log('Camera track stopped');
        });
      }
    };
  }, []);

  // Manual expression trigger
  const triggerExpression = (type) => {
    console.log(`Triggering expression: ${type}`);
    
    // Light up the badge
    setExpressions(prev => ({ ...prev, [type]: true }));
    
    // Trigger the game reaction
    onReaction(type);
    
    // Send face data to parent
    onFaceUpdate({
      isSmiling: type === 'smile',
      eyebrowRaised: type === 'eyebrow', 
      isWinking: type === 'wink',
      isFrowning: type === 'frown',
      confidence: 0.9
    });

    // Turn off badge after animation
    setTimeout(() => {
      setExpressions(prev => ({ ...prev, [type]: false }));
    }, 1200);
  };

  return (
    <div className="face-tracker">
      {/* Camera Section */}
      <div className="video-container">
        {isLoading && (
          <div className="camera-placeholder">
            <div className="loading-icon">📷</div>
            <p>Starting camera...</p>
            <small>Allow camera access when prompted</small>
          </div>
        )}
        
        {cameraError && (
          <div className="camera-placeholder error">
            <div className="loading-icon">❌</div>
            <p>Camera Unavailable</p>
            <small>{cameraError}</small>
            <div style={{ marginTop: '10px', fontSize: '0.7rem' }}>
              Use manual controls below to play
            </div>
          </div>
        )}
        
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          style={{
            display: (isLoading || cameraError) ? 'none' : 'block',
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transform: 'scaleX(-1)', // Mirror effect
            borderRadius: '10px'
          }}
        />
      </div>

      {/* Expression Status Indicators */}
      <div className="expression-status">
        <div className={`status-badge ${expressions.smile ? 'active' : ''}`}>
          😊 {expressions.smile ? 'SMILING' : 'Smile'}
        </div>
        <div className={`status-badge ${expressions.eyebrow ? 'active' : ''}`}>
          🤨 {expressions.eyebrow ? 'SASSY' : 'Eyebrow'}
        </div>
        <div className={`status-badge ${expressions.wink ? 'active' : ''}`}>
          😉 {expressions.wink ? 'FLIRTING' : 'Wink'}
        </div>
        <div className={`status-badge ${expressions.frown ? 'active' : ''}`}>
          😔 {expressions.frown ? 'REAL TALK' : 'Frown'}
        </div>
      </div>

      {/* Manual Expression Controls */}
      <div className="expression-controls">
        <h4>Make Your Expression:</h4>
        <div className="control-grid">
          <button 
            className="expression-btn smile"
            onClick={() => triggerExpression('smile')}
          >
            <span className="emoji">😊</span>
            <span className="label">Charm</span>
            <span className="effect">+Followers</span>
          </button>
          
          <button 
            className="expression-btn eyebrow"
            onClick={() => triggerExpression('eyebrow')}
          >
            <span className="emoji">🤨</span>
            <span className="label">Sass</span>
            <span className="effect">+Authentic</span>
          </button>
          
          <button 
            className="expression-btn wink"
            onClick={() => triggerExpression('wink')}
          >
            <span className="emoji">😉</span>
            <span className="label">Flirt</span>
            <span className="effect">+Followers</span>
          </button>
          
          <button 
            className="expression-btn frown"
            onClick={() => triggerExpression('frown')}
          >
            <span className="emoji">😔</span>
            <span className="label">Real</span>
            <span className="effect">+Authentic</span>
          </button>
        </div>
      </div>

      <div className="camera-status">
        {cameraError ? (
          <span style={{ color: '#ff6b6b' }}>📱 Manual Mode Active</span>
        ) : (
          <span style={{ color: '#4CAF50' }}>📹 Camera + Manual Controls</span>
        )}
      </div>
    </div>
  );
};

export default FaceTracker;