import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import LandingPage from './pages/LandingPage'
import LoginPage from './pages/LoginPage'
import SignupPage from './pages/SignupPage'
import VerifyEmailPage from './pages/VerifyEmailPage'
import OnboardingProfile from './pages/onboarding/Profile'
import OnboardingDocuments from './pages/onboarding/Documents'
import Dashboard from './pages/Dashboard'
import OwnerDashboard from './pages/dashboard/OwnerDashboard'
import PropertyManagementDashboard from './pages/dashboard/PropertyManagementDashboard'
import PropertyDetail from './pages/PropertyDetail'
import PropertyListingStep1 from './pages/property/PropertyListingStep1'
import PropertyListingStep2 from './pages/property/PropertyListingStep2'
import PropertyListingStep3 from './pages/property/PropertyListingStep3'
import PropertyListingStep4 from './pages/property/PropertyListingStep4'
import PropertyListingStep5 from './pages/property/PropertyListingStep5'
import ContractCreationStep1 from './pages/contract/ContractCreationStep1'
import ContractCreationStep2 from './pages/contract/ContractCreationStep2'
import ContractCreationStep3 from './pages/contract/ContractCreationStep3'
import PaymentSchedule from './pages/payments/PaymentSchedule'
import PaymentCheckout from './pages/payments/PaymentCheckout'
import Marketplace from './pages/marketplace/Marketplace'
import TenantDashboard from './pages/dashboard/TenantDashboard'
import TenantApplications from './pages/dashboard/TenantApplications'
import OwnerPropertyDetail from './pages/dashboard/OwnerPropertyDetail'
import OwnerAnalytics from './pages/dashboard/OwnerAnalytics'
import MaintenanceRequests from './pages/dashboard/MaintenanceRequests'
import MyProfile from './pages/dashboard/MyProfile'
import MyDocuments from './pages/dashboard/MyDocuments'
import MyContracts from './pages/dashboard/MyContracts'
import MyProperties from './pages/dashboard/MyProperties'
import MyPayments from './pages/dashboard/MyPayments'
import Chat from './pages/dashboard/Chat'
import PropertyMatches from './pages/dashboard/PropertyMatches'
import IdealPropertyProfiler from './pages/profile/IdealPropertyProfiler'
import ActivityLog from './pages/dashboard/ActivityLog'
import FinancialInsights from './pages/dashboard/FinancialInsights'
import Compliance from './pages/dashboard/Compliance'
import PropertyComparison from './pages/dashboard/PropertyComparison'
import SearchResults from './pages/SearchResults'
import GuestDashboard from './pages/explore-as-guest/Dashboard'
import GuestDocuments from './pages/explore-as-guest/Documents'
import { AuthProvider } from './context/AuthContext'

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="/verify-email" element={<VerifyEmailPage />} />
          <Route path="/onboarding/profile" element={<OnboardingProfile />} />
          <Route path="/onboarding/documents" element={<OnboardingDocuments />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/dashboard/tenant" element={<TenantDashboard />} />
          <Route path="/dashboard/tenant/applications" element={<TenantApplications />} />
          <Route path="/dashboard/owner" element={<OwnerDashboard />} />
          <Route path="/dashboard/owner/applications" element={<TenantApplications />} />
          <Route path="/dashboard/owner/analytics" element={<OwnerAnalytics />} />
          <Route path="/dashboard/maintenance" element={<MaintenanceRequests />} />
          <Route path="/dashboard/property/:property_id" element={<OwnerPropertyDetail />} />
          <Route path="/property/:id" element={<PropertyDetail />} />
          <Route path="/property/new/details" element={<PropertyListingStep1 />} />
          <Route path="/property/new/location" element={<PropertyListingStep2 />} />
          <Route path="/property/new/features" element={<PropertyListingStep3 />} />
          <Route path="/property/new/documents" element={<PropertyListingStep4 />} />
          <Route path="/property/new/review" element={<PropertyListingStep5 />} />
          <Route path="/contract/new/type-parties" element={<ContractCreationStep1 />} />
          <Route path="/contract/new/terms" element={<ContractCreationStep2 />} />
          <Route path="/contract/new/review-send" element={<ContractCreationStep3 />} />
          <Route path="/payments/schedule" element={<PaymentSchedule />} />
          <Route path="/payments/checkout" element={<PaymentCheckout />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/dashboard/profile" element={<MyProfile />} />
          <Route path="/dashboard/documents" element={<MyDocuments />} />
          <Route path="/dashboard/contracts" element={<MyContracts />} />
          <Route path="/dashboard/properties" element={<MyProperties />} />
          <Route path="/dashboard/payments" element={<MyPayments />} />
          <Route path="/dashboard/chat" element={<Chat />} />
          <Route path="/dashboard/matches" element={<PropertyMatches />} />
          <Route path="/profile/ideal-property" element={<IdealPropertyProfiler />} />
          <Route path="/dashboard/activity-log" element={<ActivityLog />} />
          <Route path="/dashboard/financial-insights" element={<FinancialInsights />} />
          <Route path="/dashboard/compliance" element={<Compliance />} />
          <Route path="/dashboard/property-comparison" element={<PropertyComparison />} />
          <Route path="/search" element={<SearchResults />} />
          <Route path="/explore-as-guest/dashboard" element={<GuestDashboard />} />
          <Route path="/explore-as-guest/documents" element={<GuestDocuments />} />
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default App

