import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// ── Contexts ──────────────────────────────────────────────
import { GlobalProvider } from "./context/GlobalContext";
import { CartProvider }   from "./context/CartContext";

// ── Utilities ─────────────────────────────────────────────
import ScrollToHash from "./components/ScrollToHASH/ScrollToHash";

// ── Layout ────────────────────────────────────────────────
import Header    from "./components/Header/Header";
import Footer    from "./components/Footer/Footer";
import StickyCTA from "./components/StickyCTA/StickyCTA";

// ── Pages ─────────────────────────────────────────────────
import Home                from "./pages/Home";
import ITDivision          from "./pages/ITDivision";
import GraphicsDivision    from "./pages/GraphicsDivision";
import RecruitmentDivision from "./pages/RecruitmentDivision";
import FashionDivision     from "./pages/FashionDivision";
import About               from "./pages/About";
import Contact             from "./pages/Contact";
import CartPage            from "./pages/CartPage";
import ProductPage         from "./pages/ProductPage";
import CollectionPage      from "./pages/CollectionPage";
import AdminLogin          from "./pages/AdminLogin";
import AdminPanel          from "./pages/AdminPanel";
import ShopCollection      from "./pages/ShopCollection";   // ✅ NEW

import "./App.css";

const App = () => {
  return (
    <GlobalProvider>
      <CartProvider>
        <ScrollToHash />
        <Header />

        <main className="page-content">
          <Routes>
            <Route path="/"                     element={<Home />} />
            <Route path="/it-division"          element={<ITDivision />} />
            <Route path="/graphics-division"    element={<GraphicsDivision />} />
            <Route path="/recruitment-division" element={<RecruitmentDivision />} />
            <Route path="/fashion-division"     element={<FashionDivision />} />
            <Route path="/about"                element={<About />} />
            <Route path="/contact"              element={<Contact />} />
            <Route path="/cart"                 element={<CartPage />} />
            <Route path="/product/:id"          element={<ProductPage />} />
            <Route path="/collection/:category" element={<CollectionPage />} />
            <Route path="/admin-login"          element={<AdminLogin />} />
            <Route path="/admin-panel"          element={<AdminPanel />} />
            <Route path="/our-collection"       element={<ShopCollection />} />  {/* ✅ NEW */}
            <Route path="*"                     element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <Footer />
        <StickyCTA />
      </CartProvider>
    </GlobalProvider>
  );
};

export default App;