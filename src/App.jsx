import Navbar from './Navbar.jsx'
import Hero from './Hero.jsx'
import Services from './Services.jsx'
import About from './About.jsx'
import Contact from './Contact.jsx'

function App() {
  return (
    <div>
      <Navbar />
      <div id="home"><Hero /></div>
      <div id="services"><Services /></div>
      <div id="about"><About /></div>
      <div id="contact"><Contact /></div>
    </div>
  )
}

export default App