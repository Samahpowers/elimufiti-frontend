import React from 'react';
import { Star, Check, ArrowRight } from 'lucide-react';

export default function SubscriptionCTA({ onShowSubscription }) {
  return (
    <div className="bg-gradient-to-r from-blue-600 to-purple-600 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center text-white mb-12">
          <div className="flex justify-center mb-4">
            <Star className="h-8 w-8 text-yellow-400 fill-current" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Unlock Premium Resources
          </h2>
          <p className="text-xl opacity-90 max-w-2xl mx-auto">
            Get unlimited access to premium lesson plans, assessments, and exclusive teaching materials
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Free Plan */}
          <div className="bg-white rounded-lg p-6 text-gray-900">
            <h3 className="text-xl font-semibold mb-4">Free Access</h3>
            <div className="text-3xl font-bold mb-4">KSh 0<span className="text-sm font-normal">/month</span></div>
            <ul className="space-y-3 mb-6">
              <li className="flex items-center">
                <Check className="h-5 w-5 text-green-500 mr-2" />
                <span>Limited resource downloads</span>
              </li>
              <li className="flex items-center">
                <Check className="h-5 w-5 text-green-500 mr-2" />
                <span>Basic lesson plans</span>
              </li>
              <li className="flex items-center">
                <Check className="h-5 w-5 text-green-500 mr-2" />
                <span>Community support</span>
              </li>
            </ul>
            <button className="w-full bg-gray-100 text-gray-900 py-2 px-4 rounded-lg font-semibold hover:bg-gray-200 transition-colors">
              Current Plan
            </button>
          </div>

          {/* Premium Plan */}
          <div className="bg-white rounded-lg p-6 text-gray-900 border-4 border-yellow-400 relative">
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
              <span className="bg-yellow-400 text-gray-900 px-4 py-1 rounded-full text-sm font-semibold">
                Most Popular
              </span>
            </div>
            <h3 className="text-xl font-semibold mb-4">Premium</h3>
            <div className="text-3xl font-bold mb-4">KSh 1,200<span className="text-sm font-normal">/month</span></div>
            <ul className="space-y-3 mb-6">
              <li className="flex items-center">
                <Check className="h-5 w-5 text-green-500 mr-2" />
                <span>Unlimited downloads</span>
              </li>
              <li className="flex items-center">
                <Check className="h-5 w-5 text-green-500 mr-2" />
                <span>Premium assessments</span>
              </li>
              <li className="flex items-center">
                <Check className="h-5 w-5 text-green-500 mr-2" />
                <span>Detailed marking schemes</span>
              </li>
              <li className="flex items-center">
                <Check className="h-5 w-5 text-green-500 mr-2" />
                <span>Priority support</span>
              </li>
            </ul>
            <button 
              onClick={onShowSubscription}
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center"
            >
              Upgrade Now
              <ArrowRight className="h-4 w-4 ml-2" />
            </button>
          </div>

          {/* School Plan */}
          <div className="bg-white rounded-lg p-6 text-gray-900">
            <h3 className="text-xl font-semibold mb-4">School License</h3>
            <div className="text-3xl font-bold mb-4">KSh 5,000<span className="text-sm font-normal">/month</span></div>
            <ul className="space-y-3 mb-6">
              <li className="flex items-center">
                <Check className="h-5 w-5 text-green-500 mr-2" />
                <span>Everything in Premium</span>
              </li>
              <li className="flex items-center">
                <Check className="h-5 w-5 text-green-500 mr-2" />
                <span>Multiple teacher accounts</span>
              </li>
              <li className="flex items-center">
                <Check className="h-5 w-5 text-green-500 mr-2" />
                <span>School branding</span>
              </li>
              <li className="flex items-center">
                <Check className="h-5 w-5 text-green-500 mr-2" />
                <span>Dedicated support</span>
              </li>
            </ul>
            <button 
              onClick={onShowSubscription}
              className="w-full bg-purple-600 text-white py-2 px-4 rounded-lg font-semibold hover:bg-purple-700 transition-colors"
            >
              Contact Sales
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}