import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

const PropertyComparison = () => {
  const navigate = useNavigate();
  const [selectedProperties, setSelectedProperties] = useState([1, 2, 3]);

  const properties = [
    {
      id: 1,
      title: 'Modern Apartment in Eixample',
      address: 'Carrer de Valencia, 123',
      price: 1200,
      size: 85,
      rooms: 3,
      bathrooms: 2,
      llharScore: 92,
      views: 856,
      inquiries: 34,
      daysOnMarket: 8,
      energyRating: 'B',
      buildingYear: 1920,
      features: ['Balcony', 'Elevator', 'Furnished', 'AC', 'Heating'],
      imageUrl: 'https://placehold.co/300x200/4A90E2/FFFFFF?text=Eixample'
    },
    {
      id: 2,
      title: 'Bright Studio in Gràcia',
      address: 'Carrer de Torrent, 45',
      price: 850,
      size: 45,
      rooms: 1,
      bathrooms: 1,
      llharScore: 88,
      views: 645,
      inquiries: 28,
      daysOnMarket: 12,
      energyRating: 'C',
      buildingYear: 1950,
      features: ['Balcony', 'Furnished', 'Heating'],
      imageUrl: 'https://placehold.co/300x200/50E3C2/FFFFFF?text=Gracia'
    },
    {
      id: 3,
      title: 'Luxury Penthouse in Diagonal',
      address: 'Avinguda Diagonal, 500',
      price: 2500,
      size: 150,
      rooms: 4,
      bathrooms: 3,
      llharScore: 95,
      views: 1234,
      inquiries: 67,
      daysOnMarket: 5,
      energyRating: 'A',
      buildingYear: 2015,
      features: ['Terrace', 'Elevator', 'Furnished', 'AC', 'Heating', 'Parking', 'Pool'],
      imageUrl: 'https://placehold.co/300x200/F5A623/FFFFFF?text=Diagonal'
    },
    {
      id: 4,
      title: 'Cozy Flat in Gothic Quarter',
      address: 'Carrer del Bisbe, 7',
      price: 950,
      size: 60,
      rooms: 2,
      bathrooms: 1,
      llharScore: 78,
      views: 432,
      inquiries: 19,
      daysOnMarket: 18,
      energyRating: 'D',
      buildingYear: 1850,
      features: ['Balcony', 'Heating'],
      imageUrl: 'https://placehold.co/300x200/BD10E0/FFFFFF?text=Gothic'
    },
    {
      id: 5,
      title: 'Seaside Apartment in Barceloneta',
      address: 'Passeig Marítim, 12',
      price: 1100,
      size: 70,
      rooms: 2,
      bathrooms: 1,
      llharScore: 82,
      views: 375,
      inquiries: 12,
      daysOnMarket: 25,
      energyRating: 'C',
      buildingYear: 1980,
      features: ['Balcony', 'AC', 'Heating'],
      imageUrl: 'https://placehold.co/300x200/7ED321/FFFFFF?text=Barceloneta'
    }
  ];

  const comparedProperties = properties.filter(p => selectedProperties.includes(p.id));
  
  const metrics = [
    { key: 'price', label: 'Monthly Rent', format: (v) => `€${v}`, best: 'highest' },
    { key: 'size', label: 'Size (m²)', format: (v) => v, best: 'highest' },
    { key: 'rooms', label: 'Bedrooms', format: (v) => v, best: 'highest' },
    { key: 'bathrooms', label: 'Bathrooms', format: (v) => v, best: 'highest' },
    { key: 'llharScore', label: 'LLHARScore™', format: (v) => v, best: 'highest' },
    { key: 'views', label: 'Total Views', format: (v) => v.toLocaleString(), best: 'highest' },
    { key: 'inquiries', label: 'Inquiries', format: (v) => v, best: 'highest' },
    { key: 'daysOnMarket', label: 'Days on Market', format: (v) => v, best: 'lowest' },
    { key: 'energyRating', label: 'Energy Rating', format: (v) => v, best: 'none' },
    { key: 'buildingYear', label: 'Building Year', format: (v) => v, best: 'highest' }
  ];

  const getBestValue = (metricKey, best) => {
    if (best === 'none') return null;
    const values = comparedProperties.map(p => p[metricKey]);
    return best === 'highest' ? Math.max(...values) : Math.min(...values);
  };

  const isBestValue = (value, metricKey, best) => {
    const bestValue = getBestValue(metricKey, best);
    return bestValue !== null && value === bestValue;
  };

  const aiRecommendations = [
    {
      id: 1,
      property: 'Seaside Apartment in Barceloneta',
      issue: 'Low Engagement',
      suggestion: 'Your Barceloneta property has 50% fewer inquiries than similar listings. Consider updating photos and highlighting beach proximity.',
      impact: 'Could increase inquiries by 40%'
    },
    {
      id: 2,
      property: 'Luxury Penthouse in Diagonal',
      issue: 'Premium Positioning',
      suggestion: 'Your penthouse is performing excellently. Consider raising rent by 8% based on high demand and superior LLHARScore.',
      impact: 'Potential +€200/month'
    },
    {
      id: 3,
      property: 'Cozy Flat in Gothic Quarter',
      issue: 'Energy Efficiency',
      suggestion: 'Upgrading to energy rating C could increase your LLHARScore by 8 points and justify a 5% rent increase.',
      impact: 'ROI in 18 months'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Property Comparison</h1>
          <p className="text-gray-600 mt-1">Compare your properties side-by-side to identify optimization opportunities</p>
        </div>

        {/* Property Selector */}
        <Card className="p-6 mb-8">
          <h3 className="font-bold text-lg mb-4">Select Properties to Compare (Max 3)</h3>
          <div className="flex flex-wrap gap-3">
            {properties.map(property => (
              <button
                key={property.id}
                onClick={() => {
                  if (selectedProperties.includes(property.id)) {
                    setSelectedProperties(prev => prev.filter(id => id !== property.id));
                  } else if (selectedProperties.length < 3) {
                    setSelectedProperties(prev => [...prev, property.id]);
                  }
                }}
                disabled={!selectedProperties.includes(property.id) && selectedProperties.length >= 3}
                className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                  selectedProperties.includes(property.id)
                    ? 'bg-blue-600 text-white'
                    : 'bg-white border-2 border-gray-300 text-gray-700 hover:border-blue-400 disabled:opacity-50'
                }`}
              >
                {property.title}
              </button>
            ))}
          </div>
        </Card>

        {/* Comparison Table */}
        <Card className="p-6 mb-8 overflow-x-auto">
          <h3 className="font-bold text-xl mb-6">Side-by-Side Comparison</h3>
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b-2 border-gray-300">
                <th className="px-4 py-4 text-left font-bold text-gray-700 w-48">Metric</th>
                {comparedProperties.map(property => (
                  <th key={property.id} className="px-4 py-4 text-center">
                    <div className="mb-2">
                      <img 
                        src={property.imageUrl} 
                        alt={property.title} 
                        className="w-full h-32 object-cover rounded-lg mb-2"
                      />
                    </div>
                    <p className="font-bold text-sm">{property.title}</p>
                    <p className="text-xs text-gray-500">{property.address}</p>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {metrics.map((metric, idx) => (
                <tr key={metric.key} className={idx % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                  <td className="px-4 py-3 font-semibold text-gray-700">{metric.label}</td>
                  {comparedProperties.map(property => {
                    const value = property[metric.key];
                    const isBest = isBestValue(value, metric.key, metric.best);
                    return (
                      <td 
                        key={property.id} 
                        className={`px-4 py-3 text-center font-semibold ${
                          isBest ? 'bg-green-100 text-green-700' : ''
                        }`}
                      >
                        {metric.format(value)}
                        {isBest && <span className="ml-2">🏆</span>}
                      </td>
                    );
                  })}
                </tr>
              ))}
              <tr className="bg-white">
                <td className="px-4 py-3 font-semibold text-gray-700">Features</td>
                {comparedProperties.map(property => (
                  <td key={property.id} className="px-4 py-3">
                    <div className="flex flex-wrap gap-1 justify-center">
                      {property.features.map((feature, idx) => (
                        <span key={idx} className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-semibold">
                          {feature}
                        </span>
                      ))}
                    </div>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </Card>

        {/* AI Recommendations */}
        <div>
          <h2 className="text-2xl font-bold mb-4 flex items-center">
            <span className="mr-2">🤖</span>
            AI Optimization Recommendations
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {aiRecommendations.map(rec => (
              <Card key={rec.id} className="p-6 border-l-4 border-purple-500 bg-gradient-to-br from-purple-50 to-blue-50">
                <div className="mb-4">
                  <h3 className="font-bold text-lg text-purple-900 mb-2">{rec.property}</h3>
                  <div className="mb-3">
                    <span className="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-xs font-bold">
                      {rec.issue}
                    </span>
                  </div>
                  <p className="text-sm text-gray-700 mb-3">{rec.suggestion}</p>
                  <div className="p-2 bg-green-50 rounded border border-green-200">
                    <p className="text-sm font-semibold text-green-700">
                      💰 {rec.impact}
                    </p>
                  </div>
                </div>
                <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2 rounded-lg">
                  Apply Recommendation →
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyComparison;
