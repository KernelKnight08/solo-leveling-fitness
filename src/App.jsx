import { useState, useEffect } from 'react'
import Onboarding from './components/Onboarding'
import Dashboard from './components/Dashboard'
import QuestArchive from './components/QuestArchive'
import SplashScreen from './components/SplashScreen'

function App() {
  const [playerProfile, setPlayerProfile] = useState(null)
  const [isLoaded, setIsLoaded] = useState(false)
  const [currentView, setCurrentView] = useState('dashboard')
  const [hasEntered, setHasEntered] = useState(false)

  useEffect(() => {
    // Check local storage for an existing player profile
    const savedProfile = localStorage.getItem('system_player_profile')
    if (savedProfile) {
      setPlayerProfile(JSON.parse(savedProfile))
    }
    setIsLoaded(true)
  }, [])

  useEffect(() => {
    if (playerProfile?.theme === 'monarch') {
      document.body.classList.add('theme-monarch')
    } else {
      document.body.classList.remove('theme-monarch')
    }
  }, [playerProfile?.theme])

  const handleAwakening = (profileData) => {
    // Calculate BMI
    const heightInMeters = profileData.height / 100
    const bmi = (profileData.weight / (heightInMeters * heightInMeters)).toFixed(1)

    const newProfile = {
      ...profileData,
      bmi,
      level: 1,
      exp: 0,
      expToNextLevel: 100,
      title: 'E-Rank Hunter',
      stats: {
        strength: 10,
        agility: 10,
        stamina: 10,
        intelligence: 10
      },
      history: [],
      theme: 'system'
    }
    
    localStorage.setItem('system_player_profile', JSON.stringify(newProfile))
    setPlayerProfile(newProfile)
  }

  const handleUpdateProfile = (updatedProfile) => {
    localStorage.setItem('system_player_profile', JSON.stringify(updatedProfile))
    setPlayerProfile(updatedProfile)
  }

  const handleResetSystem = () => {
    localStorage.removeItem('system_player_profile')
    setPlayerProfile(null)
  }

  if (!isLoaded) return null // Or a loading spinner

  if (!hasEntered) {
    return <SplashScreen onEnter={() => setHasEntered(true)} isNewPlayer={!playerProfile} />
  }

  return (
    <>
      {!playerProfile ? (
        <Onboarding onComplete={handleAwakening} />
      ) : currentView === 'archive' ? (
        <QuestArchive profile={playerProfile} onBack={() => setCurrentView('dashboard')} />
      ) : (
        <Dashboard 
          profile={playerProfile} 
          onUpdateProfile={handleUpdateProfile} 
          onResetSystem={handleResetSystem} 
          onOpenArchive={() => setCurrentView('archive')}
        />
      )}
    </>
  )
}

export default App
