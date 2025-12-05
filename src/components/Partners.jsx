import React from "react";

const Partners = () => {
  return (
    <section className="py-7">
      <div className="container">
        <div className="row">
          <div className="col-12 mx-auto align-items-center text-center">
            <h2 className="mb-4 fw-bold fs-7 display-1 lh-sm">
              {" "}
              <span className="orenge mb-4">Powered by</span> <br />
              15+ Leading Courier Partners
            </h2>
          </div>
        </div>
        <div className="row align-items-center justify-content-center">
          <div className="partner-grid w-100">
            <div className="partner-item">
              <div className="partner-box">
                <img src="/assets/img/logos/amazon.png" alt="Amazon" />
              </div>
            </div>
            <div className="partner-item">
              <div className="partner-box">
                <img src="/assets/img/logos/Ekart.jpg" alt="Ekart" />
              </div>
            </div>
            <div className="partner-item">
              <div className="partner-box">
                <img src="/assets/img/logos/Delhivery.png" alt="Delhivery" />
              </div>
            </div>
            <div className="partner-item">
              <div className="partner-box">
                <img src="/assets/img/logos/bluedart.png" alt="Bluedart" />
              </div>
            </div>
            <div className="partner-item">
              <div className="partner-box">
                <img src="/assets/img/logos/dtdc.png" alt="DTDC" />
              </div>
            </div>
            <div className="partner-item">
              <div className="partner-box">
                <img
                  src="/assets/img/logos/shree-maruthi.png"
                  alt="Shree Maruti"
                />
              </div>
            </div>
            <div className="partner-item">
              <div className="partner-box">
                <img src="/assets/img/logos/india post.png" alt="India Post" />
              </div>
            </div>
            <div className="partner-item">
              <div className="partner-box">
                <img
                  src="/assets/img/logos/shadowfox-company.png"
                  alt="Shadowfax"
                />
              </div>
            </div>
            <div className="partner-item">
              <div className="partner-box">
                <img src="/assets/img/logos/QWQER.png" alt="QWQER" />
              </div>
            </div>
            <div className="partner-item">
              <div className="partner-box">
                <img
                  src="/assets/img/logos/professional.png"
                  alt="Professional"
                />
              </div>
            </div>
            <div className="partner-item">
              <div className="partner-box">
                <img
                  src="/assets/img/logos/Xpress Bees.png"
                  alt="Xpress Bees"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Partners;
