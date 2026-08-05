const CALENDLY_URL = "https://calendly.com/mathemagic4kids/30min";

function Investment() {
  return (
    <section
     className="investment"
     id="investment"
    >

      <div
       className="investment-left"
       data-aos="fade-right"
      >

        <span className="section-badge">
          BUSINESS OPPORTUNITY
        </span>

        <h2>
          A Smart Investment
          <br />
          With Long-Term Growth
        </h2>

        <p>
          Start your own ALOHA Mental Arithmetic Centre with complete
          training, proven curriculum and ongoing business support.
        </p>

        <div className="investment-list">

          <div
           className="investment-item"
           data-aos="zoom-in"
           data-aos-delay="100"
          >
            ✓ Low Initial Investment
          </div>

          <div
           className="investment-item"
           data-aos="zoom-in"
           data-aos-delay="180"
          >
            ✓ Exclusive Territory
          </div>

          <div
           className="investment-item"
           data-aos="zoom-in"
           data-aos-delay="260"
          >
            ✓ Complete Training
          </div>

          <div
           className="investment-item"
           data-aos="zoom-in"
           data-aos-delay="340"
          >
            ✓ Marketing Support
          </div>

          <div
           className="investment-item"
           data-aos="zoom-in"
           data-aos-delay="420"
          >
            ✓ Proven International Brand
          </div>

          <div
           className="investment-item"
           data-aos="zoom-in"
           data-aos-delay="500"
          >
            ✓ Recurring Monthly Revenue
          </div>

        </div>

        <button
         className="primary-btn"
         onClick={() => {
          window.location.href = CALENDLY_URL;
         }}
        >
         Book a Discovery Call
        </button>

      </div>

      <div
       className="investment-right"
       data-aos="fade-left"
       data-aos-delay="200"
      >

        <div className="investment-card">
          <h3>Why It Works</h3>

          <ul>

            <li>Globally trusted education program</li>

            <li>30+ years of proven success</li>

            <li>300,000+ students worldwide</li>

            <li>Easy-to-operate business model</li>

            <li>Complete mentor support</li>

            <li>Growing demand from parents</li>

          </ul>

        </div>

      </div>

    </section>
  );
}

export default Investment;