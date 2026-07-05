import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../../services/api'

export default function Projects() {
  const [projects, setProjects] = useState([])

  useEffect(() => {
    api.get('/projects').then(res => setProjects(res.data.projects || [])).catch(() => {})
  }, [])

  return (
    <div className="min-h-screen bg-gray-50 py-20">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-4xl font-bold text-gray-900 mb-8 text-center">Our Projects</h1>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map(p => (
            <Link key={p._id} to={`/projects/${p.slug}`} className="card hover:shadow-lg transition-shadow">
              <h3 className="text-xl font-semibold text-gray-900">{p.title}</h3>
              <p className="text-gray-600 mt-2 line-clamp-2">{p.description}</p>
              <span className="inline-block mt-4 px-3 py-1 bg-primary-100 text-primary-700 text-sm rounded-full capitalize">
                {p.category}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}