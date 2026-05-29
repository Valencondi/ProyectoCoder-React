import { useState } from 'react'

function ItemCount({ stock, initial = 1, onAdd }) {
  const [quantity, setQuantity] = useState(initial)

  const decrease = () => {
    setQuantity((currentQuantity) => Math.max(1, currentQuantity - 1))
  }

  const increase = () => {
    setQuantity((currentQuantity) => Math.min(stock, currentQuantity + 1))
  }

  if (stock === 0) {
    return <p className="warning">Producto sin stock disponible.</p>
  }

  return (
    <div className="item-count">
      <div className="counter-controls">
        <button type="button" onClick={decrease} aria-label="Restar unidad">
          -
        </button>
        <span>{quantity}</span>
        <button type="button" onClick={increase} aria-label="Sumar unidad">
          +
        </button>
      </div>
      <button className="button" type="button" onClick={() => onAdd(quantity)}>
        Agregar al carrito
      </button>
    </div>
  )
}

export default ItemCount
