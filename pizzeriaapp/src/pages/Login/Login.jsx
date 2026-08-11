import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { login } from "../../redux/slices/authSlice";
import api from "../../services/api";
import "./Login.css";

const Login = () => {

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);


    // HANDLE INPUT

    const handleChange = (e) => {

        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });

        setError("");
    };


    // HANDLE LOGIN

    const handleSubmit = async (e) => {

        e.preventDefault();

        setError("");


        // VALIDATION
        if (!formData.email || !formData.password) {

            setError("Please enter email and password.");

            return;
        }


        try {

            setLoading(true);
            // FIND USER
            const response = await api.get("/users", {
                params: {
                    email: formData.email,
                    password: formData.password
                }

            });

            const users = response.data;


            // USER NOT FOUND
            if (users.length === 0) {

                setError("Invalid email or password.");
                return;
            }

            // USER FOUND
            const user = users[0];

            console.log("Logged in user:", user);

            // STORE USER
            // Do NOT store password
            const loggedInUser = {
                id: user.id,
                name: user.name,
                email: user.email,
                phone: user.phone
            };
            // Store user in Redux
            dispatch(login(loggedInUser));


            // REDIRECT
            navigate("/");

        } catch (error) {
            console.error("Login Error:", error);
            setError(
                "Unable to connect to the server. Please try again."
            );

        } finally {

            setLoading(false);

        }

    };


    return (

        <div className="login-page">

            <div className="login-container">


                {/* LEFT SIDE */}

                <div className="login-info">

                    <h1>
                        Welcome Back to
                        <span> Pizzeria</span>
                    </h1>

                    <p>
                        Login to your account and continue enjoying
                        freshly baked pizzas, custom creations, and
                        delicious deals.
                    </p>


                    <div className="login-features">

                        <div>
                            <span>#</span>

                            <p>
                                Order your favorite pizza
                            </p>
                        </div>


                        <div>
                            <span>#</span>

                            <p>
                                Build your own pizza
                            </p>
                        </div>


                        <div>
                            <span>#</span>

                            <p>
                                Track your orders easily
                            </p>
                        </div>

                    </div>

                </div>


                {/* LOGIN BOX */}

                <div className="login-box">

                    <div className="login-heading">

                        <h2>
                            Login
                        </h2>

                        <p>
                            Sign in to continue to Pizzeria
                        </p>

                    </div>


                    {/* ERROR */}

                    {error && (
                        <div className="login-error">
                            {error}
                        </div>
                    )}

                    {/* FORM */}

                    <form onSubmit={handleSubmit}>


                        {/* EMAIL */}

                        <div className="login-form-group">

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


                        {/* PASSWORD */}

                        <div className="login-form-group">

                            <label htmlFor="password">
                                Password
                            </label>

                            <input
                                type="password"
                                id="password"
                                name="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="Enter your password"
                                autoComplete="current-password"
                            />

                        </div>


                        {/* LOGIN BUTTON */}

                        <button
                            type="submit"
                            className="login-submit"
                            disabled={loading}
                        >

                            {loading
                                ? "Logging in..."
                                : "Login"
                            }

                        </button>

                    </form>


                    {/* REGISTER */}
                    <div className="login-register">

                        <p>
                            Don't have an account?
                        </p>

                        <Link to="/register">
                            Create Account
                        </Link>

                    </div>

                </div>

            </div>

        </div>

    );
};

export default Login;