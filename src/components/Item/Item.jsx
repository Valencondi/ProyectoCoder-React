import { Link } from 'react-router-dom'

const currency = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'ARS',
  maximumFractionDigits: 0,
})

function Item({ product }) {
  return (
    <article className="product-card">
      <img src={product.image} alt={product.name} />
      <div className="product-card-body">
        <span className="tag">{product.condition}</span>
        <h3>{product.name}</h3>
        <p>{product.memory}</p>
        <strong>{currency.format(product.price)}</strong>
        {product.stock > 0 ? (
          <small>Stock disponible: {product.stock}</small>
        ) : (
          <small className="warning">Sin stock</small>
        )}
        <Link className="button secondary" to={`/item/${product.id}`}>
          Ver detalle
        </Link>
      </div>
    </article>
  )
}

export default Item
