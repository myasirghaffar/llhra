import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import Button from '../ui/Button'

const Navbar = ({ transparent = false }) => {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const [showDropdown, setShowDropdown] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <nav className={`${transparent ? 'absolute top-0 left-0 right-0 z-10' : 'bg-white shadow-sm'} transition-all duration-300`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-600 to-primary-800 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">L</span>
            </div>
            <span className={`text-2xl font-bold ${transparent ? 'text-white' : 'text-primary-900'}`}>
              LLHAR
            </span>
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className={`font-medium hover:text-primary-600 transition-colors ${transparent ? 'text-white' : 'text-gray-700'}`}>
              Home
            </Link>
            <Link to="/marketplace" className={`font-medium hover:text-primary-600 transition-colors ${transparent ? 'text-white' : 'text-gray-700'}`}>
              Marketplace
            </Link>
            {user && (
              <div className="relative">
                <button
                  onClick={() => setShowDropdown(!showDropdown)}
                  className={`font-medium hover:text-primary-600 transition-colors flex items-center ${transparent ? 'text-white' : 'text-gray-700'}`}
                >
                  Dashboard
                  <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {showDropdown && (
                  <div className="absolute top-full mt-2 w-56 bg-white rounded-lg shadow-xl border border-gray-200 py-2 z-50">
                    <Link to="/dashboard" className="block px-4 py-2 text-gray-700 hover:bg-primary-50 hover:text-primary-600">
                      Main Dashboard
                    </Link>
                    {user?.role === 'Tenant' && (
                      <Link to="/dashboard/tenant" className="block px-4 py-2 text-gray-700 hover:bg-primary-50 hover:text-primary-600">
                        Tenant Dashboard
                      </Link>
                    )}
                    {user?.role === 'Owner' && (
                      <>
                        <Link to="/dashboard/owner" className="block px-4 py-2 text-gray-700 hover:bg-primary-50 hover:text-primary-600">
                          Owner Dashboard
                        </Link>
                        <Link to="/dashboard/owner/analytics" className="block px-4 py-2 text-gray-700 hover:bg-primary-50 hover:text-primary-600">
                          Portfolio Analytics
                        </Link>
                        <Link to="/dashboard/owner/applications" className="block px-4 py-2 text-gray-700 hover:bg-primary-50 hover:text-primary-600">
                          Tenant Applications
                        </Link>
                        <Link to="/dashboard/property-comparison" className="block px-4 py-2 text-gray-700 hover:bg-primary-50 hover:text-primary-600">
                          Property Comparison
                        </Link>
                      </>
                    )}
                    {user?.role === 'Tenant' && (
                      <Link to="/dashboard/tenant/applications" className="block px-4 py-2 text-gray-700 hover:bg-primary-50 hover:text-primary-600">
                        My Applications
                      </Link>
                    )}
                    <Link to="/dashboard/profile" className="block px-4 py-2 text-gray-700 hover:bg-primary-50 hover:text-primary-600">
                      My Profile
                    </Link>
                    <Link to="/dashboard/properties" className="block px-4 py-2 text-gray-700 hover:bg-primary-50 hover:text-primary-600">
                      My Properties
                    </Link>
                    <Link to="/dashboard/contracts" className="block px-4 py-2 text-gray-700 hover:bg-primary-50 hover:text-primary-600">
                      My Contracts
                    </Link>
                    <Link to="/dashboard/payments" className="block px-4 py-2 text-gray-700 hover:bg-primary-50 hover:text-primary-600">
                      My Payments
                    </Link>
                    <Link to="/dashboard/documents" className="block px-4 py-2 text-gray-700 hover:bg-primary-50 hover:text-primary-600">
                      My Documents
                    </Link>
                    <Link to="/dashboard/chat" className="block px-4 py-2 text-gray-700 hover:bg-primary-50 hover:text-primary-600">
                      Messages
                    </Link>
                    <Link to="/dashboard/matches" className="block px-4 py-2 text-gray-700 hover:bg-primary-50 hover:text-primary-600">
                      AI Matches
                    </Link>
                    <Link to="/dashboard/maintenance" className="block px-4 py-2 text-gray-700 hover:bg-primary-50 hover:text-primary-600">
                      Maintenance
                    </Link>
                    <div className="border-t border-gray-200 my-2"></div>
                    <Link to="/dashboard/financial-insights" className="block px-4 py-2 text-gray-700 hover:bg-primary-50 hover:text-primary-600">
                      Financial Insights
                    </Link>
                    <Link to="/dashboard/compliance" className="block px-4 py-2 text-gray-700 hover:bg-primary-50 hover:text-primary-600">
                      Compliance
                    </Link>
                    <Link to="/dashboard/activity-log" className="block px-4 py-2 text-gray-700 hover:bg-primary-50 hover:text-primary-600">
                      Activity Log
                    </Link>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Auth Buttons */}
          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <Button variant="ghost" onClick={() => navigate('/dashboard')}>
                  Dashboard
                </Button>
                <Button variant={transparent ? 'secondary' : 'primary'} size="sm" onClick={handleLogout}>
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Link to="/explore-as-guest/dashboard">
                  <Button variant="ghost" size="sm">
                    Explore
                  </Button>
                </Link>
                <Link to="/login">
                  <Button variant="ghost" size="sm">
                    Sign In
                  </Button>
                </Link>
                <Link to="/signup">
                  <Button variant={transparent ? 'secondary' : 'primary'} size="sm">
                    Get Started
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar

