
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Cart from './pages/cart/Cart'
import Home from './pages/home/home'
import Wishlist from './pages/products/Wishlist'
import ProductDetails from './pages/products/ProductDetails'
import Products from './pages/products/Products'
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'

function Placeholder({ title }) {
  return <h2 style={{ padding: '40px' }}>{title} page coming soon!</h2>
}

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/categories" element={<Placeholder title="Categories" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/products/:id" element={<ProductDetails />} />
      </Routes>

      <Footer />
    </>
  )
}

export default App
