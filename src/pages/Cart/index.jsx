import { useContext } from "react";
import { CartContext } from "../../context/CartContext";
import { useNavigate } from "react-router-dom";
import Header from "../../components/Header";

import "./index.css";

function Cart() {

  const { cartList, deleteFromCart } = useContext(CartContext);

  const navigate = useNavigate();


  return (
    <>
      <Header />

      <div className="cart-container">

        <h1>Shopping Cart</h1>


        {cartList.length === 0 ? (

          <h2>Your cart is empty</h2>

        ) : (

          <>

            <div className="cart-list">

              {cartList.map((book) => (

                <div 
                  className="cart-card"
                  key={book.key}
                >

                  <img
  src={book.coverImage}
  alt={book.title}
  className="cart-image"
/>

                  <div className="cart-info">

                    <h2>
                      {book.title}
                    </h2>


                    <p>
                      Price: $10
                    </p>


                    <button
                      className="remove-button"
                      onClick={() => deleteFromCart(book.key)}
                    >
                      Remove
                    </button>

                  </div>


                </div>

              ))}

            </div>


            <div className="order-summary">

              <h2>
                Order Summary
              </h2>


              <p>
                Total Items: {cartList.length}
              </p>


              <button
                className="checkout-button"
                onClick={() => navigate("/checkout")}
              >
                Checkout
              </button>


            </div>


          </>

        )}

      </div>

    </>
  )
}


export default Cart;