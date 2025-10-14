import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/layouts/Navbar'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import Card from '../../components/ui/Card'

const ContractCreationStep1 = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    contractType: 'rental',
    propertyId: '',
    tenantId: '',
    startDate: '',
    endDate: '',
    monthlyRent: '',
    deposit: '',
    parties: {
      owner: '',
      tenant: '',
      agent: ''
    }
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    if (name.includes('.')) {
      const [parent, child] = name.split('.')
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }))
    }
  }

  const handleNext = () => {
    localStorage.setItem('contractCreation_data', JSON.stringify(formData))
    navigate('/contract/new/terms')
  }

  const handleBack = () => {
    navigate(-1)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Contract Type & Parties</span>
            <span className="text-sm font-medium text-gray-700">Step 1 of 3</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-primary-600 h-2 rounded-full transition-all duration-300" style={{ width: '33%' }}></div>
          </div>
        </div>

        <Card className="p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Create New Contract
            </h1>
            <p className="text-gray-600">
              Select contract type and define the parties involved
            </p>
          </div>

          <form onSubmit={(e) => { e.preventDefault(); handleNext(); }}>
            {/* Contract Type */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Contract Type</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <label className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all duration-200 hover:border-primary-300 ${
                  formData.contractType === 'rental'
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-gray-200 hover:bg-gray-50'
                }`}>
                  <input
                    type="radio"
                    name="contractType"
                    value="rental"
                    checked={formData.contractType === 'rental'}
                    onChange={handleChange}
                    className="sr-only"
                  />
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Rental Agreement</h4>
                      <p className="text-sm text-gray-600">Standard residential rental contract</p>
                    </div>
                  </div>
                </label>

                <label className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all duration-200 hover:border-primary-300 ${
                  formData.contractType === 'sale'
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-gray-200 hover:bg-gray-50'
                }`}>
                  <input
                    type="radio"
                    name="contractType"
                    value="sale"
                    checked={formData.contractType === 'sale'}
                    onChange={handleChange}
                    className="sr-only"
                  />
                  <div className="flex items-center space-x-3">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                      </svg>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900">Sales Agreement</h4>
                      <p className="text-sm text-gray-600">Property purchase contract</p>
                    </div>
                  </div>
                </label>
              </div>
            </div>

            {/* Property Selection */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Property</h3>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Select Property
                </label>
                <select
                  name="propertyId"
                  value={formData.propertyId}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 outline-none"
                  required
                >
                  <option value="">Choose a property</option>
                  <option value="1">Modern Apartment in City Center - Madrid</option>
                  <option value="2">Luxury Penthouse with Ocean View - Barcelona</option>
                  <option value="3">Cozy Studio near University - Valencia</option>
                </select>
              </div>
            </div>

            {/* Parties Information */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Parties Involved</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <Input
                    type="text"
                    name="parties.owner"
                    label="Property Owner"
                    placeholder="John Smith"
                    value={formData.parties.owner}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div>
                  <Input
                    type="text"
                    name="parties.tenant"
                    label="Tenant/Buyer"
                    placeholder="Jane Doe"
                    value={formData.parties.tenant}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="md:col-span-2">
                  <Input
                    type="text"
                    name="parties.agent"
                    label="Agent (Optional)"
                    placeholder="Real Estate Agent Name"
                    value={formData.parties.agent}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>

            {/* Contract Duration */}
            {formData.contractType === 'rental' && (
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Contract Duration</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Start Date
                    </label>
                    <input
                      type="date"
                      name="startDate"
                      value={formData.startDate}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      End Date
                    </label>
                    <input
                      type="date"
                      name="endDate"
                      value={formData.endDate}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 outline-none"
                      required
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Financial Terms */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Financial Terms</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <Input
                  type="number"
                  name="monthlyRent"
                  label={formData.contractType === 'rental' ? 'Monthly Rent (€)' : 'Purchase Price (€)'}
                  placeholder="1200"
                  value={formData.monthlyRent}
                  onChange={handleChange}
                  required
                />
                <Input
                  type="number"
                  name="deposit"
                  label={formData.contractType === 'rental' ? 'Security Deposit (€)' : 'Down Payment (€)'}
                  placeholder="2400"
                  value={formData.deposit}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            {/* Legal Notice */}
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Legal Notice</h3>
                  <p className="text-sm text-gray-700">
                    This contract will be generated using AI and reviewed by our legal team. 
                    All parties will receive a copy for review before signing.
                  </p>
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
                Cancel
              </Button>
              <Button
                type="submit"
                className="flex-1"
              >
                Next: Define Terms
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  )
}

export default ContractCreationStep1
