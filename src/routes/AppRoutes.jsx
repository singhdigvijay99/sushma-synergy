import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Home from "../pages/Home";
import ITDivision from "../pages/ITDivision";
import GraphicsDivision from "../pages/GraphicsDivision";
import RecruitmentDivision from "../pages/RecruitmentDivision";
import FashionDivision from "../pages/FashionDivision";
import About from "../pages/About";
import Contact from "../pages/Contact";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/it-division" element={<ITDivision />} />
      <Route path="/graphics-division" element={<GraphicsDivision />} />
      <Route path="/recruitment-division" element={<RecruitmentDivision />} />
      <Route path="/fashion-division" element={<FashionDivision />} />
      <Route path="/about" element={<About />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};

export default AppRoutes;
