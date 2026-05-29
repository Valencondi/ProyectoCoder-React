import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getProducts, getProductsByCategory } from '../../data/products'
import ItemList from '../ItemList/ItemList'

const titles = {
  nvidia: 'Placas NVIDIA usadas',
  amd: 'Placas AMD reacondicionadas',
  outlet: 'Productos outlet y open box',
}

function ItemListContainer() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const { categoryId } = useParams()

  useEffect(() => {
    const request = categoryId ? getProductsByCategory(categoryId) : getProducts()

    request
      .then((response) => setProducts(response))
      .finally(() => setLoading(false))
  }, [categoryId])

  return (
    <main className="page">
      <section className="hero-section">
        <div>
          <span className="eyebrow">Outlet de hardware verificado</span>
          <h1>{categoryId ? titles[categoryId] : 'Placas de video usadas y outlet'}</h1>
          <p>
            Catalogo de GPUs testeadas, con stock limitado, garantia de
            funcionamiento y detalle tecnico para comprar con mas seguridad.
          </p>
        </div>
      </section>

      {loading ? <p className="loader">Cargando productos...</p> : <ItemList products={products} />}
    </main>
  )
}

export default ItemListContainer
