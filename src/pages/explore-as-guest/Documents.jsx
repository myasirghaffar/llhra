import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Navbar from '../../components/layouts/Navbar'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import Modal from '../../components/ui/Modal'

const GuestDocuments = () => {
  const navigate = useNavigate()
  const [showSignupModal, setShowSignupModal] = useState(false)
  const [simulationStep, setSimulationStep] = useState(0)
  const [documents, setDocuments] = useState([
    { id: 1, type: 'DNI/ID', status: 'idle', file: null, progress: 0 },
    { id: 2, type: 'Payslip', status: 'idle', file: null, progress: 0 },
    { id: 3, type: 'Bank Statement', status: 'idle', file: null, progress: 0 },
  ])

  const handleSimulateUpload = (docId) => {
    // Update document to uploading
    setDocuments(docs => docs.map(doc => 
      doc.id === docId ? { ...doc, status: 'uploading', progress: 0, file: { name: `${doc.type}_sample.pdf` } } : doc
    ))

    // Simulate upload progress
    let progress = 0
    const interval = setInterval(() => {
      progress += 15
      setDocuments(docs => docs.map(doc => 
        doc.id === docId ? { ...doc, progress: Math.min(progress, 100) } : doc
      ))
      
      if (progress >= 100) {
        clearInterval(interval)
        // Simulate processing
        setTimeout(() => {
          setDocuments(docs => docs.map(doc => 
            doc.id === docId ? { ...doc, status: 'processing' } : doc
          ))
          
          // Simulate AI verification
          setTimeout(() => {
            setDocuments(docs => docs.map(doc => 
              doc.id === docId ? { ...doc, status: 'verified' } : doc
            ))
            
            // Check if this is the last document
            const allDocsUploaded = documents.filter(d => d.id !== docId).every(d => d.status === 'verified')
            if (allDocsUploaded) {
              setTimeout(() => {
                setSimulationStep(1) // Show score calculation
                setTimeout(() => setSimulationStep(2), 2000) // Show final score
              }, 500)
            }
          }, 2000)
        }, 800)
      }
    }, 150)
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'verified':
        return (
          <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        )
      case 'processing':
        return (
          <div className="w-6 h-6 border-3 border-primary-600 border-t-transparent rounded-full animate-spin"></div>
        )
      case 'uploading':
        return (
          <div className="w-6 h-6 border-3 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
        )
      default:
        return (
          <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
          </svg>
        )
    }
  }

  const getStatusText = (status) => {
    switch (status) {
      case 'verified':
        return 'Verified ✓'
      case 'processing':
        return 'AI Processing...'
      case 'uploading':
        return 'Uploading...'
      default:
        return 'Ready to Upload'
    }
  }

  const allDocumentsVerified = documents.every(doc => doc.status === 'verified')

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Demo Banner */}
      <div className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white py-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122" />
              </svg>
              <span className="font-semibold">
                This is a simulated demo - No real files are uploaded or processed
              </span>
            </div>
            <Link to="/signup">
              <Button size="sm" className="bg-white text-purple-600 hover:bg-gray-100">
                Sign Up for Real
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8 text-center animate-fade-in">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Try Our AI Document Verification
          </h1>
          <p className="text-gray-600">
            Experience how LLHAR's AI instantly verifies your documents
          </p>
        </div>

        <Card className="p-8 mb-6">
          {/* Simulation Steps Display */}
          {simulationStep === 1 && (
            <div className="bg-gradient-to-r from-primary-50 to-purple-50 border-2 border-primary-200 rounded-xl p-8 mb-6 text-center animate-fade-in">
              <div className="w-16 h-16 border-4 border-primary-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Calculating Your LLHARScore™...
              </h3>
              <p className="text-gray-600">
                Our AI is analyzing your documents and computing your credibility score
              </p>
            </div>
          )}

          {simulationStep === 2 && (
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 rounded-xl p-8 mb-6 text-center animate-fade-in">
              <div className="mb-4">
                <div className="text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-600 mb-2 animate-pulse">
                  88
                </div>
                <div className="text-xl font-semibold text-gray-900 mb-1">LLHARScore™</div>
                <div className="inline-block px-4 py-1 bg-green-200 text-green-800 rounded-full text-sm font-semibold">
                  Excellent
                </div>
              </div>
              
              <div className="grid grid-cols-3 gap-4 mt-6 mb-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">95%</div>
                  <div className="text-xs text-gray-600">Creditworthiness</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">90%</div>
                  <div className="text-xs text-gray-600">Income Stability</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">100%</div>
                  <div className="text-xs text-gray-600">Doc Verification</div>
                </div>
              </div>

              <p className="text-gray-700 mb-6">
                🎉 Congratulations! This score would make you a highly attractive candidate to landlords.
              </p>

              <div className="bg-white border border-green-300 rounded-lg p-4">
                <p className="text-sm text-gray-700 mb-3">
                  <strong>This was a demo simulation.</strong> Create a free account to:
                </p>
                <ul className="text-sm text-gray-600 space-y-2 mb-4">
                  <li className="flex items-center">
                    <svg className="w-4 h-4 text-green-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Upload your real documents securely
                  </li>
                  <li className="flex items-center">
                    <svg className="w-4 h-4 text-green-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Get your actual LLHARScore™
                  </li>
                  <li className="flex items-center">
                    <svg className="w-4 h-4 text-green-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Start finding your dream property
                  </li>
                </ul>
                <Link to="/signup">
                  <Button className="w-full">
                    Create My Free Account
                  </Button>
                </Link>
              </div>
            </div>
          )}

          {/* Document Upload Simulation */}
          <div className="space-y-4 mb-6">
            {documents.map((doc) => (
              <div key={doc.id} className="border-2 border-gray-200 rounded-xl p-6 hover:border-primary-300 transition-colors">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(doc.status)}
                    <div>
                      <h3 className="font-semibold text-gray-900">{doc.type}</h3>
                      <p className="text-sm text-gray-500">{getStatusText(doc.status)}</p>
                    </div>
                  </div>
                  
                  {doc.status === 'idle' && (
                    <Button 
                      size="sm" 
                      onClick={() => handleSimulateUpload(doc.id)}
                    >
                      Simulate Upload
                    </Button>
                  )}
                </div>

                {/* Progress Bar */}
                {doc.status === 'uploading' && (
                  <div className="mb-2">
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: `${doc.progress}%` }}
                      ></div>
                    </div>
                    <p className="text-xs text-gray-600 mt-1">{doc.progress}% uploaded</p>
                  </div>
                )}

                {/* Processing Animation */}
                {doc.status === 'processing' && (
                  <div className="bg-primary-50 border border-primary-200 rounded-lg p-3 mt-3">
                    <div className="flex items-center space-x-3">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-primary-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                        <div className="w-2 h-2 bg-primary-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                        <div className="w-2 h-2 bg-primary-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                      </div>
                      <span className="text-sm text-gray-700">
                        AI is extracting and verifying document information...
                      </span>
                    </div>
                  </div>
                )}

                {/* Verified State */}
                {doc.status === 'verified' && (
                  <div className="bg-green-50 border border-green-200 rounded-lg p-3 mt-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-green-800 font-medium">
                        ✓ Document verified successfully
                      </span>
                      <span className="text-xs text-green-600">2 seconds ago</span>
                    </div>
                  </div>
                )}

                {/* File Name */}
                {doc.file && (
                  <p className="text-sm text-gray-600 mt-2 flex items-center">
                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    {doc.file.name}
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* AI Info Card */}
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-200 rounded-xl p-6 mb-6">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">How Our AI Works</h3>
                <ul className="text-sm text-gray-700 space-y-2">
                  <li className="flex items-start">
                    <span className="text-indigo-600 mr-2">1.</span>
                    <span>Scans and extracts information from your documents using OCR</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-indigo-600 mr-2">2.</span>
                    <span>Verifies authenticity and checks for tampering or fraud</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-indigo-600 mr-2">3.</span>
                    <span>Analyzes financial stability and creditworthiness</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-indigo-600 mr-2">4.</span>
                    <span>Calculates your personalized LLHARScore™ in real-time</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4">
            <Button
              variant="secondary"
              onClick={() => navigate('/explore-as-guest/dashboard')}
              className="flex-1"
            >
              Back to Demo Dashboard
            </Button>
            <Button
              onClick={() => setShowSignupModal(true)}
              className="flex-1"
            >
              {allDocumentsVerified ? 'Get Started for Real' : 'Start with Real Account'}
            </Button>
          </div>
        </Card>

        {/* Info Cards */}
        <div className="grid md:grid-cols-2 gap-4">
          <Card className="p-6">
            <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
              <svg className="w-5 h-5 text-green-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              100% Secure
            </h3>
            <p className="text-sm text-gray-600">
              Your real documents are encrypted end-to-end and stored securely. 
              We never share your data without your explicit consent.
            </p>
          </Card>

          <Card className="p-6">
            <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
              <svg className="w-5 h-5 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
              Lightning Fast
            </h3>
            <p className="text-sm text-gray-600">
              Our AI processes documents in seconds, not days. Get verified and start 
              searching for properties immediately.
            </p>
          </Card>
        </div>
      </div>

      {/* Signup Modal */}
      <Modal 
        isOpen={showSignupModal} 
        onClose={() => setShowSignupModal(false)}
        title="Ready to Get Started?"
      >
        <div className="text-center">
          <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">
            Create Your Real Account
          </h3>
          <p className="text-gray-600 mb-6">
            Join thousands of users who trust LLHAR for their real estate needs. 
            Get verified, find properties, and move in faster.
          </p>
          <div className="space-y-3 mb-6 text-left">
            <div className="flex items-center space-x-3">
              <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-sm text-gray-700">Free to create account</span>
            </div>
            <div className="flex items-center space-x-3">
              <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-sm text-gray-700">Get verified in minutes</span>
            </div>
            <div className="flex items-center space-x-3">
              <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-sm text-gray-700">No credit card required</span>
            </div>
          </div>
          <Link to="/signup">
            <Button className="w-full mb-3">
              Create Free Account
            </Button>
          </Link>
          <button 
            onClick={() => setShowSignupModal(false)}
            className="text-gray-600 hover:text-gray-900 text-sm"
          >
            Continue Exploring Demo
          </button>
        </div>
      </Modal>
    </div>
  )
}

export default GuestDocuments

