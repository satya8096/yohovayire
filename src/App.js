import { Suspense, lazy } from "react";
import { Route, Routes } from "react-router-dom";
import "./App.css";

import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import CursorSparkle from "./Components/CursorSparkle";

// Lazy Loaded Pages
const Home = lazy(() => import("./Pages/Home/Home"));
const About = lazy(() => import("./Pages/About/About"));
const FeaturedEvent = lazy(() => import("./Pages/Events/Events"));
const Donation = lazy(() => import("./Pages/Donation/Donation"));
const Contact = lazy(() => import("./Pages/Contact/Contact"));
const DailyBibleVerses = lazy(() => import("./Pages/WordOfGod/WordOfGod"));

function App() {
  return (
    <>
      <Navbar />
      <CursorSparkle />
      <Suspense
        fallback={
          <div className="page-loader">
            <img
              src={require("./Assets/yehova-yire-ministries-logo_img.webp")}
              alt="Yehova Yire Ministries"
              className="loader-logo"
            />
            <p>Loading...</p>
          </div>
        }
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/events" element={<FeaturedEvent />} />
          <Route path="/donate" element={<Donation />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/word-of-god" element={<DailyBibleVerses />} />
        </Routes>
      </Suspense>
      <Footer />
    </>
  );
}

export default App;
