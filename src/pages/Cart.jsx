import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, MapPin, Receipt, ShieldCheck, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { updateUserAddress } from '../services/dbService';
import { useToast } from '../context/ToastContext';

const Cart = () => {
    const { cart, updateQuantity, removeFromCart, cartTotal } = useCart();
    const { user, refreshUser } = useAuth();
    const { addToast } = useToast();
    const navigate = useNavigate();

    const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
    const [addressForm, setAddressForm] = useState({
        street: user?.address?.street || '',
        city: user?.address?.city || '',
        state: user?.address?.state || '',
        zip: user?.address?.zip || ''
    });
    const [isSaving, setIsSaving] = useState(false);

    const deliveryFee = 2.99;
    const tax = cartTotal * 0.1; // 10% tax
    const grandTotal = cartTotal + deliveryFee + tax;

    const handleAddressSubmit = async (e) => {
        e.preventDefault();
        if (!user) {
            navigate('/login', { state: { from: { pathname: '/cart' } } });
            return;
        }

        setIsSaving(true);
        try {
            await updateUserAddress(user.uid, addressForm);
            await refreshUser();
            setIsAddressModalOpen(false);
            addToast("Address updated successfully!");
        } catch (error) {
            addToast("Failed to update address", "error");
        } finally {
            setIsSaving(false);
        }
    };

    if (cart.length === 0) {
        return (
            <div className="pt-32 pb-20 flex flex-col items-center justify-center min-h-screen container mx-auto px-4 text-center">
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="bg-slate-100 p-10 rounded-full mb-8"
                >
                    <ShoppingBag className="w-20 h-20 text-slate-300" />
                </motion.div>
                <h2 className="text-3xl font-extrabold text-secondary mb-4">Your Cart is Empty</h2>
                <p className="text-slate-500 mb-10 max-w-md">Looks like you haven't added anything to your cart yet. Go ahead and explore our top restaurants!</p>
                <Link to="/" className="btn-primary py-4 px-10 text-lg">
                    Browse Restaurants
                </Link>
            </div>
        );
    }

    const currentAddress = user?.address
        ? `${user.address.street}, ${user.address.city}, ${user.address.state} ${user.address.zip}`
        : "No address set. Please add your delivery address.";

    return (
        <div className="pt-28 pb-20 bg-slate-50 min-h-screen">
            <div className="container mx-auto px-4">
                <h1 className="text-3xl font-extrabold text-secondary mb-10">My Cart ({cart.length})</h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                    {/* Cart Items */}
                    <div className="lg:col-span-2 space-y-6">
                        {cart.map((item, idx) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col md:flex-row items-center space-y-4 md:space-y-0 md:space-x-6"
                            >
                                <div className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0">
                                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                </div>

                                <div className="flex-1 text-center md:text-left">
                                    <h3 className="text-xl font-bold text-secondary">{item.name}</h3>
                                    <p className="text-slate-400 text-sm mt-1">{item.description}</p>
                                </div>

                                <div className="flex items-center space-x-4 bg-slate-50 rounded-2xl p-2 border border-slate-100">
                                    <button
                                        onClick={() => updateQuantity(item.id, -1)}
                                        className="p-1.5 hover:bg-white rounded-lg transition-all"
                                    >
                                        <Minus className="w-4 h-4 text-slate-500" />
                                    </button>
                                    <span className="font-bold text-secondary w-6 text-center">{item.quantity}</span>
                                    <button
                                        onClick={() => updateQuantity(item.id, 1)}
                                        className="p-1.5 hover:bg-white rounded-lg transition-all"
                                    >
                                        <Plus className="w-4 h-4 text-slate-500" />
                                    </button>
                                </div>

                                <div className="flex flex-col items-end min-w-[100px]">
                                    <p className="text-xl font-bold text-primary">${(item.price * item.quantity).toFixed(2)}</p>
                                    <button
                                        onClick={() => removeFromCart(item.id)}
                                        className="text-slate-300 hover:text-red-500 mt-2 transition-colors"
                                    >
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                </div>
                            </motion.div>
                        ))}

                        <div className="bg-primary/5 p-6 rounded-3xl border border-primary/10 flex items-start space-x-4">
                            <MapPin className="w-6 h-6 text-primary mt-1" />
                            <div className="flex-1">
                                <h4 className="font-bold text-secondary">Delivery Address</h4>
                                <p className="text-slate-500 text-sm">{currentAddress}</p>
                                <button
                                    onClick={() => setIsAddressModalOpen(true)}
                                    className="text-primary font-bold text-xs mt-2 uppercase tracking-wider hover:underline"
                                >
                                    {user?.address ? 'Change Address' : 'Add Address'}
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-white rounded-3xl p-8 shadow-premium border border-slate-100 sticky top-28">
                            <div className="flex items-center space-x-2 mb-8">
                                <Receipt className="w-6 h-6 text-primary" />
                                <h3 className="text-2xl font-bold text-secondary">Order Summary</h3>
                            </div>

                            <div className="space-y-4 mb-8">
                                <div className="flex justify-between font-medium text-slate-500">
                                    <span>Item Total</span>
                                    <span>${cartTotal.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between font-medium text-slate-500">
                                    <span>Delivery Fee</span>
                                    <span>${deliveryFee.toFixed(2)}</span>
                                </div>
                                <div className="flex justify-between font-medium text-slate-500">
                                    <span>Tax (10%)</span>
                                    <span>${tax.toFixed(2)}</span>
                                </div>
                                <div className="pt-4 border-t border-slate-100 flex justify-between">
                                    <span className="text-xl font-bold text-secondary">Grand Total</span>
                                    <span className="text-2xl font-extrabold text-primary">${grandTotal.toFixed(2)}</span>
                                </div>
                            </div>

                            <button
                                onClick={() => {
                                    if (!user?.address) {
                                        addToast("Please set a delivery address first", "warning");
                                        setIsAddressModalOpen(true);
                                        return;
                                    }
                                    navigate('/payment', { state: { total: grandTotal } });
                                }}
                                className="btn-primary w-full py-5 text-lg flex items-center justify-center space-x-2"
                            >
                                <span>Proceed to Payment</span>
                                <ArrowRight className="w-5 h-5" />
                            </button>

                            <div className="mt-6 flex items-center justify-center space-x-2 text-slate-400 text-xs">
                                <ShieldCheck className="w-4 h-4" />
                                <span>Secure Checkout with 256-bit encryption</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Address Modal */}
            <AnimatePresence>
                {isAddressModalOpen && (
                    <div className="fixed inset-0 z-[60] flex items-center justify-center px-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsAddressModalOpen(false)}
                            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
                        ></motion.div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="bg-white w-full max-w-2xl rounded-[2.5rem] p-8 md:p-12 shadow-2xl relative z-10 border border-slate-100"
                        >
                            <button
                                onClick={() => setIsAddressModalOpen(false)}
                                className="absolute top-8 right-8 p-2 rounded-full hover:bg-slate-100 transition-colors"
                            >
                                <X className="w-6 h-6 text-slate-400" />
                            </button>

                            <div className="mb-10">
                                <h3 className="text-3xl font-extrabold text-secondary mb-2">Delivery Details</h3>
                                <p className="text-slate-500 font-medium">Where should we deliver your delicious food?</p>
                            </div>

                            <form onSubmit={handleAddressSubmit} className="space-y-6">
                                <div>
                                    <label className="block text-sm font-bold text-secondary mb-2 ml-1">Street Address</label>
                                    <input
                                        type="text"
                                        required
                                        className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all font-medium"
                                        placeholder="123 Food Street"
                                        value={addressForm.street}
                                        onChange={(e) => setAddressForm({ ...addressForm, street: e.target.value })}
                                    />
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-bold text-secondary mb-2 ml-1">City</label>
                                        <input
                                            type="text"
                                            required
                                            className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all font-medium"
                                            placeholder="City"
                                            value={addressForm.city}
                                            onChange={(e) => setAddressForm({ ...addressForm, city: e.target.value })}
                                        />
                                    </div>
                                    <div className="md:col-span-1">
                                        <label className="block text-sm font-bold text-secondary mb-2 ml-1">State</label>
                                        <input
                                            type="text"
                                            required
                                            className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all font-medium text-center"
                                            placeholder="ST"
                                            maxLength={2}
                                            value={addressForm.state}
                                            onChange={(e) => setAddressForm({ ...addressForm, state: e.target.value.toUpperCase() })}
                                        />
                                    </div>
                                    <div className="md:col-span-1">
                                        <label className="block text-sm font-bold text-secondary mb-2 ml-1">Zip Code</label>
                                        <input
                                            type="text"
                                            required
                                            className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-primary/10 transition-all font-medium"
                                            placeholder="Zip"
                                            value={addressForm.zip}
                                            onChange={(e) => setAddressForm({ ...addressForm, zip: e.target.value })}
                                        />
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={isSaving}
                                    className="btn-primary w-full py-4 text-lg mt-4 flex items-center justify-center space-x-2 disabled:opacity-70"
                                >
                                    {isSaving ? (
                                        <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                    ) : (
                                        <>
                                            <MapPin className="w-5 h-5" />
                                            <span>Save Address</span>
                                        </>
                                    )}
                                </button>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Cart;

