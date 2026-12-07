
import { useEffect, useMemo, useRef, useState } from "react";
import "./App.css";

const WHATSAPP_NUMBER = "917977612596";

const STORE_ADDRESS =
  "Shop No. 7 & 8, Adarsh Building, Dr. A. B. Road, near Naturals Ice Cream, Worli Sea Face, Worli, Mumbai, Maharashtra 400030";

const MAP_LINK =
  "https://www.google.com/maps/place/VENZEL+SURGICAL+AND+MEDICAL+LLP/@19.0026068,72.8153564,631m/";

const MAP_EMBED =
  "https://www.google.com/maps?q=19.0026068,72.8153564&z=17&output=embed";

const products = [
  {
    id: 1,
    name: "Everyday Medicines",
    category: "Medicines",
    description: "Everyday healthcare and medicine essentials.",
    image:
      "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 2,
    name: "Wellness Essentials",
    category: "OTC & Wellness",
    description: "Products for everyday health and wellness.",
    image:
      "https://images.unsplash.com/photo-1550572017-edd951b55104?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 3,
    name: "Personal Care",
    category: "Personal Care",
    description: "Personal hygiene and daily care essentials.",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=85",
  },
  {
    id: 4,
    name: "Blood Pressure Monitor",
    category: "Healthcare Devices",
    description: "Explore blood pressure monitoring devices.",
    image:
      "https://images.unsplash.com/photo-1631815588090-d4bfec5b1ccb?auto=format&fit=crop&w=700&q=85",
  },
];

const categories = [
  "All",
  "Medicines",
  "OTC & Wellness",
  "Personal Care",
  "Healthcare Devices",
];

function whatsappLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

/* NAVIGATION */

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="navbar">
      <a href="#home" className="logo" onClick={closeMenu}>
        <span className="logo-mark">V</span>
        <span>
          <strong>VENZEL</strong>
          <small>SURGICAL AND MEDICAL LLP</small>
        </span>
      </a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      <nav className={menuOpen ? "nav-links open" : "nav-links"}>
        <a href="#home" onClick={closeMenu}>Home</a>
        <a href="#categories" onClick={closeMenu}>Categories</a>
        <a href="#products" onClick={closeMenu}>Products</a>
        <a href="#about" onClick={closeMenu}>About Us</a>
        <a href="#location" onClick={closeMenu}>Store Location</a>
        <a href="#contact" onClick={closeMenu}>Contact</a>

        <a
          href={whatsappLink("Hello VENZEL, I would like to make an enquiry.")}
          target="_blank"
          rel="noreferrer"
          className="nav-cta"
          onClick={closeMenu}
        >
          Enquire Now <span>↗</span>
        </a>
      </nav>
    </header>
  );
}

/* SCROLL REVEAL ANIMATION */

