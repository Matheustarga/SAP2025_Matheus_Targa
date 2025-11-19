import React from 'react'
import { NavLink, useNavigate } from 'react-router-dom'

export default function Layout({ children }) {
  const navigate = useNavigate()
  const currentUser = localStorage.getItem('currentUser') || 'Usuário'

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated')
    localStorage.removeItem('currentUser')
    navigate('/login')
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-title">Estoque Ferramentas</div>
        <nav className="sidebar-nav">
          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              'sidebar-link' + (isActive ? ' active' : '')
            }
          >
            Dashboard
          </NavLink>
          <NavLink
            to="/products"
            className={({ isActive }) =>
              'sidebar-link' + (isActive ? ' active' : '')
            }
          >
            Cadastro de Produtos
          </NavLink>
          <NavLink
            to="/movements"
            className={({ isActive }) =>
              'sidebar-link' + (isActive ? ' active' : '')
            }
          >
            Gestão de Estoque
          </NavLink>
          <NavLink
            to="/alerts"
            className={({ isActive }) =>
              'sidebar-link' + (isActive ? ' active' : '')
            }
          >
            Alertas de Estoque
          </NavLink>
        </nav>
      </aside>
      <main className="app-main">
        <header className="app-header">
          <h1>Sistema de Estoque</h1>
          <div className="app-header-user">
            <span>{currentUser}</span>
            <button className="button button-outline" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </header>
        {children}
      </main>
    </div>
  )
}