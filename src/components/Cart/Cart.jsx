import { Link } from 'react-router-dom'
import { useCart } from '../../context/useCart'

const currency = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'ARS',
  maximumFractionDigits: 0,
})

function Cart() {
  const { cart, removeItem, clearCart, totalPrice } = useCart()

  if (cart.length === 0) {
    return (
      <main className="page narrow">
        <section className="empty-state">
          <h1>Tu carrito esta vacio</h1>
          <p>Elegir una placa de video desde el catalogo para iniciar la compra.</p>
          <Link className="button" to="/">
            Ver catalogo
          </Link>
        </section>
      </main>
    )
  }

  return (
    <main className="page narrow">
      <section className="section-heading">
        <span className="eyebrow">Resumen de compra</span>
        <h1>Carrito</h1>
      </section>

      <div className="cart-list">
        {cart.map((item) => (
          <article className="cart-item" key={item.id}>
            <img src={item.image} alt={item.name} />
            <div>
              <h3>{item.name}</h3>
              <p>{item.quantity} x {currency.format(item.price)}</p>
              <strong>Subtotal: {currency.format(item.price * item.quantity)}</strong>
            </div>
            <button type="button" onClick={() => removeItem(item.id)}>
              Eliminar
            </button>
          </article>
        ))}
      </div>

      <aside className="cart-summary">
        <strong>Total: {currency.format(totalPrice)}</strong>
        <div>
          <button className="button secondary" type="button" onClick={clearCart}>
            Vaciar carrito
          </button>
          <Link className="button" to="/checkout">
            Finalizar compra
          </Link>
        </div>
      </aside>
    </main>
  )
}

export default Cart
