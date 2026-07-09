import {useNavigate} from 'react-router-dom'
import Header from '../../components/Header'
import './index.css'

function Home() {
  const navigate = useNavigate()

  const onClickExploreBooks = () => {
    navigate('/books')
  }

  return (
    <>
      <Header />

      <section className="home-container">
        <div className="home-content">
          <h1>Discover Your Next Favorite Book</h1>

          <p>
            Browse thousands of books, search your favorites, and build your
            personal collection with our interactive bookstore.
          </p>

          <button type="button" onClick={onClickExploreBooks}>
            Explore Books
          </button>
        </div>
      </section>
    </>
  )
}

export default Home