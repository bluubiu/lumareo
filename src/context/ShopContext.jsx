import React, { createContext, useContext, useState, useEffect } from 'react';
import { collection, getDocs, doc, setDoc, getDoc } from "firebase/firestore";
import { db } from "../lib/firebase";
import { useAuth } from './AuthContext';

const ShopContext = createContext();

export const useShop = () => useContext(ShopContext);

export const ShopProvider = ({ children }) => {
    const [products, setProducts] = useState([]);
    const [cartItems, setCartItems] = useState([]);
    const [wishlist, setWishlist] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [loading, setLoading] = useState(true);
    const { currentUser } = useAuth();

    // Fetch products from Firebase
    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const querySnapshot = await getDocs(collection(db, "products"));
                const productsParams = [];
                querySnapshot.forEach((doc) => {
                    productsParams.push({ id: doc.id, ...doc.data() });
                });
                setProducts(productsParams);
            } catch (error) {
                console.error("Error fetching products: ", error);
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    // Sync with User Profile (Load/Clear)
    useEffect(() => {
        const fetchUserData = async () => {
            if (currentUser) {
                try {
                    const docRef = doc(db, "users", currentUser.uid);
                    const docSnap = await getDoc(docRef);
                    if (docSnap.exists()) {
                        const data = docSnap.data();
                        setCartItems(data.cart || []);
                        setWishlist(data.wishlist || []);
                    } else {
                        // Initialize empty for new user or if doc doesn't exist
                        setCartItems([]);
                        setWishlist([]);
                    }
                } catch (error) {
                    console.error("Error fetching user data:", error);
                }
            } else {
                // User logged out: Clear data
                setCartItems([]);
                setWishlist([]);
            }
        };

        fetchUserData();
    }, [currentUser]);

    // Save to Firestore helper
    const saveUserData = async (newCart, newWishlist) => {
        if (!currentUser) return;
        try {
            await setDoc(doc(db, "users", currentUser.uid), {
                cart: newCart,
                wishlist: newWishlist
            }, { merge: true });
        } catch (error) {
            console.error("Error saving user data:", error);
        }
    };

    const addToCart = (product) => {
        console.log("Added to cart:", product.name);
        setCartItems(prev => {
            let newCart;
            const existing = prev.find(item => item.id === product.id);
            if (existing) {
                newCart = prev.map(item =>
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            } else {
                newCart = [...prev, { ...product, quantity: 1 }];
            }
            saveUserData(newCart, wishlist);
            return newCart;
        });
    };

    const toggleWishlist = (product) => {
        setWishlist(prev => {
            let newWishlist;
            if (prev.find(item => item.id === product.id)) {
                newWishlist = prev.filter(item => item.id !== product.id);
            } else {
                newWishlist = [...prev, product];
            }
            saveUserData(cartItems, newWishlist);
            return newWishlist;
        });
    };

    // Derived state for filtering
    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const getByCategory = (category) => {
        return products.filter(p => p.category === category);
    };

    const newArrivals = products.filter(p => p.isNew);

    const value = {
        products,
        cartItems,
        wishlist,
        searchQuery,
        setSearchQuery,
        addToCart,
        toggleWishlist,
        filteredProducts,
        getByCategory,
        newArrivals,
        loading
    };

    return (
        <ShopContext.Provider value={value}>
            {children}
        </ShopContext.Provider>
    );
};
