import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CreditCard, AlertCircle, ChevronLeft, Lock } from 'lucide-react';
import { placeOrderInFirebase } from '../services/dbService';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Payment = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { user } = useAuth();
    const { cart, clearCart } = useCart();
    const totalAmount = location.state?.total || 0;

    const [enteredAmount, setEnteredAmount] = useState('');
    const [error, setError] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);

    const handlePayment = async (e) => {
        e.preventDefault();
        setError('');

        if (!user || !user.uid) {
            setError("User not authenticated. Please login again.");
            return;
        }

        // Allow small floating point differences
        if (Math.abs(parseFloat(enteredAmount) - totalAmount) < 0.01) {
            console.log("Starting Payment Process...");
            console.log("User ID:", user?.uid);
            console.log("Cart items:", cart?.length);
            setIsProcessing(true);

            try {
                const orderData = {
                    items: cart,
                    totalAmount: totalAmount,
                    address: user.address || "No Address Provided",
                    paymentStatus: 'Paid',
                    orderDate: new Date().toISOString()
                };

                console.log("Sending order data to Firebase:", orderData);

                // Direct call without timeout race - let Firebase handle its own timeouts
                const orderId = await placeOrderInFirebase(user.uid, orderData);

                console.log("Order placed successfully! ID:", orderId);

                if (orderId) {
                    console.log("Clearing cart...");
                    clearCart();
                    console.log("Navigating to success page...");
                    navigate('/order-success', { state: { amount: totalAmount, orderId } });
                } else {
                    throw new Error("Order creation failed (no ID returned)");
                }
            } catch (err) {
                console.error("Payment Error Details:", {
                    message: err.message,
                    code: err.code,
                    name: err.name,
                    stack: err.stack
                });

                // Provide more specific error messages based on Firebase error codes
                let errorMessage = "Failed to process order. ";
                if (err.code === 'resource-exhausted') {
                    errorMessage = "⚠️ Firebase quota exceeded! The free tier daily limit has been reached. Please try again tomorrow or upgrade to Firebase Blaze plan.";
                } else if (err.code === 'permission-denied') {
                    errorMessage += "Permission denied. Please check Firebase rules.";
                } else if (err.code === 'unavailable') {
                    errorMessage += "Firebase is unavailable. Check your internet connection.";
                } else if (err.code === 'unauthenticated') {
                    errorMessage += "Please login again to continue.";
                } else {
                    errorMessage += err.message || "Unknown error occurred.";
                }

                setError(errorMessage);
                setIsProcessing(false);
            }
        } else {
            setError(`Incorrect amount. Please enter the exact total: $${totalAmount.toFixed(2)}`);
        }
    };

    if (totalAmount === 0) {
        return (
            <div className="pt-32 flex flex-col items-center justify-center container mx-auto px-4">
                <h2 className="text-2xl font-bold mb-4">No order to pay for.</h2>
                <button onClick={() => navigate('/')} className="btn-primary">Back to Home</button>
            </div>
        );
    }

    return (
        <div className="pt-32 pb-20 bg-slate-50 min-h-screen px-4">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="max-w-xl mx-auto"
            >
                <button
                    onClick={() => navigate('/cart')}
                    className="flex items-center text-slate-500 hover:text-primary mb-8 font-bold transition-all"
                >
                    <ChevronLeft className="w-5 h-5" />
                    <span>Back to Cart</span>
                </button>

                <div className="bg-white rounded-[2rem] shadow-premium p-8 md:p-12 border border-slate-100 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -mr-10 -mt-10"></div>

                    <div className="text-center mb-10">
                        <div className="bg-primary/10 w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-6">
                            <CreditCard className="w-10 h-10 text-primary" />
                        </div>
                        <h1 className="text-3xl font-extrabold text-secondary">Payment</h1>
                        <p className="text-slate-500 font-medium mt-2">To complete your order, please enter the exact total amount below.</p>
                    </div>

                    <div className="bg-slate-50 rounded-2xl p-6 mb-10 flex flex-col items-center border border-slate-100">
                        <span className="text-slate-500 font-medium mb-1">Total Payable Amount</span>
                        <span className="text-4xl font-extrabold text-secondary">${totalAmount.toFixed(2)}</span>
                    </div>

                    <form onSubmit={handlePayment} className="space-y-6">
                        <div>
                            <label className="block text-sm font-bold text-secondary mb-3 ml-1">Confirm Amount to Pay</label>
                            <div className="relative group">
                                <span className="absolute left-6 top-1/2 -translate-y-1/2 text-2xl font-bold text-slate-400 group-focus-within:text-primary transition-colors">$</span>
                                <input
                                    type="number"
                                    step="0.01"
                                    required
                                    placeholder="0.00"
                                    className="w-full pl-12 pr-6 py-5 bg-slate-50 border-2 border-slate-100 rounded-3xl text-2xl font-extrabold focus:outline-none focus:border-primary focus:bg-white transition-all text-secondary"
                                    value={enteredAmount}
                                    onChange={(e) => setEnteredAmount(e.target.value)}
                                />
                            </div>
                            {error && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="flex items-center space-x-2 text-red-500 text-sm font-bold mt-4 bg-red-50 p-3 rounded-xl border border-red-100"
                                >
                                    <AlertCircle className="w-4 h-4" />
                                    <span>{error}</span>
                                </motion.div>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={isProcessing}
                            className="btn-primary w-full py-6 text-xl flex items-center justify-center space-x-3 disabled:opacity-70 group"
                        >
                            {isProcessing ? (
                                <div className="w-8 h-8 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
                            ) : (
                                <>
                                    <Lock className="w-6 h-6" />
                                    <span>Pay Now</span>
                                </>
                            )}
                        </button>
                    </form>

                    <p className="text-center text-slate-400 text-xs mt-10">
                        This is a <b>Payment</b> gateway for demonstration purposes only. <br />
                        <button
                            type="button"
                            onClick={async () => {
                                try {
                                    console.log("Testing connection (READ & WRITE)...");
                                    const { getDocs, collection, addDoc } = await import("firebase/firestore");
                                    const { db } = await import("../firebase");

                                    // 1. Test Read
                                    const snapshot = await getDocs(collection(db, "restaurants"));
                                    console.log("Read Success. Size:", snapshot.size);

                                    // 2. Test Write
                                    const testRef = collection(db, "test_connection");
                                    await addDoc(testRef, {
                                        timestamp: new Date(),
                                        test: "Can I write?",
                                        user: user?.uid || "anonymous"
                                    });
                                    console.log("Write Success!");

                                    alert(`Connection PERFECT! \nRead: ${snapshot.size} items\nWrite: Success`);
                                } catch (e) {
                                    alert(`Connection Error: ${e.message}\nCode: ${e.code}`);
                                    console.error("Test Connection Error:", e);
                                }
                            }}
                            className="text-primary hover:underline text-xs mt-2"
                        >
                            [Debug: Test Read & Write]
                        </button>
                    </p>
                </div>
            </motion.div>
        </div>
    );
};

export default Payment;
