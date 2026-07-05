import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Calendar, CheckCircle, Clock, DollarSign } from 'lucide-react'
import api from '../../services/api'

export default function TechnicianDashboard() {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const { data } = await api.get('/dashboard/technician')
      setStats(data)
    } catch (error) {
      console.error('Failed to fetch stats')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin w-8 h-8 border-4 border-primary-600 border-t-transparent rounded-full"></div>
      </div>
    )
  }

  const statCards = [
    { title: 'Assigned Jobs', value: stats?.stats?.assignedBookings || 0, icon: Calendar, color: 'bg-blue-50 text-blue-600' },
    { title: 'Completed', value: stats?.stats?.completedBookings || 0, icon: CheckCircle, color: 'bg-green-50 text-green-600' },
    { title: 'In Progress', value: stats?.stats?.inProgressBookings || 0, icon: Clock, color: 'bg-orange-50 text-orange-600' },
    { title: 'Revenue', value: `$${(stats?.stats?.totalRevenue || 0).toLocaleString()}`, icon: DollarSign, color: 'bg-purple-50 text-purple-600' },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Technician Dashboard</h1>
        <p className="text-gray-600">Manage your assigned jobs and track your performance.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card) => {
          const Icon = card.icon
          return (
            <div key={card.title} className="card">
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${card.color}`}>
                  <Icon size={24} />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-900">{card.value}</p>
                  <p className="text-gray-500 text-sm">{card.title}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Upcoming Jobs */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Upcoming Jobs</h3>
          <Link to="/technician/jobs" className="text-primary-600 text-sm font-medium hover:text-primary-700">
            View All
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Booking #</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Service</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Customer</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Date</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Status</th>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-500">Action</th>
              </tr>
            </thead>
            <tbody>
              {(stats?.upcomingBookings || []).map((booking) => (
                <tr key={booking._id} className="border-b border-gray-100 last:border-0 hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium text-gray-900">{booking.bookingNumber}</td>
                  <td className="py-3 px-4 text-gray-600">{booking.service?.title}</td>
                  <td className="py-3 px-4 text-gray-600">{booking.customer?.name}</td>
                  <td className="py-3 px-4 text-gray-600">
                    {new Date(booking.scheduledDate).toLocaleDateString()} {booking.scheduledTime}
                  </td>
                  <td className="py-3 px-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${
                      booking.status === 'in-progress' ? 'bg-blue-100 text-blue-700' :
                      booking.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {booking.status}
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    <button className="text-primary-600 hover:text-primary-700 font-medium text-sm">
                      View Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
