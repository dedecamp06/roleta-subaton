import { useState } from 'react'
import './App.css'
import Wheel from './components/Wheel'
import NameInput from './components/NameInput'

function App() {
  const [names, setNames] = useState(['Cebola', 'Copo de Coca', 'Agua', 'HIV'])
  const [winner, setWinner] = useState(null)
  const [spinning, setSpinning] = useState(false)
  const [spinDuration, setSpinDuration] = useState(3000) 

  const addName = (name) => {
    if (name.trim() && !names.includes(name.trim())) {
      setNames([...names, name.trim()])
    }
  }

  const removeName = (index) => {
    setNames(names.filter((_, i) => i !== index))
  }

  const spinWheel = () => {
    if (names.length === 0 || spinning) return
    
   
    setWinner(null)
    setSpinning(true)
    
    const randomIndex = Math.floor(Math.random() * names.length)
    const selectedWinner = names[randomIndex]
    

    setTimeout(() => {
      setWinner(selectedWinner)
    }, 50)
    

    setTimeout(() => {
      setSpinning(false)
    }, spinDuration)
  }

  const randomSpin = () => {
    if (spinning) return
    
 
    setWinner(null)
    setSpinning(true)
    

    const randomDuration = 2000 + Math.random() * 3000
    
    setTimeout(() => {
      setSpinning(false)
    }, randomDuration)
  }

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-title">
          <img src="/ChatGPT Image 5 de dez. de 2025, 23_01_42.png" alt="Raphão" className="raphao-image" />
          <h1>🎰 Roleta do Raphao Veveco 🎰</h1>
        </div>
        <p>Adicione nomes e gire a roleta!</p>
      </header>

      <div className="app-content">
        <div className="wheel-section">
          <button 
            className="random-spin-button" 
            onClick={randomSpin}
            disabled={spinning}
            title="Gira a roleta aleatoriamente sem escolher vencedor"
          >
            🔀 Desviciar Roleta
          </button>

          <Wheel 
            names={names} 
            spinning={spinning}
            winner={winner}
            spinDuration={spinDuration}
          />
          
          <div className="timer-control">
            <label htmlFor="duration">⏱️ Tempo de giro:</label>
            <input
              id="duration"
              type="range"
              min="1000"
              max="120000"
              step="1000"
              value={spinDuration}
              onChange={(e) => setSpinDuration(Number(e.target.value))}
              disabled={spinning}
              className="timer-slider"
            />
            <span className="timer-value">
              {spinDuration >= 60000 
                ? `${Math.floor(spinDuration / 60000)}m ${((spinDuration % 60000) / 1000).toFixed(0)}s`
                : `${(spinDuration / 1000).toFixed(0)}s`
              }
            </span>
          </div>
          
          <button 
            className="spin-button" 
            onClick={spinWheel}
            disabled={spinning || names.length === 0}
          >
            {spinning ? '🎲 GIRANDO...' : '🎲 GIRAR ROLETA'}
          </button>

          {winner && !spinning && (
            <div className="winner-announcement">
              <h2>🎉 {winner}! 🎉</h2>
            </div>
          )}
        </div>

        <div className="names-section">
          <NameInput onAddName={addName} disabled={spinning} />
          
          <div className="names-list">
            <h3>Prendas ({names.length})</h3>
            {names.length === 0 ? (
              <p className="empty-message">Adicione alguns nomes para começar!</p>
            ) : (
              <ul>
                {names.map((name, index) => (
                  <li key={index}>
                    <span>{name}</span>
                    <button 
                      onClick={() => removeName(index)}
                      disabled={spinning}
                      className="remove-button"
                    >
                      ❌
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
