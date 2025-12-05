import React from "react";

const Navbar = () => {
  return (
    <nav
      className="navbar navbar-expand-lg navbar-light fixed-top py-3"
      data-navbar-on-scroll="data-navbar-on-scroll"
    >
      <div className="container">
        <a
          className="navbar-brand d-flex align-items-center fw-bold fs-2"
          href="#home"
        >
          <img src="/assets/img/logos/logo.png" width="120" alt="logo" />
        </a>
        <button
          className="navbar-toggler collapsed"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="#navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div
          className="collapse navbar-collapse border-top border-lg-0 mt-4 mt-lg-0"
          id="navbarSupportedContent"
        >
          <ul className="navbar-nav ms-auto pt-2 pt-lg-0">
            <li className="nav-item" data-anchor="data-anchor">
              <a className="nav-link fw-medium" href="#features">
                For Enterprise
              </a>
            </li>
            <li className="nav-item" data-anchor="data-anchor">
              <a className="nav-link fw-medium" href="#pricing">
                Driver Parner
              </a>
            </li>
          </ul>
          <form className="ps-lg-5">
            <a
              className="btn btn-lg btn-primary rounded-pill order-0"
              href="#download"
              type="submit"
            >
              <i className="fas fa-download"></i> Download
            </a>
          </form>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
