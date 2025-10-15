import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

const PropertyListingStep1 = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    propertyType: 'Apartment',
    listingType: 'Rent',
    title: '',
    rooms: 1,
    bathrooms: 1,
    size: '',
    price: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call to create property draft
    setTimeout(() => {
      // Store in sessionStorage for multi-step form
      sessionStorage.setItem('propertyDraft', JSON.stringify({
        ...formData,
        id: 'prop-' + Date.now()
      }));
      setLoading(false);
      navigate('/property/new/location');
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-3xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <p className="font-semibold text-blue-800">Step 1 of 5: Basic Details</p>
            <p className="text-sm text-gray-500">20% Complete</p>
          </div>
          <div className="bg-gray-200 rounded-full h-2">
            <div className="bg-blue-600 h-2 rounded-full" style={{ width: '20%' }}></div>
          </div>
        </div>

        <Card className="p-8">
          <h1 className="text-3xl font-bold mb-2">Let's Start With The Basics</h1>
          <p className="text-gray-600 mb-8">Tell us about your property's fundamental characteristics</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Property Type */}
            <div>
              <label className="block font-bold text-gray-700 mb-3">Property Type</label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {['Apartment', 'House', 'Studio', 'Commercial'].map(type => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, propertyType: type }))}
                    className={`p-4 rounded-lg border-2 font-semibold transition-all ${
                      formData.propertyType === type
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Listing Type */}
            <div>
              <label className="block font-bold text-gray-700 mb-3">I want to...</label>
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, listingType: 'Rent' }))}
                  className={`p-6 rounded-lg border-2 font-semibold transition-all ${
                    formData.listingType === 'Rent'
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400'
                  }`}
                >
                  <div className="text-3xl mb-2">🏠</div>
                  <div>Rent This Property</div>
                </button>
                <button
                  type="button"
                  onClick={() => setFormData(prev => ({ ...prev, listingType: 'Sale' }))}
                  className={`p-6 rounded-lg border-2 font-semibold transition-all ${
                    formData.listingType === 'Sale'
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400'
                  }`}
                >
                  <div className="text-3xl mb-2">💰</div>
                  <div>Sell This Property</div>
                </button>
              </div>
            </div>

            {/* Property Title */}
            <div>
              <label className="block font-bold text-gray-700 mb-2">Property Title</label>
              <Input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                placeholder="e.g., Bright Apartment in City Center"
                required
                className="w-full"
              />
              <p className="text-sm text-gray-500 mt-1">
                Make it catchy! This is the first thing potential tenants will see.
              </p>
            </div>

            {/* Rooms and Bathrooms */}
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block font-bold text-gray-700 mb-2">Bedrooms</label>
                <select
                  name="rooms"
                  value={formData.rooms}
                  onChange={handleInputChange}
                  className="w-full p-3 rounded-lg border-2 border-gray-300 focus:outline-none focus:border-blue-600 bg-white"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(n => (
                    <option key={n} value={n}>{n} {n === 1 ? 'bedroom' : 'bedrooms'}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-bold text-gray-700 mb-2">Bathrooms</label>
                <select
                  name="bathrooms"
                  value={formData.bathrooms}
                  onChange={handleInputChange}
                  className="w-full p-3 rounded-lg border-2 border-gray-300 focus:outline-none focus:border-blue-600 bg-white"
                >
                  {[1, 2, 3, 4, 5].map(n => (
                    <option key={n} value={n}>{n} {n === 1 ? 'bathroom' : 'bathrooms'}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Size and Price */}
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block font-bold text-gray-700 mb-2">Size (m²)</label>
                <Input
                  type="number"
                  name="size"
                  value={formData.size}
                  onChange={handleInputChange}
                  placeholder="85"
                  required
                  className="w-full"
                />
              </div>
              <div>
                <label className="block font-bold text-gray-700 mb-2">
                  {formData.listingType === 'Rent' ? 'Monthly Rent (€)' : 'Sale Price (€)'}
                </label>
                <Input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  placeholder={formData.listingType === 'Rent' ? '1200' : '250000'}
                  required
                  className="w-full"
                />
              </div>
            </div>

            {/* AI Suggestion Box */}
            <div className="p-4 bg-blue-50 border-l-4 border-blue-500 rounded">
              <div className="flex items-start">
                <span className="text-2xl mr-3">💡</span>
                <div>
                  <p className="font-semibold text-blue-900">AI Tip</p>
                  <p className="text-sm text-blue-800 mt-1">
                    Properties with detailed titles get 3x more views. Consider mentioning unique features!
                  </p>
                </div>
              </div>
            </div>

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
                disabled={loading || !formData.title || !formData.size || !formData.price}
                className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg disabled:bg-gray-400"
              >
                {loading ? 'Saving...' : 'Next: Location →'}
              </Button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default PropertyListingStep1;
