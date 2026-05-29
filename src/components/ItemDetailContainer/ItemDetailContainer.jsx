import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getProductById } from '../../data/products'
import ItemDetail from '../ItemDetail/ItemDetail'

function ItemDetailContainer() {
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const { itemId } = useParams()

  useEffect(() => {
    getProductById(itemId)
      .then((response) => setProduct(response))
      .finally(() => setLoading(false))
  }, [itemId])

  if (loading) {
    return <main className="page"><p className="loader">Cargando detalle...</p></main>
  }

  if (!product) {
    return <main className="page"><p className="empty-state">Producto no encontrado.</p></main>
  }

  return (
    <main className="page">
      <ItemDetail product={product} />
    </main>
  )
}

export default ItemDetailContainer
