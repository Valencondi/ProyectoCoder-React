import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../../context/useCart'

const currency = new Intl.NumberFormat('es-AR', {
  style: 'currency',
  currency: 'ARS',
  maximumFractionDigits: 0,
})

function CheckoutForm() {
  const { cart, clearCart, totalPrice } = useCart()
  const [buyer, setBuyer] = useState({ name: '', phone: '', email: '' })
  const [orderId, setOrderId] = useState('')

  const handleChange = (event) => {
    const { name, value } = event.target
    setBuyer((currentBuyer) => ({ ...currentBuyer, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const order = {
      buyer,
      items: cart.map(({ id, name, price, quantity }) => ({ id, name, price, quantity })),
      total: totalPrice,
      date: new Date().toISOString(),
    }

    console.info('Orden lista para enviar a Firestore:', order)
    setOrderId(`GPU-${Date.now().toString().slice(-6)}`)
    clearCart()
  }

  if (orderId) {
    return (
      <main className="page narrow">
        <section className="empty-state">
          <span className="eyebrow">Compra confirmada</span>
          <h1>Gracias por tu compra</h1>
          <p>El ID de la orden generada es {orderId}.</p>
          <Link className="button" to="/">
            Volver al catalogo
          </Link>
        </section>
      </main>
    )
  }

  if (cart.length === 0) {
    return (
      <main className="page narrow">
        <section className="empty-state">
          <h1>No hay productos para confirmar</h1>
          <p>Agrega productos al carrito antes de completar el checkout.</p>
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
        <span className="eyebrow">Checkout</span>
        <h1>Datos del comprador</h1>
        <p>Total a pagar: {currency.format(totalPrice)}</p>
      </section>

      <form className="checkout-form" onSubmit={handleSubmit}>
        <label>
          Nombre completo
          <input name="name" value={buyer.name} onChange={handleChange} required />
        </label>
        <label>
          Telefono
          <input name="phone" value={buyer.phone} onChange={handleChange} required />
        </label>
        <label>
          Email
          <input name="email" type="email" value={buyer.email} onChange={handleChange} required />
        </label>
        <button className="button" type="submit">
          Generar orden
        </button>
      </form>
    </main>
  )
}

export default CheckoutForm
