import { useEffect, useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { Home, Dumbbell, CalendarCheck, Sprout, LineChart, Moon, Sun, LogOut } from 'lucide-react'
import { useAuthStore } from '../context/authStore'
import AsistentePosturaModal from './AsistentePosturaModal'

const NAV_ITEMS = [
  { to: '/', label: 'Inicio', icon: Home },
  { to: '/plan', label: 'Mi plan', icon: CalendarCheck },
  { to: '/ejercicios', label: 'Ejercicios', icon: Dumbbell },
  { to: '/bienestar', label: 'Bienestar diario', icon: Sprout },
  { to: '/estadisticas', label: 'Progreso', icon: LineChart }
]

export default function Layout({ children }) {
  const [dark, setDark] = useState(() => localStorage.getItem('vida-activa-theme') === 'dark')
  const { usuario, logout } = useAuthStore()
  const navigate = useNavigate()

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('vida-activa-theme', dark ? 'dark' : 'light')
  }, [dark])

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Navegacion lateral en escritorio, inferior en movil: siempre visible y con texto claro */}
      <nav
        aria-label="Navegacion principal"
        className="order-2 md:order-1 md:w-64 bg-white dark:bg-sage-800 border-t md:border-t-0 md:border-r
                   border-sage-100 dark:border-sage-700 flex md:flex-col justify-around md:justify-start
                   md:py-8 md:px-4 fixed md:static bottom-0 left-0 right-0 z-20"
      >
        <div className="hidden md:block px-2 mb-8">
          <p className="font-display text-2xl font-bold text-sage-600 dark:text-sage-200">Vida Activa</p>
          {usuario && <p className="text-sm text-sage-500 dark:text-sage-400 mt-1">Hola, {usuario.nombre.split(' ')[0]}</p>}
        </div>

        <ul className="flex md:flex-col w-full justify-around md:justify-start md:gap-1">
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
            <li key={to} className="flex-1 md:flex-none">
              <NavLink
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `flex md:flex-row flex-col items-center gap-1 md:gap-3 py-2.5 md:py-3 px-2 md:px-4 rounded-xl2
                   text-xs md:text-base font-medium transition-colors ${
                     isActive
                       ? 'text-sage-700 bg-sage-100 dark:text-sage-50 dark:bg-sage-700'
                       : 'text-sage-500 dark:text-sage-400 hover:bg-sage-50 dark:hover:bg-sage-700/50'
                   }`
                }
              >
                <Icon size={22} aria-hidden="true" />
                <span>{label}</span>
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex flex-col gap-2 mt-auto pt-6 border-t border-sage-100 dark:border-sage-700">
          <button onClick={() => setDark((d) => !d)} className="btn-secondary justify-start" aria-pressed={dark}>
            {dark ? <Sun size={20} /> : <Moon size={20} />}
            {dark ? 'Modo claro' : 'Modo oscuro'}
          </button>
          <button onClick={handleLogout} className="btn-secondary justify-start">
            <LogOut size={20} />
            Cerrar sesion
          </button>
        </div>
      </nav>

      <main className="order-1 md:order-2 flex-1 px-4 py-6 md:px-10 md:py-10 pb-24 md:pb-10 max-w-5xl mx-auto w-full">
        {children}
      </main>

      <AsistentePosturaModal />
    </div>
  )
}
