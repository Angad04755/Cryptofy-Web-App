import { createBrowserRouter } from "react-router-dom";
import AppLayout from "../layout/AppLayout";
import { lazy } from "react";

const HomePage = lazy(() => import("../pages/HomePage"));
const PriceList = lazy(() => import("../components/pricelist/PriceList"));
const PriceDetails = lazy(() => import("../components/pricedetails/PriceDetails"));
const Search = lazy(() => import("../components/search/Search"));
const BookMarkList = lazy(() => import("../components/bookmark/BookMarkList"));

const routes = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "/prices",
        element: <PriceList />,
      },
      {
        path: "/coin/:id",
        element: <PriceDetails />,
      },
      {
        path: "/search",
        element: <Search />,
      },
      {
        path: "/bookmarks",
        element: <BookMarkList />,
      },
    ],
  },
]);

export default routes;
