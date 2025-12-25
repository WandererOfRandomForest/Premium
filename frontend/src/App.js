import React, { useState } from "react";
import "./App.css";
import Preloader from "./components/Preloader";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Categories from "./components/Categories";
import StoreLocation from "./components/StoreLocation";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="App">
      {loading && <Preloader onLoadingComplete={() => setLoading(false)} />}
      {!loading && (
        <>
          <Navbar />
          <Hero />
          <About />
          <Categories />
          <StoreLocation />
          <Contact />
          <Footer />
        </>
      )}
    </div>
  );
}

export default App;
