import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

const PropertyListingStep5 = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [propertyData, setPropertyData] = useState(null);
  const [llharScore, setLLHARScore] = useState(null);
  const [priceSuggestion, setPriceSuggestion] = useState(null);

  useEffect(() => {
    const draft = sessionStorage.getItem('propertyDraft');
    if (!draft) {
      navigate('/property/new/details');
      return;
    }

    const data = JSON.parse(draft);
    setPropertyData(data);

    // Simulate AI scoring and price analysis
    setTimeout(() => {
      setLLHARScore({
        overall: 88,
        breakdown: {
          location: 92,
          condition: 85,
          marketDemand: 87,
          documentation: 90
        }
      });
      
      setPriceSuggestion({
        recommended: data.price || 1200,
        range: {
          min: (data.price || 1200) * 0.9,
          max: (data.price || 1200) * 1.1
        },
        insights: [
          'Your price is competitive for the area',
          'Similar properties rent 5% lower on average',
          'High demand in this neighborhood'
        ]
      });
    }, 1500);
  }, [navigate]);

  const handlePublish = async () => {
    if (!termsAccepted) {
      alert('Please accept the terms and conditions');
      return;
    }

    setPublishing(true);
    
    // Simulate publishing
    setTimeout(() => {
      // Clear the draft
      sessionStorage.removeItem('propertyDraft');
      setPublishing(false);
      
      // Show success and redirect
      alert('Property published successfully! 🎉');
      navigate('/dashboard/owner');
    }, 2000);
  };

  const handleSaveDraft = () => {
    alert('Draft saved! You can continue editing later.');
    navigate('/dashboard/owner');
  };

  if (!propertyData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">⏳</div>
          <p className="text-gray-600">Loading your property...</p>
        </div>
      </div>
    );
  }

  const fullAddress = propertyData.location
    ? `${propertyData.location.street} ${propertyData.location.number}, ${propertyData.location.neighborhood}, ${propertyData.location.city}`
    : 'Address not provided';

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <p className="font-semibold text-blue-800">Step 5 of 5: Review & Publish</p>
            <p className="text-sm text-gray-500">100% Complete</p>
          </div>
          <div className="bg-gray-200 rounded-full h-2">
            <div className="bg-blue-600 h-2 rounded-full transition-all" style={{ width: '100%' }}></div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="p-8">
              <h1 className="text-3xl font-bold mb-6">Review Your Listing</h1>

              {/* Basic Details */}
              <div className="mb-6">
                <div className="flex justify-between items-start mb-4">
                  <h2 className="text-xl font-bold text-gray-900">Basic Details</h2>
                  <Button
                    onClick={() => navigate('/property/new/details')}
                    className="text-sm text-blue-600 hover:text-blue-800 font-semibold"
                  >
                    Edit
                  </Button>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Title:</span>
                    <span className="font-semibold">{propertyData.title}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Type:</span>
                    <span className="font-semibold">{propertyData.propertyType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Listing Type:</span>
                    <span className="font-semibold">For {propertyData.listingType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Bedrooms:</span>
                    <span className="font-semibold">{propertyData.rooms}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Bathrooms:</span>
                    <span className="font-semibold">{propertyData.bathrooms}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Size:</span>
                    <span className="font-semibold">{propertyData.size} m²</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Price:</span>
                    <span className="font-semibold text-lg text-blue-600">
                      €{propertyData.price?.toLocaleString()}/{propertyData.listingType === 'Rent' ? 'month' : 'sale'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Location */}
              <div className="mb-6">
                <div className="flex justify-between items-start mb-4">
                  <h2 className="text-xl font-bold text-gray-900">Location</h2>
                  <Button
                    onClick={() => navigate('/property/new/location')}
                    className="text-sm text-blue-600 hover:text-blue-800 font-semibold"
                  >
                    Edit
                  </Button>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <p className="font-semibold">{fullAddress}</p>
                  {propertyData.location && (
                    <p className="text-sm text-gray-600 mt-1">
                      Postal Code: {propertyData.location.postalCode}
                    </p>
                  )}
                </div>
              </div>

              {/* Features */}
              <div className="mb-6">
                <div className="flex justify-between items-start mb-4">
                  <h2 className="text-xl font-bold text-gray-900">Features & Description</h2>
                  <Button
                    onClick={() => navigate('/property/new/features')}
                    className="text-sm text-blue-600 hover:text-blue-800 font-semibold"
                  >
                    Edit
                  </Button>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  {propertyData.features?.description && (
                    <p className="text-gray-700 mb-4">{propertyData.features.description}</p>
                  )}
                  <div className="flex flex-wrap gap-2">
                    {propertyData.features?.amenities && 
                      Object.entries(propertyData.features.amenities)
                        .filter(([key, value]) => value)
                        .map(([key]) => (
                          <span key={key} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
                            {key.replace(/([A-Z])/g, ' $1').trim()}
                          </span>
                        ))
                    }
                  </div>
                </div>
              </div>

              {/* Documents */}
              <div className="mb-6">
                <div className="flex justify-between items-start mb-4">
                  <h2 className="text-xl font-bold text-gray-900">Documents</h2>
                  <Button
                    onClick={() => navigate('/property/new/documents')}
                    className="text-sm text-blue-600 hover:text-blue-800 font-semibold"
                  >
                    Edit
                  </Button>
                </div>
                <div className="bg-gray-50 p-4 rounded-lg">
                  {propertyData.documents?.map(doc => (
                    <div key={doc.id} className="flex items-center justify-between py-2">
                      <span className="text-gray-700">{doc.title}</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                        doc.status === 'verified' ? 'bg-green-100 text-green-700' :
                        doc.status === 'processing' ? 'bg-yellow-100 text-yellow-700' :
                        'bg-gray-100 text-gray-700'
                      }`}>
                        {doc.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* LLHARScore */}
            {llharScore && (
              <Card className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 text-center">
                <h3 className="font-bold text-xl mb-2">Predicted LLHARScore™</h3>
                <div className="my-4">
                  <p className="text-6xl font-bold text-blue-600">{llharScore.overall}</p>
                  <p className="text-sm text-gray-600 mt-2">Vendibility Score</p>
                </div>
                <div className="mt-4 pt-4 border-t border-blue-200">
                  <div className="space-y-2 text-left text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-700">Location</span>
                      <span className="font-semibold">{llharScore.breakdown.location}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Condition</span>
                      <span className="font-semibold">{llharScore.breakdown.condition}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Market Demand</span>
                      <span className="font-semibold">{llharScore.breakdown.marketDemand}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-700">Documentation</span>
                      <span className="font-semibold">{llharScore.breakdown.documentation}</span>
                    </div>
                  </div>
                </div>
              </Card>
            )}

            {/* Price Suggestion */}
            {priceSuggestion && (
              <Card className="p-6">
                <h3 className="font-bold text-xl mb-4">AI Price Analysis</h3>
                <div className="mb-4">
                  <p className="text-sm text-gray-600 mb-1">Your Price</p>
                  <p className="text-3xl font-bold text-blue-600">
                    €{priceSuggestion.recommended.toLocaleString()}
                  </p>
                </div>
                <div className="mb-4">
                  <p className="text-sm text-gray-600 mb-1">Market Range</p>
                  <p className="font-semibold">
                    €{Math.round(priceSuggestion.range.min).toLocaleString()} - €{Math.round(priceSuggestion.range.max).toLocaleString()}
                  </p>
                </div>
                <div className="space-y-2">
                  {priceSuggestion.insights.map((insight, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <span className="text-green-500 mt-1">✓</span>
                      <p className="text-sm text-gray-700">{insight}</p>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {/* Terms & Publish */}
            <Card className="p-6">
              <h3 className="font-bold text-xl mb-4">Ready to Publish?</h3>
              
              <div className="mb-4">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={termsAccepted}
                    onChange={(e) => setTermsAccepted(e.target.checked)}
                    className="mt-1 h-5 w-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">
                    I agree to the <a href="/terms" className="text-blue-600 underline font-semibold">Listing Terms & Conditions</a> and confirm that all information provided is accurate.
                  </span>
                </label>
              </div>

              <Button
                onClick={handlePublish}
                disabled={!termsAccepted || publishing}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-lg text-lg disabled:bg-gray-400 mb-3"
              >
                {publishing ? '🚀 Publishing...' : '🚀 Publish Listing'}
              </Button>

              <Button
                onClick={handleSaveDraft}
                className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-3 rounded-lg"
              >
                💾 Save as Draft
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyListingStep5;
