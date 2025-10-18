import React from 'react'

import map1 from '../image/api.png';
import { FaMapMarkerAlt, FaEnvelope, FaPhoneAlt } from 'react-icons/fa';
function Map() {
    return (
        <>
            <div className='map-main'>
                <div className='map-container'>
                    <div className='map-img'>
                      <img src={map1} alt="Agent" className='map-main-img' />
                    </div>
                     <div className="map-address-card">
                    <div className="address-content">
                        <h2 className="address-title">Our Location</h2>
                        <div className="address-details">
                            <div className="address-item">
                                <FaMapMarkerAlt className="address-icon" />
                                <div>
                                    <p className="address-street">123 Business Avenue</p>
                                    <p className="address-city">New York, NY 10001</p>
                                </div>
                            </div>
                            
                            <div className="address-item">
                                <FaEnvelope className="address-icon" />
                                <p className="address-email">info@yourcompany.com</p>
                            </div>
                            
                            <div className="address-item">
                                <FaPhoneAlt className="address-icon" />
                                <p className="address-phone">(123) 456-7890</p>
                            </div>
                        </div>
                        
                        <div className="address-actions">
                            <button className="btn btn-primary">
                                Get Directions
                            </button>
                            <button className="btn btn-secondary">
                                Contact Us
                            </button>
                        </div>
                    </div>
                </div>
                </div>
            </div>
        </>
    )
}

export default Map