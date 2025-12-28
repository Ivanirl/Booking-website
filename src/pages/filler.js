import React, { useRef, useState, useEffect, lazy, Suspense } from "react";
import Display from "../components_oriflame/Display";
import NavBar from "../components_oriflame/navbar";
import { motion } from "framer-motion";

const LazyBookingForm = lazy(() => import("../components_oriflame/BookingForm"));

export default function Filler() {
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
          <div className="picTower">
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
      { rootMargin: "200px" }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div ref={ref} style={{ minHeight: 120 }}>
      {visible ? (
        <Suspense fallback={<div className="date-placeholder">Loading booking form...</div>}>
          <LazyBookingForm />
        </Suspense>
      ) : (
        <div className="date-placeholder">Loading booking form...</div>
      )}
    </div>
  );
}
