import { useState, useMemo } from 'react';
import { products, Product } from '../data/mockData';
import ProductCard from './ProductCard';
import CategoryFilter from './CategoryFilter';

interface HomeProps {
  onViewProduct: (product: Product) => void;
  searchQuery: string;
}

export default function Home({ onViewProduct, searchQuery }: HomeProps) {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-white">
      {/* Professional Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-6">
            <h1 className="text-3xl font-semibold text-gray-900 mb-2">ShopHub</h1>
            <p className="text-gray-600">Quality products for every need</p>
          </div>
          
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-500">Filter by:</span>
              <CategoryFilter
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
              />
            </div>
            
            <div className="text-sm text-gray-600">
              <span className="font-medium text-gray-900">{filteredProducts.length}</span> products
              {searchQuery && (
                <>
                  <span className="mx-2">•</span>
                  <span>Search: "{searchQuery}"</span>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <div className="mb-6">
          <nav className="flex" aria-label="Breadcrumb">
            <ol className="flex items-center space-x-2 text-sm">
              <li>
                <a href="#" className="text-gray-500 hover:text-gray-700">Home</a>
              </li>
              <li className="text-gray-400">/</li>
              <li>
                <a href="#" className="text-gray-500 hover:text-gray-700">Products</a>
              </li>
              {selectedCategory !== 'all' && (
                <>
                  <li className="text-gray-400">/</li>
                  <li>
                    <span className="text-gray-900 font-medium capitalize">
                      {selectedCategory}
                    </span>
                  </li>
                </>
              )}
            </ol>
          </nav>
        </div>

        {/* Products Section */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">
            {selectedCategory === 'all' ? 'All Products' : selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)}
          </h2>
          
          {filteredProducts.length === 0 ? (
            <div className="bg-gray-50 rounded-lg p-12 text-center">
              <div className="max-w-md mx-auto">
                <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                </svg>
                <h3 className="text-lg font-medium text-gray-900 mb-2">No products found</h3>
                <p className="text-gray-600 mb-6">
                  {searchQuery 
                    ? `No products match "${searchQuery}" in ${selectedCategory === 'all' ? 'all categories' : selectedCategory}`
                    : `There are currently no products in ${selectedCategory === 'all' ? 'all categories' : selectedCategory}`}
                </p>
                <button 
                  onClick={() => setSelectedCategory('all')}
                  className="px-4 py-2 bg-gray-900 text-white text-sm font-medium rounded hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900"
                >
                  View All Products
                </button>
              </div>
            </div>
          ) : (
            <>
              {/* Product Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.map(product => (
                  <div key={product.id} className="group">
                    <ProductCard
                      product={product}
                      onViewDetails={onViewProduct}
                    />
                  </div>
                ))}
              </div>
              
              {/* Quick Stats */}
              <div className="mt-12 pt-8 border-t border-gray-200">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <h3 className="text-sm font-medium text-gray-900 mb-2">Price Range</h3>
                    <p className="text-lg text-gray-900">
                      ${Math.min(...filteredProducts.map(p => p.price)).toFixed(2)} - ${Math.max(...filteredProducts.map(p => p.price)).toFixed(2)}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-900 mb-2">Categories</h3>
                    <p className="text-lg text-gray-900">
                      {new Set(filteredProducts.map(p => p.category)).size} available
                    </p>
                  </div>
                  <div>
                    <h3 className="text-sm font-medium text-gray-900 mb-2">Sort</h3>
                    <select className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-gray-900 focus:border-gray-900">
                      <option>Featured</option>
                      <option>Price: Low to High</option>
                      <option>Price: High to Low</option>
                      <option>Newest</option>
                    </select>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Newsletter Section */}
        <div className="bg-gray-50 rounded-lg p-8">
          <div className="max-w-md">
            <h3 className="text-lg font-medium text-gray-900 mb-2">Stay Updated</h3>
            <p className="text-gray-600 mb-4 text-sm">
              Subscribe to get notified about new products and exclusive offers.
            </p>
            <div className="flex">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 border border-gray-300 rounded-l px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-gray-900 focus:border-gray-900"
              />
              <button className="bg-gray-900 text-white px-4 py-2 text-sm font-medium rounded-r hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-900">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-sm text-gray-500">
            <p>© {new Date().getFullYear()} ShopHub. All rights reserved.</p>
            <p className="mt-1">Premium e-commerce platform</p>
          </div>
        </div>
      </footer>
    </div>
  );
}