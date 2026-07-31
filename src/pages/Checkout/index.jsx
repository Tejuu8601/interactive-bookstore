import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../components/Header";
import { CartContext } from "../../context/CartContext";

import "./index.css";

function Checkout() {

 const { cartList, clearCart } = useContext(CartContext);

  const navigate = useNavigate();


  const [userDetails, setUserDetails] = useState({
    firstName: "",
    lastName: "",
    email: "",
    mobile: ""
  });


  const handleChange = (event) => {

    setUserDetails({
      ...userDetails,
      [event.target.name]: event.target.value
    });

  };


  const placeOrder = () => {

  clearCart();

  navigate("/order-success");

};
  return (
    <>
      <Header />

      <div className="checkout-container">

        <button
          onClick={() => navigate("/cart")}
        >
          Back
        </button>


        <h1>Checkout</h1>


        <h2>Personal Details</h2>


        <input
          type="text"
          name="firstName"
          placeholder="First Name"
          value={userDetails.firstName}
          onChange={handleChange}
        />


        <input
          type="text"
          name="lastName"
          placeholder="Last Name"
          value={userDetails.lastName}
          onChange={handleChange}
        />



        <input
          type="email"
          name="email"
          placeholder="Email"
          value={userDetails.email}
          onChange={handleChange}
        />


        <input
          type="text"
          name="mobile"
          placeholder="Mobile Number"
          value={userDetails.mobile}
          onChange={handleChange}
        />

      


        <h2>Order Summary</h2>

        <p>
          Total Books: {cartList.length}
        </p>


        <button
          onClick={placeOrder}
        >
          Place Order
        </button>


      </div>

    </>
  );
}


export default Checkout;