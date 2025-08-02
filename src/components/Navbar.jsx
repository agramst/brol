import { Link } from 'react-router-dom';
import '../styles/Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">Brøl</div>
      <ul className="nav-links">
        <li><Link to="/">Hjem</Link></li>
        <li><Link to="/tjenester">Tjenester</Link></li>
        <li><Link to="/om-oss">Om oss</Link></li>
        <li><Link to="/kontakt">Kontakt</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;
