import { createContext, useEffect, useState } from "react";
import { fetchCategories } from "../Service/CategoryService";
import { fetchItems } from "../Service/ItemService";

export const AppContext = createContext(null);

export const AppContextProvider = (props) => {
  const [categories, setCategories] = useState([]);
  const [itemsData, setItemsData] = useState([]);
  const [auth, setAuth] = useState({ token: null, role: null });
  const [cartItems, setCartItems] = useState([]);

  // ✅ Set Auth Data
  const setAuthData = (token, role) => {
    setAuth({ token, role });
  };

  // clear cart
  const clearCart = ()=>{
    setCartItems([])
  }

  // ✅ Add to Cart (using itemId consistently)
  const addToCart = (item) => {
    setCartItems((prevCart) => {
      const existingItem = prevCart.find(
        (cartItem) => cartItem.itemId === item.itemId
      );

      if (existingItem) {
        return prevCart.map((cartItem) =>
          cartItem.itemId === item.itemId
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      } else {
        return [...prevCart, { ...item, quantity: 1 }];
      }
    });
  };

  // ✅ Remove from Cart (safe update)
  const removeFromCart = (itemId) => {
    setCartItems((prev) =>
      prev.filter((item) => item.itemId !== itemId)
    );
  };

  // ✅ Update Quantity (fixed typo + safe state)
  const updateQuantity = (itemId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(itemId);
      return;
    }

    setCartItems((prev) =>
      prev.map((item) =>
        item.itemId === itemId
          ? { ...item, quantity: newQuantity }
          : item
      )
    );
  };

  // ✅ Load initial data
  useEffect(() => {
    async function loadData() {
      try {
        const token = localStorage.getItem("token");
        const role = localStorage.getItem("role");

        if (token && role) {
          setAuthData(token, role);
        }

        const categoryResponse = await fetchCategories();
        const itemResponse = await fetchItems();

        setCategories(categoryResponse?.data || []);
        setItemsData(itemResponse?.data || []);
      } catch (error) {
        console.error("Error loading data:", error);
      }
    }

    loadData();
  }, []);

  // ✅ Persist auth in localStorage
  useEffect(() => {
    if (auth.token && auth.role) {
      localStorage.setItem("token", auth.token);
      localStorage.setItem("role", auth.role);
    } else {
      localStorage.removeItem("token");
      localStorage.removeItem("role");
    }
  }, [auth]);

  const contextValue = {
    categories,
    setCategories,
    itemsData,
    setItemsData,
    auth,
    setAuthData,
    cartItems,
    setCartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart
  };

  return (
    <AppContext.Provider value={contextValue}>
      {props.children}
    </AppContext.Provider>
  );
};