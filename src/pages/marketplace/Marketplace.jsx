import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/layouts/Navbar'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Input from '../../components/ui/Input'

const Marketplace = () => {
  const navigate = useNavigate()
  const [viewMode, setViewMode] = useState('grid') // 'grid' or 'map'
  const [filters, setFilters] = useState({
    query: '',
    minPrice: 0,
    maxPrice: 5000,
    propertyType: '',
    listingType: 'rent',
    bedrooms: '',
    bathrooms: '',
    features: [],
    location: '',
    sortBy: 'price_asc'
  })

  // Mock properties data
  const mockProperties = [
    {
      id: 1,
      title: 'Modern Apartment in City Center',
      address: '123 Main Street, Madrid, Spain',
      price: 1200,
      type: 'apartment',
      listingType: 'rent',
      bedrooms: 2,
      bathrooms: 1,
      area: 85,
      image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
      LLHARScore: 85,
      features: ['Air Conditioning', 'Elevator', 'Balcony', 'Parking'],
      verified: true,
      newlyListed: true,
      coordinates: { lat: 40.4168, lng: -3.7038 }
    },
    {
      id: 2,
      title: 'Luxury Penthouse with Ocean View',
      address: '456 Ocean Drive, Barcelona, Spain',
      price: 2200,
      type: 'penthouse',
      listingType: 'rent',
      bedrooms: 3,
      bathrooms: 2,
      area: 120,
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800',
      LLHARScore: 92,
      features: ['Ocean View', 'Pool', 'Gym', 'Concierge', 'Parking'],
      verified: true,
      newlyListed: false,
      coordinates: { lat: 41.3851, lng: 2.1734 }
    },
    {
      id: 3,
      title: 'Cozy Studio near University',
      address: '789 Student Street, Valencia, Spain',
      price: 800,
      type: 'studio',
      listingType: 'rent',
      bedrooms: 0,
      bathrooms: 1,
      area: 35,
      image: 'https://images.unsplash.com/photo-1502672260066-6bc35f0d3a1b?w=800',
      LLHARScore: 78,
      features: ['Furnished', 'Internet', 'Near University'],
      verified: false,
      newlyListed: true,
      coordinates: { lat: 39.4699, lng: -0.3763 }
    },
    {
      id: 4,
      title: 'Family House with Garden',
      address: '321 Garden Lane, Seville, Spain',
      price: 1800,
      type: 'house',
      listingType: 'rent',
      bedrooms: 4,
      bathrooms: 3,
      area: 150,
      image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800',
      LLHARScore: 88,
      features: ['Garden', 'Parking', 'Heating', 'Pet Friendly'],
      verified: true,
      newlyListed: false,
      coordinates: { lat: 37.3891, lng: -5.9845 }
    },
    {
      id: 5,
      title: 'Contemporary Loft in Arts District',
      address: '555 Arts Boulevard, Madrid, Spain',
      price: 1500,
      type: 'loft',
      listingType: 'rent',
      bedrooms: 1,
      bathrooms: 1,
      area: 65,
      image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800',
      LLHARScore: 82,
      features: ['High Ceilings', 'Exposed Brick', 'Modern Kitchen', 'Arts District'],
      verified: true,
      newlyListed: true,
      coordinates: { lat: 40.4200, lng: -3.6900 }
    },
    {
      id: 6,
      title: 'Villa with Private Pool',
      address: '777 Villa Road, Marbella, Spain',
      price: 3500,
      type: 'villa',
      listingType: 'rent',
      bedrooms: 5,
      bathrooms: 4,
      area: 250,
      image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800',
      LLHARScore: 95,
      features: ['Private Pool', 'Garden', 'Parking', 'Sea View', 'Gym'],
      verified: true,
      newlyListed: false,
      coordinates: { lat: 36.5101, lng: -4.8824 }
    }
  ]

  const [filteredProperties, setFilteredProperties] = useState(mockProperties)
  const [showFilters, setShowFilters] = useState(true)

  useEffect(() => {
    let filtered = mockProperties.filter(property => {
      // Query filter
      if (filters.query && !property.title.toLowerCase().includes(filters.query.toLowerCase()) && 
          !property.address.toLowerCase().includes(filters.query.toLowerCase())) {
        return false
      }

      // Price filter
      if (property.price < filters.minPrice || property.price > filters.maxPrice) {
        return false
      }

      // Property type filter
      if (filters.propertyType && property.type !== filters.propertyType) {
        return false
      }

      // Listing type filter
      if (filters.listingType && property.listingType !== filters.listingType) {
        return false
      }

      // Bedrooms filter
      if (filters.bedrooms && property.bedrooms !== parseInt(filters.bedrooms)) {
        return false
      }

      // Bathrooms filter
      if (filters.bathrooms && property.bathrooms !== parseInt(filters.bathrooms)) {
        return false
      }

      // Location filter
      if (filters.location && !property.address.toLowerCase().includes(filters.location.toLowerCase())) {
        return false
      }

      return true
    })

    // Sort properties
    switch (filters.sortBy) {
      case 'price_asc':
        filtered.sort((a, b) => a.price - b.price)
        break
      case 'price_desc':
        filtered.sort((a, b) => b.price - a.price)
        break
      case 'score_desc':
        filtered.sort((a, b) => b.LLHARScore - a.LLHARScore)
        break
      case 'newest':
        filtered.sort((a, b) => b.newlyListed - a.newlyListed)
        break
    }

    setFilteredProperties(filtered)
  }, [filters])

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }))
  }

  const handleFeatureToggle = (feature) => {
    setFilters(prev => ({
      ...prev,
      features: prev.features.includes(feature)
        ? prev.features.filter(f => f !== feature)
        : [...prev.features, feature]
    }))
  }

  const clearFilters = () => {
    setFilters({
      query: '',
      minPrice: 0,
      maxPrice: 5000,
      propertyType: '',
      listingType: 'rent',
      bedrooms: '',
      bathrooms: '',
      features: [],
      location: '',
      sortBy: 'price_asc'
    })
  }

  const PropertyCard = ({ property }) => (
    <Card className="overflow-hidden hover:shadow-xl transition-shadow cursor-pointer" onClick={() => navigate(`/property/${property.id}`)}>
      <div className="relative">
        <img 
          src={property.image} 
          alt={property.title}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-3 left-3 flex space-x-2">
          {property.newlyListed && (
            <span className="px-2 py-1 bg-green-500 text-white text-xs font-semibold rounded-full">
              New
            </span>
          )}
          {property.verified && (
            <span className="px-2 py-1 bg-blue-500 text-white text-xs font-semibold rounded-full">
              Verified
            </span>
          )}
        </div>
        <div className="absolute top-3 right-3">
          <div className="bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full">
            <span className="text-sm font-bold text-primary-600">{property.LLHARScore}</span>
          </div>
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2">
          {property.title}
        </h3>
        <p className="text-gray-600 text-sm mb-3 flex items-center">
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          {property.address}
        </p>
        
        <div className="flex items-center justify-between mb-3">
          <div className="text-2xl font-bold text-primary-600">
            €{property.price}
            <span className="text-sm text-gray-500 font-normal">/month</span>
          </div>
          <div className="text-sm text-gray-600">
            {property.area}m²
          </div>
        </div>
        
        <div className="flex items-center justify-between mb-4">
          <div className="flex space-x-4 text-sm text-gray-600">
            <span className="flex items-center">
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
              </svg>
              {property.bedrooms} bed{property.bedrooms !== 1 ? 's' : ''}
            </span>
            <span className="flex items-center">
              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M10.5 3L12 2l1.5 1H21v6H3V3h7.5z" />
              </svg>
              {property.bathrooms} bath{property.bathrooms !== 1 ? 's' : ''}
            </span>
          </div>
          <div className="text-sm text-gray-600 capitalize">
            {property.type}
          </div>
        </div>
        
        <div className="flex flex-wrap gap-1 mb-4">
          {property.features.slice(0, 3).map((feature, index) => (
            <span key={index} className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
              {feature}
            </span>
          ))}
          {property.features.length > 3 && (
            <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">
              +{property.features.length - 3} more
            </span>
          )}
        </div>
        
        <Button className="w-full">
          View Details
        </Button>
      </div>
    </Card>
  )

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Property Marketplace
          </h1>
          <p className="text-gray-600">
            Find your perfect rental or purchase property
          </p>
        </div>

        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative">
            <Input
              type="text"
              placeholder="Search by location, address, or property ID..."
              value={filters.query}
              onChange={(e) => handleFilterChange('query', e.target.value)}
              className="pl-12"
            />
            <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Filters Sidebar */}
          <div className={`w-80 ${showFilters ? 'block' : 'hidden'} lg:block`}>
            <Card className="p-6 sticky top-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Filters</h2>
                <button
                  onClick={clearFilters}
                  className="text-sm text-primary-600 hover:text-primary-700"
                >
                  Clear All
                </button>
              </div>

              <div className="space-y-6">
                {/* Listing Type */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Listing Type</h3>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="listingType"
                        value="rent"
                        checked={filters.listingType === 'rent'}
                        onChange={(e) => handleFilterChange('listingType', e.target.value)}
                        className="text-primary-600 focus:ring-primary-500"
                      />
                      <span className="ml-2 text-gray-700">For Rent</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="listingType"
                        value="sale"
                        checked={filters.listingType === 'sale'}
                        onChange={(e) => handleFilterChange('listingType', e.target.value)}
                        className="text-primary-600 focus:ring-primary-500"
                      />
                      <span className="ml-2 text-gray-700">For Sale</span>
                    </label>
                  </div>
                </div>

                {/* Price Range */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Price Range</h3>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm text-gray-600 mb-1">Min Price (€)</label>
                      <input
                        type="number"
                        value={filters.minPrice}
                        onChange={(e) => handleFilterChange('minPrice', parseInt(e.target.value))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        placeholder="0"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-600 mb-1">Max Price (€)</label>
                      <input
                        type="number"
                        value={filters.maxPrice}
                        onChange={(e) => handleFilterChange('maxPrice', parseInt(e.target.value))}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                        placeholder="5000"
                      />
                    </div>
                  </div>
                </div>

                {/* Property Type */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Property Type</h3>
                  <select
                    value={filters.propertyType}
                    onChange={(e) => handleFilterChange('propertyType', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  >
                    <option value="">All Types</option>
                    <option value="apartment">Apartment</option>
                    <option value="house">House</option>
                    <option value="studio">Studio</option>
                    <option value="loft">Loft</option>
                    <option value="penthouse">Penthouse</option>
                    <option value="villa">Villa</option>
                  </select>
                </div>

                {/* Bedrooms & Bathrooms */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-3">Bedrooms</h3>
                    <select
                      value={filters.bedrooms}
                      onChange={(e) => handleFilterChange('bedrooms', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    >
                      <option value="">Any</option>
                      <option value="0">Studio</option>
                      <option value="1">1</option>
                      <option value="2">2</option>
                      <option value="3">3</option>
                      <option value="4">4+</option>
                    </select>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-3">Bathrooms</h3>
                    <select
                      value={filters.bathrooms}
                      onChange={(e) => handleFilterChange('bathrooms', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    >
                      <option value="">Any</option>
                      <option value="1">1</option>
                      <option value="2">2</option>
                      <option value="3">3</option>
                      <option value="4">4+</option>
                    </select>
                  </div>
                </div>

                {/* Features */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Features</h3>
                  <div className="space-y-2">
                    {['Air Conditioning', 'Parking', 'Balcony', 'Pool', 'Gym', 'Elevator', 'Furnished', 'Pet Friendly'].map((feature) => (
                      <label key={feature} className="flex items-center">
                        <input
                          type="checkbox"
                          checked={filters.features.includes(feature)}
                          onChange={() => handleFeatureToggle(feature)}
                          className="text-primary-600 focus:ring-primary-500 rounded"
                        />
                        <span className="ml-2 text-gray-700">{feature}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Location */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Location</h3>
                  <input
                    type="text"
                    placeholder="City, neighborhood..."
                    value={filters.location}
                    onChange={(e) => handleFilterChange('location', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
              </div>
            </Card>
          </div>

          {/* Results */}
          <div className="flex-1">
            {/* Results Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="lg:hidden flex items-center space-x-2 text-gray-600 hover:text-gray-900"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.207A1 1 0 013 6.5V4z" />
                  </svg>
                  <span>Filters</span>
                </button>
                <p className="text-gray-600">
                  {filteredProperties.length} properties found
                </p>
              </div>
              
              <div className="flex items-center space-x-4">
                <select
                  value={filters.sortBy}
                  onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                  className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="price_asc">Price: Low to High</option>
                  <option value="price_desc">Price: High to Low</option>
                  <option value="score_desc">LLHARScore: High to Low</option>
                  <option value="newest">Newest First</option>
                </select>
                
                <div className="flex border border-gray-300 rounded-lg">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 ${viewMode === 'grid' ? 'bg-primary-600 text-white' : 'text-gray-600 hover:text-gray-900'}`}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                    </svg>
                  </button>
                  <button
                    onClick={() => setViewMode('map')}
                    className={`p-2 ${viewMode === 'map' ? 'bg-primary-600 text-white' : 'text-gray-600 hover:text-gray-900'}`}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {/* Properties Grid/List */}
            {viewMode === 'grid' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProperties.map((property) => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>
            ) : (
              <div className="bg-gray-200 rounded-lg h-96 flex items-center justify-center">
                <div className="text-center">
                  <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <p className="text-gray-600">Interactive map view coming soon</p>
                </div>
              </div>
            )}

            {/* No Results */}
            {filteredProperties.length === 0 && (
              <Card className="p-12 text-center">
                <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">No properties found</h3>
                <p className="text-gray-600 mb-4">Try adjusting your search criteria or filters</p>
                <Button onClick={clearFilters}>Clear All Filters</Button>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Marketplace
