import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { login } from '../services/api.js'

export default function LoginPage() {
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (!username || !password) {
      setError('Informe usuário e senha.')
      return
    }

    try {
      const user = await login(username, password)
      localStorage.setItem('isAuthenticated', 'true')
      localStorage.setItem('currentUser', user.name || user.username)
      navigate('/dashboard')
    } catch (err) {
      setError(err.message || 'Erro ao autenticar.')
    }
  }

  return (
    <div className="login-container">
      <div className="card login-card">
        <div className="login-title">Sistema de Estoque</div>
        <div className="login-subtitle">
          Controle de entrada e saída de ferramentas e equipamentos.
        </div>
        {error && <div className="error-text">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Usuário</label>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="admin"
            />
          </div>
          <div className="form-group">
            <label>Senha</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="admin"
            />
          </div>
          <button type="submit" className="button button-primary" style={{ width: '100%' }}>
            Entrar
          </button>
        </form>
        <div className="mt-3" style={{ fontSize: '0.8rem', color: '#6b7280' }}>
          <strong>Dica:</strong> usuário <code>admin</code> / senha <code>admin</code>
        </div>
      </div>
    </div>
  )
}