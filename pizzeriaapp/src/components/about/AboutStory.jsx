import { Link } from "react-router-dom";

import { FaLeaf, FaPizzaSlice, FaFireAlt, FaArrowRight } from "react-icons/fa";

import storyImage from "../../assets/images/story.jpg";
import "./AboutStory.css";

const AboutStory = () => {
  return (
    <section className="about-story">

      <div className="story-container">


        <div className="story-image">

          <img
            src={storyImage}
            alt="Our Story"
          />

        </div>


        <div className="story-content">

          <span className="story-tag">
            OUR STORY
          </span>

          <h2>
            Crafted With <span>Passion</span> Since 2015
          </h2>

          <p>
            At <strong>Pizzeria</strong>, every pizza begins with fresh dough,
            premium mozzarella, and authentic Italian recipes. Our chefs
            carefully prepare every order using hand-picked ingredients,
            creating the perfect balance of flavor, freshness, and quality.
          </p>

          <div className="story-list">

            <div className="story-item">
              <FaLeaf />
              <span>Fresh Ingredients Everyday</span>
            </div>

            <div className="story-item">
              <FaPizzaSlice />
              <span>Authentic Italian Recipes</span>
            </div>

            <div className="story-item">
              <FaFireAlt />
              <span>Stone Oven Baked Pizza</span>
            </div>

          </div>

          <Link to="/about" className="story-btn">
            Read More <FaArrowRight />
          </Link>

        </div>

      </div>

    </section>
  );
};

export default AboutStory;