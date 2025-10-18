import React from 'react'
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import exampleM from '../image/2.jpg'
import Homei from '../image/20.jpg'
import WhyChoose from './Whychoose';
import { PlatformWork } from './PlatformWork';
export const Home = () => {
    return (
        <>
            <Navbar />

            <section className="hero">
                <div className="hero-content">
                    <h1 className="hero-title">
                        Find the House of Your Dream Using<br />
                        <span className="highlight">Our RealEstate Platform</span>
                    </h1>

                    <p className="hero-description">
                        Discover your perfect home with our comprehensive property listings.
                        Whether you're looking to buy, rent, or invest, we connect you with
                        the best properties across the country. Start your journey today.
                    </p>

                    <div className="search-container">
                        <div className="search-fields">
                            <div className="search-field">
                                <input type="text" placeholder="Address, Street, State..." />
                            </div>

                            <div className="search-field">
                                <select>
                                    <option>All Statuses</option>
                                    <option>For Sale</option>
                                    <option>For Rent</option>
                                    <option>Sold</option>
                                </select>
                            </div>

                            <div className="search-field price-range">

                                <div className="range-inputs">
                                    <span>Price Range</span>
                                    <input type="text" placeholder="100" />
                                    <span>-</span>
                                    <input type="text" placeholder="100.000" />
                                </div>
                            </div>

                            <button className="search-button">SEARCH</button>
                        </div>


                    </div>
                    <div className="advanced-search">
                        <a href="#">Need more search options?</a>
                        <span className="advanced-link">Advanced Search</span>
                    </div>

                    <div className="scroll-prompt" onClick={() => window.scrollBy({ top: window.innerHeight - 100, behavior: 'smooth' })}>
                        <span className="scroll-prompt-text">Scroll Down To Discover</span>
                        <div className="scroll-prompt-arrow">
                            <svg viewBox="0 0 24 24" width="24" height="24">
                                <path d="M7 10l5 5 5-5z" fill="currentColor" />
                            </svg>
                        </div>
                    </div>
                </div>
            </section>
            {/* hot property */}
            <div className="property-listing-container">
                <div className="property-section-header">
                    <h2 className="property-section-title">Browse Hot Properties</h2>
                </div>

                <hr className="property-section-divider" />

                <div className="property-card">
                    <div className="property-tags">
                        <span className="tag rent-sell-tag">For Sale</span>
                        <span className="tag property-type-tag">Apartment</span>
                        <button className="property-save-button">
                            <i className="far fa-heart"></i> Save
                        </button>
                    </div>

                    <div className="property-location">
                        <i className="fas fa-map-marker-alt"></i> 40 Journal Square, NJ, USA
                    </div>

                    <div className="property-image-container">
                        <img src={Homei} alt="Gorgeous house for sale" className="property-image" />
                        <div className="property-price-badge">500,000</div>
                    </div>

                    <div className="property-details">
                        <h1 className="property-title">Gorgeous House For Sale</h1>
                        <p className="property-description">
                            Maecenas in pulvinar neque. Nulla finibus lobortis pulvinar. Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec a co
                        </p>

                        <div className="property-features">
                            <div className="property-feature">
                                <i className="fas fa-bed"></i>
                                <span>2 Beds</span>
                            </div>
                            <div className="property-feature">
                                <i className="fas fa-bath"></i>
                                <span>2 Baths</span>
                            </div>
                            <div className="property-feature">
                                <i className="fas fa-ruler-combined"></i>
                                <span>150 ft²</span>
                            </div>
                        </div>
                    </div>

                    <div className="property-footer">
                        <div className="property-agent-info">
                            <img src={exampleM} alt="Agent" className="property-agent-avatar" />
                            <h3 className="property-agent-name">By Niko Furingee</h3>
                        </div>
                        <a href="#" className="property-view-listing-button">
                            View Listing <i className="fas fa-arrow-right"></i>
                        </a>
                    </div>

                </div>
                <div className="property-listing">
                    <button>GO TO LISTING</button>
                </div>

            </div>
            {/* chosse */}
            <WhyChoose />
            {/* PlatformWork */}
            <PlatformWork />
            <Footer />
        </>

    )
}
