import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";

// Utility function for progress calculation
const calculateProgress = (start, end) => {
  const now = new Date();
  const startDate = new Date(start);
  const endDate = new Date(end);
  
  if (isNaN(startDate) || isNaN(endDate)) return 0;
  if (now >= endDate) return 100;
  if (now <= startDate) return 0;
  
  const total = endDate - startDate;
  const elapsed = now - startDate;
  return Math.min(100, Math.max(0, Math.ceil((elapsed / total) * 100)));
};

// Utility function for safe date formatting
const formatDateSafe = (dateString) => {
  const date = new Date(dateString);
  return isNaN(date) ? 'Invalid Date' : date.toLocaleDateString('en-US', { 
    weekday: 'long', 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  });
};

const Dashboard = () => {
  const [subscription, setSubscription] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/my-subscription")
      .then((res) => {
        setSubscription(res.data);
        setError(null);
      })
      .catch((err) => {
        setError("Failed to load subscription data");
        setSubscription(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleBrowsePlans = () => {
    navigate("/plans");
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-gray-600 font-medium">Loading your subscription...</p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 p-4 md:p-6 lg:p-8">
        <div className="max-w-6xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-8 md:mb-12">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-4">
              My Dashboard
            </h1>
            <p className="text-gray-600 text-lg md:text-xl max-w-2xl mx-auto">
              {subscription ? "Manage your subscription plan and track your billing details" : "Unlock premium features with a subscription"}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
            {/* Main Content Area */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8 border border-gray-100 hover:shadow-2xl transition-all duration-300">
                {error ? (
                  <div className="text-center py-12">
                    <div className="w-24 h-24 mx-auto mb-6 bg-red-100 rounded-full flex items-center justify-center">
                      <svg className="w-12 h-12 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <h3 className="text-2xl font-bold text-gray-700 mb-3">Error Loading Subscription</h3>
                    <p className="text-gray-500 text-lg mb-6">{error}</p>
                    <button 
                      onClick={() => window.location.reload()}
                      className="bg-blue-500 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-600 transition-all duration-300"
                    >
                      Try Again
                    </button>
                  </div>
                ) : !subscription ? (
                  // Enhanced "No Subscription" Section
                  <div className="text-center py-8">
                    <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-br from-yellow-100 to-orange-100 rounded-full flex items-center justify-center">
                      <svg className="w-16 h-16 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
                      </svg>
                    </div>
                    
                    <h2 className="text-3xl font-bold text-gray-800 mb-4">
                      Become a Member Today!
                    </h2>
                    
                    <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
                      Join thousands of satisfied members who are already enjoying our premium features. 
                      Choose the plan that fits your needs and start your journey today!
                    </p>

                    {/* Benefits Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                      <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
                        <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center mx-auto mb-3">
                          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <h4 className="font-semibold text-gray-800 mb-1">Premium Features</h4>
                        <p className="text-sm text-gray-600">Access all exclusive features</p>
                      </div>
                      
                      <div className="bg-green-50 p-4 rounded-xl border border-green-100">
                        <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-3">
                          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <h4 className="font-semibold text-gray-800 mb-1">Priority Support</h4>
                        <p className="text-sm text-gray-600">24/7 dedicated support</p>
                      </div>
                      
                      <div className="bg-purple-50 p-4 rounded-xl border border-purple-100">
                        <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center mx-auto mb-3">
                          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <h4 className="font-semibold text-gray-800 mb-1">Cancel Anytime</h4>
                        <p className="text-sm text-gray-600">No long-term commitment</p>
                      </div>
                    </div>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                      <button 
                        onClick={handleBrowsePlans}
                        className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:-translate-y-1 shadow-lg"
                      >
                        View Membership Plans
                      </button>
                      <button 
                        onClick={() => navigate("/plans")}
                        className="bg-white text-gray-700 px-8 py-4 rounded-xl font-semibold border-2 border-gray-200 hover:border-gray-300 transition-all duration-300 shadow-lg"
                      >
                        Learn More
                      </button>
                    </div>

                    {/* Trust Indicators */}
                    <div className="mt-8 pt-6 border-t border-gray-200">
                      <p className="text-gray-500 text-sm mb-4">Trusted by 10,000+ members</p>
                      <div className="flex justify-center items-center space-x-6 text-gray-400">
                        <div className="flex items-center">
                          <svg className="w-4 h-4 text-green-500 mr-1" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          <span className="text-xs">30-day money back</span>
                        </div>
                        <div className="flex items-center">
                          <svg className="w-4 h-4 text-green-500 mr-1" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          <span className="text-xs">Secure payment</span>
                        </div>
                        <div className="flex items-center">
                          <svg className="w-4 h-4 text-green-500 mr-1" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          <span className="text-xs">24/7 support</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  // Existing Subscription Content
                  <>
                    {/* Plan Header */}
                    <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
                      <div>
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
                          {subscription.plan_id?.name || 'Unknown Plan'}
                        </h2>
                        <div className="flex items-center gap-4">
                          <span className="text-3xl font-bold text-gray-900">
                            ₹{subscription.plan_id?.price || '0'}
                          </span>
                          <span className="text-lg text-gray-600 bg-gray-100 px-3 py-1 rounded-full">
                            {subscription.plan_id?.duration || '0'} days
                          </span>
                        </div>
                      </div>
                      <span className={`px-6 py-3 rounded-full text-sm font-semibold mt-4 md:mt-0 ${
                        subscription.status === "active" 
                          ? "bg-gradient-to-r from-green-100 to-emerald-100 text-green-700 border border-green-200" 
                          : "bg-gradient-to-r from-red-100 to-pink-100 text-red-700 border border-red-200"
                      }`}>
                        {subscription.status?.toUpperCase() || 'UNKNOWN'}
                      </span>
                    </div>

                    {/* Progress Bar */}
                    {subscription.start_date && subscription.end_date && (
                      <div className="mb-8">
                        <div className="flex justify-between text-sm text-gray-600 mb-2">
                          <span>Subscription Progress</span>
                          <span>{calculateProgress(subscription.start_date, subscription.end_date)}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-3">
                          <div 
                            className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full transition-all duration-1000 ease-out"
                            style={{ 
                              width: `${calculateProgress(subscription.start_date, subscription.end_date)}%` 
                            }}
                          ></div>
                        </div>
                      </div>
                    )}

                    {/* Date Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-5 rounded-2xl border border-blue-100">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                            <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                          </div>
                          <span className="text-sm font-semibold text-gray-600">START DATE</span>
                        </div>
                        <p className="text-lg font-bold text-gray-800">
                          {formatDateSafe(subscription.start_date)}
                        </p>
                      </div>

                      <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-5 rounded-2xl border border-purple-100">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                            <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          </div>
                          <span className="text-sm font-semibold text-gray-600">END DATE</span>
                        </div>
                        <p className="text-lg font-bold text-gray-800">
                          {formatDateSafe(subscription.end_date)}
                        </p>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3">
                      <button 
                        onClick={() => navigate("/plans")}
                        className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 text-white py-4 px-6 rounded-xl font-semibold hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:-translate-y-1"
                      >
                        Upgrade Plan
                      </button>
                      <button className="flex-1 bg-white text-gray-700 py-4 px-6 rounded-xl font-semibold border-2 border-gray-200 hover:border-gray-300 transition-all duration-300">
                        Manage Billing
                      </button>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Sidebar - Features & Benefits */}
            <div className="space-y-6">
              {/* Features Card */}
              <div className="bg-white rounded-3xl shadow-xl p-6 border border-gray-100">
                <h3 className="text-xl font-bold text-gray-800 mb-4">
                  {subscription ? "Plan Features" : "Membership Benefits"}
                </h3>
                <div className="space-y-3">
                  {subscription ? (
                    <>
                      <div className="flex items-center gap-3 p-3 bg-green-50 rounded-xl">
                        <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                          <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <span className="text-gray-700 font-medium">Full access to all features</span>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-xl">
                        <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                          <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <span className="text-gray-700 font-medium">Priority support</span>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-xl">
                        <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center">
                          <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <span className="text-gray-700 font-medium">Advanced analytics</span>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center gap-3 p-3 bg-blue-50 rounded-xl">
                        <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                          <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <span className="text-gray-700 font-medium">Exclusive content access</span>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-green-50 rounded-xl">
                        <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                          <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <span className="text-gray-700 font-medium">Ad-free experience</span>
                      </div>
                      <div className="flex items-center gap-3 p-3 bg-purple-50 rounded-xl">
                        <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center">
                          <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <span className="text-gray-700 font-medium">Early feature access</span>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Support Card */}
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-3xl shadow-xl p-6 text-white">
                <h3 className="text-xl font-bold mb-3">Need Help?</h3>
                <p className="text-gray-300 mb-4">Our support team is here to help you with any questions.</p>
                <button className="w-full bg-white text-gray-800 py-3 px-4 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-300">
                  Contact Support
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;