import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-amber-50 to-gray-100 py-20 md:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Timeless Elegance,
            <span className="text-amber-600"> Crafted for You</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-700 mb-8">
            Discover our exquisite collection of handcrafted jewelry. Each piece tells a story of luxury, beauty, and unparalleled craftsmanship.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/collections"
              className="bg-amber-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-amber-700 transition-colors"
            >
              Shop Collections
            </Link>
            <Link
              href="/about"
              className="bg-white text-gray-900 px-8 py-3 rounded-lg font-semibold border-2 border-gray-300 hover:border-amber-600 transition-colors"
            >
              Learn More
            </Link>
          </div>
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-amber-200 rounded-full opacity-20 blur-xl"></div>
      <div className="absolute bottom-10 right-10 w-32 h-32 bg-amber-300 rounded-full opacity-20 blur-xl"></div>
    </section>
  );
}
