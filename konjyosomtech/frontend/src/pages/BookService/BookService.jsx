import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Calendar, Clock, MapPin, FileText, ArrowLeft } from 'lucide-react'
import { useAuthStore } from '../../stores/authStore'
import api from '../../services/api'
import toast from 'react-hot-toast'

export default function BookService() {
  const { isAuthenticated } = useAuthStore()
  const navigate = useNavigate()
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    serviceId: '',
    scheduledDate: '',
    scheduledTime: '',
    location: { address: '', city: '' },
    description: '',
    priority: 'medium'
  })

  useEffect(() => {
    fetchServices()
  }, [])

  const fetchServices = async () => {
    try {
      const { data } = await api.get('/services')
      setServices(data.services)
    } catch (error) {
      console.error('Failed to fetch services')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!isAuthenticated) {
      toast.error('Please sign in to book a service')
      navigate('/login')
      return
    }

    setLoading(true)
    try {
      await api.post('/bookings', formData)
      toast.success('Service booked successfully!')
      navigate('/customer/bookings')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to book service')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-gray-600 hover:text-gray-900 mb-6"
        >
          <ArrowLeft size={18} />
          Back
        </button>

        <div className="card">
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900">Book a Service</h1>
            <p className="text-gray-600 mt-1">Fill in the details below to schedule your service</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Select Service *</label>
              <select
                required
                value={formData.serviceId}
                onChange={(e) => setFormData({ ...formData, serviceId: e.target.value })}
                className="input-field"
              >
                <option value="">Choose a service...</option>
                {services.map((service) => (
                  <option key={service._id} value={service._id}>
                    {service.title} - ${service.price}/{service.priceUnit}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Calendar size={16} className="inline mr-1" />
                  Preferred Date *
                </label>
                <input
                  type="date"
                  required
                  min={new Date().toISOString().split('T')[0]}
                  value={formData.scheduledDate}
                  onChange={(e) => setFormData({ ...formData, scheduledDate: e.target.value })}
                  className="input-field"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Clock size={16} className="inline mr-1" />
                  Preferred Time *
                </label>
                <input
                  type="time"
                  required
                  value={formData.scheduledTime}
                  onChange={(e) => setFormData({ ...formData, scheduledTime: e.target.value })}
                  className="input-field"
                />
              </div>
            </div>

            <div className="space-y-4">
              <label className="block text-sm font-medium text-gray-700">
                <MapPin size={16} className="inline mr-1" />
                Service Location *
              </label>
              <input
                type="text"
                required
                placeholder="Street address"
                value={formData.location.address}
                onChange={(e) => setFormData({
                  ...formData,
                  location: { ...formData.location, address: e.target.value }
                })}
                className="input-field"
              />
              <input
                type="text"
                required
                placeholder="City"
                value={formData.location.city}
                onChange={(e) => setFormData({
                  ...formData,
                  location: { ...formData.location, city: e.target.value }
                })}
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Priority Level</label>
              <div className="flex gap-4">
                {['low', 'medium', 'high', 'urgent'].map((priority) => (
                  <button
                    key={priority}
                    type="button"
                    onClick={() => setFormData({ ...formData, priority })}
                    className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${
                      formData.priority === priority
                        ? priority === 'urgent'
                          ? 'bg-red-600 text-white'
                          : priority === 'high'
                          ? 'bg-orange-500 text-white'
                          : 'bg-primary-600 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    {priority}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <FileText size={16} className="inline mr-1" />
                Description
              </label>
              <textarea
                rows={4}
                placeholder="Describe your requirements or any specific details..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="input-field resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary py-4 text-lg disabled:opacity-50"
            >
              {loading ? 'Booking...' : 'Book Service'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}
