import React, { useState, useEffect } from 'react';

const BatteryAvatar = () => {
  const [batteryLevel, setBatteryLevel] = useState(50);
  const [isCharging, setIsCharging] = useState(false);
  const [batterySupported, setBatterySupported] = useState(false);
  const [showEffectsMenu, setShowEffectsMenu] = useState(false);
  const [selectedEffect, setSelectedEffect] = useState('auto');

  // Real battery API integration
  useEffect(() => {
    const getBatteryInfo = async () => {
      try {
        if ('getBattery' in navigator) {
          const battery = await navigator.getBattery();
          setBatteryLevel(Math.floor(battery.level * 100));
          setIsCharging(battery.charging);
          setBatterySupported(true);
          
          // Listen for battery changes
          battery.addEventListener('chargingchange', () => {
            setIsCharging(battery.charging);
          });
          
          battery.addEventListener('levelchange', () => {
            setBatteryLevel(Math.floor(battery.level * 100));
          });
        } else {
          // Fallback simulation for unsupported browsers
          setBatterySupported(false);
          simulateBattery();
        }
      } catch (error) {
        setBatterySupported(false);
        simulateBattery();
      }
    };

    const simulateBattery = () => {
      const interval = setInterval(() => {
        setBatteryLevel(prev => {
          if (isCharging) {
            return prev >= 100 ? 100 : prev + 1;
          } else {
            return prev <= 0 ? 0 : prev - 1;
          }
        });
      }, 200);

      return () => clearInterval(interval);
    };

    getBatteryInfo();
  }, [isCharging]);

  // Get avatar configuration based on battery level or selected effect
  const getAvatarConfig = () => {
    // Effect overrides
    if (selectedEffect !== 'auto') {
      const effectMap = {
        happy: {
          image: 'https://s3.ap-southeast-1.amazonaws.com/images.deccanchronicle.com/dc-Cover-j0dvim3dkh70pp623f1iui0dj7-20231123162009.Medi.jpeg',
          color: '#4CAF50',
          bgColor: '#388e3c',
          title: 'Happy Mode',
          effect: 'happy'
        },
        party: {
          image: 'https://i.pinimg.com/736x/4c/35/6f/4c356f78bbd4d4ad2df3f7b732587b3b.jpg',
          color: '#FF6B35',
          bgColor: '#FF5722',
          title: 'Party Mode',
          effect: 'party'
        },
        cool: {
          image: 'https://w0.peakpx.com/wallpaper/878/172/HD-wallpaper-mahesh-babu-superstar-mahesh-babu-thumbnail.jpg',
          color: '#2196F3',
          bgColor: '#1976D2',
          title: 'Cool Mode',
          effect: 'cool'
        },
        angry: {
          image: 'https://i.ytimg.com/vi/t3DUJflp1p8/hq720.jpg?sqp=-oaymwE7CK4FEIIDSFryq4qpAy0IARUAAAAAGAElAADIQj0AgKJD8AEB-AH-CYAC0AWKAgwIABABGHIgSygxMA8=&rs=AOn4CLDopfa-gAkkX9CFw3fkFrXe72a9PA',
          color: '#f44336',
          bgColor: '#d32f2f',
          title: 'Angry Mode',
          effect: 'angry'
        },
        sleepy: {
          image: 'https://dm0ok23rtivjr.cloudfront.net/wp-content/uploads/2023/10/Safeimagekit-resized-img142-1.jpeg',
          color: '#9C27B0',
          bgColor: '#7B1FA2',
          title: 'Sleepy Mode',
          effect: 'sleepy'
        },
        love: {
          image: 'https://images.indianexpress.com/2022/05/Sarkaru-Vaari-Paata-release-1200.jpg?w=414',
          color: '#E91E63',
          bgColor: '#C2185B',
          title: 'Love Mode',
          effect: 'love'
        }
      };
      return effectMap[selectedEffect] || effectMap.happy;
    }

    // Original battery-based logic
    let config = {
      image: '',
      color: '#4CAF50',
      bgColor: '#667eea',
      title: 'Normal',
      effect: 'normal'
    };

    if (batteryLevel >= 0 && batteryLevel <= 5) {
      config = {
        image: 'https://i.ytimg.com/vi/t3DUJflp1p8/hq720.jpg?sqp=-oaymwE7CK4FEIIDSFryq4qpAy0IARUAAAAAGAElAADIQj0AgKJD8AEB-AH-CYAC0AWKAgwIABABGHIgSygxMA8=&rs=AOn4CLDopfa-gAkkX9CFw3fkFrXe72a9PA',
        color: '#ff1744',
        bgColor: '#d32f2f',
        title: 'Critical Low',
        effect: 'critical'
      };
    } else if (batteryLevel > 5 && batteryLevel <= 10) {
      config = {
        image: 'https://i.pinimg.com/736x/c1/d0/00/c1d000ca09e9e075478ececb92753d99.jpg',
        color: '#ff5722',
        bgColor: '#f44336',
        title: 'Very Low',
        effect: 'warning'
      };
    } else if (batteryLevel > 10 && batteryLevel <= 15) {
      config = {
        image: 'https://dm0ok23rtivjr.cloudfront.net/wp-content/uploads/2023/10/Safeimagekit-resized-img142-1.jpeg',
        color: '#ff9800',
        bgColor: '#ff7043',
        title: 'Low',
        effect: 'caution'
      };
    } else if (batteryLevel > 15 && batteryLevel <= 50) {
      config = {
        image: 'https://images.indianexpress.com/2022/05/Sarkaru-Vaari-Paata-release-1200.jpg?w=414',
        color: '#ffc107',
        bgColor: '#ff8f00',
        title: 'Moderate',
        effect: 'normal'
      };
    } else if (batteryLevel > 50 && batteryLevel <= 70) {
      config = {
        image: 'https://i.pinimg.com/736x/4c/35/6f/4c356f78bbd4d4ad2df3f7b732587b3b.jpg',
        color: '#8bc34a',
        bgColor: '#689f38',
        title: 'Good',
        effect: 'good'
      };
    } else if (batteryLevel > 70 && batteryLevel <= 90) {
      config = {
        image: 'https://w0.peakpx.com/wallpaper/878/172/HD-wallpaper-mahesh-babu-superstar-mahesh-babu-thumbnail.jpg',
        color: '#4caf50',
        bgColor: '#388e3c',
        title: 'High',
        effect: 'excellent'
      };
    } else if (batteryLevel > 90 && batteryLevel <= 100) {
      config = {
        image: 'https://s3.ap-southeast-1.amazonaws.com/images.deccanchronicle.com/dc-Cover-j0dvim3dkh70pp623f1iui0dj7-20231123162009.Medi.jpeg',
        color: '#00e676',
        bgColor: '#00c853',
        title: 'Full Power',
        effect: 'maximum'
      };
    }

    // Override for charging state (only if auto mode)
    if (isCharging && selectedEffect === 'auto') {
      config.effect = 'charging';
      config.color = '#00ff88';
    }

    return config;
  };

  const avatarConfig = getAvatarConfig();

  const effectOptions = [
    { id: 'auto', name: 'Auto (Battery Based)', icon: '🔄' },
    { id: 'happy', name: 'Happy Mode', icon: '😄' },
    { id: 'party', name: 'Party Mode', icon: '🎉' },
    { id: 'cool', name: 'Cool Mode', icon: '😎' },
    { id: 'angry', name: 'Angry Mode', icon: '😡' },
    { id: 'sleepy', name: 'Sleepy Mode', icon: '😴' },
    { id: 'love', name: 'Love Mode', icon: '💖' }
  ];

  const styles = {
    container: {
      margin: 0,
      padding: 0,
      background: `linear-gradient(135deg, ${avatarConfig.bgColor}40 0%, ${avatarConfig.color}20 50%, #764ba2 100%)`,
      width: '100vw',
      height: '100vh',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      fontFamily: 'Arial, sans-serif',
      transition: 'background 1s ease',
      position: 'fixed',
      top: 0,
      left: 0,
      overflow: 'hidden',
      zIndex: 9999
    },
    backgroundOverlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundImage: `url(${avatarConfig.image})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      opacity: 0.1,
      filter: 'blur(3px)',
      zIndex: 0
    },
    wallpaperContainer: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      textAlign: 'center',
      position: 'relative',
      zIndex: 1
    },
    avatarCard: {
      background: 'rgba(255, 255, 255, 0.15)',
      backdropFilter: 'blur(20px)',
      borderRadius: '30px',
      padding: '40px',
      border: `3px solid ${avatarConfig.color}`,
      boxShadow: `0 25px 50px rgba(0,0,0,0.4), 0 0 40px ${avatarConfig.color}60`,
      transition: 'all 0.8s ease',
      transform: (isCharging || avatarConfig.effect === 'party') ? 'scale(1.05)' : 'scale(1)',
      animation: avatarConfig.effect === 'critical' ? 'shake 0.5s infinite' : 
                 avatarConfig.effect === 'charging' ? 'pulse 2s infinite' : 
                 avatarConfig.effect === 'maximum' ? 'glow 3s infinite' :
                 avatarConfig.effect === 'party' ? 'party 1s infinite' :
                 avatarConfig.effect === 'angry' ? 'shake 0.3s infinite' : 'none',
      width: '90vw',
      maxWidth: '500px',
      height: 'auto',
      position: 'relative'
    },
    batteryHeader: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: '20px',
      color: '#fff'
    },
    batteryPercentage: {
      fontSize: '64px',
      fontWeight: 'bold',
      color: '#fff',
      textShadow: `0 0 20px ${avatarConfig.color}, 0 4px 8px rgba(0,0,0,0.5)`,
      fontFamily: 'Arial, sans-serif'
    },
    batteryTitle: {
      fontSize: '18px',
      color: avatarConfig.color,
      fontWeight: 'bold',
      textShadow: '0 2px 4px rgba(0,0,0,0.5)'
    },
    avatarContainer: {
      position: 'relative',
      width: '320px',
      height: '320px',
      margin: '20px auto',
      borderRadius: '20px',
      overflow: 'hidden',
      border: `4px solid ${avatarConfig.color}`,
      boxShadow: `0 0 30px ${avatarConfig.color}80, inset 0 0 20px rgba(0,0,0,0.3)`
    },
    avatarImage: {
      width: '100%',
      height: '100%',
      objectFit: 'cover',
      transition: 'transform 0.5s ease, filter 0.5s ease',
      transform: (isCharging || avatarConfig.effect === 'cool') ? 'scale(1.1)' : 'scale(1)',
      filter: (isCharging || avatarConfig.effect === 'party') ? 'brightness(1.2) saturate(1.3)' : 'brightness(1) saturate(1)'
    },
    chargingOverlay: {
      position: 'absolute',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: `linear-gradient(45deg, transparent 30%, ${avatarConfig.color}40 50%, transparent 70%)`,
      opacity: (isCharging || avatarConfig.effect === 'party' || avatarConfig.effect === 'love') ? 1 : 0,
      transition: 'opacity 0.5s ease',
      animation: (isCharging || avatarConfig.effect === 'party') ? 'slideGlow 2s infinite' : 'none'
    },
    batteryIndicator: {
      position: 'absolute',
      top: '10px',
      right: '10px',
      background: avatarConfig.color,
      color: '#fff',
      borderRadius: '15px',
      padding: '8px 12px',
      fontSize: '16px',
      fontWeight: 'bold',
      border: '2px solid #fff',
      boxShadow: '0 4px 12px rgba(0,0,0,0.3)',
      display: 'flex',
      alignItems: 'center',
      gap: '5px'
    },
    progressBar: {
      width: '100%',
      height: '25px',
      background: 'rgba(255,255,255,0.2)',
      borderRadius: '15px',
      overflow: 'hidden',
      margin: '20px 0',
      border: '2px solid rgba(255,255,255,0.3)',
      position: 'relative'
    },
    progressFill: {
      height: '100%',
      background: `linear-gradient(90deg, ${avatarConfig.color}, ${avatarConfig.color}80, ${avatarConfig.color})`,
      width: `${batteryLevel}%`,
      borderRadius: '13px',
      transition: 'width 1s ease',
      boxShadow: `0 0 15px ${avatarConfig.color}`,
      position: 'relative',
      overflow: 'hidden'
    },
    progressShine: {
      position: 'absolute',
      top: 0,
      left: '-100%',
      width: '100%',
      height: '100%',
      background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.6), transparent)',
      animation: (isCharging || avatarConfig.effect === 'party') ? 'shine 2s infinite' : 'none'
    },
    batteryStatus: {
      fontSize: '16px',
      color: '#fff',
      opacity: 0.9,
      marginTop: '10px',
      fontWeight: '500',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '8px'
    },
    chargingEffect: {
      position: 'absolute',
      top: '50%',
      left: '50%',
      transform: 'translate(-50%, -50%)',
      fontSize: '100px',
      opacity: (isCharging || avatarConfig.effect === 'angry') ? 0.9 : 0,
      transition: 'opacity 0.3s ease',
      animation: (isCharging || avatarConfig.effect === 'angry') ? 'lightning 1.5s infinite' : 'none',
      pointerEvents: 'none',
      filter: 'drop-shadow(0 0 20px #ffff00)',
      zIndex: 2
    },
    supportInfo: {
      marginTop: '15px',
      fontSize: '12px',
      color: 'rgba(255,255,255,0.6)',
      fontStyle: 'italic'
    },
    warningMessage: {
      display: batteryLevel <= 15 ? 'block' : 'none',
      background: 'rgba(255, 67, 54, 0.2)',
      border: '2px solid #ff4336',
      borderRadius: '15px',
      padding: '10px',
      marginTop: '15px',
      color: '#fff',
      fontSize: '14px',
      fontWeight: 'bold'
    },
    effectsButton: {
      position: 'absolute',
      bottom: '-25px',
      left: '50%',
      transform: 'translateX(-50%)',
      background: 'rgba(255, 255, 255, 0.2)',
      backdropFilter: 'blur(10px)',
      border: '2px solid rgba(255, 255, 255, 0.3)',
      borderRadius: '25px',
      padding: '10px 20px',
      color: '#fff',
      fontSize: '14px',
      fontWeight: 'bold',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      zIndex: 10
    },
    effectsButtonHover: {
      background: 'rgba(255, 255, 255, 0.3)',
      transform: 'translateX(-50%) scale(1.05)',
      boxShadow: '0 5px 15px rgba(0,0,0,0.3)'
    },
    effectsMenu: {
      position: 'absolute',
      bottom: '60px',
      left: '50%',
      transform: 'translateX(-50%)',
      background: 'rgba(0, 0, 0, 0.8)',
      backdropFilter: 'blur(20px)',
      borderRadius: '20px',
      padding: '15px',
      border: '2px solid rgba(255, 255, 255, 0.2)',
      boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
      minWidth: '250px',
      maxHeight: '300px',
      overflowY: 'auto',
      zIndex: 11,
      opacity: showEffectsMenu ? 1 : 0,
      visibility: showEffectsMenu ? 'visible' : 'hidden',
      transition: 'all 0.3s ease'
    },
    effectOption: {
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      padding: '12px 15px',
      borderRadius: '12px',
      cursor: 'pointer',
      transition: 'all 0.2s ease',
      color: '#fff',
      fontSize: '14px',
      marginBottom: '5px'
    },
    effectOptionHover: {
      background: 'rgba(255, 255, 255, 0.1)',
      transform: 'translateX(5px)'
    },
    effectOptionActive: {
      background: `${avatarConfig.color}40`,
      border: `1px solid ${avatarConfig.color}`
    },
    effectIcon: {
      fontSize: '20px'
    }
  };

  // Add keyframes for animations
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      @keyframes pulse {
        0%, 100% { transform: scale(1.05); box-shadow: 0 25px 50px rgba(0,0,0,0.4), 0 0 40px ${avatarConfig.color}60; }
        50% { transform: scale(1.08); box-shadow: 0 30px 60px rgba(0,0,0,0.5), 0 0 60px ${avatarConfig.color}80; }
      }
      
      @keyframes shake {
        0%, 100% { transform: translateX(0); }
        10%, 30%, 50%, 70%, 90% { transform: translateX(-3px); }
        20%, 40%, 60%, 80% { transform: translateX(3px); }
      }
      
      @keyframes glow {
        0%, 100% { box-shadow: 0 25px 50px rgba(0,0,0,0.4), 0 0 40px ${avatarConfig.color}60; }
        50% { box-shadow: 0 30px 60px rgba(0,0,0,0.5), 0 0 80px ${avatarConfig.color}100; }
      }
      
      @keyframes lightning {
        0%, 85%, 100% { opacity: 0.9; transform: translate(-50%, -50%) scale(1) rotate(0deg); }
        15%, 45% { opacity: 1; transform: translate(-50%, -50%) scale(1.2) rotate(5deg); }
      }
      
      @keyframes slideGlow {
        0% { transform: translateX(-100%); }
        100% { transform: translateX(100%); }
      }
      
      @keyframes shine {
        0% { left: -100%; }
        100% { left: 100%; }
      }
      
      @keyframes party {
        0%, 100% { transform: scale(1.05) rotateZ(0deg); }
        25% { transform: scale(1.08) rotateZ(2deg); }
        75% { transform: scale(1.08) rotateZ(-2deg); }
      }
    `;
    document.head.appendChild(style);
    
    return () => {
      if (document.head.contains(style)) {
        document.head.removeChild(style);
      }
    };
  }, [avatarConfig.color]);

  const handleEffectSelect = (effectId) => {
    setSelectedEffect(effectId);
    setShowEffectsMenu(false);
  };

  const toggleEffectsMenu = () => {
    setShowEffectsMenu(!showEffectsMenu);
  };

  return (
    <div style={styles.container}>
      <div style={styles.backgroundOverlay}></div>
      <div style={styles.wallpaperContainer}>
        <div style={styles.avatarCard}>
          <div style={styles.batteryHeader}>
            <div>
              <div style={styles.batteryPercentage}>{batteryLevel}%</div>
              <div style={styles.batteryTitle}>{avatarConfig.title}</div>
            </div>
          </div>
          
          <div style={styles.avatarContainer}>
            <img 
              src={avatarConfig.image} 
              alt={`Battery level ${batteryLevel}%`}
              style={styles.avatarImage}
              onError={(e) => {
                e.target.style.display = 'none';
                console.log('Image failed to load:', avatarConfig.image);
              }}
            />
            <div style={styles.chargingOverlay}></div>
            <div style={styles.batteryIndicator}>
              {isCharging ? '🔌' : '🔋'} {batteryLevel}%
            </div>
            <div style={styles.chargingEffect}>⚡</div>
          </div>
          
          <div style={styles.progressBar}>
            <div style={styles.progressFill}>
              <div style={styles.progressShine}></div>
            </div>
          </div>
          
          <div style={styles.batteryStatus}>
            {isCharging ? '⚡ Charging in Progress...' : 
             batteryLevel > 20 ? '🔋 Running on Battery' : 
             '⚠️ Low Battery Warning'}
          </div>

          <div style={styles.warningMessage}>
            ⚠️ Critical Battery Level! Please charge your device immediately.
          </div>
          
          <div style={styles.supportInfo}>
            {batterySupported ? 
              '🟢 Real-time battery monitoring active' : 
              '🔄 Simulated battery (API not supported)'
            }
          </div>

          {/* Effects Button */}
          <button
            style={styles.effectsButton}
            onClick={toggleEffectsMenu}
            onMouseEnter={(e) => {
              Object.assign(e.target.style, styles.effectsButtonHover);
            }}
            onMouseLeave={(e) => {
              Object.assign(e.target.style, styles.effectsButton);
            }}
          >
            <span>🎨</span>
            <span>Effects</span>
            <span style={{ transform: showEffectsMenu ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s ease' }}>▼</span>
          </button>

          {/* Effects Menu */}
          <div style={styles.effectsMenu}>
            {effectOptions.map((option) => (
              <div
                key={option.id}
                style={{
                  ...styles.effectOption,
                  ...(selectedEffect === option.id ? styles.effectOptionActive : {})
                }}
                onClick={() => handleEffectSelect(option.id)}
                onMouseEnter={(e) => {
                  if (selectedEffect !== option.id) {
                    Object.assign(e.target.style, styles.effectOptionHover);
                  }
                }}
                onMouseLeave={(e) => {
                  if (selectedEffect !== option.id) {
                    e.target.style.background = 'transparent';
                    e.target.style.transform = 'translateX(0px)';
                  }
                }}
              >
                <span style={styles.effectIcon}>{option.icon}</span>
                <span>{option.name}</span>
                {selectedEffect === option.id && <span style={{ marginLeft: 'auto' }}>✓</span>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BatteryAvatar;