import { useState } from 'react';
import './Portfolio.css';

const portfolioData = [
  {
    id: 1,
    title: "The Minimalist Haven",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 2,
    title: "Urban Elegance",
    category: "Commercial",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 3,
    title: "Serene Retreat",
    category: "Hospitality",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 4,
    title: "Modern Executive Suite",
    category: "Commercial",
    image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 5,
    title: "Bohemian Rhapsody",
    category: "Residential",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 6,
    title: "Coastal Breeze Hotel",
    category: "Hospitality",
    image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&q=80&w=800"
  }
];

const categories = ["All", "Residential", "Commercial", "Hospitality"];

const Portfolio = () => {
  const [filter, setFilter] = useState("All");

  const filteredProjects = filter === "All" 
    ? portfolioData 
    : portfolioData.filter(project => project.category === filter);

  return (
    <div id="portfolio" className="page-container portfolio-page">
      <section className="portfolio-hero text-center section">
        <div className="container">
          <span className="text-accent">Our Work</span>
          <h1>Selected Projects</h1>
          <p className="max-w-600 mx-auto">
            Explore our portfolio of meticulously crafted spaces. Each project is a unique reflection of our commitment to luxury, innovation, and timeless design.
          </p>
        </div>
      </section>

      <section className="portfolio-gallery section container">
        {/* Filter Navigation */}
        <div className="portfolio-filters mb-8">
          {categories.map((cat) => (
            <button 
              key={cat} 
              className={`filter-btn ${filter === cat ? 'active' : ''}`}
              onClick={() => setFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry/Grid Layout */}
        <div className="portfolio-grid">
          {filteredProjects.map((project) => (
            <div key={project.id} className="portfolio-card">
              <div className="portfolio-image-wrapper">
                <img src={project.image} alt={project.title} />
                <div className="portfolio-overlay">
                  <h3>{project.title}</h3>
                  <p>{project.category}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Portfolio;
