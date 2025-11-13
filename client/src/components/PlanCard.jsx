import React from "react";

const PlanCard = ({ plan, onSubscribe, isPopular = false }) => {
  // Calculate daily price for value comparison
  const dailyPrice = plan.price / plan.duration;
  
  // Determine billing frequency
  const getBillingFrequency = (duration) => {
    if (duration === 30) return 'Billed monthly';
    if (duration === 90) return 'Billed quarterly';
    if (duration === 365) return 'Billed annually';
    return 'One-time payment';
  };

  // Calculate savings for longer durations
  const calculateSavings = () => {
    if (plan.duration <= 30) return null;
    
    const monthlyEquivalent = (plan.price / plan.duration) * 30;
    const monthlyPrice = plan.duration === 30 ? plan.price : monthlyEquivalent * 3; // Compare with 3 months
    const savings = Math.round((1 - (plan.price / (monthlyPrice * (plan.duration / 30)))) * 100);
    
    return savings > 0 ? savings : null;
  };

  const savings = calculateSavings();

  return (
    <div className={`relative bg-white p-8 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 border-2 flex flex-col justify-between group ${
      isPopular 
        ? 'border-blue-500 scale-105 bg-gradient-to-b from-white to-blue-50' 
        : 'border-gray-100 hover:border-blue-200'
    }`}>
      
      {/* Popular Badge */}
      {isPopular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
          <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-1 rounded-full text-sm font-semibold shadow-lg">
            Most Popular
          </div>
        </div>
      )}

      {/* Savings Badge */}
      {savings && (
        <div className="absolute -top-3 right-4 transform">
          <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg">
            Save {savings}%
          </div>
        </div>
      )}

      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-2 group-hover:text-gray-900 transition-colors">
          {plan.name}
        </h2>
        <div className="flex items-baseline justify-center gap-1 mb-3">
          <span className="text-4xl font-bold text-gray-900">₹{plan.price}</span>
          <span className="text-gray-500 text-sm">/{plan.duration} days</span>
        </div>
        {dailyPrice < 10 && (
          <p className="text-green-600 text-sm font-medium bg-green-50 px-3 py-1 rounded-full inline-block">
            ₹{dailyPrice.toFixed(2)}/day
          </p>
        )}
      </div>

      {/* Features List */}
      <div className="flex-1 mb-8">
        <ul className="space-y-4">
          {plan.features && plan.features.map((feature, index) => (
            <li key={index} className="flex items-start space-x-3">
              <div className={`flex-shrink-0 w-5 h-5 rounded-full flex items-center justify-center mt-0.5 ${
                isPopular ? 'bg-green-100' : 'bg-gray-100'
              }`}>
                <svg className={`w-3 h-3 ${isPopular ? 'text-green-600' : 'text-gray-600'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="text-gray-700 text-sm leading-relaxed">{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Subscribe Button */}
      <button
        onClick={() => onSubscribe(plan._id)}
        className={`w-full py-4 px-6 rounded-xl font-semibold transition-all duration-300 transform group-hover:scale-105 ${
          isPopular
            ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700 shadow-lg hover:shadow-xl'
            : 'bg-gray-900 text-white hover:bg-gray-800 hover:shadow-lg border-2 border-gray-900'
        }`}
      >
        {isPopular ? 'Get Started' : 'Subscribe Now'}
      </button>

      {/* Additional Info */}
      <div className="text-center mt-4">
        <p className="text-gray-500 text-xs">
          {getBillingFrequency(plan.duration)}
        </p>
      </div>
    </div>
  );
};

export default PlanCard;