import { useNavigate } from "react-router-dom";
import "./index.css";

function BookCard({ book }) {
  const navigate = useNavigate();

const imageUrl = book.cover_i
  ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
  : "https://dummyimage.com/170x240/e5e7eb/666666&text=No+Cover";
  return (
    <div className="book-card">
      <img
        className="book-image"
        src={imageUrl}
        alt={book.title || "Book"}
      />

      <h2>{book.title}</h2>

      <p>{book.author_name?.join(", ") || "Unknown Author"}</p>

      <p>First Published: {book.first_publish_year || "N/A"}</p>

      <button
        className="view-button"
        onClick={() =>
  navigate(`/books/${book.key.replace("/works/", "")}`, {
    state: { imageUrl }
  })
}
      >
        View Details
      </button>
    </div>
  );
}

export default BookCard;