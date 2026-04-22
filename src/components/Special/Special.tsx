
import "./special.css";

interface Spe {
  icon: string;
  title: string;
  description: string;
}

const specialData: Spe[] = [
  {
    icon: "assets/img/Icon (22).png",
    title: "Outstanding Early Childhood Education Award",
    description:
      "Our curriculum is centered around engaging themes that capture children's imaginations. Each theme integrates multiple subjects, making learning enjoyable and relevant."
      },
  {
    icon: "assets/img/Icon (21).png",
    title: "Innovative STEAM Education Award",
    description:
      "We offer innovative STEAM (Science, Technology, Engineering, Arts, and Mathematics) programs that promote hands-on exploration, critical thinking, and problem-solving skills."
    },
  {
    icon: "assets/img/Icon (22).png",
    title: "Environmental Stewardship Award",
    description:
      "Through language immersion programs, children have the opportunity to learn a second language, enhancing cognitive development and global awareness."
    },
  {
    icon:"assets/img/Icon (22).png",
    title:"Art and Creativity",
    description:
    "Art is celebrated at Little Learners Academy. Our art-focused activities encourage self-expression, creativity, and the appreciation of various art forms."
  },
  {
    icon:"assets/img/Icon (21).png",
    title:"Outdoor Education",
    description:"Our expansive outdoor learning spaces provide a stimulating environment for children to explore nature, fostering a connection with the environment."
  },
  {
    icon:"assets/img/Icon (23).png",
    title:"Play-Based Learning",
    description:"Play is an integral part of early childhood education. Our play-based approach enhances social skills, emotional development, and imaginative thinking."
  },
];

const Special= () => {
  
  return (
    
    <div className="special-slider-container">
      <div className="special-header">
        <button className="special-label">Our Features</button>
        <h2>Our Special Features</h2>
        <p className="special-description">
        Our kinder garden school provides a nurturing and stimulating environment, fostering a love for learning that lasts a lifetime. Join us as we embark on an exciting educational journey together!
        </p>
      </div>
      <div className="special-cards">
        {specialData
          
          .map((Spe, index) => (
            <div key={index} className="special-card">
              <img className="special-icon"src={Spe.icon}/>
              <div className="location2">
              <h3 className="special-title">{Spe.title}</h3>
              <p className="special-description">{Spe.description}</p>
              </div>
            </div>
          ))}
      </div>
      
    </div>
  );
};

export default Special;
