import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/layouts/Navbar'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'

const FinancialInsights = () => {
  const navigate = useNavigate()

  const financialData = {
    mainBalance: 12450,
    kpis: {
      totalIncome: 18600,
      totalSpending: 14200,
      netSavings: 4400,
      savingsRate: 24
    },
    pockets: [
      {
        id: 1,
        name: 'Emergency Fund',
        icon: '🏥',
        currentBalance: 3200,
        goalAmount: 5000,
        monthlyContribution: 200
      },
      {
        id: 2,
        name: 'Property Downpayment',
        icon: '🏠',
        currentBalance: 8500,
        goalAmount: 20000,
        monthlyContribution: 500
      },
      {
        id: 3,
        name: 'Vacation Fund',
        icon: '✈️',
        currentBalance: 1200,
        goalAmount: 3000,
        monthlyContribution: 150
      }
    ],
    aiSuggestions: [
      {
        id: 1,
        type: 'savings',
        message: 'Based on your spending patterns, you could save €150/month by switching to a more energy-efficient heating system.',
        actionText: 'Learn More',
        priority: 'high'
      },
      {
        id: 2,
        type: 'investment',
        message: 'Your rental property in Valencia has appreciated 8% this year. Consider refinancing for better returns.',
        actionText: 'View Analysis',
        priority: 'medium'
      }
    ],
    autopilotSettings: {
      autoPayRent: true,
      smartSavingsTransfer: true,
      expenseAlerts: true
    },
    recentTransactions: [
      { id: 1, type: 'income', description: 'Salary deposit', amount: 3200, date: '2025-01-05', category: 'Income' },
      { id: 2, type: 'expense', description: 'Rent payment - Modern Apartment', amount: -1200, date: '2025-01-15', category: 'Housing' },
      { id: 3, type: 'expense', description: 'Utilities', amount: -85, date: '2025-01-10', category: 'Utilities' },
      { id: 4, type: 'transfer', description: 'Smart savings transfer', amount: -480, date: '2025-01-06', category: 'Savings' },
      { id: 5, type: 'income', description: 'Rental income - Valencia property', amount: 800, date: '2025-01-01', category: 'Rental Income' }
    ]
  }

  const [autopilotSettings, setAutopilotSettings] = useState(financialData.autopilotSettings)

  const toggleAutopilot = (key) => {
    setAutopilotSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }))
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Financial Hub & Insights
          </h1>
          <p className="text-gray-600">
            Your complete financial overview powered by AI
          </p>
        </div>

        {/* Main Balance */}
        <Card className="p-8 mb-8 text-center bg-gradient-to-br from-primary-600 to-primary-800 text-white">
          <p className="text-primary-100 mb-2">Main Balance</p>
          <p className="text-5xl font-bold mb-6">€{financialData.mainBalance.toLocaleString()}</p>
          <div className="flex justify-center gap-4">
            <Button variant="secondary">
              Add Money
            </Button>
            <Button variant="secondary">
              Transfer
            </Button>
            <Button variant="secondary">
              Withdraw
            </Button>
          </div>
        </Card>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="p-6 text-center">
            <div className="text-2xl font-bold text-green-600 mb-1">
              €{financialData.kpis.totalIncome.toLocaleString()}
            </div>
            <div className="text-sm text-gray-600">Total Income</div>
            <div className="text-xs text-gray-500">Last 6 months</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-2xl font-bold text-red-600 mb-1">
              €{financialData.kpis.totalSpending.toLocaleString()}
            </div>
            <div className="text-sm text-gray-600">Total Spending</div>
            <div className="text-xs text-gray-500">Last 6 months</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-2xl font-bold text-blue-600 mb-1">
              €{financialData.kpis.netSavings.toLocaleString()}
            </div>
            <div className="text-sm text-gray-600">Net Savings</div>
            <div className="text-xs text-gray-500">Last 6 months</div>
          </Card>
          <Card className="p-6 text-center">
            <div className="text-2xl font-bold text-purple-600 mb-1">
              {financialData.kpis.savingsRate}%
            </div>
            <div className="text-sm text-gray-600">Savings Rate</div>
            <div className="text-xs text-gray-500">Monthly average</div>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Chart */}
            <Card className="p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Income vs. Expenses Over Time</h2>
              <div className="h-80 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300">
                <div className="text-center">
                  <svg className="w-20 h-20 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                  <p className="text-gray-600 font-medium">Interactive Financial Chart</p>
                  <p className="text-sm text-gray-500">Showing income and expenses trends</p>
                </div>
              </div>
            </Card>

            {/* Savings Pockets */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Savings Pockets</h2>
                <Button size="sm">Create New Pocket</Button>
              </div>
              <div className="space-y-4">
                {financialData.pockets.map((pocket) => {
                  const progressPercentage = (pocket.currentBalance / pocket.goalAmount) * 100
                  return (
                    <div key={pocket.id} className="bg-gray-50 p-4 rounded-xl">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <div className="text-3xl">{pocket.icon}</div>
                          <div>
                            <h3 className="font-semibold text-gray-900">{pocket.name}</h3>
                            <p className="text-sm text-gray-600">
                              €{pocket.currentBalance.toLocaleString()} / €{pocket.goalAmount.toLocaleString()}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-600">Monthly</p>
                          <p className="font-semibold text-gray-900">€{pocket.monthlyContribution}</p>
                        </div>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-3">
                        <div 
                          className="bg-gradient-to-r from-green-400 to-green-600 h-3 rounded-full transition-all duration-500"
                          style={{ width: `${progressPercentage}%` }}
                        ></div>
                      </div>
                      <div className="flex justify-between mt-2 text-xs text-gray-600">
                        <span>{Math.round(progressPercentage)}% complete</span>
                        <span>€{(pocket.goalAmount - pocket.currentBalance).toLocaleString()} remaining</span>
                      </div>
                    </div>
                  )
                })}
              </div>
            </Card>

            {/* Recent Transactions */}
            <Card className="p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Transactions</h2>
              <div className="space-y-3">
                {financialData.recentTransactions.map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <div>
                      <h4 className="font-medium text-gray-900">{transaction.description}</h4>
                      <p className="text-sm text-gray-600">{transaction.category} • {new Date(transaction.date).toLocaleDateString()}</p>
                    </div>
                    <div className={`text-lg font-bold ${transaction.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {transaction.amount > 0 ? '+' : ''}€{Math.abs(transaction.amount).toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* AI Suggestions */}
            <Card className="p-6 bg-gradient-to-br from-blue-50 to-purple-50 border-blue-200">
              <div className="flex items-start space-x-3 mb-4">
                <div className="text-3xl">💡</div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">AI Financial Suggestions</h3>
                  {financialData.aiSuggestions.map((suggestion) => (
                    <div key={suggestion.id} className="mb-4 last:mb-0">
                      <p className="text-sm text-gray-700 mb-2">{suggestion.message}</p>
                      <Button size="sm" variant="secondary">
                        {suggestion.actionText}
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            {/* Financial Autopilot */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Financial Autopilot</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-gray-900">Auto-Pay Rent</h4>
                    <p className="text-sm text-gray-600">Pay rent automatically on due date</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      className="sr-only peer" 
                      checked={autopilotSettings.autoPayRent}
                      onChange={() => toggleAutopilot('autoPayRent')}
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-gray-900">Smart Savings</h4>
                    <p className="text-sm text-gray-600">Auto-transfer to savings after income</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      className="sr-only peer" 
                      checked={autopilotSettings.smartSavingsTransfer}
                      onChange={() => toggleAutopilot('smartSavingsTransfer')}
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-gray-900">Expense Alerts</h4>
                    <p className="text-sm text-gray-600">Get notified of unusual spending</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      className="sr-only peer" 
                      checked={autopilotSettings.expenseAlerts}
                      onChange={() => toggleAutopilot('expenseAlerts')}
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                  </label>
                </div>
              </div>
              <Button className="w-full mt-4">
                Configure Autopilot
              </Button>
            </Card>

            {/* Spending Categories */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Spending by Category</h3>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm text-gray-600">Housing</span>
                    <span className="text-sm font-semibold">€1,200 (42%)</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: '42%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm text-gray-600">Utilities</span>
                    <span className="text-sm font-semibold">€285 (10%)</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-green-600 h-2 rounded-full" style={{ width: '10%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm text-gray-600">Transportation</span>
                    <span className="text-sm font-semibold">€180 (6%)</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-yellow-600 h-2 rounded-full" style={{ width: '6%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm text-gray-600">Food & Dining</span>
                    <span className="text-sm font-semibold">€420 (15%)</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-orange-600 h-2 rounded-full" style={{ width: '15%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span className="text-sm text-gray-600">Other</span>
                    <span className="text-sm font-semibold">€765 (27%)</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div className="bg-purple-600 h-2 rounded-full" style={{ width: '27%' }}></div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Quick Links */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Button variant="secondary" className="w-full">
                  Download Statements
                </Button>
                <Button variant="secondary" className="w-full">
                  Tax Documents
                </Button>
                <Button variant="secondary" className="w-full">
                  Financial Simulator
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FinancialInsights
