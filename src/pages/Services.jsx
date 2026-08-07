import React from 'react';
import { Plus } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Services = () => {
  const { addToCart } = useCart();

  return (
    <main>
        {/* Header spacing */}
        <div style={{ height: '5.5rem' }}></div>

        {/* Signature Collection Section */}
        <section className="collection" id="collection">
            <div className="section-header">
                <div className="hero-badge"> Sweet Collection</div>
                <h1 className="section-title">Signature Cakes</h1>
                <p className="section-subtitle">Exquisite designs and flavors curated for beautiful celebrations</p>

                {/* Menu Filter Tabs */}
                <div className="filter-tabs">
                    <button className="filter-btn active" data-filter="all">All Creations</button>
                    <button className="filter-btn" data-filter="chocolate">Chocolate</button>
                    <button className="filter-btn" data-filter="fruit">Fruit & Berries</button>
                    <button className="filter-btn" data-filter="classic">Classic Specials</button>
                </div>
            </div>

            <div className="cake-grid" id="cakeGrid">
                {/* Card 2 */}
                <div className="cake-card" data-category="fruit">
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

                {/* Card 3 */}
                <div className="cake-card" data-category="classic">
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

                {/* Card 4 */}
                <div className="cake-card" data-category="classic">
                    <span className="card-badge">Seasonal</span>
                    <div className="cake-img-wrapper">
                        <img src="/images/4.jpg" alt="Vanilla Salted Caramel" className="cake-img" />
                    </div>
                    <div className="cake-details">
                        <h3 className="cake-name">Vanilla Salted Caramel</h3>
                        <p className="cake-desc">Madagascan vanilla bean sponge layered with signature house salted caramel
                            sauce.</p>
                        <div className="cake-footer">
                            <span className="cake-price">$42.00</span>
                            <button
                                className="btn-add-cart btn-add-to-cart"
                                aria-label="Add to cart"
                                onClick={() => addToCart({
                                  id: 'vanilla-salted-caramel',
                                  name: 'Vanilla Salted Caramel',
                                  price: 42.0,
                                  img: '/images/4.jpg',
                                })}
                            >
                                <Plus />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Card 5 */}
                <div className="cake-card" data-category="chocolate">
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

                {/* Card 6 */}
                <div className="cake-card" data-category="fruit">
                    <div className="cake-img-wrapper">
                        <img src="/images/6.jpg" alt="Lemon Blueberry Sponge" className="cake-img" />
                    </div>
                    <div className="cake-details">
                        <h3 className="cake-name">Lemon Blueberry Sponge</h3>
                        <p className="cake-desc">Zesty fresh lemon curd combined with sweet organic local blueberries.</p>
                        <div className="cake-footer">
                            <span className="cake-price">$44.00</span>
                            <button
                                className="btn-add-cart btn-add-to-cart"
                                aria-label="Add to cart"
                                onClick={() => addToCart({
                                  id: 'lemon-blueberry-sponge',
                                  name: 'Lemon Blueberry Sponge',
                                  price: 44.0,
                                  img: '/images/6.jpg',
                                })}
                            >
                                <Plus />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Card 7 */}
                <div className="cake-card" data-category="classic">
                    <div className="cake-img-wrapper">
                        <img src="/images/7.jpg" alt="Classic Red Velvet" className="cake-img" />
                    </div>
                    <div className="cake-details">
                        <h3 className="cake-name">Classic Red Velvet</h3>
                        <p className="cake-desc">Soft, light cocoa sponge base layered with luxury cream cheese frosting.</p>
                        <div className="cake-footer">
                            <span className="cake-price">$46.00</span>
                            <button
                                className="btn-add-cart btn-add-to-cart"
                                aria-label="Add to cart"
                                onClick={() => addToCart({
                                  id: 'classic-red-velvet',
                                  name: 'Classic Red Velvet',
                                  price: 46.0,
                                  img: '/images/7.jpg',
                                })}
                            >
                                <Plus />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Card 8 */}
                <div className="cake-card" data-category="fruit">
                    <div className="cake-img-wrapper">
                        <img src="/images/8.jpg" alt="Coconut Mango Delight" className="cake-img" />
                    </div>
                    <div className="cake-details">
                        <h3 className="cake-name">Coconut Mango Delight</h3>
                        <p className="cake-desc">Toasted coconut flakes wrapping a light mango jelly and cream filling.</p>
                        <div className="cake-footer">
                            <span className="cake-price">$49.00</span>
                            <button
                                className="btn-add-cart btn-add-to-cart"
                                aria-label="Add to cart"
                                onClick={() => addToCart({
                                  id: 'coconut-mango-delight',
                                  name: 'Coconut Mango Delight',
                                  price: 49.0,
                                  img: '/images/8.jpg',
                                })}
                            >
                                <Plus />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Card 9 */}
                <div className="cake-card" data-category="chocolate">
                    <div className="cake-img-wrapper">
                        <img src="/images/9.jpg" alt="Roasted Hazelnut Praline" className="cake-img" />
                    </div>
                    <div className="cake-details">
                        <h3 className="cake-name">Roasted Hazelnut Praline</h3>
                        <p className="cake-desc">Crunchy praline layers with chocolate hazelnut cream and crispy wafer.</p>
                        <div className="cake-footer">
                            <span className="cake-price">$54.00</span>
                            <button
                                className="btn-add-cart btn-add-to-cart"
                                aria-label="Add to cart"
                                onClick={() => addToCart({
                                  id: 'roasted-hazelnut-praline',
                                  name: 'Roasted Hazelnut Praline',
                                  price: 54.0,
                                  img: '/images/9.jpg',
                                })}
                            >
                                <Plus />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Card 10 */}
                <div className="cake-card" data-category="classic">
                    <div className="cake-img-wrapper">
                        <img src="/images/10.jpg" alt="Spiced Carrot & Walnut" className="cake-img" />
                    </div>
                    <div className="cake-details">
                        <h3 className="cake-name">Spiced Carrot & Walnut</h3>
                        <p className="cake-desc">Traditionally spiced moist sponge with premium walnuts and vanilla glaze.</p>
                        <div className="cake-footer">
                            <span className="cake-price">$40.00</span>
                            <button
                                className="btn-add-cart btn-add-to-cart"
                                aria-label="Add to cart"
                                onClick={() => addToCart({
                                  id: 'spiced-carrot-walnut',
                                  name: 'Spiced Carrot & Walnut',
                                  price: 40.0,
                                  img: '/images/10.jpg',
                                })}
                            >
                                <Plus />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </main>
  );
};

export default Services;
