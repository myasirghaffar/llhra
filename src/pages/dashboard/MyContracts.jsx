import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/layouts/Navbar'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'

const MyContracts = () => {
  const navigate = useNavigate()
  const [contracts, setContracts] = useState([
    {
      id: 1,
      propertyAddress: 'Modern Apartment, Madrid',
      otherParty: 'Sarah Johnson',
      type: 'Rental Agreement',
      status: 'Active',
      startDate: '2024-01-15',
      endDate: '2025-01-15',
      monthlyAmount: 1200,
      signedAt: '2024-01-10',
      documentUrl: '/contracts/contract-1.pdf',
      notification: null,
      aiInsight: null
    },
    {
      id: 2,
      propertyAddress: 'Luxury Penthouse, Barcelona',
      otherParty: 'Mike Chen',
      type: 'Rental Agreement',
      status: 'Pending Signature',
      startDate: '2025-02-01',
      endDate: '2026-02-01',
      monthlyAmount: 2200,
      signedAt: null,
      documentUrl: '/contracts/contract-2.pdf',
      notification: 'Contract requires your signature',
      aiInsight: null
    },
    {
      id: 3,
      propertyAddress: 'Cozy Studio, Valencia',
      otherParty: 'Emma Rodriguez',
      type: 'Rental Agreement',
      status: 'Draft',
      startDate: '2025-03-01',
      endDate: '2026-03-01',
      monthlyAmount: 800,
      signedAt: null,
      documentUrl: null,
      notification: null,
      aiInsight: 'Contract has 2 pending clauses due to negotiation'
    },
    {
      id: 4,
      propertyAddress: 'Family House, Seville',
      otherParty: 'David Martinez',
      type: 'Rental Agreement',
      status: 'Ended',
      startDate: '2023-01-01',
      endDate: '2024-01-01',
      monthlyAmount: 1800,
      signedAt: '2022-12-20',
      documentUrl: '/contracts/contract-4.pdf',
      notification: null,
      aiInsight: null
    }
  ])

  const [filterStatus, setFilterStatus] = useState('')
  const [searchQuery, setSearchQuery] = useState('')

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800'
      case 'Pending Signature': return 'bg-yellow-100 text-yellow-800'
      case 'Draft': return 'bg-blue-100 text-blue-800'
      case 'Ended': return 'bg-gray-100 text-gray-800'
      case 'Defaulted': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const filteredContracts = contracts.filter(contract => {
    if (filterStatus && contract.status !== filterStatus) return false
    if (searchQuery && !contract.propertyAddress.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !contract.otherParty.toLowerCase().includes(searchQuery.toLowerCase())) return false
    return true
  })

  const handleDownload = (contractId) => {
    console.log('Downloading contract:', contractId)
    // Simulate download
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            My Contracts
          </h1>
          <p className="text-gray-600">
            Overview of all your active, pending, and past contracts
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="p-6 text-center">
            <div className="text-2xl font-bold text-green-600 mb-1">
              {contracts.filter(c => c.status === 'Active').length}
            </div>
            <div className="text-sm text-gray-600">Active</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-2xl font-bold text-yellow-600 mb-1">
              {contracts.filter(c => c.status === 'Pending Signature').length}
            </div>
            <div className="text-sm text-gray-600">Pending Signature</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-2xl font-bold text-blue-600 mb-1">
              {contracts.filter(c => c.status === 'Draft').length}
            </div>
            <div className="text-sm text-gray-600">Draft</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-2xl font-bold text-gray-600 mb-1">
              {contracts.filter(c => c.status === 'Ended').length}
            </div>
            <div className="text-sm text-gray-600">Ended</div>
          </Card>
        </div>

        {/* Filters & Search */}
        <Card className="p-6 mb-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search contracts..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
                <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>

              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="">All Statuses</option>
                <option value="Active">Active</option>
                <option value="Pending Signature">Pending Signature</option>
                <option value="Draft">Draft</option>
                <option value="Ended">Ended</option>
              </select>
            </div>

            <Button onClick={() => navigate('/contract/new/type-parties')}>
              Create New Contract
            </Button>
          </div>
        </Card>

        {/* Contracts List */}
        <div className="space-y-4">
          {filteredContracts.map((contract) => (
            <Card key={contract.id} className="overflow-hidden hover:shadow-xl transition-shadow">
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-bold text-gray-900">{contract.propertyAddress}</h3>
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(contract.status)}`}>
                        {contract.status}
                      </span>
                    </div>
                    
                    <div className="grid md:grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-gray-600">Other Party:</span>
                        <span className="font-medium ml-2">{contract.otherParty}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Type:</span>
                        <span className="font-medium ml-2">{contract.type}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Monthly Amount:</span>
                        <span className="font-medium ml-2">€{contract.monthlyAmount}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Start Date:</span>
                        <span className="font-medium ml-2">{new Date(contract.startDate).toLocaleDateString()}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">End Date:</span>
                        <span className="font-medium ml-2">{new Date(contract.endDate).toLocaleDateString()}</span>
                      </div>
                      {contract.signedAt && (
                        <div>
                          <span className="text-gray-600">Signed:</span>
                          <span className="font-medium ml-2">{new Date(contract.signedAt).toLocaleDateString()}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex space-x-2 ml-4">
                    <Button size="sm">
                      View Details
                    </Button>
                    {contract.documentUrl && (
                      <Button size="sm" variant="secondary" onClick={() => handleDownload(contract.id)}>
                        Download PDF
                      </Button>
                    )}
                  </div>
                </div>

                {/* Notifications */}
                {contract.notification && (
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-4">
                    <div className="flex items-center space-x-2">
                      <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                      <span className="font-semibold text-yellow-800">❗ {contract.notification}</span>
                    </div>
                  </div>
                )}

                {/* AI Insights */}
                {contract.aiInsight && (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <div className="flex items-center space-x-2">
                      <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                      </svg>
                      <span className="font-semibold text-blue-800">💡 {contract.aiInsight}</span>
                    </div>
                  </div>
                )}
              </div>
            </Card>
          ))}
        </div>

        {/* No Results */}
        {filteredContracts.length === 0 && (
          <Card className="p-12 text-center">
            <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No contracts found</h3>
            <p className="text-gray-600 mb-4">You haven't created any contracts yet</p>
            <Button onClick={() => navigate('/contract/new/type-parties')}>
              Create Your First Contract
            </Button>
          </Card>
        )}
      </div>
    </div>
  )
}

export default MyContracts
