import { useState } from 'react'
import axios from 'axios'

export default function Chatbot() {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')

  const sendMessage = async () => {
    if (!input.trim()) return
    
    const userMessage = { text: input, sender: 'user' }
    setMessages([...messages, userMessage])
    setInput('')
    
    try {
      const response = await axios.post('http://localhost:3001/api/chatbot', {
        message: input
      })
      const botMessage = { text: response.data.message, sender: 'bot', suggestions: response.data.suggestions }
      setMessages(prev => [...prev, botMessage])
    } catch (error) {
      console.error('Chatbot error:', error)
    }
  }

  return (
    <div className="page">
      <h1>AI Eye Health Assistant</h1>
      <div className="chat-container">
        <div className="messages">
          {messages.map((msg, i) => (
            <div key={i} className={`message ${msg.sender}`}>
              <p>{msg.text}</p>
              {msg.suggestions && (
                <div className="suggestions">
                  {msg.suggestions.map((s, j) => <span key={j}>{s}</span>)}
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="input-area">
          <input 
            value={input} 
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
            placeholder="Ask about eye health..."
          />
          <button onClick={sendMessage}>Send</button>
        </div>
      </div>
    </div>
  )
}
