import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/layouts/Navbar'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'

const IdealPropertyProfiler = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    description: '',
    lifestyleTags: [],
    goalTags: [],
    budget: {
      min: 800,
      max: 2000
    },
    preferredLocations: [],
    mustHaveFeatures: [],
    dealBreakers: [],
    commuteLocation: '',
    maxCommuteTime: 30
  })

  const lifestyleTags = [
    'Quiet & Peaceful',
    'Vibrant Nightlife',
    'Family Friendly',
    'Close to Nature',
    'Urban Living',
    'Suburban Comfort',
    'Pet Friendly',
    'Fitness Enthusiast'
  ]

  const goalTags = [
    'Dream Home',
    'Rental Investment',
    'Quick Flip',
    'Long-term Stay',
    'Temporary Housing',
    'Student Living'
  ]

  const features = [
    'Balcony',
    'Parking',
    'Elevator',
    'Air Conditioning',
    'Natural Light',
    'Modern Kitchen',
    'Storage Space',
    'Garden',
    'Pool',
    'Gym'
  ]

  const handleTagToggle = (category, tag) => {
    setFormData(prev => {
      const tags = prev[category].includes(tag)
        ? prev[category].filter(t => t !== tag)
        : [...prev[category], tag]
      return { ...prev, [category]: tags }
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('Saving preferences:', formData)
    navigate('/dashboard/matches')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Describe Your Ideal Space
          </h1>
          <p className="text-gray-600">
            Go beyond simple filters. Tell us what you truly desire, and our AI will find the perfect match.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <Card className="p-8 mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              In your own words, what are you looking for?
            </h2>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={6}
              placeholder="e.g., 'a cozy home with natural light perfect for reading and working from home,' or 'an investment property with high rental yield potential in a growing neighborhood...'"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 outline-none"
              required
            />
            <p className="text-sm text-gray-500 mt-2">
              Be as detailed as possible. Our AI understands natural language and will analyze your preferences.
            </p>
          </Card>

          <Card className="p-8 mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              What's your lifestyle?
            </h2>
            <div className="grid md:grid-cols-4 gap-3">
              {lifestyleTags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => handleTagToggle('lifestyleTags', tag)}
                  className={`p-4 rounded-xl font-semibold border-2 transition-all duration-200 ${
                    formData.lifestyleTags.includes(tag)
                      ? 'bg-primary-600 text-white border-primary-600 shadow-lg'
                      : 'bg-white text-gray-700 border-gray-300 hover:border-primary-300 hover:bg-primary-50'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </Card>

          <Card className="p-8 mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              What's your goal?
            </h2>
            <div className="grid md:grid-cols-3 gap-3">
              {goalTags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => handleTagToggle('goalTags', tag)}
                  className={`p-4 rounded-xl font-semibold border-2 transition-all duration-200 ${
                    formData.goalTags.includes(tag)
                      ? 'bg-green-600 text-white border-green-600 shadow-lg'
                      : 'bg-white text-gray-700 border-gray-300 hover:border-green-300 hover:bg-green-50'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </Card>

          <Card className="p-8 mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Budget Range
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Minimum (€/month)
                </label>
                <input
                  type="number"
                  value={formData.budget.min}
                  onChange={(e) => setFormData({ ...formData, budget: { ...formData.budget, min: parseInt(e.target.value) } })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Maximum (€/month)
                </label>
                <input
                  type="number"
                  value={formData.budget.max}
                  onChange={(e) => setFormData({ ...formData, budget: { ...formData.budget, max: parseInt(e.target.value) } })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            </div>
          </Card>

          <Card className="p-8 mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Must-Have Features
            </h2>
            <div className="grid md:grid-cols-5 gap-3">
              {features.map((feature) => (
                <button
                  key={feature}
                  type="button"
                  onClick={() => handleTagToggle('mustHaveFeatures', feature)}
                  className={`p-3 rounded-lg font-medium border-2 transition-all duration-200 text-sm ${
                    formData.mustHaveFeatures.includes(feature)
                      ? 'bg-blue-600 text-white border-blue-600'
                      : 'bg-white text-gray-700 border-gray-300 hover:border-blue-300'
                  }`}
                >
                  {feature}
                </button>
              ))}
            </div>
          </Card>

          <Card className="p-8 mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Commute Preferences (Optional)
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Commute Location
                </label>
                <input
                  type="text"
                  placeholder="e.g., Office address, University..."
                  value={formData.commuteLocation}
                  onChange={(e) => setFormData({ ...formData, commuteLocation: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Max Commute Time (minutes)
                </label>
                <input
                  type="number"
                  value={formData.maxCommuteTime}
                  onChange={(e) => setFormData({ ...formData, maxCommuteTime: parseInt(e.target.value) })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            </div>
          </Card>

          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">How It Works</h3>
                <ul className="text-sm text-gray-700 space-y-1">
                  <li>• Our AI analyzes your natural language description using advanced NLP</li>
                  <li>• We match your preferences with property features and locations</li>
                  <li>• You'll receive personalized property recommendations in your dashboard</li>
                  <li>• The more you interact, the better our recommendations become</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <Button type="button" variant="secondary" onClick={() => navigate('/dashboard')} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" className="flex-1">
              Save My Preferences & Find Matches
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default IdealPropertyProfiler
