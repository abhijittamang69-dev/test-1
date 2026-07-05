import { Link } from 'react-router-dom'
import { ArrowRight, Shield, Wifi, Cloud, Code, Cpu, Headphones, CheckCircle, Star } from 'lucide-react'

const features = [
  {
    icon: Wifi,
    title: 'Network Solutions',
    description: 'Enterprise-grade networking infrastructure design, implementation, and management.',
  },
  {
    icon: Shield,
    title: 'Cyber Security',
    description: 'Comprehensive security audits, threat detection, and protection strategies.',
  },
  {
    icon: Cloud,
    title: 'Cloud Services',
    description: 'Cloud migration, management, and optimization for scalable infrastructure.',
  },
  {
    icon: Code,
    title: 'Software Development',
    description: 'Custom software solutions tailored to your business requirements.',
  },
  {
    icon: Cpu,
    title: 'Hardware Support',
    description: 'Professional hardware installation, maintenance, and repair services.',
  },
  {
    icon: Headphones,
    title: 'IT Consulting',
    description: 'Strategic technology consulting to drive digital transformation.',
  },
]

const stats = [
  { value: '500+', label: 'Projects Completed' },
  { value: '98%', label: 'Client Satisfaction' },
  { value: '50+', label: 'Expert Technicians' },
  { value: '10+', label: 'Years Experience' },
]

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'CTO, TechCorp Inc.',
    content: 'KonjyosomTech transformed our entire IT infrastructure. Their team is professional, responsive, and incredibly skilled.',
    rating: 5,
  },
  {
    name: 'Michael Chen',
    role: 'Director, Global Solutions',
    content: 'The cybersecurity solutions they implemented have given us peace of mind. Highly recommended for any business.',
    rating: 5,
  },
  {
    name: 'Amanda Rodriguez',
    role: 'Operations Manager, RetailPlus',
    content: 'From network setup to ongoing support, they have been an invaluable partner in our digital journey.',
    rating: 5,
  },
]

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-primary-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80')] opacity-10 bg-cover bg-center"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-500/20 rounded-full text-primary-300 text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-primary-400 rounded-full animate-pulse"></span>
              Trusted by 500+ businesses worldwide
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
              Technology Solutions That
              <span className="text-primary-400"> Drive Growth</span>
            </h1>
            <p className="text-lg sm:text-xl text-gray-300 mb-8 max-w-2xl">
              From network infrastructure to cybersecurity, we deliver comprehensive IT solutions 
              that empower your business to thrive in the digital age.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/services" className="btn-primary inline-flex items-center gap-2">
                Explore Services
                <ArrowRight size={18} />
              </Link>
              <Link to="/book-service" className="px-6 py-3 bg-white/10 text-white font-medium rounded-lg hover:bg-white/20 transition-colors backdrop-blur-sm">
                Book a Service
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-gray-50 to-transparent"></div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl sm:text-4xl font-bold text-primary-600">{stat.value}</p>
                <p className="text-gray-600 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Comprehensive technology solutions designed to meet the unique needs of your business
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature) => {
              const Icon = feature.icon
              return (
                <div key={feature.title} className="card hover:shadow-lg transition-shadow group">
                  <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary-600 transition-colors">
                    <Icon size={24} className="text-primary-600 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              )
            })}
          </div>
          <div className="text-center mt-12">
            <Link to="/services" className="btn-primary inline-flex items-center gap-2">
              View All Services
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
                Why Choose KonjyosomTech?
              </h2>
              <p className="text-gray-600 mb-8">
                We combine technical expertise with a customer-first approach to deliver solutions 
                that not only solve problems but drive your business forward.
              </p>
              <div className="space-y-4">
                {[
                  'Certified experts with 10+ years experience',
                  '24/7 support and monitoring',
                  'Customized solutions for your needs',
                  'Transparent pricing with no hidden fees',
                  'Proven track record of success',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle size={20} className="text-secondary-500 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-primary-100 to-secondary-100 rounded-2xl flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="text-6xl font-bold text-primary-600 mb-2">500+</div>
                  <div className="text-xl text-gray-700">Happy Clients</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">What Our Clients Say</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Do not just take our word for it — hear from businesses we have helped succeed
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <div key={testimonial.name} className="card">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={18} className="text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-700 mb-6 italic">"{testimonial.content}"</p>
                <div>
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to Transform Your Business?
          </h2>
          <p className="text-primary-100 text-lg mb-8 max-w-2xl mx-auto">
            Get started with a free consultation and discover how our technology solutions 
            can help you achieve your goals.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/book-service" className="px-8 py-4 bg-white text-primary-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors">
              Book a Service
            </Link>
            <Link to="/contact" className="px-8 py-4 bg-primary-700 text-white font-semibold rounded-lg hover:bg-primary-800 transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
