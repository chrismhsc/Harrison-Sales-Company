import Link from 'next/link'
import { useState } from 'react'

export default function Layout({ children }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Header */}
      <header className="bg-uk-blue text-white sticky top-0 z-50 shadow-md print:hidden">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          <Link href="/" className="flex items-center">
            <img
              src="/logo.svg"
              alt="Harrison Sales Company"
              className="h-12 w-auto"
              onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'flex' }}
            />
            <div className="hidden items-center space-x-3">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-7 h-7 text-uk-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <span className="text-lg font-bold leading-tight">HARRISON<br/>SALES COMPANY</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/" className="hover:text-gray-200 transition-colors font-medium">Home</Link>
            <Link href="/line-card" className="hover:text-gray-200 transition-colors font-medium">Line Card</Link>
            <Link href="/catalogs" className="hover:text-gray-200 transition-colors font-medium">Catalogs</Link>
            <Link href="/contact" className="hover:text-gray-200 transition-colors font-medium">Contact</Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden inline-flex items-center justify-center p-2 rounded-md hover:bg-uk-blue-light transition-colors"
          >
            <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={mobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </nav>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-uk-blue-light">
            <Link href="/" className="block px-4 py-2 hover:bg-uk-blue-light transition-colors">Home</Link>
            <Link href="/line-card" className="block px-4 py-2 hover:bg-uk-blue-light transition-colors">Line Card</Link>
            <Link href="/catalogs" className="block px-4 py-2 hover:bg-uk-blue-light transition-colors">Catalogs</Link>
            <Link href="/contact" className="block px-4 py-2 hover:bg-uk-blue-light transition-colors">Contact</Link>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-uk-blue text-white mt-16 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-lg mb-4">Harrison Sales Company</h3>
              <p className="text-gray-100">Electrical manufacturers representatives serving Kentucky and Southern Indiana.</p>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4">Service Area</h3>
              <p className="text-gray-100">Kentucky (all territory)<br/>Bottom half of Clark County, Indiana</p>
            </div>
            <div>
              <h3 className="font-bold text-lg mb-4">Contact</h3>
              <p className="text-gray-100">
                Chris McCarthy (Inside): 859-550-1980<br/>
                Dale Harrison (Outside): 859-509-6671
              </p>
            </div>
          </div>
          <div className="border-t border-uk-blue-light pt-8 text-center text-gray-100 text-sm">
            <p>&copy; {new Date().getFullYear()} Harrison Sales Company. All rights reserved. NEMRA Member.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
