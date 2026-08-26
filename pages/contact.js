import Layout from '../components/Layout'
import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    message: ''
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // In production, this would send to a backend service
    // For now, show success message and open email client
    const mailtoLink = `mailto:chrism@harrisonsalescompany.com?subject=Website Contact from ${formData.name}&body=${encodeURIComponent(
      `Name: ${formData.name}\nCompany: ${formData.company}\nEmail: ${formData.email}\nPhone: ${formData.phone}\n\nMessage:\n${formData.message}`
    )}`
    window.location.href = mailtoLink
    setSubmitted(true)
    setTimeout(() => {
      setFormData({ name: '', company: '', email: '', phone: '', message: '' })
      setSubmitted(false)
    }, 2000)
  }

  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-uk-blue text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">Contact Us</h1>
          <p className="text-lg text-gray-100">Get in touch with our team</p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div>
              <h2 className="text-3xl font-bold text-uk-blue mb-8">Get In Touch</h2>

              {/* Chris McCarthy */}
              <div className="mb-12">
                <h3 className="text-2xl font-bold text-uk-blue mb-4">Chris McCarthy</h3>
                <p className="text-gray-600 mb-4 font-semibold">Inside Sales (Primary Contact)</p>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <svg className="w-6 h-6 text-uk-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <a href="tel:859-550-1980" className="text-lg font-semibold text-uk-blue hover:underline">
                      859-550-1980
                    </a>
                  </div>
                  <div className="flex items-center space-x-3">
                    <svg className="w-6 h-6 text-uk-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <a href="mailto:chrism@harrisonsalescompany.com" className="text-lg font-semibold text-uk-blue hover:underline">
                      chrism@harrisonsalescompany.com
                    </a>
                  </div>
                </div>
              </div>

              {/* Dale Harrison */}
              <div className="mb-12">
                <h3 className="text-2xl font-bold text-uk-blue mb-4">Dale Harrison</h3>
                <p className="text-gray-600 mb-4 font-semibold">Outside Sales / Owner</p>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <svg className="w-6 h-6 text-uk-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                    <a href="tel:859-509-6671" className="text-lg font-semibold text-uk-blue hover:underline">
                      859-509-6671
                    </a>
                  </div>
                  <div className="flex items-center space-x-3">
                    <svg className="w-6 h-6 text-uk-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <a href="mailto:daleharrison@harrisonsalescompany.com" className="text-lg font-semibold text-uk-blue hover:underline">
                      daleharrison@harrisonsalescompany.com
                    </a>
                  </div>
                </div>
              </div>

              {/* Quick Info */}
              <div className="bg-gray-50 border-l-4 border-uk-blue p-6 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-3">Service Area</h4>
                <p className="text-gray-700 mb-2">• <strong>Kentucky</strong> - All territory</p>
                <p className="text-gray-700">• <strong>Indiana</strong> - Bottom half of Clark County (select lines)</p>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <div className="bg-white rounded-lg shadow-lg border-t-4 border-uk-blue p-8">
                <h2 className="text-2xl font-bold text-uk-blue mb-6">Send a Message</h2>

                {submitted && (
                  <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
                    <p className="text-green-800 font-semibold">Thank you! Your message is ready to send.</p>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-gray-900 mb-2">
                      Your Name *
                    </label>
                    <input
                      id="name"
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-uk-blue transition-colors"
                      placeholder="John Smith"
                    />
                  </div>

                  <div>
                    <label htmlFor="company" className="block text-sm font-semibold text-gray-900 mb-2">
                      Company/Distributor *
                    </label>
                    <input
                      id="company"
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-uk-blue transition-colors"
                      placeholder="ABC Electric Supply"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-gray-900 mb-2">
                      Email *
                    </label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-uk-blue transition-colors"
                      placeholder="john@abcelectric.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-gray-900 mb-2">
                      Phone
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-uk-blue transition-colors"
                      placeholder="(555) 555-5555"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-gray-900 mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows="5"
                      className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-uk-blue transition-colors"
                      placeholder="Tell us about your needs..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn-primary bg-uk-blue hover:bg-uk-blue-dark w-full"
                  >
                    Send Message
                  </button>
                </form>

                <p className="text-sm text-gray-600 text-center mt-6">
                  * Required fields
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Business Hours */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-2xl font-bold text-uk-blue mb-6">Response Times</h3>
          <p className="text-gray-700 max-w-2xl mx-auto">
            We typically respond to inquiries within 24 business hours. For urgent matters, please call directly.
          </p>
        </div>
      </section>
    </Layout>
  )
}
