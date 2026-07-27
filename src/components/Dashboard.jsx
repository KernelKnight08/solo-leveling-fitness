import { useState } from 'react'
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts'
import './Dashboard.css'

const generateQuest = (day = 1) => {
  const rotationIndex = (day - 1) % 3

  const routines = [
    {
      title: 'Daily Quest: The Pull (Back & Biceps)',
      exercises: [
        { name: 'Train Back', goal: '3 Exercises (3 sets each)' },
        { name: 'Train Biceps', goal: '2 Exercises (3 sets each)' },
        { name: 'Mental Training (Study)', goal: '2 Hours' }
      ],
      rewards: { exp: 60, stat: 'Strength', points: 1, intPoints: 1 }
    },
    {
      title: 'Daily Quest: The Push (Chest & Triceps)',
      exercises: [
        { name: 'Train Chest', goal: '3 Exercises (3 sets each)' },
        { name: 'Train Triceps', goal: '2 Exercises (3 sets each)' },
        { name: 'Mental Training (Study)', goal: '2 Hours' }
      ],
      rewards: { exp: 60, stat: 'Stamina', points: 1, intPoints: 1 }
    },
    {
      title: 'Daily Quest: The Foundation (Legs & Shoulders)',
      exercises: [
        { name: 'Train Legs', goal: '3 Exercises (3 sets each)' },
        { name: 'Train Shoulders', goal: '3 Exercises (3 sets each)' },
        { name: 'Mental Training (Study)', goal: '2 Hours' }
      ],
      rewards: { exp: 60, stat: 'Agility', points: 1, intPoints: 1 }
    }
  ]
  
  return routines[rotationIndex]
}

const getTitleForLevel = (level) => {
  if (level >= 250) return 'National Level Hunter'
  if (level >= 150) return 'S-Rank Hunter'
  if (level >= 90) return 'A-Rank Hunter'
  if (level >= 50) return 'B-Rank Hunter'
  if (level >= 25) return 'C-Rank Hunter'
  if (level >= 10) return 'D-Rank Hunter'
  return 'E-Rank Hunter'
}

