import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Home from "./pages/Home/Home";
import ProductDetail from "./pages/ProductDetail/ProductDetail";
import Category from "./pages/Category/Category";
import Cart from "./pages/Cart/Cart";
import Account from "./pages/Account/Account";  // 👈 importa Account

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />, // layout principal
    children: [
      { index: true, element: <Home /> },
      { path: "producto/:id", element: <ProductDetail /> },
      { path: "categoria/:id", element: <Category /> },
      { path: "carrito", element: <Cart /> },
      { path: "cuenta", element: <Account /> },  // 👈 aquí agregamos
    ],
  },
]);

export default router;
