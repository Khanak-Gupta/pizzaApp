import "./Hero.css";
import { FaStar, FaArrowRight } from "react-icons/fa";
import pizza from "../../assets/hero-pizza-bg.png";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();
  return (
    <section className="hero">

      <div className="hero-content">

        <span className="hero-badge">
          Freshly Baked Everyday
        </span>

        <h1>
          Hot, Fresh &
          <span> Cheesy Pizza</span>
        </h1>

        <p>
          Experience authentic Italian flavors made with fresh ingredients,
          premium cheese and delivered straight to your doorstep in just
          <strong> 30 Minutes.</strong>
        </p>

        <div className="hero-rating">

          <div className="stars">
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
            <FaStar />
          </div>

          <span>4.9 (8,000+ Happy Customers)</span>

        </div>

        <div className="hero-buttons">

          <button
            className="primary-btn"
            onClick={() => navigate("/order-pizza")}
          >
            Order Now
            <FaArrowRight />
          </button>

          <button
            className="secondary-btn"
            onClick={() => navigate("/build-pizza")}
          >
            Build Pizza
          </button>


        </div>

      </div>

      <div className="hero-image">

        <div className="pizza-glow"></div>

        <img
          src={pizza}
          alt="Pizza"
          className="pizza"
        />

      </div>

    </section>
  );
};

export default Hero;