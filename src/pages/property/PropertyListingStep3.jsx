import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/layouts/Navbar'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import Card from '../../components/ui/Card'

const PropertyListingStep3 = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    features: {
      airConditioning: false,
      heating: false,
      elevator: false,
      balcony: false,
      terrace: false,
      garden: false,
      pool: false,
      gym: false,
      parking: false,
      security: false,
      concierge: false,
      laundry: false,
      internet: false,
      cableTV: false
    },
    petFriendly: false,
    smokingAllowed: false,
    accessibility: {
      wheelchairAccessible: false,
      groundFloor: false
    }
  })

  const handleFeatureChange = (feature) => {
    setFormData(prev => ({
      ...prev,
      features: {
        ...prev.features,
        [feature]: !prev.features[feature]
      }
    }))
  }

  const handleChange = (e) => {
    const { name, type, checked } = e.target
    if (name.includes('.')) {
      const [parent, child] = name.split('.')
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: type === 'checkbox' ? checked : e.target.value
        }
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : e.target.value
      }))
    }
  }

  const handleNext = () => {
    const existingData = JSON.parse(localStorage.getItem('propertyListing_data') || '{}')
    const updatedData = { ...existingData, features: formData }
    localStorage.setItem('propertyListing_data', JSON.stringify(updatedData))
    navigate('/property/new/documents')
  }

  const handleBack = () => {
    navigate('/property/new/location')
  }

  const features = [
    { key: 'airConditioning', label: 'Air Conditioning', icon: '❄️' },
    { key: 'heating', label: 'Heating', icon: '🔥' },
    { key: 'elevator', label: 'Elevator', icon: '🛗' },
    { key: 'balcony', label: 'Balcony', icon: '🏠' },
    { key: 'terrace', label: 'Terrace', icon: '🌅' },
    { key: 'garden', label: 'Garden', icon: '🌿' },
    { key: 'pool', label: 'Swimming Pool', icon: '🏊' },
    { key: 'gym', label: 'Gym/Fitness Center', icon: '💪' },
    { key: 'parking', label: 'Parking', icon: '🚗' },
    { key: 'security', label: 'Security System', icon: '🔒' },
    { key: 'concierge', label: 'Concierge', icon: '🏛️' },
    { key: 'laundry', label: 'Laundry Facilities', icon: '🧺' },
    { key: 'internet', label: 'High-Speed Internet', icon: '📶' },
    { key: 'cableTV', label: 'Cable TV', icon: '📺' }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Features & Amenities</span>
            <span className="text-sm font-medium text-gray-700">Step 3 of 5</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-primary-600 h-2 rounded-full transition-all duration-300" style={{ width: '60%' }}></div>
          </div>
        </div>

        <Card className="p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Property Features
            </h1>
            <p className="text-gray-600">
              Select all the features and amenities your property offers
            </p>
          </div>

          <form onSubmit={(e) => { e.preventDefault(); handleNext(); }}>
            {/* Features Grid */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Property Features</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {features.map((feature) => (
                  <label
                    key={feature.key}
                    className={`flex items-center p-4 border-2 rounded-lg cursor-pointer transition-all duration-200 hover:border-primary-300 ${
                      formData.features[feature.key]
                        ? 'border-primary-500 bg-primary-50'
                        : 'border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={formData.features[feature.key]}
                      onChange={() => handleFeatureChange(feature.key)}
                      className="sr-only"
                    />
                    <div className="flex items-center space-x-3">
                      <span className="text-2xl">{feature.icon}</span>
                      <span className="font-medium text-gray-900">{feature.label}</span>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Property Policies */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Property Policies</h3>
              <div className="space-y-4">
                <label className="flex items-center p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                  <input
                    type="checkbox"
                    name="petFriendly"
                    checked={formData.petFriendly}
                    onChange={handleChange}
                    className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
                  />
                  <div className="ml-3">
                    <span className="font-medium text-gray-900">Pet Friendly</span>
                    <p className="text-sm text-gray-600">Allows pets in the property</p>
                  </div>
                </label>

                <label className="flex items-center p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                  <input
                    type="checkbox"
                    name="smokingAllowed"
                    checked={formData.smokingAllowed}
                    onChange={handleChange}
                    className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
                  />
                  <div className="ml-3">
                    <span className="font-medium text-gray-900">Smoking Allowed</span>
                    <p className="text-sm text-gray-600">Permits smoking inside the property</p>
                  </div>
                </label>
              </div>
            </div>

            {/* Accessibility Features */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Accessibility Features</h3>
              <div className="space-y-4">
                <label className="flex items-center p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                  <input
                    type="checkbox"
                    name="accessibility.wheelchairAccessible"
                    checked={formData.accessibility.wheelchairAccessible}
                    onChange={handleChange}
                    className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
                  />
                  <div className="ml-3">
                    <span className="font-medium text-gray-900">Wheelchair Accessible</span>
                    <p className="text-sm text-gray-600">Property is accessible for wheelchair users</p>
                  </div>
                </label>

                <label className="flex items-center p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                  <input
                    type="checkbox"
                    name="accessibility.groundFloor"
                    checked={formData.accessibility.groundFloor}
                    onChange={handleChange}
                    className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
                  />
                  <div className="ml-3">
                    <span className="font-medium text-gray-900">Ground Floor</span>
                    <p className="text-sm text-gray-600">Property is on the ground floor</p>
                  </div>
                </label>
              </div>
            </div>

            {/* Additional Information */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Additional Information</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Floor Level
                  </label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 outline-none">
                    <option value="">Select floor</option>
                    <option value="ground">Ground Floor</option>
                    <option value="1">1st Floor</option>
                    <option value="2">2nd Floor</option>
                    <option value="3">3rd Floor</option>
                    <option value="4">4th Floor</option>
                    <option value="5">5th Floor</option>
                    <option value="6">6th Floor</option>
                    <option value="7">7th Floor</option>
                    <option value="8">8th Floor</option>
                    <option value="9">9th Floor</option>
                    <option value="10+">10th Floor or Higher</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Orientation
                  </label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 outline-none">
                    <option value="">Select orientation</option>
                    <option value="north">North</option>
                    <option value="south">South</option>
                    <option value="east">East</option>
                    <option value="west">West</option>
                    <option value="northeast">Northeast</option>
                    <option value="northwest">Northwest</option>
                    <option value="southeast">Southeast</option>
                    <option value="southwest">Southwest</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <Button
                type="button"
                variant="secondary"
                onClick={handleBack}
                className="flex-1"
              >
                Back: Location & Address
              </Button>
              <Button
                type="submit"
                className="flex-1"
              >
                Next: Documentation Upload
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  )
}

export default PropertyListingStep3
