import { useState, useEffect } from 'react'
import Header from '../../components/Header'
import api from '../../services/booksApi'
import BookCard from '../../components/BookCard'
import { FaSearch } from "react-icons/fa";
import './index.css'


function BookList() {

  const [books, setBooks] = useState([])
  const [searchText, setSearchText] = useState("")
  const [priceFilter, setPriceFilter] = useState("")
  const [loading, setLoading] = useState(true)


  useEffect(() => {

    const getBooks = async () => {

      try {

        const response = await api.get('/search.json?q=programming')

        const booksWithPrice = response.data.docs.map((book, index) => ({
          ...book,
          price: (index % 5 + 1) * 5
        }))


        setBooks(booksWithPrice)


      } catch (error) {

        console.log(error)

      } finally {

        setLoading(false)

      }

    }


    getBooks()

  }, [])



  // Search by title and author
  const filteredBooks = books.filter((book) => {

    const title = book.title?.toLowerCase() || ""

    const author = book.author_name?.join(" ").toLowerCase() || ""

    const search = searchText.toLowerCase()


    return (
      title.includes(search) ||
      author.includes(search)
    )

  })



  // Price Filter
  const finalBooks = [...filteredBooks].sort((a, b) => {


    if (priceFilter === "LOW") {
      return a.price - b.price
    }


    if (priceFilter === "HIGH") {
      return b.price - a.price
    }


    return 0

  })



  if (loading) {

    return (
      <>
        <Header />
        <h2>Loading...</h2>
      </>
    )

  }



  return (

    <>

      <Header />


      <div className="books-container">


        <h1>Books</h1>



        <div className="search-filter-container">


          <div className="search-box">


            <input
              type="text"
              className="search-input"
              placeholder="Search books by title or author..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
            />


            <FaSearch className="search-icon" />


          </div>



          <select
            className="filter-select"
            value={priceFilter}
            onChange={(e) => setPriceFilter(e.target.value)}
          >

            <option value="">
              Filter By Price
            </option>


            <option value="LOW">
              Price Low To High
            </option>


            <option value="HIGH">
              Price High To Low
            </option>


          </select>


        </div>




        <div className="books-grid">


          {finalBooks.map(book => (

            <BookCard
              key={book.key}
              book={book}
            />

          ))}


        </div>



      </div>


    </>

  )

}


export default BookList