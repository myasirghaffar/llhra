import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'

const VerifyEmailPage = () => {
  const { user } = useAuth()
  const navigate = useNavigate()

  const handleContinue = () => {
    navigate('/onboarding/profile')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center px-4">
      <Card className="max-w-md w-full p-8 text-center animate-fade-in">
        {/* Icon */}
        <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        </div>

        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Check Your Email
        </h1>
        
        <p className="text-gray-600 mb-2">
          We've sent a verification email to:
        </p>
        <p className="text-primary-600 font-semibold mb-6">
          {user?.email || 'your email address'}
        </p>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 text-left">
          <p className="text-sm text-blue-800">
            <strong>Note:</strong> In this demo version, email verification is simulated. 
            Click the button below to continue to the next step.
          </p>
        </div>

        <Button onClick={handleContinue} className="w-full mb-4">
          Continue to Profile Setup
        </Button>

        <div className="text-sm text-gray-600">
          Didn't receive the email?{' '}
          <button className="text-primary-600 hover:underline font-medium">
            Resend
          </button>
        </div>
      </Card>
    </div>
  )
}

export default VerifyEmailPage

