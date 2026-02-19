import { useState } from 'react'
import { RegisterForm } from './modules/auth/presentation/components/RegisterForm'
import { LoginForm } from './modules/auth/presentation/components/LoginForm'

function App() {
  const [showLogin, setShowLogin] = useState(true)

  return (
    <div className="app-container">
      <h1>OurStore</h1>

      <div className="auth-toggle">
        <button
          className={showLogin ? 'active' : ''}
          onClick={() => setShowLogin(true)}
        >
          Iniciar Sesión
        </button>
        <button
          className={!showLogin ? 'active' : ''}
          onClick={() => setShowLogin(false)}
        >
          Registrarse
        </button>
      </div>

      {showLogin ? <LoginForm /> : <RegisterForm />}
    </div>
  )
}

export default App
