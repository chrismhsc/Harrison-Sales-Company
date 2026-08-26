import Layout from '../components/Layout'
import Link from 'next/link'

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-uk-blue to-uk-blue-dark text-white py-24 relative overflow-hidden">
        {/* Background wire pattern (subtle) */}
        <div className="absolute inset-0 opacity-5">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <circle cx="20" cy="20" r="2" fill="white" />
            <circle cx="80" cy="80" r="2" fill="white" />
            <circle cx="80" cy="20" r="2" fill="white" />
            <circle cx="20" cy="80" r="2" fill="white" />
            <line x1="20" y1="20" x2="80" y2="80" stroke="white" />
            <line x1="20" y1="80" x2="80" y2="20" stroke="white" />
          </svg>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Electrical Manufacturers Representatives
            </h1>
            <p className="text-2xl md:text-3xl mb-8 text-gray-100 font-light">
              Serving Kentucky
            </p>
            <p className="text-lg md:text-xl mb-12 text-gray-200 max-w-2xl">
              Representing the highest quality electrical product manufacturers, delivering solutions to distributors across Kentucky and Southern Indiana for over 20 years.
            </p>

            {/* NEMRA Badge */}
            <div className="mb-12 flex items-center space-x-3">
              <div className="bg-white rounded-lg px-4 py-2 flex items-center justify-center">
                <img
                  src="/logos/nemra.png"
                  alt="NEMRA Member"
                  className="h-8 w-auto"
                  onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'block' }}
                />
                <p className="hidden text-sm font-semibold text-uk-blue">NEMRA Member</p>
              </div>
              <div className="bg-white bg-opacity-20 backdrop-blur px-4 py-2 rounded-lg">
                <p className="text-sm font-semibold">20 Years Experience</p>
              </div>
            </div>

            {/* Primary CTA */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact" className="btn-primary bg-white text-uk-blue hover:bg-gray-100 text-center">
                Contact Us
              </Link>
              <Link href="/line-card" className="btn-secondary-inverse text-center">
                View Line Card
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Manufacturers Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-uk-blue mb-4 text-center">Representing Premium Manufacturers</h2>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            We partner with industry-leading manufacturers to provide distributors with reliable, high-quality electrical products and superior service.
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {['Alan Wire', 'Wheatland Tube', 'Ideal Industries', 'Teddico/BWF', 'Anamet', 'M & W Electric', 'Titan 3', 'Electric Avenue'].map((m, i) => (
              <div key={i} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow border-l-4 border-uk-blue">
                <p className="font-semibold text-uk-blue text-center text-sm">{m}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Area Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-uk-blue mb-6">Service Area</h2>
              <div className="space-y-4">
                <div className="flex items-start space-x-4">
                  <svg className="w-6 h-6 text-uk-blue flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <h3 className="font-semibold text-lg text-gray-900">Kentucky Territory</h3>
                    <p className="text-gray-600">All territory within the State of Kentucky</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <svg className="w-6 h-6 text-uk-blue flex-shrink-0 mt-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  <div>
                    <h3 className="font-semibold text-lg text-gray-900">Southern Indiana</h3>
                    <p className="text-gray-600">Bottom half of Clark County, Indiana (select lines)</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gradient-to-br from-uk-blue to-uk-blue-dark text-white p-8 rounded-lg shadow-lg">
              <h3 className="text-2xl font-bold mb-6">Who We Serve</h3>
              <ul className="space-y-3">
                <li className="flex items-center space-x-2">
                  <span className="text-2xl">✓</span>
                  <span>Electrical Distributors</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="text-2xl">✓</span>
                  <span>Regional Supply Houses</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="text-2xl">✓</span>
                  <span>Master Distributors</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="text-2xl">✓</span>
                  <span>Industrial Suppliers</span>
                </li>
              </ul>
              <p className="mt-6 text-sm text-gray-200 italic">We sell to electrical distributors only. We do not sell directly to the public.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Preview Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-uk-blue mb-12">Ready to Connect?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white p-8 rounded-lg shadow-md border-t-4 border-uk-blue">
              <h3 className="text-2xl font-bold text-uk-blue mb-4">Chris McCarthy</h3>
              <p className="text-gray-600 mb-4">Inside Sales (Primary Contact)</p>
              <p className="text-2xl font-bold text-uk-blue mb-2">859-550-1980</p>
              <p className="text-gray-600">chrism@harrisonsalescompany.com</p>
            </div>
            
            <div className="bg-white p-8 rounded-lg shadow-md border-t-4 border-uk-blue">
              <h3 className="text-2xl font-bold text-uk-blue mb-4">Dale Harrison</h3>
              <p className="text-gray-600 mb-4">Outside Sales / Owner</p>
              <p className="text-2xl font-bold text-uk-blue mb-2">859-509-6671</p>
              <p className="text-gray-600">daleharrison@harrisonsalescompany.com</p>
            </div>
          </div>

          <Link href="/contact" className="btn-primary bg-uk-blue hover:bg-uk-blue-dark inline-block">
            Send Us a Message
          </Link>
        </div>
      </section>
    </Layout>
  )
}
