import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../../components/layouts/Navbar'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'

const PropertyMatches = () => {
  const navigate = useNavigate()

  const [matches, setMatches] = useState([
    {
      id: 1,
      property: {
        id: 101,
        name: 'Bright Apartment in Gràcia',
        address: 'Barcelona, Spain',
        price: 1350,
        bedrooms: 2,
        bathrooms: 1,
        area: 80,
        imageUrl: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
        LLHARScore: 89
      },
      matchScore: 92,
      matchReasons: [
        'Features the abundant natural light you mentioned for reading',
        'Located in a vibrant neighborhood as you requested',
        'Includes a balcony, which is one of your must-haves',
        'Price matches your budget of €1,200-1,500/month'
      ],
      aiSummary: 'This property is an exceptional match for your lifestyle and preferences.'
    },
    {
      id: 2,
      property: {
        id: 102,
        name: 'Modern Studio near Park',
        address: 'Madrid, Spain',
        price: 950,
        bedrooms: 0,
        bathrooms: 1,
        area: 45,
        imageUrl: 'https://images.unsplash.com/photo-1502672260066-6bc35f0d3a1b?w=800',
        LLHARScore: 82
      },
      matchScore: 78,
      matchReasons: [
        'Close to nature with park proximity',
        'Quiet neighborhood perfect for focused work',
        'Within walking distance to public transport',
        'Affordable pricing below your maximum budget'
      ],
      aiSummary: 'A good match with great value for money and peaceful environment.'
    },
    {
      id: 3,
      property: {
        id: 103,
        name: 'Penthouse with Terrace',
        address: 'Valencia, Spain',
        price: 1600,
        bedrooms: 3,
        bathrooms: 2,
        area: 110,
        imageUrl: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800',
        LLHARScore: 94
      },
      matchScore: 85,
      matchReasons: [
        'Large terrace for outdoor relaxation',
        'High LLHARScore indicates excellent condition',
        'Premium location in city center',
        'Modern amenities including AC and elevator'
      ],
      aiSummary: 'Premium option slightly above budget but offers exceptional value.'
    }
  ])

  const handleFeedback = (matchId, feedback) => {
    console.log(`Feedback for match ${matchId}: ${feedback}`)
    // In real app, this would update the AI model
    
    // Remove the match from the list after feedback
    setMatches(matches.filter(m => m.id !== matchId))
  }

  const getMatchScoreColor = (score) => {
    if (score >= 90) return 'from-green-500 to-green-600'
    if (score >= 80) return 'from-blue-500 to-blue-600'
    if (score >= 70) return 'from-yellow-500 to-yellow-600'
    return 'from-gray-500 to-gray-600'
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            AI Property Matches
          </h1>
          <p className="text-gray-600">
            Discover properties perfectly tailored to your preferences
          </p>
        </div>

        {/* Info Banner */}
        <Card className="p-6 mb-8 bg-gradient-to-r from-primary-50 to-blue-50 border-primary-200">
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
              <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 mb-2">How AI Matching Works</h3>
              <p className="text-sm text-gray-700">
                Our AI analyzes your preferences, budget, lifestyle choices, and search history to find properties 
                that truly match your needs. The more you interact, the smarter it gets!
              </p>
            </div>
            <Button variant="secondary" onClick={() => navigate('/profile/ideal-property')}>
              Update Preferences
            </Button>
          </div>
        </Card>

        {/* Matches */}
        {matches.length > 0 ? (
          <div className="space-y-8">
            {matches.map((match) => (
              <Card key={match.id} className="overflow-hidden">
                {/* Match Score Banner */}
                <div className={`bg-gradient-to-r ${getMatchScoreColor(match.matchScore)} text-white p-4`}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="text-4xl font-bold">{match.matchScore}%</div>
                      <div>
                        <div className="font-semibold text-lg">Perfect Match</div>
                        <div className="text-white/80 text-sm">Based on your preferences</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-white/80">LLHARScore™</div>
                      <div className="text-2xl font-bold">{match.property.LLHARScore}</div>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="grid md:grid-cols-2 gap-8">
                    {/* Property Image & Details */}
                    <div>
                      <img 
                        src={match.property.imageUrl} 
                        alt={match.property.name}
                        className="w-full h-64 object-cover rounded-lg mb-4"
                      />
                      <h2 className="text-2xl font-bold text-gray-900 mb-2">
                        {match.property.name}
                      </h2>
                      <p className="text-gray-600 mb-4 flex items-center">
                        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        {match.property.address}
                      </p>

                      <div className="flex items-center justify-between mb-6">
                        <div className="text-3xl font-bold text-primary-600">
                          €{match.property.price}
                          <span className="text-sm text-gray-500 font-normal">/month</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-4 mb-6">
                        <div className="text-center p-3 bg-gray-50 rounded-lg">
                          <div className="font-bold text-gray-900">{match.property.bedrooms}</div>
                          <div className="text-sm text-gray-600">Bedrooms</div>
                        </div>
                        <div className="text-center p-3 bg-gray-50 rounded-lg">
                          <div className="font-bold text-gray-900">{match.property.bathrooms}</div>
                          <div className="text-sm text-gray-600">Bathrooms</div>
                        </div>
                        <div className="text-center p-3 bg-gray-50 rounded-lg">
                          <div className="font-bold text-gray-900">{match.property.area}m²</div>
                          <div className="text-sm text-gray-600">Area</div>
                        </div>
                      </div>

                      <div className="flex space-x-2">
                        <Button className="flex-1" onClick={() => navigate(`/property/${match.property.id}`)}>
                          View Full Details
                        </Button>
                        <Button variant="secondary" className="flex-1">
                          Schedule Viewing
                        </Button>
                      </div>
                    </div>

                    {/* Match Explanation */}
                    <div>
                      <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-6">
                        <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                          <svg className="w-6 h-6 text-blue-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                          </svg>
                          Why This Is Your Match
                        </h3>
                        <ul className="space-y-3">
                          {match.matchReasons.map((reason, index) => (
                            <li key={index} className="flex items-start space-x-2">
                              <svg className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                              <span className="text-gray-700">{reason}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* AI Summary */}
                      <div className="bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200 rounded-xl p-6 mb-6">
                        <h3 className="font-semibold text-gray-900 mb-2">AI Summary</h3>
                        <p className="text-gray-700 text-sm italic">"{match.aiSummary}"</p>
                      </div>

                      {/* Feedback Buttons */}
                      <div className="bg-gray-50 rounded-xl p-6">
                        <h3 className="font-semibold text-gray-900 mb-4 text-center">Is this a good match?</h3>
                        <div className="flex space-x-3 mb-4">
                          <Button 
                            variant="secondary" 
                            className="flex-1 flex items-center justify-center space-x-2"
                            onClick={() => handleFeedback(match.id, 'loved')}
                          >
                            <span className="text-xl">❤️</span>
                            <span>Love it!</span>
                          </Button>
                          <Button 
                            variant="secondary" 
                            className="flex-1 flex items-center justify-center space-x-2"
                            onClick={() => handleFeedback(match.id, 'disliked')}
                          >
                            <span className="text-xl">❌</span>
                            <span>Not a Fit</span>
                          </Button>
                        </div>
                        <p className="text-xs text-gray-500 text-center">
                          Your feedback helps us improve recommendations
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="p-12 text-center">
            <div className="w-20 h-20 bg-gradient-to-br from-primary-100 to-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
              </svg>
            </div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-2">No Matches Yet</h3>
            <p className="text-gray-600 mb-6">
              We're analyzing properties based on your preferences. Check back soon!
            </p>
            <div className="flex justify-center space-x-4">
              <Button onClick={() => navigate('/profile/ideal-property')}>
                Set Your Preferences
              </Button>
              <Button variant="secondary" onClick={() => navigate('/marketplace')}>
                Browse Marketplace
              </Button>
            </div>
          </Card>
        )}
      </div>
    </div>
  )
}

export default PropertyMatches
