import { getProductById, products } from "@/lib/products";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  return (
    <div className="py-16 bg-white min-h-screen">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Breadcrumb */}
          <div className="mb-8 text-sm text-gray-600">
            <Link href="/" className="hover:text-amber-600">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link href="/collections" className="hover:text-amber-600">
              Collections
            </Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">{product.name}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Product Image */}
            <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
              <div
                className="w-full h-full bg-gradient-to-br flex items-center justify-center"
                style={{
                  backgroundImage: `linear-gradient(135deg, ${product.image})`,
                }}
              >
                <div className="text-9xl opacity-30">💎</div>
              </div>
            </div>

            {/* Product Details */}
            <div>
              <p className="text-sm text-amber-600 font-semibold uppercase tracking-wide mb-2">
                {product.category}
              </p>
              <h1 className="text-4xl font-bold text-gray-900 mb-4">
                {product.name}
              </h1>
              <p className="text-3xl font-bold text-gray-900 mb-6">
                ${product.price.toLocaleString()}
              </p>

              <div className="border-t border-b border-gray-200 py-6 mb-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-3">
                  Description
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  {product.description}
                </p>
              </div>

              <div className="space-y-4 mb-8">
                <div className="flex items-start">
                  <span className="text-amber-600 mr-3">✓</span>
                  <span className="text-gray-700">Lifetime warranty included</span>
                </div>
                <div className="flex items-start">
                  <span className="text-amber-600 mr-3">✓</span>
                  <span className="text-gray-700">Free shipping on orders over $500</span>
                </div>
                <div className="flex items-start">
                  <span className="text-amber-600 mr-3">✓</span>
                  <span className="text-gray-700">30-day return policy</span>
                </div>
                <div className="flex items-start">
                  <span className="text-amber-600 mr-3">✓</span>
                  <span className="text-gray-700">Complimentary gift wrapping</span>
                </div>
              </div>

              <button className="w-full bg-amber-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-amber-700 transition-colors mb-4">
                Add to Cart
              </button>

              <Link
                href="/contact"
                className="block w-full text-center bg-white text-gray-900 px-8 py-4 rounded-lg font-semibold border-2 border-gray-300 hover:border-amber-600 transition-colors"
              >
                Contact Us for Custom Orders
              </Link>
            </div>
          </div>

          {/* Additional Information */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Materials
              </h3>
              <p className="text-gray-700">
                Crafted from premium materials including ethically sourced gemstones and precious metals.
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Care Instructions
              </h3>
              <p className="text-gray-700">
                Clean with a soft cloth. Store in a jewelry box. Avoid harsh chemicals and extreme temperatures.
              </p>
            </div>

            <div className="bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Shipping
              </h3>
              <p className="text-gray-700">
                Free standard shipping on orders over $500. Express shipping available at checkout.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
