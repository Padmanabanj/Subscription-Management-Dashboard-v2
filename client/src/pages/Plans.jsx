import { useEffect, useState } from "react";
import api from "../api/axios";
import Navbar from "../components/Navbar";
import PlanCard from "../components/PlanCard";
import { useNavigate } from "react-router-dom";

const Plans = () => {
  const [plans, setPlans] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    api.get("/plans")
      .then((res) => {
        setPlans(res.data);
        setError(null);
      })
      .catch((err) => {
        setError("Failed to load plans. Please try again later.");
        console.error("Plans loading error:", err);
      })
      .finally(() => setIsLoading(false));
  }, []);

  const handleSubscribe = async (id) => {
    try {
      await api.post(`/subscribe/${id}`);
      alert("✅ Subscribed successfully!");
      navigate("/dashboard");
    } catch (err) {
      if (err.response?.status === 401) {
        alert("❌ Please log in to subscribe.");
        navigate("/login", { state: { from: "/plans" } });
      } else {
        alert("❌ Subscription failed. Please try again.");
      }
    }
  };

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 py-8 px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="max-w-7xl mx-auto text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Choose Your Plan
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Select the perfect subscription plan that fits your needs. 
            All plans include our core features with flexible duration options.
          </p>
        </div>

        {/* Error State */}
        {error && (
          <div className="max-w-2xl mx-auto mb-8">
            <div className="bg-red-50 border border-red-200 rounded-3xl p-6 text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-red-800 mb-2">Unable to Load Plans</h3>
              <p className="text-red-600 mb-4">{error}</p>
              <button 
                onClick={() => window.location.reload()}
                className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition-colors"
              >
                Try Again
              </button>
            </div>
          </div>
        )}

        {/* Loading State */}
        {isLoading ? (
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((skeleton) => (
                <div key={skeleton} className="bg-white rounded-3xl shadow-lg p-8 animate-pulse">
                  <div className="h-6 bg-gray-200 rounded mb-4"></div>
                  <div className="h-8 bg-gray-200 rounded mb-6"></div>
                  <div className="space-y-3 mb-8">
                    <div className="h-4 bg-gray-200 rounded"></div>
                    <div className="h-4 bg-gray-200 rounded"></div>
                    <div className="h-4 bg-gray-200 rounded w-3/4"></div>
                  </div>
                  <div className="h-12 bg-gray-200 rounded"></div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <>
            {/* Plans Grid */}
            {plans.length > 0 && (
              <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {plans.map((plan, index) => (
                    <PlanCard 
                      key={plan._id} 
                      plan={plan} 
                      onSubscribe={handleSubscribe}
                      isPopular={index === 1} // Make middle card popular
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Empty State */}
            {plans.length === 0 && !error && (
              <div className="max-w-2xl mx-auto text-center">
                <div className="bg-white rounded-3xl shadow-lg p-12">
                  <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-3">No Plans Available</h3>
                  <p className="text-gray-600 mb-6">There are no subscription plans available at the moment.</p>
                  <button 
                    onClick={() => window.location.reload()}
                    className="bg-blue-500 text-white px-6 py-3 rounded-lg hover:bg-blue-600 transition-colors"
                  >
                    Check Again
                  </button>
                </div>
              </div>
            )}

            {/* Features Comparison */}
            {plans.length > 0 && (
              <div className="max-w-4xl mx-auto mt-16">
                <div className="bg-white rounded-3xl shadow-lg p-8">
                  <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
                    Plan Comparison
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-sm">
                    <div className="md:col-span-1">
                      <h3 className="font-semibold text-gray-900 mb-4">Features</h3>
                      <div className="space-y-4 text-gray-600">
                        <p>Core Features</p>
                        <p>Priority Support</p>
                        <p>Advanced Analytics</p>
                        <p>Customization</p>
                        <p>API Access</p>
                      </div>
                    </div>
                    {plans.map((plan, index) => (
                      <div key={plan._id} className="text-center">
                        <h4 className="font-semibold text-gray-900 mb-4">{plan.name}</h4>
                        <div className="space-y-4 text-gray-600">
                          <p>✅</p>
                          <p>{index >= 1 ? "✅" : "❌"}</p>
                          <p>{index >= 1 ? "✅" : "❌"}</p>
                          <p>{index >= 2 ? "✅" : "❌"}</p>
                          <p>{index >= 2 ? "✅" : "❌"}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* FAQ Section */}
            <div className="max-w-4xl mx-auto mt-16">
              <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
                Frequently Asked Questions
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  {
                    question: "Can I change my plan later?",
                    answer: "Yes, you can upgrade or downgrade your plan at any time."
                  },
                  {
                    question: "Is there a free trial?",
                    answer: "We offer a 14-day free trial on all annual plans."
                  },
                  {
                    question: "What payment methods do you accept?",
                    answer: "We accept all major credit cards, PayPal, and bank transfers."
                  },
                  {
                    question: "Can I cancel anytime?",
                    answer: "Yes, you can cancel your subscription at any time without fees."
                  }
                ].map((faq, index) => (
                  <div key={index} className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                    <h3 className="font-semibold text-gray-900 mb-2">{faq.question}</h3>
                    <p className="text-gray-600 text-sm">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Section */}
            <div className="max-w-4xl mx-auto mt-16 text-center">
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl p-8 text-white">
                <h2 className="text-3xl font-bold mb-4">
                  Still have questions?
                </h2>
                <p className="text-blue-100 text-lg mb-6">
                  Our team is here to help you choose the right plan for your needs.
                </p>
                <button className="bg-white text-blue-600 px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-200 transform hover:-translate-y-1">
                  Contact Sales
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
};

export default Plans;