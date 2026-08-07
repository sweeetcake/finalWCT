import React from 'react';
import { MapPin, Phone, Mail, ExternalLink } from 'lucide-react';

const Location = () => {
  return (
    <main>
        {/* Header spacing */}
        <div style={{ height: '5.5rem' }}></div>

        {/* Location & Hours Section */}
        <section className="contact" id="location-section">
            <div className="contact-container">
                <div className="contact-info-panel">
                    <div>
                        <div className="hero-badge"
                            style={{ backgroundColor: 'rgba(250, 245, 240, 0.1)', color: 'var(--color-accent)' }}> Visit Us</div>
                        <h1 className="section-title" style={{ color: 'var(--text-light)', fontSize: '2.8rem', marginTop: '1rem' }}>
                            Sweetcake Studio</h1>
                        <p className="section-subtitle" style={{ color: 'rgba(250, 245, 240, 0.7)', marginBottom: '2.5rem' }}>
                            Experience our cakes in person or pick up your custom orders.</p>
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

                {/* Styled Map Canvas Mockup */}
                <div
                    style={{ padding: '2.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--bg-primary)' }}>
                    <div
                        style={{ position: 'relative', width: '100%', height: '100%', minHeight: '380px', borderRadius: '20px', overflow: 'hidden', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-secondary)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '2rem' }}>
                        {/* Visual representation of an elegant minimal map */}
                        <div
                            style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0, opacity: 0.05, backgroundImage: 'radial-gradient(circle, var(--text-primary) 1.5px, transparent 1.5px)', backgroundSize: '24px 24px' }}>
                        </div>
                        <div
                            style={{ backgroundColor: 'var(--text-primary)', color: 'var(--bg-primary)', width: '64px', height: '64px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem', boxShadow: 'var(--shadow-md)', zIndex: 10 }}>
                            <MapPin style={{ width: '32px', height: '32px' }} />
                        </div>
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', zIndex: 10 }}>Sweetcake</h3>
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', zIndex: 10, maxWidth: '250px' }}>42
                            Patisserie Avenue, Sweetwood (Adjacent to Grand Central Park)</p>
                        <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer"
                            className="btn btn-secondary btn-sm"
                            style={{ marginTop: '1.5rem', zIndex: 10, backgroundColor: 'var(--bg-primary)' }}>Get Directions <ExternalLink
                                style={{ width: '14px', height: '14px' }} /></a>
                    </div>
                </div>
            </div>
        </section>
    </main>
  );
};

export default Location;
