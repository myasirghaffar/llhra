import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/layouts/Navbar'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import Card from '../../components/ui/Card'

const ContractCreationStep2 = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    utilities: 'not included',
    petPolicy: 'not allowed',
    smokingPolicy: 'not allowed',
    maintenance: 'tenant responsible',
    insurance: 'tenant required',
    lateFees: {
      enabled: true,
      amount: 50,
      gracePeriod: 5
    },
    renewalTerms: 'automatic',
    terminationNotice: 30,
    specialTerms: ''
  })

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    if (name.includes('.')) {
      const [parent, child] = name.split('.')
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: type === 'checkbox' ? checked : value
        }
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }))
    }
  }

  const handleNext = () => {
    const existingData = JSON.parse(localStorage.getItem('contractCreation_data') || '{}')
    const updatedData = { ...existingData, terms: formData }
    localStorage.setItem('contractCreation_data', JSON.stringify(updatedData))
    navigate('/contract/new/review-send')
  }

  const handleBack = () => {
    navigate('/contract/new/type-parties')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Define Terms</span>
            <span className="text-sm font-medium text-gray-700">Step 2 of 3</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-primary-600 h-2 rounded-full transition-all duration-300" style={{ width: '67%' }}></div>
          </div>
        </div>

        <Card className="p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Contract Terms & Conditions
            </h1>
            <p className="text-gray-600">
              Define the specific terms and conditions for this contract
            </p>
          </div>

          <form onSubmit={(e) => { e.preventDefault(); handleNext(); }}>
            {/* Utilities */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Utilities</h3>
              <div className="grid md:grid-cols-3 gap-4">
                <label className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all duration-200 hover:border-primary-300 ${
                  formData.utilities === 'not included'
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-gray-200 hover:bg-gray-50'
                }`}>
                  <input
                    type="radio"
                    name="utilities"
                    value="not included"
                    checked={formData.utilities === 'not included'}
                    onChange={handleChange}
                    className="sr-only"
                  />
                  <div className="text-center">
                    <h4 className="font-semibold text-gray-900">Not Included</h4>
                    <p className="text-sm text-gray-600">Tenant pays all utilities</p>
                  </div>
                </label>

                <label className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all duration-200 hover:border-primary-300 ${
                  formData.utilities === 'partially included'
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-gray-200 hover:bg-gray-50'
                }`}>
                  <input
                    type="radio"
                    name="utilities"
                    value="partially included"
                    checked={formData.utilities === 'partially included'}
                    onChange={handleChange}
                    className="sr-only"
                  />
                  <div className="text-center">
                    <h4 className="font-semibold text-gray-900">Partially Included</h4>
                    <p className="text-sm text-gray-600">Some utilities included</p>
                  </div>
                </label>

                <label className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all duration-200 hover:border-primary-300 ${
                  formData.utilities === 'fully included'
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-gray-200 hover:bg-gray-50'
                }`}>
                  <input
                    type="radio"
                    name="utilities"
                    value="fully included"
                    checked={formData.utilities === 'fully included'}
                    onChange={handleChange}
                    className="sr-only"
                  />
                  <div className="text-center">
                    <h4 className="font-semibold text-gray-900">Fully Included</h4>
                    <p className="text-sm text-gray-600">All utilities included</p>
                  </div>
                </label>
              </div>
            </div>

            {/* Pet Policy */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Pet Policy</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <label className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all duration-200 hover:border-primary-300 ${
                  formData.petPolicy === 'not allowed'
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-gray-200 hover:bg-gray-50'
                }`}>
                  <input
                    type="radio"
                    name="petPolicy"
                    value="not allowed"
                    checked={formData.petPolicy === 'not allowed'}
                    onChange={handleChange}
                    className="sr-only"
                  />
                  <div className="text-center">
                    <h4 className="font-semibold text-gray-900">Not Allowed</h4>
                    <p className="text-sm text-gray-600">No pets permitted</p>
                  </div>
                </label>

                <label className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all duration-200 hover:border-primary-300 ${
                  formData.petPolicy === 'allowed'
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-gray-200 hover:bg-gray-50'
                }`}>
                  <input
                    type="radio"
                    name="petPolicy"
                    value="allowed"
                    checked={formData.petPolicy === 'allowed'}
                    onChange={handleChange}
                    className="sr-only"
                  />
                  <div className="text-center">
                    <h4 className="font-semibold text-gray-900">Allowed</h4>
                    <p className="text-sm text-gray-600">Pets permitted with deposit</p>
                  </div>
                </label>
              </div>
            </div>

            {/* Smoking Policy */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Smoking Policy</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <label className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all duration-200 hover:border-primary-300 ${
                  formData.smokingPolicy === 'not allowed'
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-gray-200 hover:bg-gray-50'
                }`}>
                  <input
                    type="radio"
                    name="smokingPolicy"
                    value="not allowed"
                    checked={formData.smokingPolicy === 'not allowed'}
                    onChange={handleChange}
                    className="sr-only"
                  />
                  <div className="text-center">
                    <h4 className="font-semibold text-gray-900">Not Allowed</h4>
                    <p className="text-sm text-gray-600">No smoking inside property</p>
                  </div>
                </label>

                <label className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all duration-200 hover:border-primary-300 ${
                  formData.smokingPolicy === 'allowed'
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-gray-200 hover:bg-gray-50'
                }`}>
                  <input
                    type="radio"
                    name="smokingPolicy"
                    value="allowed"
                    checked={formData.smokingPolicy === 'allowed'}
                    onChange={handleChange}
                    className="sr-only"
                  />
                  <div className="text-center">
                    <h4 className="font-semibold text-gray-900">Allowed</h4>
                    <p className="text-sm text-gray-600">Smoking permitted</p>
                  </div>
                </label>
              </div>
            </div>

            {/* Maintenance Responsibility */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Maintenance Responsibility</h3>
              <div className="mb-4">
                <select
                  name="maintenance"
                  value={formData.maintenance}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 outline-none"
                >
                  <option value="tenant responsible">Tenant Responsible</option>
                  <option value="owner responsible">Owner Responsible</option>
                  <option value="shared responsibility">Shared Responsibility</option>
                </select>
              </div>
            </div>

            {/* Insurance */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Insurance</h3>
              <div className="mb-4">
                <select
                  name="insurance"
                  value={formData.insurance}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 outline-none"
                >
                  <option value="tenant required">Tenant Insurance Required</option>
                  <option value="owner provided">Owner Provides Insurance</option>
                  <option value="not required">Not Required</option>
                </select>
              </div>
            </div>

            {/* Late Fees */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Late Payment Fees</h3>
              <div className="bg-gray-50 p-6 rounded-xl">
                <div className="flex items-center mb-4">
                  <input
                    type="checkbox"
                    name="lateFees.enabled"
                    checked={formData.lateFees.enabled}
                    onChange={handleChange}
                    className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
                  />
                  <label className="ml-2 font-medium text-gray-900">Enable late payment fees</label>
                </div>
                
                {formData.lateFees.enabled && (
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Late Fee Amount (€)
                      </label>
                      <input
                        type="number"
                        name="lateFees.amount"
                        value={formData.lateFees.amount}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Grace Period (days)
                      </label>
                      <input
                        type="number"
                        name="lateFees.gracePeriod"
                        value={formData.lateFees.gracePeriod}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 outline-none"
                      />
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Renewal Terms */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Renewal Terms</h3>
              <div className="mb-4">
                <select
                  name="renewalTerms"
                  value={formData.renewalTerms}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 outline-none"
                >
                  <option value="automatic">Automatic Renewal</option>
                  <option value="manual">Manual Renewal Required</option>
                  <option value="fixed term">Fixed Term Only</option>
                </select>
              </div>
            </div>

            {/* Termination Notice */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Termination Notice</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Notice Period (days)
                  </label>
                  <input
                    type="number"
                    name="terminationNotice"
                    value={formData.terminationNotice}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Special Terms */}
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Special Terms & Conditions</h3>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Additional Terms (Optional)
                </label>
                <textarea
                  name="specialTerms"
                  rows={4}
                  placeholder="Any additional terms or special conditions..."
                  value={formData.specialTerms}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 outline-none"
                />
              </div>
            </div>

            <div className="flex gap-4">
              <Button
                type="button"
                variant="secondary"
                onClick={handleBack}
                className="flex-1"
              >
                Back: Contract Type & Parties
              </Button>
              <Button
                type="submit"
                className="flex-1"
              >
                Next: Review & Send
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  )
}

export default ContractCreationStep2
