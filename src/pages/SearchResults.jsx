import { useState, useEffect } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import Navbar from '../components/layouts/Navbar'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'

const SearchResults = () => {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const [searchQuery, setSearchQuery] = useState('')
  const [filters, setFilters] = useState({
    minPrice: '',
    maxPrice: '',
    bedrooms: '',
    propertyType: '',
    sortBy: 'relevance'
  })
  const [showFilters, setShowFilters] = useState(false)

  useEffect(() => {
    const query = searchParams.get('q')
    if (query) {
      setSearchQuery(query)
    }
  }, [searchParams])

  // Mock search results
  const searchResults = [
    {
      id: 1,
      title: 'Modern Apartment in City Center',
      location: 'Madrid, Spain',
      price: '€1,200/month',
      image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400',
      beds: 2,
      baths: 1,
      sqm: 85,
      score: 92,
      type: 'Apartment',
      match: 95
    },
    {
      id: 2,
      title: 'Cozy Studio near University',
      location: 'Barcelona, Spain',
      price: '€800/month',
      image: 'https://images.unsplash.com/photo-1502672260066-6bc35f0d3a1b?w=400',
      beds: 1,
      baths: 1,
      sqm: 45,
      score: 88,
      type: 'Studio',
      match: 87
    },
    {
      id: 3,
      title: 'Spacious Loft with Terrace',
      location: 'Valencia, Spain',
      price: '€1,500/month',
      image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=400',
      beds: 3,
      baths: 2,
      sqm: 120,
      score: 95,
      type: 'Loft',
      match: 91
    },
    {
      id: 4,
      title: 'Charming House with Garden',
      location: 'Seville, Spain',
      price: '€1,800/month',
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400',
      beds: 4,
      baths: 3,
      sqm: 150,
      score: 89,
      type: 'House',
      match: 83
    },
    {
      id: 5,
      title: 'Luxury Penthouse with Ocean View',
      location: 'Barcelona, Spain',
      price: '€2,200/month',
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400',
      beds: 3,
      baths: 2,
      sqm: 140,
      score: 96,
      type: 'Penthouse',
      match: 94
    },
    {
      id: 6,
      title: 'Modern Downtown Apartment',
      location: 'Madrid, Spain',
      price: '€1,400/month',
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400',
      beds: 2,
      baths: 1,
      sqm: 75,
      score: 91,
      type: 'Apartment',
      match: 89
    }
  ]

  // Filter results based on search query and filters
  const filteredResults = searchResults.filter(property => {
    const matchesQuery = !searchQuery || 
      property.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      property.location.toLowerCase().includes(searchQuery.toLowerCase())
    
    const matchesPrice = (!filters.minPrice || parseInt(property.price.replace(/[^\d]/g, '')) >= parseInt(filters.minPrice)) &&
                        (!filters.maxPrice || parseInt(property.price.replace(/[^\d]/g, '')) <= parseInt(filters.maxPrice))
    
    const matchesBedrooms = !filters.bedrooms || property.beds.toString() === filters.bedrooms
    const matchesType = !filters.propertyType || property.type === filters.propertyType

    return matchesQuery && matchesPrice && matchesBedrooms && matchesType
  })

  // Sort results
  const sortedResults = [...filteredResults].sort((a, b) => {
    switch (filters.sortBy) {
      case 'price-low':
        return parseInt(a.price.replace(/[^\d]/g, '')) - parseInt(b.price.replace(/[^\d]/g, ''))
      case 'price-high':
        return parseInt(b.price.replace(/[^\d]/g, '')) - parseInt(a.price.replace(/[^\d]/g, ''))
      case 'match':
        return b.match - a.match
      default:
        return b.match - a.match
    }
  })

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }))
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                {searchQuery ? `Results for "${searchQuery}"` : 'All Properties'}
              </h1>
              <p className="text-gray-600">
                {sortedResults.length} properties found
              </p>
            </div>
            <Button
              variant="secondary"
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
              <span>Filters</span>
            </Button>
          </div>

          {/* Search Bar */}
          <div className="max-w-2xl">
            <div className="relative">
              <input
                type="text"
                placeholder="Search by location, property type, or neighborhood..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 py-3 pl-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
              />
              <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <Card className={`p-6 ${showFilters ? 'block' : 'hidden lg:block'}`}>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Filters</h3>
              
              <div className="space-y-6">
                {/* Price Range */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">Price Range</label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="number"
                      placeholder="Min"
                      value={filters.minPrice}
                      onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                      className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                    <input
                      type="number"
                      placeholder="Max"
                      value={filters.maxPrice}
                      onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                      className="px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                </div>

                {/* Bedrooms */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">Bedrooms</label>
                  <select
                    value={filters.bedrooms}
                    onChange={(e) => handleFilterChange('bedrooms', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  >
                    <option value="">Any</option>
                    <option value="1">1+</option>
                    <option value="2">2+</option>
                    <option value="3">3+</option>
                    <option value="4">4+</option>
                  </select>
                </div>

                {/* Property Type */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">Property Type</label>
                  <select
                    value={filters.propertyType}
                    onChange={(e) => handleFilterChange('propertyType', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  >
                    <option value="">Any</option>
                    <option value="Apartment">Apartment</option>
                    <option value="House">House</option>
                    <option value="Studio">Studio</option>
                    <option value="Loft">Loft</option>
                    <option value="Penthouse">Penthouse</option>
                  </select>
                </div>

                {/* Sort By */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-3">Sort By</label>
                  <select
                    value={filters.sortBy}
                    onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  >
                    <option value="relevance">Best Match</option>
                    <option value="match">Match Score</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                  </select>
                </div>

                <Button 
                  variant="secondary" 
                  className="w-full"
                  onClick={() => setFilters({
                    minPrice: '',
                    maxPrice: '',
                    bedrooms: '',
                    propertyType: '',
                    sortBy: 'relevance'
                  })}
                >
                  Clear Filters
                </Button>
              </div>
            </Card>
          </div>

          {/* Results */}
          <div className="lg:col-span-3">
            {sortedResults.length > 0 ? (
              <div className="space-y-4">
                {sortedResults.map((property) => (
                  <Card key={property.id} className="overflow-hidden hover:scale-[1.01] transition-transform cursor-pointer" onClick={() => navigate(`/property/${property.id}`)}>
                    <div className="md:flex">
                      <div className="md:w-64 h-48 md:h-auto relative">
                        <img 
                          src={property.image} 
                          alt={property.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-3 right-3 bg-white px-3 py-1 rounded-full text-sm font-semibold">
                          Match: {property.match}%
                        </div>
                        <div className="absolute top-3 left-3 bg-primary-600 text-white px-2 py-1 rounded-full text-xs font-medium">
                          {property.type}
                        </div>
                      </div>
                      <div className="p-6 flex-1">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="text-xl font-bold text-gray-900 mb-1">
                              {property.title}
                            </h3>
                            <p className="text-gray-600 flex items-center">
                              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                              </svg>
                              {property.location}
                            </p>
                          </div>
                          <button className="text-gray-400 hover:text-red-500 transition-colors">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                            </svg>
                          </button>
                        </div>
                        
                        <div className="flex items-center space-x-6 mb-4 text-sm text-gray-600">
                          <span className="flex items-center">
                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                            </svg>
                            {property.beds} Bed{property.beds > 1 ? 's' : ''}
                          </span>
                          <span className="flex items-center">
                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                            </svg>
                            {property.baths} Bath{property.baths > 1 ? 's' : ''}
                          </span>
                          <span>{property.sqm} m²</span>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="text-2xl font-bold text-primary-600">
                            {property.price}
                          </div>
                          <Button size="sm">View Details</Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <Card className="p-12 text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">No Properties Found</h3>
                <p className="text-gray-600 mb-4">
                  Try adjusting your search criteria or filters to find more properties.
                </p>
                <Button onClick={() => {
                  setSearchQuery('')
                  setFilters({
                    minPrice: '',
                    maxPrice: '',
                    bedrooms: '',
                    propertyType: '',
                    sortBy: 'relevance'
                  })
                }}>
                  Clear Search
                </Button>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default SearchResults
