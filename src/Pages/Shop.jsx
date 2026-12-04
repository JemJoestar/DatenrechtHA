import { plans } from "assets/PlanCardsInfo";
import { PlanCard } from "components/PlanCard";
import { PurchaseMenu } from "components/PurchaseMenu";
import { useState } from "react";

export const Shop = () => {
  const comparison = [
    ["Erste Spielregion", true, true, true, true],
    ["Alle Spielregionen", false, true, true, true],
    ["PvE und PvP", false, true, true, true],
    ["Teilnahme an Events", false, true, true, true],
    ["Exklusiver Status", false, false, true, true],
    ["Monatliche Spielwährung", "–", "–", "1 Mio.", "3 Mio."],
    ["Beschleunigte Entwicklung", "–", "–", "30 %", "60 %"],
    ["Besondere Event-Haustiere", false, false, false, true],
    ["Besondere Premium-Gegenstände", false, false, false, true]
  ];
  function renderValue(value) {
    if (value === true) return <span className="comparison-check">✓</span>;
    if (value === false) return <span className="comparison-no">—</span>;
    return value;
  }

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
    <main className="shop-page">
      <section className="shop-hero">
        <p className="section-subtitle">FLAMES OF ELDER</p>
        <h1>WÄHLE DEIN ABENTEUER</h1>
        <p>
          Entdecke unsere Abonnements und finde den passenden
          Weg, die Welt von Flames of Elder zu erleben.
        </p>
      </section>

      <section className="shop-plans">
        <div className="shop-plans-grid">
          {plans.map((plan) => (
            <PlanCard key={plan.name} {...plan} onSelect={handlePurchase} />
          ))}
        </div>
      </section>

      <section className="comparison-section">
        <p className="section-subtitle">TARIFVERGLEICH</p>
        <h2>VERGLEICHE DIE VORTEILE</h2>

        <div className="comparison-wrapper">
          <table className="comparison-table">
            <thead>
              <tr>
                <th>Funktionen</th>
                <th>Lite</th>
                <th>Standard</th>
                <th>Gold</th>
                <th>Premium</th>
              </tr>
            </thead>

            <tbody>
              {comparison.map((row) => (
                <tr key={row[0]}>
                  <th scope="row">{row[0]}</th>
                  {row.slice(1).map((value, index) => (
                    <td key={index}>
                      {renderValue(value)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="subscription-info">
        <h2>WICHTIGE INFORMATIONEN</h2>

        <p>
          Kostenpflichtige Abonnements verlängern sich
          automatisch monatlich. Die Verlängerung erfolgt
          zum jeweiligen Abonnementpreis.
        </p>

        <p>
          Du kannst dein Abonnement jederzeit kündigen.
          Die Kündigung verhindert die nächste automatische
          Verlängerung.
        </p>
      </section>
      {selectedPlan && <PurchaseMenu closePurchase={closePurchase} selectedPlan={selectedPlan} purchaseComplete={purchaseComplete} setPurchaseComplete={setPurchaseComplete} />}
    </main>
  );
}