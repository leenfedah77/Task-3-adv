import './Member.css'
interface member {
    img:string;
    title: string;
    icon: string;
    desc:string;
    description: string;
  }
  
const memberData:member[]=[
    {
     img:"assets/img/(17).png",
     title:"Ms. Sarah Anderson",
     icon:"assets/img/member.png",
     desc:"Qualification:Bachelor's Degree in Early Childhood Education",
     description:"Ms. Sarah is a passionate educator with over 10 years of experience in guiding young minds. Her warm and nurturing approach creates a welcoming classroom environment where children feel comfortable to explore and learn."
},
{
    img:"assets/img/(21).png",
    title:"Mr. David Roberts",
    icon:"assets/img/member.png",
    desc:"Qualification: Master's Degree in Elementary Education",
    description:"With a strong background in elementary education, Mr. David brings a creative and interactive teaching style to his classroom. His enthusiasm for learning inspires students to ask questions and think critically."
},
{
    img:"assets/img/(22).png",
    title:"Ms. Emily Hernandez",
    icon:"assets/img/member.png",
    desc:"Qualification:Bachelor's Degree in Early Childhood Education",
    description:"Ms. Emily's expertise in child psychology enables her to understand each child's unique needs and provide individualized support. Her caring nature fosters a strong sense of belonging and confidence in her students."
},
{
    img:"assets/img/(18).png",
    title:"Mr. David Roberts",
    icon:"assets/img/member.png",
    desc:"Qualification: Master's Degree in Elementary Education",
    description:"With a strong background in elementary education, Mr. David brings a creative and interactive teaching style to his classroom. His enthusiasm for learning inspires students to ask questions and think critically."
},
{
    img:"assets/img/(19).png",
    title:"Ms. Jessica Lee",
    icon:"assets/img/member.png",
    desc:"Qualification: Master's Degree in Special Education",
    description:"Ms. Jessica's specialization in special education allows her to create an inclusive and supportive learning environment for all students. She is dedicated to helping every child reach their full potential."
},
{
    img:"assets/img/(20).png",
    title:"Mr. William Parker",
    icon:"assets/img/member.png",
    desc:"Qualification: Bachelor's Degree in Fine Arts",
    description:"Mr. William's background in fine arts brings creativity and imagination to his classroom. Through art projects and activities, he nurtures the artistic expression and self-confidence of his students."
},
]
const Member=() =>{
  return (
    <div className='member-container'>
      <div className="member-header">
        <button className="member-label">Our Teachers With Experties</button>
        <h2>Our Team Members</h2>
        <p className="member-description">
        At Little Learners Academy, our teaching team is the heart of our educational journey. We take great pride in employing highly qualified and passionate educators who possess a deep understanding of early childhood development. Our teachers create a warm and engaging atmosphere, encouraging curiosity, instilling confidence, and fostering a love for learning.
        </p>
      </div>
            {memberData.map((card, index) => (
          <div key={index} className="member">
            <div className='big-member'>
                <img src={card.img}/>
                <h2 >{card.title}</h2>
                <img src={card.icon} className='mem-icon'/>
          </div>
          <div className='card-member'>
            <p>{card.desc}</p>
            <p>{card.description}</p>
          </div>
          </div>
        ))}
    </div>
  )
}

export default Member
