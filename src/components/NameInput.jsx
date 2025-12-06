import { useState } from 'react'
import './NameInput.css'

function NameInput({ onAddName, disabled }) {
  const [inputValue, setInputValue] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (inputValue.trim()) {
      onAddName(inputValue)
      setInputValue('')
    }
  }

  return (
    <form className="name-input-form" onSubmit={handleSubmit}>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        placeholder="Digite uma prenda..."
        disabled={disabled}
        className="name-input"
      />
      <button 
        type="submit" 
        disabled={disabled || !inputValue.trim()}
        className="add-button"
      >
        ➕ Adicionar
      </button>
    </form>
  )
}

export default NameInput
