import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import Navbar from '../../components/layouts/Navbar'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'

const TenantDashboard = () => {
  const { user } = useAuth()
  const navigate = useNavigate()

  const tenantData = {
    profile: {
      name: 'Sarah Johnson',
      email: 'sarah.johnson@example.com',
      LLHARScore: 87,
      memberSince: '2024-06-15',
      verificationStatus: 'Fully Verified'
    },
    nextPayment: {
      id: 1,
      amount: 1200,
      dueDate: '2025-01-15',
      property: 'Modern Apartment, Madrid'
    },
    currentProperty: {
      id: 1,
      name: 'Modern Apartment in City Center',
      address: '123 Main Street, Madrid',
      landlord: 'John Smith',
      monthlyRent: 1200,
      leaseEndDate: '2025-12-31',
      imageUrl: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800'
    },
    recentActivity: [
      { id: 1, type: 'payment', message: 'Rent payment processed', time: '3 days ago', status: 'success' },
      { id: 2, type: 'document', message: 'Payslip verified', time: '1 week ago', status: 'success' },
      { id: 3, type: 'message', message: 'New message from landlord', time: '2 days ago', status: 'info' }
    ],
    savedProperties: [
      {
        id: 2,
        name: 'Luxury Penthouse',
        location: 'Barcelona',
        price: 2200,
        matchScore: 92,
        imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400'
      },
      {
        id: 3,
        name: 'Cozy Studio',
        location: 'Valencia',
        price: 800,
        matchScore: 78,
        imageUrl: 'https://images.unsplash.com/photo-1502672260066-6bc35f0d3a1b?w=400'
      }
    ],
    documents: {
      verified: 5,
      pending: 1,
      total: 6
    }
  }

  const getActivityIcon = (type) => {
    switch (type) {
      case 'payment':
        return <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" /></svg>
      case 'document':
        return <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
      case 'message':
        return <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
      default:
        return <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header with Profile Card */}
        <div className="mb-8">
          <Card className="p-8 bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900 text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24"></div>
            
            <div className="relative z-10 flex items-start justify-between">
              <div className="flex items-center space-x-6">
                <div className="relative">
                  <div className="w-24 h-24 bg-gradient-to-br from-white to-blue-100 rounded-2xl flex items-center justify-center shadow-xl">
                    <span className="text-4xl font-bold text-primary-600">
                      {tenantData.profile.name.split(' ').map(n => n[0]).join('')}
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
                    Welcome back, {tenantData.profile.name.split(' ')[0]}! 👋
                  </h1>
                  <p className="text-primary-100 mb-2">
                    {tenantData.profile.email}
                  </p>
                  <div className="flex items-center space-x-4">
                    <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold">
                      Tenant
                    </span>
                    <span className="flex items-center text-primary-100">
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Member since {new Date(tenantData.profile.memberSince).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>

              <div className="text-right">
                <div className="mb-2 text-primary-100">Your LLHARScore™</div>
                <div className="text-6xl font-bold mb-2">{tenantData.profile.LLHARScore}</div>
                <div className="px-4 py-2 bg-green-500/20 backdrop-blur-sm rounded-lg text-green-100 font-semibold">
                  Excellent
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="p-6 text-center hover:shadow-xl transition-all duration-300 cursor-pointer" onClick={() => navigate('/dashboard/payments')}>
            <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-xl flex items-center justify-center mx-auto mb-3 shadow-lg">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
              </svg>
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">€{tenantData.nextPayment.amount}</div>
            <div className="text-sm text-gray-600">Next Payment</div>
            <div className="text-xs text-gray-500 mt-1">{new Date(tenantData.nextPayment.dueDate).toLocaleDateString()}</div>
          </Card>

          <Card className="p-6 text-center hover:shadow-xl transition-all duration-300 cursor-pointer" onClick={() => navigate('/dashboard/documents')}>
            <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-3 shadow-lg">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">{tenantData.documents.verified}/{tenantData.documents.total}</div>
            <div className="text-sm text-gray-600">Documents</div>
            <div className="text-xs text-green-600 mt-1">All Verified ✓</div>
          </Card>

          <Card className="p-6 text-center hover:shadow-xl transition-all duration-300 cursor-pointer" onClick={() => navigate('/dashboard/matches')}>
            <div className="w-12 h-12 bg-gradient-to-br from-purple-400 to-purple-600 rounded-xl flex items-center justify-center mx-auto mb-3 shadow-lg">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">3</div>
            <div className="text-sm text-gray-600">AI Matches</div>
            <div className="text-xs text-purple-600 mt-1">New matches!</div>
          </Card>

          <Card className="p-6 text-center hover:shadow-xl transition-all duration-300 cursor-pointer" onClick={() => navigate('/dashboard/chat')}>
            <div className="w-12 h-12 bg-gradient-to-br from-pink-400 to-pink-600 rounded-xl flex items-center justify-center mx-auto mb-3 shadow-lg">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </div>
            <div className="text-2xl font-bold text-gray-900 mb-1">2</div>
            <div className="text-sm text-gray-600">Messages</div>
            <div className="text-xs text-pink-600 mt-1">Unread</div>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Current Property Card */}
            <Card className="overflow-hidden">
              <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white p-6">
                <h2 className="text-xl font-bold mb-2 flex items-center">
                  <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                  Your Current Home
                </h2>
                <p className="text-primary-100">Lease active until {new Date(tenantData.currentProperty.leaseEndDate).toLocaleDateString()}</p>
              </div>
              
              <div className="p-6">
                <div className="flex flex-col md:flex-row gap-6">
                  <img 
                    src={tenantData.currentProperty.imageUrl}
                    alt={tenantData.currentProperty.name}
                    className="w-full md:w-64 h-48 object-cover rounded-xl"
                  />
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2">
                      {tenantData.currentProperty.name}
                    </h3>
                    <p className="text-gray-600 mb-4 flex items-center">
                      <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      {tenantData.currentProperty.address}
                    </p>
                    
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <p className="text-sm text-gray-600">Landlord</p>
                        <p className="font-semibold text-gray-900">{tenantData.currentProperty.landlord}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Monthly Rent</p>
                        <p className="font-semibold text-gray-900">€{tenantData.currentProperty.monthlyRent}</p>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button size="sm" onClick={() => navigate(`/property/${tenantData.currentProperty.id}`)}>
                        View Property
                      </Button>
                      <Button size="sm" variant="secondary" onClick={() => navigate('/dashboard/contracts')}>
                        View Contract
                      </Button>
                      <Button size="sm" variant="secondary" onClick={() => navigate('/dashboard/chat')}>
                        Message Landlord
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Next Payment Due */}
            <Card className="p-6 border-2 border-yellow-200 bg-gradient-to-br from-yellow-50 to-orange-50">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center shadow-lg">
                    <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900">Next Payment Due</h3>
                    <p className="text-gray-600">Due on {new Date(tenantData.nextPayment.dueDate).toLocaleDateString()}</p>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-gray-900">€{tenantData.nextPayment.amount}</div>
                  <div className="text-sm text-gray-600">Monthly Rent</div>
                </div>
              </div>
              <Button className="w-full" onClick={() => navigate(`/payments/${tenantData.nextPayment.id}/checkout`)}>
                Pay Now
              </Button>
            </Card>

            {/* Saved Properties */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Saved Properties</h2>
                <Button variant="secondary" size="sm" onClick={() => navigate('/marketplace')}>
                  Browse More
                </Button>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                {tenantData.savedProperties.map((property) => (
                  <div 
                    key={property.id}
                    className="group relative rounded-xl overflow-hidden cursor-pointer transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-2xl"
                    onClick={() => navigate(`/property/${property.id}`)}
                  >
                    <img 
                      src={property.imageUrl}
                      alt={property.name}
                      className="w-full h-48 object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                    <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-bold text-lg">{property.name}</h3>
                        <div className="px-2 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs">
                          {property.matchScore}% Match
                        </div>
                      </div>
                      <p className="text-sm text-white/80 mb-2">{property.location}</p>
                      <div className="text-xl font-bold">€{property.price}/mo</div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Recent Activity */}
            <Card className="p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Activity</h2>
              <div className="space-y-4">
                {tenantData.recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-center space-x-4 p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                    <div className="flex-shrink-0">
                      {getActivityIcon(activity.type)}
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{activity.message}</p>
                      <p className="text-sm text-gray-600">{activity.time}</p>
                    </div>
                    <div>
                      {activity.status === 'success' && (
                        <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                          <svg className="w-4 h-4 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Button 
                  className="w-full justify-start"
                  onClick={() => navigate('/payments/schedule')}
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                  </svg>
                  Make Payment
                </Button>
                
                <Button 
                  variant="secondary" 
                  className="w-full justify-start"
                  onClick={() => navigate('/dashboard/matches')}
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  Find New Home
                </Button>
                
                <Button 
                  variant="secondary" 
                  className="w-full justify-start"
                  onClick={() => navigate('/dashboard/documents')}
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Upload Documents
                </Button>

                <Button 
                  variant="secondary" 
                  className="w-full justify-start"
                  onClick={() => navigate('/dashboard/chat')}
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  Messages
                </Button>
              </div>
            </Card>

            {/* LLHARScore Breakdown */}
            <Card className="p-6 bg-gradient-to-br from-indigo-50 to-purple-50 border-indigo-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">LLHARScore™ Breakdown</h3>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-gray-700">Income Verification</span>
                    <span className="text-sm font-bold text-gray-900">95%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-gradient-to-r from-green-400 to-green-600 h-2 rounded-full" style={{ width: '95%' }}></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-gray-700">Credit History</span>
                    <span className="text-sm font-bold text-gray-900">85%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-gradient-to-r from-blue-400 to-blue-600 h-2 rounded-full" style={{ width: '85%' }}></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-gray-700">Documentation</span>
                    <span className="text-sm font-bold text-gray-900">90%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-gradient-to-r from-purple-400 to-purple-600 h-2 rounded-full" style={{ width: '90%' }}></div>
                  </div>
                </div>
                
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm text-gray-700">Rental History</span>
                    <span className="text-sm font-bold text-gray-900">80%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-gradient-to-r from-yellow-400 to-orange-600 h-2 rounded-full" style={{ width: '80%' }}></div>
                  </div>
                </div>
              </div>
              
              <Button variant="secondary" className="w-full mt-4" onClick={() => navigate('/dashboard/profile')}>
                Improve Your Score
              </Button>
            </Card>

            {/* AI Recommendations */}
            <Card className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
              <div className="flex items-start space-x-3 mb-4">
                <div className="text-4xl">💡</div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">AI Recommendation</h3>
                  <p className="text-sm text-gray-700 mb-4">
                    Based on your preferences and search history, we found 3 new properties that match your criteria. 
                    Check them out in your AI Matches!
                  </p>
                  <Button onClick={() => navigate('/dashboard/matches')}>
                    View Matches
                  </Button>
                </div>
              </div>
            </Card>

            {/* Upcoming Tasks */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Upcoming Tasks</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                    <div>
                      <p className="font-medium text-gray-900">Rent Payment Due</p>
                      <p className="text-sm text-gray-600">5 days remaining</p>
                    </div>
                  </div>
                  <Button size="sm" onClick={() => navigate('/payments/checkout')}>
                    Pay
                  </Button>
                </div>

                <div className="flex items-center justify-between p-3 bg-blue-50 border border-blue-200 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                    <div>
                      <p className="font-medium text-gray-900">Update Income Documents</p>
                      <p className="text-sm text-gray-600">Due in 15 days</p>
                    </div>
                  </div>
                  <Button size="sm" variant="secondary" onClick={() => navigate('/dashboard/documents')}>
                    Upload
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TenantDashboard
