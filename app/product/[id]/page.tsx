'use client';

import { products } from '@/lib/products';
import { Star, Truck, MapPin, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { addToCart } from '@/lib/cart';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export default function ProductPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const product = products.find(p => p.id === params.id);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="bg-white p-8 rounded-lg shadow-md">
          <h1 className="text-2xl font-bold mb-4">Product not found</h1>
          <button
            onClick={() => router.push('/')}
            className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setAddedToCart(true);
    window.dispatchEvent(new Event('cartUpdated'));
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    window.dispatchEvent(new Event('cartUpdated'));
    router.push('/cart');
  };

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-screen-xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white p-8 border border-gray-200 rounded-lg">
            <div className="relative w-full h-96 mb-4">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-contain"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>

          <div>
            <h1 className="text-2xl font-medium mb-2">{product.name}</h1>

            <div className="flex items-center gap-2 mb-4">
              <div className="flex items-center">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.floor(product.rating)
                        ? 'fill-orange-400 text-orange-400'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-blue-600 hover:text-orange-600 cursor-pointer">
                {product.rating} out of 5
              </span>
              <span className="text-sm text-gray-600">
                ({product.reviews.toLocaleString()} ratings)
              </span>
            </div>

            <div className="border-t border-b border-gray-300 py-4 mb-4">
              {product.originalPrice && (
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-sm bg-red-600 text-white px-2 py-1 rounded">
                    -{discount}% OFF
                  </span>
                  <span className="text-sm text-gray-500 line-through">
                    ${product.originalPrice.toFixed(2)}
                  </span>
                </div>
              )}
              <div className="flex items-baseline gap-1 mb-2">
                <span className="text-sm align-top">$</span>
                <span className="text-3xl font-medium">
                  {Math.floor(product.price)}
                </span>
                <span className="text-sm align-top">
                  {(product.price % 1).toFixed(2).substring(1)}
                </span>
              </div>
              {product.prime && (
                <div className="flex items-center gap-2 text-sm text-blue-600 mb-2">
                  <Truck className="w-5 h-5" />
                  <span className="font-bold">FREE delivery</span>
                  <span>Tomorrow, Oct 21</span>
                </div>
              )}
              <div className="flex items-center gap-2 text-sm text-gray-700">
                <MapPin className="w-4 h-4" />
                <span>Deliver to United States</span>
              </div>
            </div>

            <div className="mb-6">
              <div className="text-2xl font-medium text-green-700 mb-2">
                {product.inStock ? 'In Stock' : 'Out of Stock'}
              </div>
              <p className="text-sm text-gray-700 mb-4">{product.description}</p>
            </div>

            <div className="bg-gray-50 border border-gray-300 rounded-lg p-4 mb-4">
              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Quantity:</label>
                <select
                  value={quantity}
                  onChange={(e) => setQuantity(Number(e.target.value))}
                  className="border border-gray-300 rounded px-3 py-2 bg-white"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                    <option key={num} value={num}>{num}</option>
                  ))}
                </select>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className={`w-full py-2 px-4 rounded-full mb-2 font-medium ${
                  product.inStock
                    ? 'bg-yellow-400 hover:bg-yellow-500 text-gray-900'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                {addedToCart ? 'Added to Cart!' : 'Add to Cart'}
              </button>

              <button
                onClick={handleBuyNow}
                disabled={!product.inStock}
                className={`w-full py-2 px-4 rounded-full font-medium ${
                  product.inStock
                    ? 'bg-orange-400 hover:bg-orange-500 text-white'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                Buy Now
              </button>
            </div>

            <div className="border border-gray-300 rounded-lg p-4">
              <div className="flex items-start gap-3 mb-3">
                <ShieldCheck className="w-5 h-5 text-blue-600 flex-shrink-0" />
                <div>
                  <div className="font-medium text-sm">Secure transaction</div>
                  <div className="text-xs text-gray-600">Your payment information is processed securely</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Truck className="w-5 h-5 text-blue-600 flex-shrink-0" />
                <div>
                  <div className="font-medium text-sm">Fast & Free Delivery</div>
                  <div className="text-xs text-gray-600">Prime members get unlimited fast, free delivery</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-gray-300 pt-8">
          <h2 className="text-2xl font-bold mb-4">Product Details</h2>
          <div className="bg-gray-50 rounded-lg p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <span className="font-medium">Category:</span> {product.category}
              </div>
              <div>
                <span className="font-medium">Availability:</span>{' '}
                {product.inStock ? 'In Stock' : 'Out of Stock'}
              </div>
              <div>
                <span className="font-medium">Rating:</span> {product.rating} out of 5 stars
              </div>
              <div>
                <span className="font-medium">Reviews:</span> {product.reviews.toLocaleString()}
              </div>
            </div>
            <div className="mt-4">
              <span className="font-medium">Description:</span>
              <p className="mt-2 text-gray-700">{product.description}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
