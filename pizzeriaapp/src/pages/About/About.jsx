import "./About.css";
import React, {useEffect} from "react";

import ingredientsImg from "../../assets/images/ingredients.png";
import chefImg from "../../assets/images/chef.png";
import deliveryImg from "../../assets/images/delivery.png";

const About = () => {
  return (
    <div className="about-container">

      <div className="about-header">
        <h1>Our Story</h1>

        <p>
          Since 2015, Pizzeria has been serving handcrafted pizzas prepared
          using authentic Italian recipes, fresh ingredients, and traditional
          baking methods.
        </p>

        <p>
          Every pizza is made fresh to order with premium mozzarella,
          homemade dough, signature sauces, and carefully selected toppings
          that deliver the perfect taste in every bite.
        </p>

        <p>
          Our mission is simple — provide delicious food, exceptional
          service, and create memorable dining experiences for every
          customer.
        </p>
      </div>

      {/* Ingredients */}

      <div className="about-row">

        <div className="about-image">
          <img src={ingredientsImg} alt="Ingredients" />
        </div>

        <div className="about-content">
          <h2>Fresh Ingredients</h2>

          <p>
            We believe great pizzas begin with fresh ingredients. Every day
            we prepare fresh vegetables, homemade dough, premium cheese,
            authentic herbs and carefully selected toppings to ensure every
            slice is full of flavor.
          </p>
        </div>

      </div>

      {/* Chef */}

      <div className="about-row reverse">

        <div className="about-image">
          <img src={chefImg} alt="Chef" />
        </div>

        <div className="about-content">
          <h2>Our Expert Chefs</h2>

          <p>
            Our experienced chefs craft every pizza with passion and
            precision. From kneading the dough to baking in high
            temperatures, every step is carefully performed to deliver the
            authentic taste our customers love.
          </p>
        </div>

      </div>

      {/* Delivery */}

      <div className="about-row">

        <div className="about-image">
          <img src={deliveryImg} alt="Delivery" />
        </div>

        <div className="about-content">
          <h2>45 Minute Delivery</h2>

          <p>
            Hot, fresh and delicious pizzas delivered straight to your
            doorstep in just 45 minutes. Fast delivery with uncompromised
            quality is our promise.
          </p>
        </div>

      </div>

    </div>
  );
};

export default About;