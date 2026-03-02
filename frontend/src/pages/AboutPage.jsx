import React from 'react';

function AboutPage() {
  return (
    <section className="content-panel">
      <p className="eyebrow text-forest">About RideRoot</p>
      <h1>Local service, dependable rides, transparent pricing.</h1>
      <p>
        RideRoot is a city-focused taxi platform designed for riders who value
        speed, safety, and clear communication. We partner with experienced
        local drivers and support every booking with real-time updates.
      </p>
      <div className="page-grid">
        <article>
          <h3>Our mission</h3>
          <p>
            Make urban travel predictable by reducing wait times and improving
            route reliability.
          </p>
        </article>
        <article>
          <h3>Our standards</h3>
          <p>
            Licensed drivers, routine quality checks, and fair fare visibility
            before each ride is confirmed.
          </p>
        </article>
      </div>
    </section>
  );
}

export default AboutPage;
