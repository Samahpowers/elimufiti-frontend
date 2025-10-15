import React, { useState } from 'react';
import { X, Smartphone, CreditCard, CheckCircle, AlertCircle } from 'lucide-react';

export default function MpesaPaymentModal({ isOpen, onClose, selectedPlan, onPaymentSuccess, onPaymentInitiate }) {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState(null);

  if (!isOpen || !selectedPlan) return null;

  const handlePayment = async (e) => {
    e.preventDefault();
    setIsProcessing(true);
    setPaymentStatus(null);

    try {
      // TODO: Replace with your actual M-Pesa integration
      const success = await onPaymentInitiate(phoneNumber, selectedPlan.amount, selectedPlan.id);
      
      if (success) {
        setPaymentStatus('success');
        setTimeout(() => {
          onPaymentSuccess();
        }, 2000);
      } else {
        setPaymentStatus('error');
      }
    } catch (error) {
      setPaymentStatus('error');
    } finally {
      setIsProcessing(false);
    }
  };

  const formatPhoneNumber = (value) => {
    // Remove all non-digits
    const digits = value.replace(/\D/g, '');
    
    // Format as Kenyan number
    if (digits.startsWith('254')) {
      return digits;
    } else if (digits.startsWith('0')) {
      return '254' + digits.slice(1);
    } else if (digits.startsWith('7') || digits.startsWith('1')) {
      return '254' + digits;
    }
    
    return digits;
  };

  const handlePhoneChange = (e) => {
    const formatted = formatPhoneNumber(e.target.value);
    setPhoneNumber(formatted);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-md w-full">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <div className="flex items-center">
            <Smartphone className="h-6 w-6 text-green-600 mr-3" />
            <h2 className="text-xl font-semibold text-gray-900">M-Pesa Payment</h2>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Plan Summary */}
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="font-medium text-gray-900">{selectedPlan.name} Plan</span>
              <span className="text-lg font-bold text-gray-900">{selectedPlan.price}</span>
            </div>
            <p className="text-sm text-gray-600">Monthly subscription</p>
          </div>

          {/* Payment Status */}
          {paymentStatus === 'success' && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
              <div className="flex items-center">
                <CheckCircle className="h-5 w-5 text-green-600 mr-3" />
                <div>
                  <h4 className="text-sm font-medium text-green-800">Payment Successful!</h4>
                  <p className="text-sm text-green-700">Your subscription has been activated.</p>
                </div>
              </div>
            </div>
          )}

          {paymentStatus === 'error' && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
              <div className="flex items-center">
                <AlertCircle className="h-5 w-5 text-red-600 mr-3" />
                <div>
                  <h4 className="text-sm font-medium text-red-800">Payment Failed</h4>
                  <p className="text-sm text-red-700">Please try again or contact support.</p>
                </div>
              </div>
            </div>
          )}

          {/* Payment Form */}
          {paymentStatus !== 'success' && (
            <form onSubmit={handlePayment}>
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  M-Pesa Phone Number
                </label>
                <div className="relative">
                  <Smartphone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                  <input
                    type="tel"
                    value={phoneNumber}
                    onChange={handlePhoneChange}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                    placeholder="254712345678"
                    required
                    disabled={isProcessing}
                  />
                </div>
                <p className="text-xs text-gray-500 mt-1">
                  Enter your M-Pesa registered phone number
                </p>
              </div>

              {/* Instructions */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <h4 className="text-sm font-medium text-blue-800 mb-2">Payment Instructions:</h4>
                <ol className="text-sm text-blue-700 space-y-1">
                  <li>1. Click "Pay with M-Pesa" below</li>
                  <li>2. Check your phone for M-Pesa prompt</li>
                  <li>3. Enter your M-Pesa PIN to complete payment</li>
                  <li>4. Wait for confirmation message</li>
                </ol>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isProcessing || !phoneNumber}
                className={`w-full py-3 px-4 rounded-lg font-medium transition-colors flex items-center justify-center ${
                  isProcessing || !phoneNumber
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-green-600 text-white hover:bg-green-700'
                }`}
              >
                {isProcessing ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                    Processing Payment...
                  </>
                ) : (
                  <>
                    <CreditCard className="h-4 w-4 mr-2" />
                    Pay with M-Pesa
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}