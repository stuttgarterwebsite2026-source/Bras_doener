/* =====================================================================
   BRA'S – Speisekarte / Menu data
   ---------------------------------------------------------------------
   Diese Daten stammen 1:1 von der echten Menükarte (Ordner /Menu).
   Preise & Bezeichnungen wurden exakt übernommen.

   >> So passt du etwas an:
      - Preise stehen als Text (z. B. "9,50"). Einfach ändern.
      - Mit "flag: 'BITTE PRÜFEN'" sind Stellen markiert, die auf den
        Fotos schwer lesbar waren – bitte am Original gegenprüfen.
      - Neue Gerichte: einfach ein Objekt in das passende "items"-Array
        einfügen. Für Varianten (Im Brot/Yufka/Box/Teller) das Muster
        der Döner-Einträge kopieren.
   ===================================================================== */

const MENU_CATEGORIES = [
  {
    id: "doener",
    icon: "🥙",
    title: { de: "Döner Kebab", en: "Döner Kebab" },
    intro: {
      de: "Frisch vom Spieß – wahlweise im Brot, Yufka, als Box oder Teller.",
      en: "Fresh from the spit – choose bread, yufka, box or plate.",
    },
    items: [
      {
        name: { de: "Kalbsfleisch", en: "Veal" },
        variants: [
          { label: { de: "Im Brot", en: "In bread" }, note: { de: "mit Salat & Soße", en: "with salad & sauce" }, price: "9,50" },
          { label: { de: "Im Yufka", en: "In yufka" }, note: { de: "mit Salat & Soße", en: "with salad & sauce" }, price: "10,50" },
          { label: { de: "Box", en: "Box" }, note: { de: "mit Pommes oder Salat", en: "with fries or salad" }, price: "9,50" },
          { label: { de: "Teller", en: "Plate" }, note: { de: "mit Pommes und Salat", en: "with fries and salad" }, price: "14,50" },
        ],
      },
      {
        name: { de: "Hähnchenfleisch", en: "Chicken" },
        variants: [
          { label: { de: "Im Brot", en: "In bread" }, note: { de: "mit Salat & Soße", en: "with salad & sauce" }, price: "7,50" },
          { label: { de: "Im Yufka", en: "In yufka" }, note: { de: "mit Salat & Soße", en: "with salad & sauce" }, price: "8,50" },
          { label: { de: "Box", en: "Box" }, note: { de: "mit Pommes oder Salat", en: "with fries or salad" }, price: "7,50" },
          { label: { de: "Teller", en: "Plate" }, note: { de: "mit Pommes und Salat", en: "with fries and salad" }, price: "12,50" },
        ],
      },
      {
        name: { de: "Hackfleisch", en: "Minced meat" },
        variants: [
          { label: { de: "Im Brot", en: "In bread" }, note: { de: "mit Salat & Soße", en: "with salad & sauce" }, price: "7,50" },
          { label: { de: "Im Yufka", en: "In yufka" }, note: { de: "mit Salat & Soße", en: "with salad & sauce" }, price: "8,50" },
          { label: { de: "Box", en: "Box" }, note: { de: "mit Pommes oder Salat", en: "with fries or salad" }, price: "7,50" },
          { label: { de: "Teller", en: "Plate" }, note: { de: "mit Pommes und Salat", en: "with fries and salad" }, price: "12,50" },
        ],
      },
    ],
  },

  {
    id: "veggie",
    icon: "🥗",
    title: { de: "Veggie & Falafel", en: "Veggie & Falafel" },
    intro: {
      de: "Vegetarische Klassiker – frisch und herzhaft.",
      en: "Vegetarian classics – fresh and hearty.",
    },
    items: [
      { name: { de: "Fladenbrot", en: "Flatbread" }, note: { de: "mit Salat & Soße", en: "with salad & sauce" }, price: "6,50" },
      { name: { de: "Yufka", en: "Yufka" }, note: { de: "mit Salat & Soße", en: "with salad & sauce" }, price: "7,50" },
      { name: { de: "Falafel im Brot", en: "Falafel in bread" }, note: { de: "mit Salat & Soße", en: "with salad & sauce" }, price: "7,50" },
      { name: { de: "Falafel im Yufka", en: "Falafel in yufka" }, note: { de: "mit Salat & Soße", en: "with salad & sauce" }, price: "7,50" },
    ],
  },

  {
    id: "pide",
    icon: "🫓",
    title: { de: "Pide", en: "Pide" },
    intro: {
      de: "Türkisches Schiffchen aus dem Ofen, frisch belegt.",
      en: "Turkish boat-shaped flatbread, freshly topped, from the oven.",
    },
    items: [
      { name: { de: "mit Käse", en: "with cheese" }, price: "10,50" },
      { name: { de: "mit Hackfleisch", en: "with minced meat" }, price: "11,50" },
      { name: { de: "mit Spinat, Käse und Ei", en: "with spinach, cheese and egg" }, price: "13,00", flag: "BITTE PRÜFEN" },
      { name: { de: "mit Hack-/Hähnchenfleisch", en: "with minced / chicken meat" }, price: "10,50" },
      { name: { de: "mit Kalbsfleisch", en: "with veal" }, price: "11,50" },
      { name: { de: "mit Gemüse", en: "with vegetables" }, price: "10,50" },
      { name: { de: "mit Sucuk", en: "with sucuk" }, price: "10,50" },
    ],
  },

  {
    id: "lahmacun",
    icon: "🌯",
    title: { de: "Lahmacun", en: "Lahmacun" },
    intro: {
      de: "Hauchdünn, knusprig, würzig – die türkische Pizza.",
      en: "Thin, crispy and spicy – the Turkish pizza.",
    },
    items: [
      { name: { de: "Nur Lahmacun", en: "Plain lahmacun" }, price: "5,50" },
      { name: { de: "mit Salat & Soße", en: "with salad & sauce" }, price: "7,50" },
      { name: { de: "mit Hack-/Hähnchenfleisch, Salat & Soße", en: "with minced / chicken meat, salad & sauce" }, price: "9,50" },
      { name: { de: "mit Kalbsfleisch, Salat & Soße", en: "with veal, salad & sauce" }, price: "11,50" },
    ],
  },

  {
    id: "pizza",
    icon: "🍕",
    title: { de: "Pizzen", en: "Pizzas" },
    intro: {
      de: "Aus dem Steinofen, mit hausgemachtem Teig.",
      en: "From the stone oven, with homemade dough.",
    },
    items: [
      { name: { de: "Margherita", en: "Margherita" }, price: "8,50" },
      { name: { de: "Sucuk", en: "Sucuk" }, price: "9,50" },
      { name: { de: "Rindersalami", en: "Beef salami" }, price: "9,50" },
      { name: { de: "Tonno", en: "Tonno (tuna)" }, price: "10,50" },
      { name: { de: "Hawaii", en: "Hawaii" }, price: "10,50" },
      { name: { de: "Diabolo", en: "Diabolo" }, price: "10,50" },
      { name: { de: "Döner", en: "Döner" }, price: "11,50" },
      { name: { de: "Putenschinken", en: "Turkey ham" }, price: "11,50" },
      { name: { de: "Sardellen", en: "Anchovies" }, price: "11,50" },
      { name: { de: "Quattro Formaggi", en: "Quattro Formaggi" }, price: "11,50" },
      { name: { de: "Quattro Stagioni", en: "Quattro Stagioni" }, price: "11,50" },
      { name: { de: "Lachs + Spinat", en: "Salmon + spinach" }, price: "11,50" },
    ],
  },

  {
    id: "pasta",
    icon: "🍝",
    title: { de: "Nudelgerichte", en: "Pasta dishes" },
    intro: {
      de: "Hausgemachte Pastagerichte – al dente serviert.",
      en: "Homemade pasta dishes – served al dente.",
    },
    items: [
      { name: { de: "Bolognese", en: "Bolognese" }, price: "7,50" },
      { name: { de: "Tomatensoße", en: "Tomato sauce" }, price: "7,50" },
      { name: { de: "Thunfisch", en: "Tuna" }, price: "7,50" },
      { name: { de: "Aglio e Olio", en: "Aglio e Olio" }, price: "7,50" },
      { name: { de: "Champignon", en: "Mushroom" }, price: "7,50" },
      { name: { de: "Veggie", en: "Veggie" }, price: "7,50" },
      { name: { de: "Al Arrabiata", en: "Arrabbiata" }, price: "7,50" },
      { name: { de: "Tortellini", en: "Tortellini" }, price: "7,50" },
      { name: { de: "Ravioli", en: "Ravioli" }, price: "7,50" },
      { name: { de: "Quattro Formaggi", en: "Quattro Formaggi" }, price: "7,50" },
      { name: { de: "Lasagne", en: "Lasagne" }, price: "8,50" },
      { name: { de: "Carbonara", en: "Carbonara" }, price: "8,50" },
      { name: { de: "Grüne Tagliatelle", en: "Green tagliatelle" }, price: "8,50" },
    ],
  },

  {
    id: "salat",
    icon: "🥬",
    title: { de: "Salate", en: "Salads" },
    intro: {
      de: "Frisch zubereitet mit knackigem Gemüse.",
      en: "Freshly prepared with crunchy vegetables.",
    },
    items: [
      { name: { de: "Beilagensalat", en: "Side salad" }, price: "4,50" },
      { name: { de: "Thunfischsalat", en: "Tuna salad" }, price: "8,90" },
      { name: { de: "Garnelensalat", en: "Prawn salad" }, price: "10,50" },
      { name: { de: "Gemischter Salat", en: "Mixed salad" }, price: "7,50" },
    ],
  },

  {
    id: "toast",
    icon: "🥪",
    title: { de: "Toast", en: "Toast" },
    intro: {
      de: "Knusprig getoastet – schnell für zwischendurch.",
      en: "Crispy toasted – a quick bite.",
    },
    items: [
      { name: { de: "Sucuk + Käse", en: "Sucuk + cheese" }, price: "6,50" },
      { name: { de: "Salami + Käse", en: "Salami + cheese" }, price: "6,50" },
      { name: { de: "Nur Käse", en: "Cheese only" }, price: "5,50" },
    ],
  },

  {
    id: "pommes",
    icon: "🍟",
    title: { de: "Pommes", en: "Fries" },
    intro: {
      de: "Goldgelb und knusprig.",
      en: "Golden and crispy.",
    },
    items: [
      { name: { de: "Klein", en: "Small" }, price: "4,00" },
      { name: { de: "Groß", en: "Large" }, price: "6,00" },
    ],
  },

  {
    id: "fingerfood",
    icon: "🍗",
    title: { de: "Fingerfood mit Pommes", en: "Finger food with fries" },
    intro: {
      de: "Preise gelten für 6er-Portion. Upgrade: 9er +3 €, 12er +6 €.",
      en: "Prices are for a portion of 6. Upgrade: 9 pcs +€3, 12 pcs +€6.",
    },
    items: [
      { name: { de: "6er Hot Wings", en: "6 hot wings" }, price: "6,50" },
      { name: { de: "6er Chicken Nuggets", en: "6 chicken nuggets" }, price: "5,50" },
      { name: { de: "6er Chillicheese Nuggets", en: "6 chilli-cheese nuggets" }, price: "6,50" },
      { name: { de: "6er Mozzarella Sticks", en: "6 mozzarella sticks" }, price: "6,50" },
    ],
  },
];

// Für Verwendung ohne Modul-System (klassisches <script>)
if (typeof window !== "undefined") {
  window.MENU_CATEGORIES = MENU_CATEGORIES;
}
