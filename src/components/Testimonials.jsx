import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import "swiper/css";

import testimonial1 from "../assets/testimonial1.jpg";
import testimonial2 from "../assets/testimonial2.jpg";
import testimonial3 from "../assets/testimonial3.jpg";

function Testimonials() {
  return (
    <section className="testimonials" data-aos="fade-up" data-aos-delay="250">

      <div className="section-heading">

        <span className="section-badge">
          SUCCESS STORIES
        </span>

        <h2>Parents Love ALOHA</h2>

        <p>
          Thousands of Canadian families trust ALOHA to help their children
          become more confident, focused and successful.
        </p>

      </div>

      <Swiper
        modules={[Autoplay]}
        spaceBetween={30}
        slidesPerView={3}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        loop={true}
        breakpoints={{
          0: {
            slidesPerView: 1,
          },
          768: {
            slidesPerView: 2,
          },
          1100: {
            slidesPerView: 3,
          },
        }}
      >

        <SwiperSlide>
          <div className="testimonial-card">
            <img src={testimonial1} alt="Testimonial 1" />
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="testimonial-card">
            <img src={testimonial2} alt="Testimonial 2" />
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="testimonial-card">
            <img src={testimonial3} alt="Testimonial 3" />
          </div>
        </SwiperSlide>

      </Swiper>

    </section>
  );
}

export default Testimonials;