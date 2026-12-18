import './Services.css'

function Services() {
  return (
    <section className="services">
      <h2>Hamari Services 🔧</h2>

      <div className="cards">
        <div className="card">
          <h3>📱 Screen Repair</h3>
          <p>Tooti screen 30 min me nayi!</p>
          <b>Rs. 1500/-</b>
        </div>

        <div className="card">
          <h3>🔋 Battery Change</h3>
          <p>Mobile jaldi khatam? Nayi battery lagao!</p>
          <b>Rs. 1200/-</b>
        </div>

        <div className="card">
          <h3>🔌 Charging Port</h3>
          <p>Charging nahi ho rahi? Port theek karwain!</p>
          <b>Rs. 800/-</b>
        </div>
      </div>
    </section>
  )
}

export default Services