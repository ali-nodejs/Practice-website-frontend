import './Contact.css'

function Contact() {
  return (
    <section className="contact">
      <h2>Contact Karo 📞</h2>
      <p>Apna mobile theek karwana hai? Abhi rabta karo!</p>
      
      <div className="contact-box">
        <p><b>📍 Location:</b> Chitral Bazar, Chitral</p>
        <p><b>⏰ Timing:</b> Subah 9 - Raat 9</p>
        <p><b>📱 WhatsApp:</b> 03438313362</p>
      </div>

      <a href="https://wa.me/923438313362" target="_blank">
        <button className="whatsapp-btn">WhatsApp Pe Message Karo</button>
      </a>
    </section>
  )
}

export default Contact