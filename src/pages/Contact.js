import React, { useState } from 'react';
import '../Styles/Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'phone') {
      let formattedPhone = value.replace(/\D/g, '');
      if (formattedPhone.length > 0 && !formattedPhone.startsWith('91')) {
        formattedPhone = '91' + formattedPhone;
      }
      if (formattedPhone.length > 12) {
        formattedPhone = formattedPhone.slice(0, 12);
      }
      const displayPhone = formattedPhone ? '+' + formattedPhone.replace(/(\d{2})(\d{5})(\d{5})/, '$1 $2 $3') : '';
      setFormData(prev => ({ ...prev, [name]: displayPhone }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
      setTimeout(() => setSubmitted(false), 3000);
    }
  };

  return (
    <div className="contactPage">
      <section className="contactHeader">
        <h1>Contact Us</h1>
        <p>We'd love to hear from you. Send us a message!</p>
      </section>

      <div className="contactContainer">
        <div className="contactInfo">
          <div className="infoCard">
            <h3>Address</h3>
            <p>123 Pet Street, Animal City, AC 12345</p>
          </div>
          <div className="infoCard">
            <h3>Phone</h3>
            <p>+91 98765 43210</p>
          </div>
          <div className="infoCard">
            <h3>Email</h3>
            <p>support@petcare.com</p>
          </div>
          <div className="infoCard">
            <h3>Hours</h3>
            <p>Mon - Fri: 9AM - 6PM<br/>Sat - Sun: 10AM - 4PM</p>
          </div>
        </div>

        <form className="contactForm" onSubmit={handleSubmit}>
          <div className="formGroup">
            <label>Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your name"
              required
            />
          </div>

          <div className="formGroup">
            <label>Email *</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="your@email.com"
              required
            />
          </div>

          <div className="formGroup">
            <label>Phone</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+91 98765 43210"
              maxLength="15"
            />
          </div>

          <div className="formGroup">
            <label>Subject</label>
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="How can we help?"
            />
          </div>

          <div className="formGroup">
            <label>Message *</label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Your message here..."
              rows="5"
              required
            ></textarea>
          </div>

          <button type="submit" className="submitBtn">Send Message</button>
          {submitted && <p className="successMsg">✓ Message sent successfully!</p>}
        </form>
      </div>
		</div>
	);
};

export default Contact;
