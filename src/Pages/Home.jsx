import { plans } from "assets/PlanCardsInfo";
import { PlanCard } from "components/PlanCard";
import { useState } from "react";
import video from "assets/A_fantasy_environment_custom_map_in_Unreal_Engine_5.mp4";
import { PurchaseMenu } from "components/PurchaseMenu";

export const Home = () => {
    const [selectedPlan, setSelectedPlan] = useState(null);
    const [purchaseComplete, setPurchaseComplete] = useState(false);

    function handlePurchase(plan) {
        setSelectedPlan(plan);
        setPurchaseComplete(false);
    }

    function closePurchase() {
        setSelectedPlan(null);
        setPurchaseComplete(false);
    }

    return (
        <main>
            <section className="hero" id="home">
                <div className="hero-content">
                    <p className="hero-subtitle">EINE WELT VOLLER LEGENDEN</p>

                    <h1>
                        FLAMES
                        <br />
                        <span>OF ELDER</span>
                    </h1>

                    <div className="hero-divider"></div>

                    <p className="hero-description">
                        Entdecke uralte Königreiche, erkunde vergessene Länder und erschaffe deine eigene Legende in einer Welt voller Magie und Abenteuer.
                    </p>

                    <a href="#subscriptions" className="hero-button">
                        ENTDECKE DIE WELT
                    </a>
                </div>

                <div className="hero-scroll">
                    ENTDECKE DEIN SCHICKSAL
                </div>
            </section>

            <section className="about-section" id="about">
                <p className="section-subtitle">DEIN ABENTEUER BEGINNT</p>
                <h2>EINE WELT VOLLER GEHEIMNISSE</h2>

                <p className="about-description">
                    Flames of Elder ist ein Fantasy-MMORPG, in dem jede Reise ihre eigene Geschichte erzählt. Erkunde riesige Landschaften, kämpfe gegen legendäre Kreaturen, erfülle Quests und erschaffe unvergessliche Erinnerungen mit anderen Abenteurern.
                </p>
            </section>
            <section className="video-section" aria-labelledby="world-video-title">
                <p className="section-subtitle">EIN BLICK IN DIE WELT</p>
                <h2 id="world-video-title">DIE WELT VON FLAMES OF ELDER</h2>

                <figure className="video-container">
                    <video controls preload="metadata" playsInline>
                        <source src={video} type="video/mp4" />
                        Dein Browser unterstützt dieses Videoformat nicht.
                    </video>

                    <figcaption className="media-attribution">
                        Video: „A fantasy environment custom map in Unreal Engine 5“
                        von Infinite Forges, veröffentlicht auf{" "}
                        <a
                            href="https://commons.wikimedia.org/wiki/File:A_fantasy_environment_custom_map_in_Unreal_Engine_5.webm"
                            target="_blank"
                            rel="noreferrer"
                        >
                            Wikimedia Commons
                        </a>
                        , lizenziert unter{" "}
                        <a
                            href="https://creativecommons.org/licenses/by/3.0/"
                            target="_blank"
                            rel="license noreferrer"
                        >
                            CC BY 3.0
                        </a>.
                        Das Video wurde für die Einbindung in dieses Projekt
                        von WebM in MP4 konvertiert.
                    </figcaption>
                </figure>
            </section>

            <section className="subscriptions-section" id="subscriptions">
                <p className="section-subtitle">WÄHLE DEINEN WEG</p>
                <h2>DEIN ABENTEUER. DEINE ENTSCHEIDUNG</h2>

                <p className="subscriptions-description">
                    Wähle das Abonnement, das am besten zu deinem Abenteuer passt.
                </p>

                <div className="plans-container">
                    {plans.map((plan) => (
                        <PlanCard key={plan.name} {...plan} onSelect={handlePurchase} />
                    ))}
                </div>

                <p className="subscription-note">
                    Kostenpflichtige Abonnements verlängern sich automatisch jeden Monat. Jederzeit kündbar.
                </p>
            </section>
            {/* Wenn ein plan gewaelt ist */}
            {selectedPlan && <PurchaseMenu closePurchase={closePurchase} selectedPlan={selectedPlan} purchaseComplete={purchaseComplete} setPurchaseComplete={setPurchaseComplete}/>}
        </main>
    );

}