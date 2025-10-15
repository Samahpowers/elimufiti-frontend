import React, { useState } from 'react';
import { X, Check, Star, CreditCard } from 'lucide-react';
import MpesaPaymentModal from './MpesaPaymentModal';

export default function SubscriptionModal({ isOpen, onClose, user, onSubscribe, onPaymentInitiate }) {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [showPayment, setShowPayment] = useState(false);

  if (!isOpen) return null;

  const plans = [
    {
      id: 'premium',
      name: 'Premium',
      price: 'KSh 1,200',
      amount: 1200,
      period: 'month',
      features: [
        'Unlimited resource downloads',
        'Premium assessments and marking schemes',
        'Advanced lesson plans',
        'Priority customer support',
        'Early access to new resources',
        'Detailed analytics and reports'
      ],
      popular: true
    },
    {
      id: 'school',
      name: 'School License',
      price: 'KSh 5,000',
      amount: 5000,
      period: 'month',
      features: [
        'Everything in Premium',
        'Multiple teacher accounts (up to 20)',
        'School branding and customization',
        'Dedicated account manager',
        'Bulk resource management',
        'Custom training sessions',
        'Priority technical support'
      ],
      popular: false
    }
  ];

  const handlePlanSelect = (plan) => {
    setSelectedPlan(plan);
    setShowPayment(true);
  };

  const handlePaymentSuccess = () => {
    onSubscribe(selectedPlan.id);
    setShowPayment(false);
    onClose();
  };

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Choose Your Plan</h2>
              <p className="text-gray-600 mt-1">Unlock premium features and unlimited access</p>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Plans */}
          <div className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {plans.map((plan) => (
                <div
                  key={plan.id}
                  className={`relative border-2 rounded-lg p-6 ${
                    plan.popular
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 bg-white'
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <span className="bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-medium flex items-center">
                        <Star className="h-4 w-4 mr-1 fill-current" />
                        Most Popular
                      </span>
                    </div>
                  )}

                  <div className="text-center mb-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                    <div className="text-3xl font-bold text-gray-900 mb-1">
                      {plan.price}
                      <span className="text-lg font-normal text-gray-600">/{plan.period}</span>
                    </div>
                  </div>

                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <Check className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => handlePlanSelect(plan)}
                    className={`w-full py-3 px-4 rounded-lg font-medium transition-colors flex items-center justify-center ${
                      plan.popular
                        ? 'bg-blue-600 text-white hover:bg-blue-700'
                        : 'bg-gray-900 text-white hover:bg-gray-800'
                    }`}
                  >
                    <CreditCard className="h-4 w-4 mr-2" />
                    Choose {plan.name}
                  </button>
                </div>
              ))}
            </div>

            {/* Current Plan Info */}
            {user && (
              <div className="mt-8 p-4 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-gray-900">Current Plan</h4>
                    <p className="text-gray-600 capitalize">
                      {user.subscription || 'Free'} Plan
                    </p>
                  </div>
                  {user.subscription && (
                    <span className="text-green-600 font-medium">Active</span>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Payment Modal */}
      <MpesaPaymentModal
        isOpen={showPayment}
        onClose={() => setShowPayment(false)}
        selectedPlan={selectedPlan}
        onPaymentSuccess={handlePaymentSuccess}
        onPaymentInitiate={onPaymentInitiate}
      />
    </>
  );
}