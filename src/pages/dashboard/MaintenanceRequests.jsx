import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import Navbar from '../../components/layouts/Navbar'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Modal from '../../components/ui/Modal'

const MaintenanceRequests = () => {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [showNewRequestModal, setShowNewRequestModal] = useState(false)
  const [newRequest, setNewRequest] = useState({
    propertyId: '',
    category: '',
    priority: 'medium',
    title: '',
    description: '',
    images: []
  })

  const maintenanceRequests = [
    {
      id: 1,
      property: 'Modern Apartment, Madrid',
      propertyId: 1,
      category: 'Plumbing',
      priority: 'high',
      title: 'Leaking faucet in kitchen',
      description: 'The kitchen faucet has been dripping constantly for the past two days.',
      status: 'in_progress',
      createdAt: '2025-01-12',
      updatedAt: '2025-01-13',
      createdBy: user?.role === 'Tenant' ? 'You' : 'Sarah Johnson (Tenant)',
      assignedTo: 'ProFix Plumbing Services',
      estimatedCost: 85,
      images: ['https://images.unsplash.com/photo-1585704032915-c3400ca199e7?w=400'],
      updates: [
        { date: '2025-01-13', message: 'Technician scheduled for Jan 15', by: 'ProFix Plumbing' },
        { date: '2025-01-12', message: 'Request received and reviewed', by: 'Property Manager' }
      ]
    },
    {
      id: 2,
      property: 'Modern Apartment, Madrid',
      propertyId: 1,
      category: 'Electrical',
      priority: 'medium',
      title: 'Light fixture not working in bedroom',
      description: 'The main ceiling light in the master bedroom stopped working yesterday.',
      status: 'pending',
      createdAt: '2025-01-11',
      updatedAt: '2025-01-11',
      createdBy: user?.role === 'Tenant' ? 'You' : 'Sarah Johnson (Tenant)',
      assignedTo: null,
      estimatedCost: null,
      images: [],
      updates: []
    },
    {
      id: 3,
      property: 'Luxury Penthouse, Barcelona',
      propertyId: 2,
      category: 'HVAC',
      priority: 'low',
      title: 'Annual AC maintenance',
      description: 'Schedule annual maintenance check for the air conditioning system.',
      status: 'completed',
      createdAt: '2024-12-20',
      updatedAt: '2025-01-05',
      createdBy: user?.role === 'Owner' ? 'You' : 'Mike Chen (Tenant)',
      assignedTo: 'CoolAir Services',
      estimatedCost: 120,
      actualCost: 115,
      images: [],
      updates: [
        { date: '2025-01-05', message: 'Maintenance completed. System in excellent condition.', by: 'CoolAir Services' },
        { date: '2024-12-22', message: 'Appointment scheduled for Jan 5', by: 'CoolAir Services' }
      ]
    }
  ]

  const properties = [
    { id: 1, name: 'Modern Apartment, Madrid' },
    { id: 2, name: 'Luxury Penthouse, Barcelona' },
    { id: 3, name: 'Cozy Studio, Valencia' }
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'in_progress': return 'bg-blue-100 text-blue-800'
      case 'completed': return 'bg-green-100 text-green-800'
      case 'cancelled': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-red-600'
      case 'medium': return 'text-yellow-600'
      case 'low': return 'text-green-600'
      default: return 'text-gray-600'
    }
  }

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'high': return '🔴'
      case 'medium': return '🟡'
      case 'low': return '🟢'
      default: return '⚪'
    }
  }

  const handleSubmitRequest = () => {
    console.log('Creating maintenance request:', newRequest)
    setShowNewRequestModal(false)
    setNewRequest({
      propertyId: '',
      category: '',
      priority: 'medium',
      title: '',
      description: '',
      images: []
    })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                Maintenance Requests
              </h1>
              <p className="text-gray-600">
                {user?.role === 'Tenant' ? 'Report and track property maintenance issues' : 'Manage maintenance requests for your properties'}
              </p>
            </div>
            <Button onClick={() => setShowNewRequestModal(true)}>
              + New Request
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="p-6 text-center">
            <div className="text-2xl font-bold text-gray-900 mb-1">
              {maintenanceRequests.length}
            </div>
            <div className="text-sm text-gray-600">Total Requests</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-2xl font-bold text-yellow-600 mb-1">
              {maintenanceRequests.filter(r => r.status === 'pending').length}
            </div>
            <div className="text-sm text-gray-600">Pending</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-2xl font-bold text-blue-600 mb-1">
              {maintenanceRequests.filter(r => r.status === 'in_progress').length}
            </div>
            <div className="text-sm text-gray-600">In Progress</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-2xl font-bold text-green-600 mb-1">
              {maintenanceRequests.filter(r => r.status === 'completed').length}
            </div>
            <div className="text-sm text-gray-600">Completed</div>
          </Card>
        </div>

        {/* Maintenance Requests List */}
        <div className="space-y-4">
          {maintenanceRequests.map((request) => (
            <Card key={request.id} className="overflow-hidden hover:shadow-xl transition-shadow">
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <span className="text-2xl">{getPriorityIcon(request.priority)}</span>
                      <h3 className="text-xl font-bold text-gray-900">{request.title}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(request.status)}`}>
                        {request.status.replace('_', ' ').charAt(0).toUpperCase() + request.status.replace('_', ' ').slice(1)}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-2">{request.property}</p>
                    <p className="text-gray-700 mb-3">{request.description}</p>
                    
                    <div className="grid md:grid-cols-3 gap-4 text-sm mb-4">
                      <div>
                        <span className="text-gray-600">Category:</span>
                        <span className="ml-2 font-semibold">{request.category}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Priority:</span>
                        <span className={`ml-2 font-semibold ${getPriorityColor(request.priority)}`}>
                          {request.priority.charAt(0).toUpperCase() + request.priority.slice(1)}
                        </span>
                      </div>
                      <div>
                        <span className="text-gray-600">Created:</span>
                        <span className="ml-2 font-semibold">{new Date(request.createdAt).toLocaleDateString()}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Created By:</span>
                        <span className="ml-2 font-semibold">{request.createdBy}</span>
                      </div>
                      {request.assignedTo && (
                        <div>
                          <span className="text-gray-600">Assigned To:</span>
                          <span className="ml-2 font-semibold">{request.assignedTo}</span>
                        </div>
                      )}
                      {request.estimatedCost && (
                        <div>
                          <span className="text-gray-600">Est. Cost:</span>
                          <span className="ml-2 font-semibold">€{request.estimatedCost}</span>
                        </div>
                      )}
                    </div>

                    {request.images.length > 0 && (
                      <div className="mb-4">
                        <p className="text-sm text-gray-600 mb-2">Attached Images:</p>
                        <div className="flex space-x-2">
                          {request.images.map((img, index) => (
                            <img 
                              key={index}
                              src={img}
                              alt={`Issue ${index + 1}`}
                              className="w-20 h-20 object-cover rounded-lg cursor-pointer hover:opacity-75 transition-opacity"
                            />
                          ))}
                        </div>
                      </div>
                    )}

                    {request.updates.length > 0 && (
                      <div className="mb-4">
                        <p className="text-sm font-semibold text-gray-900 mb-2">Updates:</p>
                        <div className="space-y-2">
                          {request.updates.map((update, index) => (
                            <div key={index} className="p-3 bg-blue-50 rounded-lg">
                              <div className="flex items-center justify-between mb-1">
                                <span className="text-xs font-semibold text-gray-700">{update.by}</span>
                                <span className="text-xs text-gray-500">{update.date}</span>
                              </div>
                              <p className="text-sm text-gray-700">{update.message}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {request.actualCost && (
                      <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                        <p className="text-sm">
                          <strong>Final Cost:</strong> €{request.actualCost} 
                          {request.actualCost < request.estimatedCost && (
                            <span className="text-green-600 ml-2">
                              (€{request.estimatedCost - request.actualCost} under budget!)
                            </span>
                          )}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="flex space-x-2 ml-4">
                    <Button size="sm" onClick={() => navigate(`/dashboard/property/${request.propertyId}`)}>
                      View Property
                    </Button>
                    {user?.role === 'Owner' && request.status === 'pending' && (
                      <Button size="sm" variant="secondary">
                        Assign Vendor
                      </Button>
                    )}
                    {request.status !== 'completed' && (
                      <Button size="sm" variant="secondary">
                        Add Update
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* No Requests */}
        {maintenanceRequests.length === 0 && (
          <Card className="p-12 text-center">
            <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No maintenance requests</h3>
            <p className="text-gray-600 mb-4">All systems running smoothly!</p>
          </Card>
        )}
      </div>

      {/* New Request Modal */}
      <Modal isOpen={showNewRequestModal} onClose={() => setShowNewRequestModal(false)}>
        <div className="p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Create Maintenance Request</h2>
          
          <form onSubmit={(e) => { e.preventDefault(); handleSubmitRequest(); }}>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Property</label>
                <select
                  value={newRequest.propertyId}
                  onChange={(e) => setNewRequest({ ...newRequest, propertyId: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  required
                >
                  <option value="">Select property...</option>
                  {properties.map((property) => (
                    <option key={property.id} value={property.id}>{property.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                <select
                  value={newRequest.category}
                  onChange={(e) => setNewRequest({ ...newRequest, category: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  required
                >
                  <option value="">Select category...</option>
                  <option value="Plumbing">Plumbing</option>
                  <option value="Electrical">Electrical</option>
                  <option value="HVAC">HVAC</option>
                  <option value="Appliances">Appliances</option>
                  <option value="Structural">Structural</option>
                  <option value="Locks & Security">Locks & Security</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
                <div className="grid grid-cols-3 gap-3">
                  {['low', 'medium', 'high'].map((priority) => (
                    <button
                      key={priority}
                      type="button"
                      onClick={() => setNewRequest({ ...newRequest, priority })}
                      className={`p-3 rounded-lg border-2 font-semibold capitalize transition-all ${
                        newRequest.priority === priority
                          ? 'bg-primary-600 text-white border-primary-600'
                          : 'bg-white text-gray-700 border-gray-300 hover:border-primary-300'
                      }`}
                    >
                      {priority}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Issue Title</label>
                <input
                  type="text"
                  value={newRequest.title}
                  onChange={(e) => setNewRequest({ ...newRequest, title: e.target.value })}
                  placeholder="e.g., Leaking faucet in kitchen"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                <textarea
                  value={newRequest.description}
                  onChange={(e) => setNewRequest({ ...newRequest, description: e.target.value })}
                  rows={4}
                  placeholder="Describe the issue in detail..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Photos (Optional)</label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-primary-400 transition-colors cursor-pointer">
                  <svg className="w-12 h-12 text-gray-400 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <p className="text-gray-600">Click to upload or drag and drop</p>
                  <p className="text-sm text-gray-500">PNG, JPG up to 10MB</p>
                </div>
              </div>
            </div>

            <div className="flex space-x-3 mt-6">
              <Button variant="secondary" onClick={() => setShowNewRequestModal(false)} className="flex-1">
                Cancel
              </Button>
              <Button type="submit" className="flex-1">
                Submit Request
              </Button>
            </div>
          </form>
        </div>
      </Modal>
    </div>
  )
}

export default MaintenanceRequests
