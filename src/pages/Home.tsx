import Benefits from "../components/Benefits/Benefits"
import Frequently from "../components/Frequently/Frequently"
import Hero from "../components/Hero/Hero"
import TestimonialsSlider from "../components/TestimonialSlider/TestimonialSlider"
import Navigate from "../components/Navigate/Navigate"

const Home=()=> {
  return (
    <>
     <Hero
       image="assets/img/Image Container.png"
       par="Welcome to Little Learners Academy"
       title="Where Young Minds Blossom and Dreams Take Flight. " 
        description="Our kinder garden school provides a nurturing and stimulating environment, fostering a love for learning that lasts a lifetime. Join us as we embark on an exciting educational journey together!"
       />
       
       <Benefits/>
       <TestimonialsSlider/>
       <Frequently/>
       <Navigate/>
   
    </>
  )
}

export default Home
