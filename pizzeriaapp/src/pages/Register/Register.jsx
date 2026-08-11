import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
    FaUserPlus,
    FaPizzaSlice,
    FaCheese,
    FaTruck
} from "react-icons/fa";

import api from "../../services/api";
import "./Register.css";

const Register = () => {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: ""
    });

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    // HANDLE INPUT

    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });

        setError("");
        setSuccess("");

    };

    // HANDLE REGISTER

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");
        setSuccess("");

        // VALIDATION

        if (
            !formData.name ||
            !formData.email ||
            !formData.phone ||
            !formData.password ||
            !formData.confirmPassword
        ) {

            setError("Please fill all the fields.");
            return;

        }

        if (formData.password.length < 6) {

            setError(
                "Password must be at least 6 characters."
            );

            return;

        }

        if (
            formData.password !==
            formData.confirmPassword
        ) {

            setError("Passwords do not match.");
            return;

        }

        try {

            setLoading(true);

            // CHECK EXISTING USER

            const checkResponse = await api.get(
                "/users",
                {
                    params: {
                        email: formData.email
                    }
                }
            );

            const existingUsers = checkResponse.data;

            if (existingUsers.length > 0) {

                setError(
                    "An account with this email already exists."
                );

                return;

            }

            // CREATE USER

            const newUser = {
                name: formData.name,
                email: formData.email,
                phone: formData.phone,
                password: formData.password
            };

            const response = await api.post(
                "/users",
                newUser
            );

            console.log(
                "Registered User:",
                response.data
            );

            setSuccess(
                "Registration successful! Redirecting to login..."
            );

            setFormData({
                name: "",
                email: "",
                phone: "",
                password: "",
                confirmPassword: ""
            });

            setTimeout(() => {

                navigate("/login");

            }, 1500);

        } catch (error) {

            console.error(
                "Registration Error:",
                error
            );

            setError(
                "Something went wrong. Please try again."
            );

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="register-page">

            <div className="register-container">

                {/* LEFT SIDE */}

                <div className="register-info">

                    <div className="register-logo">
                        <FaUserPlus />
                    </div>

                    <h1>
                        Welcome to
                        <span> Pizzeria</span>
                    </h1>

                    <p>
                        Create your account and start enjoying
                        freshly baked pizzas made with premium
                        ingredients and authentic flavors.
                    </p>

                    <div className="register-features">

                        <div>

                            <span>
                                <FaPizzaSlice />
                            </span>

                            <p>
                                Order your favorite pizzas
                            </p>

                        </div>

                        <div>

                            <span>
                                <FaCheese />
                            </span>

                            <p>
                                Customize your own pizza
                            </p>

                        </div>

                        <div>

                            <span>
                                <FaTruck />
                            </span>

                            <p>
                                Fast and easy delivery
                            </p>

                        </div>

                    </div>

                </div>

                {/* REGISTER FORM */}

                <div className="register-box">

                    <div className="register-heading">

                        <h2>
                            Create Account
                        </h2>

                        <p>
                            Join Pizzeria today!
                        </p>

                    </div>

                    {error && (

                        <div className="register-error">
                            {error}
                        </div>

                    )}

                    {success && (

                        <div className="register-success">
                            {success}
                        </div>

                    )}

                    <form onSubmit={handleSubmit}>

                        <div className="register-form-group">

                            <label htmlFor="name">
                                Full Name
                            </label>

                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter your full name"
                                autoComplete="name"
                            />

                        </div>

                        <div className="register-form-group">

                            <label htmlFor="email">
                                Email Address
                            </label>

                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter your email"
                                autoComplete="email"
                            />

                        </div>

                        <div className="register-form-group">

                            <label htmlFor="phone">
                                Phone Number
                            </label>

                            <input
                                type="tel"
                                id="phone"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="Enter your phone number"
                                autoComplete="tel"
                            />

                        </div>

                        <div className="register-form-group">

                            <label htmlFor="password">
                                Password
                            </label>

                            <input
                                type="password"
                                id="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Create a password"
                                autoComplete="new-password"
                            />

                        </div>

                        <div className="register-form-group">

                            <label htmlFor="confirmPassword">
                                Confirm Password
                            </label>

                            <input
                                type="password"
                                id="confirmPassword"
                                name="confirmPassword"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                placeholder="Confirm your password"
                                autoComplete="new-password"
                            />

                        </div>

                        <button
                            type="submit"
                            className="register-submit"
                            disabled={loading}
                        >

                            {
                                loading
                                    ? "Creating Account..."
                                    : "Create Account"
                            }

                        </button>

                    </form>

                    <div className="register-login">

                        <p>
                            Already have an account?
                        </p>

                        <Link to="/login">
                            Login
                        </Link>

                    </div>

                </div>

            </div>

        </div>

    );

};

export default Register;