import "./Footer.css";
import { Link } from "react-router-dom";
import {
    FaFacebookF,
    FaInstagram,
    FaTwitter,
    FaYoutube,
    FaMapMarkerAlt,
    FaPhoneAlt,
    FaEnvelope,
    FaArrowRight
} from "react-icons/fa";

const Footer = () => {
    return (
        <footer className="footer">

            {/* ================= FOOTER TOP ================= */}

            <div className="footer-container">

                {/* BRAND */}

                <div className="footer-brand">

                    <Link to="/" className="footer-logo">
                        <h2>Pizz<span>eria</span></h2>
                    </Link>

                    <p>
                        Freshly baked pizzas made with love, premium
                        ingredients and authentic flavors. Your perfect
                        pizza is just a slice away.
                    </p>

                    <div className="footer-socials">

                        <a href="#" aria-label="Facebook">
                            <FaFacebookF />
                        </a>

                        <a href="#" aria-label="Instagram">
                            <FaInstagram />
                        </a>

                        <a href="#" aria-label="Twitter">
                            <FaTwitter />
                        </a>

                        <a href="#" aria-label="Youtube">
                            <FaYoutube />
                        </a>

                    </div>

                </div>


                {/* QUICK LINKS */}

                <div className="footer-column">

                    <h3>Quick Links</h3>

                    <ul>
                        <li>
                            <Link to="/">Home</Link>
                        </li>

                        <li>
                            <Link to="/about">About Us</Link>
                        </li>

                        <li>
                            <Link to="/order-pizza">Order Pizza</Link>
                        </li>

                        <li>
                            <Link to="/build-pizza">Build Your Pizza</Link>
                        </li>

                        <li>
                            <Link to="/contact">Contact</Link>
                        </li>
                    </ul>

                </div>


                {/* CONTACT */}

                <div className="footer-column contact-column">

                    <h3>Contact Us</h3>

                    <div className="contact-item">

                        <FaMapMarkerAlt />

                        <p>
                            123 Food Street,<br />
                            New Delhi, India
                        </p>

                    </div>

                    <div className="contact-item">

                        <FaPhoneAlt />

                        <p>+91 78765 83210</p>

                    </div>

                    <div className="contact-item">

                        <FaEnvelope />

                        <p>demo123@pizzeria.com</p>

                    </div>

                </div>


                {/* NEWSLETTER */}

                <div className="footer-column newsletter">

                    <h3>Stay Updated</h3>

                    <p>
                        Subscribe to get the latest offers,
                        new pizzas and exclusive deals.
                    </p>

                    <div className="subscribe-box">

                        <input
                            type="email"
                            placeholder="Your email address"
                        />

                        <button>
                            <FaArrowRight />
                        </button>

                    </div>

                </div>

            </div>


            {/*  FOOTER BOTTOM  */}

            <div className="footer-bottom">

                <p>
                    © 2026 <span>Pizzeria</span>. All Rights Reserved.
                </p>

                <div className="footer-bottom-links">

                    <Link to="/privacy-policy">
                        Privacy Policy
                    </Link>

                    <Link to="/terms">
                        Terms & Conditions
                    </Link>

                </div>

            </div>

        </footer>
    );
};

export default Footer;