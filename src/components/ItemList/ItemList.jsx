import Item from '../Item/Item'

function ItemList({ products }) {
  if (products.length === 0) {
    return <p className="empty-state">No hay productos para esta categoria.</p>
  }

  return (
    <section className="product-grid">
      {products.map((product) => (
        <Item key={product.id} product={product} />
      ))}
    </section>
  )
}

export default ItemList
