import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Plus } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Home = () => {
  const { addToCart } = useCart();

  return (
    <main>
      {/* Hero Section */}
      <section className="hero" id="hero">
          <div className="hero-container">
              <div className="hero-content">
                  <div className="hero-badge">Award-winning Bakeries</div>
                  <h1 className="hero-title">Do u <br/>like <span>cake?</span></h1>
                  <p className="hero-description">
                      Indulge in sweet elegance. Our artisanal cakes are handcrafted with organic ingredients, delicate
                      textures, and flavors that tell a story.
                  </p>
                  <div className="hero-actions">
                      <Link to="/services" className="btn btn-primary">Explore Menu</Link>
                  </div>
                  <div className="hero-stats">
                      <div className="stat-item">
                          <span className="stat-num">4.9</span>
                          <span className="stat-lbl">Rating (5k+ reviews)</span>
                      </div>
                      <div className="stat-item">
                          <span className="stat-num">100%</span>
                          <span className="stat-lbl">Natural ingredients</span>
                      </div>
                  </div>
              </div>

              <div className="hero-spotlight">
                  <div className="spotlight-card">
                      <div className="spotlight-img-wrapper">
                          <img src="/images/3.jpg" alt="Raspberry Chocolate Ganache Cake" className="spotlight-img" />
                      </div>
                      <div className="spotlight-info">
                          <div className="spotlight-meta">
                              <span className="spotlight-tag">Today's Special</span>
                              <div className="rating-stars">
                                  <Star className="star-filled" />
                                  <Star className="star-filled" />
                                  <Star className="star-filled" />
                                  <Star className="star-filled" />
                                  <Star className="star-filled" />
                              </div>
                          </div>
                          <h3 className="spotlight-name">Raspberry Chocolate Ganache</h3>
                          <p className="spotlight-desc">Rich Belgian dark chocolate layers topped with fresh raspberries and
                              gold flake accents.</p>
                      </div>
                  </div>
              </div>
          </div>
      </section>

      {/* Signature Highlights Section */}
      <section className="collection" id="collection-preview" style={{ paddingBottom: '4rem' }}>
          <div className="section-header">
              <h2 className="section-title">Signature Delights</h2>
              <p className="section-subtitle">A sneak peek of our popular boutique designs. Handcrafted to order.</p>
          </div>

          <div className="cake-grid">
              {/* Card 1 */}
              <div className="cake-card">
                  <span className="card-badge">Best Seller</span>
                  <div className="cake-img-wrapper">
                      <img src="/images/2.jpg" alt="White Chocolate Strawberry" className="cake-img" />
                  </div>
                  <div className="cake-details">
                      <h3 className="cake-name">White Chocolate Strawberry</h3>
                      <p className="cake-desc">Velvety white chocolate mousse with wild strawberry jam fillings.</p>
                      <div className="cake-footer">
                          <span className="cake-price">$45.00</span>
                          <button
                              className="btn-add-cart btn-add-to-cart"
                              aria-label="Add to cart"
                              onClick={() => addToCart({
                                id: 'white-chocolate-strawberry',
                                name: 'White Chocolate Strawberry',
                                price: 45.0,
                                img: '/images/2.jpg',
                              })}
                          >
                              <Plus />
                          </button>
                      </div>
                  </div>
              </div>

              {/* Card 2 */}
              <div className="cake-card">
                  <div className="cake-img-wrapper">
                      <img src="/images/11.jpg" alt="Pistachio Matcha Mousse" className="cake-img" />
                  </div>
                  <div className="cake-details">
                      <h3 className="cake-name">Pistachio Matcha Mousse</h3>
                      <p className="cake-desc">Delicate layers of Uji matcha sponge and creamy Sicilian pistachio paste.</p>
                      <div className="cake-footer">
                          <span className="cake-price">$52.00</span>
                          <button
                              className="btn-add-cart btn-add-to-cart"
                              aria-label="Add to cart"
                              onClick={() => addToCart({
                                id: 'pistachio-matcha-mousse',
                                name: 'Pistachio Matcha Mousse',
                                price: 52.0,
                                img: '/images/11.jpg',
                              })}
                          >
                              <Plus />
                          </button>
                      </div>
                  </div>
              </div>

              {/* Card 3 */}
              <div className="cake-card">
                  <div className="cake-img-wrapper">
                      <img src="/images/5.jpg" alt="Dark Chocolate Truffle" className="cake-img" />
                  </div>
                  <div className="cake-details">
                      <h3 className="cake-name">Dark Chocolate Truffle</h3>
                      <p className="cake-desc">Decadent 70% dark single-origin chocolate with rich chocolate crumbs.</p>
                      <div className="cake-footer">
                          <span className="cake-price">$50.00</span>
                          <button
                              className="btn-add-cart btn-add-to-cart"
                              aria-label="Add to cart"
                              onClick={() => addToCart({
                                id: 'dark-chocolate-truffle',
                                name: 'Dark Chocolate Truffle',
                                price: 50.0,
                                img: '/images/5.jpg',
                              })}
                          >
                              <Plus />
                          </button>
                      </div>
                  </div>
              </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: '3.5rem' }}>
              <Link to="/services" className="btn btn-primary">View Full Menu</Link>
          </div>
      </section>

      {/* Quick Story Promo */}
      <section className="customizer" style={{ padding: '5rem 6%', borderTop: '1px solid var(--border-color)' }}>
          <div className="customizer-container" style={{ alignItems: 'center' }}>
              <div className="customizer-visual" style={{ height: '420px' }}>
                  <div className="dynamic-cake-visual">
                      <img src="/images/4.jpg" alt="Baking Artistry" />
                  </div>
              </div>
              <div>
                  <div className="hero-badge">Our Craft</div>
                  <h2 className="section-title" style={{ fontSize: '2.6rem', marginBottom: '1.2rem' }}>Finest Ingredients.
                      Unmatched Craftsmanship.</h2>
                  <p className="section-subtitle" style={{ textAlign: 'left', maxWidth: '100%', marginBottom: '2rem' }}>
                      Every cake we design is built from scratch at our studio. We work with local dairy farms and organic
                      fruit growers to source the freshest eggs, cream, and seasonal berries. Our attention to details
                      ensures each layer is balanced, moist, and visually spectacular.
                  </p>
                  <Link to="/about" className="btn btn-secondary">Learn Our Story</Link>
              </div>
          </div>
      </section>

      {/* Reviews Section */}
      <section className="reviews" id="reviews">
          <div className="section-header">
              <h2 className="section-title">What Our Guests Say</h2>
              <p className="section-subtitle">Real reviews from our lovely cake enthusiasts</p>
          </div>
          <div className="reviews-container">
              <div className="review-card">
                  <div className="rating-stars">
                      <Star className="star-filled" />
                      <Star className="star-filled" />
                      <Star className="star-filled" />
                      <Star className="star-filled" />
                      <Star className="star-filled" />
                  </div>
                  <p className="review-text">"The Raspberry Chocolate Ganache was the centerpiece of our wedding. Absolute
                      perfection in terms of texture and not overly sweet!"</p>
                  <div className="review-author">
                      <span className="author-name">Clara Oswald</span>
                      <span className="author-title">Bride</span>
                  </div>
              </div>
              <div className="review-card">
                  <div className="rating-stars">
                      <Star className="star-filled" />
                      <Star className="star-filled" />
                      <Star className="star-filled" />
                      <Star className="star-filled" />
                      <Star className="star-filled" />
                  </div>
                  <p className="review-text">"Design-wise, it's a masterpiece. Taste-wise, it blew everyone away. The Matcha
                      Pistachio cake is out of this world!"</p>
                  <div className="review-author">
                      <span className="author-name">Sebastian V.</span>
                      <span className="author-title">Creative Director</span>
                  </div>
              </div>
              <div className="review-card">
                  <div className="rating-stars">
                      <Star className="star-filled" />
                      <Star className="star-filled" />
                      <Star className="star-filled" />
                      <Star className="star-filled" />
                      <Star className="star-filled" />
                  </div>
                  <p className="review-text">"Ordering was extremely simple. The custom design tool was fun to use, and
                      delivery was prompt and careful."</p>
                  <div className="review-author">
                      <span className="author-name">Elena Rostova</span>
                      <span className="author-title">Event Planner</span>
                  </div>
              </div>
          </div>
      </section>
    </main>
  );
};

export default Home;
