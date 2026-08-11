import "./PizzaCard.css";

const PizzaCard = ({
    pizza,
    toppings = [],
    onAddToCart
}) => {

    const toppingNames = pizza.toppings
        ?.map((id) =>
            toppings.find(
                (item) => Number(item.id) === Number(id)
            )?.name
        )
        .filter(Boolean);

    return (

        <div className="pizza-card">

            {/* LEFT SECTION */}

            <div className="pizza-details">

                <div className="pizza-header">

                    <h2>{pizza.name}</h2>

                    <div
                        className={`pizza-indicator ${pizza.type === "veg"
                                ? "veg"
                                : "nonveg"
                            }`}
                    ></div>

                </div>

                <p className="pizza-description">
                    {pizza.description}
                </p>

                <p>
                    <strong>Ingredients :</strong>{" "}
                    {pizza.ingredients.join(", ")}
                </p>

                <p>
                    <strong>Toppings :</strong>{" "}
                    {toppingNames.join(", ")}
                </p>

                <h3 className="pizza-price">
                    ₹{pizza.price}
                </h3>

            </div>

            {/* RIGHT SECTION */}

            <div className="pizza-image-section">

                <img
                    src={pizza.image}
                    alt={pizza.name}
                />

                <button
                    className="add-cart-btn"
                    onClick={() => onAddToCart(pizza)}
                >
                    Build Pizza
                </button>

            </div>

        </div>

    );

};

export default PizzaCard;