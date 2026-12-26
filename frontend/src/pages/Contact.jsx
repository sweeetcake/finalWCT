import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';

const Contact = () => {
  return (
    <main>
        {/* Header spacing */}
        <div style={{ height: '5.5rem' }}></div>

        {/* Contact & Consultation Section */}
        <section className="contact" id="contact">
            <div className="contact-container">
                <div className="contact-info-panel">
                    <div>
                        <div className="hero-badge"
                            style={{ backgroundColor: 'rgba(250, 245, 240, 0.1)', color: 'var(--color-accent)' }}>Consultation
                        </div>
                        <h1 className="section-title" style={{ color: 'var(--text-light)', fontSize: '2.8rem', marginTop: '1rem' }}>
                            Let's Align on Design</h1>
                        <p className="section-subtitle" style={{ color: 'rgba(250, 245, 240, 0.7)', marginBottom: '2.5rem' }}>We would
                            love to make your next celebration unforgettable.</p>
                    </div>

                    <div className="info-details">
                        <div className="info-item">
                            <MapPin />
                            <span>Phnom Penh</span>
                        </div>
                        <div className="info-item">
                            <Phone />
                            <span>+1 (555) 234-5678</span>
                        </div>
                        <div className="info-item">
                            <Mail />
                            <span>hello@sweetcake.com</span>
                        </div>
                    </div>

                    <div className="opening-hours">
                        <h4>Studio Hours</h4>
                        <p style={{ marginBottom: '0.4rem' }}>Tuesday - Saturday: 09:00 AM - 07:00 PM</p>
                        <p style={{ marginBottom: '0.4rem' }}>Sunday: 10:00 AM - 04:00 PM</p>
                        <p>Monday: Closed</p>
                    </div>
                </div>
                <div className="contact-form-panel">
                    <form id="consultationForm">
                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="clientName">Your Name</label>
                                <input type="text" id="clientName" placeholder="" required autoComplete="name" />
                            </div>
                            <div className="form-group">
                                <label htmlFor="clientEmail">Email Address</label>
                                <input type="email" id="clientEmail" placeholder="" required autoComplete="email" />
                            </div>
                        </div>
                        <div className="form-group">
                            <label htmlFor="eventDate">Event Date</label>
                            <input type="date" id="eventDate" />
                        </div>
                        <div className="form-group">
                            <label htmlFor="inquiryType">What are you celebrating?</label>
                            <select id="inquiryType">
                                <option value="wedding">Wedding Ceremony</option>
                                <option value="birthday">Birthday Party</option>
                                <option value="corporate">Corporate Event</option>
                                <option value="anniversary">Anniversary</option>
                                <option value="other">Other Occasion</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label htmlFor="clientMessage">Tell us about your dream design</label>
                            <textarea id="clientMessage" rows="4"
                                placeholder="Enter themes, dietary requirements, or ideas..."></textarea>
                        </div>
                        <button type="submit" className="btn btn-primary btn-block">Submit Consultation Request</button>
                    </form>
                </div>
            </div>
        </section>
    </main>
  );
};

export default Contact;
