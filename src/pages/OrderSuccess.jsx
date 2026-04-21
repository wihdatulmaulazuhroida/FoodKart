import React, { useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle2, Home, Package, ExternalLink, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

const OrderSuccess = () => {
    const { clearCart, cart } = useCart();
    const navigate = useNavigate();
    const location = useLocation();
    const amount = location.state?.amount || 0;

    // Clone cart for summary before clearing
    const summaryItems = [...cart];

    useEffect(() => {
        // Clear cart on success
        clearCart();

        if (amount === 0) {
            navigate('/');
        }
    }, [amount, clearCart, navigate]);

    return (
        <div className="pt-32 pb-20 bg-slate-50 min-h-screen px-4">
            <div className="max-w-2xl mx-auto">
                <div className="bg-white rounded-[2.5rem] shadow-premium p-10 md:p-16 border border-slate-100 text-center relative overflow-hidden">
                    {/* Confetti Animation Placeholder */}
                    <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary via-orange-400 to-yellow-400"></div>

                    <motion.div
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ type: "spring", stiffness: 200, damping: 10 }}
                        className="w-24 h-24 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-8 shadow-lg shadow-green-100"
                    >
                        <CheckCircle2 className="w-12 h-12" />
                    </motion.div>

                    <motion.h1
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-4xl font-extrabold text-secondary mb-4"
                    >
                        Order Successful!
                    </motion.h1>

                    <motion.p
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="text-slate-500 text-lg mb-10"
                    >
                        Yay! Your food is being prepared and will be delivered to you shortly.
                    </motion.p>

                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="bg-slate-50 rounded-3xl p-8 mb-10 border border-slate-100 text-left"
                    >
                        <h3 className="text-xl font-bold text-secondary mb-6 flex items-center space-x-2">
                            <Package className="w-5 h-5 text-primary" />
                            <span>Order Summary</span>
                        </h3>

                        <div className="space-y-4 mb-6">
                            {summaryItems.length > 0 ? summaryItems.map(item => (
                                <div key={item.id} className="flex justify-between items-center py-1">
                                    <span className="text-slate-600 font-medium">{item.name} <span className="text-slate-400 text-sm ml-2">x {item.quantity}</span></span>
                                    <span className="font-bold text-secondary">${(item.price * item.quantity).toFixed(2)}</span>
                                </div>
                            )) : (
                                <div className="text-slate-400 text-sm italic">Items details cleared.</div>
                            )}
                        </div>

                        <div className="pt-6 border-t border-slate-200 flex justify-between items-center">
                            <span className="text-lg font-bold text-secondary">Total Paid</span>
                            <span className="text-2xl font-extrabold text-primary">${amount.toFixed(2)}</span>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="grid grid-cols-1 md:grid-cols-2 gap-4 relative z-20"
                    >
                        <button
                            onClick={() => navigate('/')}
                            className="bg-primary text-white py-5 rounded-full font-bold flex items-center justify-center space-x-2 transition-all active:scale-95 shadow-lg shadow-primary/20 hover:bg-primary/90"
                        >
                            <Home className="w-5 h-5" />
                            <span>Back to Home</span>
                        </button>
                        <button
                            onClick={() => navigate('/orders')}
                            className="bg-slate-100 text-slate-700 py-5 rounded-full font-bold hover:bg-slate-200 transition-all active:scale-95 flex items-center justify-center space-x-2"
                        >
                            <span>Track Order</span>
                            <ExternalLink className="w-5 h-5" />
                        </button>
                    </motion.div>

                    <p className="mt-8 text-slate-400 text-sm font-medium flex items-center justify-center space-x-1 cursor-pointer hover:text-primary transition-colors">
                        <span>Need help? Contact support</span>
                        <ArrowRight className="w-4 h-4" />
                    </p>
                </div>
            </div>
        </div>
    );
};

export default OrderSuccess; 