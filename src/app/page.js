import Products from "./products/page";

export default function Home() {
  return (
      <main className="pt-17 bg-white">

        <section className="py-25 px-4 text-center bg-gradient-to-b from-blue-50 to-white">
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6">
            Shoppie
          </h1>
          <h2 className="text-2xl md:text-4xl font-semibold text-gray-600 mb-8">
            Your most reliable online shop is here!
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto mb-12">
            Discover amazing products at unbeatable prices. Fast shipping, secure payments.
          </p>
        </section>

        <section className="py-12 px-4">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            Featured Products
          </h2>
          <Products />
        </section>
      </main>
  );
}
