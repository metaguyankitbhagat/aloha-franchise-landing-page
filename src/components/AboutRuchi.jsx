import ruchi from "../assets/ruchi.jpg";
import { FaGraduationCap, FaUsers, FaHandshake, FaBullhorn } from "react-icons/fa";

const CALENDLY_URL = "https://calendly.com/mathemagic4kids/30min";

function AboutRuchi() {
  return (
    <section
     className="mentor"
     id="about-ruchi"
    >

      <div
       className="mentor-image"
       data-aos="fade-right"
      >
        <img src={ruchi} alt="Ruchi Pachauri" />
      </div>

      <div
       className="mentor-content"
       data-aos="fade-left"
       data-aos-delay="150"
      >

        <span className="section-badge">
          MEET YOUR FRANCHISE MENTOR
        </span>

        <h2>Meet Ruchi Pachauri</h2>

        <p>
          Ruchi has helped hundreds of children build stronger learning,
          concentration and confidence through the ALOHA Mental Arithmetic
          Program in Canada.
        </p>

        <p>
          Now, taking a step further, she decided to support passionate 
          entrepreneurs to start and help them grow their OWN successful 
          ALOHA learning centers with complete training,
          marketing guidance, and ongoing support.
        </p>

        <div className="mentor-features">

          <div>
            <FaGraduationCap />
            <span>10+ Years of Experience</span>
          </div>

          <div>
            <FaUsers />
            <span>1000+ Students Mentored</span>
          </div>

          <div>
            <FaHandshake />
            <span>Complete Franchise Support</span>
          </div>

          <div>
            <FaBullhorn />
            <span>Marketing & Business Guidance</span>
          </div>

        </div>

         <button
          className="primary-btn"
          onClick={() => {
           window.location.href = CALENDLY_URL;
          }}
         >
          Book a FREE Discovery Call
         </button>

      </div>

    </section>
  );
}

export default AboutRuchi;