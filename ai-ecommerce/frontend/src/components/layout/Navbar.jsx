
import { Link, NavLink } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  return (
    <nav className="navbar">

      {/* Logo */}
      <div className="navbar-logo">
        <Link to="/">ShopEase.</Link>
      </div>

      {/* Navigation links */}
      <div className="navbar-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/products">Shop</NavLink>
        <NavLink to="/categories">Categories</NavLink>
      </div>

      {/* Search bar */}
      <div className="navbar-search">
        <input
          type="text"
          placeholder="Search products..."
        />
        <button type="button">Search</button>
      </div>

      {/* User actions */}
      <div className="navbar-actions">
        <Link to="/login">Login</Link>
        <Link to="/cart">Cart</Link>
        <Link to="/wishlist">Wishlist ❤️</Link>
      </div>

    </nav>
  )
}

export default Navbar
