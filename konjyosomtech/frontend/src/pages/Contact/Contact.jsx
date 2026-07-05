export default function Contact() {
  return (
    <div className="min-h-screen bg-gray-50 py-20">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">Contact Us</h1>
        <p className="text-lg text-gray-600">
          Get in touch with our team for any inquiries or support.
        </p>
        <div className="mt-8 grid md:grid-cols-3 gap-6 text-left">
          <div className="card">
            <h3 className="font-semibold text-gray-900 mb-2">Email</h3>
            <p className="text-gray-600">info@konjyosomtech.com</p>
          </div>
          <div className="card">
            <h3 className="font-semibold text-gray-900 mb-2">Phone</h3>
            <p className="text-gray-600">+1 (555) 123-4567</p>
          </div>
          <div className="card">
            <h3 className="font-semibold text-gray-900 mb-2">Address</h3>
            <p className="text-gray-600">123 Tech Street, Digital City</p>
          </div>
        </div>
      </div>
    </div>
  )
}