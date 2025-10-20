'use client';

import { Product } from '@/lib/products';
import { Star, Truck } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <Link href={`/product/${product.id}`}>
      <div className="bg-white border border-gray-200 rounded hover:shadow-lg transition-shadow p-4 h-full flex flex-col cursor-pointer">
        <div className="relative w-full h-48 mb-4">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-contain"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>

        <h3 className="text-sm font-medium text-gray-900 mb-2 line-clamp-2 flex-grow">
          {product.name}
        </h3>

        <div className="flex items-center gap-1 mb-2">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(product.rating)
                    ? 'fill-orange-400 text-orange-400'
                    : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-blue-600 hover:text-orange-600">
            {product.reviews.toLocaleString()}
          </span>
        </div>

        <div className="mb-2">
          {product.originalPrice && (
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs bg-red-600 text-white px-2 py-1 rounded">
                -{discount}%
              </span>
              <span className="text-xs text-gray-500 line-through">
                ${product.originalPrice.toFixed(2)}
              </span>
            </div>
          )}
          <div className="flex items-baseline gap-1">
            <span className="text-xs align-top">$</span>
            <span className="text-2xl font-medium">
              {Math.floor(product.price)}
            </span>
            <span className="text-xs align-top">
              {(product.price % 1).toFixed(2).substring(1)}
            </span>
          </div>
        </div>

        {product.prime && (
          <div className="flex items-center gap-1 text-xs text-blue-600 mb-2">
            <Truck className="w-4 h-4" />
            <span className="font-bold">FREE Delivery</span>
          </div>
        )}

        {product.inStock ? (
          <div className="text-xs text-green-700 font-medium">In Stock</div>
        ) : (
          <div className="text-xs text-red-600 font-medium">Out of Stock</div>
        )}
      </div>
    </Link>
  );
}
