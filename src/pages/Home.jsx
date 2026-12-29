import { Link } from 'react-router'

function Home() {
  return (
    <section className="home" id="home">

      <div className="home-content">
        <h1>Welcome to 24-Graphics</h1>

        <p>
          We bring your ideas to life through
          creative and professional graphic designs.
        </p>

        <Link to="/about" className="btn">
          Learn More
        </Link>
      </div>

      <div className="services">
        <h2>Our Services</h2>

        <div className="service-container">

          <div className="service-card">
            <h3>Logo Design</h3>
            <p>Creative logos for your business.</p>
          </div>

          <div className="service-card">
            <h3>Flyer Design</h3>
            <p>Beautiful flyers for events and businesses.</p>
          </div>

          <div className="service-card">
            <h3>Banner Design</h3>
            <p>Professional banners for your brand.</p>
          </div>

        </div>
      </div>

    </section>
  )
}

export default Home