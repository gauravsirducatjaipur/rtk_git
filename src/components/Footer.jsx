import React from "react";
import './footer.css';

function Footer() {
  return (
    <>
      <footer className="footer bg-white border-top">

        <div className="container py-5">

          <div className="row gy-4">

            {/* About */}
            <div className="col-lg-4 col-md-6">

              <h4 className="fw-bold text-primary mb-3">
                Ducat India
              </h4>

              <p className="footer-text">
                Ducat India is one of India's leading IT training
                institutes offering industry-oriented courses,
                live projects, certifications, internships and
                placement assistance to help students build
                successful careers.
              </p>
              {/* 
              <div className="social-icons mt-4">

                <a href="#">
                  <i className="bi bi-facebook"></i>
                </a>

                <a href="#">
                  <i className="bi bi-instagram"></i>
                </a>

                <a href="#">
                  <i className="bi bi-linkedin"></i>
                </a>

                <a href="#">
                  <i className="bi bi-youtube"></i>
                </a>

                <a href="#">
                  <i className="bi bi-telegram"></i>
                </a>

              </div> */}



              <div className="social-icons mt-4">

                <a href="#" aria-label="Facebook">
                  <i className="fab fa-facebook-f"></i>
                </a>

                <a href="#" aria-label="Instagram">
                  <i className="fab fa-instagram"></i>
                </a>

                <a href="#" aria-label="LinkedIn">
                  <i className="fab fa-linkedin-in"></i>
                </a>

                <a href="#" aria-label="YouTube">
                  <i className="fab fa-youtube"></i>
                </a>

                <a href="#" aria-label="Telegram">
                  <i className="fab fa-telegram"></i>
                </a>

              </div>

            </div>

            {/* Quick Links */}

            <div className="col-lg-2 col-md-6">

              <h5 className="footer-title">
                <i className="bi bi-link-45deg me-2"></i>
                Quick Links
              </h5>

              <ul className="list-unstyled">

                <li><a href="/">Home</a></li>

                <li><a href="/about">About Us</a></li>

                <li><a href="/courses">Courses</a></li>

                <li><a href="/placements">Placements</a></li>

                <li><a href="/blogs">Blogs</a></li>

                <li><a href="/contact">Contact Us</a></li>

              </ul>

            </div>

            {/* Courses */}

            <div className="col-lg-3 col-md-6">

              <h5 className="footer-title">
                <i className="bi bi-book me-2"></i>
                Popular Courses
              </h5>

              <ul className="list-unstyled">

                <li><a href="#">MERN Stack</a></li>

                <li><a href="#">Python Full Stack</a></li>

                <li><a href="#">Java Full Stack</a></li>

                <li><a href="#">Data Analytics</a></li>

                <li><a href="#">Data Science</a></li>

                <li><a href="#">AI & Machine Learning</a></li>

              </ul>

            </div>

            {/* Contact */}

            <div className="col-lg-3 col-md-6">

              <h5 className="footer-title">
                <i className="bi bi-telephone me-2"></i>
                Contact Us
              </h5>

              <p>
                <i className="bi bi-geo-alt-fill me-2 text-primary"></i>
                Vaishali Nagar, Jaipur, Rajasthan
              </p>

              <p>
                <i className="bi bi-envelope-fill me-2 text-primary"></i>
                info@ducatindia.com
              </p>

              <p>
                <i className="bi bi-telephone-fill me-2 text-primary"></i>
                +91 98765 43210
              </p>

              <p>
                <i className="bi bi-clock-fill me-2 text-primary"></i>
                Mon - Sat : 9:00 AM - 7:00 PM
              </p>

            </div>

          </div>

          {/* Newsletter */}

          <div className="newsletter mt-5 p-4 rounded">

            <div className="row align-items-center">

              <div className="col-lg-6">

                <h5 className="fw-bold mb-2">
                  Subscribe to Our Newsletter
                </h5>

                <p className="mb-0">
                  Get updates about new courses, offers and placement opportunities.
                </p>

              </div>

              <div className="col-lg-6 mt-3 mt-lg-0">

                <div className="input-group">

                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter your email"
                  />

                  <button className="btn btn-primary">
                    Subscribe
                  </button>

                </div>

              </div>

            </div>

          </div>

          {/* Bottom */}

          <div className="footer-bottom mt-5 pt-4">

            <div className="row align-items-center">

              <div className="col-md-6 text-center text-md-start">

                © 2026 <strong>Ducat India</strong>. All Rights Reserved.

              </div>

              <div className="col-md-6 text-center text-md-end mt-3 mt-md-0">

                <a href="#" className="me-3">
                  Privacy Policy
                </a>

                <a href="#" className="me-3">
                  Terms & Conditions
                </a>

                <a href="#">
                  Sitemap
                </a>

              </div>

            </div>

          </div>

        </div>

      </footer>
    </>
  );
}

export default Footer;