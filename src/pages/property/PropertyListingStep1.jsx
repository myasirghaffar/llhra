import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/layouts/Navbar'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import Card from '../../components/ui/Card'

const PropertyListingStep1 = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    propertyType: '',
    bedrooms: '',
    bathrooms: '',
    area: '',
    yearBuilt: '',
    parking: '',
    furnished: 'unfurnished'
  })

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleNext = () => {
    // Store form data in localStorage for multi-step form
    localStorage.setItem('propertyListing_data', JSON.stringify(formData))
    navigate('/property/new/location')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Basic Details</span>
            <span className="text-sm font-medium text-gray-700">Step 1 of 5</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-primary-600 h-2 rounded-full transition-all duration-300" style={{ width: '20%' }}></div>
          </div>
        </div>

        <Card className="p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              List Your Property
            </h1>
            <p className="text-gray-600">
              Let's start with the basic details of your property
            </p>
          </div>

          <form onSubmit={(e) => { e.preventDefault(); handleNext(); }}>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="md:col-span-2">
                <Input
                  type="text"
                  name="title"
                  label="Property Title"
                  placeholder="e.g., Modern 2-Bedroom Apartment in City Center"
                  value={formData.title}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="md:col-span-2">
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Property Description
                  </label>
                  <textarea
                    name="description"
                    rows={4}
                    placeholder="Describe your property, its features, and what makes it special..."
                    value={formData.description}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 outline-none"
                    required
                  />
                </div>
              </div>

              <div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Property Type
                  </label>
                  <select
                    name="propertyType"
                    value={formData.propertyType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 outline-none"
                    required
                  >
                    <option value="">Select property type</option>
                    <option value="apartment">Apartment</option>
                    <option value="house">House</option>
                    <option value="studio">Studio</option>
                    <option value="loft">Loft</option>
                    <option value="penthouse">Penthouse</option>
                    <option value="townhouse">Townhouse</option>
                    <option value="villa">Villa</option>
                  </select>
                </div>
              </div>

              <div>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Furnishing Status
                  </label>
                  <select
                    name="furnished"
                    value={formData.furnished}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 outline-none"
                  >
                    <option value="unfurnished">Unfurnished</option>
                    <option value="semi-furnished">Semi-furnished</option>
                    <option value="furnished">Furnished</option>
                  </select>
                </div>
              </div>

              <Input
                type="number"
                name="bedrooms"
                label="Number of Bedrooms"
                placeholder="2"
                value={formData.bedrooms}
                onChange={handleChange}
                required
              />

              <Input
                type="number"
                name="bathrooms"
                label="Number of Bathrooms"
                placeholder="1"
                value={formData.bathrooms}
                onChange={handleChange}
                required
              />

              <Input
                type="number"
                name="area"
                label="Area (m²)"
                placeholder="85"
                value={formData.area}
                onChange={handleChange}
                required
              />

              <Input
                type="number"
                name="yearBuilt"
                label="Year Built"
                placeholder="2020"
                value={formData.yearBuilt}
                onChange={handleChange}
              />

              <Input
                type="number"
                name="parking"
                label="Parking Spaces"
                placeholder="1"
                value={formData.parking}
                onChange={handleChange}
              />
            </div>

            <div className="flex gap-4 mt-8">
              <Button
                type="button"
                variant="secondary"
                onClick={() => navigate('/dashboard/owner')}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="flex-1"
              >
                Next: Location & Address
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  )
}

export default PropertyListingStep1
