import React, { useState } from "react";
import { useNavigate } from "react-router-dom";


const makeFoodImage = (bgTop, bgBottom, label, accent) => {
    const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="240" height="280" viewBox="0 0 240 280">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${bgTop}" />
          <stop offset="100%" stop-color="${bgBottom}" />
        </linearGradient>
      </defs>
      <rect width="240" height="280" rx="20" fill="url(#g)" />
      <circle cx="120" cy="125" r="64" fill="white" fill-opacity="0.22" />
      <circle cx="120" cy="125" r="44" fill="${accent}" fill-opacity="0.45" />
      <text x="120" y="215" text-anchor="middle" fill="white" font-family="Arial, sans-serif" font-size="18" font-weight="bold">${label}</text>
    </svg>
  `;
    return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
};

const Foods = () => {
    const navigate = useNavigate();
    const [activeSlide, setActiveSlide] = useState(2);
    const [orders, setOrders] = useState([
        {
            id: 1,
            title: "Strawberry Shake",
            price: "₹20.00",
            date: "29 Nov, 01:20 pm",
            items: "2 items",
            status: "active",
            image: makeFoodImage("lightpink", "palevioletred", "Shake", "crimson"),
        },
        {
            id: 2,
            title: "Chicken Burger",
            price: "₹20.00",
            date: "17 Oct, 01:20 pm",
            items: "1 item",
            status: "active",
            image: makeFoodImage("burlywood", "saddlebrown", "Burger", "chocolate"),
        },
    ]);

    const bestSellers = [
        {
            id: 1,
            title: "Sushi Roll",
            price: "$103.0",
            image: makeFoodImage("salmon", "indianred", "Sushi", "coral"),
        },
        {
            id: 2,
            title: "Curry Bowl",
            price: "$50.0",
            image: makeFoodImage("sandybrown", "sienna", "Curry", "orange"),
        },
        {
            id: 3,
            title: "Lasagna",
            price: "$12.99",
            image: makeFoodImage("mediumseagreen", "seagreen", "Lasagna", "limegreen"),
        },
        {
            id: 4,
            title: "Berry Cupcake",
            price: "$8.20",
            image: makeFoodImage("plum", "mediumorchid", "Cupcake", "hotpink"),
        },
    ];

    const banners = [
        {
            id: 0,
            line1: "Fresh meals",
            line2: "delivered fast",
            offer: "20% OFF",
            image: makeFoodImage("firebrick", "maroon", "Pizza", "tomato"),
        },
        {
            id: 1,
            line1: "Weekend combo",
            line2: "specials are live",
            offer: "25% OFF",
            image: makeFoodImage("darkorange", "saddlebrown", "Pizza", "gold"),
        },
        {
            id: 2,
            line1: "Experience our",
            line2: "delicious new dish",
            offer: "30% OFF",
            image: makeFoodImage("crimson", "darkred", "Pizza", "orange"),
        },
        {
            id: 3,
            line1: "Sweet treats &",
            line2: "shakes on order",
            offer: "15% OFF",
            image: makeFoodImage("coral", "brown", "Pizza", "khaki"),
        },
        {
            id: 4,
            line1: "Free delivery on",
            line2: "your first order",
            offer: "FREE",
            image: makeFoodImage("orangered", "maroon", "Pizza", "yellow"),
        },
    ];

    const handleCancelOrder = (id) => {
        setOrders((prev) =>
            prev.map((order) =>
                order.id === id ? { ...order, status: "cancelled" } : order
            )
        );
    };

    const handleTrackDriver = (title) => {
        alert(`Tracking driver for ${title}`);
        navigate("/add_to_cart")
    };

    const currentBanner = banners[activeSlide];

    return (
        <main className="food-page-wrapper">
            <div className="mobile-phone-frame">
                {/* Location Header */}
                <header className="location-header">
                    <span className="location-label">Current Locations</span>
                    <div className="location-value">Model Town, New Delhi</div>
                </header>

                {/* User Greeting & Quick Action Icons */}
                <section className="top-bar-row">
                    <div className="user-greeting-card">
                        <span className="user-name-text">Karan</span>
                    </div>

                    <div className="quick-actions">
                        <button
                            type="button"
                            className="call-action-btn"
                            aria-label="Call support"
                            onClick={() => alert("Calling support...")}
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                className="action-icon"
                            >
                                <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                            </svg>
                        </button>

                        <button
                            type="button"
                            className="wallet-action-btn"
                            aria-label="Open wallet"
                            onClick={() => alert("Opening wallet...")}
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                className="action-icon"
                            >
                                <path d="M21 7H3c-1.1 0-2 .9-2 2v9c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V9c0-1.1-.9-2-2-2zm0 11H3V9h18v9zm-3-6h-3v3h3v-3z" />
                            </svg>
                        </button>
                    </div>
                </section>

                {/* Best Seller Section */}
                <section className="section-block">
                    <h2 className="section-heading">Best Seller</h2>

                    <div className="best-seller-row">
                        {bestSellers.map((item) => (
                            <div key={item.id} className="best-seller-card">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="best-seller-img"
                                />
                                <span className="price-badge">{item.price}</span>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Promo Banner */}
                <section className="promo-section">
                    <div className="promo-banner">
                        <div className="promo-left">
                            <span className="promo-ring-top"></span>
                            <p className="promo-copy">{currentBanner.line1}</p>
                            <p className="promo-copy">{currentBanner.line2}</p>
                            <div className="promo-offer">{currentBanner.offer}</div>
                            <span className="promo-ring-bottom"></span>
                        </div>

                        <div className="promo-right">
                            <img
                                src={currentBanner.image}
                                alt={currentBanner.offer}
                                className="promo-img"
                            />
                        </div>
                    </div>

                    <div className="carousel-dots">
                        {banners.map((banner, index) => (
                            <button
                                key={banner.id}
                                type="button"
                                aria-label={`Slide ${index + 1}`}
                                onClick={() => setActiveSlide(index)}
                                className={`carousel-dot ${activeSlide === index ? "carousel-dot-active" : ""
                                    }`}
                            />
                        ))}
                    </div>
                </section>

                {/* Popular Items / Orders Section */}
                <section className="section-block">
                    <h2 className="section-heading">Popular Items</h2>

                    <div className="popular-items-list">
                        {orders.map((order, idx) => (
                            <div
                                key={order.id}
                                className={`popular-item-card ${idx < orders.length - 1 ? "popular-item-divider" : ""
                                    }`}
                            >
                                <img
                                    src={order.image}
                                    alt={order.title}
                                    className="popular-item-img"
                                />

                                <div className="popular-item-details">
                                    <div className="item-top-row">
                                        <h3 className="popular-item-title">{order.title}</h3>
                                        <span className="popular-item-price">{order.price}</span>
                                    </div>

                                    <div className="item-meta-row">
                                        <span className="item-date">{order.date}</span>
                                        <span className="item-count">{order.items}</span>
                                    </div>

                                    <div className="item-actions-row">
                                        <button
                                            type="button"
                                            disabled={order.status === "cancelled"}
                                            onClick={() => handleCancelOrder(order.id)}
                                            className={`cancel-order-btn ${order.status === "cancelled" ? "btn-disabled" : ""
                                                }`}
                                        >
                                            {order.status === "cancelled"
                                                ? "Cancelled"
                                                : "Cancel Order"}
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() => handleTrackDriver(order.title)}
                                            className="track-driver-btn"
                                        >
                                            Track Driver
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </main>
    );
}

export default Foods;