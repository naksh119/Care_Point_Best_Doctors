import "./App.css";
import Header from "./Components/Header/Header";
import HeroSection from "./Components/Hero/HeroSection";
import FeatureSection from "./Components/FeatureSection/FeatureSection";
import WhyChooseUs from "./Components/WhyChooseUSSection/WhyChooseUs";
import AchivementSection from "./Components/AchivementSection/AchivementSection";
import GallerySection from "./Components/GallarySection/GallerySection";
import Service from "./Components/ServiceSection/Service";
import OurTeam from "./Components/OurTeamSection/OurTeam";
import Ctc from "./Components/CtcSection/Ctc";
import Footer from "./Components/Footer/Footer";
import { useEffect } from "react";
import axios from "axios";

function App() {

  useEffect(() => {
    console.log("website loaded")
  }, []);

  return (
    <>
      <div className="wrapper">
        <Header />
        <HeroSection />
        <FeatureSection />
        <WhyChooseUs />
        <AchivementSection />
        <Service />
        <GallerySection />
        <OurTeam />
        <Ctc />
        <Footer />
      </div>
    </>
  );
}

export default App;
