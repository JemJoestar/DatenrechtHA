import { Home } from "Pages/Home";
import { NavBar } from "./NavBar";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Shop } from "Pages/Shop";
import { Mediennachweise } from "Pages/Mediennachweise";
import { Datenschutz } from "Pages/Datenschutz";
import { Contact } from "Pages/Contact";
import { Impressum } from "Pages/Impressum";


import "../index.css";
import { About } from "Pages/About";
import { License } from "Pages/License";

export const App = () => {
  return (
    <BrowserRouter>
      <NavBar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/about" element={<About />} />
        <Route path="/license" element={<License />} />
        <Route path="/mediennachweise" element={<Mediennachweise />} />
        <Route path="/datenschutz" element={<Datenschutz />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/impressum" element={<Impressum />} />
      </Routes>

      <footer className="footer">
        <div className="footer-logo">FLAMES OF ELDER</div>

        <p>© 2026 Elder Studios. Alle Rechte vorbehalten.</p>

        <div className="footer-links">
          <a href="/#about">Über uns</a>
          <a href="/shop">Shop</a>
          <a href="/mediennachweise">Mediennachweise</a>
          <a href="/license">Lizenzbedingungen</a>
          <a href="/datenschutz">Datenschutz</a>
          <a href="/contact">Kontact</a>
          <a href="/impressum">Impressum</a>

          <a href="/#home">Nach oben</a>
        </div>
      </footer>
    </BrowserRouter>
  );
};
