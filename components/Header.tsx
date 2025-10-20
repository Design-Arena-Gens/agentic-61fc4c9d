'use client';

import { ShoppingCart, Search, MapPin, Menu } from 'lucide-react';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { getCartItemCount, getCartFromStorage } from '@/lib/cart';

export default function Header() {
  const [cartCount, setCartCount] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const updateCartCount = () => {
      const cart = getCartFromStorage();
      setCartCount(getCartItemCount(cart));
    };

    updateCartCount();
    window.addEventListener('storage', updateCartCount);
    window.addEventListener('cartUpdated', updateCartCount);

    return () => {
      window.removeEventListener('storage', updateCartCount);
      window.removeEventListener('cartUpdated', updateCartCount);
    };
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/?search=${encodeURIComponent(searchQuery)}`;
    }
  };

  return (
    <header className="bg-gray-900 text-white sticky top-0 z-50">
      <div className="bg-gray-900 py-2 px-4">
        <div className="max-w-screen-2xl mx-auto flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center">
            <div className="text-2xl font-bold">
              <span className="text-white">amazon</span>
              <span className="text-orange-400">.clone</span>
            </div>
          </Link>

          <div className="hidden md:flex items-center text-sm hover:outline hover:outline-1 hover:outline-white px-2 py-1 cursor-pointer">
            <MapPin className="w-4 h-4 mr-1" />
            <div>
              <div className="text-xs text-gray-300">Deliver to</div>
              <div className="font-bold">United States</div>
            </div>
          </div>

          <form onSubmit={handleSearch} className="flex-1 max-w-3xl">
            <div className="flex">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Amazon Clone"
                className="flex-1 px-4 py-2 rounded-l text-black focus:outline-none"
              />
              <button
                type="submit"
                className="bg-orange-400 hover:bg-orange-500 px-4 py-2 rounded-r"
              >
                <Search className="w-5 h-5" />
              </button>
            </div>
          </form>

          <Link
            href="/cart"
            className="flex items-center hover:outline hover:outline-1 hover:outline-white px-2 py-1 relative"
          >
            <ShoppingCart className="w-8 h-8" />
            {cartCount > 0 && (
              <span className="absolute top-0 right-0 bg-orange-400 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
            <div className="ml-2 hidden lg:block">
              <div className="text-xs">Cart</div>
            </div>
          </Link>
        </div>
      </div>

      <div className="bg-gray-800 py-2 px-4">
        <div className="max-w-screen-2xl mx-auto flex items-center gap-4 text-sm">
          <button className="flex items-center hover:outline hover:outline-1 hover:outline-white px-2 py-1">
            <Menu className="w-5 h-5 mr-2" />
            All
          </button>
          <Link href="/?category=Electronics" className="hover:outline hover:outline-1 hover:outline-white px-2 py-1">
            Electronics
          </Link>
          <Link href="/?category=Home%20%26%20Kitchen" className="hover:outline hover:outline-1 hover:outline-white px-2 py-1">
            Home & Kitchen
          </Link>
          <Link href="/?category=Fashion" className="hover:outline hover:outline-1 hover:outline-white px-2 py-1">
            Fashion
          </Link>
          <Link href="/?category=Sports%20%26%20Outdoors" className="hover:outline hover:outline-1 hover:outline-white px-2 py-1">
            Sports & Outdoors
          </Link>
          <div className="ml-auto text-orange-400 font-bold hidden md:block">
            Today&apos;s Deals
          </div>
        </div>
      </div>
    </header>
  );
}
