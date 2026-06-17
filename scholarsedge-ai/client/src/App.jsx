import { useState } from 'react'
import LoginView from './components/LoginView'
import ChatInterface from './components/ChatInterface'

export default function App() {
  const [user, setUser] = useState(null)

  return user ? (
    <ChatInterface user={user} onLogout={() => setUser(null)} />
  ) : (
    <LoginView onLogin={setUser} />
  )
}
