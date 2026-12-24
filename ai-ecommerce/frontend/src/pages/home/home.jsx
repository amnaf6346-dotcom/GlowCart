
import './Home.css'
import CategoryList from '../../components/products/CategoryList'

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

    </main>
  )
}

export default Home

