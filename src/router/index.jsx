import { createBrowserRouter, RouterProvider } from "react-router-dom";
import App from "../App";
import NotFound from "../components/NotFound";
import Main from "../components/Main/main";
import About from "../components/About";
import Skills from "../components/Skills";
import Contact from "../components/Contact";

let router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    errorElement: <NotFound />,
    children: [
      { index: true, element: <Main /> },

      { path: "/about", element: <About /> },

      { path: "/skills", element: <Skills /> },

      { path: "/contact", element: <Contact /> },
    ],
  },
]);

const AppRouter = () => <RouterProvider router={router} />;

export default AppRouter;
