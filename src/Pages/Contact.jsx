
import { useState } from "react";

export const Contact = () => {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (event) => {
        event.preventDefault();

        // Demonstration only: no data is transmitted or stored.
        setSubmitted(true);
        event.target.reset();
    };

    return (
        <main className="about-page">
            <section className="about-hero">
                <p className="section-subtitle">WIR SIND FÜR DICH DA</p>
                <h1>KONTAKT</h1>
                <p>
                    Hast du Fragen zu Flames of Elder?
                    Sende uns eine Nachricht über das Kontaktformular.
                </p>
            </section>

            <section className="contact-section">
                <div className="contact-container">
                    <p className="section-subtitle">KONTAKTFORMULAR</p>
                    <h2>SCHREIB UNS</h2>

                    <form className="contact-form" onSubmit={handleSubmit}>
                        <div className="contact-field">
                            <label htmlFor="contact-name">Name</label>
                            <input
                                id="contact-name"
                                name="name"
                                type="text"
                                autoComplete="name"
                                required
                            />
                        </div>

                        <div className="contact-field">
                            <label htmlFor="contact-email">E-Mail-Adresse</label>
                            <input
                                id="contact-email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                            />
                        </div>

                        <div className="contact-field">
                            <label htmlFor="contact-subject">Betreff</label>
                            <input
                                id="contact-subject"
                                name="subject"
                                type="text"
                                required
                            />
                        </div>

                        <div className="contact-field">
                            <label htmlFor="contact-message">Nachricht</label>
                            <textarea
                                id="contact-message"
                                name="message"
                                rows="6"
                                required
                            />
                        </div>

                        <button type="submit" className="contact-submit">
                            Nachricht senden
                        </button>

                        <p className="contact-demo-note">
                            Hinweis: Dieses Kontaktformular ist Teil
                            eines Studienprojekts. Die eingegebenen
                            Daten werden nicht übermittelt oder gespeichert.
                        </p>

                        <p className="contact-success" role="status" aria-live="polite">
                            {submitted
                                ? "Vielen Dank! Deine Nachricht wurde im Rahmen der Demonstration erfolgreich verarbeitet. Es wurde keine Nachricht tatsächlich versendet."
                                : ""}
                        </p>
                    </form>
                </div>
            </section>
        </main>
    );
};
