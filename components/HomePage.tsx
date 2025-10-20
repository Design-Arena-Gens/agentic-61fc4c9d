'use client';

import { useState, useEffect } from 'react';
import { products } from '@/lib/products';
import ProductCard from '@/components/ProductCard';
import { useSearchParams } from 'next/navigation';

export default function HomePage() {
  const searchParams = useSearchParams();
  const [filteredProducts, setFilteredProducts] = useState(products);

  useEffect(() => {
    const category = searchParams.get('category');
    const search = searchParams.get('search');

    let filtered = products;

    if (category && category !== 'All') {
      filtered = filtered.filter(p => p.category === category);
    }

    if (search) {
      const searchLower = search.toLowerCase();
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(searchLower) ||
        p.description.toLowerCase().includes(searchLower) ||
        p.category.toLowerCase().includes(searchLower)
      );
    }

    setFilteredProducts(filtered);
  }, [searchParams]);

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="bg-gradient-to-b from-blue-200 to-transparent py-8 px-4">
        <div className="max-w-screen-2xl mx-auto">
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <h2 className="text-2xl font-bold mb-4">Today&apos;s Deals</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {products.slice(0, 6).map(product => (
                <div key={product.id} className="text-center">
                  <div className="bg-gray-100 rounded-lg p-4 mb-2 hover:bg-gray-200 transition-colors cursor-pointer">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-24 object-contain"
                    />
                  </div>
                  <div className="text-xs font-medium line-clamp-2">{product.name}</div>
                  <div className="text-sm font-bold text-red-600">
                    Up to {product.originalPrice ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100) : 20}% off
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-screen-2xl mx-auto px-4 pb-8">
        <div className="mb-4">
          <h1 className="text-2xl font-bold mb-2">
            {searchParams.get('search') 
              ? `Results for "${searchParams.get('search')}"` 
              : searchParams.get('category') 
                ? searchParams.get('category') 
                : 'All Products'}
          </h1>
          <div className="text-sm text-gray-600">
            {filteredProducts.length} results
          </div>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-8 text-center">
            <h2 className="text-xl font-bold mb-2">No products found</h2>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
