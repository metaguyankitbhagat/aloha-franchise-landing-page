import { useState } from "react";

function FAQ() {
  const faqs = [
    {
      question: "Do I need teaching experience to start an ALOHA Centre?",
      answer:
        "No. You don't need a teaching background. We provide complete training, curriculum, and ongoing support."
    },
    {
      question: "How much investment is required?",
      answer:
        "The investment depends on your location and setup. During the discovery call, we'll explain the complete investment structure."
    },
    {
      question: "What support will I receive?",
      answer:
        "You'll receive training, curriculum, marketing guidance, operational support, and continuous mentorship."
    },
    {
      question: "Can I run this business part-time?",
      answer:
        "Yes. Many franchise partners begin part-time before expanding into a full-time education business."
    },
    {
      question: "How long does it take to launch?",
      answer:
        "Most centres can be launched within a few weeks after completing the onboarding and training process."
    }
  ];

  const [active, setActive] = useState(0);

  return (
    <section
     className="faq"
     id="faq"
    >

      <div className="section-heading">
        <span className="section-badge">
          FAQ
        </span>

        <h2>Frequently Asked Questions</h2>

        <p>
          Everything you need to know before becoming an ALOHA Franchise Partner.
        </p>
      </div>

      <div className="faq-container">

        {faqs.map((faq, index) => (

          <div
            key={index}
            className="faq-item"
            onClick={() => setActive(active === index ? -1 : index)}
          >

            <div className="faq-question">

              <h3>{faq.question}</h3>

              <span>
                {active === index ? "−" : "+"}
              </span>

            </div>

            {active === index && (
              <p className="faq-answer">
                {faq.answer}
              </p>
            )}

          </div>

        ))}

      </div>

    </section>
  );
}

export default FAQ;