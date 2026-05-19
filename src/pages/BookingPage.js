import React, { useRef, useState, useEffect, lazy, Suspense } from "react";
import Display from "../components_oriflame/Display";
import NavBar from "../components_oriflame/navbar";
import { motion } from "framer-motion";
import backgroundImage from "../Resources/Jor-DSC00689-Edit.jpg";

const LazyBookingForm = lazy(
  () => import("../components_oriflame/BookingForm"),
);

export default function BookingPage() {
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    // Preload the background image
    const img = new Image();
    img.src = backgroundImage;
    img.onload = () => setImageLoaded(true);

    // If already cached, set immediately
    if (img.complete) {
      setImageLoaded(true);
    }
  }, []);

  return (
    <div>
      <NavBar />
      <div className="ohio">
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.7, ease: [0.6, -0.05, 0.01, 0.99] }}
          className="oho"
        >
          <div
            className="picTower"
            style={{
              backgroundColor: "#8d9ba8",
              backgroundImage: imageLoaded ? `url(${backgroundImage})` : "none",
              transition: "background-image 0.3s ease",
            }}
          >
            <div className="textBox">
              <h1>Book a call</h1>
              <span>
                Fill in your information and choose a date for<br></br> the call
                and we'll get back to you on the chosen<br></br> date.
              </span>
            </div>
          </div>
          <div className="header">
            <BookingFormLoader />
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function BookingFormLoader() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            obs.disconnect();
          }
        });
      },
      { rootMargin: "200px" },
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} style={{ minHeight: 120 }}>
      {visible ? (
        <Suspense
          fallback={
            <div
              style={{
                padding: "3em 2em",
                textAlign: "center",
                color: "#666",
                fontSize: "1.1em",
              }}
            >
              Loading booking form...
            </div>
          }
        >
          <LazyBookingForm />
        </Suspense>
      ) : (
        <div
          style={{
            padding: "3em 2em",
            textAlign: "center",
            color: "#666",
            fontSize: "1.1em",
          }}
        >
          Loading booking form...
        </div>
      )}
    </div>
  );
}
