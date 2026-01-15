export default function CartItem({ item, add, remove }) {
  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 flex flex-col md:flex-row gap-8 items-center justify-center">

      <div className="relative w-32 h-32 flex-shrink-0 flex justify-center items-center">
        <img
          src={item.image}
          alt={item.title}
          className="object-contain rounded-lg"
        />
      </div>

      <div className="flex-1">
        <h3 className="text-2xl font-semibold text-gray-900 mb-2 mt-10 md:mt-0">
          {item.title}
        </h3>
        <p className="text-xl font-bold text-green-600 mb-4">
          ${item.price}
        </p>

        <div className="flex items-center gap-4">
          <button
            onClick={() => remove(item.id)}
            className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition text-xl"
          >
            -
          </button>
          <span className="text-2xl font-bold">{item.quantity}</span>
          <button
            onClick={() => add(item)}
            className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300 transition text-xl"
          >
            +
          </button>
        </div>
      </div>

      {/* Subtotal */}
      <div className="text-right">
        <p className="text-2xl font-bold text-gray-900">
          ${(item.price * item.quantity).toFixed(2)}
        </p>
      </div>
    </div>
  );
}