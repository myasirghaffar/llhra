import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const PropertyListingStep3 = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [aiEnhancing, setAiEnhancing] = useState(false);
  const [formData, setFormData] = useState({
    description: '',
    buildingYear: '',
    energyRating: 'B',
    amenities: {
      balcony: false,
      elevator: false,
      furnished: false,
      airConditioning: false,
      heating: false,
      parking: false,
      storage: false,
      terrace: false,
      garden: false,
      pool: false,
      gym: false,
      security: false
    }
  });

  useEffect(() => {
    const draft = sessionStorage.getItem('propertyDraft');
    if (!draft) {
      navigate('/property/new/details');
    }
  }, [navigate]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAmenityChange = (amenity) => {
    setFormData(prev => ({
      ...prev,
      amenities: {
        ...prev.amenities,
        [amenity]: !prev.amenities[amenity]
      }
    }));
  };

  const handleAiEnhance = async () => {
    if (!formData.description.trim()) {
      alert('Please write a description first');
      return;
    }

    setAiEnhancing(true);
    
    // Simulate AI enhancement
    setTimeout(() => {
      const enhanced = `${formData.description}\n\nThis stunning property features modern amenities and is perfectly located in one of the city's most desirable neighborhoods. With excellent transport connections and proximity to local shops, restaurants, and cultural attractions, it offers an exceptional living experience. The property has been meticulously maintained and offers great natural light throughout the day.`;
      setFormData(prev => ({ ...prev, description: enhanced }));
      setAiEnhancing(false);
    }, 2000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      const draft = JSON.parse(sessionStorage.getItem('propertyDraft'));
      sessionStorage.setItem('propertyDraft', JSON.stringify({
        ...draft,
        features: formData
      }));
      setLoading(false);
      navigate('/property/new/documents');
    }, 1000);
  };

  const amenityList = [
    { key: 'balcony', label: 'Balcony', icon: '🪟' },
    { key: 'elevator', label: 'Elevator', icon: '🛗' },
    { key: 'furnished', label: 'Furnished', icon: '🛋️' },
    { key: 'airConditioning', label: 'Air Conditioning', icon: '❄️' },
    { key: 'heating', label: 'Heating', icon: '🔥' },
    { key: 'parking', label: 'Parking', icon: '🚗' },
    { key: 'storage', label: 'Storage Room', icon: '📦' },
    { key: 'terrace', label: 'Terrace', icon: '🌿' },
    { key: 'garden', label: 'Garden', icon: '🌳' },
    { key: 'pool', label: 'Swimming Pool', icon: '🏊' },
    { key: 'gym', label: 'Gym', icon: '💪' },
    { key: 'security', label: '24h Security', icon: '🔒' }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <p className="font-semibold text-blue-800">Step 3 of 5: Features & Description</p>
            <p className="text-sm text-gray-500">60% Complete</p>
          </div>
          <div className="bg-gray-200 rounded-full h-2">
            <div className="bg-blue-600 h-2 rounded-full transition-all" style={{ width: '60%' }}></div>
          </div>
        </div>

        <Card className="p-8">
          <h1 className="text-3xl font-bold mb-2">Make Your Property Stand Out</h1>
          <p className="text-gray-600 mb-8">Highlight what makes your property special</p>

          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Amenities */}
            <div>
              <label className="block font-bold text-gray-700 mb-4">
                Features & Amenities
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {amenityList.map(amenity => (
                  <button
                    key={amenity.key}
                    type="button"
                    onClick={() => handleAmenityChange(amenity.key)}
                    className={`p-4 rounded-lg border-2 font-semibold transition-all ${
                      formData.amenities[amenity.key]
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400'
                    }`}
                  >
                    <div className="text-2xl mb-1">{amenity.icon}</div>
                    <div className="text-sm">{amenity.label}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Building Details */}
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block font-bold text-gray-700 mb-2">Building Year</label>
                <Input
                  type="number"
                  name="buildingYear"
                  value={formData.buildingYear}
                  onChange={handleInputChange}
                  placeholder="e.g., 2010"
                  className="w-full"
                />
              </div>
              <div>
                <label className="block font-bold text-gray-700 mb-2">Energy Certificate Rating</label>
                <select
                  name="energyRating"
                  value={formData.energyRating}
                  onChange={handleInputChange}
                  className="w-full p-3 rounded-lg border-2 border-gray-300 focus:outline-none focus:border-blue-600 bg-white"
                >
                  {['A', 'B', 'C', 'D', 'E', 'F', 'G'].map(rating => (
                    <option key={rating} value={rating}>Rating {rating}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Description with AI Enhance */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="block font-bold text-gray-700">Property Description</label>
                <Button
                  type="button"
                  onClick={handleAiEnhance}
                  disabled={aiEnhancing || !formData.description.trim()}
                  className="text-sm bg-gradient-to-r from-purple-500 to-blue-500 text-white font-semibold px-4 py-2 rounded-lg hover:from-purple-600 hover:to-blue-600 disabled:from-gray-400 disabled:to-gray-400 flex items-center gap-2"
                >
                  <span>✨</span>
                  {aiEnhancing ? 'Enhancing...' : 'AI Enhance Description'}
                </Button>
              </div>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows="8"
                placeholder="Describe your property in detail. Mention the neighborhood, layout, special features, recent renovations, etc."
                className="w-full p-4 rounded-lg border-2 border-gray-300 focus:outline-none focus:border-blue-600 resize-none"
              />
              <p className="text-sm text-gray-500 mt-2">
                💡 Tip: Detailed descriptions get 2x more inquiries. Mention nearby transport, schools, and amenities!
              </p>
            </div>

            {/* AI Suggestion Box */}
            <div className="p-4 bg-gradient-to-r from-purple-50 to-blue-50 border-l-4 border-purple-500 rounded">
              <div className="flex items-start">
                <span className="text-2xl mr-3">🤖</span>
                <div>
                  <p className="font-semibold text-purple-900">AI Writing Assistant</p>
                  <p className="text-sm text-purple-800 mt-1">
                    Our AI can help enhance your description to make it more professional and appealing. 
                    Just write a basic description and click "AI Enhance" to see the magic!
                  </p>
                </div>
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-between items-center pt-6 border-t">
              <Button
                type="button"
                onClick={() => navigate('/property/new/location')}
                className="px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold rounded-lg"
              >
                ← Back
              </Button>
              <Button
                type="submit"
                disabled={loading || !formData.description.trim()}
                className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg disabled:bg-gray-400"
              >
                {loading ? 'Saving...' : 'Next: Documents →'}
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default PropertyListingStep3;
