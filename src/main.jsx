import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Root from "./components/Root/Root";
import Header from "./components/Header/Header";
import Home from "./components/Home/Home";
import ViewBook from "./components/ViewBook/ViewBook";
import ListedBooks from "./components/ListedBooks/ListedBooks";
import PagesToRead from "./components/PagesToRead/PagesToRead";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,

    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/header",
        element: <Header />,
      },
      {
        path: "/listedBooks",
        element: <ListedBooks />,
        loader: () => fetch("../books.json"),
      },
      {
        path: "/pagesToRead",
        element: <PagesToRead />,
      },
      {
        path: "/viewBook/:bookId",
        element: <ViewBook />,
        loader: () => fetch("/books.json"),
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
