import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/layouts/Navbar'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'

const PropertyListingStep4 = () => {
  const navigate = useNavigate()
  const [documents, setDocuments] = useState([
    { id: 1, type: 'Property Title Deed', status: 'pending', file: null, progress: 0 },
    { id: 2, type: 'Property Photos', status: 'pending', file: null, progress: 0 },
    { id: 3, type: 'Floor Plan', status: 'pending', file: null, progress: 0 },
    { id: 4, type: 'Energy Certificate', status: 'pending', file: null, progress: 0 },
    { id: 5, type: 'Property Tax Receipt', status: 'pending', file: null, progress: 0 }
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
            doc.id === docId ? { ...doc, status: 'verified' } : doc
          ))
        }, 1000)
      }
    }, 200)
  }

  const handleNext = () => {
    const existingData = JSON.parse(localStorage.getItem('propertyListing_data') || '{}')
    const updatedData = { ...existingData, documents: documents }
    localStorage.setItem('propertyListing_data', JSON.stringify(updatedData))
    navigate('/property/new/review')
  }

  const handleBack = () => {
    navigate('/property/new/features')
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'verified':
        return (
          <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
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
      case 'uploading':
        return 'Uploading...'
      default:
        return 'Ready to Upload'
    }
  }

  const allDocumentsUploaded = documents.every(doc => doc.status === 'verified')

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">Documentation Upload</span>
            <span className="text-sm font-medium text-gray-700">Step 4 of 5</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div className="bg-primary-600 h-2 rounded-full transition-all duration-300" style={{ width: '80%' }}></div>
          </div>
        </div>

        <Card className="p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Property Documentation
            </h1>
            <p className="text-gray-600">
              Upload the required documents to verify your property listing
            </p>
          </div>

          {/* Document Upload List */}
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

          {/* Document Requirements Info */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Document Requirements</h3>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• <strong>Property Title Deed:</strong> Legal proof of ownership</li>
                  <li>• <strong>Property Photos:</strong> High-quality images of all rooms and exterior</li>
                  <li>• <strong>Floor Plan:</strong> Detailed layout of the property</li>
                  <li>• <strong>Energy Certificate:</strong> Official energy efficiency rating</li>
                  <li>• <strong>Property Tax Receipt:</strong> Recent tax payment proof</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Photo Upload Section */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Property Photos</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((photo) => (
                <div key={photo} className="aspect-square bg-gray-100 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center cursor-pointer hover:border-primary-400 hover:bg-gray-50 transition-colors">
                  <div className="text-center">
                    <svg className="w-8 h-8 text-gray-400 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                    </svg>
                    <p className="text-xs text-gray-500">Add Photo</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-sm text-gray-600 mt-2">Upload at least 8 high-quality photos of your property</p>
          </div>

          {/* Security Notice */}
          <div className="bg-green-50 border border-green-200 rounded-xl p-6 mb-8">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Secure Document Processing</h3>
                <p className="text-sm text-gray-700">
                  All documents are encrypted and processed securely. Your personal information is protected 
                  and documents are only used for verification purposes.
                </p>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <Button
              type="button"
              variant="secondary"
              onClick={handleBack}
              className="flex-1"
            >
              Back: Features & Amenities
            </Button>
            <Button
              onClick={handleNext}
              className="flex-1"
              disabled={!allDocumentsUploaded}
            >
              Next: Review & Publish
            </Button>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default PropertyListingStep4
