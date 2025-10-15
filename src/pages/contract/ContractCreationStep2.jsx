import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const ContractCreationStep2 = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [aiSuggestion, setAiSuggestion] = useState(null);
  const [formData, setFormData] = useState({
    rentalAmount: '',
    depositAmount: '',
    startDate: '',
    endDate: '',
    paymentDay: 1,
    standardClauses: {
      petsAllowed: false,
      smokingAllowed: false,
      sublettingAllowed: false,
      minorRepairsTenant: true,
      utilitiesIncluded: false,
      furnitureIncluded: false
    },
    customClauses: ''
  });

  useEffect(() => {
    const draft = sessionStorage.getItem('contractDraft');
    if (!draft) {
      navigate('/contract/new/type-parties');
      return;
    }

    const contractData = JSON.parse(draft);
    
    // Simulate AI suggestion for deposit
    setTimeout(() => {
      const suggestedDeposit = contractData.property.rent * 2;
      setAiSuggestion({
        depositAmount: suggestedDeposit,
        reasoning: `Based on local regulations and market standards, the recommended deposit is 2 months' rent (€${suggestedDeposit}).`
      });
      setFormData(prev => ({
        ...prev,
        rentalAmount: contractData.property.rent,
        depositAmount: suggestedDeposit
      }));
    }, 500);
  }, [navigate]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleClauseChange = (clause) => {
    setFormData(prev => ({
      ...prev,
      standardClauses: {
        ...prev.standardClauses,
        [clause]: !prev.standardClauses[clause]
      }
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      const draft = JSON.parse(sessionStorage.getItem('contractDraft'));
      sessionStorage.setItem('contractDraft', JSON.stringify({
        ...draft,
        terms: formData
      }));
      setLoading(false);
      navigate('/contract/new/review');
    }, 1000);
  };

  const clausesList = [
    { key: 'petsAllowed', label: 'Pets Allowed', icon: '🐕' },
    { key: 'smokingAllowed', label: 'Smoking Allowed', icon: '🚬' },
    { key: 'sublettingAllowed', label: 'Subletting Allowed', icon: '🔄' },
    { key: 'minorRepairsTenant', label: 'Tenant Handles Minor Repairs', icon: '🔧' },
    { key: 'utilitiesIncluded', label: 'Utilities Included in Rent', icon: '💡' },
    { key: 'furnitureIncluded', label: 'Furniture Included', icon: '🛋️' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <p className="font-semibold text-blue-800">Step 2 of 4: Define Contract Terms</p>
            <p className="text-sm text-gray-500">50% Complete</p>
          </div>
          <div className="bg-gray-200 rounded-full h-2">
            <div className="bg-blue-600 h-2 rounded-full transition-all" style={{ width: '50%' }}></div>
          </div>
        </div>

        <Card className="p-8">
          <h1 className="text-3xl font-bold mb-2">Define Contract Terms</h1>
          <p className="text-gray-600 mb-8">Set the financial and legal terms for this rental</p>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Financial Terms */}
            <fieldset className="border-2 border-gray-200 rounded-lg p-6">
              <legend className="font-bold text-xl px-2">Financial Terms</legend>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                <div>
                  <label className="block font-bold text-gray-700 mb-2">Monthly Rent (€) *</label>
                  <Input
                    type="number"
                    name="rentalAmount"
                    value={formData.rentalAmount}
                    onChange={handleInputChange}
                    required
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="block font-bold text-gray-700 mb-2">Security Deposit (€) *</label>
                  <Input
                    type="number"
                    name="depositAmount"
                    value={formData.depositAmount}
                    onChange={handleInputChange}
                    required
                    className="w-full"
                  />
                  {aiSuggestion && (
                    <div className="mt-2 p-2 bg-purple-50 rounded border border-purple-200">
                      <p className="text-xs text-purple-800">
                        <span className="font-semibold">💡 AI Suggestion:</span> €{aiSuggestion.depositAmount}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-4">
                <label className="block font-bold text-gray-700 mb-2">Payment Due Day</label>
                <select
                  name="paymentDay"
                  value={formData.paymentDay}
                  onChange={handleInputChange}
                  className="w-full md:w-1/2 p-3 rounded-lg border-2 border-gray-300 focus:outline-none focus:border-blue-600 bg-white"
                >
                  {Array.from({ length: 28 }, (_, i) => i + 1).map(day => (
                    <option key={day} value={day}>Day {day} of each month</option>
                  ))}
                </select>
              </div>
            </fieldset>

            {/* Contract Duration */}
            <fieldset className="border-2 border-gray-200 rounded-lg p-6">
              <legend className="font-bold text-xl px-2">Contract Duration</legend>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                <div>
                  <label className="block font-bold text-gray-700 mb-2">Start Date *</label>
                  <Input
                    type="date"
                    name="startDate"
                    value={formData.startDate}
                    onChange={handleInputChange}
                    required
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="block font-bold text-gray-700 mb-2">End Date *</label>
                  <Input
                    type="date"
                    name="endDate"
                    value={formData.endDate}
                    onChange={handleInputChange}
                    required
                    className="w-full"
                  />
                </div>
              </div>

              {formData.startDate && formData.endDate && (
                <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-800">
                    <span className="font-semibold">Contract Duration:</span>{' '}
                    {Math.round((new Date(formData.endDate) - new Date(formData.startDate)) / (1000 * 60 * 60 * 24 * 30))} months
                  </p>
                </div>
              )}
            </fieldset>

            {/* Standard Clauses */}
            <fieldset className="border-2 border-gray-200 rounded-lg p-6">
              <legend className="font-bold text-xl px-2">Standard Clauses</legend>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                {clausesList.map(clause => (
                  <label
                    key={clause.key}
                    className={`flex items-center gap-3 p-4 rounded-lg border-2 cursor-pointer transition-all ${
                      formData.standardClauses[clause.key]
                        ? 'bg-blue-50 border-blue-600'
                        : 'bg-white border-gray-300 hover:border-blue-400'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={formData.standardClauses[clause.key]}
                      onChange={() => handleClauseChange(clause.key)}
                      className="h-5 w-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                    />
                    <span className="text-2xl">{clause.icon}</span>
                    <span className="font-semibold text-gray-700">{clause.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            {/* Custom Clauses */}
            <div>
              <label className="block font-bold text-gray-700 mb-2">
                Additional Terms & Conditions (Optional)
              </label>
              <textarea
                name="customClauses"
                value={formData.customClauses}
                onChange={handleInputChange}
                rows="5"
                placeholder="Add any specific terms or conditions for this rental agreement..."
                className="w-full p-4 rounded-lg border-2 border-gray-300 focus:outline-none focus:border-blue-600 resize-none"
              />
              <p className="text-sm text-gray-500 mt-2">
                💡 Tip: Be specific about maintenance responsibilities, notice periods, and renewal terms
              </p>
            </div>

            {/* AI Suggestion Box */}
            {aiSuggestion && (
              <div className="p-4 bg-gradient-to-r from-purple-50 to-blue-50 border-l-4 border-purple-500 rounded">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">🤖</span>
                  <div>
                    <p className="font-semibold text-purple-900">AI Financial Analysis</p>
                    <p className="text-sm text-purple-800 mt-1">{aiSuggestion.reasoning}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between items-center pt-6 border-t">
              <Button
                type="button"
                onClick={() => navigate('/contract/new/type-parties')}
                className="px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold rounded-lg"
              >
                ← Back
              </Button>
              <Button
                type="submit"
                disabled={loading || !formData.rentalAmount || !formData.depositAmount || !formData.startDate || !formData.endDate}
                className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg disabled:bg-gray-400"
              >
                {loading ? 'Saving...' : 'Next: Review →'}
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default ContractCreationStep2;
