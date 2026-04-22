
import "./Mission.css";

interface mission {
  title: string;
  icon: string;
  description: string;
}

const missionVisionData: mission[] = [
  {
    title: "Mission",
    icon: "assets/img/mission-2.png", 
    description:
      "At Little Learners Academy, our mission is to inspire a passion for learning and empower young minds to become confident, compassionate, and creative individuals. We strive to create a safe and inclusive space where children thrive academically, socially, and emotionally, setting the stage for a successful educational journey.",
  },
  {
    title: "Vision",
    icon: "assets/img/mission-1.png", 
    description:
      "Our vision is to be a beacon of educational excellence, where children are encouraged to explore, discover, and express their unique talents. We aim to foster a generation of lifelong learners equipped with critical thinking, empathy, and a deep appreciation for diversity.",
  },
];

const Mission = () => {
  return (
    <div className="mission-vision-section">
      <div className="section-header">
        <button className="section-label">Mission & Vision</button>
        <h2>Our Mission & Visions</h2>
        <p className="section-description">
          We are here to provide a nurturing and inclusive environment where
          young minds can thrive, fostering a love for learning and personal
          growth.
        </p>
      </div>
      <div className="cards-container">
        {missionVisionData.map((card, index) => (
          <div key={index} className="card">
            <div className="mission">
            <h3 className="card-title">{card.title}</h3>
            <img className="card-icon" src={card.icon}/>
            </div>
            <p className="card-description">{card.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Mission;
      
            
            
