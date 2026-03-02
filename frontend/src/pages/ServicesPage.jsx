import React from "react";
import { Link } from "react-router-dom";

function ServicesPage() {
  return (
    <section className="content-panel">
      <p className="eyebrow text-forest">Services</p>
      <h1>Ride options for everyday trips and planned pickups.</h1>
      <div className="page-grid page-grid-3">
        <article>
          <h3>Standard Taxi</h3>
          <p>Affordable point-to-point rides for daily commutes.</p>
        </article>
        <article>
          <h3>Airport Transfers</h3>
          <p>Scheduled pickups with live flight-aware timing support.</p>
        </article>
        <article>
          <h3>Priority Pickup</h3>
          <p>Faster dispatch for time-sensitive city travel.</p>
        </article>
      </div>
      <div className="steps compact-steps">
        <h2>Included with every booking</h2>
        <div className="step-grid">
          <article>
            <h3>Live tracking</h3>
            <p>Track your assigned driver from dispatch to drop-off.</p>
          </article>
          <article>
            <h3>Fare clarity</h3>
            <p>Clear cost expectations before confirming your ride.</p>
          </article>
          <article>
            <h3>24/7 support</h3>
            <p>Help available any time through the support team.</p>
          </article>
        </div>
      </div>
      <div className="page-actions">
        <Link className="btn btn-solid" to="/booking">
          Continue to Booking
        </Link>
      </div>
    </section>
  );
}

export default ServicesPage;
