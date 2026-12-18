import Layout from '../components/Layout'
import { useState } from 'react'

const catalogsByMfg = {
  'Alan Wire': [
    { title: 'THHN Copper Spec Sheet', file: 'THHN-Spec.pdf' },
    { title: 'Aluminum THHN Spec Sheet', file: 'Aluminum-THHN-Spec.pdf' },
    { title: 'TFFN Spec Sheet', file: 'TFFN-Spec.pdf' },
    { title: 'MTW Spec Sheet', file: 'MTW-Spec.pdf' },
    { title: 'XHHW-2 Aluminum Spec Sheet', file: 'XHHW-2-Aluminum_Spec.pdf' },
    { title: 'XHHW-2 Copper Spec Sheet', file: 'XHHW-2-Copper-Spec.pdf' },
    { title: 'NMB 600V Spec Sheet', file: 'NMB-600V-Spec.pdf' },
    { title: 'Bare Copper Spec Sheet', file: 'Bare-Copper-Spec.pdf' },
    { title: 'Bare Copper Stranded Spec Sheet', file: 'Bare-Copper-Stranded-Spec.pdf' },
    { title: 'USE-2/RHH/RHW-2 Aluminum', file: 'USE-2-RHH-RHW-2-Aluminum.pdf' },
    { title: 'USE-2/RHH/RHW-2 Copper', file: 'use2-rhh-rhw2-copper.pdf' }
  ],
  'Advance Digital Cable (ADC)': [
    { title: 'ADC Cable Catalog', file: 'Advance Digital Cable Catalog.pdf' }
  ],
  'Anamet Electrical': [
    { title: 'Anamet Sealtite Catalog 2025', file: 'Anamet-Catalog.pdf' }
  ],  
  'Earthtronics': [
    { title: 'Earthtronics Catalog', file: 'Earthtronics_Catalog.pdf' },
  ],
  'Electric Avenue': [
    { title: 'Electric Avenue EV Charger Catalog', file: 'Electric Avenue Catalog.pdf' }
  ],
  'Ideal Industries': [
    { title: 'Ideal Industries Comprehensive Catalog', file: 'Ideal Industries Catalog.pdf' }
  ],
  'M & W Electric': [
    { title: 'M & W Electric Catalog', file: 'MW Electric Catalog.pdf' }
  ],
  'PECO': [
    { title: 'PECO Product Catalog 2027', file: 'PECO-Product-Catalog-2027.pdf' },
    { title: 'PECO Cable Supports Sell Sheet 2027', file: 'PECO-Cable-Supports-Sell-Sheet-2027.pdf' },
    { title: 'PECO Rigid Long Elbows', file: 'Rigid-Long-Elbows.pdf' }, 
    { title: 'PECO Hazardous Location Brochure', file: 'PECO-Hazardous-Location-Brochure.pdf' },
  ],
  'Teddico (BWF)': [
    { title: 'Teddico Elbows, Nipples & Couplings', file: 'Teddico Elbows Nipples Couplings.pdf' },
    { title: 'Teddico Weatherproof Products', file: 'Teddico Weatherproof Products Catalog.pdf' },
    { title: 'Teddico Nonmetallic Weatherproof', file: 'Teddico Nonmetallic Weatherproof Products.pdf' },
    { title: 'Teddico Fittings Catalog 2025', file: 'Teddico Fittings Catalog.pdf' },
    { title: 'Teddico Conduit Bodies', file: 'Teddico Conduit Bodies.pdf' }
  ],
  'Titan 3 Technology': [
    { title: 'Titan 3 Weatherproof Catalog', file: 'Titan3 Weatherproof Catalog' },
    { title: 'Titan 3 Conduit Bodies', file: 'Titan3 Conduit Bodies Catalog' },
    { title: 'Titan 3 Ceiling Fan Support Box', file: 'Titan3 Catalog T3CFB03 Ceiling Fan.pdf' }
  ],
  'Wheatland Tube': [
    { title: 'Wheatland Steel Elbows, Couplings & Nipples', file: 'Wheatland Steel Elbows Couplings Nipples.pdf' },
    { title: 'Wheatland Strut Catalog', file: 'Wheatland Strut Catalog.pdf' },
    { title: 'Wheatland Colored EMT', file: 'Wheatland Colored EMT Catalog.pdf' },
    { title: 'Wheatland Colored Rigid Conduit', file: 'Wheatland Colored Rigid Catalog.pdf' },
    { title: 'Wheatland PVC Conduit', file: 'Wheatland PVC Catalog.pdf' },
    { title: 'Wheatland Steel Pipe & EMT Conduit', file: 'Wheatland Steel Pipe Conduit Catalog.pdf' }
  ]
}

