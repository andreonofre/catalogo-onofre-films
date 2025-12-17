import Home from "../pages/home/home";
import About from "../pages/about/about";

export const appRoutes = [
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/sobre",
    element: <About />,
  },
];
