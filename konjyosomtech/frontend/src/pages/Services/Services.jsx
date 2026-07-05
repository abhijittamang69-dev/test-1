import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Wifi, Shield, Cloud, Code, Cpu, Headphones } from 'lucide-react'
import api from '../../services/api'

const categoryIcons = {
  networking: Wifi,
  security: Shield,
  cloud: Cloud,
  software: Code,
  hardware: Cpu,
  consulting: Headphones,
}

const categoryColors = {
  networking: 'bg-blue-50 text-blue-600',
  security: 'bg-red-50 text-red-600',
  cloud: 'bg-sky-50 text-sky-600',
  software: 'bg-purple-50 text-purple-600',
  hardware: 'bg-orange-50 text-orange-600',
  consulting: 'bg-green-50 text-green-600',
}

export default function Services() {
  const [services, setServices] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeCategory, setActiveCategory] = useState('all')

  useEffect(() => {
    fetchServices()
  }, [activeCategory])

  const fetchServices = async () => {
    try {
      const params = activeCategory !== 'all' ? { category: activeCategory } : {}
      const { data } = await api.get('/services', { params })
      setServices(data.services)
    } catch (error) {
      console.error('Failed to fetch services:', error)
    } finally {
      setLoading(false)
    }
  }

  const categories = ['all', 'networking', 'security', 'cloud', 'software', 'hardware', 'consulting']

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h1>
          <p className="text-lg text-gray-600 max-w-2xl">
            Comprehensive technology solutions tailored to your business needs. 
            From infrastructure to security, we have got you covered.
          </p>
        </div>
      </div>

      {/* Category Filter */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap gap-3">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium capitalize transition-colors ${
                activeCategory === cat
                  ? 'bg-primary-600 text-white'
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="card animate-pulse">
                <div className="h-48 bg-gray-200 rounded-lg mb-4"></div>
                <div className="h-6 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                <div className="h-4 bg-gray-200 rounded w-2/3"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => {
              const Icon = categoryIcons[service.category] || Cpu
              const colorClass = categoryColors[service.category] || 'bg-gray-50 text-gray-600'
              return (
                <div key={service._id} className="card hover:shadow-lg transition-shadow group">
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${colorClass}`}>
                      <Icon size={24} />
                    </div>
                    {service.isFeatured && (
                      <span className="px-3 py-1 bg-primary-100 text-primary-700 text-xs font-medium rounded-full">
                        Featured
                      </span>
                    )}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{service.title}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-2">{service.shortDescription}</p>

                  {service.features && service.features.length > 0 && (
                    <ul className="space-y-2 mb-6">
                      {service.features.slice(0, 3).map((feature, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                          <div className="w-1.5 h-1.5 bg-primary-500 rounded-full"></div>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div>
                      <span className="text-2xl font-bold text-primary-600">${service.price}</span>
                      <span className="text-gray-500 text-sm">/{service.priceUnit}</span>
                    </div>
                    <Link
                      to={`/services/${service.slug}`}
                      className="flex items-center gap-2 text-primary-600 font-medium hover:text-primary-700"
                    >
                      Details
                      <ArrowRight size={18} />
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
