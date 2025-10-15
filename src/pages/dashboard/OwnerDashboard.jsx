import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

const StatCard = ({ title, value, subtitle, icon }) => (
  <Card className="p-6">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-sm text-gray-500 font-semibold">{title}</p>
        <p className="text-3xl font-bold mt-2">{value}</p>
        {subtitle && <p className="text-xs text-gray-400 mt-1">{subtitle}</p>}
      </div>
      {icon && <div className="text-4xl">{icon}</div>}
    </div>
  </Card>
);

const PropertyCard = ({ property, onClick }) => {
  const statusStyles = {
    'Active': 'bg-green-100 text-green-700',
    'Rented': 'bg-blue-100 text-blue-700',
    'Draft': 'bg-gray-100 text-gray-700',
    'Available': 'bg-yellow-100 text-yellow-700',
  };

  return (
    <Card 
      className="p-4 cursor-pointer hover:shadow-lg transition-shadow"
      onClick={onClick}
    >
      <div className="grid grid-cols-3 gap-4 items-center">
        <div className="flex items-center gap-4 col-span-2">
          <img 
            src={property.imageUrl || 'https://placehold.co/100x100/E2E8F0/4A5568?text=Property'} 
            alt={property.address} 
            className="w-20 h-20 rounded-lg object-cover" 
          />
          <div>
            <p className="font-bold text-lg text-gray-900">{property.title}</p>
            <p className="text-sm text-gray-600">{property.address}</p>
            <span className={`mt-1 inline-block text-xs font-bold px-2 py-1 rounded-full ${statusStyles[property.status]}`}>
              {property.status}
            </span>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-500">LLHARScore™</p>
          <p className="text-4xl font-bold text-blue-600">{property.llharScore || 'N/A'}</p>
        </div>
      </div>
    </Card>
  );
};

