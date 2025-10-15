import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

const MyProperties = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('all');

  const [properties, setProperties] = useState([
    {
      id: 1,
      title: 'Modern Apartment in Eixample',
      address: 'Carrer de Valencia, 123, Barcelona',
      status: 'Rented',
      llharScore: 92,
      imageUrl: 'https://placehold.co/100x100/4A90E2/FFFFFF?text=Apt',
      rent: 1200,
      metrics: {
        views: 856,
        inquiries: 34,
        applications: 8,
        favorited: 45
      },
      currentTenant: 'John Doe',
      contractEnd: '2025-06-01'
    },
    {
      id: 2,
      title: 'Bright Studio in Gràcia',
      address: 'Carrer de Torrent, 45, Barcelona',
      status: 'Available',
      llharScore: 88,
      imageUrl: 'https://placehold.co/100x100/50E3C2/FFFFFF?text=Studio',
      rent: 850,
      metrics: {
        views: 645,
        inquiries: 28,
        applications: 5,
        favorited: 32
      },
      currentTenant: null,
      contractEnd: null
    },
    {
      id: 3,
      title: 'Luxury Penthouse in Diagonal',
      address: 'Avinguda Diagonal, 500, Barcelona',
      status: 'Active',
      llharScore: 95,
      imageUrl: 'https://placehold.co/100x100/F5A623/FFFFFF?text=PH',
      rent: 2500,
      metrics: {
        views: 1234,
        inquiries: 67,
        applications: 15,
        favorited: 89
      },
      currentTenant: null,
      contractEnd: null
    },
    {
      id: 4,
      title: 'Cozy Flat in Gothic Quarter',
      address: 'Carrer del Bisbe, 7, Barcelona',
      status: 'Rented',
      llharScore: 78,
      imageUrl: 'https://placehold.co/100x100/BD10E0/FFFFFF?text=Flat',
      rent: 950,
      metrics: {
        views: 432,
        inquiries: 19,
        applications: 4,
        favorited: 21
      },
      currentTenant: 'Maria Garcia',
      contractEnd: '2025-12-31'
    },
    {
      id: 5,
      title: 'Seaside Apartment in Barceloneta',
      address: 'Passeig Marítim, 12, Barcelona',
      status: 'Draft',
      llharScore: 82,
      imageUrl: 'https://placehold.co/100x100/7ED321/FFFFFF?text=Sea',
      rent: 1100,
      metrics: {
        views: 0,
        inquiries: 0,
        applications: 0,
        favorited: 0
      },
      currentTenant: null,
      contractEnd: null
    }
  ]);

  const statusStyles = {
    'Rented': 'bg-blue-100 text-blue-700',
    'Active': 'bg-green-100 text-green-700',
    'Available': 'bg-yellow-100 text-yellow-700',
    'Draft': 'bg-gray-100 text-gray-700',
    'Inactive': 'bg-red-100 text-red-700'
  };

  const filteredProperties = properties.filter(p => {
    if (filter === 'all') return true;
    return p.status.toLowerCase() === filter.toLowerCase();
  });

  const PropertyRow = ({ property }) => (
    <Card className="p-4 hover:shadow-lg transition-shadow cursor-pointer">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
        {/* Property Info */}
        <div className="flex items-center gap-4 md:col-span-2">
          <img 
            src={property.imageUrl} 
            alt={property.title} 
            className="w-20 h-20 rounded-lg object-cover"
          />
          <div>
            <h3 className="font-bold text-lg text-gray-900">{property.title}</h3>
            <p className="text-sm text-gray-600">{property.address}</p>
            <div className="flex items-center gap-2 mt-1">
              <span className={`px-2 py-1 rounded-full text-xs font-bold ${statusStyles[property.status]}`}>
                {property.status}
              </span>
              {property.currentTenant && (
                <span className="text-xs text-gray-500">
                  Tenant: {property.currentTenant}
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-4 gap-2 text-center">
          <div>
            <p className="text-xs text-gray-500">Views</p>
            <p className="font-bold">{property.metrics.views}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Inquiries</p>
            <p className="font-bold">{property.metrics.inquiries}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Apps</p>
            <p className="font-bold">{property.metrics.applications}</p>
          </div>
          <div>
            <p className="text-xs text-gray-500">Score</p>
            <p className="font-bold text-blue-600">{property.llharScore}</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col md:flex-row gap-2 justify-end">
          <Button
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/dashboard/property/${property.id}`);
            }}
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-lg text-sm"
          >
            View Details
          </Button>
          {property.status === 'Draft' && (
            <Button
              onClick={(e) => {
                e.stopPropagation();
                navigate(`/property/edit/${property.id}`);
              }}
              className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold px-4 py-2 rounded-lg text-sm"
            >
              Continue Editing
            </Button>
          )}
          {property.status === 'Active' && property.metrics.applications > 0 && (
            <Button
              onClick={(e) => {
                e.stopPropagation();
                navigate('/dashboard/owner/applications');
              }}
              className="bg-green-600 hover:bg-green-700 text-white font-semibold px-4 py-2 rounded-lg text-sm"
            >
              {property.metrics.applications} Applications
            </Button>
          )}
        </div>
      </div>
    </Card>
  );

  const stats = {
    total: properties.length,
    rented: properties.filter(p => p.status === 'Rented').length,
    active: properties.filter(p => p.status === 'Active' || p.status === 'Available').length,
    draft: properties.filter(p => p.status === 'Draft').length
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Properties</h1>
            <p className="text-gray-600 mt-1">Manage all your property listings</p>
          </div>
          <Button 
            onClick={() => navigate('/property/new/details')}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg text-lg"
          >
            + Add New Property
          </Button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card className="p-6 bg-gradient-to-br from-blue-50 to-blue-100">
            <p className="text-sm text-blue-700 font-semibold">Total Properties</p>
            <p className="text-4xl font-bold text-blue-900 mt-2">{stats.total}</p>
          </Card>
          <Card className="p-6 bg-gradient-to-br from-green-50 to-green-100">
            <p className="text-sm text-green-700 font-semibold">Rented</p>
            <p className="text-4xl font-bold text-green-900 mt-2">{stats.rented}</p>
          </Card>
          <Card className="p-6 bg-gradient-to-br from-yellow-50 to-yellow-100">
            <p className="text-sm text-yellow-700 font-semibold">Active Listings</p>
            <p className="text-4xl font-bold text-yellow-900 mt-2">{stats.active}</p>
          </Card>
          <Card className="p-6 bg-gradient-to-br from-gray-50 to-gray-100">
            <p className="text-sm text-gray-700 font-semibold">Drafts</p>
            <p className="text-4xl font-bold text-gray-900 mt-2">{stats.draft}</p>
          </Card>
        </div>

        {/* Filter Tabs */}
        <div className="mb-6 flex flex-wrap gap-2">
          {[
            { key: 'all', label: 'All Properties', count: stats.total },
            { key: 'rented', label: 'Rented', count: stats.rented },
            { key: 'active', label: 'Active', count: stats.active },
            { key: 'draft', label: 'Drafts', count: stats.draft }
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

        {/* Properties List */}
        <div className="space-y-4">
          {filteredProperties.length === 0 ? (
            <Card className="p-12 text-center">
              <div className="text-6xl mb-4">🏢</div>
              <h3 className="text-xl font-bold text-gray-700 mb-2">No Properties Found</h3>
              <p className="text-gray-500 mb-6">
                {filter === 'all'
                  ? 'You haven\'t listed any properties yet.'
                  : `No properties with status: ${filter}`}
              </p>
              <Button 
                onClick={() => navigate('/property/new/details')}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg"
              >
                + Add Your First Property
              </Button>
            </Card>
          ) : (
            filteredProperties.map(property => (
              <PropertyRow key={property.id} property={property} />
            ))
          )}
        </div>

        {/* Quick Actions */}
        {filteredProperties.length > 0 && (
          <Card className="p-6 mt-8 bg-gradient-to-r from-purple-50 to-blue-50">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-lg text-purple-900">Want to optimize your portfolio?</h3>
                <p className="text-sm text-purple-700 mt-1">
                  Use our AI tools to compare properties, analyze performance, and maximize your returns
                </p>
              </div>
              <div className="flex gap-3">
                <Button 
                  onClick={() => navigate('/dashboard/property-comparison')}
                  className="bg-purple-600 hover:bg-purple-700 text-white font-semibold px-6 py-2 rounded-lg"
                >
                  📊 Compare Properties
                </Button>
                <Button 
                  onClick={() => navigate('/dashboard/owner/analytics')}
                  className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2 rounded-lg"
                >
                  📈 View Analytics
                </Button>
              </div>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
};

export default MyProperties;
