import { useNavigate } from "react-router-dom";
import Header from "../../components/Header";
import "./index.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <Header />

      <div className="hero-section">
        <div className="hero-content">
          <h1>Discover Your Next Favorite Book</h1>

          <p>
            Browse thousands of books, search your favourites,
            and build your personal collection.
          </p>

          <button
            className="hero-button"
            onClick={() => navigate("/books")}
          >
            Explore Books
          </button>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1512820790803-83ca734da794?w=700"
            alt="Books"
          />
        </div>
      </div>
    </div>
  );
}

export default Home;