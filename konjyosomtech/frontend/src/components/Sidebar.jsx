import { Link, useLocation } from 'react-router-dom'
import { useAuthStore } from '../stores/authStore'
import {
  LayoutDashboard,
  Calendar,
  ClipboardList,
  MessageSquare,
  Settings,
  Users,
  Wrench,
  BarChart3,
  FileText,
  Home
} from 'lucide-react'

const menuItems = {
  admin: [
    { name: 'Dashboard', path: '/admin', icon: LayoutDashboard },
    { name: 'Bookings', path: '/admin/bookings', icon: Calendar },
    { name: 'Services', path: '/admin/services', icon: Wrench },
    { name: 'Projects', path: '/admin/projects', icon: ClipboardList },
    { name: 'Surveys', path: '/admin/surveys', icon: FileText },
    { name: 'Enquiries', path: '/admin/enquiries', icon: MessageSquare },
    { name: 'Users', path: '/admin/users', icon: Users },
    { name: 'Analytics', path: '/admin/analytics', icon: BarChart3 },
    { name: 'Settings', path: '/admin/settings', icon: Settings },
  ],
  technician: [
    { name: 'Dashboard', path: '/technician', icon: LayoutDashboard },
    { name: 'My Jobs', path: '/technician/jobs', icon: Calendar },
    { name: 'Surveys', path: '/technician/surveys', icon: FileText },
    { name: 'Profile', path: '/technician/profile', icon: Settings },
  ],
  customer: [
    { name: 'Dashboard', path: '/customer', icon: LayoutDashboard },
    { name: 'My Bookings', path: '/customer/bookings', icon: Calendar },
    { name: 'My Surveys', path: '/customer/surveys', icon: FileText },
    { name: 'Profile', path: '/customer/profile', icon: Settings },
  ],
}

export default function Sidebar() {
  const { user } = useAuthStore()
  const location = useLocation()
  const role = user?.role || 'customer'
  const items = menuItems[role] || menuItems.customer

  return (
    <aside className="fixed left-0 top-0 h-full w-64 bg-gray-900 text-white overflow-y-auto z-40">
      <div className="p-6">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">KT</span>
          </div>
          <span className="text-lg font-bold">KonjyosomTech</span>
        </Link>
      </div>

      <nav className="px-4 pb-6">
        <div className="mb-6">
          <p className="px-4 text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
            {role} Panel
          </p>
          {items.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.path
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-lg mb-1 transition-colors ${
                  isActive
                    ? 'bg-primary-600 text-white'
                    : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                }`}
              >
                <Icon size={20} />
                <span className="font-medium">{item.name}</span>
              </Link>
            )
          })}
        </div>

        <div className="border-t border-gray-800 pt-4">
          <Link
            to="/"
            className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-gray-800 hover:text-white transition-colors"
          >
            <Home size={20} />
            <span className="font-medium">Back to Site</span>
          </Link>
        </div>
      </nav>
    </aside>
  )
}
