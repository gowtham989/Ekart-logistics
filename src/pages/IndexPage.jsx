import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { Link } from 'react-router-dom';

const IndexPage = () => (
  <div className="container-fluid bg-light min-vh-100 py-5">
    <div className="row justify-content-center">
      <div className="col-lg-8">
        {/* Hero Section */}
        <div className="row align-items-center bg-white rounded shadow p-4 mb-5">
          <div className="col-md-7">
            <h1 className="display-5 fw-bold mb-3">Ekart Logistics</h1>
            <p className="lead mb-4 text-muted">
              Fast &amp; reliable delivery services for businesses and individuals.
              Experience seamless shipping, real-time tracking, and world-class support.
            </p>
            <ul className="list-unstyled mb-4">
              <li className="mb-2"><i className="bi bi-truck me-2 text-primary"></i>Nationwide Coverage</li>
              <li className="mb-2"><i className="bi bi-clock me-2 text-success"></i>24/7 Customer Support</li>
              <li className="mb-2"><i className="bi bi-geo-alt me-2 text-warning"></i>Live Shipment Tracking</li>
              <li className="mb-2"><i className="bi bi-box-seam me-2 text-info"></i>Safe &amp; Secure Packaging</li>
            </ul>
            <div className="d-flex gap-3">
              <a href="/track" className="btn btn-primary btn-lg">Track Shipment</a>
              <Link to="/ourservices" className="btn btn-outline-secondary btn-lg">Our Services</Link>
              <Link to="/contactus" className="btn btn-outline-dark btn-lg">Contact Us</Link>
            </div>
          </div>
          <div className="col-md-5 text-center">
            <img
              src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=600&q=80"
              alt="Logistics"
              className="img-fluid rounded"
              style={{ maxHeight: 300 }}
            />
          </div>
        </div>

        {/* Info Cards */}
        <div className="row mb-5">
          <div className="col-md-3 mb-3">
            <div className="card h-100 text-center shadow-sm">
              <div className="card-body">
                <i className="bi bi-truck display-6 text-primary mb-2"></i>
                <h5 className="card-title">Express Delivery</h5>
                <p className="card-text">Same-day and next-day delivery options for urgent shipments.</p>
              </div>
            </div>
          </div>
          <div className="col-md-3 mb-3">
            <div className="card h-100 text-center shadow-sm">
              <div className="card-body">
                <i className="bi bi-geo-alt display-6 text-warning mb-2"></i>
                <h5 className="card-title">Real-Time Tracking</h5>
                <p className="card-text">Track your shipment live from pickup to delivery.</p>
              </div>
            </div>
          </div>
          <div className="col-md-3 mb-3">
            <div className="card h-100 text-center shadow-sm">
              <div className="card-body">
                <i className="bi bi-shield-check display-6 text-success mb-2"></i>
                <h5 className="card-title">Insurance & Security</h5>
                <p className="card-text">All shipments insured and handled with utmost care.</p>
              </div>
            </div>
          </div>
          <div className="col-md-3 mb-3">
            <div className="card h-100 text-center shadow-sm">
              <div className="card-body">
                <i className="bi bi-people display-6 text-info mb-2"></i>
                <h5 className="card-title">Business Solutions</h5>
                <p className="card-text">Custom logistics solutions for e-commerce and enterprises.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Testimonials */}
        <div className="mb-5">
          <h3 className="fw-bold mb-4 text-center">What Our Customers Say</h3>
          <div className="row">
            <div className="col-md-4 mb-3">
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <p className="card-text fst-italic">
                    "Ekart delivered my package on time and the tracking was super accurate. Highly recommended!"
                  </p>
                  <div className="fw-bold mt-2">- Priya S.</div>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-3">
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <p className="card-text fst-italic">
                    "Excellent customer support and safe packaging. Will use Ekart for all my shipments."
                  </p>
                  <div className="fw-bold mt-2">- Rahul M.</div>
                </div>
              </div>
            </div>
            <div className="col-md-4 mb-3">
              <div className="card h-100 shadow-sm">
                <div className="card-body">
                  <p className="card-text fst-italic">
                    "Business shipping made easy. Ekart's solutions helped my store grow!"
                  </p>
                  <div className="fw-bold mt-2">- Anjali T.</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-5 py-4 bg-white rounded shadow text-center">
          <div>
            <span className="fw-bold">Ekart Logistics</span> &copy; {new Date().getFullYear()} &mdash; Delivering trust, speed, and reliability.
          </div>
          <div className="mt-2">
            <a href="/about" className="text-decoration-none me-3">About Us</a>
            <a href="/careers" className="text-decoration-none me-3">Careers</a>
            <a href="/faq" className="text-decoration-none">FAQ</a>
          </div>
        </footer>
      </div>
    </div>
  </div>
);

export default IndexPage;
