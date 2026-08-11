import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import {
    fetchCart,
    removeCartItem,
    updateQuantity
} from "../../redux/slices/cartSlice";

import "./Cart.css";


const Cart = () => {

    const dispatch = useDispatch();
    const navigate = useNavigate();


    const {
        user,
        isAuthenticated
    } = useSelector(
        (state) => state.auth
    );


    const {
        items = [],
        totalItems = 0,
        totalAmount = 0,
        loading
    } = useSelector(
        (state) => state.cart
    );

    // Calculate Tax (5%)
    const tax = Number((totalAmount * 0.05).toFixed(2));

    // Grand Total
    const grandTotal = Number((totalAmount + tax).toFixed(2));


    // LOAD USER CART

    useEffect(() => {

        if (!isAuthenticated) {

            navigate("/login");

            return;

        }


        if (user?.id) {

            dispatch(fetchCart(user.id));

        }


    }, [
        dispatch,
        navigate,
        isAuthenticated,
        user
    ]);



    // REMOVE ITEM

    const handleRemove = (id) => {

        dispatch(
            removeCartItem(id)
        );

    };



    // UPDATE QUANTITY

    const MAX_PIZZAS = 20;

const changeQuantity = (item, quantity) => {

    if (quantity < 1) return;

    // Total pizzas currently in cart
    const currentTotal = items.reduce(
        (sum, cartItem) => sum + cartItem.quantity,
        0
    );

    // Quantity difference
    const difference = quantity - item.quantity;

    // Prevent exceeding 20 pizzas
    if (currentTotal + difference > MAX_PIZZAS) {
        alert("You can order a maximum of 20 pizzas per order.");
        return;
    }

    dispatch(
        updateQuantity({
            item,
            quantity
        })
    );

};

    // LOADING

    if (loading) {

        return (

            <div className="cart-loading">

                Loading Cart...

            </div>

        );

    }



    return (

        <section className="cart-page">


            <div className="cart-container">


                <h1>
                    My Cart
                </h1>



                {
                    items.length === 0 ?


                        (

                            <div className="empty-cart">


                                <h2>
                                    Your cart is empty
                                </h2>


                                <button
                                    onClick={() =>
                                        navigate("/order-pizza")
                                    }
                                >

                                    Order Pizza

                                </button>


                            </div>

                        )


                        :


                        (

                            <div className="cart-layout">



                                {/* CART ITEMS */}

                                <div className="cart-left">


                                    {
                                        items.map((item) => (


                                            <div
                                                className="cart-card"
                                                key={item.id}
                                            >



                                                <img

                                                    src={item.image}

                                                    alt={item.name}

                                                    onError={(e) => {

                                                        e.target.src =
                                                            "/images/pizza-placeholder.png";

                                                    }}

                                                />



                                                <div className="cart-details">



                                                    <h2>

                                                        {item.name}

                                                    </h2>



                                                    {
                                                        item.selectedIngredients?.length > 0 &&

                                                        (

                                                            <p className="custom-tag">

                                                                Customized Pizza

                                                            </p>

                                                        )

                                                    }




                                                    <p>

                                                        <strong>
                                                            Base Price:
                                                        </strong>

                                                        ₹
                                                        {
                                                            item.basePrice ||
                                                            item.price
                                                        }

                                                    </p>





                                                    {
                                                        item.selectedIngredients?.length > 0 &&


                                                        (

                                                            <div className="cart-ingredients">


                                                                <h4>

                                                                    Extra Ingredients
                                                                    (
                                                                    {
                                                                        item.selectedIngredients.length
                                                                    }
                                                                    )

                                                                </h4>



                                                                <ul>


                                                                    {

                                                                        item.selectedIngredients.map(
                                                                            (ingredient) => (


                                                                                <li
                                                                                    key={ingredient.id}
                                                                                >

                                                                                    {ingredient.name}

                                                                                    {" "}

                                                                                    (+₹
                                                                                    {
                                                                                        ingredient.price
                                                                                    })

                                                                                </li>


                                                                            )

                                                                        )

                                                                    }


                                                                </ul>




                                                                <p>

                                                                    <strong>
                                                                        Extra Price:
                                                                    </strong>


                                                                    ₹
                                                                    {
                                                                        item.extraPrice || 0
                                                                    }


                                                                </p>


                                                            </div>

                                                        )

                                                    }




                                                    <p>


                                                        <strong>
                                                            Final Price:
                                                        </strong>


                                                        ₹
                                                        {
                                                            item.price
                                                        }

                                                        {" "}
                                                        / Pizza


                                                    </p>





                                                    <div className="quantity-box">


                                                        <button

                                                            className="qty-btn"

                                                            onClick={() =>


                                                                changeQuantity(

                                                                    item,

                                                                    item.quantity - 1

                                                                )


                                                            }

                                                        >

                                                            −

                                                        </button>




                                                        <span>

                                                            {
                                                                item.quantity
                                                            }

                                                        </span>





                                                        <button
    className="qty-btn"
    disabled={
        items.reduce(
            (sum, cartItem) => sum + cartItem.quantity,
            0
        ) >= MAX_PIZZAS
    }
    onClick={() =>
        changeQuantity(
            item,
            item.quantity + 1
        )
    }
>
    +
</button>


                                                    </div>





                                                    <p>


                                                        <strong>

                                                            Total:

                                                        </strong>


                                                        ₹
                                                        {
                                                            item.price *
                                                            item.quantity
                                                        }


                                                    </p>




                                                </div>





                                                <button

                                                    className="remove-btn"

                                                    onClick={() => handleRemove(item.id)}

                                                >

                                                    Remove

                                                </button>



                                            </div>


                                        ))

                                    }



                                </div>



                                {/* SUMMARY */}

                                <div className="cart-right">

                                    <div className="cart-summary">

                                        <h2>
                                            Order Summary
                                        </h2>

                                        <p>
                                            <span>Total Items</span>
                                            <strong>{totalItems}</strong>
                                        </p>

                                        <p>
                                            <span>Subtotal</span>
                                            <strong>₹{totalAmount.toFixed(2)}</strong>
                                        </p>

                                        <p>
                                            <span>Tax (5%)</span>
                                            <strong>₹{tax.toFixed(2)}</strong>
                                        </p>

                                        <p>
                                            <span>Delivery</span>
                                            <strong>FREE</strong>
                                        </p>

                                        <p>
                                            <span>Discount</span>
                                            <strong>₹0.00</strong>
                                        </p>

                                        <hr />

                                        <p className="summary-total">
                                            <span>Grand Total</span>
                                            <strong>₹{grandTotal.toFixed(2)}</strong>
                                        </p>

                                        <button
                                            className="checkout-btn"
                                            onClick={() => navigate("/checkout")}
                                        >
                                            Proceed to Checkout
                                        </button>

                                    </div>

                                </div>


                            </div>

                        )

                }


            </div>


        </section>

    );

};


export default Cart;