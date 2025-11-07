export default function Home() {
  return (
    <div className="card">
      <div className="hero-grid">
        <div>
          <h1 style={{marginTop:0}}>Plan. Book. Travel.</h1>
          <p>Find the best buses, flights and hotels. One account for everything. Secure payments and easy management.</p>
          <div style={{display:'flex', gap:10, marginTop:12}}>
            <a className="btn-primary" href="/register">Get Started</a>
            <a className="btn-secondary" href="/login">I already have an account</a>
          </div>
          <ul className="bullets" style={{marginTop:16}}>
            <li>Trusted by travelers worldwide</li>
            <li>Real-time availability and instant booking</li>
            <li>Manage bookings from a single dashboard</li>
          </ul>
        </div>
        <div className="hero-images">
          <img src="https://images.unsplash.com/photo-1502920917128-1aa500764cec?q=80&w=600" alt="Hotel" />
          <img src="https://images.unsplash.com/photo-1504196606672-aef5c9cefc92?q=80&w=600" alt="Flight" />
          <img src="https://images.unsplash.com/photo-1465447142348-e9952c393450?q=80&w=600" alt="Bus" />
          <img src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=600" alt="City" />
        </div>
      </div>

      <h2 style={{marginTop:24}}>Why choose us</h2>
      <div className="grid-3">
        <div className="feature-card">
          <h3>Best Prices</h3>
          <p>We compare across partners to get you the best value for your trip.</p>
        </div>
        <div className="feature-card">
          <h3>Secure & Fast</h3>
          <p>Secure login and JWT-authenticated requests for a safe experience.</p>
        </div>
        <div className="feature-card">
          <h3>All-in-one</h3>
          <p>Hotels, flights and buses—book and manage from one simple place.</p>
        </div>
      </div>
    </div>
  )
}


