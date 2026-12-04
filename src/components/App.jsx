import { Home } from "Pages/Home";
import { NavBar } from "./NavBar";
import { BrowserRouter, Link, Route, Routes } from "react-router-dom";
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
        <Route path="/DatenrechtHA" element={<Home />} />
        <Route path="/DatenrechtHA/shop" element={<Shop />} />
        <Route path="/DatenrechtHA/about" element={<About />} />
        <Route path="/DatenrechtHA/license" element={<License />} />
        <Route path="/DatenrechtHA/mediennachweise" element={<Mediennachweise />} />
        <Route path="/DatenrechtHA/datenschutz" element={<Datenschutz />} />
        <Route path="/DatenrechtHA/contact" element={<Contact />} />
        <Route path="/DatenrechtHA/impressum" element={<Impressum />} />
      </Routes>

      <footer className="footer">
        <div className="footer-logo">FLAMES OF ELDER</div>

        <p>© 2026 Elder Studios. Alle Rechte vorbehalten.</p>

        <nav className="footer-links">
          <Link to="/DatenrechtHA/about">Über uns</Link>
          <Link to="/DatenrechtHA/shop">Shop</Link>
          <Link to="/DatenrechtHA/mediennachweise">Mediennachweise</Link>
          <Link to="/DatenrechtHA/license">Lizenzbedingungen</Link>
          <Link to="/DatenrechtHA/datenschutz">Datenschutz</Link>
          <Link to="/DatenrechtHA/contact">Kontact</Link>
          <Link to="/DatenrechtHA/impressum">Impressum</Link>
        </nav>
      </footer>
    </BrowserRouter>
  );
};
