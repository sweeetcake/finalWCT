import React from 'react';
import { Star } from 'lucide-react';

const About = () => {
  return (
    <main>
        {/* Header spacing */}
        <div style={{ height: '5.5rem' }}></div>

        {/* About Story Section */}
        <section className="customizer" id="about-story" style={{ backgroundColor: 'var(--bg-secondary)', padding: '6rem 6%' }}>
            <div className="customizer-container">
                <div className="customizer-visual" style={{ height: '480px' }}>
                    <div className="dynamic-cake-visual">
                        <img src={`${import.meta.env.BASE_URL}images/7.jpg`} alt="Our Sweetcake Baker" />
                    </div>
                </div>
                <div>
                    <div className="hero-badge">Our Story</div>
                    <h1 className="section-title" style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>Born from a Passion for Sweet
                        Artistry</h1>
                    <p className="section-subtitle" style={{ textAlign: 'left', maxWidth: '100%', marginBottom: '1.5rem' }}>
                        Sweetcake was founded with a single mission: to transform the traditional cake into an exquisite
                        center of celebration. Every cake is custom-crafted to blend contemporary design with unforgettable
                        flavour.
                    </p>
                    <p className="section-subtitle"
                        style={{ textAlign: 'left', maxWidth: '100%', marginBottom: '1.5rem', fontSize: '0.95rem', lineHeight: 1.7 }}>
                        Our bakers utilize organic extracts, pasture-raised eggs, and farm-fresh butter. We avoid artificial
                        flavors or stabilizers, making sure that your cake tastes as natural and luxurious as it looks.
                    </p>
                    <div className="hero-stats" style={{ marginTop: '2rem' }}>
                        <div className="stat-item">
                            <span className="stat-num">12+</span>
                            <span className="stat-lbl">Years Baking</span>
                        </div>
                        <div className="stat-item">
                            <span className="stat-num">50k+</span>
                            <span className="stat-lbl">Cakes Served</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* Reviews Section */}
        <section className="reviews" id="reviews" style={{ backgroundColor: 'var(--bg-primary)' }}>
            <div className="section-header">
                <div className="hero-badge">Client Testimonials</div>
                <h2 className="section-title">What Our Guests Say</h2>
                <p className="section-subtitle">Real reviews from our lovely cake enthusiasts</p>
            </div>
            <div className="reviews-container">
                <div className="review-card" style={{ backgroundColor: 'var(--bg-secondary)' }}>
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
                <div className="review-card" style={{ backgroundColor: 'var(--bg-secondary)' }}>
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
                <div className="review-card" style={{ backgroundColor: 'var(--bg-secondary)' }}>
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

export default About;
