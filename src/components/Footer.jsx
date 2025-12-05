import React from "react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <section
      className="py-8"
      id="footer"
      style={{
        background: "linear-gradient(180deg,#0f1724 0%, #081029 100%)",
        color: "#d6d9e6",
      }}
    >
      <div className="container">
        <div className="footer">
          {/* Brand / description */}
          <div className="brand">
            <a href="#home" aria-label="Pocket Parcel home">
              <img src="/assets/img/logos/logo.png" alt="Pocket Parcel logo" />
            </a>
            <p className="lead">
              Smart parcel delivery, simplified. Aggregate top courier partners,
              compare prices, and track deliveries — all from one beautiful app.
            </p>
            <div className="app-badges" aria-hidden="false">
              <a href="#download" className="app-store-link">
                <img
                  src="/assets/img/illustrations/google-play.png"
                  alt="Google Play"
                />
              </a>
              <a href="#download" className="app-store-link">
                <img
                  src="/assets/img/illustrations/app-store.png"
                  alt="App Store"
                />
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div className="links">
            <h6>Quick Links</h6>
            <ul>
              <li>
                <a href="#home">Home</a>
              </li>
              <li>
                <a href="#features">Key Features</a>
              </li>
              <li>
                <a href="#pricing">Pricing</a>
              </li>
              <li>
                <a href="#testimonial">Testimonial</a>
              </li>
              <li>
                <a href="#faq">FAQ</a>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div className="resources">
            <h6>Resources</h6>
            <ul>
              <li>
                <a href="#!">Developer API</a>
              </li>
              <li>
                <a href="#!">Driver Partner</a>
              </li>
              <li>
                <a href="#!">Business Solutions</a>
              </li>
              <li>
                <a href="#!">Help Center</a>
              </li>
            </ul>
          </div>

          {/* Contact & newsletter */}
          <div className="contact">
            <h6>Contact</h6>
            <p style={{ color: "#b8bdd0", margin: "0 0 .5rem 0" }}>
              nihal@pocketparcel.in · +91 84311 36060 <br />
              Registered office address- Pocket Parcel, Ground Floor, No. 1081,
              2nd cross, Manasa Nagar, Nagarbhavi 1st stage, Bangalore - 560072.
            </p>
            <div className="social-row" aria-hidden="false">
              <a className="social-btn" href="#!" aria-label="Facebook">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  fill="#c5c9dd"
                  viewBox="0 0 16 16"
                >
                  <path d="M5.5 16V8.94H3.5V6h2V4.12c0-2 1.12-3.12 3-3.12.87 0 1.62.06 1.84.09v2.13h-1.34c-1.05 0-1.25.5-1.25 1.22V6h2.5l-.33 2.94h-2.17V16z" />
                </svg>
              </a>
              <a className="social-btn" href="#!" aria-label="Twitter">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  fill="#c5c9dd"
                  viewBox="0 0 16 16"
                >
                  <path d="M5.026 15c6.038 0 9.341-5.003 9.341-9.334 0-.14 0-.282-.006-.422A6.685 6.685 0 0 0 16 3.542a6.658 6.658 0 0 1-1.889.518 3.301 3.301 0 0 0 1.447-1.817 6.533 6.533 0 0 1-2.087.793A3.286 3.286 0 0 0 7.875 6.03a9.325 9.325 0 0 1-6.767-3.429 3.289 3.289 0 0 0 1.018 4.382A3.323 3.323 0 0 1 .64 6.575v.045a3.288 3.288 0 0 0 2.632 3.218 3.203 3.203 0 0 1-.865.115 3.23 3.23 0 0 1-.614-.057 3.283 3.283 0 0 0 3.067 2.277A6.588 6.588 0 0 1 .78 13.58a6.32 6.32 0 0 1-.78-.045A9.344 9.344 0 0 0 5.026 15z" />
                </svg>
              </a>
              <a className="social-btn" href="#!" aria-label="Instagram">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  fill="#c5c9dd"
                  viewBox="0 0 16 16"
                >
                  <path d="M8 3.5A4.5 4.5 0 1 0 8 12.5 4.5 4.5 0 0 0 8 3.5Zm0 1A3.5 3.5 0 1 1 8 11.5 3.5 3.5 0 0 1 8 4.5Z" />
                  <path d="M12.5 3a.5.5 0 1 1 0 1 .5.5 0 0 1 0-1z" />
                </svg>
              </a>
              <a className="social-btn" href="#!" aria-label="LinkedIn">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="18"
                  height="18"
                  fill="#c5c9dd"
                  viewBox="0 0 16 16"
                >
                  <path d="M0 1.146C0 .513.324 0 .725 0h14.55c.4 0 .725.513.725 1.146v13.708c0 .633-.324 1.146-.725 1.146H.725A.723.723 0 0 1 0 14.854V1.146zM4.943 12.248V6.169H2.542v6.079h2.401zm-1.203-7.02c.837 0 1.357-.554 1.357-1.248-.015-.708-.52-1.249-1.342-1.249-.822 0-1.357.54-1.357 1.249 0 .694.52 1.248 1.327 1.248h.015zM13.459 12.25V8.479c0-2.054-1.098-3.01-2.565-3.01-1.183 0-1.708.66-2.005 1.125v.027h-.015L8.3 6.17H6.019v6.08h2.4v-3.4c0-.183.013-.365.067-.497.147-.364.48-.742 1.041-.742.734 0 1.028.56 1.028 1.379v3.259h2.403z" />
                </svg>
              </a>
            </div>

            <h6 style={{ marginTop: "1rem" }}>Newsletter</h6>
            <p style={{ color: "#b8bdd0", margin: "0" }}>
              Get monthly product updates and offers.
            </p>
            <form
              className="subscribe"
              onSubmit={(e) => {
                e.preventDefault();
                alert("Subscribed!");
              }}
              aria-label="Subscribe to newsletter"
            >
              <input
                type="email"
                placeholder="Your email address"
                required
                aria-label="Email address"
              />
              <button type="submit">Subscribe</button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
            <span className="tag">Pocket Parcel</span>
            <span>
              &copy; <span id="fp-year">{currentYear}</span> Smarttech
            </span>
            <small style={{ color: "#8e93ab" }}>All rights reserved.</small>
          </div>
          <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
            <a href="#!" style={{ fontSize: ".95rem" }}>
              Terms
            </a>
            <a href="#!" style={{ fontSize: ".95rem" }}>
              Privacy
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Footer;
