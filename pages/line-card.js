import Layout from '../components/Layout'

const manufacturers = [
  {
    name: 'Advance Digital Cable (ADC)',
    logo: '/logos/adc.png',
    website: 'https://www.adcable.com',
    products: 'Electronic, Industrial, Automotive, Hook Up, PV Cable',
    usaMade: false,
    minOrder: '$300 Min Order',
    prepaid: '$3,000 Prepaid'
  },
  {
    name: 'Alan Wire',
    logo: '/logos/alan-wire.png',
    website: 'https://www.alanwire.com',
    products: 'Copper and aluminum building wire, Aluminum utility wire',
    usaMade: true,
    minOrder: 'No Min Order',
    prepaid: '3,500lbs Prepaid'
  },
  {
    name: 'Anamet Electrical',
    logo: '/logos/anamet.png',
    website: 'https://www.anacondasealtite.com',
    products: 'Sealtite conduit, specialty and fittings',
    usaMade: true,
    minOrder: '$200 Min Order',
    prepaid: '$1,500 Prepaid'
  },
  {
    name: 'E-Box',
    logo: '/logos/e-box.png',
    website: 'https://www.e-boxenclosures.com',
    products: 'Nema 1, 3, 3r, 4, 4x and 12 Enclosures and cabinets',
    usaMade: true,
    minOrder: '$100 Min Order',
    prepaid: '$1,500 Prepaid'
  }, 
  {
    name: 'Earthtronics',
    logo: '/logos/earthtronics.png',
    website: 'https://www.earthtronics.com',
    products: 'LED light fixtures, LED lamps, LED panels',
    usaMade: false,
    minOrder: 'No Min Order',
    prepaid: '$750 Prepaid Lamps / $1,500 Prepaid Fixtures'
  },
  {
    name: 'Electric Avenue',
    logo: '/logos/electric-avenue.png',
    website: 'https://www.goelectricave.com',
    products: 'EV Chargers and software for every EV',
    usaMade: false,
    minOrder: '$100 Min Order',
    prepaid: '$5,000 Prepaid'
  },
  {
    name: 'Ideal Industries',
    logo: '/logos/ideal.png',
    website: 'https://www.idealindustries.com',
    products: 'Wire connectors, tools, Grounding products, test/measurement',
    usaMade: false,
    minOrder: '$250 Min Order',
    prepaid: '$250 Prepaid'
  },
  {
    name: 'M & W Electric',
    logo: '/logos/mw-electric.png',
    website: 'https://www.mwelectricmfg.com',
    products: 'Conduit fittings, rigid/EMT, liquid tight fittings, grounding, poleline',
    usaMade: true,
    minOrder: '$100 Min Order',
    prepaid: '$1,000 Prepaid'
  },
  {
    name: 'PECO (Producto Electric Corp)',
    logo: '/logos/peco.png',
    website: 'https://www.peco-electric.com',
    products: 'Explosion proof fittings, nipples/couplings/elbows, connectors, PVC elbows',
    usaMade: false,
    minOrder: '$200 Min Order',
    prepaid: '$1,200 Prepaid'
  },
  {
    name: 'Teddico (BWF)',
    logo: '/logos/teddico.png',
    website: 'https://www.teddico.com',
    products: 'Weatherproof products and conduit elbows/nipples/couplings',
    usaMade: false,
    minOrder: '$100 Min Order',
    prepaid: '$1,000 Prepaid'
  },
  {
    name: 'Titan 3 Technology',
    logo: '/logos/titan3.png',
    website: 'https://www.titan3.com',
    products: 'PVC covers, fan boxes, Conduit bodies',
    usaMade: false,
    minOrder: '$2,000 Min Order',
    prepaid: '$2,000 Prepaid'
  },
  {
    name: 'Ventamatic',
    logo: '/logos/ventamatic.png',
    website: 'https://www.bvc.com',
    products: 'Bath and Industrial fans',
    usaMade: true,
    minOrder: '$100 Min Order',
    prepaid: '$2,000 Prepaid'
  },
  {
    name: 'Venture Lighting',
    logo: '/logos/venture-lighting.png',
    website: 'https://www.venturelighting.com',
    products: 'HID Lamps, LED lamps, LED Fixtures',
    usaMade: false,
    minOrder: '$100 Min Order',
    prepaid: '$2,000 Prepaid'
  },
  {
    name: 'Wheatland Tube',
    logo: '/logos/wheatland.png',
    website: 'https://www.wheatland.com',
    products: 'Steel and PVC conduit, strut, elbows/nipples/couplings',
    usaMade: true,
    minOrder: '10,000 lbs steel, 8,500lbs Combo',
    prepaid: '$15,000 PVC'
  }
]

