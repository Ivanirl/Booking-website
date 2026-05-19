import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";

import DefaultLayout from "./components_oriflame/Layout";

import BookingPage from "./pages/BookingPage";
import Filler2 from "./pages/filler2";
import LandingPage from "./pages/LandingPage";

function App() {
  const location = useLocation();

  // Disable scroll restoration
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  // Scroll to top on route change AND on initial mount
  useEffect(() => {
    // Immediate scroll
    window.scrollTo(0, 0);

    // Also set both html and body scroll positions
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;

    // Force scroll after a small delay (for animations)
    const timeoutId = setTimeout(() => {
      window.scrollTo(0, 0);
    }, 0);

    return () => clearTimeout(timeoutId);
  }, [location.pathname]);

  return (
    <DefaultLayout>
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<LandingPage />}></Route>
        <Route path="/Bookings" element={<BookingPage />}></Route>
        <Route path="/filler2" element={<Filler2 />}></Route>
      </Routes>
    </DefaultLayout>
  );
}

export default App;
