import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, LogOut, UtensilsCrossed } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
    const { user, logout } = useAuth();
    const { cartCount } = useCart();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 glass-effect border-b border-gray-200">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex items-center justify-between h-16 md:h-20">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2 group">
                        <div className="bg-primary p-2 rounded-xl group-hover:rotate-12 transition-transform duration-300">
                            <UtensilsCrossed className="text-white w-6 h-6" />
                        </div>
                        <span className="text-2xl font-bold text-secondary tracking-tight">Food<span className="text-primary">Kart</span></span>
                    </Link>

                    {/* Navigation Items */}
                    <div className="flex items-center space-x-4 md:space-x-8">
                        <Link to="/cart" className="relative p-2 text-secondary hover:text-primary transition-colors duration-300 group">
                            <ShoppingCart className="w-6 h-6" />
                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white animate-bounce">
                                    {cartCount}
                                </span>
                            )}
                        </Link>

                        {user ? (
                            <div className="flex items-center space-x-4">
                                <Link
                                    to="/orders"
                                    className="hidden md:flex items-center space-x-2 px-4 py-2 bg-slate-100 rounded-full hover:bg-primary/10 hover:text-primary transition-all group"
                                >
                                    <User className="w-4 h-4 text-slate-500 group-hover:text-primary" />
                                    <span className="text-sm font-bold text-slate-700 group-hover:text-primary">{user.displayName || user.name || 'Account'}</span>
                                </Link>
                                <Link
                                    to="/orders"
                                    className="md:hidden p-2 text-secondary hover:text-primary transition-colors"
                                >
                                    <User className="w-6 h-6" />
                                </Link>
                                <button
                                    onClick={handleLogout}
                                    className="flex items-center space-x-1 text-slate-500 hover:text-red-500 transition-colors duration-300"
                                >
                                    <LogOut className="w-5 h-5" />
                                    <span className="hidden md:inline text-sm font-medium">Logout</span>
                                </button>
                            </div>
                        ) : (

                            <div className="flex items-center space-x-2 md:space-x-4">
                                <Link to="/login" className="text-sm font-semibold text-secondary hover:text-primary transition-colors">
                                    Login
                                </Link>
                                <Link to="/signup" className="btn-primary py-1.5 md:py-2 px-4 md:px-6 text-sm">
                                    Sign Up
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
