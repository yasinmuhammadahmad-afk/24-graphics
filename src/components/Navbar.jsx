import { Link } from 'react-router'

function Navbar() {
  return (
    <nav className="navbar">

      <h2 className="logo">24-Graphics</h2>

      <ul className="nav-links">
        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/about">About Us</Link>
        </li>
      </ul>

    </nav>
  )
}

export default Navbar