import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/layouts/Navbar'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'

const PropertyComparison = () => {
  const navigate = useNavigate()

  const [selectedProperties, setSelectedProperties] = useState([
    {
      id: 1,
      title: 'Modern Apartment in City Center',
      address: 'Madrid, Spain',
      price: 1200,
      pricePerSqm: 14.12,
      bedrooms: 2,
      bathrooms: 1,
      area: 85,
      LLHARScore: 85,
      features: ['Air Conditioning', 'Elevator', 'Balcony', 'Parking'],
      yearBuilt: 2018,
      energyRating: 'B',
      imageUrl: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400',
      nearbyAmenities: {
        metro: '200m',
        supermarket: '150m',
        school: '500m',
        park: '300m'
      },
      marketTrends: {
        priceChange: '+5%',
        demandLevel: 'High',
        avgDaysListed: 12
      }
    },
    {
      id: 2,
      title: 'Luxury Penthouse with Ocean View',
      address: 'Barcelona, Spain',
      price: 2200,
      pricePerSqm: 18.33,
      bedrooms: 3,
      bathrooms: 2,
      area: 120,
      LLHARScore: 92,
      features: ['Ocean View', 'Pool', 'Gym', 'Concierge', 'Parking'],
      yearBuilt: 2020,
      energyRating: 'A',
      imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400',
      nearbyAmenities: {
        metro: '400m',
        supermarket: '200m',
        school: '800m',
        park: '100m'
      },
      marketTrends: {
        priceChange: '+8%',
        demandLevel: 'Very High',
        avgDaysListed: 8
      }
    },
    {
      id: 3,
      title: 'Cozy Studio near University',
      address: 'Valencia, Spain',
      price: 800,
      pricePerSqm: 22.86,
      bedrooms: 0,
      bathrooms: 1,
      area: 35,
      LLHARScore: 78,
      features: ['Furnished', 'Internet', 'Near University'],
      yearBuilt: 2015,
      energyRating: 'C',
      imageUrl: 'https://images.unsplash.com/photo-1502672260066-6bc35f0d3a1b?w=400',
      nearbyAmenities: {
        metro: '600m',
        supermarket: '300m',
        school: '100m',
        park: '400m'
      },
      marketTrends: {
        priceChange: '+3%',
        demandLevel: 'Medium',
        avgDaysListed: 18
      }
    }
  ])

  const [comparisonAttributes] = useState([
    { key: 'price', label: 'Monthly Rent', type: 'currency', highlight: true },
    { key: 'pricePerSqm', label: 'Price per m²', type: 'currency' },
    { key: 'LLHARScore', label: 'LLHARScore™', type: 'score', highlight: true },
    { key: 'bedrooms', label: 'Bedrooms', type: 'number' },
    { key: 'bathrooms', label: 'Bathrooms', type: 'number' },
    { key: 'area', label: 'Area (m²)', type: 'number' },
    { key: 'yearBuilt', label: 'Year Built', type: 'number' },
    { key: 'energyRating', label: 'Energy Rating', type: 'text' }
  ])

  const getComparisonClass = (values, index, type) => {
    if (type === 'score' || type === 'currency' || type === 'number') {
      const max = Math.max(...values.map(v => parseFloat(v)))
      const min = Math.min(...values.map(v => parseFloat(v)))
      const current = parseFloat(values[index])
      
      if (type === 'currency' && current === min) return 'bg-green-50 text-green-800 font-bold'
      if ((type === 'score' || type === 'number') && current === max) return 'bg-green-50 text-green-800 font-bold'
      if (type === 'currency' && current === max) return 'bg-red-50 text-red-800'
      if ((type === 'score' || type === 'number') && current === min) return 'bg-yellow-50 text-yellow-800'
    }
    return ''
  }

  const formatValue = (value, type) => {
    if (type === 'currency') return `€${value}`
    if (type === 'score') return `${value}/100`
    return value
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Property Comparison Tool
          </h1>
          <p className="text-gray-600">
            Compare properties side-by-side to make informed decisions
          </p>
        </div>

        {/* Action Bar */}
        <Card className="p-6 mb-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center space-x-4">
              <span className="text-gray-700 font-medium">
                Comparing {selectedProperties.length} properties
              </span>
            </div>
            <div className="flex space-x-2">
              <Button variant="secondary">
                Add Property to Compare
              </Button>
              <Button variant="secondary">
                Save Comparison
              </Button>
              <Button>
                Export as PDF
              </Button>
            </div>
          </div>
        </Card>

        {/* Comparison Table */}
        <Card className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="p-4 text-left font-semibold text-gray-900 bg-gray-50 sticky left-0 z-10">
                  Attribute
                </th>
                {selectedProperties.map((property) => (
                  <th key={property.id} className="p-4 text-center min-w-64">
                    <div className="mb-2">
                      <img 
                        src={property.imageUrl} 
                        alt={property.title}
                        className="w-full h-32 object-cover rounded-lg mb-3"
                      />
                      <h3 className="font-bold text-gray-900 mb-1">{property.title}</h3>
                      <p className="text-sm text-gray-600">{property.address}</p>
                    </div>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparisonAttributes.map((attr) => {
                const values = selectedProperties.map(p => p[attr.key])
                return (
                  <tr key={attr.key} className={`border-b border-gray-100 ${attr.highlight ? 'bg-primary-50' : ''}`}>
                    <td className="p-4 font-semibold text-gray-900 bg-gray-50 sticky left-0">
                      {attr.label}
                    </td>
                    {selectedProperties.map((property, index) => (
                      <td 
                        key={property.id} 
                        className={`p-4 text-center ${getComparisonClass(values, index, attr.type)}`}
                      >
                        <span className="font-medium">
                          {formatValue(property[attr.key], attr.type)}
                        </span>
                      </td>
                    ))}
                  </tr>
                )
              })}

              {/* Features Comparison */}
              <tr className="border-b border-gray-100">
                <td className="p-4 font-semibold text-gray-900 bg-gray-50 sticky left-0">Features</td>
                {selectedProperties.map((property) => (
                  <td key={property.id} className="p-4">
                    <div className="space-y-1 text-sm text-left">
                      {property.features.map((feature, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <svg className="w-4 h-4 text-green-600 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </td>
                ))}
              </tr>

              {/* Nearby Amenities */}
              <tr className="border-b border-gray-100">
                <td className="p-4 font-semibold text-gray-900 bg-gray-50 sticky left-0">Nearby Amenities</td>
                {selectedProperties.map((property) => (
                  <td key={property.id} className="p-4">
                    <div className="space-y-1 text-sm text-left">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Metro:</span>
                        <span className="font-medium">{property.nearbyAmenities.metro}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Supermarket:</span>
                        <span className="font-medium">{property.nearbyAmenities.supermarket}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">School:</span>
                        <span className="font-medium">{property.nearbyAmenities.school}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Park:</span>
                        <span className="font-medium">{property.nearbyAmenities.park}</span>
                      </div>
                    </div>
                  </td>
                ))}
              </tr>

              {/* Market Trends */}
              <tr className="border-b border-gray-100 bg-blue-50">
                <td className="p-4 font-semibold text-gray-900 bg-gray-50 sticky left-0">Market Trends</td>
                {selectedProperties.map((property) => (
                  <td key={property.id} className="p-4">
                    <div className="space-y-1 text-sm text-left">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Price Change:</span>
                        <span className={`font-medium ${property.marketTrends.priceChange.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                          {property.marketTrends.priceChange}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Demand:</span>
                        <span className="font-medium">{property.marketTrends.demandLevel}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Avg. Days Listed:</span>
                        <span className="font-medium">{property.marketTrends.avgDaysListed}</span>
                      </div>
                    </div>
                  </td>
                ))}
              </tr>

              {/* Actions */}
              <tr>
                <td className="p-4 font-semibold text-gray-900 bg-gray-50 sticky left-0">Actions</td>
                {selectedProperties.map((property) => (
                  <td key={property.id} className="p-4">
                    <div className="space-y-2">
                      <Button size="sm" className="w-full" onClick={() => navigate(`/property/${property.id}`)}>
                        View Details
                      </Button>
                      <Button size="sm" variant="secondary" className="w-full">
                        Schedule Viewing
                      </Button>
                      <Button size="sm" variant="secondary" className="w-full">
                        Contact Owner
                      </Button>
                    </div>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </Card>

        {/* AI Insights */}
        <div className="grid md:grid-cols-2 gap-6 mt-8">
          <Card className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 border-green-200">
            <div className="flex items-start space-x-3">
              <div className="text-3xl">🏆</div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Best Value</h3>
                <p className="text-sm text-gray-700 mb-3">
                  <strong>Modern Apartment in City Center</strong> offers the best value with an excellent 
                  LLHARScore of 85, competitive pricing at €14.12/m², and superior location amenities.
                </p>
                <Button size="sm" variant="secondary">
                  Learn Why
                </Button>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
            <div className="flex items-start space-x-3">
              <div className="text-3xl">💡</div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">AI Recommendation</h3>
                <p className="text-sm text-gray-700 mb-3">
                  Based on market trends and your preferences, the <strong>Luxury Penthouse</strong> is likely 
                  to appreciate faster (+8% annual growth) and has the highest demand level.
                </p>
                <Button size="sm" variant="secondary">
                  View Analysis
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* Optimization Suggestions */}
        <Card className="p-6 mt-8 bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 mb-3">Optimize Your Property</h3>
              <p className="text-sm text-gray-700 mb-4">
                Based on this comparison, here are AI-powered suggestions to improve your property's competitiveness:
              </p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start space-x-2">
                  <svg className="w-4 h-4 text-purple-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Add more professional photos to increase views by ~30%</span>
                </li>
                <li className="flex items-start space-x-2">
                  <svg className="w-4 h-4 text-purple-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Improve energy rating to 'A' for better LLHARScore</span>
                </li>
                <li className="flex items-start space-x-2">
                  <svg className="w-4 h-4 text-purple-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>Highlight transportation links in description</span>
                </li>
              </ul>
              <Button className="w-full mt-4">
                Apply Suggestions
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default PropertyComparison
