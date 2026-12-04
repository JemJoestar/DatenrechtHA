import { Link } from "react-router";


export const NavBar = () => {
    return (
        <header className="navbar">
            <Link to="/DatenrechtHA/" className="logo" aria-label="Flames of Elder – Startseite">
                FLAMES <span>OF ELDER</span>
            </Link>

            <nav className="nav-links" aria-label="Hauptnavigation">
                <Link to="/DatenrechtHA/">Startseite</Link>
                <Link to="/DatenrechtHA/about">Über uns</Link>
                <Link to="/DatenrechtHA/shop">Shop</Link>
            </nav>

            <Link to="/DatenrechtHA/shop" className="nav-button">
                Abenteuer beginnen
            </Link>
        </header>
    );
}