function LogoBox({ mfg }) {
  return (
    <div className="w-32 h-14 flex items-center justify-start overflow-hidden flex-shrink-0">
      <img
        src={mfg.logo}
        alt={`${mfg.name} logo`}
        className="max-w-full max-h-full object-contain object-left"
        onError={(e) => { e.target.style.display = 'none'; e.target.nextSibling.style.display = 'block' }}
      />
      <span className="hidden text-[10px] font-semibold text-gray-500">{mfg.name}</span>
    </div>
  )
}

export default function LineCard() {
  return (
    <Layout>
      {/* Hero Section - screen only */}
      <section className="bg-uk-blue text-white py-12 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">Line Card</h1>
          <p className="text-lg text-gray-100">All manufacturers listed alphabetically</p>
        </div>
      </section>

      {/* ON-SCREEN interactive table */}
      <section className="py-16 print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <span className="bg-yellow-100 text-yellow-800 text-xs font-bold px-3 py-1 rounded-full">★ USA MADE</span>
              <p className="text-gray-600 text-sm">Product line includes USA-manufactured items</p>
            </div>
          </div>

          <div className="border border-gray-200 rounded-lg overflow-hidden">
            <table className="w-full text-sm border-collapse">
              <thead>
                <tr className="bg-uk-blue text-white">
                  <th className="text-left py-3 px-3 font-semibold w-32">Logo</th>
                  <th className="text-left py-3 px-3 font-semibold">Manufacturer</th>
                  <th className="text-left py-3 px-3 font-semibold">Product Categories</th>
                  <th className="text-left py-3 px-3 font-semibold">Minimum Order</th>
                  <th className="text-left py-3 px-3 font-semibold">Website</th>
                </tr>
              </thead>
              <tbody>
                {manufacturers.map((mfg, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="py-3 px-3 border-b border-gray-200">
                      <LogoBox mfg={mfg} />
                    </td>
                    <td className="py-3 px-3 border-b border-gray-200 font-semibold text-uk-blue">
                      {mfg.name}
                      {mfg.usaMade && <span className="ml-2 text-yellow-600">★ USA</span>}
                    </td>
                    <td className="py-3 px-3 border-b border-gray-200 text-gray-700">{mfg.products}</td>
                    <td className="py-3 px-3 border-b border-gray-200 text-gray-700">{mfg.minOrder} / {mfg.prepaid}</td>
                    <td className="py-3 px-3 border-b border-gray-200">
                      <a href={mfg.website} target="_blank" rel="noopener noreferrer" className="text-uk-blue font-semibold hover:underline">
                        Visit Site →
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-16 bg-gray-50 border border-gray-200 rounded-lg p-8 text-center">
            <h3 className="text-xl font-semibold text-uk-blue mb-4">Save or Print This Page</h3>
            <p className="text-gray-600 mb-6">Use the button below to print or save this line card as a single-page PDF.</p>
            <button onClick={() => window.print()} className="btn-primary bg-uk-blue hover:bg-uk-blue-dark">
              Print Line Card
            </button>
          </div>
        </div>
      </section>

      {/* PRINT-ONLY layout - mirrors the original one-page PDF line card */}
      <section className="hidden print:block">
        <div className="flex items-start justify-between mb-4">
          <h1 className="text-3xl font-bold text-uk-blue italic">Harrison Sales Company</h1>
          <p className="text-xs font-semibold text-gray-700 mt-1">★★★-USA MADE</p>
        </div>

        <div className="space-y-1">
          {manufacturers.map((mfg, idx) => (
            <div key={idx} className="flex items-center gap-4 py-1">
              <div className="w-28 flex items-center gap-1 flex-shrink-0">
                <LogoBox mfg={mfg} />
                {mfg.usaMade && <span className="text-[10px] font-bold text-gray-700">★★★</span>}
              </div>
              <div className="flex-1 text-[11px] text-gray-800 leading-tight">{mfg.products}</div>
              <div className="w-40 text-[11px] text-gray-800 leading-tight flex-shrink-0">
                <p>{mfg.minOrder}</p>
                <p>{mfg.prepaid}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-start justify-between mt-6 pt-4 border-t border-gray-300 text-[11px] text-gray-800">
          <div>
            <p className="font-semibold">Dale Harrison</p>
            <p className="underline">daleharrison@harrisonsalescompany.com</p>
            <p>859-509-6671</p>
          </div>
          <div>
            <p className="font-semibold">Chris McCarthy</p>
            <p className="underline">chrism@harrisonsalescompany.com</p>
            <p>859-550-1980</p>
          </div>
        </div>
      </section>
    </Layout>
  )
}
