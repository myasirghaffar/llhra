import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

const OwnerAnalytics = () => {
  const navigate = useNavigate();
  const [timeRange, setTimeRange] = useState('30days');

  const analyticsData = {
    overview: {
      totalRevenue: 15600,
      revenueChange: 12.5,
      avgOccupancy: 85,
      occupancyChange: 5.2,
      totalViews: 3542,
      viewsChange: 18.3,
      avgResponseTime: '2.4 hours',
      responseChange: -15.2
    },
    propertyPerformance: [
      {
        id: 1,
        name: 'Modern Apartment in Eixample',
        revenue: 1200,
        views: 856,
        inquiries: 34,
        llharScore: 92,
        occupancyRate: 100,
        trend: 'up'
      },
      {
        id: 2,
        name: 'Bright Studio in Gràcia',
        revenue: 850,
        views: 645,
        inquiries: 28,
        llharScore: 88,
        occupancyRate: 0,
        trend: 'up'
      },
      {
        id: 3,
        name: 'Luxury Penthouse in Diagonal',
        revenue: 0,
        views: 1234,
        inquiries: 67,
        llharScore: 95,
        occupancyRate: 0,
        trend: 'up'
      },
      {
        id: 4,
        name: 'Cozy Flat in Gothic Quarter',
        revenue: 950,
        views: 432,
        inquiries: 19,
        llharScore: 78,
        occupancyRate: 100,
        trend: 'stable'
      },
      {
        id: 5,
        name: 'Seaside Apartment in Barceloneta',
        revenue: 0,
        views: 375,
        inquiries: 12,
        llharScore: 82,
        occupancyRate: 0,
        trend: 'down'
      }
    ],
    marketComparison: {
      yourAvgPrice: 1200,
      marketAvgPrice: 1150,
      yourAvgScore: 87,
      marketAvgScore: 82,
      yourAvgDaysToRent: 12,
      marketAvgDaysToRent: 18
    },
    aiInsights: [
      {
        id: 1,
        type: 'opportunity',
        title: 'Optimize Pricing for Luxury Penthouse',
        description: 'Based on market analysis, you could increase the price by 8% and still maintain high demand.',
        action: 'Review Pricing',
        impact: 'high'
      },
      {
        id: 2,
        type: 'warning',
        title: 'Low Engagement on Barceloneta Property',
        description: 'Your Barceloneta listing has 40% fewer views than similar properties. Consider updating photos or description.',
        action: 'Improve Listing',
        impact: 'medium'
      },
      {
        id: 3,
        type: 'success',
        title: 'Excellent Performance in Eixample',
        description: 'Your Eixample apartment is in the top 10% of properties in the area for tenant satisfaction.',
        action: 'View Details',
        impact: 'positive'
      }
    ],
    monthlyRevenue: [
      { month: 'May', revenue: 4200 },
      { month: 'Jun', revenue: 4800 },
      { month: 'Jul', revenue: 5100 },
      { month: 'Aug', revenue: 5400 },
      { month: 'Sep', revenue: 5200 },
      { month: 'Oct', revenue: 4950 }
    ]
  };

  const MetricCard = ({ title, value, change, icon }) => (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-2">
        <p className="text-sm text-gray-600 font-semibold">{title}</p>
        <span className="text-2xl">{icon}</span>
      </div>
      <p className="text-3xl font-bold mb-1">{value}</p>
      {change && (
        <div className={`flex items-center text-sm font-semibold ${change > 0 ? 'text-green-600' : 'text-red-600'}`}>
          <span>{change > 0 ? '↑' : '↓'}</span>
          <span className="ml-1">{Math.abs(change)}% vs last period</span>
        </div>
      )}
    </Card>
  );

  const InsightCard = ({ insight }) => {
    const impactColors = {
      high: 'border-orange-500 bg-orange-50',
      medium: 'border-yellow-500 bg-yellow-50',
      positive: 'border-green-500 bg-green-50'
    };

    const impactIcons = {
      opportunity: '💡',
      warning: '⚠️',
      success: '✅'
    };

    return (
      <Card className={`p-4 border-l-4 ${impactColors[insight.impact]}`}>
        <div className="flex items-start gap-3">
          <span className="text-2xl">{impactIcons[insight.type]}</span>
          <div className="flex-1">
            <h4 className="font-bold text-gray-900 mb-1">{insight.title}</h4>
            <p className="text-sm text-gray-700 mb-3">{insight.description}</p>
            <Button className="text-sm bg-blue-600 hover:bg-blue-700 text-white font-semibold px-4 py-2 rounded-lg">
              {insight.action} →
            </Button>
          </div>
        </div>
      </Card>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Portfolio Analytics</h1>
            <p className="text-gray-600 mt-1">Insights and performance metrics for your properties</p>
          </div>
          <div className="flex gap-3">
            <select 
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="7days">Last 7 Days</option>
              <option value="30days">Last 30 Days</option>
              <option value="90days">Last 90 Days</option>
              <option value="year">This Year</option>
            </select>
            <Button 
              onClick={() => window.print()}
              className="bg-white border-2 border-gray-300 hover:border-blue-500 text-gray-800 font-semibold px-6 py-2"
            >
              📊 Export Report
            </Button>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <MetricCard
            title="Total Revenue"
            value={`€${analyticsData.overview.totalRevenue.toLocaleString()}`}
            change={analyticsData.overview.revenueChange}
            icon="💰"
          />
          <MetricCard
            title="Avg Occupancy"
            value={`${analyticsData.overview.avgOccupancy}%`}
            change={analyticsData.overview.occupancyChange}
            icon="🏠"
          />
          <MetricCard
            title="Total Views"
            value={analyticsData.overview.totalViews.toLocaleString()}
            change={analyticsData.overview.viewsChange}
            icon="👁️"
          />
          <MetricCard
            title="Avg Response Time"
            value={analyticsData.overview.avgResponseTime}
            change={analyticsData.overview.responseChange}
            icon="⚡"
          />
        </div>

        {/* AI Insights */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4 flex items-center">
            <span className="mr-2">🤖</span>
            AI-Powered Insights
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {analyticsData.aiInsights.map(insight => (
              <InsightCard key={insight.id} insight={insight} />
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Revenue Chart */}
          <Card className="p-6 lg:col-span-2">
            <h3 className="text-xl font-bold mb-6">Monthly Revenue Trend</h3>
            <div className="h-64">
              {/* Simple bar chart visualization */}
              <div className="flex items-end justify-between h-full gap-2">
                {analyticsData.monthlyRevenue.map((data, idx) => {
                  const maxRevenue = Math.max(...analyticsData.monthlyRevenue.map(d => d.revenue));
                  const height = (data.revenue / maxRevenue) * 100;
                  return (
                    <div key={idx} className="flex-1 flex flex-col items-center justify-end">
                      <div className="w-full bg-gradient-to-t from-blue-600 to-blue-400 rounded-t-lg hover:from-blue-700 hover:to-blue-500 transition-all cursor-pointer relative group" style={{ height: `${height}%` }}>
                        <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                          €{data.revenue.toLocaleString()}
                        </div>
                      </div>
                      <p className="text-xs text-gray-600 mt-2 font-semibold">{data.month}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </Card>

          {/* Market Comparison */}
          <Card className="p-6">
            <h3 className="text-xl font-bold mb-6">Market Comparison</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">Your Avg Price</span>
                  <span className="font-bold">€{analyticsData.marketComparison.yourAvgPrice}</span>
                </div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-600">Market Avg</span>
                  <span className="font-semibold text-gray-500">€{analyticsData.marketComparison.marketAvgPrice}</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-600 rounded-full" style={{ width: '52%' }}></div>
                </div>
                <p className="text-xs text-green-600 font-semibold mt-1">
                  +4% above market average
                </p>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">Your Avg LLHARScore</span>
                  <span className="font-bold">{analyticsData.marketComparison.yourAvgScore}</span>
                </div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-600">Market Avg</span>
                  <span className="font-semibold text-gray-500">{analyticsData.marketComparison.marketAvgScore}</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-green-600 rounded-full" style={{ width: '87%' }}></div>
                </div>
                <p className="text-xs text-green-600 font-semibold mt-1">
                  Top 15% in your area
                </p>
              </div>

              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">Avg Days to Rent</span>
                  <span className="font-bold">{analyticsData.marketComparison.yourAvgDaysToRent} days</span>
                </div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-600">Market Avg</span>
                  <span className="font-semibold text-gray-500">{analyticsData.marketComparison.marketAvgDaysToRent} days</span>
                </div>
                <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                  <div className="h-full bg-green-600 rounded-full" style={{ width: '67%' }}></div>
                </div>
                <p className="text-xs text-green-600 font-semibold mt-1">
                  33% faster than market
                </p>
              </div>
            </div>
          </Card>
        </div>

        {/* Property Performance Table */}
        <Card className="p-6 mt-8">
          <h3 className="text-xl font-bold mb-6">Property Performance</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Property</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase">LLHARScore</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase">Views</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase">Inquiries</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase">Revenue</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase">Occupancy</th>
                  <th className="px-4 py-3 text-center text-xs font-semibold text-gray-600 uppercase">Trend</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {analyticsData.propertyPerformance.map(property => (
                  <tr key={property.id} className="hover:bg-gray-50 cursor-pointer" onClick={() => navigate(`/dashboard/property/${property.id}`)}>
                    <td className="px-4 py-4">
                      <p className="font-semibold text-gray-900">{property.name}</p>
                    </td>
                    <td className="px-4 py-4 text-center">
                      <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 text-blue-800 font-bold">
                        {property.llharScore}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-center font-semibold">{property.views}</td>
                    <td className="px-4 py-4 text-center font-semibold">{property.inquiries}</td>
                    <td className="px-4 py-4 text-center font-semibold">
                      {property.revenue > 0 ? `€${property.revenue}` : '-'}
                    </td>
                    <td className="px-4 py-4 text-center">
                      <span className={`px-3 py-1 rounded-full text-sm font-bold ${
                        property.occupancyRate === 100 ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {property.occupancyRate}%
                      </span>
                    </td>
                    <td className="px-4 py-4 text-center text-xl">
                      {property.trend === 'up' ? '📈' : property.trend === 'down' ? '📉' : '➡️'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default OwnerAnalytics;
