import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/layouts/Navbar'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'

const Compliance = () => {
  const navigate = useNavigate()

  const [complianceItems, setComplianceItems] = useState([
    {
      id: 1,
      title: 'DNI Expiring Soon',
      description: 'Your National ID will expire in 45 days. Upload a new version to maintain compliance.',
      status: 'upcoming_expiry',
      type: 'document',
      dueDate: '2025-03-01',
      documentId: 'doc-123',
      documentType: 'DNI',
      ctaText: 'Renew Now',
      severity: 'medium'
    },
    {
      id: 2,
      title: 'Energy Certificate Required',
      description: 'Based on your property in Barcelona, local regulations require a "Certificate of Habitability" (Cédula de Habitabilidad).',
      status: 'ai_suggestion',
      type: 'property',
      dueDate: null,
      propertyId: 'prop-456',
      ctaText: 'Schedule Check',
      severity: 'low',
      learnMoreUrl: 'https://example.com/energy-certificate-info'
    },
    {
      id: 3,
      title: 'Contract Annual Review Due',
      description: 'Your rental contract for "Modern Apartment, Madrid" requires annual review by February 15, 2025.',
      status: 'upcoming_expiry',
      type: 'contract',
      dueDate: '2025-02-15',
      contractId: 'contract-789',
      ctaText: 'Schedule Review',
      severity: 'high'
    },
    {
      id: 4,
      title: 'Income Verification Update',
      description: 'Your income verification documents are over 6 months old. Upload recent payslips to maintain your LLHARScore.',
      status: 'upcoming_expiry',
      type: 'document',
      dueDate: '2025-01-30',
      documentId: 'doc-789',
      documentType: 'Payslip',
      ctaText: 'Upload Documents',
      severity: 'medium'
    },
    {
      id: 5,
      title: 'All Documents Verified',
      description: 'Your property deed and insurance certificates are up to date and compliant.',
      status: 'compliant',
      type: 'document',
      dueDate: null,
      severity: 'none'
    }
  ])

  const getStatusStyle = (status) => {
    switch (status) {
      case 'overdue':
        return 'border-red-500 bg-red-50'
      case 'upcoming_expiry':
        return 'border-yellow-500 bg-yellow-50'
      case 'compliant':
        return 'border-green-500 bg-green-50'
      case 'ai_suggestion':
        return 'border-blue-500 bg-blue-50'
      default:
        return 'border-gray-300 bg-white'
    }
  }

  const getSeverityIcon = (severity) => {
    switch (severity) {
      case 'high':
        return <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
      case 'medium':
        return <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
      case 'low':
        return <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
      default:
        return null
    }
  }

  const handleResolve = (item) => {
    if (item.type === 'document') {
      navigate(`/dashboard/documents/upload?renewal_for_doc=${item.documentId}&type=${item.documentType}`)
    } else if (item.type === 'contract') {
      navigate(`/contract/${item.contractId}/review`)
    } else if (item.type === 'property') {
      navigate(`/dashboard/property/${item.propertyId}`)
    }
  }

  const complianceScore = Math.round((complianceItems.filter(i => i.status === 'compliant').length / complianceItems.length) * 100)

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Compliance & Renewals
          </h1>
          <p className="text-gray-600">
            Stay compliant with all document and legal requirements
          </p>
        </div>

        {/* Compliance Score */}
        <Card className="p-8 mb-8 bg-gradient-to-br from-green-600 to-green-800 text-white">
          <div className="text-center">
            <h2 className="text-xl font-semibold mb-4">Overall Compliance Score</h2>
            <div className="relative inline-flex items-center justify-center">
              <svg className="w-40 h-40 transform -rotate-90">
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  stroke="rgba(255, 255, 255, 0.3)"
                  strokeWidth="12"
                  fill="none"
                />
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  stroke="white"
                  strokeWidth="12"
                  fill="none"
                  strokeDasharray={`${(complianceScore / 100) * 440} 440`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute">
                <div className="text-5xl font-bold">{complianceScore}%</div>
              </div>
            </div>
            <p className="mt-4 text-green-100">
              {complianceScore >= 90 ? 'Excellent compliance status' : 
               complianceScore >= 70 ? 'Good compliance, few items need attention' :
               'Action required on several items'}
            </p>
          </div>
        </Card>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="p-6 text-center">
            <div className="text-2xl font-bold text-green-600 mb-1">
              {complianceItems.filter(i => i.status === 'compliant').length}
            </div>
            <div className="text-sm text-gray-600">Compliant</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-2xl font-bold text-yellow-600 mb-1">
              {complianceItems.filter(i => i.status === 'upcoming_expiry').length}
            </div>
            <div className="text-sm text-gray-600">Upcoming Expiry</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-2xl font-bold text-red-600 mb-1">
              {complianceItems.filter(i => i.status === 'overdue').length}
            </div>
            <div className="text-sm text-gray-600">Overdue</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-2xl font-bold text-blue-600 mb-1">
              {complianceItems.filter(i => i.status === 'ai_suggestion').length}
            </div>
            <div className="text-sm text-gray-600">AI Suggestions</div>
          </Card>
        </div>

        {/* Compliance Items */}
        <div className="space-y-4">
          {complianceItems.map((item) => (
            <Card key={item.id} className={`p-6 border-2 ${getStatusStyle(item.status)}`}>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    {getSeverityIcon(item.severity)}
                    <h3 className="text-lg font-bold text-gray-900">{item.title}</h3>
                    {item.status === 'ai_suggestion' && (
                      <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs font-semibold rounded-full">
                        AI Suggestion
                      </span>
                    )}
                  </div>
                  <p className="text-gray-700 mb-3">{item.description}</p>
                  {item.dueDate && (
                    <p className="text-sm text-gray-600">
                      <strong>Due Date:</strong> {new Date(item.dueDate).toLocaleDateString()}
                      <span className="ml-2 text-gray-500">
                        ({Math.ceil((new Date(item.dueDate) - new Date()) / (1000 * 60 * 60 * 24))} days remaining)
                      </span>
                    </p>
                  )}
                </div>
                <div className="flex space-x-2 ml-4">
                  {item.ctaText && item.status !== 'compliant' && (
                    <Button onClick={() => handleResolve(item)}>
                      {item.ctaText}
                    </Button>
                  )}
                  {item.learnMoreUrl && (
                    <Button 
                      variant="secondary"
                      onClick={() => window.open(item.learnMoreUrl, '_blank')}
                    >
                      Learn More
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Compliance Tips */}
        <Card className="p-6 mt-8 bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Proactive Compliance Management</h3>
              <p className="text-sm text-gray-700 mb-4">
                Our AI continuously monitors document expiry dates and regulatory changes to keep you compliant. 
                You'll receive automated reminders 30, 15, and 7 days before any deadline.
              </p>
              <div className="space-y-2 text-sm text-gray-700">
                <div className="flex items-center space-x-2">
                  <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Automatic expiry tracking for all documents</span>
                </div>
                <div className="flex items-center space-x-2">
                  <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>AI scans local regulations for compliance requirements</span>
                </div>
                <div className="flex items-center space-x-2">
                  <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>Proactive notifications via email and in-app alerts</span>
                </div>
                <div className="flex items-center space-x-2">
                  <svg className="w-4 h-4 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span>One-click renewal process for expired documents</span>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

export default Compliance
