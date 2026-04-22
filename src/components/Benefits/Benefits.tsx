
import './Benefits.css'
const Benefits=() => {
  const cards =[
    
    {
      img:"assets/img/Icon (23).png",title:"Holistic Learning Approach",desc:"Our curriculum focuses on nurturing cognitive, social, emotional, and physical development, ensuring a well-rounded education."
    },
    {
      img:"assets/img/Icon (23).png",title:"Experienced Educators",desc:"Our passionate and qualified teachers create a supportive and stimulating learning environment."
    },
    {
      img:"assets/img/Icon (23).png",title:"Nurturing Environment",desc:"We prioritize safety and provide a warm and caring atmosphere for every child."
    },
    
    {
      img:"assets/img/Icon (23).png",title:"Play-Based Learning",desc:"We believe in the power of play to foster creativity, problem-solving skills, and imagination"
    },
    {
      img:"assets/img/Icon (23).png",title:"Individualized Attention",desc:"Our small class sizes enable personalized attention, catering to each child's unique needs."
    },
    {
      img:"assets/img/Icon (23).png",title:"Parent Involvement",desc:"We foster a strong parent-school partnership to ensure seamless communication and collaboration."
    } 
  ]
  return (
    <>
    <div className='benfits'>
    <div className='LF-p'>
        <button className="button2">Children Deserve Bright Future</button>
        <h1>Our Benefits</h1>
        <p>With a dedicated team of experienced educators, state-of-the-art facilities, and a comprehensive curriculum, 
            we aim to lay a strong foundation for your child's future.</p>
            </div>

    <div>
    <div className='LF-filter'>
        {cards.map((card,index) => {
            return(
                <div className='LF-cards' key={index}>
                  
                            <img className='LF-img' src={card.img} alt=''/>
                          
                    <div className='location3'>
                    <h2>{card.title}</h2>
                    <p>{card.desc}</p>
                    </div>
                </div>
            )
        })}
      </div>
    </div>
      </div>    
     </>   
       )
   } 
  
        
    

export default Benefits