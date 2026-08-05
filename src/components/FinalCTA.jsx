const CALENDLY_URL = "https://calendly.com/mathemagic4kids/30min";

function FinalCTA() {
  return (
    <section
     className="final-cta"
     id="book-call"
    >

      <div className="cta-box">

        <span className="section-badge">
          START YOUR JOURNEY
        </span>

        <h2>
          Ready to Build a Meaningful
          <br />
          Education Business?
        </h2>

        <p>
          Join the ALOHA family and help children develop lifelong
          learning skills while building a profitable education business
          with complete support.
        </p>

        <div className="cta-buttons">

          <button
          className="primary-btn"
          onClick={() => {
           window.location.href = CALENDLY_URL;
          }}
         >
          Book Your FREE Discovery Call
         </button>

        </div>

      </div>

    </section>
  );
}

export default FinalCTA;