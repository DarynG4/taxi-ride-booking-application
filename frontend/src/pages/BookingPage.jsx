import React from 'react';
import { useLocation } from 'react-router-dom';

function BookingPage() {
  const location = useLocation();
  const today = React.useMemo(() => {
    const now = new Date();
    const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
    return local.toISOString().split('T')[0];
  }, []);
  const initialFromQuery = React.useMemo(() => {
    const params = new URLSearchParams(location.search);
    return {
      pickup: params.get('pickup') || '',
      dropoff: params.get('dropoff') || '',
      date: params.get('date') || '',
      time: params.get('time') || '',
    };
  }, [location.search]);

  const [formData, setFormData] = React.useState({
    serviceType: 'standard',
    pickup: initialFromQuery.pickup,
    dropoff: initialFromQuery.dropoff,
    date: initialFromQuery.date,
    time: initialFromQuery.time,
    passengers: '',
    phone: '',
  });
  const [errors, setErrors] = React.useState({});
  const [submitMessage, setSubmitMessage] = React.useState('');

  React.useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      pickup: initialFromQuery.pickup,
      dropoff: initialFromQuery.dropoff,
      date: initialFromQuery.date,
      time: initialFromQuery.time,
    }));
  }, [initialFromQuery]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: '' }));
    setSubmitMessage('');
  };

  const validate = () => {
    const nextErrors = {};
    const phonePattern = /^[0-9()\-\s+]{10,20}$/;

    if (!formData.pickup.trim()) nextErrors.pickup = 'Pickup location is required.';
    if (!formData.dropoff.trim()) nextErrors.dropoff = 'Drop-off location is required.';
    if (
      formData.pickup.trim() &&
      formData.dropoff.trim() &&
      formData.pickup.trim().toLowerCase() === formData.dropoff.trim().toLowerCase()
    ) {
      nextErrors.dropoff = 'Drop-off must be different from pickup.';
    }
    if (!formData.date) nextErrors.date = 'Please choose a date.';
    if (formData.date && formData.date < today) {
      nextErrors.date = 'Date cannot be in the past.';
    }
    if (!formData.time) nextErrors.time = 'Please choose a time.';

    if (!formData.passengers) {
      nextErrors.passengers = 'Please enter passenger count.';
    } else {
      const count = Number(formData.passengers);
      if (!Number.isInteger(count) || count < 1 || count > 6) {
        nextErrors.passengers = 'Passengers must be between 1 and 6.';
      }
    }

    if (!formData.phone.trim()) {
      nextErrors.phone = 'Phone number is required.';
    } else if (!phonePattern.test(formData.phone.trim())) {
      nextErrors.phone = 'Use a valid phone format, e.g. (555) 123-4567.';
    }

    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const nextErrors = validate();

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setSubmitMessage('');
      return;
    }

    setErrors({});
    setSubmitMessage('Booking request submitted. A driver confirmation will follow shortly.');
  };

  return (
    <section className="content-panel booking-page">
      <p className="eyebrow text-forest">Book a Ride</p>
      <h1>Choose your service and schedule your pickup.</h1>
      <p>
        Select the ride type that matches your trip, then enter pickup details
        and preferred timing.
      </p>

      <form className="booking-card booking-form-extended" onSubmit={handleSubmit} noValidate>
        <fieldset className="service-select">
          <legend>Choose a service</legend>
          <div className="service-options">
            <label className="service-option" htmlFor="service-standard">
              <input
                id="service-standard"
                name="serviceType"
                type="radio"
                value="standard"
                checked={formData.serviceType === 'standard'}
                onChange={handleChange}
              />
              <span>
                <strong>Standard Taxi</strong>
                <small>Best for everyday city rides</small>
              </span>
            </label>

            <label className="service-option" htmlFor="service-airport">
              <input
                id="service-airport"
                name="serviceType"
                type="radio"
                value="airport"
                checked={formData.serviceType === 'airport'}
                onChange={handleChange}
              />
              <span>
                <strong>Airport Transfer</strong>
                <small>Scheduled pickups for terminals</small>
              </span>
            </label>

            <label className="service-option" htmlFor="service-priority">
              <input
                id="service-priority"
                name="serviceType"
                type="radio"
                value="priority"
                checked={formData.serviceType === 'priority'}
                onChange={handleChange}
              />
              <span>
                <strong>Priority Pickup</strong>
                <small>Faster dispatch for urgent travel</small>
              </span>
            </label>
          </div>
        </fieldset>

        <div className="booking-grid">
          <div>
            <label htmlFor="pickup">Pickup location</label>
            <input
              id="pickup"
              name="pickup"
              type="text"
              placeholder="123 Main St"
              value={formData.pickup}
              onChange={handleChange}
              aria-invalid={Boolean(errors.pickup)}
            />
            {errors.pickup ? <p className="field-error">{errors.pickup}</p> : null}
          </div>

          <div>
            <label htmlFor="dropoff">Drop-off location</label>
            <input
              id="dropoff"
              name="dropoff"
              type="text"
              placeholder="Airport Terminal 2"
              value={formData.dropoff}
              onChange={handleChange}
              aria-invalid={Boolean(errors.dropoff)}
            />
            {errors.dropoff ? <p className="field-error">{errors.dropoff}</p> : null}
          </div>

          <div>
            <label htmlFor="ride-date">Date</label>
            <input
              id="ride-date"
              name="date"
              type="date"
              min={today}
              value={formData.date}
              onChange={handleChange}
              aria-invalid={Boolean(errors.date)}
            />
            {errors.date ? <p className="field-error">{errors.date}</p> : null}
          </div>

          <div>
            <label htmlFor="ride-time">Time</label>
            <input
              id="ride-time"
              name="time"
              type="time"
              value={formData.time}
              onChange={handleChange}
              aria-invalid={Boolean(errors.time)}
            />
            {errors.time ? <p className="field-error">{errors.time}</p> : null}
          </div>

          <div>
            <label htmlFor="passengers">Passengers</label>
            <input
              id="passengers"
              name="passengers"
              type="number"
              min="1"
              max="6"
              placeholder="1"
              value={formData.passengers}
              onChange={handleChange}
              aria-invalid={Boolean(errors.passengers)}
            />
            {errors.passengers ? <p className="field-error">{errors.passengers}</p> : null}
          </div>

          <div>
            <label htmlFor="phone">Phone number</label>
            <input
              id="phone"
              name="phone"
              type="tel"
              placeholder="(555) 123-4567"
              value={formData.phone}
              onChange={handleChange}
              aria-invalid={Boolean(errors.phone)}
            />
            {errors.phone ? <p className="field-error">{errors.phone}</p> : null}
          </div>
        </div>

        <button className="btn btn-solid btn-full" type="submit">
          Confirm booking request
        </button>
        {submitMessage ? <p className="form-success">{submitMessage}</p> : null}
      </form>
    </section>
  );
}

export default BookingPage;
