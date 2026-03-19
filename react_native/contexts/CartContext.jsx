// context/CartContext.jsx
import React, { createContext, useState, useContext, useEffect } from 'react'; // 添加 useEffect
import AsyncStorage from '@react-native-async-storage/async-storage'; // 导入 AsyncStorage

const CartContext = createContext();
const CART_STORAGE_KEY = '@user_cart'; // 定义存储键名

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true); // 可选：加载状态

  // 🟢 1. 初始化加载 - 从 AsyncStorage 读取购物车
  useEffect(() => {
    const loadCart = async () => {
      try {
        const savedCart = await AsyncStorage.getItem(CART_STORAGE_KEY);
        if (savedCart) {
          setCartItems(JSON.parse(savedCart));
        }
      } catch (error) {
        console.error('加载购物车失败:', error);
      } finally {
        setIsLoading(false);
      }
    };
    
    loadCart();
  }, []);

  // 🟢 2. 自动保存 - 购物车变化时保存到 AsyncStorage
  useEffect(() => {
    const saveCart = async () => {
      try {
        // 只有在非加载状态下才保存，避免初始化时覆盖
        if (!isLoading) {
          await AsyncStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
        }
      } catch (error) {
        console.error('保存购物车失败:', error);
      }
    };
    
    saveCart();
  }, [cartItems, isLoading]);

  // 添加商品
  const addToCart = (product) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === product.id);
      
      if (existingItem) {
        return prevItems.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevItems, { ...product, quantity: 1 }];
      }
    });
  };

  // 减少数量
  const decreaseQuantity = (productId) => {
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === productId
          ? { ...item, quantity: Math.max(0, item.quantity - 1) }
          : item
      ).filter(item => item.quantity > 0)
    );
  };

  // 增加数量
  const increaseQuantity = (productId) => {
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  // 移除商品
  const removeFromCart = (productId) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
  };

  // 🟢 3. 清空购物车（同时清空 AsyncStorage）
  const clearCart = async () => {
    setCartItems([]);
    try {
      await AsyncStorage.removeItem(CART_STORAGE_KEY);
    } catch (error) {
      console.error('清空购物车失败:', error);
    }
  };

  // 计算总价
  const getTotalPrice = () => {
    return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  };

  // 计算总数量
  const getTotalItems = () => {
    return cartItems.reduce((sum, item) => sum + item.quantity, 0);
  };

  return (
    <CartContext.Provider value={{
      cartItems,
      isLoading, // 可选：暴露加载状态
      addToCart,
      decreaseQuantity,
      increaseQuantity,
      removeFromCart,
      clearCart,
      getTotalPrice,
      getTotalItems
    }}>
      {children}
    </CartContext.Provider>
  );
}

// 自定义 Hook
export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}