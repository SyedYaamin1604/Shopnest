import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./Layout.tsx";
import "./index.css";

// All Pages Routes
import Home from "./Pages/Home/Home.tsx";
import Cart from "./Pages/Cart/Cart.tsx";
import Categories from "./Pages/Categories/Categories.tsx";
import SingleCategory from "./Pages/Single Category/SingleCategory.tsx";
import Checkout from "./Pages/Checkout/Checkout.tsx";
import Login from "./Pages/Login/Login.tsx";
import Register from "./Pages/Register/Register.tsx";
import Shop from "./Pages/Shop/Shop.tsx";
import Product from "./Pages/Product/Product.tsx";
import Offers from "./Pages/Offer/Offers.tsx";

// Profile Page Routes
import ProfileLayout from "./Component/ProfileLayout.tsx";
import ProfileOverview from "./Pages/Profile Overview/ProfileOverview.tsx";
import ProfileOrders from "./Pages/Profile Orders/ProfileOrders.tsx";
import ProfileSettings from "./Pages/Profile Settings/ProfileSettings.tsx";
import Wishlist from "./Pages/Wishlist/Wishlist.tsx";

//Admin Pages Routes
import AdminLayout from "./Component/Adminlayout.tsx";
import AdminDashboard from "./Pages/Admin Dashboard/AdminDashboard.tsx";
import AdminOrderManagement from "./Pages/Admin Order Management/AdminOrderManagement.tsx";
import AdminProductManagement from "./Pages/Admin Product Management/AdminProductManagement.tsx";
import AdminUserManagement from "./Pages/Admin User Management/AdminUserManagement.tsx";
import AdminSupportConsole from "./Pages/Admin Support Console/AdminSupportConsole.tsx";

//Protected Route Component Call
import ProtectedRoutes from "./Component/ProtectedRoutes.tsx";

const router = createBrowserRouter([
  {
    path: "",
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/categories", element: <Categories /> },
      { path: "/categories/:id", element: <SingleCategory /> },
      { path: "/offers", element: <Offers />, },
      { path: "/offers/:id", element: <Offers /> },
      { path: "/shop", element: <Shop /> },
      { path: "/shop/:id", element: <Product /> },

      // Nested Profile Section
      {
        element: <ProtectedRoutes role="user" />,
        children: [
          { path: "/cart", element: <Cart /> },
          { path: "/checkout", element: <Checkout /> },
          {
            path: "/profile",
            element: <ProfileLayout />,
            children: [
              { index: true, element: <ProfileOverview /> },
              { path: "/profile/orders", element: <ProfileOrders /> },
              { path: "/profile/settings", element: <ProfileSettings /> },
              { path: "/profile/wishlist", element: <Wishlist /> },
            ]
          }
        ],
      },
    ],
  },

  // Nested Admin Section
  {
    element: <ProtectedRoutes role="admin" />,
    children: [
      { path: "/cart", element: <Cart /> },
      { path: "/checkout", element: <Checkout /> },
      {
        path: "/admin",
        element: <AdminLayout />,
        children: [
          { index: true, element: <AdminDashboard /> },
          { path: "/admin/order-management", element: <AdminOrderManagement /> },
          { path: "/admin/product-management", element: <AdminProductManagement /> },
          { path: "/admin/user-management", element: <AdminUserManagement /> },
          { path: "/admin/support-console", element: <AdminSupportConsole /> },
        ]
      }
    ],
  },

  { path: "/login", element: <Login />, },
  { path: "/register", element: <Register />, },
]);

createRoot(document.getElementById("root")!).render(
  <RouterProvider router={router}></RouterProvider>,
);
