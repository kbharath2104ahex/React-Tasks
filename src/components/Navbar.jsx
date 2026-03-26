import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { getCartCount } = useCart();
  const navigate = useNavigate();

  return (
    <nav className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <div 
            onClick={() => navigate('/')}
            className="text-2xl font-bold hover:text-blue-200 cursor-pointer"
          >
            ShopHub
          </div>
          
          <div className="flex gap-6 items-center">
            <div 
              onClick={() => navigate('/')}
              className="hover:text-blue-200 transition cursor-pointer"
            >
              Products
            </div>
            <div 
              onClick={() => navigate('/posts')}
              className="hover:text-blue-200 transition cursor-pointer"
            >
              Posts
            </div>
            <div 
              onClick={() => navigate('/cart')}
              className="relative hover:text-blue-200 transition cursor-pointer"
            >
              <span className="flex items-center gap-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                Cart
                {getCartCount() > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {getCartCount()}
                  </span>
                )}
              </span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
