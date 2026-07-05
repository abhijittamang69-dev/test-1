import { Routes, Route } from 'react-router-dom'
import { useAuthStore } from './stores/authStore'
import MainLayout from './layouts/MainLayout'
import DashboardLayout from './layouts/DashboardLayout'

// Public Pages
import Home from './pages/Home/Home'
import About from './pages/About/About'
import Services from './pages/Services/Services'
import ServiceDetail from './pages/Services/ServiceDetail'
import Projects from './pages/Projects/Projects'
import ProjectDetail from './pages/Projects/ProjectDetail'
import Contact from './pages/Contact/Contact'
import BookService from './pages/BookService/BookService'
import GeneralEnquiry from './pages/GeneralEnquiry/GeneralEnquiry'
import SiteSurvey from './pages/SiteSurvey/SiteSurvey'

// Auth Pages
import Login from './pages/Auth/Login'
import Register from './pages/Auth/Register'

// Protected Pages
import CustomerDashboard from './pages/Customer/CustomerDashboard'
import AdminDashboard from './pages/Admin/AdminDashboard'
import TechnicianDashboard from './pages/Technician/TechnicianDashboard'

// Route Guards
import ProtectedRoute from './components/ProtectedRoute'

function App() {
  const { user } = useAuthStore()

  return (
    <Routes>
      {/* Public Routes */}
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/services/:slug" element={<ServiceDetail />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:slug" element={<ProjectDetail />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/book-service" element={<BookService />} />
        <Route path="/enquiry" element={<GeneralEnquiry />} />
        <Route path="/site-survey" element={<SiteSurvey />} />
      </Route>

      {/* Auth Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected Dashboard Routes */}
      <Route element={<ProtectedRoute />}>
        <Route element={<DashboardLayout />}>
          <Route path="/customer/*" element={<CustomerDashboard />} />
          <Route path="/technician/*" element={<TechnicianDashboard />} />
          <Route path="/admin/*" element={<AdminDashboard />} />
        </Route>
      </Route>
    </Routes>
  )
}

export default App
