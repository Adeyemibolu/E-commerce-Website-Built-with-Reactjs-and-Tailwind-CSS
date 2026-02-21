// import React, { createContext, useContext, useEffect, useState } from 'react';

// const CartContext = createContext();

// export const CartProvider = ({ children }) => {
//     const [cart, setCart] = useState(() => {
//         try {
//             const saveCart = localStorage.getItem('cart');
//             return saveCart ? JSON.parse(saveCart) : [];
//         } catch {
//             return [];
//         }
//     });

//     //Next
//     useEffect(() => {
//     localStorage.setItem('cart', JSON.stringify(cart));
//     }, [cart]);

//     //ADD
//     const addToCart = (item, quantity = 1) => {
//         setCart(prevCart => {
//             const existingItem = prevCart.find(ci => ci.id === item.id)
//             if(existingItem) {
//                 return prevCart.map(ci => 
//                     ci.id === item.id ? {...ci, Quantity: ci.Quantity + Quantity } : ci
//                 )
//             }
//             else{
//                 return[... prevCart, {...item, Quantity}]
//             }
//         })
//     }

//     // next
//     const removeFromCart = itemId => {
//         setCart(prevCart => prevCart.filter(ci => ci.id !== itemId))
//     }

//     //updateitem
//     const updateQuantity = (itemId, newQuantity) => {
//         if(newQuantity < 1) return;
//         setCart(prevCart => 
//             prevCart.map(ci => ci.id === itemId ? {...ci, quantity, newQuantity} : ci)
//         )
//     }

//     //clear
//     const clearCart = () => {
//         setCart([])
//     }

//     //cost
//     const getCartTotal = () => cart.reduce((total, ci) => total + ci.price * ci.Quantity, 0)

//     //calc
//     const cartCount = cart.reduce((count, ci) => count + ci.Quantity, 0)

//     return (
//         <CartContext.Provider value={{
//             cart,
//             cartCount,
//             addToCart,
//             removeFromCart,
//             updateQuantity,
//             clearCart,
//             getCartTotal
//         }}>
//             {children}
//         </CartContext.Provider>
//     );
// }   

// //custom hooks
// export const useCart = () => {
//     const context = useContext(CartContext);
//     if (!context) {
//         throw new Error('useCart must be used within a CartProvider');
//     }
//     return context;
// };




// ...existing code...
import React, { createContext, useContext, useEffect, useState } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem('cart')) || [];
        } catch {
            return [];
        }
    });

    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cart));
    }, [cart]);

    const addToCart = (product, qty = 1) => {
        setCart(prev => {
            const existing = prev.find(i => i.id === product.id);
            if (existing) {
                return prev.map(i =>
                    i.id === product.id ? { ...i, quantity: (i.quantity || 0) + qty } : i
                );
            }
            return [...prev, { ...product, quantity: qty }];
        });
    };

    const removeFromCart = (id) => {
        setCart(prev => prev.filter(i => i.id !== id));
    };

    const updateQuantity = (id, quantity) => {
        if (quantity <= 0) {
            removeFromCart(id);
            return;
        }
        setCart(prev => prev.map(i => (i.id === id ? { ...i, quantity } : i)));
    };

    const clearCart = () => setCart([]);

    const getCartTotal = () =>
        cart.reduce((sum, item) => sum + (item.price ?? 0) * (item.quantity ?? 0), 0);

    return (
        <CartContext.Provider
            value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, getCartTotal }}
        >
            {children}
        </CartContext.Provider>
    );
};

export const useCart = () => useContext(CartContext);
// ...existing code...