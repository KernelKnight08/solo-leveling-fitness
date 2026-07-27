import React, { useState, useEffect } from 'react'

const SplashScreen = ({ onEnter, isNewPlayer }) => {
  const [step, setStep] = useState(0)

  useEffect(() => {
    // A dramatic, sequential reveal of the text
    const timer1 = setTimeout(() => setStep(1), 800)
    const timer2 = setTimeout(() => setStep(2), 2200)
    const timer3 = setTimeout(() => setStep(3), 3600)

    return () => {
      clearTimeout(timer1)
      clearTimeout(timer2)
      clearTimeout(timer3)
    }
  }, [])

  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh',
      backgroundColor: '#000',
      color: 'var(--system-blue)',
      fontFamily: "'Courier New', Courier, monospace",
      textAlign: 'center',
      padding: '20px'
    }}>
      
      <div style={{ height: '220px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        {step >= 1 && (
          <p className="animate-fade-in" style={{ fontSize: '1.2rem', marginBottom: '20px', color: 'var(--text-secondary)' }}>
            {isNewPlayer ? '[You have met all the necessary conditions.]' : '[Connecting to the Server...]'}
          </p>
        )}
        {step >= 2 && (
          <p className="animate-fade-in" style={{ fontSize: '1.4rem', marginBottom: '25px', fontWeight: 'bold', color: isNewPlayer ? 'var(--system-purple)' : 'var(--system-blue)' }}>
            {isNewPlayer ? '[The secret quest "Courage of the Weak" has been completed.]' : '[System initialized.]'}
          </p>
        )}
        {step >= 3 && (
          <p className="animate-fade-in" style={{ fontSize: '1.8rem', color: '#fff', textShadow: '0 0 15px var(--system-blue-glow)', fontWeight: '800' }}>
            {isNewPlayer ? 'Will you become a Player?' : 'Welcome back, Player.'}
          </p>
        )}
      </div>

      <div style={{ height: '80px', marginTop: '40px' }}>
        {step >= 3 && (
          <button 
            className="system-btn animate-fade-in" 
            onClick={onEnter}
            style={{ 
              width: '240px', 
              fontSize: '1.3rem', 
              letterSpacing: '4px',
              padding: '14px 20px',
              borderColor: isNewPlayer ? 'var(--system-purple)' : 'var(--system-blue)',
              color: isNewPlayer ? 'var(--system-purple)' : 'var(--system-blue)',
              boxShadow: isNewPlayer ? '0 0 15px rgba(131,56,236,0.3)' : '0 0 15px rgba(60,100,255,0.3)'
            }}
          >
            {isNewPlayer ? 'ACCEPT' : 'ARISE'}
          </button>
        )}
      </div>
      
    </div>
  )
}

export default SplashScreen
