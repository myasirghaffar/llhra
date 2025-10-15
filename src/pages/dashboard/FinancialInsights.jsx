import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';

const FinancialInsights = () => {
  const navigate = useNavigate();
  const [timeRange, setTimeRange] = useState('ytd');

  const financialData = {
    summary: {
      totalIncome: 28450,
      totalExpenses: 8920,
      netProfit: 19530,
      profitMargin: 68.6,
      avgROI: 8.2,
      projectedAnnual: 51000
    },
    incomeBreakdown: [
      { category: 'Rental Income', amount: 26400, percentage: 92.8 },
      { category: 'Late Fees', amount: 450, percentage: 1.6 },
      { category: 'Parking Fees', amount: 900, percentage: 3.2 },
      { category: 'Utility Reimbursements', amount: 700, percentage: 2.4 }
    ],
    expenseBreakdown: [
      { category: 'Maintenance & Repairs', amount: 3200, percentage: 35.9 },
      { category: 'Property Management', amount: 2100, percentage: 23.5 },
      { category: 'Insurance', amount: 1800, percentage: 20.2 },
      { category: 'Property Tax (IBI)', amount: 1200, percentage: 13.5 },
      { category: 'Utilities', amount: 420, percentage: 4.7 },
      { category: 'Legal & Administrative', amount: 200, percentage: 2.2 }
    ],
    monthlyTrend: [
      { month: 'Jan', income: 4200, expenses: 1500, profit: 2700 },
      { month: 'Feb', income: 4200, expenses: 890, profit: 3310 },
      { month: 'Mar', income: 4800, expenses: 1100, profit: 3700 },
      { month: 'Apr', income: 4800, expenses: 950, profit: 3850 },
      { month: 'May', income: 4200, expenses: 1200, profit: 3000 },
      { month: 'Jun', income: 5100, expenses: 780, profit: 4320 },
      { month: 'Jul', income: 5100, expenses: 650, profit: 4450 },
      { month: 'Aug', income: 5100, expenses: 1250, profit: 3850 },
      { month: 'Sep', income: 4950, expenses: 800, profit: 4150 }
    ],
    aiInsights: [
      {
        id: 1,
        type: 'savings',
        title: 'Reduce Management Costs',
        description: 'You\'re paying 23.5% of expenses on property management. Switching to LLHAR\'s automated management could save you €800/year.',
        savings: 800,
        action: 'Learn More'
      },
      {
        id: 2,
        type: 'opportunity',
        title: 'Optimize Maintenance Schedule',
        description: 'Your maintenance costs spiked in August. Implementing preventive maintenance could reduce costs by 30%.',
        savings: 960,
        action: 'View Plan'
      },
      {
        id: 3,
        type: 'tax',
        title: 'Tax Deduction Opportunity',
        description: 'You may be eligible for €1,200 in additional tax deductions based on your maintenance expenses.',
        savings: 1200,
        action: 'Consult Expert'
      }
    ],
    upcomingPayments: [
      { id: 1, description: 'Property Tax (IBI) - Eixample Apt', amount: 450, date: '2024-11-15', type: 'expense' },
      { id: 2, description: 'Insurance Renewal - All Properties', amount: 600, date: '2024-11-20', type: 'expense' },
      { id: 3, description: 'Expected Rent - 3 Properties', amount: 4150, date: '2024-11-01', type: 'income' }
    ],
    propertyROI: [
      { property: 'Modern Apartment in Eixample', invested: 180000, monthlyIncome: 1200, monthlyExpenses: 320, roi: 5.9 },
      { property: 'Bright Studio in Gràcia', invested: 120000, monthlyIncome: 850, monthlyExpenses: 220, roi: 6.3 },
      { property: 'Luxury Penthouse in Diagonal', invested: 450000, monthlyIncome: 0, monthlyExpenses: 180, roi: -0.5 },
      { property: 'Cozy Flat in Gothic Quarter', invested: 150000, monthlyIncome: 950, monthlyExpenses: 180, roi: 6.2 },
      { property: 'Seaside Apartment in Barceloneta', invested: 200000, monthlyIncome: 0, monthlyExpenses: 150, roi: -0.9 }
    ]
  };

  const MetricCard = ({ title, value, subtitle, trend, icon, color = 'blue' }) => (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-2">
        <p className="text-sm text-gray-600 font-semibold">{title}</p>
        <span className={`text-2xl`}>{icon}</span>
      </div>
      <p className="text-3xl font-bold mb-1">{value}</p>
      {subtitle && <p className="text-sm text-gray-500">{subtitle}</p>}
      {trend && (
        <div className={`flex items-center text-sm font-semibold mt-2 ${trend > 0 ? 'text-green-600' : 'text-red-600'}`}>
          <span>{trend > 0 ? '↑' : '↓'}</span>
          <span className="ml-1">{Math.abs(trend)}% vs last period</span>
        </div>
      )}
    </Card>
  );

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Financial Insights</h1>
            <p className="text-gray-600 mt-1">Comprehensive overview of your property portfolio finances</p>
          </div>
          <div className="flex gap-3">
            <select 
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="mtd">This Month</option>
              <option value="qtd">This Quarter</option>
              <option value="ytd">Year to Date</option>
              <option value="all">All Time</option>
            </select>
            <Button 
              onClick={() => window.print()}
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-2"
            >
              📊 Export Report
            </Button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <MetricCard
            title="Total Income"
            value={`€${financialData.summary.totalIncome.toLocaleString()}`}
            trend={12.5}
            icon="💰"
          />
          <MetricCard
            title="Total Expenses"
            value={`€${financialData.summary.totalExpenses.toLocaleString()}`}
            trend={-5.2}
            icon="💸"
          />
          <MetricCard
            title="Net Profit"
            value={`€${financialData.summary.netProfit.toLocaleString()}`}
            subtitle={`${financialData.summary.profitMargin}% margin`}
            trend={18.3}
            icon="📈"
          />
          <MetricCard
            title="Avg ROI"
            value={`${financialData.summary.avgROI}%`}
            subtitle="Annual return"
            icon="🎯"
          />
        </div>

        {/* AI-Powered Savings Opportunities */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-4 flex items-center">
            <span className="mr-2">💡</span>
            AI-Powered Savings Opportunities
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {financialData.aiInsights.map(insight => (
              <Card key={insight.id} className="p-6 border-l-4 border-green-500 bg-green-50">
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-bold text-lg text-gray-900">{insight.title}</h3>
                    <span className="text-2xl font-bold text-green-600">
                      €{insight.savings}
                    </span>
                  </div>
                  <p className="text-sm text-gray-700">{insight.description}</p>
                </div>
                <Button className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2">
                  {insight.action} →
                </Button>
              </Card>
            ))}
          </div>
          <div className="mt-4 p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border border-green-200">
            <p className="text-center font-bold text-lg text-green-800">
              💰 Total Potential Savings: €{financialData.aiInsights.reduce((sum, i) => sum + i.savings, 0).toLocaleString()}/year
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          {/* Income & Expense Trend */}
          <Card className="p-6 lg:col-span-2">
            <h3 className="text-xl font-bold mb-6">Monthly Financial Trend</h3>
            <div className="h-64">
              <div className="flex items-end justify-between h-full gap-1">
                {financialData.monthlyTrend.map((data, idx) => {
                  const maxValue = Math.max(...financialData.monthlyTrend.map(d => d.income));
                  const incomeHeight = (data.income / maxValue) * 80;
                  const expenseHeight = (data.expenses / maxValue) * 80;
                  return (
                    <div key={idx} className="flex-1 flex flex-col items-center justify-end gap-1">
                      <div className="w-full flex gap-1 items-end">
                        <div 
                          className="flex-1 bg-gradient-to-t from-blue-600 to-blue-400 rounded-t hover:from-blue-700 hover:to-blue-500 transition-all cursor-pointer relative group"
                          style={{ height: `${incomeHeight}%` }}
                        >
                          <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                            Income: €{data.income}
                          </div>
                        </div>
                        <div 
                          className="flex-1 bg-gradient-to-t from-red-500 to-red-300 rounded-t hover:from-red-600 hover:to-red-400 transition-all cursor-pointer relative group"
                          style={{ height: `${expenseHeight}%` }}
                        >
                          <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                            Expenses: €{data.expenses}
                          </div>
                        </div>
                      </div>
                      <p className="text-xs text-gray-600 font-semibold">{data.month}</p>
                    </div>
                  );
                })}
              </div>
            </div>
            <div className="flex justify-center gap-6 mt-4">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-blue-600 rounded"></div>
                <span className="text-sm font-semibold text-gray-700">Income</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-red-500 rounded"></div>
                <span className="text-sm font-semibold text-gray-700">Expenses</span>
              </div>
            </div>
          </Card>

          {/* Upcoming Payments */}
          <Card className="p-6">
            <h3 className="text-xl font-bold mb-4">Upcoming Transactions</h3>
            <div className="space-y-3">
              {financialData.upcomingPayments.map(payment => (
                <div 
                  key={payment.id} 
                  className={`p-3 rounded-lg border-l-4 ${
                    payment.type === 'income' 
                      ? 'border-green-500 bg-green-50' 
                      : 'border-red-500 bg-red-50'
                  }`}
                >
                  <div className="flex justify-between items-start mb-1">
                    <p className="font-semibold text-sm text-gray-800">{payment.description}</p>
                    <span className={`font-bold ${payment.type === 'income' ? 'text-green-600' : 'text-red-600'}`}>
                      {payment.type === 'income' ? '+' : '-'}€{payment.amount}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500">{payment.date}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Income & Expense Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <Card className="p-6">
            <h3 className="text-xl font-bold mb-4">Income Breakdown</h3>
            <div className="space-y-3">
              {financialData.incomeBreakdown.map((item, idx) => (
                <div key={idx}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-700">{item.category}</span>
                    <span className="font-bold">€{item.amount.toLocaleString()} ({item.percentage}%)</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-blue-600 rounded-full transition-all"
                      style={{ width: `${item.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t">
              <div className="flex justify-between">
                <span className="font-bold">Total Income</span>
                <span className="font-bold text-xl text-blue-600">
                  €{financialData.incomeBreakdown.reduce((sum, item) => sum + item.amount, 0).toLocaleString()}
                </span>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h3 className="text-xl font-bold mb-4">Expense Breakdown</h3>
            <div className="space-y-3">
              {financialData.expenseBreakdown.map((item, idx) => (
                <div key={idx}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-700">{item.category}</span>
                    <span className="font-bold">€{item.amount.toLocaleString()} ({item.percentage}%)</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-red-500 rounded-full transition-all"
                      style={{ width: `${item.percentage}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t">
              <div className="flex justify-between">
                <span className="font-bold">Total Expenses</span>
                <span className="font-bold text-xl text-red-600">
                  €{financialData.expenseBreakdown.reduce((sum, item) => sum + item.amount, 0).toLocaleString()}
                </span>
              </div>
            </div>
          </Card>
        </div>

        {/* Property ROI Analysis */}
        <Card className="p-6">
          <h3 className="text-xl font-bold mb-6">Property ROI Analysis</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase">Property</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-gray-600 uppercase">Investment</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-gray-600 uppercase">Monthly Income</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-gray-600 uppercase">Monthly Expenses</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-gray-600 uppercase">Net Monthly</th>
                  <th className="px-4 py-3 text-right text-xs font-semibold text-gray-600 uppercase">Annual ROI</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {financialData.propertyROI.map((property, idx) => {
                  const netMonthly = property.monthlyIncome - property.monthlyExpenses;
                  return (
                    <tr key={idx} className="hover:bg-gray-50">
                      <td className="px-4 py-4 font-semibold text-gray-900">{property.property}</td>
                      <td className="px-4 py-4 text-right">€{property.invested.toLocaleString()}</td>
                      <td className="px-4 py-4 text-right text-green-600 font-semibold">
                        €{property.monthlyIncome.toLocaleString()}
                      </td>
                      <td className="px-4 py-4 text-right text-red-600 font-semibold">
                        €{property.monthlyExpenses.toLocaleString()}
                      </td>
                      <td className="px-4 py-4 text-right font-bold">
                        <span className={netMonthly >= 0 ? 'text-green-600' : 'text-red-600'}>
                          €{netMonthly.toLocaleString()}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-right">
                        <span className={`font-bold text-lg ${property.roi >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {property.roi >= 0 ? '+' : ''}{property.roi}%
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default FinancialInsights;
