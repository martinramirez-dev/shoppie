'use client';

import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/CartContext";

export default function Products() {
    const [products, setProducts] = useState([]);
    const [load, setLoad] = useState(true);
    const [error, setError] = useState(null);
    const { addToCart } = useCart();

    useEffect(() => {
        const fetchData = async () => {
            setLoad(true);
            setError(null);
            try {
                const res = await fetch('https://fakestoreapi.com/products');
                if(!res.ok) throw new Error('Error al cargar Productos');
                const data = await res.json();
                setProducts(data);

            } catch(err) {
                setError(err.message);

            } finally {
                setLoad(false);
            }
        }

        fetchData();
    }, []);

    return (
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.map(p => (
                <ProductCard key={p.id} product={p} addToCart={addToCart} />
            ))}
        </div>
    );
  }
  