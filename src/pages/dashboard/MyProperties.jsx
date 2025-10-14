import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/layouts/Navbar'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'

const MyProperties = () => {
  const navigate = useNavigate()

  const [properties, setProperties] = useState([
    {
      id: 1,
      address: 'Modern Apartment in City Center, Madrid',
      status: 'Available',
      monthlyRent: 1200,
      LLHARScore: 85,
      imageUrl: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400',
      views: 1247,
      inquiries: 23,
      offers: 5,
      tenant: null
    },
    {
      id: 2,
      address: 'Luxury Penthouse with Ocean View, Barcelona',
      status: 'Occupied',
      monthlyRent: 2200,
      LLHARScore: 92,
      imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400',
      views: 2156,
      inquiries: 45,
      offers: 12,
      tenant: 'John Doe'
    },
    {
      id: 3,
      address: 'Cozy Studio near University, Valencia',
      status: 'Draft',
      monthlyRent: 800,
      LLHARScore: 78,
      imageUrl: 'https://images.unsplash.com/photo-1502672260066-6bc35f0d3a1b?w=400',
      views: 0,
      inquiries: 0,
      offers: 0,
      tenant: null
    },
    {
      id: 4,
      address: 'Family House with Garden, Seville',
      status: 'Under Review',
      monthlyRent: 1800,
      LLHARScore: 88,
      imageUrl: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=400',
      views: 543,
      inquiries: 12,
      offers: 3,
      tenant: null
    }
  ])

  const getStatusColor = (status) => {
    switch (status) {
      case 'Available': return 'bg-green-100 text-green-800'
      case 'Occupied': return 'bg-blue-100 text-blue-800'
      case 'Draft': return 'bg-gray-100 text-gray-800'
      case 'Under Review': return 'bg-yellow-100 text-yellow-800'
      case 'Inactive': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              My Properties
            </h1>
            <p className="text-gray-600">
              Manage all your property listings
            </p>
          </div>
          <Button onClick={() => navigate('/property/new/details')}>
            + Add New Property
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          <Card className="p-6 text-center">
            <div className="text-2xl font-bold text-primary-600 mb-1">{properties.length}</div>
            <div className="text-sm text-gray-600">Total Properties</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-2xl font-bold text-green-600 mb-1">
              {properties.filter(p => p.status === 'Available').length}
            </div>
            <div className="text-sm text-gray-600">Available</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-2xl font-bold text-blue-600 mb-1">
              {properties.filter(p => p.status === 'Occupied').length}
            </div>
            <div className="text-sm text-gray-600">Occupied</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-2xl font-bold text-orange-600 mb-1">
              {Math.round(properties.reduce((sum, p) => sum + p.LLHARScore, 0) / properties.length)}
            </div>
            <div className="text-sm text-gray-600">Avg. LLHARScore</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-2xl font-bold text-purple-600 mb-1">
              €{properties.reduce((sum, p) => p.status === 'Occupied' ? sum + p.monthlyRent : sum, 0).toLocaleString()}
            </div>
            <div className="text-sm text-gray-600">Monthly Income</div>
          </Card>
        </div>

        {/* Properties Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {properties.map((property) => (
            <Card key={property.id} className="overflow-hidden hover:shadow-xl transition-shadow cursor-pointer">
              <div className="relative">
                <img 
                  src={property.imageUrl} 
                  alt={property.address}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute top-3 left-3">
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(property.status)}`}>
                    {property.status}
                  </span>
                </div>
                <div className="absolute top-3 right-3">
                  <div className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                    <span className="text-sm font-bold text-primary-600">LLHARScore: {property.LLHARScore}</span>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-3 line-clamp-2">
                  {property.address}
                </h3>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="text-2xl font-bold text-primary-600">
                    €{property.monthlyRent}
                    <span className="text-sm text-gray-500 font-normal">/month</span>
                  </div>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-2 mb-4 text-sm">
                  <div className="text-center p-2 bg-gray-50 rounded">
                    <div className="font-bold text-gray-900">{property.views}</div>
                    <div className="text-gray-600">Views</div>
                  </div>
                  <div className="text-center p-2 bg-gray-50 rounded">
                    <div className="font-bold text-gray-900">{property.inquiries}</div>
                    <div className="text-gray-600">Inquiries</div>
                  </div>
                  <div className="text-center p-2 bg-gray-50 rounded">
                    <div className="font-bold text-gray-900">{property.offers}</div>
                    <div className="text-gray-600">Offers</div>
                  </div>
                </div>

                {property.tenant && (
                  <div className="mb-4 p-3 bg-blue-50 rounded-lg">
                    <p className="text-sm text-gray-600">Current Tenant</p>
                    <p className="font-semibold text-gray-900">{property.tenant}</p>
                  </div>
                )}
                
                <div className="flex space-x-2">
                  <Button size="sm" className="flex-1" onClick={() => navigate(`/dashboard/property/${property.id}`)}>
                    Manage
                  </Button>
                  <Button size="sm" variant="secondary" className="flex-1" onClick={() => navigate(`/property/${property.id}`)}>
                    View Listing
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* No Properties */}
        {properties.length === 0 && (
          <Card className="p-12 text-center">
            <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No properties yet</h3>
            <p className="text-gray-600 mb-4">Start listing your first property on LLHAR</p>
            <Button onClick={() => navigate('/property/new/details')}>
              List Your First Property
            </Button>
          </Card>
        )}
      </div>
    </div>
  )
}

export default MyProperties
