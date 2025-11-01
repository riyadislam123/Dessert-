import Hero from "@/components/Hero";
import ProductCard from "@/components/ProductCard";
import { getFeaturedProducts } from "@/lib/products";
import Link from "next/link";

export default function Home() {
  const featuredProducts = getFeaturedProducts();

  return (
    <div>
      <Hero />

      {/* Featured Collections */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Featured Collections
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore our handpicked selection of exquisite jewelry pieces, each crafted with meticulous attention to detail.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/collections"
              className="inline-block bg-amber-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-amber-700 transition-colors"
            >
              View All Collections
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Shop by Category
            </h2>
            <p className="text-gray-600">
              Find the perfect piece for every occasion
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: "Rings", emoji: "💍", gradient: "from-amber-100 to-amber-200" },
              { name: "Necklaces", emoji: "📿", gradient: "from-rose-100 to-rose-200" },
              { name: "Earrings", emoji: "✨", gradient: "from-blue-100 to-blue-200" },
              { name: "Bracelets", emoji: "⭐", gradient: "from-purple-100 to-purple-200" },
            ].map((category) => (
              <Link
                key={category.name}
                href={`/collections?category=${category.name}`}
                className="group"
              >
                <div className={`bg-gradient-to-br ${category.gradient} rounded-lg p-8 text-center hover:shadow-lg transition-shadow`}>
                  <div className="text-5xl mb-4">{category.emoji}</div>
                  <h3 className="text-xl font-semibold text-gray-900 group-hover:text-amber-600 transition-colors">
                    {category.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose LuxeJewels
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">✓</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Premium Quality
              </h3>
              <p className="text-gray-600">
                Each piece is crafted with the finest materials and exceptional attention to detail.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">♥</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Handcrafted with Love
              </h3>
              <p className="text-gray-600">
                Our artisans pour their passion into every creation, ensuring unique beauty.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl">★</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                Lifetime Guarantee
              </h3>
              <p className="text-gray-600">
                We stand behind our jewelry with a comprehensive lifetime warranty.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
