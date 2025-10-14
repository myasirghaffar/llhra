import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/layouts/Navbar'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'

const PropertyListingStep5 = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({})
  const [pricing, setPricing] = useState({
    monthlyRent: '',
    deposit: '',
    utilities: 'not included',
    petDeposit: '',
    lateFee: ''
  })

  useEffect(() => {
    // Load data from localStorage
    const data = JSON.parse(localStorage.getItem('propertyListing_data') || '{}')
    setFormData(data)
    
    // Auto-calculate deposit (typically 2 months rent)
    if (data.bedrooms) {
      const estimatedRent = data.bedrooms * 600 + 400 // Rough estimation
      setPricing(prev => ({
        ...prev,
        monthlyRent: estimatedRent.toString(),
        deposit: (estimatedRent * 2).toString()
      }))
    }
  }, [])

  const handlePricingChange = (e) => {
    const { name, value } = e.target
    setPricing(prev => ({
      ...prev,
      [name]: value
    }))
    
    // Auto-calculate deposit when rent changes
    if (name === 'monthlyRent' && value) {
      setPricing(prev => ({
        ...prev,
        deposit: (parseFloat(value) * 2).toString()
      }))
    }
  }

  const handlePublish = () => {
    // Simulate publishing
    const propertyData = {
      ...formData,
      pricing,
      status: 'published',
      publishedAt: new Date().toISOString()
    }
    
    // Store in localStorage (in real app, this would be sent to backend)
    localStorage.setItem('propertyListing_data', JSON.stringify(propertyData))
    
    // Navigate to property dashboard
    navigate('/dashboard/owner')
  }

  const handleBack = () => {
    navigate('/property/new/documents')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Review & Publish</span>
            <span className="text-sm font-medium text-gray-700">Step 5 of 5</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-primary-600 h-2 rounded-full transition-all duration-300" style={{ width: '100%' }}></div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Property Summary */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Property Summary</h2>
              
              {/* Basic Details */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Basic Details</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <span className="text-gray-600">Title:</span>
                    <p className="font-medium">{formData.title || 'Not specified'}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Type:</span>
                    <p className="font-medium capitalize">{formData.propertyType || 'Not specified'}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Bedrooms:</span>
                    <p className="font-medium">{formData.bedrooms || 'Not specified'}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Bathrooms:</span>
                    <p className="font-medium">{formData.bathrooms || 'Not specified'}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Area:</span>
                    <p className="font-medium">{formData.area || 'Not specified'} m²</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Furnished:</span>
                    <p className="font-medium capitalize">{formData.furnished || 'Not specified'}</p>
                  </div>
                </div>
              </div>

              {/* Location */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Location</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <span className="text-gray-600">Address:</span>
                    <p className="font-medium">{formData.location?.address || 'Not specified'}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">City:</span>
                    <p className="font-medium">{formData.location?.city || 'Not specified'}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Neighborhood:</span>
                    <p className="font-medium">{formData.location?.neighborhood || 'Not specified'}</p>
                  </div>
                  <div>
                    <span className="text-gray-600">Country:</span>
                    <p className="font-medium">{formData.location?.country || 'Not specified'}</p>
                  </div>
                </div>
              </div>

              {/* Features */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Features & Amenities</h3>
                <div className="grid md:grid-cols-2 gap-2">
                  {formData.features && Object.entries(formData.features.features || {}).map(([key, value]) => 
                    value ? (
                      <div key={key} className="flex items-center space-x-2">
                        <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-sm text-gray-700 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                      </div>
                    ) : null
                  )}
                </div>
              </div>

              {/* Description */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Description</h3>
                <p className="text-gray-700">{formData.description || 'No description provided'}</p>
              </div>
            </Card>
          </div>

          {/* Pricing & Publish */}
          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Pricing Details</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Monthly Rent (€)
                  </label>
                  <input
                    type="number"
                    name="monthlyRent"
                    value={pricing.monthlyRent}
                    onChange={handlePricingChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Security Deposit (€)
                  </label>
                  <input
                    type="number"
                    name="deposit"
                    value={pricing.deposit}
                    onChange={handlePricingChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Utilities
                  </label>
                  <select
                    name="utilities"
                    value={pricing.utilities}
                    onChange={handlePricingChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  >
                    <option value="not included">Not Included</option>
                    <option value="partially included">Partially Included</option>
                    <option value="fully included">Fully Included</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Pet Deposit (€)
                  </label>
                  <input
                    type="number"
                    name="petDeposit"
                    value={pricing.petDeposit}
                    onChange={handlePricingChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="Optional"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Late Fee (€)
                  </label>
                  <input
                    type="number"
                    name="lateFee"
                    value={pricing.lateFee}
                    onChange={handlePricingChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    placeholder="Optional"
                  />
                </div>
              </div>
            </Card>

            {/* Publish Actions */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Ready to Publish?</h3>
              
              <div className="space-y-4">
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="flex items-center space-x-2">
                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                    <span className="text-sm font-medium text-green-800">All requirements completed</span>
                  </div>
                </div>

                <div className="space-y-2 text-sm text-gray-600">
                  <p>✓ Property details verified</p>
                  <p>✓ Location confirmed</p>
                  <p>✓ Features documented</p>
                  <p>✓ Documents uploaded</p>
                  <p>✓ Pricing set</p>
                </div>

                <div className="flex gap-3">
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={handleBack}
                    className="flex-1"
                  >
                    Back
                  </Button>
                  <Button
                    onClick={handlePublish}
                    className="flex-1"
                  >
                    Publish Listing
                  </Button>
                </div>
              </div>
            </Card>

            {/* Tips */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Publishing Tips</h3>
              <div className="space-y-3 text-sm text-gray-600">
                <div className="flex items-start space-x-2">
                  <svg className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p>Your listing will be visible to potential tenants immediately</p>
                </div>
                <div className="flex items-start space-x-2">
                  <svg className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p>You can edit your listing anytime from your dashboard</p>
                </div>
                <div className="flex items-start space-x-2">
                  <svg className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p>We'll notify you when you receive applications</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PropertyListingStep5
