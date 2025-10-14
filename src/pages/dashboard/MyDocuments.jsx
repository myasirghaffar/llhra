import { useState } from 'react'
import Navbar from '../../components/layouts/Navbar'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'

const MyDocuments = () => {
  const [documents, setDocuments] = useState([
    {
      id: 1,
      name: 'National ID (DNI)',
      type: 'identity',
      status: 'verified',
      uploadedAt: '2024-12-15',
      expiryDate: '2030-12-15',
      fileUrl: '/documents/dni.pdf'
    },
    {
      id: 2,
      name: 'Employment Contract',
      type: 'employment',
      status: 'verified',
      uploadedAt: '2024-12-20',
      expiryDate: null,
      fileUrl: '/documents/employment.pdf'
    },
    {
      id: 3,
      name: 'Last 3 Payslips',
      type: 'income',
      status: 'in_review',
      uploadedAt: '2025-01-05',
      expiryDate: null,
      fileUrl: '/documents/payslips.pdf'
    },
    {
      id: 4,
      name: 'Bank Statement',
      type: 'financial',
      status: 'rejected',
      uploadedAt: '2025-01-03',
      expiryDate: null,
      fileUrl: '/documents/bank_statement.pdf',
      rejectionReason: 'Document is older than 3 months'
    },
    {
      id: 5,
      name: 'Rental History',
      type: 'rental',
      status: 'pending',
      uploadedAt: null,
      expiryDate: null,
      fileUrl: null
    }
  ])

  const [filterType, setFilterType] = useState('')
  const [filterStatus, setFilterStatus] = useState('')
  const [uploadingDoc, setUploadingDoc] = useState(null)

  const getStatusColor = (status) => {
    switch (status) {
      case 'verified': return 'bg-green-100 text-green-800'
      case 'in_review': return 'bg-yellow-100 text-yellow-800'
      case 'rejected': return 'bg-red-100 text-red-800'
      case 'pending': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'verified':
        return <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
      case 'in_review':
        return <svg className="w-5 h-5 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
      case 'rejected':
        return <svg className="w-5 h-5 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
      default:
        return <svg className="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" /></svg>
    }
  }

  const handleUpload = (docId, file) => {
    setUploadingDoc(docId)
    
    // Simulate upload
    setTimeout(() => {
      setDocuments(docs => docs.map(doc => 
        doc.id === docId 
          ? { ...doc, status: 'in_review', uploadedAt: new Date().toISOString().split('T')[0], fileUrl: '/documents/new.pdf' }
          : doc
      ))
      setUploadingDoc(null)
    }, 2000)
  }

  const filteredDocuments = documents.filter(doc => {
    if (filterType && doc.type !== filterType) return false
    if (filterStatus && doc.status !== filterStatus) return false
    return true
  })

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            My Documents
          </h1>
          <p className="text-gray-600">
            Manage and track all your verification documents
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="p-6 text-center">
            <div className="text-2xl font-bold text-green-600 mb-1">
              {documents.filter(d => d.status === 'verified').length}
            </div>
            <div className="text-sm text-gray-600">Verified</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-2xl font-bold text-yellow-600 mb-1">
              {documents.filter(d => d.status === 'in_review').length}
            </div>
            <div className="text-sm text-gray-600">In Review</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-2xl font-bold text-red-600 mb-1">
              {documents.filter(d => d.status === 'rejected').length}
            </div>
            <div className="text-sm text-gray-600">Rejected</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-2xl font-bold text-gray-600 mb-1">
              {documents.filter(d => d.status === 'pending').length}
            </div>
            <div className="text-sm text-gray-600">Pending Upload</div>
          </Card>
        </div>

        {/* Filters & Upload */}
        <Card className="p-6 mb-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-4">
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="">All Types</option>
                <option value="identity">Identity</option>
                <option value="employment">Employment</option>
                <option value="income">Income</option>
                <option value="financial">Financial</option>
                <option value="rental">Rental</option>
              </select>

              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="">All Statuses</option>
                <option value="verified">Verified</option>
                <option value="in_review">In Review</option>
                <option value="rejected">Rejected</option>
                <option value="pending">Pending</option>
              </select>
            </div>

            <Button>
              Upload New Document
            </Button>
          </div>
        </Card>

        {/* Documents List */}
        <div className="space-y-4">
          {filteredDocuments.map((doc) => (
            <Card key={doc.id} className="p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="flex-shrink-0">
                    {getStatusIcon(doc.status)}
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{doc.name}</h3>
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <span className="capitalize">{doc.type}</span>
                      {doc.uploadedAt && (
                        <span>Uploaded: {new Date(doc.uploadedAt).toLocaleDateString()}</span>
                      )}
                      {doc.expiryDate && (
                        <span>Expires: {new Date(doc.expiryDate).toLocaleDateString()}</span>
                      )}
                    </div>
                    {doc.rejectionReason && (
                      <p className="text-sm text-red-600 mt-1">Reason: {doc.rejectionReason}</p>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center space-x-4">
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getStatusColor(doc.status)}`}>
                    {doc.status.replace('_', ' ').charAt(0).toUpperCase() + doc.status.replace('_', ' ').slice(1)}
                  </span>
                  
                  <div className="flex space-x-2">
                    {doc.status === 'pending' || doc.status === 'rejected' ? (
                      <label className="cursor-pointer">
                        <input
                          type="file"
                          className="hidden"
                          accept=".pdf,.jpg,.jpeg,.png"
                          onChange={(e) => {
                            if (e.target.files[0]) {
                              handleUpload(doc.id, e.target.files[0])
                            }
                          }}
                        />
                        <div className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors">
                          {uploadingDoc === doc.id ? 'Uploading...' : 'Upload'}
                        </div>
                      </label>
                    ) : (
                      <>
                        <Button size="sm" variant="secondary">
                          Download
                        </Button>
                        <Button size="sm" variant="secondary">
                          Replace
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Upload Instructions */}
        <Card className="p-6 mt-8 bg-blue-50 border-blue-200">
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Document Requirements</h3>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• <strong>File Format:</strong> PDF, JPG, or PNG</li>
                <li>• <strong>Max File Size:</strong> 10 MB per document</li>
                <li>• <strong>Quality:</strong> Clear, readable, and not expired</li>
                <li>• <strong>Processing Time:</strong> Usually 24-48 hours</li>
                <li>• <strong>Security:</strong> All documents are encrypted and stored securely</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default MyDocuments
