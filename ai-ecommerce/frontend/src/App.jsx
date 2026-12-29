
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
import ProtectedRoute from './components/ProtectedRoute'
import Checkout from './pages/orders/Checkout'
import OrderSuccess from './pages/orders/OrderSuccess'
import MyOrders from './pages/orders/MyOrders'
import OrderDetails from './pages/orders/OrderDetails'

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
        <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>}/>

        <Route path="/wishlist" element={<ProtectedRoute><Wishlist /></ProtectedRoute>}/>
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/checkout" element={<ProtectedRoute><Checkout /></ProtectedRoute>}/>
        <Route path="/order-success"element={<ProtectedRoute><OrderSuccess /></ProtectedRoute>}/>
        <Route path="/my-orders"element={<ProtectedRoute><MyOrders /></ProtectedRoute>}/>
        <Route path="/order-details" element={<ProtectedRoute><OrderDetails /></ProtectedRoute>}/>
      </Routes>

      <Footer />
    </>
  )
}

export default App