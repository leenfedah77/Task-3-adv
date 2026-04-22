  import './Admission.css'
 interface AdmissionStep {
    id: number;
    title: string;
    description: string;
  }
  
   const admissionData: AdmissionStep[] = [
    {
      id: 1,
      title: "Inquiry",
      description: "Submit an inquiry form through our website or contact our admissions office to express your interest in Little Learners Academy.",
    },
    {
      id: 2,
      title: "School Tour",
      description: "Schedule a personalized school tour to explore our campus, meet our staff, and gain insights into our nurturing learning environment.",
    },
    {
      id: 3,
      title: "Application Form",
      description: "Complete the application form and provide the required documents, including your child's birth certificate, medical records, and any previous academic records if applicable.",
    },
    {
      id: 4,
      title: "Parent Interview",
      description: "You may attend an engagement with a meeting with our admissions team along with to discuss your child's needs and answer any questions, followed by a parent-teacher discussion.",
    },
    {
      id: 5,
      title: "Student Assessment",
      description: "For all first-time students, a student assessment may be conducted to evaluate their academic abilities and learning readiness.",
    },
    {
      id: 6,
      title: "Acceptance",
      description: "Once the admission process is complete, you will receive an official acceptance letter from Little Learners Academy.",
    },
  ];
  
import "./Admission.css";

const Admission = () => {
  return (
    <div className="admission-section">
      <h2>Admission Process</h2>
      <p>
        Embark on a remarkable educational journey with us! Our Admission and
        Enrollment process is the gateway to providing your child with an
        exceptional learning experience at our kindergarten school.
      </p>

      <div className="admission-cards">
        {admissionData.map((step) => (
          <div key={step.id} className="admission-card">
            <div className="card-number">{step.id.toString().padStart(2, "0")}</div>
            <div className='adm-text'>
            <h3>{step.title}</h3>
            <p>{step.description}</p></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Admission;