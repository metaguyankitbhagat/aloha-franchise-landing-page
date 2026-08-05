import heroImage from "../assets/franchise.jpg";
import logo from "../assets/aloha-logo.png";

const CALENDLY_URL = "https://calendly.com/mathemagic4kids/30min";

function Hero() {
  return (
    <>
      <section className="hero">

        <div
         className="hero-left"
         data-aos="fade-right"
        >

          <span className="badge">
            🇨🇦 Premium Business Opportunity
          </span>

          <h1>
            Own an Education Business That Changes Children's Lives
          </h1>

          <p>
            Become an ALOHA Franchise Partner and build a profitable education business with a globally trusted learning program.
          </p>

          <div className="hero-buttons">
            <button
             className="primary-btn"
             onClick={() => {
              window.location.href = CALENDLY_URL;
            }}
            >
             Book a FREE Discovery Call
            </button>

          </div>

          <div
           className="hero-stats"
           data-aos="fade-up"
           data-aos-delay="300"
          >

            <div>
              <h2>25+</h2>
              <p>Countries</p>
            </div>

            <div>
              <h2>300K+</h2>
              <p>Students</p>
            </div>

            <div>
              <h2>30+</h2>
              <p>Years</p>
            </div>

          </div>

        </div>

        <div
         className="hero-right"
         data-aos="fade-left"
         data-aos-delay="150"
        >
          <div className="image-box">
            <img src={heroImage} alt="ALOHA Franchise" />
          </div>
        </div>

      </section>
    </>
  );
}

export default Hero;