
import './CategoryList.css'

const categories = [
  { name: 'Skincare', icon: '🧴' },
  { name: 'Makeup', icon: '💄' },
  { name: 'Haircare', icon: '🧖' },
  { name: 'Body Care', icon: '🧼' },
  { name: 'Beauty Tools', icon: '🖌️' },
]

function CategoryList() {
  return (
    <section className="categories">
      <h2>Shop by Category</h2>
      <p>Explore our popular categories</p>

      <div className="category-list">
        {categories.map((category) => (
          <div className="category-card" key={category.name}>
            <span>{category.icon}</span>
            <h3>{category.name}</h3>
          </div>
        ))}
      </div>
    </section>
  )
}

export default CategoryList
