import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaUpload, FaSave } from 'react-icons/fa'

const NewProperty = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    location: '',
    bedrooms: '',
    bathrooms: '',
    area: '',
    type: 'For Sale',
    category: 'Apartment'
  })
  const [images, setImages] = useState([])

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleImageChange = (e) => {
    setImages([...e.target.files])
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    try {
      const formDataToSend = new FormData()
      Object.entries(formData).forEach(([key, value]) => {
        formDataToSend.append(key, value)
      })
      
      images.forEach(image => {
        formDataToSend.append('images', image)
      })

      const response = await fetch('http://localhost:5000/api/properties', {
        method: 'POST',
        body: formDataToSend,
        credentials: 'include'
      })

      if (response.ok) {
        navigate('/properties')
      } else {
        alert('Error creating property')
      }
    } catch (err) {
      console.error('Error:', err)
    }
  }

  return (
    <div className="new-property-container">
      <h2>Create New Property Listing</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="form-group">
          <label>Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            required
          />
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label>Price</label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label>Location</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              required
            />
          </div>
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label>Bedrooms</label>
            <input
              type="number"
              name="bedrooms"
              value={formData.bedrooms}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label>Bathrooms</label>
            <input
              type="number"
              name="bathrooms"
              value={formData.bathrooms}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="form-group">
            <label>Area (ft²)</label>
            <input
              type="number"
              name="area"
              value={formData.area}
              onChange={handleChange}
              required
            />
          </div>
        </div>
        
        <div className="form-row">
          <div className="form-group">
            <label>Type</label>
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
            >
              <option value="For Sale">For Sale</option>
              <option value="For Rent">For Rent</option>
            </select>
          </div>
          
          <div className="form-group">
            <label>Category</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
            >
              <option value="Apartment">Apartment</option>
              <option value="House">House</option>
              <option value="Villa">Villa</option>
              <option value="Condo">Condo</option>
            </select>
          </div>
        </div>
        
        <div className="form-group">
          <label>Images</label>
          <div className="file-upload">
            <label>
              <FaUpload /> Choose Images
              <input
                type="file"
                multiple
                onChange={handleImageChange}
                accept="image/*"
                style={{ display: 'none' }}
              />
            </label>
            {images.length > 0 && (
              <span>{images.length} files selected</span>
            )}
          </div>
        </div>
        
        <button type="submit" className="btn btn-primary">
          <FaSave /> Create Listing
        </button>
      </form>
    </div>
  )
}

export default NewProperty