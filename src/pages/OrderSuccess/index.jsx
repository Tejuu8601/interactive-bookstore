import { useNavigate } from "react-router-dom";
import Header from "../../components/Header";
import "./index.css";


function OrderSuccess() {

  const navigate = useNavigate();


  return (
    <>
      <Header />

      <div className="success-container">

        <div className="success-card">

          <h1>🎉 Order Placed Successfully!</h1>

          <p>
            Thank you for your order.
          </p>

          <p>
            Your books will be delivered soon.
          </p>


          <button
            onClick={() => navigate("/books")}
          >
            Continue Shopping
          </button>

        </div>

      </div>

    </>
  )
}


export default OrderSuccess;