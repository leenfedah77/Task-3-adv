import  { useState } from "react";
import { testimonialsData,TestimonialCard } from "../Testimonials/Testimonials";
import './TestimonialSlider.css'  

const TestimonialsSlider= () => {
  const [index, setIndex] = useState(0);

  const visibleCards = 3;

  const next = () => {
    setIndex((prev) =>
      prev + visibleCards >= testimonialsData.length
        ? 0
        : prev + visibleCards
    );
  };

  const prev = () => {
    setIndex((prev) =>
      prev - visibleCards < 0
        ? Math.max(testimonialsData.length - visibleCards, 0)
        : prev - visibleCards
    );
  };

  return (
    <div className="testi-container">
      
      <button className="testi-badge">Their Happy Words 🤗</button>

      <h2 >
        Our Testimonials
      </h2>

      <p className="testi-desc">
        Our testimonials are heartfelt reflections of the nurturing
        environment we provide.
      </p>
      

      <div className="testi-slider">
        <button onClick={prev} className="testi-left">
          <img src="assets/img/Icon (3).png"/>
        </button>

        <div className="cards-testi">
          {testimonialsData
            .slice(index, index + visibleCards)
            .map((item) => (
              <TestimonialCard key={item.id} item={item} />
            ))}
        </div>

        <button onClick={next} className="testi-right">
         <img src="assets/img/Icon (13).png"/>
        </button>
      </div>
    </div>
  );
};

export default TestimonialsSlider;