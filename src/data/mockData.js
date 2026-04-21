export const restaurants = [
    {
        id: 1,
        name: "The Pizza Haven",
        cuisine: "Italian, Pizza, Fast Food",
        rating: 4.5,
        deliveryTime: "30-40 min",
        priceRange: "$$",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&auto=format&fit=crop&q=60",
        offers: ["50% OFF up to $10", "Free Delivery"],
        menu: [
            { id: 101, name: "Margherita Pizza", price: 12.99, description: "Classic tomato sauce, mozzarella, and fresh basil", image: "https://images.unsplash.com/photo-1574071318508-1cdbad80ad38?w=800&auto=format&fit=crop&q=60", category: "Pizza" },
            { id: 102, name: "Pepperoni Feast", price: 14.99, description: "Loaded with spicy pepperoni and extra cheese", image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=800&auto=format&fit=crop&q=60", category: "Pizza" },
            { id: 103, name: "Veggie Delight", price: 13.49, description: "Mushrooms, bell peppers, onions, and olives", image: "https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?w=800&auto=format&fit=crop&q=60", category: "Pizza" },
            { id: 104, name: "Garlic Breadsticks", price: 5.99, description: "Baked fresh with garlic butter and herbs", image: "https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?w=800&auto=format&fit=crop&q=60", category: "Sides" },
            { id: 105, name: "BBQ Chicken Wings", price: 9.99, description: "Tender wings tossed in smoky BBQ sauce", image: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?w=800&auto=format&fit=crop&q=60", category: "Sides" }
        ]
    },
    {
        id: 2,
        name: "Burger Empire",
        cuisine: "American, Burgers, Shakes",
        rating: 4.2,
        deliveryTime: "25-35 min",
        priceRange: "$",
        image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=800&auto=format&fit=crop&q=60",
        offers: ["Buy 1 Get 1 Free", "20% OFF on first order"],
        menu: [
            { id: 201, name: "Classic Cheeseburger", price: 9.99, description: "Juicy beef patty with cheddar cheese and pickles", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&auto=format&fit=crop&q=60", category: "Burgers" },
            { id: 202, name: "Double Bacon Burger", price: 12.99, description: "Two beef patties with crispy bacon and BBQ sauce", image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=800&auto=format&fit=crop&q=60", category: "Burgers" },
            { id: 203, name: "Crispy Chicken Sandwich", price: 11.49, description: "Golden fried chicken breast with spicy mayo", image: "https://images.unsplash.com/photo-1610614819513-58e34989848b?w=800&auto=format&fit=crop&q=60", category: "Chicken" },
            { id: 204, name: "Large French Fries", price: 3.99, description: "Golden and crispy potato fries", image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=800&auto=format&fit=crop&q=60", category: "Sides" },
            { id: 205, name: "Chocolate Milkshake", price: 4.99, description: "Thick and creamy Belgian chocolate shake", image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=800&auto=format&fit=crop&q=60", category: "Drinks" }
        ]
    },
    {
        id: 3,
        name: "Sushi Zen",
        cuisine: "Japanese, Sushi, Seafood",
        rating: 4.8,
        deliveryTime: "40-50 min",
        priceRange: "$$$",
        image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800&auto=format&fit=crop&q=60",
        offers: ["Flat $5 OFF", "Complimentary Miso Soup"],
        menu: [
            { id: 301, name: "Salmon Nigiri (6pcs)", price: 18.99, description: "Fresh salmon over seasoned sushi rice", image: "https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?w=800&auto=format&fit=crop&q=60", category: "Sushi" },
            { id: 302, name: "Dragon Roll", price: 15.99, description: "Eel and cucumber inside, topped with avocado", image: "https://images.unsplash.com/photo-1617196034183-421b4917c92d?w=800&auto=format&fit=crop&q=60", category: "Rolls" },
            { id: 303, name: "Miso Soup", price: 4.99, description: "Traditional Japanese soybean paste soup", image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&auto=format&fit=crop&q=60", category: "Starters" },
            { id: 304, name: "Crunchy Tempura Roll", price: 13.99, description: "Shrimp tempura, cucumber and spicy mayo", image: "https://images.unsplash.com/photo-1559700014-f7243aa5d277?w=800&auto=format&fit=crop&q=60", category: "Rolls" },
            { id: 305, name: "Green Tea Ice Cream", price: 6.99, description: "Matcha flavored creamy dessert", image: "https://images.unsplash.com/photo-1505394033325-16fb90333742?w=800&auto=format&fit=crop&q=60", category: "Desserts" }
        ]
    },
    {
        id: 4,
        name: "Spice of India",
        cuisine: "Indian, Curry, Mughlai",
        rating: 4.6,
        deliveryTime: "30-45 min",
        priceRange: "$$",
        image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop&q=60",
        offers: ["30% OFF up to $15", "Items at $9.99"],
        menu: [
            { id: 401, name: "Butter Chicken", price: 16.99, description: "Tender chicken in a creamy tomato-based sauce", image: "https://images.unsplash.com/photo-1603894527177-94283b370608?w=800&auto=format&fit=crop&q=60", category: "Main" },
            { id: 402, name: "Garlic Naan", price: 3.49, description: "Traditional flatbread baked with garlic and butter", image: "https://images.unsplash.com/photo-1601050690597-df056fb47795?w=800&auto=format&fit=crop&q=60", category: "Breads" },
            { id: 403, name: "Vegetable Biryani", price: 14.49, description: "Fragrant basmati rice cooked with mixed vegetables", image: "https://images.unsplash.com/photo-1563379091339-03b21bc4a4f8?w=800&auto=format&fit=crop&q=60", category: "Main" },
            { id: 404, name: "Paneer Tikka", price: 12.99, description: "Grilled cottage cheese marinated in spices", image: "https://images.unsplash.com/photo-1567184109171-9694b5954605?w=800&auto=format&fit=crop&q=60", category: "Starters" },
            { id: 405, name: "Mango Lassi", price: 4.49, description: "Traditional sweet yogurt-based mango drink", image: "https://images.unsplash.com/photo-1546173159-315724a31696?w=800&auto=format&fit=crop&q=60", category: "Drinks" }
        ]
    },
    {
        id: 5,
        name: "Wok Express",
        cuisine: "Chinese, Noodles, Stir-fry",
        rating: 4.3,
        deliveryTime: "20-30 min",
        priceRange: "$",
        image: "https://images.unsplash.com/photo-1512058560366-cd2427ffaa6d?w=800&auto=format&fit=crop&q=60",
        offers: ["Extra 10% for Gold", "Meal Box at $12"],
        menu: [
            { id: 501, name: "Hakka Noodles", price: 11.99, description: "Stir-fried noodles with crisp vegetables", image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=800&auto=format&fit=crop&q=60", category: "Noodles" },
            { id: 502, name: "Kung Pao Chicken", price: 13.99, description: "Spicy stir-fry with peanuts and vegetables", image: "https://images.unsplash.com/photo-1525755662763-4f194d3047dc?w=800&auto=format&fit=crop&q=60", category: "Mains" },
            { id: 503, name: "Spring Rolls (4pcs)", price: 6.49, description: "Crispy rolls with vegetable filling", image: "https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?w=800&auto=format&fit=crop&q=60", category: "Starters" },
            { id: 504, name: "Fried Rice", price: 10.99, description: "Aromatic jasmine rice with egg and scallions", image: "https://images.unsplash.com/photo-1512058560366-cd2427ffaa6d?w=800&auto=format&fit=crop&q=60", category: "Rice" },
            { id: 505, name: "Dim Sum Platter", price: 14.99, description: "Assortment of steamed vegetable and meat dumplings", image: "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=800&auto=format&fit=crop&q=60", category: "Starters" }
        ]
    }
];
