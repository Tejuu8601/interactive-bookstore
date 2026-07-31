import { useEffect, useState, useContext } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import Header from "../../components/Header";
import { CartContext } from "../../context/CartContext";
import './index.css';

function BookDetails() {

  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
const imageUrl = location.state?.imageUrl;
  const { addToCart } = useContext(CartContext);

  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);


  useEffect(() => {

    const getBookDetails = async () => {

      try {

        const response = await fetch(
          `https://openlibrary.org/works/${id}.json`
        );

        const data = await response.json();

        setBook(data);

      } catch (error) {

        console.log(error);

      } finally {

        setLoading(false);

      }
    };


    getBookDetails();

  }, [id]);


  if (loading) {
    return <h2>Loading...</h2>;
  }
const coverImage = book.covers?.[0]
  ? `https://covers.openlibrary.org/b/id/${book.covers[0]}-M.jpg`
  : "https://via.placeholder.com/160x220";

return (
<>
<Header />

<div className="book-details-container">

<button 
className="back-button"
onClick={() => navigate("/books")}
>
Back
</button>


<div className="book-details-card">
  <img
  src={imageUrl}
  alt={book.title}
  className="book-details-image"
/>

<div className="book-info">

<h1>{book.title}</h1>

<p>
{book.description?.value || "No Description Available"}
</p>

<h3>Price: $10</h3>
<button
  className="cart-button"
  onClick={() => {
    addToCart({
  ...book,
  coverImage: coverImage
});

navigate("/cart");
  }}
>
  Add To Cart
</button>
</div>

</div>

</div>

</>
)
}

export default BookDetails;