import React, { useState } from "react";

const Contact = () => {
  const [feedback, setFeedback] = useState({ type: "", message: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      setFeedback({
        type: "error",
        message: "Please complete required fields.",
      });
      return;
    }

    // Simulate send
    setFeedback({
      type: "success",
      message: "Thanks — your message has been sent. We will reply soon!",
    });
    form.reset();
  };

  return (
    <section
      className="py-6"
      id="contact"
      style={{ background: "linear-gradient(180deg,#fff 0%, #fbf7f3 100%)" }}
    >
      <div className="container">
        <div className="row align-items-center gx-5">
          <div className="col-lg-7 mb-4">
            <h6 className="fw-bold fs-6 display-3 lh-sm orenge">
              Contact <span className="text-dark">Us</span>
            </h6>
            <p className="mb-4" style={{ color: "var(--muted)" }}>
              Have a question or need help? Send us a message and our team will
              get back to you shortly.
            </p>

            <div className="contact-card" aria-labelledby="contact-heading">
              <form id="contactForm" noValidate onSubmit={handleSubmit}>
                <div className="contact-row">
                  <input
                    className="form-control"
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Your name"
                    required
                    aria-label="Your name"
                  />
                  <input
                    className="form-control"
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Email address"
                    required
                    aria-label="Email address"
                  />
                </div>

                <div style={{ marginTop: "12px" }}>
                  <input
                    className="form-control"
                    id="subject"
                    name="subject"
                    type="text"
                    placeholder="Subject"
                    aria-label="Subject"
                  />
                </div>

                <div style={{ marginTop: "12px" }}>
                  <textarea
                    className="form-control form-textarea"
                    id="message"
                    name="message"
                    placeholder="Write your message..."
                    required
                    aria-label="Message"
                  ></textarea>
                </div>

                <div className="contact-actions">
                  <button
                    type="submit"
                    className="btn-send"
                    aria-label="Send message"
                  >
                    <i
                      className="fas fa-paper-plane"
                      style={{ marginRight: "8px" }}
                    ></i>{" "}
                    Send Message
                  </button>
                </div>

                {feedback.message && (
                  <div
                    id="formFeedback"
                    className={`form-feedback ${feedback.type}`}
                    role="status"
                    aria-live="polite"
                  >
                    {feedback.message}
                  </div>
                )}
              </form>
            </div>
          </div>

          <div className="col-lg-5">
            <div className="contact-info">
              <h6 className="fw-bold mb-3">Get in touch</h6>

              <div className="contact-item">
                <i className="fas fa-envelope" aria-hidden="true"></i>
                <div>
                  <div style={{ fontWeight: 700 }}>nihal@pocketparcel.in</div>
                  <div className="small-muted">Primary support email</div>
                </div>
              </div>

              <div className="contact-item">
                <i className="fas fa-phone" aria-hidden="true"></i>
                <div>
                  <div style={{ fontWeight: 700 }}>+91 84311 36060</div>
                  <div className="small-muted">Phone & WhatsApp (Mon–Sat)</div>
                </div>
              </div>

              <div className="contact-item">
                <i className="fas fa-map-marker-alt" aria-hidden="true"></i>
                <div>
                  <div style={{ fontWeight: 700 }}>Bangalore, India</div>
                  <div className="small-muted">
                    Ground Floor, No. 1081, Manasa Nagar, Nagarbhavi 1st stage
                  </div>
                </div>
              </div>

              <hr
                style={{
                  border: "none",
                  borderTop: "1px solid rgba(16,18,40,0.06)",
                  margin: "12px 0",
                }}
              />

              <h6 className="mb-2">Follow us</h6>
              <div style={{ display: "flex", gap: "8px" }}>
                <a
                  className="social-btn"
                  href="#!"
                  aria-label="Facebook"
                  style={{
                    textDecoration: "none",
                    display: "inline-grid",
                    placeItems: "center",
                    width: "44px",
                    height: "44px",
                    borderRadius: "10px",
                  }}
                >
                  <i
                    className="fab fa-facebook-f"
                    style={{ color: "#0b0b0b" }}
                  ></i>
                </a>
                <a
                  className="social-btn"
                  href="#!"
                  aria-label="Twitter"
                  style={{
                    textDecoration: "none",
                    display: "inline-grid",
                    placeItems: "center",
                    width: "44px",
                    height: "44px",
                    borderRadius: "10px",
                  }}
                >
                  <i
                    className="fab fa-twitter"
                    style={{ color: "#0b0b0b" }}
                  ></i>
                </a>
                <a
                  className="social-btn"
                  href="#!"
                  aria-label="Instagram"
                  style={{
                    textDecoration: "none",
                    display: "inline-grid",
                    placeItems: "center",
                    width: "44px",
                    height: "44px",
                    borderRadius: "10px",
                  }}
                >
                  <i
                    className="fab fa-instagram"
                    style={{ color: "#0b0b0b" }}
                  ></i>
                </a>
                <a
                  className="social-btn"
                  href="#!"
                  aria-label="LinkedIn"
                  style={{
                    textDecoration: "none",
                    display: "inline-grid",
                    placeItems: "center",
                    width: "44px",
                    height: "44px",
                    borderRadius: "10px",
                  }}
                >
                  <i
                    className="fab fa-linkedin-in"
                    style={{ color: "#0b0b0b" }}
                  ></i>
                </a>
              </div>

              <hr
                style={{
                  border: "none",
                  borderTop: "1px solid rgba(16,18,40,0.06)",
                  margin: "12px 0",
                }}
              />

              <h6 className="mb-2">Office hours</h6>
              <div className="small-muted">Mon - Sat: 9:00 AM — 7:00 PM</div>
              <div className="small-muted">Sun: Closed</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
