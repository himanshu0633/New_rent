import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import PropertyCard from '../components/PropertyCard'
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
const Properties = () => {
  const [properties, setProperties] = useState([])
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [userRes, propertiesRes] = await Promise.all([
          fetch('http://localhost:5000/api/auth/check', { credentials: 'include' }),
          fetch('http://localhost:5000/api/properties')
        ])
        
        const userData = await userRes.json()
        const propertiesData = await propertiesRes.json()
        
        setUser(userData.user || null)
        setProperties(propertiesData)
        setLoading(false)
      } catch (err) {
        console.error(err)
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const handleSaveProperty = (propertyId) => {
    setProperties(properties.map(prop => 
      prop._id === propertyId ? 
      { ...prop, isSaved: !prop.isSaved } : 
      prop
    ))
  }

  if (loading) return <div className="loading">Loading...</div>

  return (
    <>
          <Navbar />
    <div className="property-listing-container">
      <div className="property-section-header">
        <h2 className="property-section-title">Browse Hot Properties</h2>
        {user && (
          <Link to="/new-property" className="btn btn-primary">
            <i className="fas fa-plus"></i> New Property
          </Link>
        )}
      </div>

      <hr className="property-section-divider" />

      <div className="properties-grid">
        {properties.map(property => (
          <PropertyCard 
            key={property._id} 
            property={property} 
            user={user}
            onSave={handleSaveProperty}
          />
        ))}
      </div>
    </div>
    <Footer />
    </>
  )
}

export default Properties