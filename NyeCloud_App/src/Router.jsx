import { createBrowserRouter } from "react-router-dom";
import Mainlayout from "./layout/Mainlayout";
import Home from "./page/Home";
import Login from "./auth/Login";
import Register from "./auth/RegisterForm";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Mainlayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "authLogin",
        element: <Login />,
      },
      {
        path: "authRegister",
        element: <Register />,
      },
    ],
  },
]);
