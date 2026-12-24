
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Home from './pages/home/Home'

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
        <Route path="/cart" element={<Placeholder title="Cart" />} />
      </Routes>

      <Footer />
    </>
  )
}

export default App
