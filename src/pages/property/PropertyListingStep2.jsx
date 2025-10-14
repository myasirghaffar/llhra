import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/layouts/Navbar'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import Card from '../../components/ui/Card'

const PropertyListingStep2 = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    address: '',
    city: '',
    state: '',
    zipCode: '',
    country: 'Spain',
    neighborhood: '',
    coordinates: {
      lat: '',
      lng: ''
    }
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleNext = () => {
    // Get existing data and merge
    const existingData = JSON.parse(localStorage.getItem('propertyListing_data') || '{}')
    const updatedData = { ...existingData, location: formData }
    localStorage.setItem('propertyListing_data', JSON.stringify(updatedData))
    navigate('/property/new/features')
  }

  const handleBack = () => {
    navigate('/property/new/details')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Location & Address</span>
            <span className="text-sm font-medium text-gray-700">Step 2 of 5</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-primary-600 h-2 rounded-full transition-all duration-300" style={{ width: '40%' }}></div>
          </div>
        </div>

        <Card className="p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Property Location
            </h1>
            <p className="text-gray-600">
              Provide the exact location of your property
            </p>
          </div>

          <form onSubmit={(e) => { e.preventDefault(); handleNext(); }}>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <Input
                  type="text"
                  name="address"
                  label="Street Address"
                  placeholder="123 Main Street"
                  value={formData.address}
                  onChange={handleChange}
                  required
                />
              </div>

              <Input
                type="text"
                name="city"
                label="City"
                placeholder="Madrid"
                value={formData.city}
                onChange={handleChange}
                required
              />

              <Input
                type="text"
                name="state"
                label="State/Province"
                placeholder="Madrid"
                value={formData.state}
                onChange={handleChange}
                required
              />

              <Input
                type="text"
                name="zipCode"
                label="Postal Code"
                placeholder="28001"
                value={formData.zipCode}
                onChange={handleChange}
                required
              />

              <div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Country
                  </label>
                  <select
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 outline-none"
                    required
                  >
                    <option value="Spain">Spain</option>
                    <option value="Portugal">Portugal</option>
                    <option value="France">France</option>
                    <option value="Germany">Germany</option>
                    <option value="Italy">Italy</option>
                    <option value="UK">United Kingdom</option>
                  </select>
                </div>
              </div>

              <Input
                type="text"
                name="neighborhood"
                label="Neighborhood/District"
                placeholder="Centro, Salamanca, etc."
                value={formData.neighborhood}
                onChange={handleChange}
              />

              {/* Map Placeholder */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Property Location
                </label>
                <div className="w-full h-64 bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center">
                  <div className="text-center">
                    <svg className="w-12 h-12 text-gray-400 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <p className="text-gray-500">Interactive map will be displayed here</p>
                    <p className="text-sm text-gray-400">Click to set exact location</p>
                  </div>
                </div>
              </div>

              {/* Coordinates (Hidden fields for now) */}
              <Input
                type="hidden"
                name="coordinates.lat"
                value={formData.coordinates.lat}
              />
              <Input
                type="hidden"
                name="coordinates.lng"
                value={formData.coordinates.lng}
              />
            </div>

            {/* Nearby Amenities */}
            <div className="mt-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Nearby Amenities</h3>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="space-y-3">
                  <h4 className="font-medium text-gray-700">Transportation</h4>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input type="checkbox" className="rounded text-primary-600 focus:ring-primary-500" />
                      <span className="ml-2 text-sm text-gray-600">Metro Station</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="rounded text-primary-600 focus:ring-primary-500" />
                      <span className="ml-2 text-sm text-gray-600">Bus Stop</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="rounded text-primary-600 focus:ring-primary-500" />
                      <span className="ml-2 text-sm text-gray-600">Train Station</span>
                    </label>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <h4 className="font-medium text-gray-700">Shopping & Services</h4>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input type="checkbox" className="rounded text-primary-600 focus:ring-primary-500" />
                      <span className="ml-2 text-sm text-gray-600">Supermarket</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="rounded text-primary-600 focus:ring-primary-500" />
                      <span className="ml-2 text-sm text-gray-600">Shopping Mall</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="rounded text-primary-600 focus:ring-primary-500" />
                      <span className="ml-2 text-sm text-gray-600">Restaurants</span>
                    </label>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <h4 className="font-medium text-gray-700">Healthcare & Education</h4>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input type="checkbox" className="rounded text-primary-600 focus:ring-primary-500" />
                      <span className="ml-2 text-sm text-gray-600">Hospital</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="rounded text-primary-600 focus:ring-primary-500" />
                      <span className="ml-2 text-sm text-gray-600">School</span>
                    </label>
                    <label className="flex items-center">
                      <input type="checkbox" className="rounded text-primary-600 focus:ring-primary-500" />
                      <span className="ml-2 text-sm text-gray-600">University</span>
                    </label>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-4 mt-8">
              <Button
                type="button"
                variant="secondary"
                onClick={handleBack}
                className="flex-1"
              >
                Back: Basic Details
              </Button>
              <Button
                type="submit"
                className="flex-1"
              >
                Next: Features & Amenities
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  )
}

export default PropertyListingStep2
