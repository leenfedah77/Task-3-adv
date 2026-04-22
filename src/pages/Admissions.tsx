import Text from "../components/Text/Text"
import Admission from "../components/Admission/Admission"
import Table from "../components/Table/Table"
const Admissions=()=> {
  return (
    <div>
       <Text img="public\assets\img\Design.png"
      btn="Admission"
      title="Join Our Family of Young Learners"
      desc="At Little Learners Academy, we welcome you to embark on an exciting educational journey for your child. Our admission process is designed to be transparent, straightforward, and inclusive. Here's a step-by-step guide to joining our school"
      />
      <Admission/>
      <Table/>
    </div>
  )
}

export default Admissions
