import  { useState } from "react";
import './Gallery.css'

 interface Section {
    id: string;
    title: string;
    description: string;
    images: string[];
  }
   const sections: Section[] = [
    {
      id: "classrooms",
      title: "Classrooms",
      description: "Our well-equipped classrooms are designed to provide a nurturing and stimulating learning environment...",
      images: [
        "assets/img/Image (2).png",
        "assets/img/Image (3).png",
        "assets/img/Image (4).png",
        "assets/img/Image (5).png",
      ],
    },
    {
      id: "library",
      title: "Library",
      description: "Our hands-on science lab allows students to conduct experiments and explore scientific concepts in a fun and interactive way.",
      images: [
        "assets/img/Image (6).png",
        "assets/img/Image (7).png",
        "assets/img/Image (8).png",
        "assets/img/Image (9).png",
      ],
    },
    {
      id: "Science Lab",
      title: "Science Lab",
      description: "Our expansive library is a treasure trove of books, fostering a love for reading...",
      images: [
        "assets/img/Image (10).png",
        "assets/img/Image (11).png",
        "assets/img/Image (12).png",
        "assets/img/Image (13).png",
      ],
    },
    {
      id: "Computer Lab",
      title: "Computer Lab",
      description: "Equipped with age-appropriate technology, the computer lab enhances students' digital literacy and computational skills",
      images: [
        "assets/img/Image (14).png",
        "assets/img/Image (15).png",
        "assets/img/Image (16).png",
        "assets/img/Image (17).png",
      ],
    },
    {
      id: "Garden and Nature Area",
      title: "Garden and Nature Area",
      description: "Our garden and nature area offer an opportunity for children to connect with nature and learn about plants and the environment.",
      images: [
        "assets/img/Image (18).png",
        "assets/img/Image (19).png",
        "assets/img/Image (20).png",
        "assets/img/Image (21).png",
      ],
    },
    // المزيد من الأقسام ...
  ];
  // GallerySlider.tsx

 const Gallery = () => {
  const [activeSection, setActiveSection] = useState<Section>(sections[0]);
  const [startIndex, setStartIndex] = useState(0);

  const itemsPerView = window.innerWidth < 600 ? 1 : 4;

  const next = () => {
    if (startIndex + itemsPerView < activeSection.images.length) {
      setStartIndex(startIndex + 1);
    }
  };

  const prev = () => {
    if (startIndex > 0) {
      setStartIndex(startIndex - 1);
    }
  };

  return (
    <div className="gallery-container">
      <div className="gall-header">
        <button className="gall-label">Our Gallery</button>
        <h2>
        Our Rooms Gallery
        </h2>

        <p className="gall-description">
        Step into our Gallery and immerse yourself in a visual journey of cherished moments and unforgettable experiences at our kindergarten school.
        </p>
      </div>
      <div className="filter-buttons">/*button*/
        {sections.map((sec) => (
          <button
            key={sec.id}
            className={activeSection.id === sec.id ? "active" : ""}
            onClick={() => {
              setActiveSection(sec);
              setStartIndex(0);
            }}
          >
            {sec.title}
          </button>
        ))}
      </div>

      {/* Slider */}
      <div className="big">
      <div className="slider-wrapper">
        <button className="arrow prev" onClick={prev}><img src="assets/img/Icon (3).png"/></button>
        <div className="slider">
          {activeSection.images
            .slice(startIndex, startIndex + itemsPerView)
            .map((img, idx) => (
            <img key={idx} src={img} alt={`Slide ${idx}`} />))}
        </div>
        <button className="arrow next" onClick={next}> <img src="assets/img/Icon (13).png"/></button>
      </div>

      <div className="section-info">
        <h3>{activeSection.title}</h3>
        <p>{activeSection.description}</p>
      </div>
      </div>
    </div>
  );
};
export default Gallery;