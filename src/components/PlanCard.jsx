
export const PlanCard = ({name, price, features, featured, description, onSelect}) => {
   return (
    <article className={`plan-card ${featured ? "featured" : ""}`}>
      {featured && <span className="plan-badge">BELIEBTESTES ANGEBOT</span>}

      <h3>{name}</h3>

      <div className="plan-price">
        <span className="currency">$</span>
        {price}
        {price !== "0" && <span className="period"> / Monat</span>}
      </div>

      <p className="plan-description">{description}</p>

      <ul className="plan-features">
        {features.map((feature, index) => (
          <li key={index}>{feature}</li>
        ))}
      </ul>

      <button
        type="button"
        className="plan-button"
        onClick={() => onSelect({ name, price })}
      >
        {price === "0" ? "Kostenlos spielen" : "Abonnieren"}
      </button>
    </article>
  );
}