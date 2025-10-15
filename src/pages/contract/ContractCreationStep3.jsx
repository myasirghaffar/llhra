import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

const ContractCreationStep3 = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [contractData, setContractData] = useState(null);
  const [pdfGenerating, setPdfGenerating] = useState(true);

  useEffect(() => {
    const draft = sessionStorage.getItem('contractDraft');
    if (!draft) {
      navigate('/contract/new/type-parties');
      return;
    }

    const data = JSON.parse(draft);
    setContractData(data);

    // Simulate PDF generation
    setTimeout(() => {
      setPdfGenerating(false);
    }, 2000);
  }, [navigate]);

  const handleSendForReview = async () => {
    setLoading(true);
    setTimeout(() => {
      alert('Contract sent for tenant review! They will receive a notification to review and sign.');
      sessionStorage.removeItem('contractDraft');
      navigate('/dashboard/contracts');
    }, 1500);
  };

  const handleSendForSignature = async () => {
    setLoading(true);
    setTimeout(() => {
      alert('Contract sent for signature! Both parties will receive e-signature requests.');
      sessionStorage.removeItem('contractDraft');
      navigate('/dashboard/contracts');
    }, 1500);
  };

  if (!contractData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">⏳</div>
          <p className="text-gray-600">Loading contract...</p>
        </div>
      </div>
    );
  }

  const selectedTenant = contractData.selectedTenant || 'Selected Tenant';

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <p className="font-semibold text-blue-800">Step 3 of 4: Review & Send</p>
            <p className="text-sm text-gray-500">75% Complete</p>
          </div>
          <div className="bg-gray-200 rounded-full h-2">
            <div className="bg-blue-600 h-2 rounded-full transition-all" style={{ width: '75%' }}></div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Main Content - PDF Preview */}
          <div className="lg:col-span-3">
            <Card className="p-8">
              <h1 className="text-3xl font-bold mb-6">Review Your Contract</h1>

              {pdfGenerating ? (
                <div className="bg-gray-100 rounded-lg p-12 text-center min-h-[600px] flex flex-col items-center justify-center">
                  <div className="text-6xl mb-4 animate-pulse">📄</div>
                  <p className="text-xl font-semibold text-gray-700 mb-2">Generating Contract...</p>
                  <p className="text-gray-500">Our AI is preparing your professional contract document</p>
                  <div className="mt-6 w-64 bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full animate-pulse" style={{ width: '70%' }}></div>
                  </div>
                </div>
              ) : (
                <div className="bg-white border-2 border-gray-300 rounded-lg p-8 min-h-[600px]">
                  {/* Contract Document Preview */}
                  <div className="space-y-6">
                    <div className="text-center pb-6 border-b-2">
                      <h2 className="text-2xl font-bold text-gray-900">RENTAL AGREEMENT</h2>
                      <p className="text-sm text-gray-600 mt-2">Contract Type: {contractData.contractType}</p>
                    </div>

                    {/* Parties */}
                    <div>
                      <h3 className="font-bold text-lg mb-3">Parties</h3>
                      <div className="bg-gray-50 p-4 rounded">
                        <p className="mb-2">
                          <span className="font-semibold">Landlord (Owner):</span> Demo Owner
                        </p>
                        <p>
                          <span className="font-semibold">Tenant:</span> {selectedTenant}
                        </p>
                      </div>
                    </div>

                    {/* Property */}
                    <div>
                      <h3 className="font-bold text-lg mb-3">Property</h3>
                      <div className="bg-gray-50 p-4 rounded">
                        <p className="font-semibold">{contractData.property.title}</p>
                        <p className="text-sm text-gray-600">{contractData.property.address}</p>
                      </div>
                    </div>

                    {/* Terms */}
                    {contractData.terms && (
                      <>
                        <div>
                          <h3 className="font-bold text-lg mb-3">Financial Terms</h3>
                          <div className="bg-gray-50 p-4 rounded space-y-2">
                            <p><span className="font-semibold">Monthly Rent:</span> €{contractData.terms.rentalAmount}</p>
                            <p><span className="font-semibold">Security Deposit:</span> €{contractData.terms.depositAmount}</p>
                            <p><span className="font-semibold">Payment Due:</span> Day {contractData.terms.paymentDay} of each month</p>
                          </div>
                        </div>

                        <div>
                          <h3 className="font-bold text-lg mb-3">Duration</h3>
                          <div className="bg-gray-50 p-4 rounded">
                            <p><span className="font-semibold">Start Date:</span> {contractData.terms.startDate}</p>
                            <p><span className="font-semibold">End Date:</span> {contractData.terms.endDate}</p>
                          </div>
                        </div>

                        <div>
                          <h3 className="font-bold text-lg mb-3">Standard Clauses</h3>
                          <div className="bg-gray-50 p-4 rounded">
                            <ul className="space-y-1">
                              {Object.entries(contractData.terms.standardClauses).map(([key, value]) => (
                                <li key={key} className="flex items-center gap-2 text-sm">
                                  <span className={value ? 'text-green-600' : 'text-red-600'}>
                                    {value ? '✓' : '✗'}
                                  </span>
                                  <span>{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        {contractData.terms.customClauses && (
                          <div>
                            <h3 className="font-bold text-lg mb-3">Additional Terms</h3>
                            <div className="bg-gray-50 p-4 rounded">
                              <p className="text-sm text-gray-700 whitespace-pre-line">
                                {contractData.terms.customClauses}
                              </p>
                            </div>
                          </div>
                        )}
                      </>
                    )}

                    {/* Signature Section */}
                    <div className="pt-6 border-t-2">
                      <div className="grid grid-cols-2 gap-8">
                        <div>
                          <p className="font-semibold mb-4">Landlord Signature</p>
                          <div className="border-2 border-dashed border-gray-300 h-24 rounded flex items-center justify-center">
                            <p className="text-gray-400">Digital signature required</p>
                          </div>
                        </div>
                        <div>
                          <p className="font-semibold mb-4">Tenant Signature</p>
                          <div className="border-2 border-dashed border-gray-300 h-24 rounded flex items-center justify-center">
                            <p className="text-gray-400">Digital signature required</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </Card>
          </div>

          {/* Sidebar - Actions */}
          <div className="space-y-4">
            <Card className="p-6">
              <h3 className="font-bold text-xl mb-4">Next Steps</h3>
              
              <div className="space-y-3">
                <Button
                  onClick={() => navigate('/contract/new/terms')}
                  className="w-full bg-white border-2 border-gray-300 hover:border-blue-500 text-gray-800 font-semibold py-3 rounded-lg"
                >
                  ✏️ Edit Terms
                </Button>
                
                <Button
                  onClick={handleSendForReview}
                  disabled={loading || pdfGenerating}
                  className="w-full bg-yellow-600 hover:bg-yellow-700 text-white font-semibold py-3 rounded-lg disabled:bg-gray-400"
                >
                  📧 Send for Review
                </Button>
                
                <Button
                  onClick={handleSendForSignature}
                  disabled={loading || pdfGenerating}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg disabled:bg-gray-400"
                >
                  ✍️ Send for Signature
                </Button>
              </div>

              <div className="mt-6 p-3 bg-blue-50 rounded-lg">
                <p className="text-xs text-blue-800">
                  <span className="font-semibold">Send for Review:</span> Share draft with tenant for collaborative editing
                </p>
                <p className="text-xs text-blue-800 mt-2">
                  <span className="font-semibold">Send for Signature:</span> Lock contract and request e-signatures
                </p>
              </div>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-green-50 to-green-100">
              <h3 className="font-bold text-lg mb-3 text-green-900">Contract Features</h3>
              <ul className="space-y-2 text-sm text-green-800">
                <li className="flex items-start gap-2">
                  <span>✓</span>
                  <span>Legally binding e-signature</span>
                </li>
                <li className="flex items-start gap-2">
                  <span>✓</span>
                  <span>Blockchain-verified timestamp</span>
                </li>
                <li className="flex items-start gap-2">
                  <span>✓</span>
                  <span>Automated payment schedules</span>
                </li>
                <li className="flex items-start gap-2">
                  <span>✓</span>
                  <span>Built-in compliance checks</span>
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContractCreationStep3;
