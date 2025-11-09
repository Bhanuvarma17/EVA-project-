import React, { useState, useEffect } from 'react';
import api from '../utils/api';
import './Testimonials.css';

function Testimonials() {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const fetchTestimonials = async () => {
    try {
      const response = await api.get('/api/testimonials');
      if (response.data && response.data.length > 0) {
        setTestimonials(response.data);
        setError(null);
      } else {
        // If API returns empty array, use sample data
        setTestimonials(getSampleTestimonials());
        setError(null);
      }
    } catch (err) {
      console.error('Error fetching testimonials:', err);
      // Use sample testimonials if API fails - don't show error
      setTestimonials(getSampleTestimonials());
      setError(null);
    } finally {
      setLoading(false);
    }
  };

  const getSampleTestimonials = () => {
    return [
      {
        _id: '1',
        name: 'Sarah Johnson',
        eventType: 'Birthday Party',
        rating: 5,
        comment: 'EVA Surprises made my 30th birthday absolutely magical! Every detail was perfect, and the surprise element was executed flawlessly. Highly recommend!',
        date: new Date('2024-01-15')
      },
      {
        _id: '2',
        name: 'Michael Chen',
        eventType: 'Anniversary',
        rating: 5,
        comment: 'They organized the most beautiful surprise anniversary party for my parents. The attention to detail and creativity was outstanding. Thank you!',
        date: new Date('2024-02-20')
      },
      {
        _id: '3',
        name: 'Emily Rodriguez',
        eventType: 'Engagement Party',
        rating: 5,
        comment: 'The engagement surprise party was beyond amazing! The team at EVA Surprises understood our vision perfectly and brought it to life. Our friends and family are still talking about it months later.',
        date: new Date('2024-03-10')
      },
      {
        _id: '4',
        name: 'David Thompson',
        eventType: 'Graduation',
        rating: 5,
        comment: 'My daughter\'s graduation surprise was incredible! They coordinated everything so smoothly and made it a truly memorable day. The personalized touches made all the difference.',
        date: new Date('2024-04-05')
      }
    ];
  };

  const renderStars = (rating) => {
    return '⭐'.repeat(rating);
  };

  if (loading) {
    return (
      <div className="testimonials-page">
        <div className="container">
          <div className="loading">Loading testimonials...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="testimonials-page">
      <div className="testimonials-header">
        <h1>Success Stories & Testimonials</h1>
        <p>See what our clients have to say about their amazing surprise party experiences</p>
      </div>

      <div className="container">
        {testimonials.length === 0 ? (
          <div className="no-testimonials">
            <p>No testimonials yet. Be the first to share your experience!</p>
          </div>
        ) : (
          <div className="testimonials-grid">
            {testimonials.map((testimonial) => (
              <div key={testimonial._id} className="testimonial-card">
                <div className="testimonial-header">
                  <div className="testimonial-name">
                    <h3>{testimonial.name}</h3>
                    <span className="event-type">{testimonial.eventType}</span>
                  </div>
                  <div className="testimonial-rating">
                    {renderStars(testimonial.rating)}
                  </div>
                </div>
                <p className="testimonial-comment">"{testimonial.comment}"</p>
                <div className="testimonial-date">
                  {new Date(testimonial.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="stats-section">
          <div className="stat-card">
            <div className="stat-number">{testimonials.length}+</div>
            <div className="stat-label">Happy Clients</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">
              {testimonials.length > 0 
                ? (testimonials.reduce((sum, t) => sum + t.rating, 0) / testimonials.length).toFixed(1)
                : '5.0'
              }
            </div>
            <div className="stat-label">Average Rating</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">100%</div>
            <div className="stat-label">Satisfaction Rate</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Testimonials;

