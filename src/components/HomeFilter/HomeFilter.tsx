import './HomeFilter.css'

const HomeFilter=() => {
    const cards =[
        {
        icon:"/assets/img/Number (1).png",
        desc:"Students Passed Out"
    },
    {
        icon:"/assets/img/Number (2).png",
       desc:"Awards & Recognitions"
    },
    {
        icon:"/assets/img/Number (3).png",
        desc:"Experience Educators"
    },


    ]
  return (
   
      
      <div className='filter'>
        {cards.map((card,index) => {
            return(
                <div className='Hero-cards' key={index}>
                    <img src={card.icon} alt=''/>
                    <p>{card.desc}</p>
                </div>
            )
        })}
      </div>
   
    )
}


export default HomeFilter
