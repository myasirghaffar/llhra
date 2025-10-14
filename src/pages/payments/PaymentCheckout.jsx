import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import Navbar from '../../components/layouts/Navbar'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import Card from '../../components/ui/Card'

const PaymentCheckout = () => {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const paymentId = searchParams.get('id')
  
  const [paymentData, setPaymentData] = useState({
    amount: 1200,
    paymentMethod: 'card',
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    cardholderName: '',
    billingAddress: {
      street: '',
      city: '',
      postalCode: '',
      country: 'Spain'
    },
    savePaymentMethod: false,
    autoPay: false
  })

  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState(1) // 1: Payment Details, 2: Confirmation, 3: Success

  // Mock payment data
  const paymentInfo = {
    1: { amount: 1200, description: 'Monthly rent - Modern Apartment', dueDate: '2025-01-15' },
    2: { amount: 2400, description: 'Security deposit - Luxury Penthouse', dueDate: '2025-01-10' },
    3: { amount: 150, description: 'Maintenance fee - Kitchen repair', dueDate: '2025-01-05' }
  }

  const currentPayment = paymentInfo[paymentId] || paymentInfo[1]

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    
    if (name.includes('.')) {
      const [parent, child] = name.split('.')
      setPaymentData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }))
    } else {
      setPaymentData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }))
    }
  }

  const handleCardNumberChange = (e) => {
    let value = e.target.value.replace(/\D/g, '')
    value = value.replace(/(\d{4})(?=\d)/g, '$1 ')
    setPaymentData(prev => ({ ...prev, cardNumber: value }))
  }

  const handleExpiryChange = (e) => {
    let value = e.target.value.replace(/\D/g, '')
    if (value.length >= 2) {
      value = value.substring(0, 2) + '/' + value.substring(2, 4)
    }
    setPaymentData(prev => ({ ...prev, expiryDate: value }))
  }

  const handlePayment = async () => {
    setLoading(true)
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 3000))
    
    setLoading(false)
    setStep(3) // Show success
  }

  const handleBack = () => {
    if (step === 1) {
      navigate('/payments/schedule')
    } else {
      setStep(step - 1)
    }
  }

  if (step === 3) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Card className="p-8 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Payment Successful!
            </h1>
            
            <p className="text-gray-600 mb-6">
              Your payment of €{currentPayment.amount} has been processed successfully.
            </p>
            
            <div className="bg-gray-50 p-6 rounded-lg mb-6">
              <h3 className="font-semibold text-gray-900 mb-2">Payment Details</h3>
              <div className="text-sm text-gray-600 space-y-1">
                <p><strong>Amount:</strong> €{currentPayment.amount}</p>
                <p><strong>Description:</strong> {currentPayment.description}</p>
                <p><strong>Transaction ID:</strong> TXN-{Date.now()}</p>
                <p><strong>Date:</strong> {new Date().toLocaleDateString()}</p>
              </div>
            </div>
            
            <div className="flex gap-4">
              <Button variant="secondary" onClick={() => navigate('/payments/schedule')}>
                View Payment Schedule
              </Button>
              <Button onClick={() => navigate('/dashboard')}>
                Go to Dashboard
              </Button>
            </div>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-700">
              {step === 1 ? 'Payment Details' : 'Review & Confirm'}
            </span>
            <span className="text-sm font-medium text-gray-700">Step {step} of 2</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-primary-600 h-2 rounded-full transition-all duration-300" 
              style={{ width: `${(step / 2) * 100}%` }}
            ></div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Payment Form */}
          <div className="lg:col-span-2">
            <Card className="p-8">
              <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">
                  Payment Checkout
                </h1>
                <p className="text-gray-600">
                  Complete your payment securely
                </p>
              </div>

              {step === 1 ? (
                <form onSubmit={(e) => { e.preventDefault(); setStep(2); }}>
                  {/* Payment Method Selection */}
                  <div className="mb-8">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Method</h3>
                    <div className="grid md:grid-cols-3 gap-4">
                      <label className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all duration-200 hover:border-primary-300 ${
                        paymentData.paymentMethod === 'card'
                          ? 'border-primary-500 bg-primary-50'
                          : 'border-gray-200 hover:bg-gray-50'
                      }`}>
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="card"
                          checked={paymentData.paymentMethod === 'card'}
                          onChange={handleInputChange}
                          className="sr-only"
                        />
                        <div className="text-center">
                          <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                            <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                            </svg>
                          </div>
                          <h4 className="font-semibold text-gray-900">Credit Card</h4>
                        </div>
                      </label>

                      <label className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all duration-200 hover:border-primary-300 ${
                        paymentData.paymentMethod === 'bank'
                          ? 'border-primary-500 bg-primary-50'
                          : 'border-gray-200 hover:bg-gray-50'
                      }`}>
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="bank"
                          checked={paymentData.paymentMethod === 'bank'}
                          onChange={handleInputChange}
                          className="sr-only"
                        />
                        <div className="text-center">
                          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                            <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                            </svg>
                          </div>
                          <h4 className="font-semibold text-gray-900">Bank Transfer</h4>
                        </div>
                      </label>

                      <label className={`flex items-center p-4 border-2 rounded-xl cursor-pointer transition-all duration-200 hover:border-primary-300 ${
                        paymentData.paymentMethod === 'paypal'
                          ? 'border-primary-500 bg-primary-50'
                          : 'border-gray-200 hover:bg-gray-50'
                      }`}>
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="paypal"
                          checked={paymentData.paymentMethod === 'paypal'}
                          onChange={handleInputChange}
                          className="sr-only"
                        />
                        <div className="text-center">
                          <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mx-auto mb-2">
                            <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1" />
                            </svg>
                          </div>
                          <h4 className="font-semibold text-gray-900">PayPal</h4>
                        </div>
                      </label>
                    </div>
                  </div>

                  {/* Card Details */}
                  {paymentData.paymentMethod === 'card' && (
                    <div className="mb-8">
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Card Details</h3>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="md:col-span-2">
                          <Input
                            type="text"
                            name="cardNumber"
                            label="Card Number"
                            placeholder="1234 5678 9012 3456"
                            value={paymentData.cardNumber}
                            onChange={handleCardNumberChange}
                            maxLength={19}
                            required
                          />
                        </div>
                        
                        <Input
                          type="text"
                          name="cardholderName"
                          label="Cardholder Name"
                          placeholder="John Doe"
                          value={paymentData.cardholderName}
                          onChange={handleInputChange}
                          required
                        />
                        
                        <Input
                          type="text"
                          name="expiryDate"
                          label="Expiry Date"
                          placeholder="MM/YY"
                          value={paymentData.expiryDate}
                          onChange={handleExpiryChange}
                          maxLength={5}
                          required
                        />
                        
                        <Input
                          type="text"
                          name="cvv"
                          label="CVV"
                          placeholder="123"
                          value={paymentData.cvv}
                          onChange={handleInputChange}
                          maxLength={4}
                          required
                        />
                      </div>
                    </div>
                  )}

                  {/* Billing Address */}
                  <div className="mb-8">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Billing Address</h3>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="md:col-span-2">
                        <Input
                          type="text"
                          name="billingAddress.street"
                          label="Street Address"
                          placeholder="123 Main Street"
                          value={paymentData.billingAddress.street}
                          onChange={handleInputChange}
                          required
                        />
                      </div>
                      
                      <Input
                        type="text"
                        name="billingAddress.city"
                        label="City"
                        placeholder="Madrid"
                        value={paymentData.billingAddress.city}
                        onChange={handleInputChange}
                        required
                      />
                      
                      <Input
                        type="text"
                        name="billingAddress.postalCode"
                        label="Postal Code"
                        placeholder="28001"
                        value={paymentData.billingAddress.postalCode}
                        onChange={handleInputChange}
                        required
                      />
                      
                      <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Country
                        </label>
                        <select
                          name="billingAddress.country"
                          value={paymentData.billingAddress.country}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all duration-200 outline-none"
                          required
                        >
                          <option value="Spain">Spain</option>
                          <option value="Portugal">Portugal</option>
                          <option value="France">France</option>
                          <option value="Germany">Germany</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  {/* Payment Options */}
                  <div className="mb-8">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Options</h3>
                    <div className="space-y-4">
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          name="savePaymentMethod"
                          checked={paymentData.savePaymentMethod}
                          onChange={handleInputChange}
                          className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
                        />
                        <span className="ml-2 text-gray-700">Save this payment method for future use</span>
                      </label>
                      
                      <label className="flex items-center">
                        <input
                          type="checkbox"
                          name="autoPay"
                          checked={paymentData.autoPay}
                          onChange={handleInputChange}
                          className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
                        />
                        <span className="ml-2 text-gray-700">Enable AutoPay for this payment type</span>
                      </label>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={handleBack}
                      className="flex-1"
                    >
                      Cancel
                    </Button>
                    <Button
                      type="submit"
                      className="flex-1"
                    >
                      Review Payment
                    </Button>
                  </div>
                </form>
              ) : (
                /* Review & Confirm Step */
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-6">Review Your Payment</h3>
                  
                  <div className="space-y-6">
                    {/* Payment Summary */}
                    <div className="bg-gray-50 p-6 rounded-lg">
                      <h4 className="font-semibold text-gray-900 mb-4">Payment Summary</h4>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span className="text-gray-600">Amount</span>
                          <span className="font-semibold">€{currentPayment.amount}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Description</span>
                          <span className="font-semibold">{currentPayment.description}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-600">Payment Method</span>
                          <span className="font-semibold capitalize">{paymentData.paymentMethod}</span>
                        </div>
                        <div className="border-t pt-2 mt-4">
                          <div className="flex justify-between text-lg font-bold">
                            <span>Total</span>
                            <span>€{currentPayment.amount}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Security Notice */}
                    <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                      <div className="flex items-start space-x-4">
                        <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                          </svg>
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900 mb-2">Secure Payment</h3>
                          <p className="text-sm text-gray-700">
                            Your payment is processed securely using industry-standard encryption. 
                            We never store your full card details.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4 mt-8">
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={handleBack}
                      className="flex-1"
                    >
                      Back to Details
                    </Button>
                    <Button
                      onClick={handlePayment}
                      disabled={loading}
                      className="flex-1"
                    >
                      {loading ? (
                        <div className="flex items-center justify-center space-x-2">
                          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                          <span>Processing Payment...</span>
                        </div>
                      ) : (
                        `Pay €${currentPayment.amount}`
                      )}
                    </Button>
                  </div>
                </div>
              )}
            </Card>
          </div>

          {/* Payment Summary Sidebar */}
          <div className="space-y-6">
            <Card className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Details</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Amount</span>
                  <span className="font-semibold">€{currentPayment.amount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Due Date</span>
                  <span className="font-semibold">{new Date(currentPayment.dueDate).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Payment Method</span>
                  <span className="font-semibold capitalize">{paymentData.paymentMethod}</span>
                </div>
                <div className="border-t pt-3 mt-4">
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span>€{currentPayment.amount}</span>
                  </div>
                </div>
              </div>
            </Card>

            {/* Payment Protection */}
            <Card className="p-6 bg-blue-50 border-blue-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Protection</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-start space-x-2">
                  <svg className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  <p className="text-gray-700">SSL encrypted secure payment</p>
                </div>
                <div className="flex items-start space-x-2">
                  <svg className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  <p className="text-gray-700">PCI DSS compliant processing</p>
                </div>
                <div className="flex items-start space-x-2">
                  <svg className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  <p className="text-gray-700">Money-back guarantee</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export default PaymentCheckout
