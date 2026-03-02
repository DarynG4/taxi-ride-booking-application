import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function HomePage() {
  const navigate = useNavigate();
  const [formData, setFormData] = React.useState({
    pickup: '',
    dropoff: '',
    date: '',
    time: '',
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const params = new URLSearchParams();
    if (formData.pickup.trim()) params.set('pickup', formData.pickup.trim());
    if (formData.dropoff.trim()) params.set('dropoff', formData.dropoff.trim());
    if (formData.date) params.set('date', formData.date);
    if (formData.time) params.set('time', formData.time);

    navigate({
      pathname: '/booking',
      search: params.toString() ? `?${params.toString()}` : '',
    });
  };

  return (
    <>
      <section className="hero" id="book">
        <div className="hero-copy">
          <p className="eyebrow">Fast city rides</p>
          <h1>Book a taxi in under 60 seconds.</h1>
          <p>
            Reliable local drivers, transparent fares, and real-time pickup
            estimates. Built for busy schedules.
          </p>
          <div className="hero-actions">
            <Link className="btn btn-solid" to="/booking">
              Book now
            </Link>
            <Link className="btn btn-outline" to="/services">
              View services
            </Link>
          </div>
        </div>

        <aside className="booking-card" id="booking-form">
          <h2>Schedule a ride</h2>
          <form onSubmit={handleSubmit}>
            <label htmlFor="pickup">Pickup location</label>
            <input
              id="pickup"
              name="pickup"
              type="text"
              placeholder="123 Main St"
              value={formData.pickup}
              onChange={handleChange}
            />

            <label htmlFor="dropoff">Drop-off location</label>
            <input
              id="dropoff"
              name="dropoff"
              type="text"
              placeholder="Airport Terminal 2"
              value={formData.dropoff}
              onChange={handleChange}
            />

            <div className="split-inputs">
              <div>
                <label htmlFor="date">Date</label>
                <input
                  id="date"
                  name="date"
                  type="date"
                  value={formData.date}
                  onChange={handleChange}
                />
              </div>
              <div>
                <label htmlFor="time">Time</label>
                <input
                  id="time"
                  name="time"
                  type="time"
                  value={formData.time}
                  onChange={handleChange}
                />
              </div>
            </div>

            <button className="btn btn-solid btn-full" type="submit">
              Find rides
            </button>
          </form>
        </aside>
      </section>

      <section className="metrics" id="services-preview">
        <article>
          <h3>24/7</h3>
          <p>Round-the-clock availability</p>
        </article>
        <article>
          <h3>5 min</h3>
          <p>Average urban pickup time</p>
        </article>
        <article>
          <h3>4.9/5</h3>
          <p>Driver satisfaction score</p>
        </article>
      </section>

      <section className="steps" id="how-it-works">
        <h2>How it works</h2>
        <div className="step-grid">
          <article>
            <span>01</span>
            <h3>Enter trip details</h3>
            <p>Set pickup, destination, and preferred time.</p>
          </article>
          <article>
            <span>02</span>
            <h3>Choose a ride</h3>
            <p>Compare fare estimates and ride options instantly.</p>
          </article>
          <article>
            <span>03</span>
            <h3>Track your driver</h3>
            <p>Get live updates from dispatch to destination.</p>
          </article>
        </div>
      </section>
    </>
  );
}

export default HomePage;
