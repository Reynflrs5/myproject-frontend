import { useEffect, useRef } from "react";
import { LuImage } from "react-icons/lu";

// Import 10 local images
import img1 from "../assets/img1.jpg";
import img2 from "../assets/img2.jpg";
import img3 from "../assets/img3.jpg";
import img4 from "../assets/img4.jpg";
import img5 from "../assets/img5.jpg";
import img6 from "../assets/img6.jpg";
import img7 from "../assets/img7.jpg";
import img8 from "../assets/img8.jpg";
import img9 from "../assets/img9.jpg";
import img10 from "../assets/img10.jpg";

import "../css/Gallery.css";

function Gallery() {
  const galleryRef = useRef(null);

  const images = [img1, img2, img3, img4, img5, img6, img7, img8, img9, img10];

  useEffect(() => {
    const gallery = galleryRef.current;
    if (!gallery) return;

    let scrollSpeed = 1; // adjust speed
    let scrollPosition = 0;

    const animateScroll = () => {
      scrollPosition += scrollSpeed;
      if (scrollPosition >= gallery.scrollWidth / 2) {
        scrollPosition = 0; // infinite loop
      }
      gallery.scrollLeft = scrollPosition;
      requestAnimationFrame(animateScroll);
    };

    requestAnimationFrame(animateScroll);
  }, []);

  return (
    <div className="card">
      <h3 className="section-title">
        <LuImage /> Gallery
      </h3>

      <div className="gallery" ref={galleryRef}>
        {images.map((img, i) => (
          <img key={i} src={img} alt={`Gallery ${i + 1}`} className="gallery-img" />
        ))}
        {/* duplicate images for smooth infinite scroll */}
        {images.map((img, i) => (
          <img key={`dup-${i}`} src={img} alt={`Gallery duplicate ${i + 1}`} className="gallery-img" />
        ))}
      </div>
    </div>
  );
}

export default Gallery;
