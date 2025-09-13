import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <main className="landing-hero">
      <div className="landing-overlay" />
      <section className="landing-card">
        <h1 className="landing-title">Paradise Nursery</h1>
        <p className="landing-sub">
          We curate resilient, beautiful houseplants that thrive in real homes.
          From low-light champions to pet-friendly palms, we’ve got your next favorite plant.
        </p>
        <Link to="/products" className="btn">Get Started</Link>
      </section>
    </main>
  );
}
