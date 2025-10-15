import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

const OwnerPropertyDetail = () => {
  const { property_id } = useParams();
  const navigate = useNavigate();

  const [property, setProperty] = useState({
    id: property_id,
    title: 'Modern Apartment in Eixample',
    address: 'Carrer de Valencia, 123, Barcelona',
    status: 'Rented',
    llharScore: 92,
    imageUrl: 'https://placehold.co/800x600/4A90E2/FFFFFF?text=Eixample+Apartment',
    description: 'Beautiful modern apartment in the heart of Eixample. Recently renovated with high-quality finishes, featuring abundant natural light and a spacious balcony overlooking the iconic Barcelona streets.',
    price: 1200,
    deposit: 2400,
    rooms: 3,
    bathrooms: 2,
    size: 85,
    features: {
      balcony: true,
      elevator: true,
      furnished: true,
      airConditioning: true,
      parking: false,
      heating: true
    },
    buildingYear: 1920,
    energyRating: 'B',
    currentTenant: {
      name: 'John Doe',
      email: 'john.doe@example.com',
      llharScore: 88,
      contractStart: '2024-06-01',
      contractEnd: '2025-06-01',
      monthlyRent: 1200
    }
  });

  const [metrics, setMetrics] = useState({
    views: 1204,
    inquiries: 45,
    applications: 12,
    favorited: 78
  });

  const [contracts, setContracts] = useState([
    {
      id: 'contract-1',
      tenantName: 'John Doe',
      status: 'Active',
      startDate: '2024-06-01',
      endDate: '2025-06-01',
      monthlyRent: 1200
    }
  ]);

  const [documents, setDocuments] = useState([
    { id: 1, name: 'Property Deed (Nota Simple)', status: 'Verified', uploadedAt: '2024-01-15' },
    { id: 2, name: 'Energy Certificate', status: 'Verified', uploadedAt: '2024-01-20' },
    { id: 3, name: 'Building Insurance', status: 'Verified', uploadedAt: '2024-02-01' },
    { id: 4, name: 'IBI Tax Receipt', status: 'Verified', uploadedAt: '2024-03-10' }
  ]);

  const [recentActivity, setRecentActivity] = useState([
    { id: 1, type: 'payment', description: 'Rent payment received - €1,200', date: '2024-10-01' },
    { id: 2, type: 'inquiry', description: 'New inquiry from potential tenant', date: '2024-09-28' },
    { id: 3, type: 'document', description: 'Energy certificate renewed', date: '2024-09-15' }
  ]);

  const statusColors = {
    'Active': 'bg-green-100 text-green-700',
    'Rented': 'bg-blue-100 text-blue-700',
    'Available': 'bg-yellow-100 text-yellow-700',
    'Draft': 'bg-gray-100 text-gray-700'
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <Button 
            onClick={() => navigate('/dashboard/owner')}
            className="mb-4 text-blue-600 hover:text-blue-800 font-semibold"
          >
            ← Back to Dashboard
          </Button>
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{property.title}</h1>
              <p className="text-gray-600 mt-1">{property.address}</p>
              <span className={`inline-block mt-2 px-3 py-1 rounded-full text-sm font-semibold ${statusColors[property.status]}`}>
                {property.status}
              </span>
            </div>
            <div className="flex gap-3">
              <Button 
                onClick={() => navigate(`/property/edit/${property_id}`)}
                className="bg-white border-2 border-gray-300 hover:border-blue-500 text-gray-800 font-semibold px-6 py-2"
              >
                ✏️ Edit Listing
              </Button>
              <Button 
                onClick={() => navigate(`/contract/new/type-parties?propertyId=${property_id}`)}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 py-2"
              >
                + Create Contract
              </Button>
            </div>
          </div>
        </div>

        {/* Main Image */}
        <div className="mb-8">
          <img 
            src={property.imageUrl} 
            alt={property.title} 
            className="w-full h-96 object-cover rounded-xl shadow-lg"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Performance Metrics */}
            <Card className="p-6">
              <h2 className="text-2xl font-bold mb-4">Performance Metrics</h2>
              <div className="grid grid-cols-4 gap-4">
                <div className="text-center p-4 bg-blue-50 rounded-lg">
                  <p className="text-gray-600 text-sm">Views</p>
                  <p className="text-3xl font-bold text-blue-600">{metrics.views}</p>
                </div>
                <div className="text-center p-4 bg-green-50 rounded-lg">
                  <p className="text-gray-600 text-sm">Inquiries</p>
                  <p className="text-3xl font-bold text-green-600">{metrics.inquiries}</p>
                </div>
                <div className="text-center p-4 bg-purple-50 rounded-lg">
                  <p className="text-gray-600 text-sm">Applications</p>
                  <p className="text-3xl font-bold text-purple-600">{metrics.applications}</p>
                </div>
                <div className="text-center p-4 bg-yellow-50 rounded-lg">
                  <p className="text-gray-600 text-sm">Favorited</p>
                  <p className="text-3xl font-bold text-yellow-600">{metrics.favorited}</p>
                </div>
              </div>
            </Card>

            {/* Property Details */}
            <Card className="p-6">
              <h2 className="text-2xl font-bold mb-4">Property Details</h2>
              <p className="text-gray-700 mb-6">{property.description}</p>
              
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <p className="text-sm text-gray-500">Monthly Rent</p>
                  <p className="text-xl font-bold">€{property.price.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Deposit</p>
                  <p className="text-xl font-bold">€{property.deposit.toLocaleString()}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Rooms</p>
                  <p className="text-xl font-bold">{property.rooms} bedrooms</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Bathrooms</p>
                  <p className="text-xl font-bold">{property.bathrooms}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Size</p>
                  <p className="text-xl font-bold">{property.size} m²</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Building Year</p>
                  <p className="text-xl font-bold">{property.buildingYear}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500">Energy Rating</p>
                  <p className="text-xl font-bold">{property.energyRating}</p>
                </div>
              </div>

              <div className="mt-6">
                <p className="text-sm text-gray-500 mb-3">Features & Amenities</p>
                <div className="flex flex-wrap gap-2">
                  {Object.entries(property.features).map(([key, value]) => 
                    value && (
                      <span key={key} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </span>
                    )
                  )}
                </div>
              </div>
            </Card>

            {/* Current Tenant */}
            {property.currentTenant && (
              <Card className="p-6">
                <h2 className="text-2xl font-bold mb-4">Current Tenant</h2>
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <p className="font-bold text-lg">{property.currentTenant.name}</p>
                      <p className="text-sm text-gray-600">{property.currentTenant.email}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-500">LLHARScore™</p>
                      <p className="text-2xl font-bold text-blue-600">{property.currentTenant.llharScore}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-4 mt-4">
                    <div>
                      <p className="text-xs text-gray-500">Contract Start</p>
                      <p className="font-semibold">{property.currentTenant.contractStart}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Contract End</p>
                      <p className="font-semibold">{property.currentTenant.contractEnd}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">Monthly Rent</p>
                      <p className="font-semibold">€{property.currentTenant.monthlyRent}</p>
                    </div>
                  </div>
                  <Button 
                    onClick={() => navigate('/dashboard/chat')}
                    className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold"
                  >
                    💬 Contact Tenant
                  </Button>
                </div>
              </Card>
            )}

            {/* Recent Activity */}
            <Card className="p-6">
              <h2 className="text-2xl font-bold mb-4">Recent Activity</h2>
              <div className="space-y-3">
                {recentActivity.map(activity => (
                  <div key={activity.id} className="p-4 bg-gray-50 rounded-lg border-l-4 border-blue-500">
                    <p className="font-semibold text-gray-800">{activity.description}</p>
                    <p className="text-sm text-gray-500 mt-1">{activity.date}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* LLHARScore */}
            <Card className="p-6 text-center bg-gradient-to-br from-blue-50 to-blue-100">
              <h3 className="font-bold text-xl mb-2">LLHARScore™ Inmueble</h3>
              <div className="my-4">
                <p className="text-6xl font-bold text-blue-600">{property.llharScore}</p>
                <p className="text-sm text-gray-600 mt-2">Vendibility Score</p>
              </div>
              <div className="mt-4 pt-4 border-t border-blue-200">
                <div className="space-y-2 text-left">
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Location</span>
                    <span className="font-semibold">95</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Condition</span>
                    <span className="font-semibold">90</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-gray-600">Market Demand</span>
                    <span className="font-semibold">88</span>
                  </div>
                </div>
              </div>
              <Button 
                onClick={() => navigate('/property/improve-score')}
                className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold"
              >
                Improve Score
              </Button>
            </Card>

            {/* Contracts */}
            <Card className="p-6">
              <h3 className="font-bold text-xl mb-4">Contract Management</h3>
              <div className="space-y-3 mb-4">
                {contracts.map(contract => (
                  <div key={contract.id} className="p-3 bg-gray-50 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <p className="font-semibold">{contract.tenantName}</p>
                      <span className="text-xs font-bold px-2 py-1 rounded-full bg-green-100 text-green-700">
                        {contract.status}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500">
                      {contract.startDate} - {contract.endDate}
                    </p>
                  </div>
                ))}
              </div>
              <Button 
                onClick={() => navigate(`/contract/new/type-parties?propertyId=${property_id}`)}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold"
              >
                + Create New Contract
              </Button>
            </Card>

            {/* Documents */}
            <Card className="p-6">
              <h3 className="font-bold text-xl mb-4">Property Documents</h3>
              <div className="space-y-2">
                {documents.map(doc => (
                  <div key={doc.id} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded">
                    <div className="flex items-center gap-2">
                      <span className="text-green-500">✅</span>
                      <div>
                        <p className="text-sm font-semibold">{doc.name}</p>
                        <p className="text-xs text-gray-500">{doc.uploadedAt}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <Button 
                onClick={() => navigate('/dashboard/documents')}
                className="w-full mt-4 bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold"
              >
                Manage Documents
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OwnerPropertyDetail;
