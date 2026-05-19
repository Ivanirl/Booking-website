import { useState } from "react";
import { motion } from "framer-motion";
import useInView from "../hooks/useInView";
import head from "../Resources/Jor-DSC00689-Edit.jpg";

export default function ImageGrid() {
  const images = [
    { id: 1, src: head, alt: "Gallery image 1" },
    { id: 2, src: head, alt: "Gallery image 2" },
    { id: 3, src: head, alt: "Gallery image 3" },
    { id: 4, src: head, alt: "Gallery image 4" },
    { id: 5, src: head, alt: "Gallery image 5" },
    { id: 6, src: head, alt: "Gallery image 6" },
    { id: 7, src: head, alt: "Gallery image 7" },
    { id: 8, src: head, alt: "Gallery image 8" },
  ];

  const [sectionRef, inView] = useInView({ threshold: 0.1 });

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.96 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.4, ease: "easeOut" },
    },
  };

  const floatingImages = images.slice(0, 2);
  const remainingImages = images.slice(2);

  const ImageItem = ({ image, floating }) => {
    const [loaded, setLoaded] = useState(false);

    return (
      <motion.div
        className={floating ? "floating-image-item" : "image-grid-item"}
        variants={itemVariants}
      >
        <div className="image-placeholder">
          <img
            src={image.src}
            alt={image.alt}
            loading="lazy"
            className={`lazy-image ${loaded ? 'loaded' : ''}`}
            style={{ 
              opacity: loaded ? 1 : 0
            }}
            onLoad={() => setLoaded(true)}
          />
        </div>
      </motion.div>
    );
  };

  return (
    <>
      {/* Floating images */}
      <div ref={sectionRef} className="floating-images-container">
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
          className="floating-grid"
        >
          {floatingImages.map((img) => (
            <ImageItem key={img.id} image={img} floating />
          ))}
        </motion.div>
      </div>

      {/* Main grid */}
      <section className="wnsection image-grid-section">
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
          className="image-grid-container"
        >
          {remainingImages.map((img) => (
            <ImageItem key={img.id} image={img} />
          ))}
        </motion.div>
      </section>
    </>
  );
}