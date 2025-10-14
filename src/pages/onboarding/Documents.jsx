import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import Navbar from '../../components/layouts/Navbar'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'

const Documents = () => {
  const { updateUser } = useAuth()
  const navigate = useNavigate()
  const [documents, setDocuments] = useState([
    { id: 1, type: 'DNI/ID', status: 'pending', file: null, progress: 0 },
    { id: 2, type: 'Payslip', status: 'pending', file: null, progress: 0 },
    { id: 3, type: 'Bank Statement', status: 'pending', file: null, progress: 0 },
  ])

  const handleFileUpload = (docId, file) => {
    setDocuments(docs => docs.map(doc => 
      doc.id === docId ? { ...doc, file, status: 'uploading', progress: 0 } : doc
    ))

    // Simulate upload progress
    let progress = 0
    const interval = setInterval(() => {
      progress += 20
      setDocuments(docs => docs.map(doc => 
        doc.id === docId ? { ...doc, progress } : doc
      ))
      
      if (progress >= 100) {
        clearInterval(interval)
        // Simulate processing
        setTimeout(() => {
          setDocuments(docs => docs.map(doc => 
            doc.id === docId ? { ...doc, status: 'processing' } : doc
          ))
          
          // Simulate verification
          setTimeout(() => {
            setDocuments(docs => docs.map(doc => 
              doc.id === docId ? { ...doc, status: 'verified' } : doc
            ))
          }, 1500)
        }, 500)
      }
    }, 200)
  }

  const allDocumentsVerified = documents.every(doc => doc.status === 'verified')

  const handleComplete = () => {
    updateUser({ documents_uploaded: true, verified: true })
    navigate('/dashboard')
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
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        )
    }
  }

  const getStatusText = (status) => {
    switch (status) {
      case 'verified':
        return 'Verified ✓'
      case 'processing':
        return 'Processing...'
      case 'uploading':
        return 'Uploading...'
      default:
        return 'Pending'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Document Upload</span>
            <span className="text-sm font-medium text-gray-700">Step 2 of 2</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-primary-600 h-2 rounded-full transition-all duration-300" style={{ width: '100%' }}></div>
          </div>
        </div>

        <Card className="p-8 animate-fade-in">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Upload Verification Documents
            </h1>
            <p className="text-gray-600">
              Our AI will verify your documents instantly and generate your LLHARScore™
            </p>
          </div>

          <div className="space-y-4 mb-8">
            {documents.map((doc) => (
              <div key={doc.id} className="border border-gray-200 rounded-xl p-6 hover:border-primary-300 transition-colors">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    {getStatusIcon(doc.status)}
                    <div>
                      <h3 className="font-semibold text-gray-900">{doc.type}</h3>
                      <p className="text-sm text-gray-500">{getStatusText(doc.status)}</p>
                    </div>
                  </div>
                  
                  {doc.status === 'pending' && (
                    <label className="cursor-pointer">
                      <input
                        type="file"
                        className="hidden"
                        accept="image/*,.pdf"
                        onChange={(e) => {
                          if (e.target.files[0]) {
                            handleFileUpload(doc.id, e.target.files[0])
                          }
                        }}
                      />
                      <div className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
                        Upload
                      </div>
                    </label>
                  )}
                </div>

                {/* Progress Bar */}
                {doc.status === 'uploading' && (
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-3">
                    <div 
                      className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${doc.progress}%` }}
                    ></div>
                  </div>
                )}

                {/* File Name */}
                {doc.file && (
                  <p className="text-sm text-gray-600 mt-2">
                    📄 {doc.file.name}
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* AI Processing Info */}
          <div className="bg-gradient-to-r from-primary-50 to-purple-50 border border-primary-200 rounded-xl p-6 mb-6">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-purple-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">AI Document Verification</h3>
                <p className="text-sm text-gray-700">
                  Our AI agent analyzes your documents in real-time, checking authenticity, 
                  extracting information, and calculating your LLHARScore™ automatically.
                </p>
              </div>
            </div>
          </div>

          {/* LLHARScore Preview */}
          {allDocumentsVerified && (
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 rounded-xl p-6 mb-6 animate-fade-in">
              <div className="text-center">
                <div className="inline-block">
                  <div className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-600 mb-2">
                    88
                  </div>
                  <div className="text-sm font-semibold text-gray-700 mb-1">LLHARScore™</div>
                  <div className="text-xs text-gray-600">Excellent</div>
                </div>
                <p className="text-sm text-gray-700 mt-4">
                  🎉 Congratulations! Your profile is verified and ready to use.
                </p>
              </div>
            </div>
          )}

          <div className="flex gap-4">
            <Button
              type="button"
              variant="secondary"
              onClick={() => navigate('/onboarding/profile')}
              className="flex-1"
            >
              Back
            </Button>
            <Button
              onClick={handleComplete}
              className="flex-1"
              disabled={!allDocumentsVerified}
            >
              {allDocumentsVerified ? 'Complete Setup' : 'Upload All Documents'}
            </Button>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default Documents

