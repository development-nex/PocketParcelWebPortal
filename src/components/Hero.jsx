import React from "react";

const Hero = () => {
  return (
    <section
      className="py-0"
      id="home"
      style={{
        background:
          "linear-gradient(180deg, rgba(255, 200, 150, 0.2) 0%, rgba(255, 150, 100, 0.1) 30%, rgba(255, 150, 100, 0.02) 70%, transparent 100%)",
      }}
    >
      <div
        className="bg-holder"
        style={{
          backgroundImage: "url(/assets/img/illustrations/hero-bg.png)",
          backgroundPosition: "bottom",
          backgroundSize: "cover",
        }}
      ></div>

      <div className="container-fluid px-8 position-relative">
        <div className="row align-items-center py-8">
          <div className="col-md-5 col-lg-6 order-md-1 text-center text-md-end">
            <img
              className="img-fluid"
              src="/assets/img/illustrations/hero.png"
              width="750"
              alt=""
            />
          </div>
          <div className="col-md-7 col-lg-6 text-center text-md-start ml-lg-5">
            <div className="hero-badge-wrap" aria-hidden="false">
              <div
                className="hero-badge"
                role="status"
                aria-label="#1 Trusted Parcel Delivery Service"
              >
                <div className="badge-icon" aria-hidden="true">
                  <img src="/assets/img/illustrations/arrow-right.png" alt="" />
                </div>
                <div className="badge-text">
                  <span className="badge-title">
                    #1 Trusted Parcel Delivery Service
                  </span>
                </div>
              </div>
            </div>
            <h1 className="mb-4 display-3 fw-bold fs-8 lh-sm">
              Smart <span className="orenge">Parcel</span>{" "}
              <br className="d-block d-lg-none d-xl-block" />
              Delivery Solutions
            </h1>
            <p className="mt-3 mb-4 ">
              Experience hassle-free parcel delivery with our innovative
              tracking and <br className="d-block d-lg-none d-xl-block" />{" "}
              management system.
            </p>
            <div className="hero-buttons">
              <button
                className="btn-book-parcel"
                type="button"
                onClick={() =>
                  document.querySelector("[data-tab='book']")?.click()
                }
              >
                <span>
                  <i className="fas fa-calendar-check"></i>
                  Book Parcel
                </span>
              </button>
              <button
                className="btn-track-parcel"
                type="button"
                onClick={() =>
                  document.querySelector("[data-tab='track']")?.click()
                }
              >
                <span>
                  <i className="fas fa-location-dot"></i>
                  Track Parcel
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
