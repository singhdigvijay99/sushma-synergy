import HeroSlider from "../components/HeroSlider/HeroSlider";
import WhatWeSolve from "../components/WhatWeSolve/WhatWeSolve";
import DivisionCards from "../components/DivisionCards/DivisionCards";
import HowWeWork from "../components/HowWeWork/HowWeWork";
import IndustryCarousel from "../components/IndustryCarousel/IndustryCarousel";
import WhyChooseUs from "../components/WhyChooseUs/WhyChooseUs";

export default function Home() {
  return (
    <main className="home-page">
      {/* 01. Company positioning */}
      <HeroSlider />

      {/* 02. Business requirements we handle */}
      <WhatWeSolve />

      {/* 03. Four business divisions */}
      <DivisionCards />

      {/* 04. Our execution approach */}
      <HowWeWork />

      {/* 05. Business environments */}
      <IndustryCarousel />

      {/* 06. Why SushMa Synergy */}
      <WhyChooseUs />
    </main>
  );
}