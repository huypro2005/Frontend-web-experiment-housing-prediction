import { NavLink } from 'react-router-dom'
import ModelStatusBadge from '../common/ModelStatusBadge'
import { useRetrainStatus } from '../../hooks/useRetrainStatus'

const navItems = [
  { to: '/',               icon: '📊', label: 'Dashboard' },
  { to: '/predict',        icon: '🏠', label: 'Dự đoán giá' },
  { to: '/chat',           icon: '💬', label: 'Chatbot AI' },
  { to: '/admin/retrain',  icon: '⚙️', label: 'Quản lý Model' },
]

export default function Sidebar() {
  const { data, loading } = useRetrainStatus(true)

  return (
    <aside className="fixed left-0 top-0 h-screen w-60 bg-blue-900 flex flex-col z-20">
      {/* Logo */}
      <div className="px-5 py-6 border-b border-blue-800">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-blue-500 rounded-lg flex items-center justify-center text-white font-bold text-lg">
            B
          </div>
          <div>
            <div className="text-white font-semibold text-sm leading-tight">BĐS TP.HCM</div>
            <div className="text-blue-300 text-xs">Dự đoán giá</div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-blue-700 text-white'
                  : 'text-blue-200 hover:bg-blue-800 hover:text-white'
              }`
            }
          >
            <span className="text-base">{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>

      {/* Status */}
      <div className="px-4 py-4 border-t border-blue-800">
        <div className="text-blue-400 text-xs mb-2 font-medium uppercase tracking-wide">
          Trạng thái model
        </div>
        <ModelStatusBadge data={data} loading={loading} />
      </div>
    </aside>
  )
}
