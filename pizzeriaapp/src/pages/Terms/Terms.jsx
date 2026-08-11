import { useEffect } from "react";
import "./Terms.css";

const Terms = () => {
    return (
        <div className="legal-page">

            <div className="legal-header">
                <h1>Terms & Conditions</h1>

                <p>
                    Please read these terms carefully before using
                    Pizzeria's website and services.
                </p>

                <span>Last Updated: August 2026</span>
            </div>

            <div className="legal-content">

                <section>
                    <h2>1. Acceptance of Terms</h2>

                    <p>
                        By accessing or using Pizzeria, you agree to comply
                        with these Terms & Conditions. If you do not agree
                        with these terms, please do not use our services.
                    </p>
                </section>

                <section>
                    <h2>2. Using Our Services</h2>

                    <p>
                        Pizzeria allows customers to browse pizzas, customize
                        pizzas, place orders, manage their accounts, and
                        access other food-related services.
                    </p>

                    <p>
                        You agree to provide accurate information when
                        creating an account or placing an order.
                    </p>
                </section>

                <section>
                    <h2>3. User Accounts</h2>

                    <p>
                        Some features may require you to create an account.
                        You are responsible for maintaining the
                        confidentiality of your account information.
                    </p>

                    <p>
                        You are responsible for activities performed through
                        your account and should notify us if you believe your
                        account has been accessed without authorization.
                    </p>
                </section>

                <section>
                    <h2>4. Placing Orders</h2>

                    <p>
                        When placing an order, you must provide accurate
                        delivery and contact information.
                    </p>

                    <p>
                        An order is considered accepted once confirmation has
                        been provided by Pizzeria.
                    </p>

                    <p>
                        We reserve the right to refuse or cancel an order
                        because of product availability, incorrect pricing,
                        technical problems, or other reasonable circumstances.
                    </p>
                </section>

                <section>
                    <h2>5. Pizza Customization</h2>

                    <p>
                        Pizzeria may allow customers to customize their pizzas
                        by selecting different sizes, toppings, sauces,
                        cheeses, and other available ingredients.
                    </p>

                    <p>
                        The final price may change depending on the
                        customization selected.
                    </p>
                </section>

                <section>
                    <h2>6. Pricing and Payments</h2>

                    <p>
                        Prices displayed on the website are subject to change
                        without prior notice.
                    </p>

                    <p>
                        Applicable taxes, delivery charges, discounts, and
                        other fees may be added to the final order amount.
                    </p>

                    <p>
                        Payments may be processed through third-party payment
                        providers. Additional terms from the payment provider
                        may apply.
                    </p>
                </section>

                <section>
                    <h2>7. Cancellation and Refunds</h2>

                    <p>
                        Orders may only be cancelled within the time period
                        allowed by Pizzeria's cancellation policy.
                    </p>

                    <p>
                        Refund eligibility may depend on the order status,
                        payment method, cancellation reason, and applicable
                        policies.
                    </p>
                </section>

                <section>
                    <h2>8. Delivery</h2>

                    <p>
                        We aim to deliver orders within the estimated delivery
                        time displayed at checkout.
                    </p>

                    <p>
                        Delivery times may vary because of traffic, weather,
                        high order volume, location, or other circumstances
                        outside our control.
                    </p>
                </section>

                <section>
                    <h2>9. Food Allergies</h2>

                    <p>
                        Customers are responsible for informing Pizzeria
                        about any food allergies or dietary requirements
                        before placing an order.
                    </p>

                    <p>
                        Although we take reasonable precautions, our kitchen
                        may handle ingredients that contain common allergens.
                    </p>
                </section>

                <section>
                    <h2>10. Prohibited Activities</h2>

                    <p>
                        You agree not to:
                    </p>

                    <ul>
                        <li>Use the website for unlawful purposes</li>
                        <li>Provide false account information</li>
                        <li>Attempt to gain unauthorized access</li>
                        <li>Interfere with website functionality</li>
                        <li>Abuse promotional offers or discounts</li>
                        <li>Use automated methods to misuse the service</li>
                    </ul>
                </section>

                <section>
                    <h2>11. Intellectual Property</h2>

                    <p>
                        The Pizzeria name, logo, website design, content,
                        graphics, images, text, and other materials are
                        protected by applicable intellectual property laws.
                    </p>

                    <p>
                        You may not copy, reproduce, distribute, or modify
                        our content without appropriate permission.
                    </p>
                </section>

                <section>
                    <h2>12. Limitation of Liability</h2>

                    <p>
                        Pizzeria will make reasonable efforts to keep its
                        services available and accurate. However, we do not
                        guarantee that the website will always be available,
                        error-free, or uninterrupted.
                    </p>
                </section>

                <section>
                    <h2>13. Changes to These Terms</h2>

                    <p>
                        We may update these Terms & Conditions from time to
                        time. Updated terms will be posted on this page.
                    </p>
                </section>

                <section>
                    <h2>14. Contact Us</h2>

                    <p>
                        If you have questions about these Terms & Conditions,
                        please contact us.
                    </p>

                    <div className="contact-box">
                        <p><strong>Email:</strong> hello@pizzahouse.com</p>
                        <p><strong>Phone:</strong> +91 98765 43210</p>
                    </div>
                </section>

            </div>

        </div>
    );
};

export default Terms;