import { Link } from 'react-router-dom'
import { useCart } from '../../context/useCart'

function CartWidget() {
  const { totalQuantity } = useCart()

  return (
    <Link className="cart-widget" to="/cart" aria-label="Ir al carrito">
      <span aria-hidden="true">Cart</span>
      {totalQuantity > 0 && <strong>{totalQuantity}</strong>}
    </Link>
  )
}

export default CartWidget
