function Hero() {
  async function handleBook() {
    const res = await fetch('http://localhost:3000/api/book', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: "Customer", phone: "03438313362", problem: "Screen Repair" })
    });
    const data = await res.json();
    alert(data.message);
  }
  return (
    <section className="hero">
      <h1>MobileCare Chitral</h1>
<p>Screen, Battery, Charging - Sab kuch yahin theek hoga!</p>
      <button className="hero-btn" onClick={handleBook}>Abhi Book Karo 👇</button>
      <p className="hero-small">⭐ 4.9 Rating | 500+ Happy Customers</p>
    </section>
  )
}

export default Hero