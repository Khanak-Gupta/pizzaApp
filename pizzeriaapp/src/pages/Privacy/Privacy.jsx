import { useEffect } from "react";

import "./Privacy.css";

const Privacy = () => {
    return (
        <div className="legal-page">

            <div className="legal-header">
                <h1>Privacy Policy</h1>
                <p>
                    Your privacy matters to us. Learn how Pizzeria collects,
                    uses and protects your information.
                </p>
                <span>Last Updated: August 2026</span>
            </div>

            <div className="legal-content">

                <section>
                    <h2>1. Introduction</h2>

                    <p>
                        Welcome to Pizzeria. We respect your privacy and are
                        committed to protecting the information you provide
                        while using our website and services.
                    </p>

                    <p>
                        This Privacy Policy explains what information we may
                        collect, how we use it, and how we protect your
                        information when you use the Pizzeria application.
                    </p>
                </section>

                <section>
                    <h2>2. Information We Collect</h2>

                    <p>
                        When you use our services, we may collect information
                        such as:
                    </p>

                    <ul>
                        <li>Name and contact information</li>
                        <li>Email address</li>
                        <li>Phone number</li>
                        <li>Delivery address</li>
                        <li>Account login information</li>
                        <li>Order and purchase information</li>
                        <li>Cart and saved pizza preferences</li>
                    </ul>
                </section>

                <section>
                    <h2>3. How We Use Your Information</h2>

                    <p>
                        The information we collect may be used to:
                    </p>

                    <ul>
                        <li>Create and manage your account</li>
                        <li>Process and deliver your orders</li>
                        <li>Provide customer support</li>
                        <li>Improve our website and services</li>
                        <li>Send important order notifications</li>
                        <li>Prevent fraudulent or unauthorized activity</li>
                    </ul>
                </section>

                <section>
                    <h2>4. Payment Information</h2>

                    <p>
                        Payments made through Pizzeria may be processed by
                        third-party payment providers. We do not intentionally
                        store complete debit or credit card details on our
                        servers.
                    </p>

                    <p>
                        Payment providers may process your payment information
                        according to their own privacy policies and security
                        practices.
                    </p>
                </section>

                <section>
                    <h2>5. Cookies</h2>

                    <p>
                        Pizzeria may use cookies and similar technologies to
                        improve your experience, remember preferences, manage
                        sessions, and understand how users interact with our
                        application.
                    </p>
                </section>

                <section>
                    <h2>6. Information Security</h2>

                    <p>
                        We take reasonable measures to protect your personal
                        information from unauthorized access, alteration,
                        disclosure, or destruction.
                    </p>

                    <p>
                        However, no internet-based service can guarantee
                        complete security of information.
                    </p>
                </section>

                <section>
                    <h2>7. Third-Party Services</h2>

                    <p>
                        Our application may use third-party services for
                        payment processing, authentication, analytics,
                        delivery, or other functionality. These services may
                        collect or process information according to their own
                        privacy policies.
                    </p>
                </section>

                <section>
                    <h2>8. Your Rights</h2>

                    <p>
                        Depending on applicable laws, you may have the right to
                        access, update, correct, or request deletion of your
                        personal information.
                    </p>

                    <p>
                        You may contact us if you have questions about the
                        information associated with your account.
                    </p>
                </section>

                <section>
                    <h2>9. Children's Privacy</h2>

                    <p>
                        Pizzeria is not intended to knowingly collect personal
                        information from children without appropriate
                        authorization.
                    </p>
                </section>

                <section>
                    <h2>10. Changes to This Policy</h2>

                    <p>
                        We may update this Privacy Policy from time to time.
                        Any changes will be reflected on this page along with
                        an updated date.
                    </p>
                </section>

                <section>
                    <h2>11. Contact Us</h2>

                    <p>
                        If you have questions about this Privacy Policy,
                        please contact us:
                    </p>

                    <div className="contact-box">
                        <p><strong>Email:</strong> demo123@pizzeria.com</p>
                        <p><strong>Phone:</strong> +91 78765 83210</p>
                    </div>
                </section>

            </div>

        </div>
    );
};

export default Privacy;