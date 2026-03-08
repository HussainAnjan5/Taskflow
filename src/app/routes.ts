import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { Features } from "./pages/Features";
import { Pricing } from "./pages/Pricing";
import { About } from "./pages/About";
import { Blog } from "./pages/Blog";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "features", Component: Features },
      { path: "pricing", Component: Pricing },
      { path: "about", Component: About },
      { path: "blog", Component: Blog },
      {
        path: "*",
        Component: Home,
      },
    ],
  },
]);
