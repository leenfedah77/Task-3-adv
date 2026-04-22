import  { useState } from "react";
import "./Frequently.css"

type frequently = {
  question: string;
  answer: string;
};

const data:frequently[] = [
  {
    question: "What are the school hours at Little Learners Academy?",
    answer:
      "Our school hours are from 8:00 AM to 3:00 PM, Monday to Friday. We also offer extended care options.",
  },
  {
    question: "How do you handle food allergies and dietary restrictions?",
    answer: "We carefully follow all dietary needs and allergies.",
  },
  {
    question: "Is there a uniform policy for students?",
    answer: "Yes, students are required to wear uniforms.",
  },
  {
    question: "What is the teacher-to-student ratio?",
    answer: "We maintain a low ratio for better learning.",
  },
  {
    question: "What extracurricular activities are available?",
    answer: "We offer sports, arts, and music programs.",
  },
  {
    question: "How do you handle discipline and behavior?",
    answer: "We focus on positive reinforcement.",
  },
];

const Frequently= () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="faq">
      <div className="faq-header">
        <button className="tag">Solutions For The Doubts</button>
        <h2>Frequently Asked Questions</h2>
        <p>
          Find all the essential information you need in our FAQ section,
          designed to address the most frequently asked questions.
        </p>
      </div>

      <div className="faq-container">
        {data.map((item, index) => (
          <div
            key={index}
            className={`faq-card ${openIndex === index ? "active" : ""}`}>
          
            <div className="faq-question" onClick={() => toggle(index)}>
              <h4>{item.question}</h4>
              <span>{openIndex === index ? "-" : "+"}</span>
            </div>

            {openIndex === index && (
              <div className="faq-answer">
                <p>{item.answer}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Frequently;