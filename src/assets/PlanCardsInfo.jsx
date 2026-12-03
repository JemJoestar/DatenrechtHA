export const lite = {
    name: "Lite",
    price: "0",
    description: "Beginne dein Abenteuer",
    features: ["Zugang zur ersten Spielregion",
        "Begrenzte Spielinhalte",
        "Grundlegende Charakterentwicklung"
     ],
    featured: false
}
export const standart = {
    name: "Standard",
    price: "5",
    description: "Entdecke die gesamte Spielwelt",
    features: [
        "Voller Zugang zu allen Spielregionen",
        "Alle regulären Spielfunktionen",
        "Zugang zu PvE und PvP",
        "Teilnahme an Spielevents",
    ],
    featured: false
}
export const gold = {
    name: "Gold",
    price: "15",
    description: "Bereichere dein Abenteuer",
    features: [
        ...standart.features,
        "Exklusiver Gold-Status",
        "1.000.000 Spielgold monatlich",
        "30 % schnellere Charakterentwicklung",
    ],
    featured: true
}
export const premium = {
    name: "Premium",
    price: "30",
    description: "Werde eine Legende",
    features: [...standart.features,
        "Exclusiver Platinum-Status",
        "3.000.000 Spielgold monatlich",
        "60 % schnellere Charakterentwicklung",
        "Besondere Haustiere bei jedem Event", "Besondere Premium-Gegenstände"]
    ,
    featured: false
}
export const plans = [lite, standart, gold, premium]