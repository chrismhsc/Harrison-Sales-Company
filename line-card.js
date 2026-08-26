import Layout from '../components/Layout'

const manufacturers = [
  {
    name: 'Advance Digital Cable (ADC)',
    website: 'https://www.adcable.com',
    products: 'Electronic, Industrial, Automotive, Hook-up, PV Cable',
    usaMade: false,
    minOrder: '$300 Min / $3,000 Prepaid'
  },
  {
    name: 'Alan Wire',
    website: 'https://www.alanwire.com',
    products: 'Copper & Aluminum Building Wire, Aluminum Utility Wire',
    usaMade: true,
    minOrder: 'No Min / 3,500 lbs Prepaid'
  },
  {
    name: 'Anamet Electrical',
    website: 'https://www.anacondasealtite.com',
    products: 'Sealtite Conduit, Specialty & Fittings',
    usaMade: true,
    minOrder: '$200 Min / $1,500 Prepaid'
  },
  {
    name: 'E-Box',
    website: 'https://www.e-boxmfg.com',
    products: 'NEMA 1, 3, 3R, 4, 4X, 12 Enclosures & Cabinets',
    usaMade: true,
    minOrder: '$100 Min / $1,500 Prepaid'
  },
  {
    name: 'Electric Avenue',
    website: 'https://www.goelectricave.com',
    products: 'EV Chargers & Software',
    usaMade: false,
    minOrder: '$100 Min / $5,000 Prepaid'
  },
  {
    name: 'Ideal Industries',
    website: 'https://www.idealindustries.com',
    products: 'Wire Connectors, Tools, Grounding, Test & Measurement',
    usaMade: false,
    minOrder: '$250 Min / $250 Prepaid'
  },
  {
    name: 'M & W Electric',
    website: 'https://www.mwelectricmfg.com',
    products: 'Conduit Fittings, Rigid/EMT, Liquid Tight, Grounding, Poleline',
    usaMade: true,
    minOrder: '$100 Min / $1,000 Prepaid'
  },
  {
    name: 'Teddico (BWF)',
    website: 'https://www.teddico.com',
    products: 'Weatherproof Products, Conduit Elbows/Nipples/Couplings',
    usaMade: true,
    minOrder: '$100 Min / $1,000 Prepaid'
  },
  {
    name: 'Titan 3 Technology',
    website: 'https://www.titan3.com',
    products: 'PVC Covers, Fan Boxes, Conduit Bodies',
    usaMade: false,
    minOrder: '$2,000 Min / $2,000 Prepaid'
  },
  {
    name: 'Ventamatic',
    website: 'https://www.ventamatic.com',
    products: 'Bath & Industrial Fans',
    usaMade: false,
    minOrder: '$100 Min / $2,000 Prepaid'
  },
  {
    name: 'Venture Lighting',
    website: 'https://www.venturelighting.com',
    products: 'HID Lamps, LED Lamps, LED Fixtures',
    usaMade: false,
    minOrder: '$100 Min / $2,000 Prepaid'
  },
  {
    name: 'Wheatland Tube',
    website: 'https://www.wheatland.com',
    products: 'Steel & PVC Conduit, Strut, Elbows/Nipples/Couplings',
    usaMade: true,
    minOrder: '10,000 lbs Steel / 8,500 lbs Combo / $15,000 PVC'
  }
]

export default function LineCard() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-uk-blue text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">Line Card</h1>
          <p className="text-lg text-gray-100">All manufacturers listed alphabetically</p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Legend */}
          <div className="mb-12 flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <span className="bg-yellow-100 text-yellow-800 text-xs font-bold px-3 py-1 rounded-full">★ USA MADE</span>
              <p className="text-gray-600 text-sm">Product line includes USA-manufactured items</p>
            </div>
          </div>

          {/* Manufacturers Grid */}
          <div className="grid grid-cols-1 gap-6">
            {manufacturers.map((mfg, idx) => (
              <div
                key={idx}
                className="bg-white border-l-4 border-uk-blue rounded-lg shadow-md hover:shadow-lg transition-shadow p-8"
              >
                <div className="flex items-start justify-between mb-4 flex-wrap gap-4">
                  <div>
                    <h3 className="text-2xl font-bold text-uk-blue mb-2">{mfg.name}</h3>
                    {mfg.usaMade && (
                      <div className="mb-2">
                        <span className="bg-yellow-100 text-yellow-800 text-xs font-bold px-3 py-1 rounded-full">★ USA MADE</span>
                      </div>
                    )}
                  </div>
                  <a
                    href={mfg.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary bg-uk-blue hover:bg-uk-blue-dark text-white"
                  >
                    Visit Website
                  </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Product Categories</h4>
                    <p className="text-gray-700">{mfg.products}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-2">Minimum Order</h4>
                    <p className="text-gray-700">{mfg.minOrder}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Print Instructions */}
          <div className="mt-16 bg-gray-50 border border-gray-200 rounded-lg p-8 text-center">
            <h3 className="text-xl font-semibold text-uk-blue mb-4">Save or Print This Page</h3>
            <p className="text-gray-600 mb-6">Use your browser's print or save function to download this line card as a PDF for easy reference.</p>
            <button
              onClick={() => window.print()}
              className="btn-primary bg-uk-blue hover:bg-uk-blue-dark"
            >
              Print Line Card
            </button>
          </div>
        </div>
      </section>
    </Layout>
  )
}