const OwnerDashboard = () => {
  const navigate = useNavigate();
  const [dashboardData, setDashboardData] = useState({
    userName: 'Demo Owner',
    kpis: {
      totalProperties: 5,
      activeListings: 3,
      availableListings: 2,
      avgLLHARScore: 85,
      topPropertyScore: 92,
      lowestPropertyScore: 78,
      monthlyIncome: 4250,
      occupancyRate: 80
    },
    properties: [
      {
        id: 1,
        title: 'Modern Apartment in Eixample',
        address: 'Carrer de Valencia, 123, Barcelona',
        status: 'Rented',
        llharScore: 92,
        imageUrl: 'https://placehold.co/400x300/4A90E2/FFFFFF?text=Eixample+Apt',
        rentAmount: 1200,
        tenant: 'John Doe'
      },
      {
        id: 2,
        title: 'Bright Studio in Gràcia',
        address: 'Carrer de Torrent de l\'Olla, 45, Barcelona',
        status: 'Active',
        llharScore: 88,
        imageUrl: 'https://placehold.co/400x300/50E3C2/FFFFFF?text=Gracia+Studio',
        rentAmount: 850
      },
      {
        id: 3,
        title: 'Luxury Penthouse in Diagonal',
        address: 'Avinguda Diagonal, 500, Barcelona',
        status: 'Available',
        llharScore: 95,
        imageUrl: 'https://placehold.co/400x300/F5A623/FFFFFF?text=Diagonal+Penthouse',
        rentAmount: 2500
      },
      {
        id: 4,
        title: 'Cozy Flat in Gothic Quarter',
        address: 'Carrer del Bisbe, 7, Barcelona',
        status: 'Rented',
        llharScore: 78,
        imageUrl: 'https://placehold.co/400x300/BD10E0/FFFFFF?text=Gothic+Flat',
        rentAmount: 950,
        tenant: 'Maria Garcia'
      },
      {
        id: 5,
        title: 'Seaside Apartment in Barceloneta',
        address: 'Passeig Marítim, 12, Barcelona',
        status: 'Draft',
        llharScore: 82,
        imageUrl: 'https://placehold.co/400x300/7ED321/FFFFFF?text=Barceloneta',
        rentAmount: 1100
      }
    ],
    recentActivity: [
      { id: 1, type: 'inquiry', message: 'New inquiry for Modern Apartment in Eixample', time: '2 hours ago' },
      { id: 2, type: 'payment', message: 'Rent payment received - €1,200', time: '1 day ago' },
      { id: 3, type: 'document', message: 'Energy certificate verified for Bright Studio', time: '2 days ago' }
    ],
    upcomingPayments: [
      { id: 1, property: 'Modern Apartment in Eixample', amount: 1200, date: '2025-11-01', tenant: 'John Doe' },
      { id: 2, property: 'Cozy Flat in Gothic Quarter', amount: 950, date: '2025-11-01', tenant: 'Maria Garcia' }
    ]
  });

  const [loading, setLoading] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Welcome back, {dashboardData.userName}!</h1>
            <p className="text-gray-600 mt-1">Here's an overview of your property portfolio</p>
          </div>
          <Button 
            onClick={() => navigate('/property/new/details')}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg text-lg"
          >
            + Add New Property
          </Button>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <StatCard 
            title="Total Properties" 
            value={dashboardData.kpis.totalProperties}
            subtitle={`${dashboardData.kpis.activeListings} active listings`}
            icon="🏢"
          />
          <StatCard 
            title="Average Score" 
            value={dashboardData.kpis.avgLLHARScore}
            subtitle={`Range: ${dashboardData.kpis.lowestPropertyScore}-${dashboardData.kpis.topPropertyScore}`}
            icon="⭐"
          />
          <StatCard 
            title="Monthly Income" 
            value={`€${dashboardData.kpis.monthlyIncome.toLocaleString()}`}
            subtitle="Expected rental income"
            icon="💰"
          />
          <StatCard 
            title="Occupancy Rate" 
            value={`${dashboardData.kpis.occupancyRate}%`}
            subtitle={`${dashboardData.kpis.totalProperties - dashboardData.kpis.availableListings}/${dashboardData.kpis.totalProperties} rented`}
            icon="📊"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content - Properties */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-bold">My Properties</h2>
                <select className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>All Properties</option>
                  <option>Active</option>
                  <option>Rented</option>
                  <option>Available</option>
                  <option>Draft</option>
                </select>
              </div>
              <div className="space-y-4">
                {dashboardData.properties.map(property => (
                  <PropertyCard 
                    key={property.id} 
                    property={property}
                    onClick={() => navigate(`/dashboard/property/${property.id}`)}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar - Quick Info */}
          <div className="space-y-6">
            {/* Upcoming Payments */}
            <Card className="p-6">
              <h3 className="font-bold text-xl mb-4 flex items-center">
                <span className="mr-2">💳</span>
                Incoming Payments
              </h3>
              <div className="space-y-3">
                {dashboardData.upcomingPayments.map(payment => (
                  <div key={payment.id} className="p-3 bg-green-50 rounded-lg border border-green-200">
                    <p className="font-semibold text-green-800">€{payment.amount}</p>
                    <p className="text-sm text-gray-600">{payment.property}</p>
                    <p className="text-xs text-gray-500">Due: {payment.date}</p>
                  </div>
                ))}
              </div>
              <Button 
                onClick={() => navigate('/dashboard/payments')}
                className="w-full mt-4 bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold"
              >
                View All Payments
              </Button>
            </Card>

            {/* Recent Activity */}
            <Card className="p-6">
              <h3 className="font-bold text-xl mb-4 flex items-center">
                <span className="mr-2">📋</span>
                Recent Activity
              </h3>
              <div className="space-y-3">
                {dashboardData.recentActivity.map(activity => (
                  <div key={activity.id} className="p-3 bg-gray-50 rounded-lg">
                    <p className="text-sm font-medium text-gray-800">{activity.message}</p>
                    <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
                  </div>
                ))}
              </div>
              <Button 
                onClick={() => navigate('/activity-log')}
                className="w-full mt-4 bg-gray-100 hover:bg-gray-200 text-gray-800 font-semibold"
              >
                View Activity Log
              </Button>
            </Card>

            {/* Quick Actions */}
            <Card className="p-6">
              <h3 className="font-bold text-xl mb-4">Quick Actions</h3>
              <div className="space-y-2">
                <Button 
                  onClick={() => navigate('/dashboard/contracts')}
                  className="w-full bg-white border-2 border-gray-300 hover:border-blue-500 text-gray-800 font-semibold"
                >
                  📄 Manage Contracts
                </Button>
                <Button 
                  onClick={() => navigate('/dashboard/documents')}
                  className="w-full bg-white border-2 border-gray-300 hover:border-blue-500 text-gray-800 font-semibold"
                >
                  📎 My Documents
                </Button>
                <Button 
                  onClick={() => navigate('/dashboard/chat')}
                  className="w-full bg-white border-2 border-gray-300 hover:border-blue-500 text-gray-800 font-semibold"
                >
                  💬 Messages
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OwnerDashboard;
