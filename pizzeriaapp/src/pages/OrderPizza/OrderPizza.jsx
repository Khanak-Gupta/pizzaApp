import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { fetchPizzas } from "../../redux/slices/pizzaSlice";
import { fetchCart, addToCart } from "../../redux/slices/cartSlice";

import PizzaCard from "../../components/PizzaCard/PizzaCard";
import api from "../../services/api";

import "./OrderPizza.css";

const OrderPizza = () => {

    const dispatch = useDispatch();

    const navigate = useNavigate();

    const {
        pizzas,
        loading,
        error
    } = useSelector((state) => state.pizza);

    const { user } = useSelector((state) => state.auth);

    const [toppings, setToppings] = useState([]);

    const [loginMessage, setLoginMessage] = useState("");

    
    // LOAD PIZZAS

    useEffect(() => {

        dispatch(fetchPizzas());

    }, [dispatch]);

    // LOAD USER CART
    useEffect(() => {
        if (user) {

            dispatch(fetchCart(user.id));

        }

    }, [dispatch, user]);

    // LOAD TOPPINGS
    useEffect(() => {

        const loadToppings = async () => {

            try {

                const response = await api.get("/toppings");

                setToppings(response.data);

            } catch (error) {

                console.error(error);

            }

        };

        loadToppings();

    }, []);

    // ADD TO CART
    const handleAddToCart = (pizza) => {

    if (!user) {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

        setLoginMessage(
            "Please login first to build your pizza."
        );

        setTimeout(() => {

            navigate("/login");

        }, 3000);

        return;

    }

    navigate(`/build-pizza/${pizza.id}`);

};

    // LOADING
    if (loading) {

        return (

            <div className="order-loading">

                Loading pizzas...

            </div>

        );

    }

    // ERROR
    if (error) {

        return (

            <div className="order-error">

                {error}

            </div>

        );

    }

    return (

        <section className="order-page">

            <div className="order-container">

                <h1 className="order-title">

                    Order Pizza

                </h1>

                {loginMessage && (

                    <div className="login-warning">

                        {loginMessage}

                    </div>

                )}

                <div className="pizza-grid">

                    {

                        pizzas.map((pizza) => (

                            <PizzaCard

                                key={pizza.id}

                                pizza={pizza}

                                toppings={toppings}

                                onAddToCart={handleAddToCart}

                            />

                        ))

                    }

                </div>

            </div>

        </section>

    );

};

export default OrderPizza;