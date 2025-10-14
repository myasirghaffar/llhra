import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import Navbar from '../../components/layouts/Navbar'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'

const PropertyManagementDashboard = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('overview')

  // Mock property data
  const propertyData = {
    1: {
      id: 1,
      title: 'Modern Apartment in City Center',
      address: '123 Main Street, Madrid, Spain',
      status: 'Available',
      monthlyRent: 1200,
      LLHARScore: 85,
      views: 1247,
      inquiries: 23,
      applications: 5,
      photos: [
        'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
        'https://images.unsplash.com/photo-1502672260066-6bc35f0d3a1b?w=800',
        'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800'
      ],
      features: ['Air Conditioning', 'Elevator', 'Balcony', 'Parking'],
      currentContract: null,
      recentActivity: [
        { type: 'view', message: 'Property viewed by potential tenant', time: '2 hours ago' },
        { type: 'inquiry', message: 'New inquiry received from Sarah Johnson', time: '5 hours ago' },
        { type: 'application', message: 'Application submitted by Mike Chen', time: '1 day ago' }
      ]
    },
    2: {
      id: 2,
      title: 'Luxury Penthouse with Ocean View',
      address: '456 Ocean Drive, Barcelona, Spain',
      status: 'Occupied',
      monthlyRent: 2200,
      LLHARScore: 92,
      views: 2156,
      inquiries: 45,
      applications: 12,
      currentContract: {
        tenantName: 'John Doe',
        startDate: '2024-01-15',
        endDate: '2025-01-15',
        monthlyRent: 2200,
        status: 'Active'
      },
      recentActivity: [
        { type: 'payment', message: 'Monthly rent received', time: '3 days ago', amount: '€2,200' },
        { type: 'maintenance', message: 'Maintenance request: Kitchen faucet', time: '1 week ago' },
        { type: 'contract', message: 'Contract renewal signed', time: '2 weeks ago' }
      ]
    }
  }

  const property = propertyData[id] || propertyData[1]

  const getActivityIcon = (type) => {
    switch (type) {
      case 'view':
        return <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
      case 'inquiry':
        return <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
      case 'application':
        return <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
      case 'payment':
        return <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" /></svg>
      case 'maintenance':
        return <svg className="w-5 h-5 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /></svg>
      case 'contract':
        return <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
      default:
        return <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-4 mb-4">
            <button 
              onClick={() => navigate('/dashboard/owner')}
              className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Properties
            </button>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            {property.title}
          </h1>
          <p className="text-gray-600">
            {property.address}
          </p>
        </div>

        {/* Status Banner */}
        <div className={`mb-8 p-4 rounded-xl ${
          property.status === 'Available' ? 'bg-green-50 border border-green-200' :
          property.status === 'Occupied' ? 'bg-blue-50 border border-blue-200' :
          'bg-yellow-50 border border-yellow-200'
        }`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className={`w-3 h-3 rounded-full ${
                property.status === 'Available' ? 'bg-green-500' :
                property.status === 'Occupied' ? 'bg-blue-500' :
                'bg-yellow-500'
              }`}></div>
              <span className="font-semibold text-gray-900">Status: {property.status}</span>
            </div>
            <div className="text-2xl font-bold text-gray-900">
              €{property.monthlyRent}/month
            </div>
          </div>
        </div>

        {/* Performance Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="p-6 text-center">
            <div className="text-3xl font-bold text-primary-600 mb-1">{property.LLHARScore}</div>
            <div className="text-sm text-gray-600">LLHARScore™</div>
            <div className="text-xs text-gray-500">Vendibility</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-3xl font-bold text-blue-600 mb-1">{property.views.toLocaleString()}</div>
            <div className="text-sm text-gray-600">Views</div>
            <div className="text-xs text-gray-500">Total</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-3xl font-bold text-purple-600 mb-1">{property.inquiries}</div>
            <div className="text-sm text-gray-600">Inquiries</div>
            <div className="text-xs text-gray-500">This Month</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-3xl font-bold text-green-600 mb-1">{property.applications}</div>
            <div className="text-sm text-gray-600">Applications</div>
            <div className="text-xs text-gray-500">Pending</div>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Tabs */}
            <div className="flex space-x-4 border-b border-gray-200">
              <button
                onClick={() => setActiveTab('overview')}
                className={`pb-3 px-2 font-medium transition-colors border-b-2 ${
                  activeTab === 'overview'
                    ? 'border-primary-600 text-primary-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => setActiveTab('photos')}
                className={`pb-3 px-2 font-medium transition-colors border-b-2 ${
                  activeTab === 'photos'
                    ? 'border-primary-600 text-primary-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                Photos
              </button>
              <button
                onClick={() => setActiveTab('contracts')}
                className={`pb-3 px-2 font-medium transition-colors border-b-2 ${
                  activeTab === 'contracts'
                    ? 'border-primary-600 text-primary-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                Contracts
              </button>
              <button
                onClick={() => setActiveTab('maintenance')}
                className={`pb-3 px-2 font-medium transition-colors border-b-2 ${
                  activeTab === 'maintenance'
                    ? 'border-primary-600 text-primary-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                Maintenance
              </button>
            </div>

            {/* Tab Content */}
            {activeTab === 'overview' && (
              <Card className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Property Details</h3>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Features</h4>
                    <div className="space-y-2">
                      {property.features.map((feature, index) => (
                        <div key={index} className="flex items-center space-x-2">
                          <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                          <span className="text-gray-700">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3">Quick Actions</h4>
                    <div className="space-y-3">
                      <Button size="sm" className="w-full">
                        Edit Property Details
                      </Button>
                      <Button size="sm" variant="secondary" className="w-full">
                        Manage Photos
                      </Button>
                      <Button size="sm" variant="secondary" className="w-full">
                        View Analytics
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            )}

            {activeTab === 'photos' && (
              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-gray-900">Property Photos</h3>
                  <Button size="sm">Upload New Photos</Button>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {property.photos.map((photo, index) => (
                    <div key={index} className="aspect-square rounded-lg overflow-hidden">
                      <img 
                        src={photo} 
                        alt={`Property view ${index + 1}`}
                        className="w-full h-full object-cover hover:scale-105 transition-transform cursor-pointer"
                      />
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {activeTab === 'contracts' && (
              <Card className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Contract Management</h3>
                {property.currentContract ? (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h4 className="font-semibold text-gray-900 mb-2">Active Contract</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-600">Tenant</p>
                        <p className="font-medium">{property.currentContract.tenantName}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Monthly Rent</p>
                        <p className="font-medium">€{property.currentContract.monthlyRent}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Start Date</p>
                        <p className="font-medium">{new Date(property.currentContract.startDate).toLocaleDateString()}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">End Date</p>
                        <p className="font-medium">{new Date(property.currentContract.endDate).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <div className="flex space-x-2 mt-4">
                      <Button size="sm">View Contract</Button>
                      <Button size="sm" variant="secondary">Renew Contract</Button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <h4 className="font-semibold text-gray-900 mb-2">No Active Contract</h4>
                    <p className="text-gray-600 mb-4">This property is currently available for rent</p>
                    <Button onClick={() => navigate('/contract/new/type-parties')}>
                      Create New Contract
                    </Button>
                  </div>
                )}
              </Card>
            )}

            {activeTab === 'maintenance' && (
              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold text-gray-900">Maintenance Requests</h3>
                  <Button size="sm">Report Issue</Button>
                </div>
                <div className="space-y-4">
                  <div className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium">Kitchen faucet leak</h4>
                      <span className="px-2 py-1 bg-orange-100 text-orange-800 rounded-full text-sm">In Progress</span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">Reported by tenant on Jan 15, 2025</p>
                    <div className="flex space-x-2">
                      <Button size="sm">Update Status</Button>
                      <Button size="sm" variant="secondary">Contact Contractor</Button>
                    </div>
                  </div>
                </div>
              </Card>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* LLHARScore Widget */}
            <Card className="p-6 bg-gradient-to-br from-primary-600 to-primary-800 text-white">
              <h3 className="text-lg font-semibold mb-4">LLHARScore™ Inmueble</h3>
              <div className="text-center mb-4">
                <div className="text-5xl font-bold mb-2">{property.LLHARScore}</div>
                <div className="text-primary-100">Vendibility Score</div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-primary-100">Location</span>
                  <span className="font-semibold">90%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-primary-100">Condition</span>
                  <span className="font-semibold">85%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-primary-100">Market Demand</span>
                  <span className="font-semibold">80%</span>
                </div>
              </div>
            </Card>

            {/* Recent Activity */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
              <div className="space-y-4">
                {property.recentActivity.map((activity, index) => (
                  <div key={index} className="flex space-x-3">
                    <div className="flex-shrink-0">
                      {getActivityIcon(activity.type)}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-gray-900">{activity.message}</p>
                      <p className="text-xs text-gray-600">{activity.time}</p>
                      {activity.amount && (
                        <p className="text-sm font-semibold text-green-600">{activity.amount}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Quick Actions */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Button className="w-full">
                  Create New Contract
                </Button>
                <Button variant="secondary" className="w-full">
                  Send Message to Tenant
                </Button>
                <Button variant="secondary" className="w-full">
                  Schedule Maintenance
                </Button>
                <Button variant="secondary" className="w-full">
                  View Payment History
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PropertyManagementDashboard
