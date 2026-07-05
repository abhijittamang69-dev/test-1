import { useParams } from 'react-router-dom'

export default function ProjectDetail() {
  const { slug } = useParams()
  return (
    <div className="min-h-screen bg-gray-50 py-20">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-900">Project: {slug}</h1>
        <p className="text-gray-600 mt-4">Project details page - implement with API fetch.</p>
      </div>
    </div>
  )
}