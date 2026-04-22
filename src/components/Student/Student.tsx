import "./Student.css";

interface Stu {
  icon: string;
  img:string;
  title: string;
  description: string;
}

const studentData: Stu[] = [
  {
    img:"assets/img/(6).png",
    icon: "assets/img/academy.png",
    /*img:"assets/img/(6).png",*/
    title: "Language Arts",
    description:
      "Reading, writing, storytelling, and communication skills."
      },
  {
    img:"assets/img/Image (2).png",
    icon: "assets/img/academy.png",
   
    title: "Mathematics",
    description:
      "Number sense, basic operations, problem-solving, and logic."},
  {
    img:"assets/img/Image (3).png",
    icon: "assets/img/academy.png",
    
    title: "Science",
    description:
      "Exploring the natural world through hands-on experiments and investigations."},
  {
    img:"assets/img/Image (4).png",
    icon:"assets/img/academy.png",
   
    title:"Social Studies",
    description:
    "Cultivating an understanding of diverse cultures and communities."}
    ,
  {
    img:"assets/img/Image (5).png",
    icon:"assets/img/academy.png",
  
    title:"Arts and Crafts",
    description:"Encouraging creativity through various art forms and crafts."
    },
  {
    img:"assets/img/Image (6).png",
    icon:"assets/img/academy.png",
    
    title:"Physical Education",
    description:"Promoting physical fitness, coordination, and teamwork."
},
];

const Student= () => {
  
  return (
    
    <div className="student-slider-container">
       <div className="student-header">
        <button className="student-label">Our Features</button>
        <h2>
        What Students Learn
        </h2>

        <p className="s-description">
        At Little Learners Academy, we strive to cultivate a love for learning and equip children with essential skills for their future success. Our academic programs cover a wide range of subjects, allowing students to develop a strong foundation and discover their interests. Some key areas of learning include
        </p>
      </div>
      <div className="student-cards">
        {studentData
          
          .map((Stu, index) => (
            <div key={index} className="student-card">
              <div className="stu-img">
                <img className="student-img" src={Stu.img}/>
              <img className="student-icon"src={Stu.icon}/>
              </div>
              <h3 className="student-title">{Stu.title}</h3>
              <p className="student-description">{Stu.description}</p>
            
            </div>
          ))}
      </div>
      
    </div>
  );
};

export default Student;