export default function Catalogs() {
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedMfg, setSelectedMfg] = useState('')

  // Filter catalogs
  let filteredCatalogs = {}
  Object.keys(catalogsByMfg).forEach(mfg => {
    if (!selectedMfg || selectedMfg === mfg) {
      const filtered = catalogsByMfg[mfg].filter(cat =>
        cat.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        mfg.toLowerCase().includes(searchTerm.toLowerCase())
      )
      if (filtered.length > 0) {
        filteredCatalogs[mfg] = filtered
      }
    }
  })

  // If no results match, show all when search is active
  if (searchTerm && Object.keys(filteredCatalogs).length === 0) {
    Object.keys(catalogsByMfg).forEach(mfg => {
      const filtered = catalogsByMfg[mfg].filter(cat =>
        cat.title.toLowerCase().includes(searchTerm.toLowerCase())
      )
      if (filtered.length > 0) {
        filteredCatalogs[mfg] = filtered
      }
    })
  }

  // Default to all if no filters applied
  if (!searchTerm && !selectedMfg) {
    filteredCatalogs = catalogsByMfg
  }

  const googleDriveBase = 'https://drive.google.com/file/d/'
  const driveFileIds = {
    'THHN-Spec.pdf': '1D5SpP_UswHG3Hmbxpt-5Mo_ihsI0ZIeC',
    'Aluminum-THHN-Spec.pdf': '1yqyzIbum0MlTlSCfj7TLcYh_0UDO9Jr2',
    'TFFN-Spec.pdf': '1iuXBhkgbo9Eq736vGOiuFj10vBVe7CpX',
    'MTW-Spec.pdf': '1s1K29c6CDqau4px2J-DA0ZCZM65vYeIS',
    'XHHW-2-Aluminum_Spec.pdf': '1I1ZLsvYW_0C6EhLdLzrx1Ttrz96abQxu',
    'XHHW-2-Copper-Spec.pdf': '14soN6IcEx4wON-Ld2xoEErPLtIZUXw85',
    'NMB-600V-Spec.pdf': '1yPMhpWLmu2dKUzsllBRMMkaH-Ic5HLva',
    'Bare-Copper-Spec.pdf': '1U6n11ZrFpAOhUMPsxz40rCxUs6wj2rxy',
    'Bare-Copper-Stranded-Spec.pdf': '139REUl9SNBi4BKoU2DNZsVsl_dEF-5i_',
    'USE-2-RHH-RHW-2-Aluminum.pdf': '1UkjNOTIwH3LNB8gjTiHlnpJr_of6LOhP',
    'use2-rhh-rhw2-copper.pdf': '1qHKpby1Q2PorGvx6JNm8Gsz3WeN28GMU',
    'Advance Digital Cable Catalog.pdf': '1kgiRS8Q_GU1pKVGJAu1axh74sfA2OjdO',
    'Anamet-Catalog.pdf': '1J8Krc-9iIqj9JK8ohXFJ8vSFjLgsBbRL',
      'Earthtronics_Catalog.pdf': '1EFjc1Dyl8X-hIo5QBfwUG4dWd4R6UFw5',
    'Electric Avenue Catalog.pdf': '1f48QfiXO5VMh8AB8-xT6lyVoAgHjm9Oc',
    'Ideal Industries Catalog.pdf': '1kbDNeFtZcjIXPRudjthV7DUARElQSB5I',
      'PECO-Product-Catalog-2027.pdf': '16JTdjbnix1N4t6s_sKiIci-cZTJ_MDe1',
  'PECO-Cable-Supports-Sell-Sheet-2027.pdf': '1yHpo2RCFUYX2ZoOtE7dwvcxhbBUGl1ix',
  'Rigid-Long-Elbows.pdf': '1hc-Qdt2V51k9o0ycTK6OzHs_CcyhmpcV', 
    'PECO-Hazardous-Location-Brochure.pdf': '1rDV1L_wQJCUzCNyXS0QpFWKTtvz5CZyQ',
    'MW Electric Catalog.pdf': '1WWPevIaEIszqWzd_y_rdiMG3xCO1Nz5m',
    'Teddico Elbows Nipples Couplings.pdf': '1RmBqifjx7zNQwqn5nOfYv8qEsAHGM_qF',
    'Teddico Weatherproof Products Catalog.pdf': '1DypcGM2blcXcRL6lMZ3X-zq7RkASI6kV',
    'Teddico Nonmetallic Weatherproof Products.pdf': '1iIDg4nMoQadwFcgLWdw8Kgrd76zVPCFR',
    'Teddico Fittings Catalog.pdf': '1fQFN342IzR-IzKBg2KCwtjxTIHl8c8Om',
    'Teddico Conduit Bodies.pdf': '1TvtFmWJKm8-8T9MQ-7FypsmhkI3-dNY6',
    'Titan3 Weatherproof Catalog': '1ZAKWsLcWV0aMv274VbbwsnWgaS9__ocF',
    'Titan3 Conduit Bodies Catalog': '1KW3ChdBlJ-xfco2cl6TP2czPtjy2IXg2',
    'Titan3 Catalog T3CFB03 Ceiling Fan.pdf': '1BJ0WG8ZRPRfG51llwvAh2hNMxtxr4sHq',
    'Wheatland Steel Elbows Couplings Nipples.pdf': '1xBtJ_EnFs0CdbT6TLTGhFee02sY-Kbf3',
    'Wheatland Strut Catalog.pdf': '1bToGPmb6LamO545gMcYOou4-WNb3VZ-H',
    'Wheatland Colored EMT Catalog.pdf': '1U9oxSWp_4x_amcnhOZaQggHmVzeaeBi4',
    'Wheatland Colored Rigid Catalog.pdf': '1CuXvDhksBE-U677CREDFeQyJaYvZaabP',
    'Wheatland PVC Catalog.pdf': '1e9PbNaTj3DRqEAuySqhx79MGzt_MDmt2',
    'Wheatland Steel Pipe Conduit Catalog.pdf': '1MYpfjk5lbFj9Qb5bzG74fAV3jguHk0Fj'
  }

  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-uk-blue text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl font-bold mb-4">Catalogs & Resources</h1>
          <p className="text-lg text-gray-100">Download manufacturer catalogs and specification sheets</p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Search & Filter */}
          <div className="mb-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            <input
              type="text"
              placeholder="Search catalogs..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="px-4 py-3 border-2 border-uk-blue rounded-lg focus:outline-none focus:ring-2 focus:ring-uk-blue"
            />
            <select
              value={selectedMfg}
              onChange={(e) => setSelectedMfg(e.target.value)}
              className="px-4 py-3 border-2 border-uk-blue rounded-lg focus:outline-none focus:ring-2 focus:ring-uk-blue"
            >
              <option value="">All Manufacturers</option>
              {Object.keys(catalogsByMfg).map(mfg => (
                <option key={mfg} value={mfg}>{mfg}</option>
              ))}
            </select>
          </div>

          {/* Results */}
          {Object.keys(filteredCatalogs).length > 0 ? (
            <div className="space-y-8">
              {Object.keys(filteredCatalogs).map(mfg => (
                <div key={mfg}>
                  <h2 className="text-2xl font-bold text-uk-blue mb-4">{mfg}</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredCatalogs[mfg].map((catalog, idx) => {
                      const fileId = driveFileIds[catalog.file]
                      const driveUrl = fileId
                        ? `${googleDriveBase}${fileId}/view?usp=sharing`
                        : `https://drive.google.com/drive/folders/1s1-K5Cpl9pNxISPolFz9AAtju03pEnug?usp=sharing`

                      return (
                        <a
                          key={idx}
                          href={driveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="block bg-white border-l-4 border-uk-blue rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 group"
                        >
                          <div className="flex items-start justify-between">
                            <div>
                              <h3 className="font-semibold text-uk-blue group-hover:text-uk-blue-dark transition-colors text-lg mb-2">
                                {catalog.title}
                              </h3>
                              <p className="text-sm text-gray-600">{catalog.file}</p>
                            </div>
                            <svg className="w-6 h-6 text-uk-blue flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                              <path d="M11 3a1 1 0 100 2h3.586L9.293 9.293a1 1 0 001.414 1.414L15.586 6h-3.586a1 1 0 100-2h5a1 1 0 011 1v5a1 1 0 11-2 0V4a1 1 0 00-1-1h-5z" />
                              <path d="M5 5a2 2 0 00-2 2v8a2 2 0 002 2h8a2 2 0 002-2v-3a1 1 0 10-2 0v3H5V7h3a1 1 0 000-2H5z" />
                            </svg>
                          </div>
                          <div className="mt-4 text-sm font-semibold text-uk-blue">
                            View PDF →
                          </div>
                        </a>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-600 text-lg">No catalogs found matching your search.</p>
              <button
                onClick={() => {
                  setSearchTerm('')
                  setSelectedMfg('')
                }}
                className="mt-4 btn-primary bg-uk-blue hover:bg-uk-blue-dark"
              >
                Clear Filters
              </button>
            </div>
          )}

          {/* Info Box */}
          <div className="mt-16 bg-gray-50 border border-gray-200 rounded-lg p-8">
            <h3 className="text-xl font-semibold text-uk-blue mb-4">📋 About These Catalogs</h3>
            <p className="text-gray-700">
              Our catalog collection includes comprehensive product documentation, specification sheets, and installation guides from all our manufacturer partners. All PDFs open in Google Drive for easy viewing, downloading, and printing.
            </p>
          </div>
        </div>
      </section>
    </Layout>
  )
}
