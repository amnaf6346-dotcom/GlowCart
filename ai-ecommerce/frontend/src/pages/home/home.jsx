
import './Home.css'
import CategoryList from '../../components/products/CategoryList'
import ProductList from '../../components/products/ProductList'

function Home() {
  return (
    <main className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>Discover Your Next Favourite Product</h1>

          <p>
            Explore amazing products at great prices.
            Find everything you need in one place.
          </p>

          <button>Explore Now</button>
        </div>

        <div className="hero-image">
          <h2>Shop Smart. Live Better.</h2>
        </div>
      </section>

      <CategoryList />
  <ProductList />

    </main>
  )
}

export default Home

