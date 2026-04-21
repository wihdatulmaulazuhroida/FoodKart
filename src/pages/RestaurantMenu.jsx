import React, { useEffect, useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ArrowLeft, Plus, Minus, ShoppingCart, Tag, Info } from 'lucide-react';
import { getRestaurantById } from '../services/dbService';
import { useCart } from '../context/CartContext';
import { useToast } from '../context/ToastContext';

const RestaurantMenu = () => {
    const { id } = useParams();
    const { addToCart, updateQuantity, cart } = useCart();
    const { addToast } = useToast();
    const [restaurant, setRestaurant] = useState(null);
    const [activeCategory, setActiveCategory] = useState('All');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchRestaurant = async () => {
            setLoading(true);
            const data = await getRestaurantById(id);
            setRestaurant(data);
            setLoading(false);
            window.scrollTo(0, 0);
        };
        fetchRestaurant();
    }, [id]);

    const categories = useMemo(() => {
        if (!restaurant) return ['All'];
        const cats = new Set(restaurant.menu.map(item => item.category));
        return ['All', ...Array.from(cats)];
    }, [restaurant]);

    const filteredMenu = useMemo(() => {
        if (!restaurant) return [];
        if (activeCategory === 'All') return restaurant.menu;
        return restaurant.menu.filter(item => item.category === activeCategory);
    }, [restaurant, activeCategory]);

    if (loading) {
        return (
            <div className="h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-primary"></div>
            </div>
        );
    }

    if (!restaurant) {
        return (
            <div className="h-screen flex flex-col items-center justify-center text-center px-4">
                <h2 className="text-2xl font-bold mb-4">Restaurant Not Found</h2>
                <Link to="/" className="btn-primary">Back to Home</Link>
            </div>
        );
    }

    const getItemQuantity = (itemId) => {
        const item = cart.find(i => i.id === itemId);
        return item ? item.quantity : 0;
    };

    return (
        <div className="pt-20 min-h-screen bg-slate-50">
            {/* Header Image */}
            <div className="relative h-72 md:h-96 w-full">
                <img
                    src={restaurant.image}
                    alt={restaurant.name}
                    className="w-full h-full object-cover brightness-[0.7]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                <Link
                    to="/"
                    className="absolute top-6 left-6 md:top-10 md:left-10 bg-white/20 backdrop-blur-md p-3 rounded-full text-white hover:bg-white/40 transition-all z-10"
                >
                    <ArrowLeft className="w-6 h-6" />
                </Link>

                <div className="absolute bottom-10 left-6 md:left-10 text-white">
                    <div className="flex flex-wrap gap-2 mb-4">
                        <div className="flex items-center space-x-2 bg-primary px-3 py-1 rounded-full w-fit">
                            <Star className="w-4 h-4 fill-white" />
                            <span className="text-sm font-bold">{restaurant.rating}</span>
                        </div>
                        {(restaurant.offers || []).map((offer, idx) => (
                            <div key={idx} className="flex items-center space-x-2 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full w-fit text-sm font-bold border border-white/20">
                                <Tag className="w-4 h-4" />
                                <span>{offer}</span>
                            </div>
                        ))}
                    </div>
                    <h1 className="text-4xl md:text-5xl font-extrabold mb-2">{restaurant.name}</h1>
                    <p className="text-slate-300 font-medium">{restaurant.cuisine} • {restaurant.deliveryTime} • {restaurant.priceRange}</p>
                </div>
            </div>

            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Menu Items */}
                    <div className="lg:col-span-2 space-y-8">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <h2 className="text-2xl font-bold text-secondary">Our Menu</h2>
                            <div className="bg-white p-1 rounded-2xl shadow-sm border border-slate-100 flex overflow-x-auto scrollbar-hide">
                                {categories.map(cat => (
                                    <button
                                        key={cat}
                                        onClick={() => setActiveCategory(cat)}
                                        className={`px-6 py-2 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${activeCategory === cat ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'text-slate-500 hover:text-primary'}`}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <AnimatePresence mode="popLayout">
                                {filteredMenu.map((item, idx) => (
                                    <motion.div
                                        key={item.id}
                                        layout
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        transition={{ duration: 0.2 }}
                                        className="bg-white p-4 rounded-[2rem] shadow-sm border border-slate-100 flex space-x-4 group hover:shadow-xl transition-all duration-300"
                                    >
                                        <div className="w-24 h-24 md:w-32 md:h-32 rounded-3xl overflow-hidden flex-shrink-0 relative">
                                            <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all"></div>
                                        </div>
                                        <div className="flex-1 flex flex-col justify-between py-1">
                                            <div>
                                                <div className="flex items-center justify-between">
                                                    <h4 className="font-bold text-secondary text-lg group-hover:text-primary transition-colors">{item.name}</h4>
                                                    <Info className="w-4 h-4 text-slate-300 cursor-help" />
                                                </div>
                                                <p className="text-slate-500 text-xs md:text-sm line-clamp-2 mt-1">{item.description}</p>
                                            </div>

                                            <div className="flex items-center justify-between mt-4">
                                                <span className="text-primary font-extrabold text-xl">${item.price}</span>

                                                {getItemQuantity(item.id) > 0 ? (
                                                    <div className="flex items-center space-x-3 bg-primary/10 rounded-full px-2 py-1">
                                                        <button
                                                            onClick={() => updateQuantity(item.id, -1)}
                                                            className="bg-white text-primary p-1.5 rounded-full shadow-sm hover:bg-primary hover:text-white transition-all active:scale-90"
                                                        >
                                                            <Minus className="w-4 h-4" />
                                                        </button>
                                                        <span className="font-bold text-primary w-4 text-center">{getItemQuantity(item.id)}</span>
                                                        <button
                                                            onClick={() => {
                                                                updateQuantity(item.id, 1);
                                                                addToast(`Added another ${item.name}`);
                                                            }}
                                                            className="bg-white text-primary p-1.5 rounded-full shadow-sm hover:bg-primary hover:text-white transition-all active:scale-90"
                                                        >
                                                            <Plus className="w-4 h-4" />
                                                        </button>
                                                    </div>
                                                ) : (
                                                    <button
                                                        onClick={() => {
                                                            addToCart(item);
                                                            addToast(`${item.name} added to cart!`);
                                                        }}
                                                        className="bg-primary hover:bg-primary-hover text-white p-3 rounded-2xl shadow-lg shadow-primary/20 transition-all hover:scale-110 active:scale-90 flex items-center space-x-2"
                                                    >
                                                        <Plus className="w-5 h-5" />
                                                        <span className="text-xs font-bold uppercase tracking-wider">Add</span>
                                                    </button>
                                                )}
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </AnimatePresence>
                        </div>
                    </div>

                    {/* Cart Sidebar */}
                    <div className="lg:col-span-1 hidden lg:block">
                        <div className="bg-white rounded-[2.5rem] p-8 shadow-premium sticky top-28 border border-slate-50 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-full -mr-10 -mt-10"></div>
                            <div className="flex items-center space-x-3 mb-8 relative z-10">
                                <div className="bg-primary/10 p-2 rounded-xl">
                                    <ShoppingCart className="w-6 h-6 text-primary" />
                                </div>
                                <h3 className="text-2xl font-bold text-secondary">My Order</h3>
                            </div>

                            {cart.length === 0 ? (
                                <div className="text-center py-20 relative z-10">
                                    <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                                        <ShoppingCart className="w-10 h-10 text-slate-200" />
                                    </div>
                                    <p className="text-slate-400 font-bold text-lg">Empty Plate</p>
                                    <p className="text-slate-400 text-sm mt-2">Add some deliciousness to see it here!</p>
                                </div>
                            ) : (
                                <div className="space-y-6 relative z-10">
                                    <div className="max-h-96 overflow-y-auto pr-2 custom-scrollbar space-y-4">
                                        {cart.map(item => (
                                            <div key={item.id} className="flex justify-between items-center py-2 group">
                                                <div className="flex items-center space-x-3">
                                                    <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0">
                                                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                                    </div>
                                                    <div>
                                                        <p className="font-bold text-secondary text-sm group-hover:text-primary transition-colors">{item.name}</p>
                                                        <p className="text-slate-400 text-xs">{item.quantity} x ${item.price}</p>
                                                    </div>
                                                </div>
                                                <p className="font-bold text-secondary text-sm">${(item.price * item.quantity).toFixed(2)}</p>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="pt-6 border-t border-slate-100 space-y-4">
                                        <div className="flex justify-between text-slate-500 font-bold">
                                            <span>Subtotal</span>
                                            <span>${cart.reduce((t, i) => t + i.price * i.quantity, 0).toFixed(2)}</span>
                                        </div>
                                        <div className="bg-primary/5 p-4 rounded-2xl flex items-center space-x-3 border border-primary/10">
                                            <Tag className="w-5 h-5 text-primary" />
                                            <span className="text-xs font-bold text-primary uppercase">Offer Applied! Extra savings at checkout</span>
                                        </div>
                                        <div className="flex justify-between text-secondary font-extrabold text-2xl pt-2">
                                            <span>Total</span>
                                            <span className="text-primary">${cart.reduce((t, i) => t + i.price * i.quantity, 0).toFixed(2)}</span>
                                        </div>
                                        <Link to="/cart" className="btn-primary w-full block text-center py-5 text-lg shadow-xl shadow-primary/30">
                                            Checkout Now
                                        </Link>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RestaurantMenu;
