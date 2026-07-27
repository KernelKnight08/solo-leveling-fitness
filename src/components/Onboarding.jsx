import { useState, useEffect } from 'react'
import './Onboarding.css'

const Onboarding = ({ onComplete }) => {
  const [step, setStep] = useState(0)
  const [formData, setFormData] = useState({ name: '', height: '', weight: '' })
  const [assessment, setAssessment] = useState({ category: '', color: '', bmi: 0 })
  
  useEffect(() => {
    // Initial delay for dramatic effect
    const timer = setTimeout(() => {
      setStep(1)
    }, 1000)
    return () => clearTimeout(timer)
  }, [])

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleNext = () => {
    if (step === 1 && formData.name) {
      setStep(2)
    } else if (step === 2 && formData.height && formData.weight) {
      // Calculate BMI
      const heightInMeters = parseFloat(formData.height) / 100
      const weight = parseFloat(formData.weight)
      const bmi = (weight / (heightInMeters * heightInMeters)).toFixed(1)
      
      let category = 'Normal Weight'
      let color = 'var(--system-green)'
      
      if (bmi < 18.5) {
        category = 'Underweight'
        color = 'var(--system-blue)'
      } else if (bmi >= 25) {
        category = 'Overweight'
        color = 'var(--system-red)'
      }
      
      setAssessment({ category, color, bmi })
      setStep(3)
    } else if (step === 3) {
      setStep(4)
      setTimeout(() => {
        onComplete(formData)
      }, 2500) // Delay to show "Awakening..."
    }
  }

  return (
    <div className="onboarding-container">
      {step === 0 && (
        <div className="system-message animate-fade-in text-glow">
          <h3>[System Alert]</h3>
          <p>You have met all the necessary requirements.</p>
        </div>
      )}

      {step === 1 && (
        <div className="system-panel animate-fade-in onboarding-panel">
          <h2 className="text-glow" style={{ marginBottom: '20px' }}>Player Registration</h2>
          <div className="input-group">
            <label className="input-label">Enter your name, Player</label>
            <input 
              type="text" 
              name="name"
              className="system-input" 
              placeholder="e.g. Sung Jinwoo"
              value={formData.name}
              onChange={handleChange}
              autoFocus
            />
          </div>
          <button className="system-btn" onClick={handleNext} disabled={!formData.name}>
            Accept
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="system-panel animate-fade-in onboarding-panel">
          <h2 className="text-glow" style={{ marginBottom: '20px' }}>Physical Assessment</h2>
          <div className="input-group">
            <label className="input-label">Height (cm)</label>
            <input 
              type="number" 
              name="height"
              className="system-input" 
              placeholder="175"
              value={formData.height}
              onChange={handleChange}
              autoFocus
            />
          </div>
          <div className="input-group">
            <label className="input-label">Weight (kg)</label>
            <input 
              type="number" 
              name="weight"
              className="system-input" 
              placeholder="70"
              value={formData.weight}
              onChange={handleChange}
            />
          </div>
          <button className="system-btn" onClick={handleNext} disabled={!formData.height || !formData.weight}>
            Analyze Body
          </button>
        </div>
      )}

      {step === 3 && (
        <div className="system-panel animate-fade-in onboarding-panel" style={{ textAlign: 'center' }}>
          <h2 className="text-glow" style={{ marginBottom: '15px' }}>[Analysis Complete]</h2>
          <p style={{ fontSize: '1.2rem', marginBottom: '10px' }}>BMI: <span style={{ fontWeight: 'bold' }}>{assessment.bmi}</span></p>
          <p style={{ fontSize: '1.5rem', fontWeight: '800', color: assessment.color, textShadow: `0 0 10px ${assessment.color}88`, marginBottom: '25px' }}>
            {assessment.category}
          </p>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '20px' }}>
            The System will calibrate your daily quests to optimize your physical form.
          </p>
          <button className="system-btn" onClick={handleNext}>
            Initiate Awakening
          </button>
        </div>
      )}

      {step === 4 && (
        <div className="system-message animate-fade-in text-glow system-alert-panel" style={{ padding: '30px', borderRadius: '12px', border: '1px solid var(--system-blue)', background: 'var(--panel-bg)'}}>
          <h3>[System Alert]</h3>
          <p>Awakening complete. Welcome, Player {formData.name}.</p>
          <p>Generating initial status window...</p>
        </div>
      )}
    </div>
  )
}

export default Onboarding
