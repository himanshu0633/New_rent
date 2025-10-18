import { Link } from 'react-router-dom'
import { FaHeart, FaMapMarkerAlt, FaBed, FaBath, FaRulerCombined, FaArrowRight } from 'react-icons/fa'
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
const PropertyCard = ({ property, user, onSave }) => {
  const handleSave = async () => {
    try {
      const response = await fetch(`http://localhost:5000/api/properties/${property._id}/save`, {
        method: 'POST',
        credentials: 'include'
      })
      if (response.ok) {
        onSave(property._id)
      } else {
        alert('Please login to save properties')
      }
    } catch (err) {
      console.error('Error:', err)
    }
  }

  return (<>
          <Navbar />
    <div className="property-card">
      <div className="property-tags">
        <span className="tag rent-sell-tag">{property.type}</span>
        <span className="tag property-type-tag">{property.category}</span>
        <button className="property-save-button" onClick={handleSave}>
          <FaHeart /> Save
        </button>
      </div>

      <div className="property-location">
        <FaMapMarkerAlt /> {property.location}
      </div>

      <div className="property-image-container">
        <img 
          src={property.images[0]} 
          alt={property.title} 
          className="property-image" 
          loading="lazy"
        />
        <div className="property-price-badge">${property.price.toLocaleString()}</div>
      </div>

      <div className="property-details">
        <h1 className="property-title">{property.title}</h1>
        <p className="property-description">
          {property.description.substring(0, 100)}...
        </p>

        <div className="property-features">
          <div className="property-feature">
            <FaBed />
            <span>{property.bedrooms} Beds</span>
          </div>
          <div className="property-feature">
            <FaBath />
            <span>{property.bathrooms} Baths</span>
          </div>
          <div className="property-feature">
            <FaRulerCombined />
            <span>{property.area} ft²</span>
          </div>
        </div>
      </div>

      <div className="property-footer">
        <div className="property-agent-info">
          <img 
            src={property.agent.avatar} 
            alt="Agent" 
            className="property-agent-avatar" 
          />
          <h3 className="property-agent-name">By {property.agent.name}</h3>
        </div>
        <Link 
          to={`/properties/${property._id}`} 
          className="property-view-listing-button"
        >
          View Listing <FaArrowRight />
        </Link>
      </div>
    </div>


    <Footer />
    </>
  )
}

export default PropertyCard