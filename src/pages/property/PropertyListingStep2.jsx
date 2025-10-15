import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const PropertyListingStep2 = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    street: '',
    number: '',
    city: '',
    postalCode: '',
    neighborhood: '',
    floor: '',
    door: ''
  });
  const [aiInsight, setAiInsight] = useState('');

  useEffect(() => {
    // Check if we have property draft from step 1
    const draft = sessionStorage.getItem('propertyDraft');
    if (!draft) {
      navigate('/property/new/details');
    }
  }, [navigate]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAddressComplete = () => {
    // Simulate AI insight based on location
    if (formData.city && formData.neighborhood) {
      setAiInsight(`${formData.neighborhood} is a highly sought-after area in ${formData.city}. Properties here typically have 15% higher demand. Average rental prices: €1,100-1,500/month.`);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      // Update property draft
      const draft = JSON.parse(sessionStorage.getItem('propertyDraft'));
      sessionStorage.setItem('propertyDraft', JSON.stringify({
        ...draft,
        location: formData
      }));
      setLoading(false);
      navigate('/property/new/features');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-6xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <p className="font-semibold text-blue-800">Step 2 of 5: Location & Address</p>
            <p className="text-sm text-gray-500">40% Complete</p>
          </div>
          <div className="bg-gray-200 rounded-full h-2">
            <div className="bg-blue-600 h-2 rounded-full transition-all" style={{ width: '40%' }}></div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column: Form */}
          <div>
            <Card className="p-8">
              <h1 className="text-3xl font-bold mb-2">Where Is Your Property?</h1>
              <p className="text-gray-600 mb-8">Precise location helps tenants find you easily</p>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* City */}
                <div>
                  <label className="block font-bold text-gray-700 mb-2">City *</label>
                  <Input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    onBlur={handleAddressComplete}
                    placeholder="Barcelona"
                    required
                    className="w-full"
                  />
                </div>

                {/* Neighborhood */}
                <div>
                  <label className="block font-bold text-gray-700 mb-2">Neighborhood / District *</label>
                  <Input
                    type="text"
                    name="neighborhood"
                    value={formData.neighborhood}
                    onChange={handleInputChange}
                    onBlur={handleAddressComplete}
                    placeholder="Eixample"
                    required
                    className="w-full"
                  />
                </div>

                {/* Street */}
                <div>
                  <label className="block font-bold text-gray-700 mb-2">Street *</label>
                  <Input
                    type="text"
                    name="street"
                    value={formData.street}
                    onChange={handleInputChange}
                    placeholder="Carrer de Valencia"
                    required
                    className="w-full"
                  />
                </div>

                {/* Number, Floor, Door */}
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block font-bold text-gray-700 mb-2">Number *</label>
                    <Input
                      type="text"
                      name="number"
                      value={formData.number}
                      onChange={handleInputChange}
                      placeholder="123"
                      required
                      className="w-full"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-gray-700 mb-2">Floor</label>
                    <Input
                      type="text"
                      name="floor"
                      value={formData.floor}
                      onChange={handleInputChange}
                      placeholder="3rd"
                      className="w-full"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-gray-700 mb-2">Door</label>
                    <Input
                      type="text"
                      name="door"
                      value={formData.door}
                      onChange={handleInputChange}
                      placeholder="2A"
                      className="w-full"
                    />
                  </div>
                </div>

                {/* Postal Code */}
                <div>
                  <label className="block font-bold text-gray-700 mb-2">Postal Code *</label>
                  <Input
                    type="text"
                    name="postalCode"
                    value={formData.postalCode}
                    onChange={handleInputChange}
                    placeholder="08009"
                    required
                    className="w-full"
                  />
                </div>

                {/* AI Insight */}
                {aiInsight && (
                  <div className="p-4 bg-blue-50 border-l-4 border-blue-500 rounded">
                    <div className="flex items-start">
                      <span className="text-2xl mr-3">🎯</span>
                      <div>
                        <p className="font-semibold text-blue-900">AI Location Insight</p>
                        <p className="text-sm text-blue-800 mt-1">{aiInsight}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Navigation Buttons */}
                <div className="flex justify-between items-center pt-6 border-t">
                  <Button
                    type="button"
                    onClick={() => navigate('/property/new/details')}
                    className="px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold rounded-lg"
                  >
                    ← Back
                  </Button>
                  <Button
                    type="submit"
                    disabled={loading || !formData.city || !formData.street || !formData.number || !formData.postalCode}
                    className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg disabled:bg-gray-400"
                  >
                    {loading ? 'Saving...' : 'Next: Features →'}
                  </Button>
                </div>
              </form>
            </Card>
          </div>

          {/* Right Column: Map Placeholder */}
          <div>
            <Card className="p-6 h-full min-h-[600px]">
              <h3 className="font-bold text-xl mb-4">Location Preview</h3>
              <div className="bg-gray-100 rounded-lg h-full flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4">📍</div>
                  <p className="text-gray-600">
                    {formData.city || formData.neighborhood || formData.street 
                      ? `${formData.street || ''} ${formData.number || ''}, ${formData.neighborhood || ''}, ${formData.city || ''}`
                      : 'Enter address to see location on map'}
                  </p>
                  {formData.city && (
                    <div className="mt-6 p-4 bg-white rounded-lg shadow">
                      <p className="text-sm text-gray-500 mb-2">Nearby Amenities</p>
                      <div className="space-y-1 text-sm">
                        <p>🚇 Metro Station - 300m</p>
                        <p>🏪 Supermarket - 150m</p>
                        <p>🏥 Hospital - 1.2km</p>
                        <p>🏫 School - 500m</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyListingStep2;
