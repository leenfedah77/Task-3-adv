
import './Navigate.css'

const Navigate=()=> {
  const cards=[
  {
    title:"About Us",
    img:"assets/img/Container (1).png",
    desc:"Discover our Mission, Values, and our unwavering commitment to providing the best learning experience for your child. Learn about our passionate educators and our engaging approach to early education.",
    button:"Learn More"
  },
  {
    title:"Academics",
    img:"assets/img/Container (1).png",
    desc:"Delve into our comprehensive academic programs designed to stimulate young minds, foster creativity, and encourage a love for learning. Explore our well-rounded curriculum that nurtures both intellectual and social development.",
    button:"Learn More"
  },
  {
   title:"Student Life",
   img:"assets/img/Container (1).png",
    desc:"Peek into the vibrant and enriching world of Student Life at Little Learners Academy. Discover the array of extracurricular activities, arts and crafts, sports, and social events that make our school experience truly memorable",
     button:"Learn More"
  },
  {
    title:"Admissions",
    img:"assets/img/Container (1).png",
    desc:"Learn about our Enrollment Process and how to secure your child's place at Little Learners Academy. Find information about our admission requirements, application deadlines, and available spaces.",
     button:"Learn More"
  },

]

  
  return (

    <>
    
    <div className='pages-container'>
      <button>Explore More</button>
      <h1>Navigate through our Pages</h1>
      <p>Your gateway to discovering a wealth of valuable information about our kindergarten school, Feel free to explore and learn more about the enriching experiences that 
        await your child at our kindergarten school</p>
        </div>
        
        <div className='flex-container'>
        {cards.map((card,index) => {
            return(
                <div className='LF2-cards' key={index}>
                    <h2>{ card.title}</h2>
                    <img src={card.img}/>
                    <p>{card.desc}</p>
                    <div className='LF2-btn'>
                    <button className='button-navig'>{card.button}</button></div>
                </div>
            )
        })}
      </div>
    </>
  )
}

export default Navigate
