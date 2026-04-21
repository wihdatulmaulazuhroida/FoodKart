import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Package, Clock, MapPin, ChevronRight, ShoppingBag } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { getUserOrders } from '../services/dbService';
import { Link } from 'react-router-dom';

const Orders = () => {
    const { user } = useAuth();
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            if (user) {
                const data = await getUserOrders(user.uid);
                setOrders(data);
            }
            setLoading(false);
        };
        fetchOrders();
    }, [user]);

    if (loading) {
        return (
            <div className="h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-primary"></div>
            </div>
        );
    }

    return (
        <div className="pt-32 pb-20 bg-slate-50 min-h-screen px-4">
            <div className="container mx-auto max-w-4xl">
                <div className="flex items-center justify-between mb-10">
                    <div>
                        <h1 className="text-4xl font-extrabold text-secondary mb-2">My Orders</h1>
                        <p className="text-slate-500 font-medium">Track and manage your past orders</p>
                    </div>
                    <div className="bg-white p-3 rounded-2xl shadow-sm border border-slate-100">
                        <Package className="w-8 h-8 text-primary" />
                    </div>
                </div>

                {orders.length === 0 ? (
                    <div className="bg-white rounded-[2.5rem] p-16 shadow-premium text-center border border-slate-100">
                        <div className="bg-slate-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-8">
                            <ShoppingBag className="w-12 h-12 text-slate-200" />
                        </div>
                        <h3 className="text-2xl font-bold text-secondary mb-4">No Orders Yet</h3>
                        <p className="text-slate-400 mb-8 max-w-md mx-auto">
                            It looks like you haven't placed any orders yet. Explore our top restaurants and grab some delicious food!
                        </p>
                        <Link to="/" className="btn-primary px-10 py-4 inline-block">
                            Start Exploring
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {orders.map((order, idx) => (
                            <motion.div
                                key={order.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="bg-white rounded-[2rem] p-6 md:p-8 shadow-sm border border-slate-100 hover:shadow-xl transition-all group"
                            >
                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                                    <div className="flex items-start space-x-6">
                                        <div className="w-20 h-20 rounded-2xl overflow-hidden flex-shrink-0 bg-slate-50 flex items-center justify-center">
                                            {order.items && order.items[0]?.image ? (
                                                <img src={order.items[0].image} alt="food" className="w-full h-full object-cover" />
                                            ) : (
                                                <Package className="w-10 h-10 text-slate-200" />
                                            )}
                                        </div>
                                        <div>
                                            <div className="flex items-center space-x-3 mb-1">
                                                <h4 className="font-bold text-secondary text-xl">Order #{order.id.slice(-6).toUpperCase()}</h4>
                                                <span className={`px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${order.status === 'Delivered' ? 'bg-green-100 text-green-600' : 'bg-primary/10 text-primary'
                                                    }`}>
                                                    {order.status}
                                                </span>
                                            </div>
                                            <p className="text-slate-500 text-sm mb-3">
                                                {order.items?.length || 0} items • ${order.totalAmount?.toFixed(2)}
                                            </p>
                                            <div className="flex flex-wrap gap-4 text-xs font-semibold text-slate-400">
                                                <div className="flex items-center space-x-1.5">
                                                    <Clock className="w-3.5 h-3.5" />
                                                    <span>{order.createdAt.toLocaleDateString()} at {order.createdAt.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                                                </div>
                                                <div className="flex items-center space-x-1.5">
                                                    <MapPin className="w-3.5 h-3.5" />
                                                    <span className="line-clamp-1 max-w-[150px]">{order.address?.street || 'Default Address'}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between md:flex-col md:items-end gap-4 border-t md:border-t-0 pt-4 md:pt-0 border-slate-50">
                                        <div className="text-right">
                                            <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-1">Total Amount</p>
                                            <p className="text-2xl font-black text-secondary group-hover:text-primary transition-colors">${order.totalAmount?.toFixed(2)}</p>
                                        </div>
                                        <button className="flex items-center space-x-2 text-primary font-bold text-sm hover:translate-x-1 transition-transform group/btn">
                                            <span>View Details</span>
                                            <ChevronRight className="w-4 h-4" />
                                        </button>
                                    </div>
                                </div>

                                {/* Order Items Preview (on hover or expandable - keep simple for now) */}
                                <div className="mt-6 pt-6 border-t border-slate-50 flex overflow-x-auto space-x-4 scrollbar-hide">
                                    {(order.items || []).map((item, i) => (
                                        <div key={i} className="flex-shrink-0 flex items-center space-x-3 bg-slate-50 px-4 py-2 rounded-xl">
                                            <span className="text-xs font-bold text-primary">{item.quantity}x</span>
                                            <span className="text-sm font-medium text-slate-600 whitespace-nowrap">{item.name}</span>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Orders;
