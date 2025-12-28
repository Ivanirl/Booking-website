import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import useInView from "../hooks/useInView";
import head from "../Resources/Jor-DSC00689-Edit.jpg";

export default function ImageGrid() {
  const [images] = useState([
    { id: 1, src: head, alt: "Gallery image" },
    { id: 2, src: head, alt: "Gallery image" },
    { id: 3, src: head, alt: "Gallery image" },
    { id: 4, src: head, alt: "Gallery image" },
    { id: 5, src: head, alt: "Gallery image" },
    { id: 6, src: head, alt: "Gallery image" },
    { id: 7, src: head, alt: "Gallery image" },
    { id: 8, src: head, alt: "Gallery image" },
  ]);

  const imageRefs = useRef({});
  const [loadedImages, setLoadedImages] = useState(new Set());

  // Optional: only animate when section enters view
  const [sectionRef, inView] = useInView({ threshold: 0.1 });

  /* ===========================
     Lazy Image IntersectionObserver
     =========================== */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const img = entry.target;
          const src = img.dataset.src;
          const id = img.dataset.id;

          if (!src) return;

          img.src = src;
          img.decoding = "async";

          img.onload = () => {
            setLoadedImages((prev) => new Set(prev).add(id));
          };

          observer.unobserve(img);
        });
      },
      {
        rootMargin: "150px",
        threshold: 0.01,
      }
    );

    Object.values(imageRefs.current).forEach((img) => {
      if (img) observer.observe(img);
    });

    return () => observer.disconnect();
  }, []);

  /* ===========================
     Animations
     =========================== */
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.4, ease: "easeOut" },
    },
  };

  const floatingImages = images.slice(0, 2);
  const remainingImages = images.slice(2);

  const placeholder =
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='18'%3E%3Crect width='100%25' height='100%25' fill='%23e6e6e6'/%3E%3C/svg%3E";

  const ImageItem = ({ image, floating }) => (
    <motion.div
      className={floating ? "floating-image-item" : "image-grid-item"}
      variants={itemVariants}
    >
      <div className="image-placeholder">
        <img
          ref={(el) => {
            if (el) imageRefs.current[image.id] = el;
          }}
          src={placeholder}
          data-src={image.src}
          data-id={image.id}
          alt={image.alt}
          className={`lazy-image ${
            loadedImages.has(String(image.id)) ? "loaded" : ""
          }`}
        />
      </div>
    </motion.div>
  );

  return (
    <>
      {/* Floating Images */}
      <div ref={sectionRef} className="floating-images-container">
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
          className="floating-grid"
        >
          {floatingImages.map((image) => (
            <ImageItem key={image.id} image={image} floating />
          ))}
        </motion.div>
      </div>

      {/* Grid Images */}
      <section className="wnsection image-grid-section">
        <motion.div
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={containerVariants}
          className="image-grid-container"
        >
          {remainingImages.map((image) => (
            <ImageItem key={image.id} image={image} />
          ))}
        </motion.div>
      </section>
    </>
  );
}
