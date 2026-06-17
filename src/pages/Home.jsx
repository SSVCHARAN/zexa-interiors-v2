import { ArrowRight } from 'lucide-react';
import './Home.css';

const Home = () => {
  return (
    <div id="home" className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content container">
          <span className="subtitle">Welcome to Zexa Designs</span>
          <h1>Redefining Luxury Interiors</h1>
          <p>
            We curate bespoke spaces that blend timeless elegance with modern functionality, creating environments that truly reflect your lifestyle.
          </p>
          <a href="#portfolio" className="btn btn-primary">
            View Our Work
          </a>
        </div>
      </section>

      {/* Featured Works Section */}
      <section className="featured-works section container">
        <div className="section-header text-center mb-8">
          <span className="text-accent">Portfolio</span>
          <h2>Featured Projects</h2>
        </div>
        <div className="projects-grid">
          <div className="project-card">
            <div className="project-image-wrapper">
              <img src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800" alt="Minimalist Living Room" />
              <div className="project-overlay">
                <h3>The Minimalist Haven</h3>
                <p>Residential</p>
              </div>
            </div>
          </div>
          <div className="project-card">
            <div className="project-image-wrapper">
              <img src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800" alt="Modern Kitchen" />
              <div className="project-overlay">
                <h3>Urban Elegance</h3>
                <p>Commercial</p>
              </div>
            </div>
          </div>
          <div className="project-card">
            <div className="project-image-wrapper">
              <img src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=800" alt="Luxury Bedroom" />
              <div className="project-overlay">
                <h3>Serene Retreat</h3>
                <p>Hospitality</p>
              </div>
            </div>
          </div>
        </div>
        <div className="text-center mt-4">
          <a href="#portfolio" className="btn">
            View All Projects <ArrowRight size={16} style={{ marginLeft: '8px', verticalAlign: 'text-bottom' }} />
          </a>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-us section">
        <div className="container">
          <div className="why-us-grid">
            <div className="why-us-content">
              <span className="text-accent">Why Zexa</span>
              <h2>Excellence in Every Detail</h2>
              <p>
                At Zexa Designs, we don't just decorate rooms; we craft experiences. Our approach is deeply personal, ensuring that every project is a unique reflection of the client's vision and our signature touch of luxury.
              </p>
              <ul className="benefits-list">
                <li>Award-winning design team</li>
                <li>Bespoke furniture selection</li>
                <li>End-to-end project management</li>
                <li>Uncompromising quality standards</li>
              </ul>
              <a href="#about" className="btn mt-4">Discover Our Story</a>
            </div>
            <div className="why-us-image">
              <img src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=800" alt="Interior Details" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section text-center section">
        <div className="container">
          <h2>Ready to transform your space?</h2>
          <p className="mb-4">Let's discuss your next project and bring your vision to life.</p>
          <a href="#contact" className="btn btn-primary">Book a Consultation</a>
        </div>
      </section>
    </div>
  );
};

export default Home;
