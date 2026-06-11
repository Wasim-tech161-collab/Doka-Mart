import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { User, Truck, CheckCircle2, Loader2, CheckCircle, CreditCard, Smartphone } from 'lucide-react';

const ProfessionalCheckout = () => {
  const { cart, cartTotal, clearCart } = useCart();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState('eSewa');

  const handlePay = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      clearCart();
    }, 2500);
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen bg-[#050505] flex items-center justify-center p-8">
        <div className="bg-[#0d0d10] p-12 rounded-3xl border border-[#1a1a1f] text-center max-w-md shadow-2xl">
          <div className="bg-green-500/10 p-6 rounded-full inline-block mb-6 animate-bounce">
            <CheckCircle className="w-20 h-20 text-green-500" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-2">Payment Successful!</h2>
          <p className="text-gray-400 mb-8">Your order has been confirmed.</p>
          <button onClick={() => window.location.href = '/'} className="w-full bg-orange-600 py-4 rounded-xl font-bold hover:bg-orange-500 transition">
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#050505] min-h-screen text-white p-6 md:p-12 font-sans">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        <div className="lg:col-span-2 space-y-6">
          <h1 className="text-3xl font-bold mb-8">Checkout</h1>

          {/* Contact Section */}
          <section className="bg-[#0d0d10] border border-[#1a1a1f] p-8 rounded-3xl">
            <h2 className="text-lg font-semibold text-orange-500 mb-6 flex items-center gap-2">
              <User className="w-5 h-5" /> 1. Contact Information
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <input placeholder="First Name" className="bg-[#161619] border border-[#2d2d33] rounded-xl p-4 outline-none focus:border-orange-500" />
              <input placeholder="Last Name" className="bg-[#161619] border border-[#2d2d33] rounded-xl p-4 outline-none focus:border-orange-500" />
              <input placeholder="Phone Number" className="col-span-2 bg-[#161619] border border-[#2d2d33] rounded-xl p-4 outline-none focus:border-orange-500" />
              <input placeholder="Email Address" className="col-span-2 bg-[#161619] border border-[#2d2d33] rounded-xl p-4 outline-none focus:border-orange-500" />
            </div>
          </section>

          {/* Payment Method Selection */}
          <section className="bg-[#0d0d10] border border-[#1a1a1f] p-8 rounded-3xl">
            <h2 className="text-lg font-semibold text-orange-500 mb-6 flex items-center gap-2">
              <CreditCard className="w-5 h-5" /> 3. Payment Method
            </h2>
            <div className="grid grid-cols-2 gap-4">
              {['eSewa', 'PhonePe', 'Credit/Debit Card', 'Cash On Delivery'].map((method) => (
                <button 
                  key={method} 
                  onClick={() => setSelectedPayment(method)}
                  className={`p-4 rounded-xl border-2 transition-all ${selectedPayment === method ? 'border-orange-500 bg-orange-900/20' : 'border-[#2d2d33] bg-[#161619]'}`}
                >
                  {method}
                </button>
              ))}
            </div>
          </section>
        </div>

        {/* Summary Sidebar */}
        <aside className="bg-[#0d0d10] border border-[#1a1a1f] p-8 rounded-3xl h-fit sticky top-8 shadow-2xl">
          <h2 className="text-xl font-bold mb-6">Order Summary</h2>
          <div className="space-y-4 mb-8">
            {cart.map(item => (
              <div key={item.id} className="flex justify-between text-sm text-gray-400">
                <span>{item.name}</span>
                <span className="font-medium text-white">₹{item.price.toLocaleString()}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-[#1a1a1f] pt-6 mb-8 text-lg font-bold flex justify-between">
            <span>Total</span>
            <span className="text-2xl text-orange-500">₹{cartTotal.toLocaleString()}</span>
          </div>
          <button 
            onClick={handlePay} 
            disabled={isProcessing}
            className="w-full bg-orange-600 hover:bg-orange-500 py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 transition"
          >
            {isProcessing ? <><Loader2 className="w-5 h-5 animate-spin" /> Processing...</> : <><CheckCircle2 className="w-5 h-5" /> Pay via {selectedPayment}</>}
          </button>
        </aside>
      </div>
    </div>
  );
};

export default ProfessionalCheckout;