function Reveal({ children, className = "" }) {
  const elementRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = elementRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(element);
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={elementRef}
      className={`reveal ${visible ? "visible" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

/* HERO SECTION */

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <span className="eyebrow fade-up">
          YOUR HEALTH, OUR PRIORITY
        </span>

        <h1 className="fade-up">
          Healthcare essentials,
          <span> all in one place.</span>
        </h1>

        <p className="hero-description fade-up">
          Welcome to VENZEL Surgical and Medical LLP.
          Explore everyday healthcare products, medicines
          and medical essentials with ease.
        </p>

        <div className="hero-actions fade-up">
          <a href="#products" className="primary-btn">
            Explore Products <span>→</span>
          </a>

          <a href="#about" className="secondary-btn">
            Discover VENZEL
          </a>
        </div>

        <div className="hero-note fade-up">
          <span className="note-dot"></span>
          Your healthcare destination
        </div>
      </div>

      <div className="hero-image-wrap fade-in">
        <img
          src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1100&q=90"
          alt="Healthcare professional"
        />

        <div className="hero-image-label">
          <span className="label-icon">✚</span>
          <div>
            <strong>Care that matters</strong>
            <small>Everyday healthcare essentials</small>
          </div>
        </div>
      </div>
    </section>
  );
}

/* CATEGORIES SECTION */

function Categories() {
  const categoryData = [
    {
      name: "Medicines",
      icon: "✚",
      description: "Healthcare essentials",
    },
    {
      name: "OTC & Wellness",
      icon: "♡",
      description: "Everyday wellness",
    },
    {
      name: "Personal Care",
      icon: "✧",
      description: "Daily care essentials",
    },
    {
      name: "Healthcare Devices",
      icon: "⌁",
      description: "Health monitoring",
    },
  ];

  return (
    <section className="section categories-section" id="categories">
      <Reveal>
        <div className="section-heading">
          <span className="eyebrow">EXPLORE OUR RANGE</span>
          <h2>
            Browse by <span>category.</span>
          </h2>
          <p>
            Find the healthcare essentials you are looking for.
          </p>
        </div>
      </Reveal>

      <div className="category-grid">
        {categoryData.map((category, index) => (
          <Reveal key={category.name}>
            <a
              href="#products"
              className="category-card"
              style={{ "--delay": `${index * 100}ms` }}
            >
              <div className="category-icon">{category.icon}</div>
              <h3>{category.name}</h3>
              <p>{category.description}</p>
              <span className="category-arrow">↗</span>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* PRODUCTS SECTION */

function Products() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.category.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        activeCategory === "All" ||
        product.category === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  return (
    <section className="section products-section" id="products">
      <Reveal>
        <div className="section-heading">
          <span className="eyebrow">OUR PRODUCT CATALOGUE</span>
          <h2>
            Explore our <span>products.</span>
          </h2>
          <p>
            Browse our product categories and enquire directly.
          </p>
        </div>
      </Reveal>

      <div className="product-controls">
        <input
          type="search"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Search products"
        />

        <select
          value={activeCategory}
          onChange={(e) => setActiveCategory(e.target.value)}
          aria-label="Filter by category"
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </div>

      <div className="product-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <Reveal key={product.id}>
              <article className="product-card">
                <div className="product-image">
                  <img
                    src={product.image}
                    alt={product.name}
                    loading="lazy"
                  />

                  <span className="product-category">
                    {product.category}
                  </span>
                </div>

                <div className="product-info">
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>

                  <a
                    href={whatsappLink(
                      `Hello VENZEL, I would like to enquire about ${product.name}.`
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="product-link"
                  >
                    Enquire on WhatsApp <span>↗</span>
                  </a>
                </div>
              </article>
            </Reveal>
          ))
        ) : (
          <p className="no-results">
            No matching products found. Try another search.
          </p>
        )}
      </div>
    </section>
  );
}

/* ABOUT SECTION */

function About() {
  return (
    <section className="section about-section" id="about">
      <div className="about-image">
        <img
          src="https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=1000&q=85"
          alt="Pharmacy shelves"
          loading="lazy"
        />
      </div>

      <Reveal className="about-content">
        <span className="eyebrow">ABOUT VENZEL</span>

        <h2>
          Making healthcare <span>more accessible.</span>
        </h2>

        <p>
          VENZEL Surgical and Medical LLP is focused on making
          healthcare essentials easier to explore and enquire about.
          We aim to offer a convenient experience for customers
          looking for everyday medical and wellness products.
        </p>

        <a href="#contact" className="primary-btn">
          Get in Touch <span>→</span>
        </a>
      </Reveal>
    </section>
  );
}

/* BENEFITS SECTION */

function Benefits() {
  const benefits = [
    {
      icon: "✚",
      title: "Healthcare Focus",
      description:
        "A catalogue centred around everyday healthcare needs.",
    },
    {
      icon: "⌕",
      title: "Easy Enquiries",
      description:
        "Find products and contact us directly through WhatsApp.",
    },
    {
      icon: "♡",
      title: "Customer First",
      description:
        "A simple and convenient product browsing experience.",
    },
  ];

  return (
    <section className="section benefits-section">
      <Reveal>
        <div className="section-heading">
          <span className="eyebrow">THE VENZEL EXPERIENCE</span>
          <h2>
            Simple. Convenient. <span>Reliable.</span>
          </h2>
        </div>
      </Reveal>

      <div className="benefits-grid">
        {benefits.map((benefit) => (
          <Reveal key={benefit.title}>
            <div className="benefit-card">
              <div className="benefit-icon">{benefit.icon}</div>
              <h3>{benefit.title}</h3>
              <p>{benefit.description}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* STORE LOCATION SECTION */

function StoreLocation() {
  return (
    <section className="section location-section" id="location">
      <Reveal className="location-content">
        <span className="eyebrow">FIND OUR STORE</span>

        <h2>
          Visit <span>VENZEL.</span>
        </h2>

        <p>
          We'd love to welcome you. Visit our store for your
          healthcare and medical product requirements.
        </p>

        <div className="location-address">
          <div className="location-icon">⌖</div>

          <div>
            <h3>Our Store Address</h3>
            <p>{STORE_ADDRESS}</p>
          </div>
        </div>

        <a
          href={MAP_LINK}
          target="_blank"
          rel="noreferrer"
          className="primary-btn"
        >
          Get Directions <span>↗</span>
        </a>
      </Reveal>

      <div className="location-map">
        <iframe
          title="VENZEL Surgical and Medical LLP Store Location"
          src={MAP_EMBED}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
    </section>
  );
}

/* CONTACT SECTION */

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <Reveal>
        <span className="eyebrow">LET'S CONNECT</span>

        <h2>Looking for something?</h2>

        <p>
          Have a product enquiry? Get in touch with our team
          and we will be happy to assist.
        </p>

        <a
          href={whatsappLink(
            "Hello VENZEL, I have a product enquiry."
          )}
          target="_blank"
          rel="noreferrer"
          className="primary-btn"
        >
          Chat on WhatsApp <span>↗</span>
        </a>
      </Reveal>
    </section>
  );
}

/* FOOTER */

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <a href="#home" className="logo footer-logo">
          <span className="logo-mark">V</span>

          <span>
            <strong>VENZEL</strong>
            <small>SURGICAL AND MEDICAL LLP</small>
          </span>
        </a>

        <p>Healthcare essentials, all in one place.</p>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#products">Products</a>
          <a href="#about">About</a>
          <a href="#location">Location</a>
          <a href="#contact">Contact</a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} VENZEL Surgical and Medical LLP.
        </span>

        <span>
          Developed by{" "}
          <a
            href="https://mayureshpatil.netlify.app"
            target="_blank"
            rel="noreferrer"
          >
            Mayuresh Patil
          </a>
        </span>
      </div>
    </footer>
  );
}

/* MAIN APP */

export default function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Categories />
        <Products />
        <About />
        <Benefits />
        <StoreLocation />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
