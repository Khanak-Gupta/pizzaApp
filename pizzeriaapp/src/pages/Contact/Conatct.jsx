import "./Contact.css";

import {
    FaMapMarkerAlt,
    FaPhoneAlt,
    FaEnvelope,
    FaClock,
    FaFacebookF,
    FaInstagram,
    FaTwitter
} from "react-icons/fa";

const Conatct = () => {
    return (
        <div className="contact-page">

            {/* HEADER */}

            <div className="contact-header">

                <h1>Contact Us</h1>

                <p>
                    Have a question, suggestion, or simply want to say hello?
                    We'd love to hear from you.
                </p>

            </div>


            {/* CONTACT CONTENT */}

            <div className="contact-container">


                {/* LEFT SIDE */}

                <div className="contact-info">

                    <h2>Let's Talk</h2>

                    <p className="contact-description">
                        Whether you have a question about our pizzas, your
                        order, delivery, or anything else, our team is here
                        to help.
                    </p>


                    {/* Address */}

                    <div className="contact-info-item">

                        <div className="contact-icon">
                            <FaMapMarkerAlt />
                        </div>

                        <div>
                            <h3>Visit Us</h3>

                            <p>
                                123 Food Street,
                                <br />
                                New Delhi, India
                            </p>
                        </div>

                    </div>


                    {/* Phone */}

                    <div className="contact-info-item">

                        <div className="contact-icon">
                            <FaPhoneAlt />
                        </div>

                        <div>
                            <h3>Call Us</h3>

                            <p>
                                +91 78765 83210
                            </p>
                        </div>

                    </div>


                    {/* Email */}

                    <div className="contact-info-item">

                        <div className="contact-icon">
                            <FaEnvelope />
                        </div>

                        <div>
                            <h3>Email Us</h3>

                            <p>
                                demo123@pizzeria.com
                            </p>
                        </div>

                    </div>


                    {/* Opening Hours */}

                    <div className="contact-info-item">

                        <div className="contact-icon">
                            <FaClock />
                        </div>

                        <div>
                            <h3>Opening Hours</h3>

                            <p>
                                Monday - Sunday
                                <br />
                                11:00 AM - 11:00 PM
                            </p>
                        </div>

                    </div>


                    {/* Social Media */}

                    <div className="contact-socials">

                        <h3>Follow Us</h3>

                        <div className="social-icons">

                            <a href="#" aria-label="Facebook">
                                <FaFacebookF />
                            </a>

                            <a href="#" aria-label="Instagram">
                                <FaInstagram />
                            </a>

                            <a href="#" aria-label="Twitter">
                                <FaTwitter />
                            </a>

                        </div>

                    </div>

                </div>


                {/* RIGHT SIDE FORM */}

                <div className="contact-form-box">

                    <h2>Send Us a Message</h2>

                    <p>
                        Fill out the form below and we'll get back to you
                        as soon as possible.
                    </p>


                    <form>

                        <div className="form-row">

                            <div className="form-group">

                                <label htmlFor="name">
                                    Your Name
                                </label>

                                <input
                                    type="text"
                                    id="name"
                                    placeholder="Enter your name"
                                />

                            </div>


                            <div className="form-group">

                                <label htmlFor="email">
                                    Email Address
                                </label>

                                <input
                                    type="email"
                                    id="email"
                                    placeholder="Enter your email"
                                />

                            </div>

                        </div>


                        <div className="form-group">

                            <label htmlFor="phone">
                                Phone Number
                            </label>

                            <input
                                type="tel"
                                id="phone"
                                placeholder="Enter your phone number"
                            />

                        </div>


                        <div className="form-group">

                            <label htmlFor="subject">
                                Subject
                            </label>

                            <input
                                type="text"
                                id="subject"
                                placeholder="What is this about?"
                            />

                        </div>


                        <div className="form-group">

                            <label htmlFor="message">
                                Message
                            </label>

                            <textarea
                                id="message"
                                rows="5"
                                placeholder="Write your message..."
                            ></textarea>

                        </div>


                        <button
                            type="submit"
                            className="contact-submit-btn"
                        >
                            Send Message
                        </button>

                    </form>

                </div>

            </div>


            {/* NEWSLETTER */}

            <div className="contact-newsletter">

                <div>

                    <h2>Stay Updated</h2>

                    <p>
                        Subscribe to get the latest offers, new pizzas
                        and exclusive deals.
                    </p>

                </div>

                <div className="contact-subscribe">

                    <input
                        type="email"
                        placeholder="Your email address"
                    />

                    <button type="button">
                        Subscribe
                    </button>

                </div>

            </div>

        </div>
    );
};

export default Conatct;