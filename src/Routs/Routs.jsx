import React from "react";
import { createBrowserRouter } from "react-router";
import Root from "../pages/Root/Root";
import Error from "../pages/Error/Error";
import Home from "../pages/Home/Home";
import About from "../components/About/About";
import BookDetails from "../pages/BookDetails/BookDetails";
import RedList from "../pages/RedList/RedList";
// import { RouterProvider } from "react-router/dom";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    errorElement: <Error></Error>,
    children: [
      {
        index: true,
        loader: () => fetch("/booksData.json"),
        path: "/",
        Component: Home,
      },
      {
        path: "/about",
        Component: About,
      },
      {
        path: "/about/:id",
        loader: ({ params }) =>
          fetch("/booksData.json").then((res) => {
            if (!res.ok)
              throw new Response("Failed to load books", { status: 500 });
            return res.json();
          }),
        errorElement: <Error />,
        Component: About,
      },
      {
        path: "redList",
        loader: () => fetch("/booksData.json"),
        Component: RedList,
      },
      {
        path: "/bookDetails/:id",
        loader: ({ params }) =>
          fetch("/booksData.json").then((res) => {
            if (!res.ok)
              throw new Response("Failed to load books", { status: 500 });
            return res.json();
          }),
        errorElement: <Error />,
        Component: BookDetails,
      },
    ],
  },
]);
