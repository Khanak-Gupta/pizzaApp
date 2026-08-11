import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";

import api from "../../services/api";

import {
    fetchPizzas
} from "../../redux/slices/pizzaSlice";

import {
    addToCart
} from "../../redux/slices/cartSlice";

import "./BuildPizza.css";

const BuildPizza = () => {

    const { id } = useParams();

    const dispatch = useDispatch();

    const navigate = useNavigate();

    // REDUX
    const {
        pizzas,
        loading
    } = useSelector(
        (state) => state.pizza
    );

    const {
        user
    } = useSelector(
        (state) => state.auth
    );

    // LOCAL STATE

    const [
        pizza,
        setPizza
    ] = useState(null);
    const [
        availableIngredients,
        setAvailableIngredients
    ] = useState([]);
    const [
        selectedIngredients,
        setSelectedIngredients
    ] = useState([]);
    const [
        loadingIngredients,
        setLoadingIngredients
    ] = useState(true);

    // LOAD PIZZAS
    useEffect(() => {
        if (!pizzas.length) {
            dispatch(fetchPizzas());
        }
    }, [
        dispatch,
        pizzas.length
    ]);

    // FIND CURRENT PIZZA
    useEffect(() => {
        if (!pizzas.length) return;
        const selectedPizza = pizzas.find(
            (item) => item.id === id
        );
        if (!selectedPizza) {
            navigate("/order-pizza");
            return;
        }
        setPizza(selectedPizza);
    }, [
        pizzas,
        id,
        navigate
    ]);

    // LOAD ALL TOPPINGS
    useEffect(() => {
        const loadIngredients = async () => {
            try {
                setLoadingIngredients(true);
                const response = await api.get(
                    "/toppings"
                );
                setAvailableIngredients(
                    response.data
                );
            }
            catch (error) {
                console.error(
                    "Unable to load toppings",
                    error
                );
            }
            finally {
                setLoadingIngredients(false);
            }
        };
        loadIngredients();
    }, []);

    // SHOW ALL AVAILABLE INGREDIENTS
    const pizzaIngredients = useMemo(() => {
        return availableIngredients;
    }, [
        availableIngredients
    ]);
    // ADD / REMOVE INGREDIENT
    const toggleIngredient = (
        ingredient
    ) => {
        const exists =
            selectedIngredients.some(
                (item) =>
                    item.id === ingredient.id
            );
        if (exists) {
            setSelectedIngredients(
                selectedIngredients.filter(
                    (item) =>
                        item.id !== ingredient.id
                )
            );
        }
        else {
            setSelectedIngredients([
                ...selectedIngredients,
                ingredient
            ]);
        }
    };
    // PRICE CALCULATION
    const extraPrice = useMemo(() => {
        return selectedIngredients.reduce(
            (total, ingredient) =>
                total + Number(ingredient.price),
            0
        );
    }, [
        selectedIngredients
    ]);
    const totalPrice = useMemo(() => {
        if (!pizza) return 0;
        return Number(
            pizza.price
        ) + extraPrice;
    }, [
        pizza,
        extraPrice
    ]);

    // ADD CUSTOM PIZZA TO CART
    const handleAddToCart = () => {
        if (!user) {
            navigate("/login");
            return;
        }
        dispatch(
            addToCart({
                userId: user.id,
                pizzaId: pizza.id,
                name: pizza.name,
                image: pizza.image,
                quantity: 1,
                basePrice: pizza.price,
                extraPrice,
                price: totalPrice,
                selectedIngredients
            })
        );
        navigate("/cart");
    };

    // LOADING
    if (
        loading ||
        loadingIngredients ||
        !pizza
    ) {
        return (
            <div className="build-loading">
                Loading Pizza...
            </div>
        );
    }
    //Render JSX
    return (

        <section className="build-page">
            <div className="build-container">
                <button
                    className="back-btn"
                    onClick={() => navigate(-1)}
                >
                    ← Back
                </button>

                <h1 className="build-title">
                    Build Your Pizza
                </h1>

                {/* PIZZA DETAILS */}
                <div className="build-top">
                    <div className="build-image">
                        <img
                            src={pizza.image}
                            alt={pizza.name}
                        />
                    </div>
                    <div className="build-info">
                        <h2>
                            {pizza.name}
                        </h2>
                        <p className="build-description">
                            {pizza.description}
                        </p>
                        <div className="base-price">
                            <span>
                                Base Price
                            </span>

                            <strong>
                                ₹{pizza.price}
                            </strong>

                        </div>

                        <div className="included-box">
                            <h3>
                                Included Ingredients
                            </h3>
                            <ul>
                                {
                                    pizza.ingredients.map(
                                        (ingredient) => (
                                            <li key={ingredient}>

                                                 {ingredient}

                                            </li>
                                        )
                                    )
                                }

                            </ul>

                        </div>

                    </div>

                </div>



                {/*EXTRA INGREDIENTS */}

                <div className="ingredient-section">
                    <h2>
                        Choose Extra Ingredients
                    </h2>

                    <div className="ingredient-grid">
                        {
                            pizzaIngredients.map(
                                (ingredient) => {
                                    const selected =
                                        selectedIngredients.some(
                                            (item) =>
                                                item.id === ingredient.id
                                        );

                                    return (

                                        <div
                                            key={ingredient.id}
                                            className={
                                                `ingredient-card ${selected
                                                    ? "selected"
                                                    : ""
                                                }`
                                            }
                                            onClick={() =>
                                                toggleIngredient(
                                                    ingredient
                                                )
                                            }

                                        >
                                            <img
                                                src={ingredient.image}
                                                alt={ingredient.name}
                                            />

                                            <h4>
                                                {ingredient.name}
                                            </h4>

                                            <p>
                                                + ₹{ingredient.price}
                                            </p>

                                            <button
                                                type="button"
                                                className="ingredient-btn"
                                            >

                                                {
                                                    selected
                                                        ? "Remove"
                                                        : "Add"
                                                }
                                            </button>
                                        </div>
                                    );
                                }

                            )
                        }

                    </div>

                </div>








                {/* FINAL SECTION */}
                <div className="build-bottom">

                    {/* SELECTED INGREDIENTS */}
                    <div className="selected-list">

                        <h3>
                            Selected Ingredients
                        </h3>

                        {
                            selectedIngredients.length === 0 ?
                                (
                                    <p>
                                        No extra ingredients selected
                                    </p>
                                )
                                :
                                (
                                    <ul>

                                        {

                                            selectedIngredients.map(
                                                (ingredient) => (

                                                    <li
                                                        key={ingredient.id}
                                                    >

                                                        <span>
                                                            {ingredient.name}
                                                        </span>


                                                        <strong>
                                                            + ₹{ingredient.price}
                                                        </strong>


                                                    </li>

                                                )
                                            )

                                        }

                                    </ul>

                                )

                        }


                    </div>

                    {/* PRICE SUMMARY */}

                    <div className="summary-box">

                        <h2>
                            Price Summary
                        </h2>

                        <div className="summary-row">
                            <span>
                                Base Pizza
                            </span>

                            <span>
                                ₹{pizza.price}
                            </span>
                        </div>


                        <div className="summary-row">

                            <span>
                                Extra Ingredients
                            </span>

                            <span>
                                ₹{extraPrice}
                            </span>

                        </div>

                        <div className="summary-row total">

                            <span>
                                Total Price
                            </span>

                            <span>
                                ₹{totalPrice}
                            </span>


                        </div>

                        <button

                            className="build-cart-btn"

                            onClick={handleAddToCart}

                        >

                            Add To Cart • ₹{totalPrice}

                        </button>

                    </div>

                </div>

            </div>
        </section>

    );

};

export default BuildPizza;
