import { NavLink, Outlet } from 'react-router-dom'
import './DashboardLayout.css'

const menuItems = [
  { label: 'Dashboard', path: '/' },
  { label: 'Empresas', path: '/empresas' },
  { label: 'Productos', path: '/productos' },
  { label: 'Horarios', path: '/horarios' },
  { label: 'Promociones', path: '/promociones' },
  { label: 'WhatsApp', path: '/whatsapp' },
  { label: 'Configuración IA', path: '/ia' },
]

function DashboardLayout() {
  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-title">NDI AI</span>
          <span className="brand-subtitle">Asistentes inteligentes</span>
        </div>

        <nav className="sidebar-nav">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                isActive ? 'nav-link nav-link-active' : 'nav-link'
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  )
}

export default DashboardLayout