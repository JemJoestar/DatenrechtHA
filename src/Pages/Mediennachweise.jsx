export const Mediennachweise = () => {
    return (
        <main className="about-page">
            <section className="about-hero">
                <p className="section-subtitle">TRANSPARENZ UND URHEBERRECHT</p>
                <h1>MEDIENNACHWEISE</h1>
                <p>
                    Auf dieser Seite dokumentieren wir die Herkunft,
                    Urheber und Nutzungsbedingungen der Medien,
                    die auf unserer Website verwendet werden.
                </p>
            </section>

            <section className="brand-section">
                <p className="section-subtitle">UNSERE MEDIEN</p>
                <h2>QUELLEN UND LIZENZEN</h2>

                <div className="brand-grid">


                    <article className="brand-card">
                        <span className="brand-number">01</span>
                        <h3>Bildmarke</h3>

                        <p>
                            <strong>Datei:</strong> bildmarke.png
                        </p>

                        <p>
                            <strong>Gestaltung:</strong> Eigenständiger Entwurf,
                            erstellt mit Adobe Express.
                        </p>

                        <p>
                            Das Logo wurde aus geometrischen Grundformen
                            zusammengesetzt: Ein Kreis bildet die Grundlage,
                            während Dreiecke die Flammenform erzeugen.
                            Ein Stern in der Mitte symbolisiert die Magie
                            der Spielwelt.
                        </p>

                        <p>
                            <strong>Verwendete Software:</strong> Adobe Express.
                            Die verwendeten Formen stammen aus den
                            Gestaltungsmöglichkeiten der Plattform.
                        </p>

                        <p>
                            <strong>Nutzungsrechte:</strong> Für die eigene
                            Gestaltung gelten die Adobe-Nutzungsbedingungen
                            sowie die jeweiligen Bedingungen für verwendete
                            Adobe-Elemente.
                        </p>

                        <a
                            href="https://www.adobe.com/legal/terms.html"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Adobe – Allgemeine Nutzungsbedingungen
                        </a>
                    </article>



                    <article className="brand-card">
                        <span className="brand-number">02</span>
                        <h3>Hörmarke</h3>
                        <p>
                            <strong>Datei:</strong> Sound.wav
                        </p>
                        <p>
                            <strong>Komposition:</strong> Eigene Melodie,
                            selbst eingespielt und aufgenommen mit dem virtuellen
                            Instrument „Dark Organ“ in BandLab.
                        </p>
                        <p>
                            <strong>Urheber:</strong> Eigene musikalische Gestaltung.
                        </p>
                        <p>
                            Die Nutzung des virtuellen Instruments erfolgt im Rahmen
                            der BandLab-Nutzungsbedingungen.
                        </p>
                        <a
                            href="https://bandlabtechnologies.com/policies/bandlab-terms-of-use/"
                            target="_blank"
                            rel="noreferrer"
                        >
                            BandLab – Terms of Use
                        </a>
                        <br />
                        <a
                            href="https://help.bandlab.com/hc/en-us/articles/46380376077593-Using-BandLab-Virtual-Instruments"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Informationen zu virtuellen Instrumenten
                        </a>
                    </article>

                    <article className="brand-card">
                        <span className="brand-number">03</span>
                        <h3>Video</h3>
                        <p>
                            <strong>Titel:</strong> A fantasy environment
                            custom map in Unreal Engine 5
                        </p>
                        <p>
                            <strong>Urheber:</strong> Infinite Forges
                        </p>
                        <p>
                            <strong>Lizenz:</strong> Creative Commons
                            Attribution 3.0 Unported (CC BY 3.0).
                        </p>
                        <p>
                            Das Video wurde für die Website von WebM
                            in MP4 konvertiert.
                        </p>
                        <a
                            href="https://commons.wikimedia.org/wiki/File:A_fantasy_environment_custom_map_in_Unreal_Engine_5.webm"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Originalquelle auf Wikimedia Commons
                        </a>
                        <br />
                        <a
                            href="https://creativecommons.org/licenses/by/3.0/"
                            target="_blank"
                            rel="license noreferrer"
                        >
                            Lizenzbedingungen CC BY 3.0
                        </a>
                    </article>

                    <article className="brand-card">
                        <span className="brand-number">04</span>
                        <h3>Schriftart Cinzel</h3>
                        <p>
                            <strong>Designer:</strong> Natanael Gama
                        </p>
                        <p>
                            <strong>Quelle:</strong> Google Fonts
                        </p>
                        <p>
                            <strong>Lizenz:</strong> SIL Open Font
                            License 1.1.
                        </p>
                        <p>
                            <strong>Verwendung:</strong> Überschriften
                            und hervorgehobene Texte.
                        </p>
                        <a
                            href="https://github.com/google/fonts/tree/main/ofl/cinzel"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Schriftart und Lizenz
                        </a>
                    </article>

                    <article className="brand-card">
                        <span className="brand-number">05</span>
                        <h3>Schriftart Inter</h3>
                        <p>
                            <strong>Designer:</strong> Rasmus Andersson
                        </p>
                        <p>
                            <strong>Quelle:</strong> Google Fonts
                        </p>
                        <p>
                            <strong>Lizenz:</strong> SIL Open Font
                            License 1.1.
                        </p>
                        <p>
                            <strong>Verwendung:</strong> Fließtexte,
                            Navigation und allgemeine Benutzeroberfläche.
                        </p>
                        <a
                            href="https://github.com/google/fonts/tree/main/ofl/inter"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Schriftart und Lizenz
                        </a>
                    </article>

                </div>
            </section>
        </main>
    );
};
