import './About.css';

const About = () => {
  return (
    <div id="about" className="page-container about-page">
      {/* About Hero */}
      <section className="about-hero section">
        <div className="container">
          <div className="about-grid">
            <div className="about-image">
              <img src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=800" alt="Zexa Design Studio" />
            </div>
            <div className="about-content">
              <span className="text-accent">Our Story</span>
              <h1>Designing with Purpose and Passion</h1>
              <p>
                Founded in 2010, Zexa Designs began with a singular vision: to create spaces that inspire. What started as a small boutique studio has grown into an award-winning luxury interior design firm.
              </p>
              <p>
                We believe that every space has a story waiting to be told. By closely collaborating with our clients, we blend their personal style with our expertise in spatial planning, materials, and custom furnishings to craft environments that are both breathtaking and profoundly livable.
              </p>
              <div className="stats-grid mt-4">
                <div className="stat-item">
                  <span className="stat-number">15+</span>
                  <span className="stat-label">Years of Experience</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">200+</span>
                  <span className="stat-label">Projects Completed</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">25</span>
                  <span className="stat-label">Design Awards</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Philosophy */}
      <section className="philosophy-section section">
        <div className="container text-center">
          <span className="text-accent">Core Values</span>
          <h2 className="mb-8">Our Design Philosophy</h2>
          <div className="philosophy-grid">
            <div className="philosophy-card">
              <h3>Timeless Elegance</h3>
              <p>We avoid fleeting trends, focusing instead on enduring designs that will remain beautiful and relevant for decades.</p>
            </div>
            <div className="philosophy-card">
              <h3>Functional Luxury</h3>
              <p>True luxury isn't just about aesthetics; it's about how a space feels and functions in your daily life.</p>
            </div>
            <div className="philosophy-card">
              <h3>Impeccable Craftsmanship</h3>
              <p>We partner with the finest artisans and builders to ensure every detail is executed to perfection.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section section">
        <div className="container">
          <div className="text-center mb-8">
            <span className="text-accent">The Minds Behind</span>
            <h2>Our Leadership Team</h2>
          </div>
          <div className="team-grid">
            <div className="team-member">
              <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=500" alt="Elena Rodriguez" />
              <div className="team-info">
                <h3>Elena Rodriguez</h3>
                <p>Founder & Principal Designer</p>
              </div>
            </div>
            <div className="team-member">
              <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=500" alt="Marcus Chen" />
              <div className="team-info">
                <h3>Marcus Chen</h3>
                <p>Director of Architecture</p>
              </div>
            </div>
            <div className="team-member">
              <img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=500" alt="Sarah Jenkins" />
              <div className="team-info">
                <h3>Sarah Jenkins</h3>
                <p>Lead Interior Stylist</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
