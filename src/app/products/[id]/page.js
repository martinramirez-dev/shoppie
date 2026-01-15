'use client';

import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/app/context/CartContext';

export default function ProductDetail() {
  const params = useParams();
  const id = params.id;

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { addToCart } = useCart();

  useEffect(() => {
    if (!id) return;

    const fetchProduct = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`https://fakestoreapi.com/products/${id}`);
        if (!res.ok) throw new Error('Error al cargar producto');
        const data = await res.json();
        setProduct(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <main className="min-h-screen bg-white py-20 px-4 text-center">
        <p className="text-2xl text-gray-600">Cargando producto...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="min-h-screen bg-white py-20 px-4 text-center">
        <p className="text-2xl text-red-600">Error: {error}</p>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="min-h-screen bg-white py-20 px-4 text-center">
        <p className="text-2xl text-gray-600">Producto no encontrado</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <Link href="/products" className="text-blue-600 hover:underline mb-8 inline-block">
          ← Back to Products
        </Link>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="flex justify-center items-center h-96">
            <img
              src={product.image}
              alt={product.title}
              className="object-contain h-full rounded-2xl shadow-xl"
            />
          </div>

          <div>
            <h1 className="text-4xl md:text-4xl font-bold text-gray-900 mb-6">
              {product.title}
            </h1>
            <p className="text-3xl font-bold text-green-600 mb-8">
              ${product.price}
            </p>
            <p className="text-lg text-gray-700 mb-12 leading-relaxed">
              {product.description}
            </p>
            <p className="text-sm text-gray-600 mb-8">
              Category: <span className="font-semibold">{product.category}</span>
            </p>

            <button
              onClick={() => addToCart(product)}
              className="w-full md:w-auto px-12 py-6 bg-blue-600 text-white text-xl font-semibold rounded-lg hover:bg-blue-700 transition shadow-lg"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}