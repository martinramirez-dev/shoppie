'use client';

import Link from 'next/link';
import { useCart } from '../context/CartContext';
import { FaCartShopping } from 'react-icons/fa6';

export default function Navbar() {
  const { getCount } = useCart();

  return (
    <nav className="fixed top-0 left-0 right-0 bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-3xl font-bold text-blue-600">
          Shoppie
        </Link>
        <Link href="/cart" className="relative text-3xl text-blue-600 hover:text-blue-800 transition">
          <FaCartShopping />
          {getCount() > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center">
              {getCount()}
            </span>
          )}
        </Link>
      </div>
    </nav>
  );
}