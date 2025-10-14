import { useState, useEffect } from 'react'
import { useAuth } from '../../context/AuthContext'
import Navbar from '../../components/layouts/Navbar'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import Card from '../../components/ui/Card'

const MyProfile = () => {
  const { user } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    fullName: 'John Smith',
    email: 'john.smith@example.com',
    phone: '+34 612 345 678',
    dni: '12345678X',
    country: 'Spain',
    address: '123 Main Street',
    city: 'Madrid',
    postalCode: '28001',
    dateOfBirth: '1990-01-15',
    occupation: 'Software Engineer',
    monthlyIncome: '3500',
    emergencyContact: {
      name: 'Jane Smith',
      phone: '+34 612 345 679',
      relationship: 'Sister'
    }
  })

  const [LLHARScore, setLLHARScore] = useState({
    score: 87,
    status: 'Excellent',
    components: {
      income: 95,
      creditHistory: 85,
      documentation: 90,
      rentalHistory: 80
    }
  })

  useEffect(() => {
    // Load user data from localStorage or context
    if (user) {
      setFormData(prev => ({
        ...prev,
        email: user.email || prev.email,
        fullName: user.name || prev.fullName
      }))
    }
  }, [user])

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

  const handleSave = () => {
    // Save to backend
    console.log('Saving profile:', formData)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setIsEditing(false)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            My Profile
          </h1>
          <p className="text-gray-600">
            Manage your personal information and preferences
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="p-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Personal Information</h2>
                {!isEditing && (
                  <Button variant="secondary" onClick={() => setIsEditing(true)}>
                    Edit Profile
                  </Button>
                )}
              </div>

              <form>
                <div className="grid md:grid-cols-2 gap-6">
                  <Input
                    type="text"
                    name="fullName"
                    label="Full Name"
                    value={formData.fullName}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />

                  <Input
                    type="email"
                    name="email"
                    label="Email Address"
                    value={formData.email}
                    onChange={handleChange}
                    disabled={true}
                  />

                  <Input
                    type="tel"
                    name="phone"
                    label="Phone Number"
                    value={formData.phone}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />

                  <Input
                    type="text"
                    name="dni"
                    label="DNI / National ID"
                    value={formData.dni}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />

                  <Input
                    type="date"
                    name="dateOfBirth"
                    label="Date of Birth"
                    value={formData.dateOfBirth}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Country
                    </label>
                    <select
                      name="country"
                      value={formData.country}
                      onChange={handleChange}
                      disabled={!isEditing}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 outline-none disabled:bg-gray-100"
                    >
                      <option value="Spain">Spain</option>
                      <option value="Portugal">Portugal</option>
                      <option value="France">France</option>
                      <option value="Germany">Germany</option>
                    </select>
                  </div>

                  <div className="md:col-span-2">
                    <Input
                      type="text"
                      name="address"
                      label="Address"
                      value={formData.address}
                      onChange={handleChange}
                      disabled={!isEditing}
                    />
                  </div>

                  <Input
                    type="text"
                    name="city"
                    label="City"
                    value={formData.city}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />

                  <Input
                    type="text"
                    name="postalCode"
                    label="Postal Code"
                    value={formData.postalCode}
                    onChange={handleChange}
                    disabled={!isEditing}
                  />
                </div>

                {isEditing && (
                  <div className="flex gap-4 mt-6">
                    <Button onClick={handleCancel} variant="secondary" className="flex-1">
                      Cancel
                    </Button>
                    <Button onClick={handleSave} className="flex-1">
                      Save Changes
                    </Button>
                  </div>
                )}
              </form>
            </Card>

            {/* Employment Information */}
            <Card className="p-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Employment Information</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <Input
                  type="text"
                  name="occupation"
                  label="Occupation"
                  value={formData.occupation}
                  onChange={handleChange}
                  disabled={!isEditing}
                />

                <Input
                  type="number"
                  name="monthlyIncome"
                  label="Monthly Income (€)"
                  value={formData.monthlyIncome}
                  onChange={handleChange}
                  disabled={!isEditing}
                />
              </div>
            </Card>

            {/* Emergency Contact */}
            <Card className="p-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Emergency Contact</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <Input
                  type="text"
                  name="emergencyContact.name"
                  label="Contact Name"
                  value={formData.emergencyContact.name}
                  onChange={handleChange}
                  disabled={!isEditing}
                />

                <Input
                  type="tel"
                  name="emergencyContact.phone"
                  label="Contact Phone"
                  value={formData.emergencyContact.phone}
                  onChange={handleChange}
                  disabled={!isEditing}
                />

                <Input
                  type="text"
                  name="emergencyContact.relationship"
                  label="Relationship"
                  value={formData.emergencyContact.relationship}
                  onChange={handleChange}
                  disabled={!isEditing}
                />
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* LLHARScore Widget */}
            <Card className="p-6 bg-gradient-to-br from-primary-600 to-primary-800 text-white">
              <h3 className="text-lg font-semibold mb-4">Your LLHARScore™</h3>
              <div className="text-center mb-4">
                <div className="text-5xl font-bold mb-2">{LLHARScore.score}</div>
                <div className="text-primary-100 text-lg">{LLHARScore.status}</div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-primary-100">Income Verification</span>
                  <span className="font-semibold">{LLHARScore.components.income}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-primary-100">Credit History</span>
                  <span className="font-semibold">{LLHARScore.components.creditHistory}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-primary-100">Documentation</span>
                  <span className="font-semibold">{LLHARScore.components.documentation}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-primary-100">Rental History</span>
                  <span className="font-semibold">{LLHARScore.components.rentalHistory}%</span>
                </div>
              </div>
              <Button variant="secondary" className="w-full mt-4">
                Improve Score
              </Button>
            </Card>

            {/* Account Settings */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Account Settings</h3>
              <div className="space-y-3">
                <Button variant="secondary" className="w-full">
                  Change Password
                </Button>
                <Button variant="secondary" className="w-full">
                  Notification Settings
                </Button>
                <Button variant="secondary" className="w-full">
                  Privacy Settings
                </Button>
                <Button variant="danger" className="w-full">
                  Delete Account
                </Button>
              </div>
            </Card>

            {/* Verification Status */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Verification Status</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">Email</span>
                  <span className="flex items-center text-green-600">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Verified
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">Phone</span>
                  <span className="flex items-center text-green-600">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Verified
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">Identity</span>
                  <span className="flex items-center text-green-600">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Verified
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">Income</span>
                  <span className="flex items-center text-yellow-600">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    Pending
                  </span>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MyProfile
