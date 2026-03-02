import React from 'react';

function ContactPage() {
  return (
    <section className="content-panel">
      <p className="eyebrow text-forest">Contact</p>
      <h1>Need help with a booking or business inquiry?</h1>
      <p>
        Send us a message and our dispatch support team will respond as quickly
        as possible.
      </p>

      <div className="contact-wrap">
        <form className="booking-card contact-form">
          <label htmlFor="name">Full name</label>
          <input id="name" type="text" placeholder="Jane Doe" />

          <label htmlFor="email">Email</label>
          <input id="email" type="email" placeholder="jane@email.com" />

          <label htmlFor="message">Message</label>
          <textarea
            id="message"
            rows="5"
            placeholder="Tell us how we can help..."
          ></textarea>

          <button className="btn btn-solid btn-full" type="submit">
            Send message
          </button>
        </form>

        <aside className="contact-card">
          <h3>Support channels</h3>
          <p><strong>Phone:</strong> (555) 010-2448</p>
          <p><strong>Email:</strong> support@rideroot.com</p>
          <p><strong>Hours:</strong> 24/7 dispatch support</p>
        </aside>
      </div>
    </section>
  );
}

export default ContactPage;
