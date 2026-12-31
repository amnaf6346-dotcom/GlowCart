import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import './Navbar.css'

function Navbar() {
  const { isAuthenticated, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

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

        <Link to="/cart">Cart</Link>
        <Link to="/wishlist">Wishlist ❤️</Link>

        {isAuthenticated ? (
          <>
            <Link to="/my-orders">My Orders</Link>

            <button type="button" onClick={handleLogout}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}

      </div>

    </nav>
  )
}

export default Navbar