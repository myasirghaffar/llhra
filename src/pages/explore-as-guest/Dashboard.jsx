import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Navbar from '../../components/layouts/Navbar'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Modal from '../../components/ui/Modal'

const GuestDashboard = () => {
  const navigate = useNavigate()
  const [showSignupModal, setShowSignupModal] = useState(false)

  const demoData = {
    profile: { name: 'Alex Doe (Demo)', status: 'Verified', score: 88 },
    properties: [
      {
        id: 1,
        title: 'Luxury Penthouse with Ocean View',
        location: 'Barcelona, Spain',
        price: '€2,200/month',
        image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=400',
        beds: 3,
        baths: 2,
        sqm: 140,
        score: 96
      },
      {
        id: 2,
        title: 'Modern Downtown Apartment',
        location: 'Madrid, Spain',
        price: '€1,400/month',
        image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=400',
        beds: 2,
        baths: 1,
        sqm: 75,
        score: 91
      },
    ]
  }

  const handleAction = (action) => {
    setShowSignupModal(true)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Demo Banner */}
      <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="font-semibold">
                You're exploring in Demo Mode - Create a free account to unlock all features
              </span>
            </div>
            <Link to="/signup">
              <Button size="sm" className="bg-white text-orange-600 hover:bg-gray-100">
                Sign Up Free
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Welcome to Your Demo Dashboard! 🎉
          </h1>
          <p className="text-gray-600">
            Experience how LLHAR works with this interactive demo
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Demo Profile Card */}
            <Card className="p-6 border-2 border-primary-200">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900">Your Demo Profile</h2>
                <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-semibold">
                  Verified ✓
                </span>
              </div>
              
              <div className="grid md:grid-cols-3 gap-4 mb-6">
                <div className="text-center p-4 bg-gradient-to-br from-primary-50 to-primary-100 rounded-lg">
                  <div className="text-3xl font-bold text-primary-600 mb-1">88</div>
                  <div className="text-sm text-gray-700">LLHARScore™</div>
                </div>
                <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg">
                  <div className="text-3xl font-bold text-blue-600 mb-1">12</div>
                  <div className="text-sm text-gray-700">Saved Properties</div>
                </div>
                <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg">
                  <div className="text-3xl font-bold text-purple-600 mb-1">5</div>
                  <div className="text-sm text-gray-700">Active Searches</div>
                </div>
              </div>

              <div className="flex items-center justify-center space-x-4">
                <Button onClick={() => navigate('/explore-as-guest/documents')}>
                  Try Document Upload
                </Button>
                <Button variant="secondary" onClick={handleAction}>
                  View Full Profile
                </Button>
              </div>
            </Card>

            {/* Feature Highlights */}
            <div className="grid md:grid-cols-2 gap-4">
              <Card className="p-6 hover:scale-105 transition-transform cursor-pointer" onClick={handleAction}>
                <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Instant Matching</h3>
                <p className="text-gray-600 text-sm">
                  Our AI finds properties that perfectly match your preferences and budget in seconds.
                </p>
              </Card>

              <Card className="p-6 hover:scale-105 transition-transform cursor-pointer" onClick={handleAction}>
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-700 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Secure Verification</h3>
                <p className="text-gray-600 text-sm">
                  Industry-leading encryption and AI-powered document verification keep your data safe.
                </p>
              </Card>

              <Card className="p-6 hover:scale-105 transition-transform cursor-pointer" onClick={handleAction}>
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-purple-700 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Smart Communication</h3>
                <p className="text-gray-600 text-sm">
                  Real-time messaging with landlords and instant notifications for new matches.
                </p>
              </Card>

              <Card className="p-6 hover:scale-105 transition-transform cursor-pointer" onClick={handleAction}>
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-700 rounded-xl flex items-center justify-center mb-4">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">Digital Contracts</h3>
                <p className="text-gray-600 text-sm">
                  Sign rental agreements electronically with legal validity and complete transparency.
                </p>
              </Card>
            </div>

            {/* Demo Properties */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Recommended Properties (Demo)</h2>
              <div className="space-y-4">
                {demoData.properties.map((property) => (
                  <Card key={property.id} className="overflow-hidden hover:scale-[1.02] transition-transform cursor-pointer" onClick={handleAction}>
                    <div className="md:flex">
                      <div className="md:w-64 h-48 md:h-auto relative">
                        <img 
                          src={property.image} 
                          alt={property.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-3 right-3 bg-white px-3 py-1 rounded-full text-sm font-semibold">
                          Match: {property.score}%
                        </div>
                        <div className="absolute top-3 left-3 bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-xs font-bold">
                          DEMO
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
                        
                        <div className="flex items-center space-x-6 mb-4 text-sm text-gray-600">
                          <span className="flex items-center">
                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                            </svg>
                            {property.beds} Beds
                          </span>
                          <span className="flex items-center">
                            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                            </svg>
                            {property.baths} Baths
                          </span>
                          <span>{property.sqm} m²</span>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <div className="text-2xl font-bold text-primary-600">
                            {property.price}
                          </div>
                          <Button size="sm" onClick={() => handleAction('view-details')}>View Details</Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Signup CTA */}
            <Card className="p-6 bg-gradient-to-br from-primary-600 to-primary-800 text-white text-center">
              <div className="mb-4">
                <svg className="w-16 h-16 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                <h3 className="text-xl font-bold mb-2">Unlock All Features</h3>
                <p className="text-primary-100 text-sm mb-4">
                  Create your free account to access real properties, get verified, and start your journey.
                </p>
              </div>
              <Link to="/signup">
                <Button className="w-full bg-white text-primary-600 hover:bg-gray-100">
                  Create Free Account
                </Button>
              </Link>
            </Card>

            {/* What You'll Get */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                What You'll Get
              </h3>
              <div className="space-y-3">
                <div className="flex items-start space-x-3">
                  <svg className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-sm text-gray-700">Instant document verification with AI</span>
                </div>
                <div className="flex items-start space-x-3">
                  <svg className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-sm text-gray-700">Your personal LLHARScore™</span>
                </div>
                <div className="flex items-start space-x-3">
                  <svg className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-sm text-gray-700">Smart property matching</span>
                </div>
                <div className="flex items-start space-x-3">
                  <svg className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-sm text-gray-700">Real-time notifications</span>
                </div>
                <div className="flex items-start space-x-3">
                  <svg className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-sm text-gray-700">Secure messaging with landlords</span>
                </div>
                <div className="flex items-start space-x-3">
                  <svg className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-sm text-gray-700">Digital contract signing</span>
                </div>
              </div>
            </Card>

            {/* Testimonial */}
            <Card className="p-6 bg-gradient-to-br from-yellow-50 to-orange-50">
              <div className="flex items-center space-x-3 mb-3">
                <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-white font-bold">
                  JD
                </div>
                <div>
                  <div className="font-semibold text-gray-900">John Doe</div>
                  <div className="text-sm text-gray-600">Verified Tenant</div>
                </div>
              </div>
              <p className="text-sm text-gray-700 italic">
                "LLHAR made finding my dream apartment so easy! The AI verification was instant 
                and my LLHARScore helped me stand out to landlords."
              </p>
              <div className="flex items-center mt-3">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg key={star} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>

      {/* Signup Modal */}
      <Modal 
        isOpen={showSignupModal} 
        onClose={() => setShowSignupModal(false)}
        title="Sign Up Required"
      >
        <div className="text-center">
          <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">
            Create Account to Continue
          </h3>
          <p className="text-gray-600 mb-6">
            You're currently in demo mode. Create a free account to access this feature and start your real estate journey.
          </p>
          <Link to="/signup">
            <Button className="w-full">
              Create Free Account
            </Button>
          </Link>
          <button 
            onClick={() => setShowSignupModal(false)}
            className="mt-3 text-gray-600 hover:text-gray-900 text-sm"
          >
            Continue Exploring Demo
          </button>
        </div>
      </Modal>
    </div>
  )
}

export default GuestDashboard

