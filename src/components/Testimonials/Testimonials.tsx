import React from "react";

export interface Testimonial {
  id: number;
  name: string;
  text: string;
  rating: number;
  img:string;
  icon:string;
}

export const testimonialsData: Testimonial[] = [
  {
    id: 1,
    img:"assets/img/Icon.png",
    icon:"assets/img/Shape.png",
    name: "Jennifer B",
    text: "Little Learners Academy has been a second home for my child. The caring staff and engaging programs have made her excited to go to school every day!",
    rating: 5,
  },
  {
    id: 2,
    img:"assets/img/Icon (2).png",
    icon:"assets/img/Container.png",
    name: "David K",
    text: "ChoosingLittle Learners Academy for my daughter was the best decision. She has thrived in their nurturing environment.",
    rating: 5,
  },
  {
    id: 3,
    img:"assets/img/Icon (2).png",
    icon:"assets/img/Container.png",
    name: "Emily L",
    text: "My son's social and academic growth has been remarkable since joining. I'm grateful for the dedicated teachers.",
    rating: 5,
  },
  {
    id: 4,
     img:"assets/img/Icon (2).png",
     icon:"assets/img/Container.png",
    name: "Sarah M",
    text: "Amazing place! My child loves it so much.",
    rating: 4,
  },
];

interface CardProps {
  item: Testimonial;
}

export const TestimonialCard: React.FC<CardProps> = ({ item }) => {
  return (
    <div className="testi-card">
      <div className="avatar" ><img src={item.img}/></div>
      <h3>{item.name}</h3>

      <div className="stars">
        
        <img src={item.icon}/>
      </div>

      <p>{item.text}</p>
    </div>
  );
};