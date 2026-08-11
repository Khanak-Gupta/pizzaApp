import { createBrowserRouter } from "react-router-dom";
import RootLayout from "../components/layout/RootLayout";
import Home from "../pages/Home/Home";
import OrderPizza from "../pages/OrderPizza/OrderPizza";
import BuildPizza from "../pages/BuildPizza/BuildPizza";
import About from "../pages/About/About";
import Conatct from "../pages/Contact/Conatct";
import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";
import Cart from "../pages/Cart/Cart";
import Privacy from "../pages/Privacy/Privacy";
import Terms from "../pages/Terms/Terms";
import Profile from "../pages/Profile/Profile";
import OrderSuccess from "../pages/OrderSuccess/OrderSuccess";
import Checkout from "../pages/Checkout/Checkout";
import Feedback from "../pages/Feedback/Feedback";



const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <Home />
      },
      {
        path: "order-pizza",
        element: <OrderPizza />
      },
      {
        path: "build-pizza",
        element: <BuildPizza />
      },
      {
        path: "about",
        element: <About />
      },
      {
        path: "contact",
        element: <Conatct />
      },
      {
        path: "login",
        element: <Login />
      },
      {
        path: "register",
        element: <Register />
      },
      {
        path: "cart",
        element: <Cart />
      },
      {
        path: "privacy-policy",
        element: <Privacy />
      },
      {
        path: "Terms",
        element: <Terms />
      },
      {
        path: "profile",
        element: <Profile />
      }, {
        path: "/build-pizza/:id",
        element: <BuildPizza />

      },
      {
        path: "/checkout",
        element: <Checkout />
      },

      {
        path: "/order-success",
        element: <OrderSuccess />
      },

      {
        path: "/feedback",
        element: <Feedback />
      },

    ]
  }
]);

export default router;