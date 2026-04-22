import Gallery from "../components/Gallery/Gallery"
import Special from "../components/Special/Special"
import Student from "../components/Student/Student"
import Text from "../components/Text/Text"
const Academics=()=> {
  return (
    <>
     
      <Text img="public\assets\img\Design.png"
      btn="Academics"
      title="Nurturing Young Minds for Success"
      desc="Welcome to our Academics page, where we take pride in providing a comprehensive and stimulating educational experience for your child. Our kindergarten school's academic program is thoughtfully designed to foster a love for learning while building a strong foundation of essential skills and knowledge. From language arts and mathematics to science and social studies, our curriculum is carefully crafted to spark curiosity and encourage active exploration."
      />
      <Special/>
      <Student/>
      <Gallery/>
    </>
  )
}

export default Academics
