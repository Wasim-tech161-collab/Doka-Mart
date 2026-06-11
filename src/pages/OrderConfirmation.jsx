import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const OrderConfirmation = ({ deliveryDetails }) => {
  return (
    <div className="container mx-auto px-4 py-20 text-center text-white">
      <div className="max-w-md mx-auto bg-gray-900 border border-gray-800 p-10 rounded-3xl shadow-2xl">
        <CheckCircle2 className="w-20 h-20 text-green-500 mx-auto mb-6" />
        <h1 className="text-3xl font-black mb-4">Order Confirmed!</h1>
        <p className="text-gray-400 mb-8">
          Thank you, <span className="font-bold text-white">{deliveryDetails.name}</span>. 
          Your gear is being processed and will be shipped to:
        </p>
        
        <div className="bg-gray-800 p-6 rounded-xl text-left space-y-2 mb-8">
          <p className="text-xs uppercase text-gray-500 font-bold tracking-widest">Shipping To</p>
          <p className="font-semibold">{deliveryDetails.address}</p>
          <p className="font-semibold">{deliveryDetails.city}, {deliveryDetails.zip}</p>
        </div>

        <button 
          onClick={() => window.location.href = '/'}
          className="w-full py-3 bg-orange-600 rounded-xl font-bold hover:bg-orange-700 transition"
        >
          Return to Store
        </button>
      </div>
    </div>
  );
};

export default OrderConfirmation;