import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

const ContractCreationStep1 = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const propertyId = searchParams.get('propertyId');
  const tenantId = searchParams.get('tenantId');

  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    contractType: 'Rental Agreement',
    selectedTenant: tenantId || '',
    propertyId: propertyId || ''
  });

  const [property, setProperty] = useState({
    id: propertyId,
    title: 'Modern Apartment in Eixample',
    address: 'Carrer de Valencia, 123, Barcelona',
    rent: 1200
  });

  const [applicants, setApplicants] = useState([
    {
      id: 'tenant-1',
      name: 'Sarah Johnson',
      email: 'sarah.johnson@email.com',
      llharScore: 92,
      status: 'Approved',
      monthlyIncome: 4500
    },
    {
      id: 'tenant-2',
      name: 'Michael Chen',
      email: 'michael.chen@email.com',
      llharScore: 85,
      status: 'Pending Review',
      monthlyIncome: 2800
    },
    {
      id: 'tenant-3',
      name: 'David Martinez',
      email: 'david.martinez@email.com',
      llharScore: 95,
      status: 'Approved',
      monthlyIncome: 5000
    }
  ]);

  useEffect(() => {
    if (!propertyId) {
      alert('Please select a property first');
      navigate('/dashboard/owner');
    }
  }, [propertyId, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.selectedTenant) {
      alert('Please select a tenant');
      return;
    }

    setLoading(true);

    setTimeout(() => {
      // Create contract draft
      const contractDraft = {
        id: 'contract-' + Date.now(),
        ...formData,
        property,
        createdAt: new Date().toISOString()
      };
      
      sessionStorage.setItem('contractDraft', JSON.stringify(contractDraft));
      setLoading(false);
      navigate('/contract/new/terms');
    }, 1000);
  };

  const selectedTenantData = applicants.find(a => a.id === formData.selectedTenant);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <p className="font-semibold text-blue-800">Step 1 of 4: Select Type & Parties</p>
            <p className="text-sm text-gray-500">25% Complete</p>
          </div>
          <div className="bg-gray-200 rounded-full h-2">
            <div className="bg-blue-600 h-2 rounded-full transition-all" style={{ width: '25%' }}></div>
          </div>
        </div>

        <Card className="p-8">
          <h1 className="text-3xl font-bold mb-2">Create New Contract</h1>
          <p className="text-gray-600 mb-8">Define the contract type and select the tenant</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Property Display */}
            <div className="p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg border-2 border-blue-200">
              <p className="text-sm text-blue-700 font-semibold mb-1">Contract For Property:</p>
              <p className="font-bold text-xl text-blue-900">{property.title}</p>
              <p className="text-sm text-blue-700">{property.address}</p>
              <p className="text-sm text-blue-600 mt-2">Monthly Rent: €{property.rent}</p>
            </div>

            {/* Contract Type */}
            <div>
              <label className="block font-bold text-gray-700 mb-3">Contract Type</label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  { value: 'Rental Agreement', label: 'Rental Agreement', icon: '🏠', description: 'Standard long-term rental contract' },
                  { value: 'Reservation Contract', label: 'Reservation Contract', icon: '📝', description: 'Reserve property before rental' }
                ].map(type => (
                  <button
                    key={type.value}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, contractType: type.value }))}
                    className={`p-4 rounded-lg border-2 text-left transition-all ${
                      formData.contractType === type.value
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400'
                    }`}
                  >
                    <div className="text-2xl mb-2">{type.icon}</div>
                    <div className="font-bold mb-1">{type.label}</div>
                    <div className={`text-xs ${formData.contractType === type.value ? 'text-blue-100' : 'text-gray-500'}`}>
                      {type.description}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Select Tenant */}
            <div>
              <label className="block font-bold text-gray-700 mb-3">Select Applicant / Tenant</label>
              <div className="space-y-3">
                {applicants.map(applicant => (
                  <div
                    key={applicant.id}
                    onClick={() => setFormData(prev => ({ ...prev, selectedTenant: applicant.id }))}
                    className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                      formData.selectedTenant === applicant.id
                        ? 'bg-blue-50 border-blue-600'
                        : 'bg-white border-gray-300 hover:border-blue-400'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <p className="font-bold text-lg">{applicant.name}</p>
                          <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                            applicant.status === 'Approved' 
                              ? 'bg-green-100 text-green-700' 
                              : 'bg-yellow-100 text-yellow-700'
                          }`}>
                            {applicant.status}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600">{applicant.email}</p>
                        <p className="text-sm text-gray-600 mt-1">
                          Monthly Income: <span className="font-semibold">€{applicant.monthlyIncome.toLocaleString()}</span>
                        </p>
                      </div>
                      <div className="text-center">
                        <div className={`inline-flex items-center justify-center w-14 h-14 rounded-full ${
                          applicant.llharScore >= 85 ? 'bg-green-100 text-green-600' :
                          applicant.llharScore >= 70 ? 'bg-yellow-100 text-yellow-600' :
                          'bg-red-100 text-red-600'
                        }`}>
                          <span className="text-xl font-bold">{applicant.llharScore}</span>
                        </div>
                        <p className="text-xs text-gray-500 mt-1">LLHARScore™</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Selected Tenant Summary */}
            {selectedTenantData && (
              <div className="p-4 bg-green-50 border-l-4 border-green-500 rounded">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">✓</span>
                  <div>
                    <p className="font-semibold text-green-900">Selected Tenant</p>
                    <p className="text-sm text-green-800 mt-1">
                      You've selected <strong>{selectedTenantData.name}</strong> (LLHARScore: {selectedTenantData.llharScore}) 
                      for a {formData.contractType}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between items-center pt-6 border-t">
              <Button
                type="button"
                onClick={() => navigate('/dashboard/owner')}
                className="px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold rounded-lg"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={loading || !formData.selectedTenant}
                className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg disabled:bg-gray-400"
              >
                {loading ? 'Creating...' : 'Next: Define Terms →'}
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default ContractCreationStep1;
