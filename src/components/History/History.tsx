import "./History.css";

interface history {
  img:string;
    year: string;
  title: string;
  description: string;
}

const historyData: history[] = [
  {
    img:"assets/img/history.png",
    year: "2023",
    title: "Resilience and Future Horizons",
    description:
      "Adapting to new challenges, we remained committed to our mission of providing an exceptional early education. Looking ahead with optimism, we envision a future filled with boundless possibilities as we continue shaping the leaders and thinkers of tomorrow.",
  },
  {
    img:"assets/img/history.png",
    year: "2017",
    title: "Innovation and Technology",
    description:
      "Innovation became the driving force behind our kindergarten's progress from 2016 to 2020. Embracing the latest educational technologies, we crafted engaging and interactive learning experiences for our students.",
  },
  {
    img:"assets/img/history.png",
    year: "2012",
    title: "Expansion and Recognition",
    description:
      "These years marked a period of expansion and recognition for our school. As we extended our facilities and enhanced our curriculum, we received accolades for our commitment to quality education and innovative teaching methodologies.",
  },
  {
    img:"assets/img/history.png",
    year: "2005",
    title: "Inception and Growth",
    description:
      "Established in 2005, our kindergarten school began its journey with a vision to provide a nurturing space for young minds to explore, learn, and grow. Over the next five years, we witnessed significant growth.",
  },
];

const History = () => {
  return (
    <div className="timeline-container">
        <button className="his-label">Our Progressive Journey</button>
      <h2 className="timeline-header">Our History</h2>
      <p className="timeline-subheader">
        Founded with a passion for early education in 2005, our kindergarten
        school boasts a rich history of empowering young learners to reach
        their potential through innovative teaching methods and a supportive
        learning environment.
      </p>
      <div className="timeline">
        {historyData.map((item, index) => (
          <div key={index} className="timeline-item">
            <div className="left-his">
                <img src={item.img}/>
            <div className="timeline-year">{item.year}</div>
            </div>
            <div className="timeline-content">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </div>
         
        ))}
      </div>
    </div>
  );
};

export default History;