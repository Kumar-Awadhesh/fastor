import React, { useState } from "react";


const makePizzaPreview = () => {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="420" height="320" viewBox="0 0 420 320">
      <rect width="420" height="320" rx="24" fill="saddlebrown" />
      <circle cx="210" cy="160" r="118" fill="sandybrown" />
      <circle cx="210" cy="160" r="100" fill="tomato" />
      <circle cx="175" cy="130" r="18" fill="crimson" />
      <circle cx="245" cy="125" r="18" fill="crimson" />
      <circle cx="210" cy="175" r="20" fill="crimson" />
      <circle cx="165" cy="185" r="16" fill="crimson" />
      <circle cx="255" cy="185" r="16" fill="crimson" />
      <ellipse cx="210" cy="145" rx="18" ry="10" fill="forestgreen" />
      <text x="210" y="295" text-anchor="middle" fill="white" font-family="Arial, sans-serif" font-size="16" font-weight="bold">Pepperoni Pizza</text>
    </svg>
  `;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

const AddToCart = () => {
  const [quantity, setQuantity] = useState(3);
  const [selectedPortionId, setSelectedPortionId] = useState("jumbo");

  const portions = [
    { id: "personal", label: "Personal (4 Slides)", extraPrice: 0 },
    { id: "medium", label: "Medium (8 Slides)", extraPrice: 3 },
    { id: "familiar", label: "Familiar (10 Slides)", extraPrice: 6 },
    { id: "jumbo", label: "Jumbo (12 Slides)", extraPrice: 10 },
  ];

  const basePrice = 14;
  const activePortion =
    portions.find((item) => item.id === selectedPortionId) || portions[0];
  const unitTotal = basePrice + activePortion.extraPrice;
  const totalPrice = (unitTotal * quantity).toFixed(2);

  const handleDecrease = () => {
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
  };

  const handleIncrease = () => {
    setQuantity((prev) => prev + 1);
  };

  const handleAddToCart = () => {
    alert(
      `Added ${quantity} x ${activePortion.label} (₹${totalPrice}) to cart`
    );
  };

  return (
    <main className="detail-page-wrapper">
      <div className="mobile-detail-frame">
        {/* Top Food Image */}
        <div className="food-hero-box">
          <img
            src={makePizzaPreview()}
            alt="Pizza dish"
            className="food-hero-img"
          />
        </div>

        {/* Price & Quantity Stepper */}
        <div className="price-stepper-row">
          <span className="item-price-text">₹{totalPrice}</span>

          <div className="stepper-controls">
            <button
              type="button"
              onClick={handleDecrease}
              className="stepper-btn"
              aria-label="Decrease quantity"
            >
              -
            </button>

            <span className="stepper-count">{quantity}</span>

            <button
              type="button"
              onClick={handleIncrease}
              className="stepper-btn"
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
        </div>

        {/* Title & Placeholder Description */}
        <div className="info-section">
          <h1 className="item-heading">Sample Dish Title</h1>
          <p className="item-description">
            Sample dish description text goes here with ingredients, serving
            notes, and preparation details.
          </p>
        </div>

        {/* Portion Options */}
        <div className="portion-section">
          <h2 className="portion-heading">Personal portion</h2>

          <div className="portion-list">
            {portions.map((portion) => {
              const isSelected = portion.id === selectedPortionId;

              return (
                <label
                  key={portion.id}
                  className="portion-row"
                  onClick={() => setSelectedPortionId(portion.id)}
                >
                  <span className="portion-name">{portion.label}</span>
                  <span className="portion-leader"></span>
                  <span className="portion-price">
                    ${portion.extraPrice.toFixed(2)}
                  </span>

                  <span
                    className={`radio-outer ${
                      isSelected ? "radio-outer-selected" : ""
                    }`}
                  >
                    {isSelected && <span className="radio-inner"></span>}
                  </span>
                </label>
              );
            })}
          </div>
        </div>

        <div className="detail-spacer"></div>

        {/* Bottom Add to Cart CTA */}
        <div className="bottom-cta-box">
          <button
            type="button"
            onClick={handleAddToCart}
            className="add-to-cart-btn"
          >
            Add to cart
          </button>
        </div>
      </div>
    </main>
  );
}

export default AddToCart;