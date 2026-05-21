import { useRoutes } from "react-router-dom";

// Layout
import MainLayout from "../layout/MainLayout";

// Pages
import Home from "../page/Home";
import About from "../page/About";
import Contact from "../page/Contact";
import ProductDetail from "../page/ProductDetail";

function AppRoutes() {

  const routes = useRoutes([
    {
      path: "/",
      element: <MainLayout />,

      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: "about",
          element: <About />,
        },
        {
          path: "contact",
          element: <Contact />,
        },
        {
          path: "product/:id",
          element: <ProductDetail />,
        },
      ],
    },
  ]);

  return routes;
}

export default AppRoutes;
