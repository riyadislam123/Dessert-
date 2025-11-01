import Link from "next/link";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
}

export default function ProductCard({ id, name, price, category, image }: ProductCardProps) {
  return (
    <Link href={`/product/${id}`} className="group">
      <div className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
        <div className="relative aspect-square bg-gray-100 overflow-hidden">
          <div
            className="w-full h-full bg-gradient-to-br from-amber-100 to-gray-200 flex items-center justify-center group-hover:scale-105 transition-transform duration-300"
            style={{
              backgroundImage: `linear-gradient(135deg, ${image})`,
            }}
          >
            <div className="text-6xl opacity-30">💎</div>
          </div>
        </div>
        <div className="p-4">
          <p className="text-sm text-amber-600 font-semibold uppercase tracking-wide mb-1">
            {category}
          </p>
          <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-amber-600 transition-colors">
            {name}
          </h3>
          <p className="text-xl font-bold text-gray-900">${price.toLocaleString()}</p>
        </div>
      </div>
    </Link>
  );
}
