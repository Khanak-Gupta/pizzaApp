import { useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { logout } from "../../../redux/slices/authSlice";
import {
    fetchCart,
    clearState
} from "../../../redux/slices/cartSlice";

import {
    FaShoppingCart,
    FaBars,
    FaTimes,
    FaUserCircle
} from "react-icons/fa";

import logo from "../../../assets/logo-Photo.png";

import "./Navbar.css";

const Navbar = () => {

    const navigate = useNavigate();

    const dispatch = useDispatch();

    const { user, isAuthenticated } = useSelector(
        (state) => state.auth
    );

    const {
        totalItems,
        totalAmount
    } = useSelector(
        (state) => state.cart
    );

    const [menuOpen, setMenuOpen] = useState(false);
    // LOAD USER CART
    useEffect(() => {

        if (isAuthenticated && user) {

            dispatch(fetchCart(user.id));

        }

    }, [dispatch, isAuthenticated, user]);

    // LOGOUT
    const handleLogout = () => {

        dispatch(logout());

        dispatch(clearState());

        setMenuOpen(false);

        navigate("/login");

    };

    // NAVIGATION
    const handleNavigation = (path) => {

        setMenuOpen(false);

        navigate(path);

    };

    return (

        <nav className="navbar">

            {/* 
                LOGO
             */}

            <Link
                to="/"
                className="logo"
                onClick={() => setMenuOpen(false)}
            >

                <img
                    src={logo}
                    alt="Pizzeria"
                    className="logo-image"
                />

                <h2>Pizzeria</h2>

            </Link>

            {/* NAV LINKS */}

            <div
                className={`nav-links ${menuOpen ? "active" : ""
                    }`}
            >

                <NavLink
                    to="/"
                    onClick={() => setMenuOpen(false)}
                >
                    Home
                </NavLink>

                <NavLink
                    to="/order-pizza"
                    onClick={() => setMenuOpen(false)}
                >
                    Order Pizza
                </NavLink>

                <NavLink
                    to="/build-pizza"
                    onClick={() => setMenuOpen(false)}
                >
                    Build Pizza
                </NavLink>

                <NavLink
                    to="/about"
                    onClick={() => setMenuOpen(false)}
                >
                    About
                </NavLink>

                <NavLink
                    to="/contact"
                    onClick={() => setMenuOpen(false)}
                >
                    Contact
                </NavLink>

                {/* MOBILE AUTH */}

                {!isAuthenticated && (

                    <div className="mobile-auth">

                        <button
                            className="mobile-login-btn"
                            onClick={() =>
                                handleNavigation("/login")
                            }
                        >
                            Login
                        </button>

                        <button
                            className="mobile-register-btn"
                            onClick={() =>
                                handleNavigation("/register")
                            }
                        >
                            Register
                        </button>

                    </div>

                )}

                {/* MOBILE LOGOUT */}

                {isAuthenticated && (

                    <button
                        className="mobile-logout"
                        onClick={handleLogout}
                    >
                        Logout
                    </button>

                )}

            </div>

            {/* RIGHT SECTION */}

            <div className="nav-right">

                {!isAuthenticated && (

                    <>

                        <button
                            className="login-btn"
                            onClick={() =>
                                navigate("/login")
                            }
                        >
                            Login
                        </button>

                        <button
                            className="register-btn"
                            onClick={() =>
                                navigate("/register")
                            }
                        >
                            Register
                        </button>

                    </>

                )}

                {isAuthenticated && (

                    <div className="profile-nav">

                        <button
                            className="profile-btn"
                            onClick={() =>
                                navigate("/profile")
                            }
                        >

                            <FaUserCircle />

                            <span>
                                {user?.name}
                            </span>

                        </button>

                        <button
                            className="logout-btn"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>

                    </div>

                )}

                {/* CART */}

                <Link
                    to="/cart"
                    className="cart-btn"
                >

                    <FaShoppingCart />

                    <span className="badge">

                        {totalItems}

                    </span>

                    <span className="price">

                        ₹{totalAmount}

                    </span>

                </Link>

            </div>

            {/* HAMBURGER */}

            <button
                className="hamburger"
                onClick={() =>
                    setMenuOpen(!menuOpen)
                }
                aria-label="Toggle navigation menu"
            >

                {
                    menuOpen
                        ? <FaTimes />
                        : <FaBars />
                }

            </button>

        </nav>

    );

};

export default Navbar;