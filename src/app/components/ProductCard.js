import Image from "next/image";
import Link from "next/link";

export default function ProductCard({ product, addToCart }) {
    const { id, title, image, price } = product;

    return (
        <div className="bg-white rounded-2xl shadow-l hover:shadow-xl transition flex flex-col">
            <div className="flex justify-center items-center h-48">
                <img
                    alt={title}
                    src={image}
                    className="object-contain h-full"
                />
            </div>
            <div className="p-6 flex flex-col flex-1">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 line-clamp-2">
                  {title}
                </h3>
                <p className="text-3xl font-bold text-green-600 mb-6">
                  ${price}
                </p>

                <div className="flex gap-4 mt-auto">
                  <Link
                    href={`/products/${id}`}
                    className="flex-1 text-center py-3 bg-gray-200 text-gray-900 font-semibold rounded-lg hover:bg-gray-300 transition"
                  >
                    Details
                  </Link>
                  <button
                    onClick={() => addToCart(product)}
                    className="flex-1 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
                  >
                    Add to Cart
                  </button>
            </div>
      </div>
        </div>
    );
}