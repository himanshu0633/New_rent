import React from 'react';
const WhyChoose = () => {
  return (<>
    <section id='news' className="rental-features">
      <div className="rental-container">
        <div className="rental-header">
          <h1 className="rental-main-title">Why Choose Our Rooms</h1>
          <p className="rental-subtitle">Take a virtual tour to explore our premium accommodations</p>
        </div>

        <div className="rental-grid">
          {/* Feature 1 */}
          <div className="rental-card">
            <div className="rental-icon">
              <svg viewBox="0 0 24 24">
                <path d="M12 3L2 12h3v8h6v-6h2v6h6v-8h3L12 3zm0 2.8L18 10v8h-2v-6H8v6H6v-8l6-4.2z" />
              </svg>
            </div>
            <h2 className="rental-feature-title">Prime Locations</h2>
            <p className="rental-description">
              Our rooms are strategically located near colleges, business districts and transport hubs for your convenience.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="rental-card">
            <div className="rental-icon">
              <svg viewBox="0 0 24 24">
                <path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1 1.71 0 3.1 1.39 3.1 3.1v2z" />
              </svg>
            </div>
            <h2 className="rental-feature-title">Secure Access</h2>
            <p className="rental-description">
              All properties have 24/7 security, CCTV surveillance and individual keycard access for your safety.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="rental-card">
            <div className="rental-icon">
              <svg viewBox="0 0 24 24">
                <path d="M15.5 14h-.79l-.28-.27a6.5 6.5 0 001.48-5.34c-.47-2.78-2.79-5-5.59-5.34a6.505 6.505 0 00-7.27 7.27c.34 2.8 2.56 5.12 5.34 5.59a6.5 6.5 0 005.34-1.48l.27.28v.79l4.25 4.25c.41.41 1.08.41 1.49 0 .41-.41.41-1.08 0-1.49L15.5 14zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
              </svg>
            </div>
            <h2 className="rental-feature-title">Easy Booking</h2>
            <p className="rental-description">
              Our online portal makes finding and booking rooms effortless with real-time availability updates.
            </p>
          </div>
        </div>

        <div className="rental-divider"></div>


      </div>
    </section>
  </>
  );
};

export default WhyChoose;