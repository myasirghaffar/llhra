import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/layouts/Navbar'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'

const MyPayments = () => {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('upcoming')

  const paymentHistory = [
    { id: 1, type: 'rent', amount: 1200, date: '2025-01-15', status: 'upcoming', property: 'Modern Apartment, Madrid' },
    { id: 2, type: 'deposit', amount: 2400, date: '2025-01-10', status: 'pending', property: 'Luxury Penthouse, Barcelona' },
    { id: 3, type: 'rent', amount: 1200, date: '2024-12-15', status: 'paid', property: 'Modern Apartment, Madrid' },
    { id: 4, type: 'rent', amount: 1200, date: '2024-11-15', status: 'paid', property: 'Modern Apartment, Madrid' },
    { id: 5, type: 'utilities', amount: 85, date: '2024-12-20', status: 'paid', property: 'Modern Apartment, Madrid' }
  ]

  const insights = {
    kpis: {
      totalIncome: 15600,
      totalSpending: 14200,
      netSavings: 1400,
      savingsRate: 9
    },
    chartData: {
      labels: ['Sep', 'Oct', 'Nov', 'Dec', 'Jan'],
      income: [3200, 3200, 3200, 3200, 3200],
      expenses: [2850, 2920, 2800, 2950, 2880]
    },
    aiSuggestion: 'Based on your spending patterns, you could save €150/month by switching to a more energy-efficient heating system.'
  }

  const filteredPayments = paymentHistory.filter(payment => {
    if (activeTab === 'upcoming') return payment.status === 'upcoming' || payment.status === 'pending'
    if (activeTab === 'history') return payment.status === 'paid'
    return true
  })

  const getStatusColor = (status) => {
    switch (status) {
      case 'paid': return 'bg-green-100 text-green-800'
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'upcoming': return 'bg-blue-100 text-blue-800'
      case 'overdue': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            My Payments & Financial Insights
          </h1>
          <p className="text-gray-600">
            Track your payments and manage your finances
          </p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="p-6 text-center">
            <div className="text-2xl font-bold text-green-600 mb-1">
              €{insights.kpis.totalIncome.toLocaleString()}
            </div>
            <div className="text-sm text-gray-600">Total Income</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-2xl font-bold text-red-600 mb-1">
              €{insights.kpis.totalSpending.toLocaleString()}
            </div>
            <div className="text-sm text-gray-600">Total Spending</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-2xl font-bold text-blue-600 mb-1">
              €{insights.kpis.netSavings.toLocaleString()}
            </div>
            <div className="text-sm text-gray-600">Net Savings</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-2xl font-bold text-purple-600 mb-1">
              {insights.kpis.savingsRate}%
            </div>
            <div className="text-sm text-gray-600">Savings Rate</div>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Chart */}
            <Card className="p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Income vs. Expenses Over Time</h2>
              <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <svg className="w-16 h-16 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                  <p className="text-gray-600">Interactive chart will be displayed here</p>
                  <p className="text-sm text-gray-500">Showing income and expenses trends</p>
                </div>
              </div>
            </Card>

            {/* Payment List */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Payment History</h2>
                <div className="flex space-x-2 border-b border-gray-200">
                  <button
                    onClick={() => setActiveTab('upcoming')}
                    className={`pb-2 px-4 font-medium transition-colors border-b-2 ${
                      activeTab === 'upcoming'
                        ? 'border-primary-600 text-primary-600'
                        : 'border-transparent text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    Upcoming
                  </button>
                  <button
                    onClick={() => setActiveTab('history')}
                    className={`pb-2 px-4 font-medium transition-colors border-b-2 ${
                      activeTab === 'history'
                        ? 'border-primary-600 text-primary-600'
                        : 'border-transparent text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    History
                  </button>
                </div>
              </div>

              <div className="space-y-4">
                {filteredPayments.map((payment) => (
                  <div key={payment.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <div>
                      <h4 className="font-semibold text-gray-900 capitalize">{payment.type}</h4>
                      <p className="text-sm text-gray-600">{payment.property}</p>
                      <p className="text-sm text-gray-500">{new Date(payment.date).toLocaleDateString()}</p>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <div className="text-lg font-bold text-gray-900">€{payment.amount}</div>
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(payment.status)}`}>
                          {payment.status}
                        </span>
                      </div>
                      {payment.status !== 'paid' && (
                        <Button size="sm" onClick={() => navigate(`/payments/${payment.id}/checkout`)}>
                          Pay
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* AI Suggestion */}
            <Card className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
              <div className="flex items-start space-x-3 mb-4">
                <div className="text-3xl">💡</div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">AI Suggestion</h3>
                  <p className="text-sm text-gray-700">{insights.aiSuggestion}</p>
                </div>
              </div>
              <Button variant="secondary" className="w-full">
                Learn More
              </Button>
            </Card>

            {/* Quick Actions */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Button className="w-full" onClick={() => navigate('/payments/schedule')}>
                  View Full Schedule
                </Button>
                <Button variant="secondary" className="w-full" onClick={() => navigate('/payments/setup-autopay')}>
                  Setup AutoPay
                </Button>
                <Button variant="secondary" className="w-full">
                  Payment Methods
                </Button>
                <Button variant="secondary" className="w-full">
                  Download Receipts
                </Button>
              </div>
            </Card>

            {/* Savings Goal */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Savings Goal</h3>
              <div className="mb-4">
                <div className="flex justify-between mb-2">
                  <span className="text-gray-600">Monthly Target</span>
                  <span className="font-semibold">€300</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div className="bg-gradient-to-r from-green-400 to-green-600 h-3 rounded-full" style={{ width: '65%' }}></div>
                </div>
                <div className="flex justify-between mt-2 text-sm">
                  <span className="text-gray-600">€195 saved</span>
                  <span className="text-gray-600">65%</span>
                </div>
              </div>
              <Button variant="secondary" className="w-full">
                Adjust Goal
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MyPayments
