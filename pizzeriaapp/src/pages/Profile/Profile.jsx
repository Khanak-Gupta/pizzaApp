import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
    FaUserCircle,
    FaEdit,
    FaSave,
    FaTimes,
    FaEnvelope,
    FaPhone,
    FaUser,
    FaShoppingBag,
    FaCheckCircle,
    FaMoneyBillWave
} from "react-icons/fa";

import orderService from "../../services/orderService";

import "./Profile.css";

const API_URL = import.meta.env.VITE_API_URL;


const Profile = () => {

    const navigate = useNavigate();

    // ===========================
    // USER STATE
    // ===========================

    const [user, setUser] = useState(null);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: ""
    });


    // ===========================
    // ORDER STATE
    // ===========================

    const [orders, setOrders] = useState([]);

    const [ordersLoading, setOrdersLoading] = useState(true);


    // ===========================
    // UI STATE
    // ===========================

    const [editing, setEditing] = useState(false);

    const [loading, setLoading] = useState(true);

    const [saving, setSaving] = useState(false);

    const [error, setError] = useState("");

    const [success, setSuccess] = useState("");


    // ===========================
    // GET LOGGED IN USER
    // ===========================

    useEffect(() => {

        const storedUser =
            localStorage.getItem("loggedInUser");


        if (!storedUser) {

            navigate("/login");

            return;

        }


        try {

            const loggedInUser =
                JSON.parse(storedUser);

            setUser(loggedInUser);

            // Fetch user profile
            fetchUser(loggedInUser.id);

            // Fetch user's orders
            fetchOrders(loggedInUser.id);

        } catch (error) {

            console.error(error);

            localStorage.removeItem("loggedInUser");

            navigate("/login");

        }

    }, [navigate]);


    // ===========================
    // FETCH PARTICULAR USER
    // ===========================

    const fetchUser = async (id) => {

        try {

            setLoading(true);

            const response = await axios.get(
                `${API_URL}/users/${id}`
            );

            const userData = response.data;

            setUser(userData);

            setFormData({
                name: userData.name || "",
                email: userData.email || "",
                phone: userData.phone || ""
            });

        } catch (error) {

            console.error(
                "Profile Fetch Error:",
                error
            );

            setError(
                "Unable to load your profile."
            );

        } finally {

            setLoading(false);

        }

    };


    // ===========================
    // FETCH USER ORDERS
    // ===========================

    const fetchOrders = async (userId) => {

        try {

            setOrdersLoading(true);

            const data =
                await orderService.getUserOrders(userId);

            setOrders(
                Array.isArray(data)
                    ? data
                    : []
            );

        } catch (error) {

            console.error(
                "Orders Fetch Error:",
                error
            );

            setOrders([]);

        } finally {

            setOrdersLoading(false);

        }

    };


    // ===========================
    // HANDLE INPUT
    // ===========================

    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });

        setError("");

        setSuccess("");

    };


    // ===========================
    // EDIT PROFILE
    // ===========================

    const handleEdit = () => {

        setEditing(true);

        setError("");

        setSuccess("");

    };


    // ===========================
    // CANCEL EDIT
    // ===========================

    const handleCancel = () => {

        setFormData({
            name: user?.name || "",
            email: user?.email || "",
            phone: user?.phone || ""
        });

        setEditing(false);

        setError("");

        setSuccess("");

    };


    // ===========================
    // UPDATE PROFILE
    // ===========================

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");

        setSuccess("");


        // ===========================
        // VALIDATION
        // ===========================

        if (
            !formData.name.trim() ||
            !formData.email.trim() ||
            !formData.phone.trim()
        ) {

            setError(
                "Please fill all the fields."
            );

            return;

        }


        try {

            setSaving(true);


            // ===========================
            // UPDATE USER
            // ===========================

            const response = await axios.patch(
                `${API_URL}/users/${user.id}`,
                {
                    name: formData.name,
                    email: formData.email,
                    phone: formData.phone
                }
            );


            const updatedUser = response.data;


            // ===========================
            // UPDATE STATE
            // ===========================

            setUser(updatedUser);


            // ===========================
            // UPDATE LOCAL STORAGE
            // ===========================

            const loggedInUser = {

                id: updatedUser.id,

                name: updatedUser.name,

                email: updatedUser.email,

                phone: updatedUser.phone

            };


            localStorage.setItem(
                "loggedInUser",
                JSON.stringify(loggedInUser)
            );


            // ===========================
            // UPDATE NAVBAR
            // ===========================

            window.dispatchEvent(
                new Event("authChanged")
            );


            setEditing(false);

            setSuccess(
                "Profile updated successfully!"
            );

        } catch (error) {

            console.error(
                "Profile Update Error:",
                error
            );

            setError(
                "Unable to update profile. Please try again."
            );

        } finally {

            setSaving(false);

        }

    };


    // ===========================
    // LOADING
    // ===========================

    if (loading) {

        return (

            <div className="profile-page">

                <div className="profile-loading">

                    Loading profile...

                </div>

            </div>

        );

    }


    // ===========================
    // RENDER
    // ===========================

   return (
    <div className="profile-page">

        <div className="profile-container">

            {/* =====================================================
                DASHBOARD HEADER
            ===================================================== */}

            <header className="dashboard-top">

                <div className="dashboard-user">

                    <div className="profile-avatar">
                        <FaUserCircle />
                    </div>

                    <div>
                        <span className="dashboard-label">
                            CUSTOMER DASHBOARD
                        </span>

                        <h1>
                            Welcome, {user?.name || "Customer"}
                        </h1>

                        <p>
                            Manage your profile and keep track of your pizza orders.
                        </p>
                    </div>

                </div>

            </header>


            {/* =====================================================
                DASHBOARD LAYOUT
            ===================================================== */}

            <div className="dashboard-layout">


                {/* =================================================
                    SIDEBAR
                ================================================= */}

                <aside className="dashboard-sidebar">

                    {/* PROFILE SUMMARY */}

                    <div className="sidebar-profile">

                        <div className="sidebar-avatar">
                            <FaUserCircle />
                        </div>

                        <h3>
                            {user?.name || "Customer"}
                        </h3>

                        <p>
                            {user?.email || "No email available"}
                        </p>

                    </div>


                    {/* NAVIGATION */}

                    <nav className="dashboard-nav">

                        <button
                            type="button"
                            className="active"
                            onClick={() => {
                                document
                                    .getElementById("profile-section")
                                    ?.scrollIntoView({
                                        behavior: "smooth",
                                        block: "start"
                                    });
                            }}
                        >

                            <FaUser />

                            <span>
                                Profile
                            </span>

                        </button>


                        <button
                            type="button"
                            onClick={() => {
                                document
                                    .getElementById("orders-section")
                                    ?.scrollIntoView({
                                        behavior: "smooth",
                                        block: "start"
                                    });
                            }}
                        >

                            <FaShoppingBag />

                            <span>
                                My Orders
                            </span>

                            <small>
                                {orders.length}
                            </small>

                        </button>


                        <button
                            type="button"
                            onClick={() => {
                                document
                                    .getElementById("account-section")
                                    ?.scrollIntoView({
                                        behavior: "smooth",
                                        block: "start"
                                    });
                            }}
                        >

                            <FaUser />

                            <span>
                                Account
                            </span>

                        </button>

                    </nav>


                    {/* SIDEBAR FOOTER */}

                    <div className="sidebar-footer">

                        <span>
                            Pizzeria Account
                        </span>

                        <p>
                            Member since 2026
                        </p>

                    </div>

                </aside>



                {/* =================================================
                    MAIN CONTENT
                ================================================= */}

                <main className="dashboard-main">


                    {/* =================================================
                        STATISTICS
                    ================================================= */}

                    <section className="dashboard-stats">


                        {/* TOTAL ORDERS */}

                        <div className="stat-box">

                            <div className="stat-icon">
                                <FaShoppingBag />
                            </div>

                            <div className="stat-content">

                                <span>
                                    Total Orders
                                </span>

                                <strong>
                                    {orders.length}
                                </strong>

                            </div>

                        </div>


                        {/* COMPLETED ORDERS */}

                        <div className="stat-box">

                            <div className="stat-icon">
                                <FaCheckCircle />
                            </div>

                            <div className="stat-content">

                                <span>
                                    Completed
                                </span>

                                <strong>

                                    {
                                        orders.filter((order) => {

                                            const status =
                                                String(
                                                    order.status || ""
                                                )
                                                    .trim()
                                                    .toLowerCase();

                                            return (
                                                status === "completed" ||
                                                status === "delivered"
                                            );

                                        }).length
                                    }

                                </strong>

                            </div>

                        </div>


                        {/* TOTAL SPENT */}

                        <div className="stat-box">

                            <div className="stat-icon">
                                <FaMoneyBillWave />
                            </div>

                            <div className="stat-content">

                                <span>
                                    Total Spent
                                </span>

                                <strong>
                                    ₹
                                    {
                                        orders.reduce(
                                            (total, order) =>
                                                total +
                                                Number(
                                                    order.total || 0
                                                ),
                                            0
                                        )
                                    }
                                </strong>

                            </div>

                        </div>

                    </section>



                    {/* =================================================
                        PROFILE SECTION
                    ================================================= */}

                    <section
                        id="profile-section"
                        className="dashboard-section"
                    >

                        <div className="section-heading">

                            <div>

                                <span className="section-label">
                                    ACCOUNT
                                </span>

                                <h2>
                                    Personal Information
                                </h2>

                                <p>
                                    Manage your personal information and
                                    account details.
                                </p>

                            </div>


                            {!editing && (

                                <button
                                    type="button"
                                    className="edit-profile-btn"
                                    onClick={handleEdit}
                                >

                                    <FaEdit />

                                    Edit Profile

                                </button>

                            )}

                        </div>


                        {/* ERROR */}

                        {error && (

                            <div className="profile-error">
                                {error}
                            </div>

                        )}


                        {/* SUCCESS */}

                        {success && (

                            <div className="profile-success">
                                {success}
                            </div>

                        )}


                        {/* PROFILE FORM */}

                        <form
                            className="profile-form"
                            onSubmit={handleSubmit}
                        >

                            <div className="form-grid">


                                {/* NAME */}

                                <div className="profile-form-group">

                                    <label htmlFor="name">

                                        <FaUser />

                                        Full Name

                                    </label>

                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        disabled={!editing}
                                        placeholder="Enter your name"
                                    />

                                </div>


                                {/* EMAIL */}

                                <div className="profile-form-group">

                                    <label htmlFor="email">

                                        <FaEnvelope />

                                        Email Address

                                    </label>

                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        disabled={!editing}
                                        placeholder="Enter your email"
                                    />

                                </div>


                                {/* PHONE */}

                                <div className="profile-form-group">

                                    <label htmlFor="phone">

                                        <FaPhone />

                                        Phone Number

                                    </label>

                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        disabled={!editing}
                                        placeholder="Enter your phone number"
                                    />

                                </div>

                            </div>


                            {/* ACTION BUTTONS */}

                            {editing && (

                                <div className="profile-actions">

                                    <button
                                        type="button"
                                        className="cancel-profile-btn"
                                        onClick={handleCancel}
                                        disabled={saving}
                                    >

                                        <FaTimes />

                                        Cancel

                                    </button>


                                    <button
                                        type="submit"
                                        className="save-profile-btn"
                                        disabled={saving}
                                    >

                                        <FaSave />

                                        {saving
                                            ? "Saving..."
                                            : "Save Changes"
                                        }

                                    </button>

                                </div>

                            )}

                        </form>

                    </section>



                    {/* =================================================
                        ORDERS SECTION
                    ================================================= */}

                    <section
                        id="orders-section"
                        className="dashboard-section orders-section"
                    >

                        <div className="section-heading">

                            <div>

                                <span className="section-label">
                                    ORDER HISTORY
                                </span>

                                <h2>
                                    My Orders
                                </h2>

                                <p>
                                    View and track your previous pizza orders.
                                </p>

                            </div>


                            <span className="order-count">

                                {orders.length}

                                {orders.length === 1
                                    ? " Order"
                                    : " Orders"
                                }

                            </span>

                        </div>


                        {/* LOADING */}

                        {ordersLoading ? (

                            <div className="orders-loading">

                                Loading your orders...

                            </div>

                        ) : orders.length === 0 ? (

                            /* NO ORDERS */

                            <div className="no-orders">

                                <div className="empty-icon">
                                    <FaShoppingBag />
                                </div>

                                <h3>
                                    No orders yet
                                </h3>

                                <p>
                                    You haven't placed any orders.
                                    Start your pizza journey today.
                                </p>

                                <button
                                    type="button"
                                    onClick={() =>
                                        navigate("/order-pizza")
                                    }
                                >

                                    Order Pizza

                                </button>

                            </div>

                        ) : (

                            /* ORDERS */

                            <div className="orders-table">


                                {/* TABLE HEADER */}

                                <div className="orders-table-head">

                                    <span>
                                        ORDER
                                    </span>

                                    <span>
                                        DATE
                                    </span>

                                    <span>
                                        STATUS
                                    </span>

                                    <span>
                                        TOTAL
                                    </span>

                                </div>


                                {/* ORDER ROWS */}

                                {orders.map((order) => (

                                    <div
                                        className="order-row"
                                        key={order.id}
                                    >


                                        {/* ORDER */}

                                        <div className="order-info">

                                            <div className="order-icon">

                                                <FaShoppingBag />

                                            </div>

                                            <div>

                                                <strong>
                                                    #{order.orderId || order.id}
                                                </strong>

                                                <span>

                                                    {order.items?.length || 0}

                                                    {" "}

                                                    {order.items?.length === 1
                                                        ? "item"
                                                        : "items"
                                                    }

                                                </span>

                                            </div>

                                        </div>


                                        {/* DATE */}

                                        <div className="order-date">

                                            {order.date
                                                ? new Date(
                                                    order.date
                                                ).toLocaleDateString(
                                                    "en-IN",
                                                    {
                                                        day: "2-digit",
                                                        month: "short",
                                                        year: "numeric"
                                                    }
                                                )
                                                : "Unavailable"
                                            }

                                        </div>


                                        {/* STATUS */}

                                        <div>

                                            <span
                                                className={`order-status status-${String(
                                                    order.status || "placed"
                                                )
                                                    .toLowerCase()
                                                    .replace(/\s+/g, "-")}`}
                                            >

                                                {order.status || "Placed"}

                                            </span>

                                        </div>


                                        {/* TOTAL */}

                                        <strong className="order-total">

                                            ₹
                                            {Number(
                                                order.total || 0
                                            ).toLocaleString("en-IN")}

                                        </strong>

                                    </div>

                                ))}

                            </div>

                        )}

                    </section>



                    {/* =================================================
                        ACCOUNT SECTION
                    ================================================= */}

                    <section
                        id="account-section"
                        className="dashboard-section account-section"
                    >

                        <div className="section-heading">

                            <div>

                                <span className="section-label">
                                    ACCOUNT
                                </span>

                                <h2>
                                    Account Information
                                </h2>

                                <p>
                                    Information associated with your
                                    Pizzeria account.
                                </p>

                            </div>

                        </div>


                        <div className="account-grid">


                            {/* ACCOUNT ID */}

                            <div className="account-detail">

                                <span>
                                    Account ID
                                </span>

                                <strong>
                                    #{user?.id}
                                </strong>

                            </div>


                            {/* EMAIL */}

                            <div className="account-detail">

                                <span>
                                    Email
                                </span>

                                <strong>
                                    {user?.email || "Not available"}
                                </strong>

                            </div>


                            {/* PHONE */}

                            <div className="account-detail">

                                <span>
                                    Phone
                                </span>

                                <strong>
                                    {user?.phone || "Not available"}
                                </strong>

                            </div>


                            {/* MEMBER */}

                            <div className="account-detail">

                                <span>
                                    Account Type
                                </span>

                                <strong>
                                    Customer
                                </strong>

                            </div>

                        </div>

                    </section>



                    {/* =================================================
                        FOOTER ACTIONS
                    ================================================= */}

                    <div className="account-footer">

                        <div>

                            <span>
                                PIZZERIA CUSTOMER ACCOUNT
                            </span>

                            <p>
                                Thank you for being part of Pizzeria.
                            </p>

                        </div>


                        <button
                            type="button"
                            className="back-home-btn"
                            onClick={() => navigate("/")}
                        >

                            Back to Home

                        </button>

                    </div>

                </main>

            </div>

        </div>

    </div>
);

};

export default Profile;