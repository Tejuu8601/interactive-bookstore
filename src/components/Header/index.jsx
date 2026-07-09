import {NavLink} from 'react-router-dom'

import './index.css'

function Header() {
  return (
    <header>
      <h1>BookStore</h1>

      <nav>
        <NavLink to="/">Home</NavLink>
        {' | '}
        <NavLink to="/books">Books</NavLink>
        {' | '}
        <NavLink to="/cart">Cart</NavLink>
      </nav>
    </header>
  )
}

export default Header