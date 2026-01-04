import { Link } from "react-router-dom"

export default function Navbar() {
  return (
    <nav>
      <Link to="/">Products</Link> | 
      <Link to="/order">Place Order</Link> | 
      <Link to="/track">Track</Link> | 
      <Link to="/admin">Admin</Link>
    </nav>
  )
}
