import { createContext, useState } from "react";


export const CartContext = createContext();


function CartProvider({ children }) {

  const [cartList, setCartList] = useState([]);



  const addToCart = (book) => {

    setCartList((prevCart) => [
      ...prevCart,
      book
    ]);

  };



  const deleteFromCart = (id) => {

    const updatedCart = cartList.filter(
      (book) => book.key !== id
    );

    setCartList(updatedCart);

  };



  const clearCart = () => {

    setCartList([]);

  };



  return (

    <CartContext.Provider

      value={{
        cartList,
        addToCart,
        deleteFromCart,
        clearCart
      }}

    >

      {children}

    </CartContext.Provider>

  );

}


export default CartProvider;