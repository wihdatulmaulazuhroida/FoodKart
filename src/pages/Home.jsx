import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star, Clock, Search, Percent, Tag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getAllRestaurants, seedDatabase } from '../services/dbService';

const Home = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [restaurants, setRestaurants] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchRestaurants = async () => {
            // Seed if necessary (handy for first run)
            await seedDatabase();
            const data = await getAllRestaurants();
            setRestaurants(data);
            setLoading(false);
        };
        fetchRestaurants();
    }, []);

    const filteredRestaurants = restaurants.filter(restaurant =>
        restaurant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        restaurant.cuisine.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (loading) {
        return (
            <div className="h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-primary"></div>
            </div>
        );
    }

    return (
        <div className="pt-20">
            {/* Hero Section */}
            <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1600&auto=format&fit=crop&q=80"
                        className="w-full h-full object-cover brightness-[0.4]"
                        alt="Hero background"
                    />
                </div>

                <div className="container mx-auto px-4 relative z-10 text-center">
                    <motion.h1
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.6 }}
                        className="text-4xl md:text-6xl font-extrabold text-white mb-6"
                    >
                        Order Food From Your <br className="hidden md:block" /> <span className="text-primary italic">Favorite</span> Restaurants
                    </motion.h1>

                    <motion.p
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-slate-200 text-lg md:text-xl mb-10 max-w-2xl mx-auto"
                    >
                        Hungry? We've got you covered. Discover the best food and drinks in your city.
                    </motion.p>

                    <motion.div
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="max-w-2xl mx-auto relative group"
                    >
                        <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors" />
                        <input
                            type="text"
                            placeholder="Search for restaurants, cuisines..."
                            className="w-full pl-14 pr-6 py-4 md:py-5 rounded-full text-lg shadow-2xl focus:outline-none focus:ring-4 focus:ring-primary/20 transition-all border-none"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </motion.div>
                </div>
            </section>

            {/* Offers Section */}
            <section className="py-12 bg-white border-b border-slate-100">
                <div className="container mx-auto px-4">
                    <div className="flex items-center space-x-2 mb-8">
                        <Percent className="text-primary w-6 h-6" />
                        <h2 className="text-2xl font-bold text-secondary">Exciting Offers For You</h2>
                    </div>
                    <div className="flex overflow-x-auto space-x-6 pb-4 scrollbar-hide">
                        {restaurants.flatMap(r => (r.offers || []).map((offer, idx) => ({ restaurantId: r.id, restaurantName: r.name, offer }))).slice(0, 6).map((item, idx) => (
                            <motion.div
                                key={idx}
                                whileHover={{ scale: 1.02 }}
                                className="flex-shrink-0 w-80 bg-gradient-to-br from-primary to-orange-500 p-6 rounded-3xl text-white shadow-lg relative overflow-hidden group cursor-pointer"
                            >
                                <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-bl-full -mr-8 -mt-8 group-hover:scale-120 transition-transform"></div>
                                <div className="relative z-10">
                                    <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold mb-3 inline-block uppercase tracking-wider">{item.restaurantName}</span>
                                    <h3 className="text-xl font-extrabold mb-1">{item.offer}</h3>
                                    <p className="text-white/80 text-sm mb-4 italic">Use code: FOODKART</p>
                                    <Link to={`/restaurant/${item.restaurantId}`} className="bg-white text-primary px-4 py-2 rounded-xl text-sm font-bold inline-block hover:shadow-xl transition-all active:scale-95">ORDER NOW</Link>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Restaurants List */}
            <section className="py-20 container mx-auto px-4">
                <div className="flex flex-col md:flex-row items-center justify-between mb-12">
                    <div>
                        <h2 className="text-3xl font-bold text-secondary mb-2">Featured Restaurants</h2>
                        <p className="text-slate-500">Curated list of top-rated spots near you</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {filteredRestaurants.map((restaurant, idx) => (
                        <motion.div
                            key={restaurant.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1 }}
                            className="card-premium group"
                        >
                            <div className="relative h-56 overflow-hidden">
                                <img
                                    src={restaurant.image}
                                    alt={restaurant.name}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center space-x-1 shadow-md">
                                    <Star className="w-4 h-4 text-orange-400 fill-orange-400" />
                                    <span className="text-sm font-bold">{restaurant.rating}</span>
                                </div>
                                {restaurant.offers && restaurant.offers.length > 0 && (
                                    <div className="absolute bottom-4 left-4 flex items-center space-x-2 bg-primary/90 text-white px-3 py-1 rounded-lg text-xs font-bold backdrop-blur-sm shadow-lg">
                                        <Tag className="w-3 h-3" />
                                        <span>{restaurant.offers[0]}</span>
                                    </div>
                                )}
                            </div>

                            <div className="p-6">
                                <div className="flex items-center justify-between mb-2">
                                    <h3 className="text-xl font-bold text-secondary group-hover:text-primary transition-colors">{restaurant.name}</h3>
                                    <span className="text-sm font-bold text-slate-400">{restaurant.priceRange}</span>
                                </div>
                                <p className="text-slate-500 text-sm mb-4 line-clamp-1">{restaurant.cuisine}</p>

                                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                                    <div className="flex items-center text-slate-400 space-x-4">
                                        <div className="flex items-center space-x-1">
                                            <Clock className="w-4 h-4" />
                                            <span className="text-xs">{restaurant.deliveryTime}</span>
                                        </div>
                                    </div>
                                    <Link
                                        to={`/restaurant/${restaurant.id}`}
                                        className="text-primary text-sm font-bold border-b-2 border-transparent hover:border-primary transition-all pb-1"
                                    >
                                        View Menu
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;
