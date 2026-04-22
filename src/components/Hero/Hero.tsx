import HomeFilter from '../HomeFilter/HomeFilter';
import './Hero.css'
interface HeroProps{
  image:string;
  par:string;
  title:string;
  description:string;
}
const Hero =({ image,par,title , description}:HeroProps)=> {
  return (
   
    <div className='big-hero'>
     
      <div className='Hero-image'>
     <img src={image}/>
     </div>
     
     <div className='Hero-text'>
      
     <h6>
        {par}
        </h6>
      <h1>{title}</h1>
      <p>
      {description}
      </p>
  
      <div className='Homefilter'>
      <HomeFilter/></div>
      </div>
      </div>
      
      
   
    
  )
}
export default  Hero ;