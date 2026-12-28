
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Cart from './pages/cart/Cart'
import Home from './pages/home/home'
import Wishlist from './pages/products/Wishlist'
import ProductDetails from './pages/products/ProductDetails'

function Placeholder({ title }) {
  return <h2 style={{ padding: '40px' }}>{title} page coming soon!</h2>
}

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Placeholder title="Products" />} />
        <Route path="/categories" element={<Placeholder title="Categories" />} />
        <Route path="/login" element={<Placeholder title="Login" />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/products/:id" element={<ProductDetails />} />
      </Routes>

      <Footer />
    </>
  )
}

export default App
