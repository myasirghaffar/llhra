import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

const TenantApplications = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('all');
  
  const [applications, setApplications] = useState([
    {
      id: 1,
      applicantName: 'Sarah Johnson',
      applicantEmail: 'sarah.johnson@email.com',
      property: 'Luxury Penthouse in Diagonal',
      propertyId: 3,
      llharScore: 92,
      appliedDate: '2024-10-20',
      status: 'pending',
      monthlyIncome: 4500,
      employmentType: 'Full-time',
      currentOccupation: 'Software Engineer',
      desiredMoveIn: '2024-11-15',
      offerAmount: 2500,
      message: 'I am very interested in this beautiful penthouse. I work remotely and value a quiet, well-maintained space.',
      documents: {
        id: true,
        payslips: true,
        employmentContract: true,
        references: true
      }
    },
    {
      id: 2,
      applicantName: 'Michael Chen',
      applicantEmail: 'michael.chen@email.com',
      property: 'Bright Studio in Gràcia',
      propertyId: 2,
      llharScore: 85,
      appliedDate: '2024-10-18',
      status: 'pending',
      monthlyIncome: 2800,
      employmentType: 'Full-time',
      currentOccupation: 'Marketing Manager',
      desiredMoveIn: '2024-11-01',
      offerAmount: 850,
      message: 'Looking for a cozy studio in a vibrant neighborhood. I have excellent references from my previous landlord.',
      documents: {
        id: true,
        payslips: true,
        employmentContract: true,
        references: false
      }
    },
    {
      id: 3,
      applicantName: 'Emma Rodriguez',
      applicantEmail: 'emma.rodriguez@email.com',
      property: 'Luxury Penthouse in Diagonal',
      propertyId: 3,
      llharScore: 78,
      appliedDate: '2024-10-15',
      status: 'reviewing',
      monthlyIncome: 3200,
      employmentType: 'Contract',
      currentOccupation: 'Graphic Designer',
      desiredMoveIn: '2024-12-01',
      offerAmount: 2400,
      message: 'Freelance designer with stable income. Can provide bank statements and client references.',
      documents: {
        id: true,
        payslips: false,
        employmentContract: false,
        references: true
      }
    },
    {
      id: 4,
      applicantName: 'David Martinez',
      applicantEmail: 'david.martinez@email.com',
      property: 'Seaside Apartment in Barceloneta',
      propertyId: 5,
      llharScore: 95,
      appliedDate: '2024-10-12',
      status: 'approved',
      monthlyIncome: 5000,
      employmentType: 'Full-time',
      currentOccupation: 'Financial Analyst',
      desiredMoveIn: '2024-11-01',
      offerAmount: 1100,
      message: 'Excellent credit history and stable employment. Non-smoker, no pets.',
      documents: {
        id: true,
        payslips: true,
        employmentContract: true,
        references: true
      }
    },
    {
      id: 5,
      applicantName: 'Lisa Thompson',
      applicantEmail: 'lisa.thompson@email.com',
      property: 'Bright Studio in Gràcia',
      propertyId: 2,
      llharScore: 68,
      appliedDate: '2024-10-10',
      status: 'rejected',
      monthlyIncome: 1800,
      employmentType: 'Part-time',
      currentOccupation: 'Student / Part-time Barista',
      desiredMoveIn: '2024-11-01',
      offerAmount: 850,
      message: 'Graduate student looking for affordable housing. Parents can co-sign if needed.',
      documents: {
        id: true,
        payslips: false,
        employmentContract: false,
        references: true
      }
    }
  ]);

  const handleStatusChange = (applicationId, newStatus) => {
    setApplications(prev =>
      prev.map(app =>
        app.id === applicationId ? { ...app, status: newStatus } : app
      )
    );
  };

  const filteredApplications = applications.filter(app => {
    if (filter === 'all') return true;
    return app.status === filter;
  });

  const ApplicationCard = ({ application }) => {
    const scoreColor = 
      application.llharScore >= 85 ? 'text-green-600 bg-green-100' :
      application.llharScore >= 70 ? 'text-yellow-600 bg-yellow-100' :
      'text-red-600 bg-red-100';

    const statusColors = {
      pending: 'bg-yellow-100 text-yellow-700',
      reviewing: 'bg-blue-100 text-blue-700',
      approved: 'bg-green-100 text-green-700',
      rejected: 'bg-red-100 text-red-700'
    };

    const incomeRatio = (application.offerAmount / application.monthlyIncome * 100).toFixed(1);
    const isGoodRatio = incomeRatio <= 33;

    return (
      <Card className="p-6 hover:shadow-lg transition-shadow">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-xl font-bold text-gray-900">{application.applicantName}</h3>
            <p className="text-sm text-gray-600">{application.applicantEmail}</p>
            <p className="text-sm text-gray-500 mt-1">
              Applied for: <span className="font-semibold text-blue-600">{application.property}</span>
            </p>
          </div>
          <div className="text-right">
            <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${scoreColor} mb-2`}>
              <span className="text-2xl font-bold">{application.llharScore}</span>
            </div>
            <p className="text-xs text-gray-500">LLHARScore™</p>
          </div>
        </div>

        {/* Key Info Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 p-4 bg-gray-50 rounded-lg">
          <div>
            <p className="text-xs text-gray-500">Offer Amount</p>
            <p className="font-bold text-lg">€{application.offerAmount}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Monthly Income</p>
            <p className="font-bold text-lg">€{application.monthlyIncome}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Income Ratio</p>
            <p className={`font-bold text-lg ${isGoodRatio ? 'text-green-600' : 'text-orange-600'}`}>
              {incomeRatio}%
            </p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Move-in Date</p>
            <p className="font-bold">{application.desiredMoveIn}</p>
          </div>
        </div>

        {/* Employment Info */}
        <div className="mb-4">
          <p className="text-sm text-gray-600">
            <span className="font-semibold">Occupation:</span> {application.currentOccupation}
          </p>
          <p className="text-sm text-gray-600">
            <span className="font-semibold">Employment:</span> {application.employmentType}
          </p>
        </div>

        {/* Message */}
        <div className="mb-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
          <p className="text-sm text-gray-700 italic">"{application.message}"</p>
        </div>

        {/* Documents Status */}
        <div className="mb-4">
          <p className="text-sm font-semibold text-gray-700 mb-2">Documents:</p>
          <div className="flex flex-wrap gap-2">
            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${application.documents.id ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
              {application.documents.id ? '✓' : '✗'} ID
            </span>
            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${application.documents.payslips ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
              {application.documents.payslips ? '✓' : '✗'} Payslips
            </span>
            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${application.documents.employmentContract ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
              {application.documents.employmentContract ? '✓' : '✗'} Contract
            </span>
            <span className={`px-2 py-1 rounded-full text-xs font-semibold ${application.documents.references ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
              {application.documents.references ? '✓' : '✗'} References
            </span>
          </div>
        </div>

        {/* Status and Actions */}
        <div className="flex items-center justify-between pt-4 border-t">
          <span className={`px-3 py-1 rounded-full text-sm font-bold ${statusColors[application.status]}`}>
            {application.status.charAt(0).toUpperCase() + application.status.slice(1)}
          </span>
          
          <div className="flex gap-2">
            {application.status === 'pending' && (
              <>
                <Button
                  onClick={() => handleStatusChange(application.id, 'reviewing')}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-lg text-sm"
                >
                  📋 Review
                </Button>
                <Button
                  onClick={() => handleStatusChange(application.id, 'approved')}
                  className="bg-green-600 hover:bg-green-700 text-white font-semibold px-4 py-2 rounded-lg text-sm"
                >
                  ✓ Approve
                </Button>
                <Button
                  onClick={() => handleStatusChange(application.id, 'rejected')}
                  className="bg-red-600 hover:bg-red-700 text-white font-semibold px-4 py-2 rounded-lg text-sm"
                >
                  ✗ Reject
                </Button>
              </>
            )}
            {application.status === 'approved' && (
              <Button
                onClick={() => navigate(`/contract/new/type-parties?propertyId=${application.propertyId}&tenantId=${application.id}`)}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-2 rounded-lg"
              >
                Create Contract →
              </Button>
            )}
            <Button
              onClick={() => navigate('/dashboard/chat')}
              className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold px-4 py-2 rounded-lg text-sm"
            >
              💬 Chat
            </Button>
          </div>
        </div>
      </Card>
    );
  };

  const statusCounts = {
    all: applications.length,
    pending: applications.filter(a => a.status === 'pending').length,
    reviewing: applications.filter(a => a.status === 'reviewing').length,
    approved: applications.filter(a => a.status === 'approved').length,
    rejected: applications.filter(a => a.status === 'rejected').length
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Tenant Applications</h1>
          <p className="text-gray-600 mt-1">Review and manage applications for your properties</p>
        </div>

        {/* Filter Tabs */}
        <div className="mb-6 flex flex-wrap gap-2">
          {[
            { key: 'all', label: 'All Applications', count: statusCounts.all },
            { key: 'pending', label: 'Pending', count: statusCounts.pending },
            { key: 'reviewing', label: 'Reviewing', count: statusCounts.reviewing },
            { key: 'approved', label: 'Approved', count: statusCounts.approved },
            { key: 'rejected', label: 'Rejected', count: statusCounts.rejected }
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setFilter(tab.key)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                filter === tab.key
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border-2 border-gray-200'
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </div>

        {/* AI Insight */}
        {filter === 'pending' && statusCounts.pending > 0 && (
          <Card className="p-4 mb-6 bg-gradient-to-r from-purple-50 to-blue-50 border-l-4 border-purple-500">
            <div className="flex items-start gap-3">
              <span className="text-2xl">🤖</span>
              <div>
                <p className="font-semibold text-purple-900">AI Recommendation</p>
                <p className="text-sm text-purple-800 mt-1">
                  Based on LLHARScore and financial ratios, <strong>Sarah Johnson</strong> is the strongest candidate 
                  for the Luxury Penthouse. Her income-to-rent ratio of 55.6% and complete documentation make her a low-risk tenant.
                </p>
              </div>
            </div>
          </Card>
        )}

        {/* Applications List */}
        <div className="space-y-6">
          {filteredApplications.length === 0 ? (
            <Card className="p-12 text-center">
              <div className="text-6xl mb-4">📋</div>
              <h3 className="text-xl font-bold text-gray-700 mb-2">No Applications Found</h3>
              <p className="text-gray-500">
                {filter === 'all'
                  ? 'You don\'t have any applications yet.'
                  : `No applications with status: ${filter}`}
              </p>
            </Card>
          ) : (
            filteredApplications.map(application => (
              <ApplicationCard key={application.id} application={application} />
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default TenantApplications;
