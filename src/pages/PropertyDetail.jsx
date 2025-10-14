import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Navbar from '../components/layouts/Navbar'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'

const PropertyDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('overview')
  const [isSaved, setIsSaved] = useState(false)

  // Mock property data based on ID
  const propertyData = {
    1: {
      id: 1,
      title: 'Modern Apartment in City Center',
      location: 'Madrid, Spain',
      price: '€1,200/month',
      image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
      images: [
        'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
        'https://images.unsplash.com/photo-1502672260066-6bc35f0d3a1b?w=800',
        'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800',
        'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800',
        'https://images.unsplash.com/photo-1560448075-bb485b86a136?w=800'
      ],
      beds: 2,
      baths: 1,
      sqm: 85,
      score: 92,
      description: 'This stunning modern apartment is perfectly located in the heart of Madrid\'s vibrant city center. With contemporary design and premium finishes, it offers the perfect blend of comfort and style for urban living.',
      features: [
        'Fully furnished',
        'High-speed internet',
        'Air conditioning',
        'Balcony with city view',
        'Modern kitchen',
        'In-building laundry',
        '24/7 security',
        'Pet-friendly'
      ],
      landlord: {
        name: 'Maria Rodriguez',
        rating: 4.8,
        responseTime: 'Within 2 hours',
        verified: true
      },
      availability: 'Available Now',
      leaseTerm: '12 months minimum',
      deposit: '€2,400 (2 months rent)',
      utilities: 'Not included',
      neighborhood: 'Centro',
      transport: [
        { type: 'Metro', name: 'Sol', distance: '2 min walk' },
        { type: 'Bus', name: 'Line 3', distance: '5 min walk' }
      ]
    },
    2: {
      id: 2,
      title: 'Cozy Studio near University',
      location: 'Barcelona, Spain',
      price: '€800/month',
      image: 'https://images.unsplash.com/photo-1502672260066-6bc35f0d3a1b?w=800',
      images: [
        'https://images.unsplash.com/photo-1502672260066-6bc35f0d3a1b?w=800',
        'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
        'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800'
      ],
      beds: 1,
      baths: 1,
      sqm: 45,
      score: 88,
      description: 'Perfect for students and young professionals, this cozy studio apartment is located just minutes away from the university district. It features a compact yet functional layout with modern amenities.',
      features: [
        'Student-friendly',
        'WiFi included',
        'Shared kitchen',
        'Study desk',
        'Closet space',
        'Near public transport',
        'Quiet neighborhood',
        'Bike storage'
      ],
      landlord: {
        name: 'Carlos Mendez',
        rating: 4.6,
        responseTime: 'Within 4 hours',
        verified: true
      },
      availability: 'Available March 1st',
      leaseTerm: '6-12 months',
      deposit: '€800 (1 month rent)',
      utilities: 'Included up to €50/month',
      neighborhood: 'Gràcia',
      transport: [
        { type: 'Metro', name: 'Diagonal', distance: '3 min walk' },
        { type: 'Bus', name: 'Line 24', distance: '1 min walk' }
      ]
    },
    3: {
      id: 3,
      title: 'Spacious Loft with Terrace',
      location: 'Valencia, Spain',
      price: '€1,500/month',
      image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800',
      images: [
        'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800',
        'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
        'https://images.unsplash.com/photo-1502672260066-6bc35f0d3a1b?w=800',
        'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800'
      ],
      beds: 3,
      baths: 2,
      sqm: 120,
      score: 95,
      description: 'This exceptional loft apartment offers spacious living with a beautiful private terrace overlooking Valencia\'s historic center. Perfect for families or professionals seeking luxury and comfort.',
      features: [
        'Private terrace',
        'Open-plan living',
        'Master suite',
        'Premium appliances',
        'Parking space',
        'Elevator access',
        'Concierge service',
        'Gym access'
      ],
      landlord: {
        name: 'Ana Fernandez',
        rating: 4.9,
        responseTime: 'Within 1 hour',
        verified: true
      },
      availability: 'Available Now',
      leaseTerm: '12 months minimum',
      deposit: '€3,000 (2 months rent)',
      utilities: 'Not included',
      neighborhood: 'Ciutat Vella',
      transport: [
        { type: 'Metro', name: 'Xàtiva', distance: '4 min walk' },
        { type: 'Tram', name: 'Line 4', distance: '2 min walk' }
      ]
    }
  }

  const property = propertyData[id] || propertyData[1]

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back Button */}
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center text-gray-600 hover:text-gray-900 mb-6 transition-colors"
        >
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Properties
        </button>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image Gallery */}
            <Card className="overflow-hidden">
              <div className="relative">
                <img 
                  src={property.image} 
                  alt={property.title}
                  className="w-full h-96 object-cover"
                />
                <div className="absolute top-4 left-4 bg-white px-3 py-1 rounded-full text-sm font-semibold">
                  Match: {property.score}%
                </div>
                <button 
                  onClick={() => setIsSaved(!isSaved)}
                  className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all"
                >
                  <svg 
                    className={`w-5 h-5 ${isSaved ? 'text-red-500 fill-current' : 'text-gray-400'}`} 
                    fill={isSaved ? 'currentColor' : 'none'} 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </button>
              </div>
              
              {/* Thumbnail Images */}
              <div className="p-4">
                <div className="grid grid-cols-4 gap-2">
                  {property.images.slice(0, 4).map((image, index) => (
                    <img 
                      key={index}
                      src={image} 
                      alt={`Property view ${index + 1}`}
                      className="w-full h-20 object-cover rounded-lg cursor-pointer hover:opacity-75 transition-opacity"
                    />
                  ))}
                </div>
              </div>
            </Card>

            {/* Property Info */}
            <Card className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 mb-2">{property.title}</h1>
                  <p className="text-gray-600 flex items-center mb-4">
                    <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {property.location}
                  </p>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-primary-600 mb-1">{property.price}</div>
                  <div className="text-sm text-gray-600">{property.availability}</div>
                </div>
              </div>

              {/* Property Stats */}
              <div className="flex items-center space-x-6 mb-6 text-sm text-gray-600">
                <span className="flex items-center">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                  {property.beds} Bed{property.beds > 1 ? 's' : ''}
                </span>
                <span className="flex items-center">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                  {property.baths} Bath{property.baths > 1 ? 's' : ''}
                </span>
                <span className="flex items-center">
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                  </svg>
                  {property.sqm} m²
                </span>
              </div>

              {/* Tabs */}
              <div className="flex space-x-6 border-b border-gray-200 mb-6">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`pb-3 px-2 font-medium transition-colors border-b-2 ${
                    activeTab === 'overview'
                      ? 'border-primary-600 text-primary-600'
                      : 'border-transparent text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Overview
                </button>
                <button
                  onClick={() => setActiveTab('features')}
                  className={`pb-3 px-2 font-medium transition-colors border-b-2 ${
                    activeTab === 'features'
                      ? 'border-primary-600 text-primary-600'
                      : 'border-transparent text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Features
                </button>
                <button
                  onClick={() => setActiveTab('location')}
                  className={`pb-3 px-2 font-medium transition-colors border-b-2 ${
                    activeTab === 'location'
                      ? 'border-primary-600 text-primary-600'
                      : 'border-transparent text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Location
                </button>
              </div>

              {/* Tab Content */}
              {activeTab === 'overview' && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">Description</h3>
                  <p className="text-gray-700 mb-6">{property.description}</p>
                  
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Property Details</h4>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Lease Term:</span>
                          <span className="font-medium">{property.leaseTerm}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Deposit:</span>
                          <span className="font-medium">{property.deposit}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Utilities:</span>
                          <span className="font-medium">{property.utilities}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Neighborhood:</span>
                          <span className="font-medium">{property.neighborhood}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'features' && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Amenities & Features</h3>
                  <div className="grid md:grid-cols-2 gap-3">
                    {property.features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'location' && (
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Location & Transport</h3>
                  <div className="mb-6">
                    <h4 className="font-medium text-gray-900 mb-3">Public Transport</h4>
                    <div className="space-y-2">
                      {property.transport.map((transport, index) => (
                        <div key={index} className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center">
                            <svg className="w-4 h-4 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4" />
                            </svg>
                          </div>
                          <div>
                            <span className="font-medium">{transport.type}: {transport.name}</span>
                            <span className="text-gray-600 ml-2">({transport.distance})</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contact Card */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Landlord</h3>
              
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-lg">
                    {property.landlord.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-semibold text-gray-900">{property.landlord.name}</span>
                    {property.landlord.verified && (
                      <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    )}
                  </div>
                  <div className="flex items-center space-x-2 text-sm">
                    <div className="flex items-center">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <svg 
                          key={star} 
                          className={`w-4 h-4 ${star <= Math.floor(property.landlord.rating) ? 'text-yellow-400' : 'text-gray-300'}`} 
                          fill="currentColor" 
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                      <span className="ml-1 text-gray-600">{property.landlord.rating}</span>
                    </div>
                    <span className="text-gray-400">•</span>
                    <span className="text-gray-600">Responds {property.landlord.responseTime}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <Button className="w-full">
                  Send Message
                </Button>
                <Button variant="secondary" className="w-full">
                  Schedule Viewing
                </Button>
                <Button variant="ghost" className="w-full">
                  Call Now
                </Button>
              </div>
            </Card>

            {/* Quick Actions */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <button className="w-full flex items-center justify-center space-x-2 p-3 rounded-lg border border-gray-200 hover:border-primary-300 hover:bg-primary-50 transition-colors">
                  <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  <span className="font-medium text-gray-900">Download Brochure</span>
                </button>
                
                <button className="w-full flex items-center justify-center space-x-2 p-3 rounded-lg border border-gray-200 hover:border-primary-300 hover:bg-primary-50 transition-colors">
                  <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                  </svg>
                  <span className="font-medium text-gray-900">Share Property</span>
                </button>
                
                <button className="w-full flex items-center justify-center space-x-2 p-3 rounded-lg border border-gray-200 hover:border-primary-300 hover:bg-primary-50 transition-colors">
                  <svg className="w-5 h-5 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                  <span className="font-medium text-gray-900">Report Issue</span>
                </button>
              </div>
            </Card>

            {/* Similar Properties */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Similar Properties</h3>
              <div className="space-y-4">
                {[1, 2].map((item) => (
                  <div key={item} className="flex space-x-3 cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors">
                    <img 
                      src={`https://images.unsplash.com/photo-${1500000000000 + item * 100000000}?w=100`}
                      alt="Similar property"
                      className="w-16 h-16 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900 text-sm">Similar Property {item}</h4>
                      <p className="text-xs text-gray-600 mb-1">€{(1000 + item * 200)}/month</p>
                      <p className="text-xs text-gray-500">2 beds • 1 bath</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PropertyDetail
