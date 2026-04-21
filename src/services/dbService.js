import {
    collection,
    getDocs,
    doc,
    getDoc,
    setDoc,
    addDoc,
    query,
    where,
    deleteDoc,
    updateDoc,
    serverTimestamp
} from "firebase/firestore";
import { db } from "../firebase";
import { restaurants as mockRestaurants } from "../data/mockData";

// Seeding function (to be called once if DB is empty)
export const seedDatabase = async () => {
    const querySnapshot = await getDocs(collection(db, "restaurants"));
    if (querySnapshot.empty) {
        console.log("Seeding database...");
        for (const restaurant of mockRestaurants) {
            const restRef = doc(db, "restaurants", restaurant.id.toString());
            await setDoc(restRef, restaurant);
        }
        console.log("Seeding complete!");
    }
};

// Fetch all restaurants
export const getAllRestaurants = async () => {
    const querySnapshot = await getDocs(collection(db, "restaurants"));
    return querySnapshot.docs.map(doc => ({ ...doc.data(), id: doc.id }));
};

// Fetch single restaurant by ID
export const getRestaurantById = async (id) => {
    const docRef = doc(db, "restaurants", id.toString());
    const docSnap = await getDoc(docRef);
    if (docSnap.exists()) {
        return { ...docSnap.data(), id: docSnap.id };
    }
    return null;
};

// Cart operations in Firebase
export const syncCartToFirebase = async (userId, cart) => {
    if (!userId) return;
    const cartRef = doc(db, "carts", userId);
    await setDoc(cartRef, { items: cart, updatedAt: serverTimestamp() });
};

export const getCartFromFirebase = async (userId) => {
    if (!userId) return [];
    const cartRef = doc(db, "carts", userId);
    const cartSnap = await getDoc(cartRef);
    if (cartSnap.exists()) {
        return cartSnap.data().items;
    }
    return [];
};

// Order operations
// Order operations
export const placeOrderInFirebase = async (userId, orderData) => {
    if (!userId) {
        console.error("placeOrderInFirebase: No userId provided");
        return null;
    }

    // Ensure no undefined values are passed to Firestore
    const cleanOrderData = {
        ...orderData,
        address: orderData.address || "No Address Provided",
        userId,
        status: 'Confirmed',
        createdAt: serverTimestamp()
    };

    try {
        const ordersRef = collection(db, "orders");
        const result = await addDoc(ordersRef, cleanOrderData);

        // Clear cart in Firebase after order (Non-blocking)
        try {
            const cartRef = doc(db, "carts", userId);
            await setDoc(cartRef, { items: [], updatedAt: serverTimestamp() });
        } catch (cartError) {
            console.warn("Order placed but failed to clear remote cart:", cartError);
        }

        return result.id;
    } catch (error) {
        console.error("Error placing order in Firebase:", error);
        throw error; // Re-throw so UI can handle it
    }
};

export const getUserOrders = async (userId) => {
    if (!userId) return [];
    try {
        const ordersRef = collection(db, "orders");
        const q = query(
            ordersRef,
            where("userId", "==", userId)
            // Note: In a real production app with many orders, you'd add:
            // orderBy("createdAt", "desc")
            // which requires a composite index in Firestore.
        );
        const querySnapshot = await getDocs(q);
        const orders = querySnapshot.docs.map(doc => ({
            ...doc.data(),
            id: doc.id,
            // Convert Firestore timestamp to Date if it exists
            createdAt: doc.data().createdAt?.toDate() || new Date()
        }));

        // Sort manually for now to avoid index requirement
        return orders.sort((a, b) => b.createdAt - a.createdAt);
    } catch (error) {
        console.error("Error fetching orders:", error);
        return [];
    }
};
// Address operations
export const updateUserAddress = async (userId, addressData) => {
    if (!userId) throw new Error('User ID is required');
    const userRef = doc(db, 'users', userId);
    // Use setDoc with merge to create or update the document safely
    await setDoc(userRef, {
        address: addressData,
        updatedAt: serverTimestamp()
    }, { merge: true });
};

export const getUserData = async (userId) => {
    if (!userId) return null;
    const userRef = doc(db, 'users', userId);
    const userSnap = await getDoc(userRef);
    if (userSnap.exists()) {
        return userSnap.data();
    }
    return null;
};
