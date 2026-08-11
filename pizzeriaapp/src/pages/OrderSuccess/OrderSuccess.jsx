import { useNavigate } from "react-router-dom";
import {
    FaCheck,
    FaClipboardList,
    FaHashtag,
    FaRupeeSign,
    FaCalendarAlt,
    FaCommentDots,
    FaHome
} from "react-icons/fa";

import "./OrderSuccess.css";

const OrderSuccess = () => {

    const navigate = useNavigate();

    const order = JSON.parse(
        localStorage.getItem("lastOrder")
    );

    return (

        <section className="success-page">

            <div className="success-container">

                <div className="success-icon">
                    <FaCheck />
                </div>

                <h1>
                    Order Confirmed!
                </h1>

                <p className="success-message">
                    Thank you for your order.
                    Your pizza is being prepared.
                </p>

                {
                    order && (

                        <div className="order-details">

                            <h2>
                                <FaClipboardList />
                                Order Details
                            </h2>

                            <div className="detail-row">

                                <span>
                                    <FaHashtag />
                                    Order ID
                                </span>

                                <strong>
                                    #{order.orderId}
                                </strong>

                            </div>

                            <div className="detail-row">

                                <span>
                                    <FaRupeeSign />
                                    Total Paid
                                </span>

                                <strong>
                                    ₹{order.total}
                                </strong>

                            </div>

                            <div className="detail-row">

                                <span>
                                    <FaCalendarAlt />
                                    Date
                                </span>

                                <strong>
                                    {
                                        new Date(order.date)
                                            .toLocaleDateString()
                                    }
                                </strong>

                            </div>

                        </div>

                    )
                }

                <div className="success-actions">

                    <button
                        className="feedback-btn"
                        onClick={() => navigate("/feedback")}
                    >
                        <FaCommentDots />
                        Give Feedback
                    </button>

                    <button
                        className="home-btn"
                        onClick={() => navigate("/")}
                    >
                        <FaHome />
                        Continue Shopping
                    </button>

                </div>

            </div>

        </section>

    );

};

export default OrderSuccess;