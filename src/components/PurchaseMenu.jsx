export const PurchaseMenu = ({ closePurchase, selectedPlan, purchaseComplete, setPurchaseComplete }) => {
    return(
        <div
            className="purchase-overlay"
            onClick={closePurchase}
        >
            <div
                className="purchase-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="purchase-title"
                onClick={(event) => event.stopPropagation()}
            >
                {!purchaseComplete ? (
                    <>
                        <button
                            className="modal-close"
                            onClick={closePurchase}
                            aria-label="Fenster schließen"
                        >
                            ×
                        </button>

                        <p className="section-subtitle">FLAMES OF ELDER</p>

                        <h2 id="purchase-title">Bestellung bestätigen</h2>

                        <div className="purchase-details">
                            <span>Ausgewähltes Abonnement:</span>
                            <strong>{selectedPlan.name}</strong>

                            <span>Preis:</span>
                            <strong>
                                ${selectedPlan.price}
                                {selectedPlan.price !== "0" && " / Monat"}
                            </strong>
                        </div>

                        {selectedPlan.price !== "0" && (
                            <p className="purchase-note">
                                Das Abonnement verlängert sich automatisch
                                monatlich. Du kannst es jederzeit kündigen.
                            </p>
                        )}

                        <p className="purchase-disclaimer">
                            Dies ist eine Demonstration. Es wird keine
                            echte Zahlung durchgeführt.
                        </p>

                        <button
                            className="plan-button"
                            onClick={() => setPurchaseComplete(true)}
                        >
                            {selectedPlan.price === "0"
                                ? "Kostenlos starten"
                                : "Kauf bestätigen"}
                        </button>

                        <button
                            className="cancel-button"
                            onClick={closePurchase}
                        >
                            Abbrechen
                        </button>
                    </>
                ) : (
                    <>
                        <div className="success-icon">✓</div>

                        <h2 id="purchase-title">
                            Bestellung erfolgreich!
                        </h2>

                        <p className="purchase-note">
                            Dein Abonnement {selectedPlan.name} wurde
                            erfolgreich simuliert.
                        </p>

                        <p className="purchase-disclaimer">
                            Dies ist eine Testbestellung. Es wurde kein
                            Geld abgebucht und kein echtes Abonnement erstellt.
                        </p>

                        <button
                            className="plan-button"
                            onClick={closePurchase}
                        >
                            Schließen
                        </button>
                    </>
                )}
            </div>
        </div>
    )
}