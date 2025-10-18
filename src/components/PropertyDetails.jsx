import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { FaBed, FaBath, FaRulerCombined, FaHeart, FaMapMarkerAlt, FaArrowLeft, FaCalendarAlt, FaComment } from 'react-icons/fa'
import axios from 'axios'

const PropertyDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [property, setProperty] = useState(null)
  const [comments, setComments] = useState([])
  const [newComment, setNewComment] = useState('')
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [bookingDate, setBookingDate] = useState('')
  const [isSaved, setIsSaved] = useState(false)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [propertyRes, commentsRes, userRes] = await Promise.all([
          axios.get(`http://localhost:5000/api/properties/${id}`),
          axios.get(`http://localhost:5000/api/comments/${id}`),
          axios.get('http://localhost:5000/api/auth/check', { withCredentials: true })
        ])

        setProperty(propertyRes.data)
        setComments(commentsRes.data)
        setUser(userRes.data.user || null)
        setIsSaved(userRes.data.user?.savedProperties?.includes(id) || false)
        setLoading(false)
      } catch (err) {
        console.error(err)
        setLoading(false)
      }
    }

    fetchData()
  }, [id])

  const handleCommentSubmit = async (e) => {
    e.preventDefault()
    if (!user) {
      alert('Please login to comment')
      navigate('/login')
      return
    }

    try {
      const res = await axios.post(
        `http://localhost:5000/api/comments/${id}`,
        { text: newComment },
        { withCredentials: true }
      )
      
      setComments([...comments, res.data])
      setNewComment('')
    } catch (err) {
      console.error(err)
    }
  }

  const handleBookProperty = async () => {
    if (!user) {
      alert('Please login to book property')
      navigate('/login')
      return
    }

    if (!bookingDate) {
      alert('Please select a booking date')
      return
    }

    try {
      await axios.post(
        `http://localhost:5000/api/properties/${id}/book`,
        { date: bookingDate },
        { withCredentials: true }
      )
      alert('Property booked successfully!')
      // Refresh property data
      const res = await axios.get(`http://localhost:5000/api/properties/${id}`)
      setProperty(res.data)
    } catch (err) {
      console.error(err)
      alert(err.response?.data?.message || 'Booking failed')
    }
  }

  const handleSaveProperty = async () => {
    if (!user) {
      alert('Please login to save properties')
      navigate('/login')
      return
    }

    try {
      await axios.post(
        `http://localhost:5000/api/properties/${id}/save`,
        {},
        { withCredentials: true }
      )
      setIsSaved(!isSaved)
    } catch (err) {
      console.error(err)
    }
  }

  if (loading) return <div className="loading">Loading...</div>
  if (!property) return <div>Property not found</div>

  return (
    <>
          <Navbar />
    <div className="property-details-container">
      <button onClick={() => navigate(-1)} className="back-button">
        <FaArrowLeft /> Back to Listings
      </button>

      <div className="property-header">
        <h1>{property.title}</h1>
        <div className="property-actions">
          <button 
            onClick={handleSaveProperty}
            className={`save-button ${isSaved ? 'saved' : ''}`}
          >
            <FaHeart /> {isSaved ? 'Saved' : 'Save'}
          </button>
        </div>
      </div>

      <div className="property-meta">
        <div className="price">${property.price.toLocaleString()}</div>
        <div className="location">
          <FaMapMarkerAlt /> {property.location}, {property.city}
        </div>
        <div className="features">
          <span><FaBed /> {property.bedrooms} Beds</span>
          <span><FaBath /> {property.bathrooms} Baths</span>
          <span><FaRulerCombined /> {property.area} sqft</span>
        </div>
      </div>

      <div className="property-images">
        {property.images.map((img, index) => (
          <img 
            key={index} 
            src={img} 
            alt={`${property.title} ${index + 1}`} 
            loading="lazy"
          />
        ))}
      </div>

      <div className="property-description">
        <h2>Description</h2>
        <p>{property.description}</p>
      </div>

      <div className="booking-section">
        <h2><FaCalendarAlt /> Book This Property</h2>
        {property.bookedBy ? (
          <div className="booked-message">
            This property is already booked
          </div>
        ) : (
          <>
            <input
              type="date"
              value={bookingDate}
              onChange={(e) => setBookingDate(e.target.value)}
              min={new Date().toISOString().split('T')[0]}
            />
            <button onClick={handleBookProperty} className="book-button">
              Book Now
            </button>
          </>
        )}
      </div>

      <div className="comments-section">
        <h2><FaComment /> Comments ({comments.length})</h2>
        
        <form onSubmit={handleCommentSubmit} className="comment-form">
          <textarea
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Add your comment..."
            required
          />
          <button type="submit">Post Comment</button>
        </form>

        <div className="comments-list">
          {comments.map(comment => (
            <div key={comment._id} className="comment">
              <div className="comment-header">
                <img src={comment.user.avatar} alt={comment.user.name} />
                <div>
                  <h4>{comment.user.name}</h4>
                  <small>{new Date(comment.createdAt).toLocaleString()}</small>
                </div>
              </div>
              <p>{comment.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
<Footer />
    </>
  )
}

export default PropertyDetails