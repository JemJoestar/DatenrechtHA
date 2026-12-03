import logo from "assets/bildmarke.png"
import audio from "assets/Sound.wav";


export const About = () => {
    return (
        <main className="about-page">

            <section className="about-hero">
                <p className="section-subtitle">ÜBER ELDER STUDIOS</p>
                <h1>WIR ERSCHAFFEN LEGENDEN</h1>
                <p>
                    Hinter jeder großen Welt steht eine Vision.
                    Unsere Vision ist es, unvergessliche Abenteuer
                    zu erschaffen.
                </p>
            </section>
            <section className="company-section">
                <div className="company-content">
                    <p className="section-subtitle">UNSERE GESCHICHTE</p>
                    <h2>ELDER STUDIOS</h2>

                    <p>
                        Elder Studios ist ein unabhängiges,
                        fiktives Spieleentwicklungsunternehmen mit
                        Sitz in Wien, Österreich.
                    </p>

                    <p>
                        Unser Ziel ist die Entwicklung einzigartiger
                        Fantasy-Welten, in denen Spieler ihre eigenen
                        Geschichten erleben und gemeinsam Abenteuer
                        bestreiten können.
                    </p>

                    <p>
                        Unser Hauptprojekt ist Flames of Elder,
                        ein Fantasy-MMORPG voller Magie, alter
                        Königreiche und unerforschter Gebiete.
                    </p>

                    <div className="company-facts">
                        <div>
                            <strong>Wien</strong>
                            <span>Österreich</span>
                        </div>

                        <div>
                            <strong>12</strong>
                            <span>Mitarbeiter (fiktiv)</span>
                        </div>

                        <div>
                            <strong>MMORPG</strong>
                            <span>Unser Hauptprodukt</span>
                        </div>
                    </div>
                </div>
            </section>

            <section className="brand-section">
                <p className="section-subtitle">UNSERE IDENTITÄT</p>
                <h2>DIE MARKEN VON FLAMES OF ELDER</h2>

                <p className="brand-intro">
                    Unsere Marke besteht aus verschiedenen
                    Kennzeichen, die Flames of Elder eindeutig
                    erkennbar machen.
                </p>

                <div className="brand-grid">

                    <article className="brand-card">
                        <span className="brand-number">01</span>
                        <h3>Wortmarke</h3>

                        <div className="wordmark-display">
                            FLAMES
                            <span>OF ELDER</span>
                        </div>

                        <p>
                            Die Wortmarke besteht aus dem Namen
                            „Flames of Elder“. Sie steht für unsere
                            Spielwelt und bildet die Grundlage
                            unserer Markenidentität.
                        </p>
                    </article>

                    <article className="brand-card">
                        <span className="brand-number">02</span>
                        <h3>Bildmarke</h3>

                        <div className="brand-symbol">
                            <img src={logo} alt="Blaues Flammen mit einem hellblauen stern in der Mitte" />
                        </div>

                        <p>
                            Die Bildmarke zeigt eine stilisierte magische Flamme. Sie symbolisiert die Energie, Magie und Abenteuer unserer Spielwelt.
                        </p>
                    </article>

                    <article className="brand-card">
                        <span className="brand-number">03</span>
                        <h3>Hörmarke</h3>

                        <audio
                            className="soundmark-audio"
                            controls
                            preload="metadata"
                            aria-label="Hörmarke Elder's Call abspielen"
                        >
                            <source src={audio} type="audio/wav" />
                            Dein Browser unterstützt das Audioformat nicht.
                        </audio>

                        <p>
                            Unsere Hörmarke ist eine eigens komponierte Klangsequenz. Sie dient als akustisches Erkennungszeichen von Flames of Elder und ergänzt unsere visuelle Markenidentität.
                        </p>
                    </article>

                </div>
            </section>

            <section className="nice-section">
                <p className="section-subtitle">MARKENSCHUTZ</p>
                <h2>NIZZA-KLASSEN</h2>

                <p className="nice-intro">
                    Die Waren und Dienstleistungen von Flames of Elder werden den folgenden Nizza-Klassen zugeordnet.
                </p>

                <div className="nice-grid">
                    <article className="nice-card">
                        <span>KLASSE 09</span>
                        <h3>Software</h3>
                        <p>
                            Herunterladbare Computerspielsoftware und digitale Spielprogramme.
                        </p>
                    </article>

                    <article className="nice-card">
                        <span>KLASSE 41</span>
                        <h3>Unterhaltung</h3>
                        <p>
                            Online-Spieledienste und Unterhaltung durch Multiplayer-Computerspiele.
                        </p>
                    </article>

                    <article className="nice-card">
                        <span>KLASSE 42</span>
                        <h3>Technologie</h3>
                        <p>
                            Softwareentwicklung und technische Dienstleistungen im Bereich der Computersoftware.
                        </p>
                    </article>
                </div>
            </section>
        </main>
    );
}