const Dashboard = ({ profile, onUpdateProfile, onResetSystem, onOpenArchive }) => {
  const todayStr = new Date().toLocaleDateString()
  const hasCompletedToday = profile.history?.some(h => h.date === todayStr)

  const currentDay = profile.day || 1
  const [quest] = useState(generateQuest(currentDay))
  const [questCompleted, setQuestCompleted] = useState(hasCompletedToday)
  const [showLevelUp, setShowLevelUp] = useState(false)
  const [checkedExercises, setCheckedExercises] = useState({})

  const handleToggleExercise = (index) => {
    setCheckedExercises(prev => ({
      ...prev,
      [index]: !prev[index]
    }))
  }

  const allExercisesCompleted = quest.exercises.every((_, idx) => checkedExercises[idx])

  const handleCompleteQuest = () => {
    let newExp = profile.exp + quest.rewards.exp
    let newLevel = profile.level
    let newExpToNext = profile.expToNextLevel
    let newStats = { ...profile.stats }
    let leveledUp = false

    // Handle leveling up
    if (newExp >= newExpToNext) {
      newLevel += 1
      newExp -= newExpToNext
      newExpToNext = Math.floor(newExpToNext * 1.5)
      leveledUp = true
      Object.keys(newStats).forEach(key => newStats[key] += 1)
    }

    // Add quest reward stats
    const rewardStatKey = quest.rewards.stat.toLowerCase()
    if (newStats[rewardStatKey] !== undefined) {
      newStats[rewardStatKey] += quest.rewards.points
    }

    if (quest.rewards.intPoints) {
      newStats.intelligence += quest.rewards.intPoints
    }

    const completedRecord = {
      day: currentDay,
      date: new Date().toLocaleDateString(),
      quest: quest.title,
      expGained: quest.rewards.exp
    }

    const updatedProfile = {
      ...profile,
      level: newLevel,
      exp: newExp,
      expToNextLevel: newExpToNext,
      stats: newStats,
      title: getTitleForLevel(newLevel),
      history: [...(profile.history || []), completedRecord],
      day: currentDay + 1 // Increment day for tomorrow's quest
    }

    onUpdateProfile(updatedProfile)
    setQuestCompleted(true)
    
    if (leveledUp) {
      setShowLevelUp(true)
      setTimeout(() => setShowLevelUp(false), 3000)
    }
  }

  const handleToggleTheme = () => {
    onUpdateProfile({
      ...profile,
      theme: profile.theme === 'monarch' ? 'system' : 'monarch'
    })
  }

  const expPercentage = Math.min(100, (profile.exp / profile.expToNextLevel) * 100)

  // Radar Chart Data Preparation
  const radarData = [
    { subject: 'Strength', A: profile.stats.strength, fullMark: Math.max(20, profile.stats.strength + 5) },
    { subject: 'Agility', A: profile.stats.agility, fullMark: Math.max(20, profile.stats.agility + 5) },
    { subject: 'Stamina', A: profile.stats.stamina, fullMark: Math.max(20, profile.stats.stamina + 5) },
    { subject: 'Intell.', A: profile.stats.intelligence, fullMark: Math.max(20, profile.stats.intelligence + 5) },
  ]

  return (
    <div className="dashboard-container animate-fade-in">
      
      {showLevelUp && (
        <div className="level-up-overlay">
          <h1 className="text-glow text-alert">LEVEL UP!</h1>
        </div>
      )}

      <div className="dashboard-grid">
        {/* Status Window */}
        <div className="system-panel status-window">
          <h2 className="text-glow panel-title">Status Window [Day {currentDay}]</h2>
          
          <div className="status-header">
            <div>
              <p className="status-label">Name</p>
              <p className="status-value">{profile.name}</p>
            </div>
            <div>
              <p className="status-label">Level</p>
              <p className="status-value text-glow">{profile.level}</p>
            </div>
            <div>
              <p className="status-label">Title</p>
              <p className="status-value">{profile.title}</p>
            </div>
          </div>

          <div className="status-bar-container">
            <div className="status-label" style={{ display: 'flex', justifyContent: 'space-between'}}>
              <span>EXP</span>
              <span>{profile.exp} / {profile.expToNextLevel}</span>
            </div>
            <div className="exp-bar-bg">
              <div className="exp-bar-fill" style={{ width: `${expPercentage}%` }}></div>
            </div>
          </div>

          {/* Radar Chart */}
          <div className="radar-chart-container" style={{ width: '100%', height: '200px', marginBottom: '20px', display: 'flex', justifyContent: 'center' }}>
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                <PolarGrid stroke="rgba(60, 100, 255, 0.2)" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: 'var(--text-primary)', fontSize: 13, fontWeight: 600 }} />
                <PolarRadiusAxis angle={30} domain={[0, 'dataMax']} tick={false} axisLine={false} />
                <Radar name="Stats" dataKey="A" stroke="var(--system-blue)" fill="var(--system-blue-glow)" fillOpacity={0.6} />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          <div className="stats-grid">
            <div className="stat-item">
              <span className="stat-name">Strength</span>
              <span className="stat-number">{profile.stats.strength}</span>
            </div>
            <div className="stat-item">
              <span className="stat-name">Agility</span>
              <span className="stat-number">{profile.stats.agility}</span>
            </div>
            <div className="stat-item">
              <span className="stat-name">Stamina</span>
              <span className="stat-number">{profile.stats.stamina}</span>
            </div>
            <div className="stat-item">
              <span className="stat-name">Intelligence</span>
              <span className="stat-number">{profile.stats.intelligence}</span>
            </div>
          </div>

          <div className="physical-stats">
            <p className="status-label">Physical</p>
            <p className="status-value-small">Height: {profile.height} cm | Weight: {profile.weight} kg | BMI: {profile.bmi}</p>
          </div>

          <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
            <button className="system-btn" onClick={onResetSystem} style={{ flex: 1, margin: 0, borderColor: 'var(--system-red)', color: 'var(--system-red)' }}>
              [System Reset]
            </button>
            {profile.level >= 50 ? (
              <button className="system-btn" onClick={handleToggleTheme} style={{ flex: 1, margin: 0, borderColor: '#8338ec', color: '#8338ec' }}>
                {profile.theme === 'monarch' ? '[System Mode]' : '[Monarch Mode]'}
              </button>
            ) : (
              <button className="system-btn" disabled style={{ flex: 1, margin: 0, borderColor: 'rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.2)', cursor: 'not-allowed' }} title="Unlock by reaching Level 50 (B-Rank)">
                [Lv.50 Theme]
              </button>
            )}
          </div>
        </div>

        {/* Quest Window */}
        <div className={`system-panel quest-window ${!questCompleted ? 'system-alert-panel' : ''}`}>
          <h2 className="text-glow panel-title" style={!questCompleted ? { color: 'var(--system-red)' } : { color: 'var(--system-green)' }}>
            {!questCompleted ? '[Daily Quest]' : '[Quest Completed]'}
          </h2>
          
          <div className="quest-content">
            <h3 className="quest-title">{quest.title}</h3>
            
            {!questCompleted ? (
              <>
                <ul className="quest-list">
                  {quest.exercises.map((ex, idx) => (
                    <li key={idx} onClick={() => handleToggleExercise(idx)} style={{ cursor: 'pointer', transition: 'var(--transition-fast)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <div style={{
                          width: '20px', 
                          height: '20px', 
                          border: '2px solid var(--system-blue)', 
                          borderRadius: '4px',
                          display: 'flex',
                          justifyContent: 'center',
                          alignItems: 'center',
                          background: checkedExercises[idx] ? 'var(--system-blue)' : 'transparent',
                          transition: 'var(--transition-fast)'
                        }}>
                          {checkedExercises[idx] && <span style={{ color: '#fff', fontSize: '14px', fontWeight: 'bold' }}>✓</span>}
                        </div>
                        <span className="quest-exercise" style={{ 
                          opacity: checkedExercises[idx] ? 0.4 : 1,
                          color: 'var(--text-primary)' 
                        }}>
                          {ex.name}
                        </span>
                      </div>
                      <span className="quest-goal" style={{ opacity: checkedExercises[idx] ? 0.5 : 1 }}>[{ex.goal}]</span>
                    </li>
                  ))}
                </ul>
                
                <div className="quest-rewards">
                  <p className="reward-label">[Rewards Available]</p>
                  <p className="reward-item"><span>Status Recovery</span><span className="reward-value">Full</span></p>
                  <p className="reward-item"><span>Experience Points</span><span className="reward-value">+{quest.rewards.exp} EXP</span></p>
                  <p className="reward-item"><span>Stat Bonus</span><span className="reward-value">+{quest.rewards.points} {quest.rewards.stat}</span></p>
                  {quest.rewards.intPoints && (
                    <p className="reward-item"><span>Intellect Bonus</span><span className="reward-value">+{quest.rewards.intPoints} Intelligence</span></p>
                  )}
                </div>

                <button 
                  className="system-btn complete-btn" 
                  onClick={handleCompleteQuest}
                  disabled={!allExercisesCompleted}
                  style={{ 
                    opacity: allExercisesCompleted ? 1 : 0.4, 
                    cursor: allExercisesCompleted ? 'pointer' : 'not-allowed',
                    filter: allExercisesCompleted ? 'none' : 'grayscale(100%)'
                  }}
                >
                  Verify Completion
                </button>
              </>
            ) : (
              <div className="quest-completed-state" style={{ textAlign: 'center', padding: '20px 0' }}>
                <p style={{ color: 'var(--system-green)', fontSize: '1.1rem', marginBottom: '10px' }}>Rewards have been distributed.</p>
                <p style={{ color: 'var(--text-secondary)' }}>The System will provide a new quest tomorrow.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '20px' }}>
        <button 
          className="system-btn" 
          onClick={onOpenArchive} 
          style={{ width: 'auto', padding: '12px 30px', borderColor: 'var(--system-purple)', color: 'var(--system-purple)' }}
        >
          [View Quest Archive]
        </button>
      </div>
    </div>
  )
}

export default Dashboard
