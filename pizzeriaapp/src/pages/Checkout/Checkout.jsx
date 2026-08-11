import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import {
    removeCartItem,
    updateQuantity,
    clearState
} from "../../redux/slices/cartSlice";

import cartService from "../../services/cartService";
import orderService from "../../services/orderService";

import "./Checkout.css";

const Checkout = () => {

    const dispatch = useDispatch();

    const navigate = useNavigate();

    const {
        items = []
    } = useSelector(
        (state) => state.cart
    );

    const {
        user
    } = useSelector(
        (state) => state.auth
    );

    const [deliveryDetails, setDeliveryDetails] = useState({

        fullName: user?.name || "",

        phone: user?.phone || "",

        address: "",

        landmark: "",

        city: "",

        pincode: "",

        comments: ""

    });

    const subtotal = items.reduce(

        (total, item) =>

            total +
            (item.price * item.quantity),

        0

    );

    // 5% Tax
    const tax = Number((subtotal * 0.05).toFixed(2));

    // Free Delivery
    const delivery = 0;

    // Grand Total
    const grandTotal = Number((subtotal + tax + delivery).toFixed(2));

    const changeQuantity = (

        item,

        quantity

    ) => {

        if (quantity < 1)
            return;

        dispatch(

            updateQuantity({

                item,

                quantity

            })

        );

    };

    const handleDeliveryChange = (e) => {

        const { name, value } = e.target;

        setDeliveryDetails({

            ...deliveryDetails,

            [name]: value

        });

    };

    const placeOrder = async () => {

        if (
            !deliveryDetails.fullName.trim() ||
            !deliveryDetails.phone.trim() ||
            !deliveryDetails.address.trim() ||
            !deliveryDetails.city.trim() ||
            !deliveryDetails.pincode.trim()
        ) {

            alert("Please fill all required delivery details.");

            return;

        }

        const order = {

            orderId:
                Math.floor(
                    Math.random() * 1000000
                ),

            userId:
                user?.id,

            customer: {

                name:
                    deliveryDetails.fullName,

                email:
                    user?.email,

                phone:
                    deliveryDetails.phone

            },

            deliveryDetails: {

                address:
                    deliveryDetails.address,

                landmark:
                    deliveryDetails.landmark,

                city:
                    deliveryDetails.city,

                pincode:
                    deliveryDetails.pincode,

                comments:
                    deliveryDetails.comments

            },

            items,

            subtotal,

            tax,

            delivery,

            total:
                grandTotal,

            status:
                "Placed",

            date:
                new Date().toISOString()

        };

        try {

            await orderService.createOrder(
                order
            );

            await cartService.clearUserCart(
                user.id
            );

            dispatch(
                clearState()
            );

            navigate(
                "/order-success"
            );

        }
        catch (error) {

            console.error(
                "Order Error:",
                error
            );

            alert(
                "Unable to place order."
            );

        }

    };
    return (

        <section className="checkout-page">

            <div className="checkout-container">

                <h1>
                    Checkout
                </h1>

                {
                    items.length === 0 ?

                        (

                            <div className="empty-checkout">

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

                            <div className="checkout-layout">

                                {/* ===========================
                            DELIVERY DETAILS
                        =========================== */}

                                <div className="delivery-box">

                                    <h2>
                                        Delivery Details
                                    </h2>

                                    <div className="delivery-form">

                                        <input
                                            type="text"
                                            name="fullName"
                                            placeholder="Full Name"
                                            value={deliveryDetails.fullName}
                                            onChange={handleDeliveryChange}
                                        />

                                        <input
                                            type="text"
                                            name="phone"
                                            placeholder="Phone Number"
                                            value={deliveryDetails.phone}
                                            onChange={handleDeliveryChange}
                                        />

                                        <textarea
                                            name="address"
                                            placeholder="Delivery Address"
                                            rows="3"
                                            value={deliveryDetails.address}
                                            onChange={handleDeliveryChange}
                                        />

                                        <input
                                            type="text"
                                            name="landmark"
                                            placeholder="Landmark (Optional)"
                                            value={deliveryDetails.landmark}
                                            onChange={handleDeliveryChange}
                                        />

                                        <div className="address-row">

                                            <input
                                                type="text"
                                                name="city"
                                                placeholder="City"
                                                value={deliveryDetails.city}
                                                onChange={handleDeliveryChange}
                                            />

                                            <input
                                                type="text"
                                                name="pincode"
                                                placeholder="Pincode"
                                                value={deliveryDetails.pincode}
                                                onChange={handleDeliveryChange}
                                            />

                                        </div>

                                        <textarea
                                            name="comments"
                                            placeholder="Delivery Instructions / Comments"
                                            rows="3"
                                            value={deliveryDetails.comments}
                                            onChange={handleDeliveryChange}
                                        />

                                    </div>

                                </div>

                                {/* ===========================
                            ORDER ITEMS
                        =========================== */}

                                <div className="checkout-items">

                                    <h2>
                                        Your Order
                                    </h2>

                                    {

                                        items.map(

                                            (item) => (

                                                <div
                                                    className="checkout-card"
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

                                                    <div className="checkout-details">

                                                        <h3>
                                                            {item.name}
                                                        </h3>

                                                        {

                                                            item.selectedIngredients?.length > 0 &&

                                                            (

                                                                <p className="custom">

                                                                    Customized Pizza

                                                                </p>

                                                            )

                                                        }

                                                        <p>

                                                            ₹{item.price} / Pizza

                                                        </p>

                                                        <div className="checkout-qty">

                                                            <button

                                                                onClick={() =>

                                                                    changeQuantity(

                                                                        item,

                                                                        item.quantity - 1

                                                                    )

                                                                }

                                                            >

                                                                -

                                                            </button>

                                                            <span>

                                                                {item.quantity}

                                                            </span>

                                                            <button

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

                                                    </div>

                                                    <button

                                                        className="delete-btn"

                                                        onClick={() =>

                                                            dispatch(

                                                                removeCartItem(

                                                                    item.id

                                                                )

                                                            )

                                                        }

                                                    >

                                                        Remove

                                                    </button>

                                                </div>

                                            )

                                        )

                                    }

                                </div>
                                {/* ===========================
                            BILL SUMMARY
                        =========================== */}

                                <div className="bill-box">

                                    <h2>
                                        Bill Summary
                                    </h2>

                                    <div className="bill-row">

                                        <span>
                                            Subtotal
                                        </span>

                                        <strong>
                                            ₹{subtotal.toFixed(2)}
                                        </strong>

                                    </div>

                                    <div className="bill-row">

                                        <span>
                                            Tax (5%)
                                        </span>

                                        <strong>
                                            ₹{tax.toFixed(2)}
                                        </strong>

                                    </div>

                                    <div className="bill-row">

                                        <span>
                                            Delivery
                                        </span>

                                        <strong>
                                            FREE
                                        </strong>

                                    </div>

                                    <hr />

                                    <div className="bill-total">

                                        <span>
                                            Grand Total
                                        </span>

                                        <strong>
                                            ₹{grandTotal.toFixed(2)}
                                        </strong>

                                    </div>

                                    <button

                                        className="place-order-btn"

                                        onClick={placeOrder}

                                    >

                                        Place Order

                                    </button>

                                </div>

                            </div>

                        )

                }

            </div>

        </section>

    );

};

export default Checkout;