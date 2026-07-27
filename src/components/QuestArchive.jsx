import React, { useState } from 'react'

const QuestArchive = ({ profile, onBack }) => {
  const today = new Date()
  const [currentMonth, setCurrentMonth] = useState(today.getMonth())
  const [currentYear, setCurrentYear] = useState(today.getFullYear())

  const getDaysInMonth = (month, year) => new Date(year, month + 1, 0).getDate()
  const getFirstDayOfMonth = (month, year) => new Date(year, month, 1).getDay()

  const daysInMonth = getDaysInMonth(currentMonth, currentYear)
  const firstDay = getFirstDayOfMonth(currentMonth, currentYear)

  const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"]

  // Create a set of dates where quests were completed
  const completedDates = new Set(profile.history?.map(record => record.date) || [])

  const daysArray = Array.from({ length: daysInMonth }, (_, i) => i + 1)
  const blanksArray = Array.from({ length: firstDay }, (_, i) => i)

  return (
    <div className="dashboard-container animate-fade-in">
      <div className="system-panel" style={{ minHeight: '80vh', position: 'relative' }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
          <h2 className="text-glow panel-title" style={{ margin: 0 }}>[Quest Archive]</h2>
          <button className="system-btn" onClick={onBack} style={{ width: 'auto', padding: '8px 24px', margin: 0 }}>
            Back to Status
          </button>
        </div>

        {/* Calendar View */}
        <div style={{ marginBottom: '40px', background: 'rgba(0,0,0,0.3)', padding: '20px', borderRadius: '8px', border: '1px solid rgba(60,100,255,0.2)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3 style={{ margin: 0, color: 'var(--system-blue)', textShadow: '0 0 8px var(--system-blue-glow)' }}>
              {monthNames[currentMonth]} {currentYear}
            </h3>
            <div>
              <button 
                className="system-btn" 
                style={{ width: 'auto', padding: '4px 12px', marginRight: '10px' }}
                onClick={() => {
                  if (currentMonth === 0) { setCurrentMonth(11); setCurrentYear(currentYear - 1) }
                  else { setCurrentMonth(currentMonth - 1) }
                }}
              >
                &lt;
              </button>
              <button 
                className="system-btn" 
                style={{ width: 'auto', padding: '4px 12px' }}
                onClick={() => {
                  if (currentMonth === 11) { setCurrentMonth(0); setCurrentYear(currentYear + 1) }
                  else { setCurrentMonth(currentMonth + 1) }
                }}
              >
                &gt;
              </button>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: '8px', textAlign: 'center' }}>
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
              <div key={day} style={{ color: 'var(--text-secondary)', fontWeight: 'bold', marginBottom: '10px' }}>{day}</div>
            ))}
            
            {blanksArray.map(blank => (
              <div key={`blank-${blank}`} style={{ padding: '10px' }}></div>
            ))}

            {daysArray.map(day => {
              const dateObj = new Date(currentYear, currentMonth, day)
              const dateString = dateObj.toLocaleDateString()
              const isCompleted = completedDates.has(dateString)
              const isToday = dateString === today.toLocaleDateString()

              return (
                <div key={day} style={{ 
                  padding: '10px', 
                  borderRadius: '4px',
                  background: isCompleted ? 'rgba(60,100,255,0.2)' : 'rgba(255,255,255,0.05)',
                  border: isCompleted ? '1px solid var(--system-blue)' : '1px solid transparent',
                  color: isCompleted ? '#fff' : 'var(--text-secondary)',
                  boxShadow: isCompleted ? '0 0 10px rgba(60,100,255,0.3)' : 'none',
                  outline: isToday ? '2px dashed var(--system-purple)' : 'none',
                  outlineOffset: '-2px'
                }}>
                  {day}
                </div>
              )
            })}
          </div>
        </div>
        
        <h3 style={{ color: 'var(--text-secondary)', marginBottom: '15px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px' }}>History Log</h3>
        <div className="history-list">
          {(!profile.history || profile.history.length === 0) ? (
            <p style={{ color: 'var(--text-secondary)' }}>No quests completed yet.</p>
          ) : (
            [...profile.history].reverse().map((record, idx) => (
              <div key={idx} className="history-record animate-fade-in" style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                padding: '16px 20px', 
                borderBottom: '1px solid rgba(255,255,255,0.1)',
                background: 'rgba(0,0,0,0.3)',
                borderRadius: '8px',
                marginBottom: '12px',
                borderLeft: '3px solid var(--system-blue)'
              }}>
                <div>
                  <span style={{ color: 'var(--system-blue)', marginRight: '15px', fontWeight: 'bold' }}>[Day {record.day}]</span>
                  <span style={{ color: 'var(--text-primary)', fontSize: '1.05rem' }}>{record.quest}</span>
                </div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', display: 'flex', alignItems: 'center' }}>
                  {record.date} <span style={{ color: '#ffbe0b', marginLeft: '15px', fontWeight: 'bold' }}>+{record.expGained} EXP</span>
                </div>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  )
}

export default QuestArchive
