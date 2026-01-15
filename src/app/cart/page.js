'use client';

import { useCart } from '@/app/context/CartContext';
import CartItem from '../components/CartItem';
import Link from 'next/link';
import { useState } from 'react';

export default function Cart() {
  const { cart, uptdateQuantity, addToCart, getTotal, getCount, clearCart } = useCart();
  const [status, setStatus] = useState('');

  const handleCheckout = async () => {
    setStatus('');

    const res = await fetch('/api/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ cart, total: getTotal() }),
    });

    if (res.ok) {
      setStatus('Order successful! Thank you for your purchase 😊');
      clearCart();
    } else {
      setStatus('Error processing order – please try again');
    }
  };

  if (cart.length === 0) {
    return (
      <main className="min-h-screen bg-white py-20 px-4 text-center mt-20">
        <h1 className="text-5xl font-bold text-gray-900 mb-8">Your Cart is Empty</h1>
        <p className="text-xl text-gray-600 mb-12">Start shopping and add some amazing products!</p>
        <Link href="/" className="px-12 py-6 bg-blue-600 text-white text-xl font-semibold rounded-lg hover:bg-blue-700 transition">
          Continue Shopping
        </Link>
        {status && <p className="text-green-600 text-2xl mt-8">{status}</p>}
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white py-20 px-4 mt-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl font-bold text-center text-gray-900 mb-12">
          Shopping Cart ({getCount()} items)
        </h1>

        <div className="grid md:grid-cols-3 gap-12">
          <div className="md:col-span-2 space-y-8">
            {cart.map(item => (
              <CartItem key={item.id} item={item} add={addToCart} remove={uptdateQuantity} />
            ))}
          </div>
          
          <div className="bg-gray-50 rounded-2xl shadow-xl p-8 h-fit">
            <h2 className="text-3xl font-bold text-gray-900 mb-8">Order Summary</h2>
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-xl">
                <span>Subtotal</span>
                <span>${getTotal().toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-xl">
                <span>Shipping</span>
                <span>Free</span>
              </div>
              <div className="flex justify-between text-3xl font-bold pt-6 border-t border-gray-300">
                <span>Total</span>
                <span className="text-green-600">${getTotal().toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={handleCheckout}
              className="w-full py-6 bg-blue-600 text-white text-xl font-semibold rounded-lg hover:bg-blue-700 transition shadow-lg"
            >
              Proceed to Checkout
            </button>

            <button
              onClick={clearCart}
              className="w-full mt-4 py-4 border-2 border-red-600 text-red-600 font-semibold rounded-lg hover:bg-red-600 hover:text-white transition"
            >
              Clear Cart
            </button>

            {status && (
              <p className={`text-center mt-8 text-2xl ${status.includes('successful') ? 'text-green-600' : 'text-red-600'}`}>
                {status}
              </p>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}