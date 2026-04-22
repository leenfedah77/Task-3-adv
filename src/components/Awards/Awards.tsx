import  { useState } from "react";
import "./Awards.css";

interface Award {
  icon: string;
  title: string;
  description: string;
}

const awardsData: Award[] = [
  {
    icon: "assets/img/Icon (6).png",
    title: "Outstanding Early Childhood Education Award",
    description:
      "Presented by the National Association for the Education of Young Children (NAEYC) in recognition of Little Learners Academy's commitment to delivering exceptional early childhood education and fostering a nurturing learning environment.",
  },
  {
    icon: "assets/img/Icon (5).png",
    title: "Innovative STEAM Education Award",
    description:
      "Awarded by the Education Excellence Association for our pioneering efforts in introducing innovative STEAM (Science, Technology, Engineering, Arts, and Mathematics) programs that ignite creativity and critical thinking in young learners.",
  },
  {
    icon: "assets/img/Icon (24).png",
    title: "Environmental Stewardship Award",
    description:
      "Received from the Green Earth Society for our dedication to environmental education, sustainable practices, and fostering a love for nature in our students.",
  },
];

const Awards= () => {
  const [startIndex, setStartIndex] = useState(0);
  const cardsToShow = 3;

  const prev = () => {
    setStartIndex((prev) => Math.max(prev - 1, 0));
  };

  const next = () => {
    setStartIndex((prev) =>
      Math.min(prev + 1, awardsData.length - cardsToShow)
    );
  };

  return (
    
    <div className="awards-slider-container">
       <div className="awr-header">
        <button className="awr-label">Our Achievements</button>
        <h2>Our Awards and Recognitions</h2>
        <p className="awr-description">
        Little Learners Academy takes pride in our commitment to delivering high-quality education and outstanding student experiences. We are honored to have received various awards and recognitions for our dedication to early childhood education. These accolades reflect our team's relentless efforts in creating an exceptional learning environment for our students.
        </p>
      </div>
      <div className="awards-cards">
        {awardsData
          .slice(startIndex, startIndex + cardsToShow)
          .map((award, index) => (
            <div key={index} className="award-card">
              <img className="award-icon"src={award.icon}/>
              <div className="location">
              <h3 className="award-title">{award.title}</h3>
              <p className="award-description">{award.description}</p>
              </div>
            </div>
          ))}
      </div>
      <div className="slider-buttons">
        <button onClick={prev} disabled={startIndex === 0}>
        <img src="assets/img/Icon (3).png"/>
        </button>
        <button
          onClick={next}
          disabled={startIndex >= awardsData.length - cardsToShow}
        >
          <img src="assets/img/Icon (13).png"/>
        </button>
      </div>
    </div>
  );
};

export default Awards;
