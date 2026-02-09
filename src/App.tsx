import { useState } from 'react';
import { AuthProvider } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import Header from './components/Header';
import Home from './components/Home';
import ProductDetail from './components/ProductDetail';
import Cart from './components/Cart';
import Login from './components/Login';
import Account from './components/Account';
import { Product } from './data/mockData';

type Page = 'home' | 'product' | 'cart' | 'login' | 'account';

function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const handleNavigate = (page: string) => {
    setCurrentPage(page as Page);
    if (page !== 'product') {
      setSelectedProduct(null);
    }
  };

  const handleViewProduct = (product: Product) => {
    setSelectedProduct(product);
    setCurrentPage('product');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onViewProduct={handleViewProduct} searchQuery={searchQuery} />;
      case 'product':
        return selectedProduct ? (
          <ProductDetail product={selectedProduct} onBack={() => handleNavigate('home')} />
        ) : null;
      case 'cart':
        return <Cart onNavigate={handleNavigate} />;
      case 'login':
        return <Login onNavigate={handleNavigate} />;
      case 'account':
        return <Account onNavigate={handleNavigate} />;
      default:
        return <Home onViewProduct={handleViewProduct} searchQuery={searchQuery} />;
    }
  };

  return (
    <AuthProvider>
      <CartProvider>
        <div className="min-h-screen bg-gray-50">
          {currentPage !== 'login' && (
            <Header
              onNavigate={handleNavigate}
              currentPage={currentPage}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
            />
          )}
          {renderPage()}
        </div>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
