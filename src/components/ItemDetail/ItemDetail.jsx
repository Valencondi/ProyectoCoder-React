import { Link } from 'react-router-dom'
import { useCart } from '../../context/useCart'
import ItemCount from '../ItemCount/ItemCount'

const currency = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'ARS',
  maximumFractionDigits: 0,
})

function ItemDetail({ product }) {
  const { addItem, getItemQuantity } = useCart()
  const quantityInCart = getItemQuantity(product.id)
  const availableStock = Math.max(product.stock - quantityInCart, 0)

  const handleAdd = (quantity) => {
    addItem(product, quantity)
  }

  return (
    <article className="detail-layout">
      <img src={product.image} alt={product.name} />

      <section className="detail-info">
        <span className="tag">{product.condition}</span>
        <h1>{product.name}</h1>
        <p>{product.description}</p>

        <dl className="specs">
          <div>
            <dt>Marca</dt>
            <dd>{product.brand}</dd>
          </div>
          <div>
            <dt>Memoria</dt>
            <dd>{product.memory}</dd>
          </div>
          <div>
            <dt>Stock</dt>
            <dd>{availableStock}</dd>
          </div>
        </dl>

        <strong className="price">{currency.format(product.price)}</strong>

        {quantityInCart > 0 && (
          <p className="notice">Ya agregaste {quantityInCart} unidad(es) al carrito.</p>
        )}

        <ItemCount stock={availableStock} onAdd={handleAdd} />

        <div className="detail-actions">
          <Link className="button secondary" to="/cart">
            Ir al carrito
          </Link>
          <Link className="text-link" to="/">
            Volver al catalogo
          </Link>
        </div>
      </section>
    </article>
  )
}

export default ItemDetail
