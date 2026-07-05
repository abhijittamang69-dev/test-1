import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../../stores/authStore'
import api from '../../services/api'
import toast from 'react-hot-toast'

export default function SiteSurvey() {
  const { isAuthenticated } = useAuthStore()
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    surveyType: 'site',
    location: { address: '', city: '' },
    description: ''
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!isAuthenticated) {
      toast.error('Please sign in to request a site survey')
      navigate('/login')
      return
    }
    try {
      await api.post('/surveys', formData)
      toast.success('Site survey requested successfully!')
      navigate('/customer/surveys')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Request failed')
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-3xl mx-auto px-4">
        <div className="card">
          <h1 className="text-2xl font-bold text-gray-900 mb-6">Request Site Survey</h1>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Survey Type</label>
              <select
                value={formData.surveyType}
                onChange={(e) => setFormData({ ...formData, surveyType: e.target.value })}
                className="input-field"
              >
                <option value="site">Site Survey</option>
                <option value="network">Network Survey</option>
                <option value="security">Security Assessment</option>
                <option value="infrastructure">Infrastructure Audit</option>
              </select>
            </div>
            <div className="space-y-4">
              <input
                type="text" required placeholder="Address"
                value={formData.location.address}
                onChange={(e) => setFormData({ ...formData, location: { ...formData.location, address: e.target.value } })}
                className="input-field"
              />
              <input
                type="text" required placeholder="City"
                value={formData.location.city}
                onChange={(e) => setFormData({ ...formData, location: { ...formData.location, city: e.target.value } })}
                className="input-field"
              />
            </div>
            <textarea
              rows={4} placeholder="Additional details..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="input-field resize-none"
            />
            <button type="submit" className="w-full btn-primary py-4">Request Survey</button>
          </form>
        </div>
      </div>
    </div>
  )
}