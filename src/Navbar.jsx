import { useState } from 'react'
import './Navbar.css'

function Navbar() {
  const [open, setOpen] = useState(false);

  function goTo(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setOpen(false);
  }

  return (
    <nav className="navbar">
      <h2 className="logo">MobileCare Chitral 📱</h2>

      <div className={`links ${open ? 'show' : ''}`}>
        <a href="#" onClick={(e) => { e.preventDefault(); goTo('home'); }}>Home</a>
        <a href="#" onClick={(e) => { e.preventDefault(); goTo('services'); }}>Services</a>
        <a href="#" onClick={(e) => { e.preventDefault(); goTo('about'); }}>About</a>
        <a href="#" onClick={(e) => { e.preventDefault(); goTo('contact'); }}>Contact</a>
        <button className="book-btn" onClick={() => goTo('contact')}>Book Now</button>
      </div>

      <button className="menu-btn" onClick={() => setOpen(!open)}>
        ☰
      </button>
    </nav>
  )
}

export default Navbar