import { NavLink } from 'react-router-dom'
import CartWidget from '../CartWidget/CartWidget'

function NavBar() {
  return (
    <header className="navbar">
      <NavLink className="brand" to="/">
        GPU Outlet
      </NavLink>

      <nav className="nav-links" aria-label="Navegacion principal">
        <NavLink to="/">Catalogo</NavLink>
        <NavLink to="/category/nvidia">NVIDIA</NavLink>
        <NavLink to="/category/amd">AMD</NavLink>
        <NavLink to="/category/outlet">Outlet</NavLink>
      </nav>

      <CartWidget />
    </header>
  )
}

export default NavBar
