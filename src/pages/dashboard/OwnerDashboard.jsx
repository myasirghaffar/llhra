import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import Navbar from '../../components/layouts/Navbar'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'

const OwnerDashboard = () => {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('overview')

  // Mock owner data
  const ownerStats = {
    totalProperties: 8,
    activeListings: 5,
    totalTenants: 12,
    monthlyRevenue: 15600,
    occupancyRate: 87,
    pendingApplications: 3
  }

  const mockProperties = [
    {
      id: 1,
      title: 'Modern Apartment in City Center',
      location: 'Madrid, Spain',
      price: '€1,200/month',
      image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400',
      status: 'Occupied',
      tenant: 'John Doe',
      nextPayment: '2025-01-15',
      occupancyRate: 100,
      maintenance: 'Good'
    },
    {
      id: 2,
      title: 'Luxury Penthouse with Ocean View',
      location: 'Barcelona, Spain',
      price: '€2,200/month',
      image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400',
      status: 'Available',
      tenant: null,
      nextPayment: null,
      occupancyRate: 0,
      maintenance: 'Excellent'
    },
    {
      id: 3,
      title: 'Cozy Studio near University',
      location: 'Valencia, Spain',
      price: '€800/month',
      image: 'https://images.unsplash.com/photo-1502672260066-6bc35f0d3a1b?w=400',
      status: 'Under Review',
      tenant: 'Maria Garcia',
      nextPayment: '2025-01-20',
      occupancyRate: 100,
      maintenance: 'Good'
    }
  ]

  const recentActivity = [
    { id: 1, type: 'payment', message: 'Payment received from John Doe for Apartment #1', time: '2 hours ago', amount: '€1,200' },
    { id: 2, type: 'application', message: 'New application for Luxury Penthouse', time: '5 hours ago', amount: null },
    { id: 3, type: 'maintenance', message: 'Maintenance request for Studio #3', time: '1 day ago', amount: '€150' },
    { id: 4, type: 'contract', message: 'Contract renewal signed for Apartment #1', time: '2 days ago', amount: null }
  ]

  const getStatusColor = (status) => {
    switch (status) {
      case 'Occupied': return 'bg-green-100 text-green-800'
      case 'Available': return 'bg-blue-100 text-blue-800'
      case 'Under Review': return 'bg-yellow-100 text-yellow-800'
      case 'Maintenance': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getActivityIcon = (type) => {
    switch (type) {
      case 'payment':
        return <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" /></svg>
      case 'application':
        return <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
      case 'maintenance':
        return <svg className="w-5 h-5 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
      case 'contract':
        return <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
      default:
        return <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-orange-50 to-yellow-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header with Profile Card */}
        <div className="mb-8">
          <Card className="p-8 bg-gradient-to-br from-orange-600 via-orange-700 to-orange-900 text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24"></div>
            
            <div className="relative z-10 flex items-start justify-between">
              <div className="flex items-center space-x-6">
                <div className="relative">
                  <div className="w-24 h-24 bg-gradient-to-br from-white to-yellow-100 rounded-2xl flex items-center justify-center shadow-xl">
                    <span className="text-4xl font-bold text-orange-600">
                      {user?.name ? user.name.split(' ').map(n => n[0]).join('') : 'JD'}
                    </span>
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 border-4 border-white rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                </div>
                
                <div>
                  <h1 className="text-3xl font-bold mb-2">
                    Property Owner Dashboard 🏢
                  </h1>
                  <p className="text-orange-100 mb-2">
                    Manage your rental business with ease
                  </p>
                  <div className="flex items-center space-x-4">
                    <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold">
                      Property Owner
                    </span>
                    <span className="flex items-center text-orange-100">
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                      </svg>
                      {ownerStats.totalProperties} Properties
                    </span>
                  </div>
                </div>
              </div>

              <div className="text-right">
                <Button onClick={() => navigate('/property/new/details')}>
                  + Add New Property
                </Button>
              </div>
            </div>
          </Card>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          <Card className="p-4 text-center">
            <div className="text-2xl font-bold text-primary-600 mb-1">{ownerStats.totalProperties}</div>
            <div className="text-sm text-gray-600">Total Properties</div>
          </Card>
          <Card className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-600 mb-1">{ownerStats.activeListings}</div>
            <div className="text-sm text-gray-600">Active Listings</div>
          </Card>
          <Card className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600 mb-1">{ownerStats.totalTenants}</div>
            <div className="text-sm text-gray-600">Total Tenants</div>
          </Card>
          <Card className="p-4 text-center">
            <div className="text-2xl font-bold text-purple-600 mb-1">€{ownerStats.monthlyRevenue.toLocaleString()}</div>
            <div className="text-sm text-gray-600">Monthly Revenue</div>
          </Card>
          <Card className="p-4 text-center">
            <div className="text-2xl font-bold text-orange-600 mb-1">{ownerStats.occupancyRate}%</div>
            <div className="text-sm text-gray-600">Occupancy Rate</div>
          </Card>
          <Card className="p-4 text-center">
            <div className="text-2xl font-bold text-red-600 mb-1">{ownerStats.pendingApplications}</div>
            <div className="text-sm text-gray-600">Pending Apps</div>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Quick Actions</h2>
          <div className="grid md:grid-cols-4 gap-4">
            <Button onClick={() => navigate('/property/new/details')} className="flex items-center justify-center space-x-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              <span>List New Property</span>
            </Button>
            <Button variant="secondary" onClick={() => navigate('/dashboard/properties/manage')} className="flex items-center justify-center space-x-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span>Manage Properties</span>
            </Button>
            <Button variant="secondary" onClick={() => navigate('/dashboard/contracts')} className="flex items-center justify-center space-x-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span>View Contracts</span>
            </Button>
            <Button variant="secondary" onClick={() => navigate('/dashboard/payments')} className="flex items-center justify-center space-x-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
              </svg>
              <span>View Payments</span>
            </Button>
          </div>
        </Card>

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
                Properties Overview
              </button>
              <button
                onClick={() => setActiveTab('applications')}
                className={`pb-3 px-2 font-medium transition-colors border-b-2 ${
                  activeTab === 'applications'
                    ? 'border-primary-600 text-primary-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                Applications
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

            {/* Properties List */}
            {activeTab === 'overview' && (
              <div className="space-y-4">
                {mockProperties.map((property) => (
                  <Card key={property.id} className="overflow-hidden hover:scale-[1.01] transition-transform">
                    <div className="md:flex">
                      <div className="md:w-64 h-48 md:h-auto relative">
                        <img 
                          src={property.image} 
                          alt={property.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-3 right-3">
                          <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(property.status)}`}>
                            {property.status}
                          </span>
                        </div>
                      </div>
                      <div className="p-6 flex-1">
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <h3 className="text-xl font-bold text-gray-900 mb-1">
                              {property.title}
                            </h3>
                            <p className="text-gray-600 flex items-center">
                              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                              </svg>
                              {property.location}
                            </p>
                          </div>
                        </div>
                        
                        <div className="grid md:grid-cols-3 gap-4 mb-4 text-sm">
                          <div>
                            <span className="text-gray-600">Tenant:</span>
                            <span className="font-medium ml-2">{property.tenant || 'None'}</span>
                          </div>
                          <div>
                            <span className="text-gray-600">Next Payment:</span>
                            <span className="font-medium ml-2">{property.nextPayment || 'N/A'}</span>
                          </div>
                          <div>
                            <span className="text-gray-600">Maintenance:</span>
                            <span className="font-medium ml-2">{property.maintenance}</span>
                          </div>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="text-2xl font-bold text-primary-600">
                            {property.price}
                          </div>
                          <div className="flex space-x-2">
                            <Button size="sm" variant="secondary" onClick={() => navigate(`/dashboard/property/${property.id}`)}>
                              Manage
                            </Button>
                            <Button size="sm">
                              View Details
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            )}

            {activeTab === 'applications' && (
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Applications</h3>
                <div className="space-y-4">
                  <div className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium">Application for Luxury Penthouse</h4>
                      <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm">Pending</span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">Applicant: Sarah Johnson</p>
                    <p className="text-sm text-gray-600">LLHARScore: 92 - Excellent</p>
                    <div className="flex space-x-2 mt-3">
                      <Button size="sm">Review Application</Button>
                      <Button size="sm" variant="secondary">View Profile</Button>
                    </div>
                  </div>
                </div>
              </Card>
            )}

            {activeTab === 'maintenance' && (
              <Card className="p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Maintenance Requests</h3>
                <div className="space-y-4">
                  <div className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium">Kitchen faucet leak</h4>
                      <span className="px-2 py-1 bg-orange-100 text-orange-800 rounded-full text-sm">In Progress</span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">Property: Studio #3</p>
                    <p className="text-sm text-gray-600">Tenant: Maria Garcia</p>
                    <div className="flex space-x-2 mt-3">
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
            {/* Recent Activity */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex space-x-3">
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

            {/* Financial Overview */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Financial Overview</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">This Month</span>
                  <span className="font-semibold text-green-600">€12,400</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Last Month</span>
                  <span className="font-semibold">€15,600</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-600">Year to Date</span>
                  <span className="font-semibold">€187,200</span>
                </div>
                <div className="pt-4 border-t border-gray-200">
                  <Button className="w-full" onClick={() => navigate('/dashboard/payments')}>
                    View Detailed Reports
                  </Button>
                </div>
              </div>
            </Card>

            {/* Quick Stats */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Property Performance</h3>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm text-gray-600">Occupancy Rate</span>
                    <span className="text-sm font-medium">87%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-600 h-2 rounded-full" style={{ width: '87%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm text-gray-600">Avg. Rent</span>
                    <span className="text-sm font-medium">€1,950</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '78%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm text-gray-600">Tenant Satisfaction</span>
                    <span className="text-sm font-medium">4.8/5</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-purple-600 h-2 rounded-full" style={{ width: '96%' }}></div>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export default OwnerDashboard
