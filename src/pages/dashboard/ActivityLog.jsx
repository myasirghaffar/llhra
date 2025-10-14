import { useState } from 'react'
import Navbar from '../../components/layouts/Navbar'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Modal from '../../components/ui/Modal'

const ActivityLog = () => {
  const [activities, setActivities] = useState([
    {
      id: 1,
      type: 'document',
      description: 'Document "DNI-JohnDoe.pdf" uploaded',
      actor: 'You',
      status: 'Completed',
      timestamp: '2025-01-10T14:30:00',
      traceId: 'trace-abc-123',
      payload: { documentType: 'DNI', fileSize: '2.4MB' },
      relatedEntity: { type: 'document', id: 'doc-123' }
    },
    {
      id: 2,
      type: 'contract',
      description: 'Contract "Rental-Property123" signed by Tenant',
      actor: 'System (ContractAgent)',
      status: 'Completed',
      timestamp: '2025-01-10T12:15:00',
      traceId: 'trace-def-456',
      payload: { contractId: 'contract-123', signedBy: 'Sarah Johnson' },
      relatedEntity: { type: 'contract', id: 'contract-123' }
    },
    {
      id: 3,
      type: 'scoring',
      description: 'AI calculated your LLHARScore',
      actor: 'System (ScoringAgent)',
      status: 'Completed',
      timestamp: '2025-01-10T10:00:00',
      traceId: 'trace-ghi-789',
      payload: { score: 87, components: { income: 95, documents: 90 } },
      relatedEntity: { type: 'profile', id: 'user-123' }
    },
    {
      id: 4,
      type: 'payment',
      description: 'Payment of €1,200 processed for Property "Calle Mayor 10"',
      actor: 'You',
      status: 'Completed',
      timestamp: '2025-01-09T16:45:00',
      traceId: 'trace-jkl-012',
      payload: { amount: 1200, paymentMethod: 'card', transactionId: 'txn-xyz' },
      relatedEntity: { type: 'payment', id: 'payment-456' }
    },
    {
      id: 5,
      type: 'property',
      description: 'Property listing "Modern Apartment" published',
      actor: 'You',
      status: 'Completed',
      timestamp: '2025-01-08T11:20:00',
      traceId: 'trace-mno-345',
      payload: { propertyId: 'prop-789', listingType: 'rent' },
      relatedEntity: { type: 'property', id: 'prop-789' }
    },
    {
      id: 6,
      type: 'document',
      description: 'Document verification failed',
      actor: 'System (DocAgent)',
      status: 'Failed',
      timestamp: '2025-01-07T09:30:00',
      traceId: 'trace-pqr-678',
      payload: { documentType: 'Bank Statement', reason: 'Document expired' },
      error: { message: 'Document date is older than 3 months', type: 'ValidationError' },
      relatedEntity: { type: 'document', id: 'doc-456' }
    },
    {
      id: 7,
      type: 'chat',
      description: 'New message received from Mike Chen',
      actor: 'Mike Chen',
      status: 'Info',
      timestamp: '2025-01-06T15:10:00',
      traceId: 'trace-stu-901',
      payload: { chatId: 'chat-123', messagePreview: 'Is the apartment still...' },
      relatedEntity: { type: 'chat', id: 'chat-123' }
    }
  ])

  const [filters, setFilters] = useState({
    dateRange: 'all',
    eventTypes: [],
    actors: [],
    status: '',
    searchQuery: ''
  })

  const [selectedEvent, setSelectedEvent] = useState(null)
  const [showEventModal, setShowEventModal] = useState(false)

  const eventTypes = ['document', 'contract', 'payment', 'property', 'scoring', 'chat']
  const actorTypes = ['You', 'System', 'Other Users']

  const getActivityIcon = (type) => {
    switch (type) {
      case 'document':
        return <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
      case 'contract':
        return <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
      case 'payment':
        return <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" /></svg>
      case 'property':
        return <svg className="w-5 h-5 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
      case 'scoring':
        return <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
      case 'chat':
        return <svg className="w-5 h-5 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
      default:
        return <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
    }
  }

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Completed':
        return <span className="px-2 py-1 bg-green-100 text-green-800 text-xs font-semibold rounded-full">Completed</span>
      case 'Failed':
        return <span className="px-2 py-1 bg-red-100 text-red-800 text-xs font-semibold rounded-full">Failed</span>
      case 'In Progress':
        return <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs font-semibold rounded-full">In Progress</span>
      case 'Info':
        return <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-semibold rounded-full">Info</span>
      default:
        return <span className="px-2 py-1 bg-gray-100 text-gray-800 text-xs font-semibold rounded-full">{status}</span>
    }
  }

  const handleViewDetails = (activity) => {
    setSelectedEvent(activity)
    setShowEventModal(true)
  }

  const filteredActivities = activities.filter(activity => {
    if (filters.searchQuery && !activity.description.toLowerCase().includes(filters.searchQuery.toLowerCase())) {
      return false
    }
    if (filters.eventTypes.length > 0 && !filters.eventTypes.includes(activity.type)) {
      return false
    }
    if (filters.status && activity.status !== filters.status) {
      return false
    }
    return true
  })

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Activity Log & Audit Trail
          </h1>
          <p className="text-gray-600">
            Complete transparency of all actions and system events
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="p-6 text-center">
            <div className="text-2xl font-bold text-primary-600 mb-1">{activities.length}</div>
            <div className="text-sm text-gray-600">Total Events</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-2xl font-bold text-green-600 mb-1">
              {activities.filter(a => a.status === 'Completed').length}
            </div>
            <div className="text-sm text-gray-600">Successful</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-2xl font-bold text-red-600 mb-1">
              {activities.filter(a => a.status === 'Failed').length}
            </div>
            <div className="text-sm text-gray-600">Failed</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-2xl font-bold text-blue-600 mb-1">
              {activities.filter(a => a.timestamp.includes(new Date().toISOString().split('T')[0])).length}
            </div>
            <div className="text-sm text-gray-600">Today</div>
          </Card>
        </div>

        {/* Filters */}
        <Card className="p-6 mb-8">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Filters & Search</h2>
          <div className="grid md:grid-cols-4 gap-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search activities..."
                value={filters.searchQuery}
                onChange={(e) => setFilters({ ...filters, searchQuery: e.target.value })}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
              <svg className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>

            <select
              value={filters.dateRange}
              onChange={(e) => setFilters({ ...filters, dateRange: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="all">All Time</option>
              <option value="today">Today</option>
              <option value="week">Last 7 Days</option>
              <option value="month">Last 30 Days</option>
              <option value="custom">Custom Range</option>
            </select>

            <select
              value={filters.status}
              onChange={(e) => setFilters({ ...filters, status: e.target.value })}
              className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            >
              <option value="">All Statuses</option>
              <option value="Completed">Completed</option>
              <option value="Failed">Failed</option>
              <option value="In Progress">In Progress</option>
              <option value="Info">Info</option>
            </select>

            <Button 
              variant="secondary" 
              onClick={() => setFilters({
                dateRange: 'all',
                eventTypes: [],
                actors: [],
                status: '',
                searchQuery: ''
              })}
            >
              Clear Filters
            </Button>
          </div>

          {/* Event Type Checkboxes */}
          <div className="mt-4">
            <h3 className="font-semibold text-gray-900 mb-3">Event Types</h3>
            <div className="flex flex-wrap gap-3">
              {eventTypes.map((type) => (
                <label key={type} className="flex items-center">
                  <input
                    type="checkbox"
                    checked={filters.eventTypes.includes(type)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setFilters({ ...filters, eventTypes: [...filters.eventTypes, type] })
                      } else {
                        setFilters({ ...filters, eventTypes: filters.eventTypes.filter(t => t !== type) })
                      }
                    }}
                    className="text-primary-600 focus:ring-primary-500 rounded"
                  />
                  <span className="ml-2 text-gray-700 capitalize">{type}</span>
                </label>
              ))}
            </div>
          </div>
        </Card>

        {/* Activity Feed */}
        <div className="space-y-4">
          {filteredActivities.map((activity) => (
            <Card 
              key={activity.id} 
              className="p-6 hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => handleViewDetails(activity)}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4 flex-1">
                  <div className="flex-shrink-0 mt-1">
                    {getActivityIcon(activity.type)}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="font-semibold text-gray-900">{activity.description}</h3>
                      {getStatusBadge(activity.status)}
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <span>Actor: {activity.actor}</span>
                      <span>•</span>
                      <span>{new Date(activity.timestamp).toLocaleString()}</span>
                      <span>•</span>
                      <span className="font-mono text-xs">Trace: {activity.traceId}</span>
                    </div>
                    {activity.error && (
                      <div className="mt-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                        <p className="text-sm text-red-800">
                          <strong>Error:</strong> {activity.error.message}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
                <button className="p-2 text-gray-400 hover:text-gray-600 transition-colors">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </Card>
          ))}
        </div>

        {/* No Results */}
        {filteredActivities.length === 0 && (
          <Card className="p-12 text-center">
            <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No activities found</h3>
            <p className="text-gray-600">Try adjusting your filters</p>
          </Card>
        )}
      </div>

      {/* Event Detail Modal */}
      <Modal isOpen={showEventModal} onClose={() => setShowEventModal(false)}>
        {selectedEvent && (
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Event Details</h2>
              <button 
                onClick={() => setShowEventModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="space-y-6">
              {/* Basic Info */}
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Description</h3>
                  <p className="text-gray-700">{selectedEvent.description}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Status</h3>
                  {getStatusBadge(selectedEvent.status)}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Actor</h3>
                  <p className="text-gray-700">{selectedEvent.actor}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Timestamp</h3>
                  <p className="text-gray-700">{new Date(selectedEvent.timestamp).toLocaleString()}</p>
                </div>
              </div>

              {/* Payload */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Payload Summary</h3>
                <div className="bg-gray-100 p-4 rounded-lg">
                  <pre className="text-sm text-gray-700 overflow-x-auto">
                    {JSON.stringify(selectedEvent.payload, null, 2)}
                  </pre>
                </div>
              </div>

              {/* Error Details */}
              {selectedEvent.error && (
                <div>
                  <h3 className="font-semibold text-red-600 mb-2">Error Details</h3>
                  <div className="bg-red-50 border border-red-200 p-4 rounded-lg">
                    <p className="text-sm text-red-800"><strong>Message:</strong> {selectedEvent.error.message}</p>
                    <p className="text-sm text-red-800"><strong>Type:</strong> {selectedEvent.error.type}</p>
                  </div>
                </div>
              )}

              {/* Related Links */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Related Information</h3>
                <div className="space-y-2">
                  <p className="text-sm">
                    <strong>Trace ID:</strong> 
                    <code className="ml-2 px-2 py-1 bg-gray-100 rounded text-xs font-mono">
                      {selectedEvent.traceId}
                    </code>
                  </p>
                  {selectedEvent.relatedEntity && (
                    <p className="text-sm">
                      <strong>Related Entity:</strong> 
                      <a 
                        href={`/dashboard/${selectedEvent.relatedEntity.type}/${selectedEvent.relatedEntity.id}`}
                        className="ml-2 text-primary-600 hover:underline"
                      >
                        View {selectedEvent.relatedEntity.type} ({selectedEvent.relatedEntity.id})
                      </a>
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}

export default ActivityLog
