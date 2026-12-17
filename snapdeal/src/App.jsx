import { useEffect } from "react";
import { Routes, Route, Navigate } from "react-router";
import { Toaster } from "react-hot-toast";
import { login } from "../redux/authSlice.js";
import { useDispatch } from "react-redux";
import UserLayout from "./layouts/UserLayout.jsx";
import api from "./config/AxiosConfig.js";

// User pages
import Home from "./pages/user/Home.jsx";
import Cart from "./pages/user/Cart.jsx";
import Payment from "./pages/user/Payment.jsx";
import Profile from "./pages/user/Profile.jsx";
import OrderConfirmation from "./pages/user/OrderConfirmation.jsx";
import SingleProduct from "./pages/user/SingleProduct.jsx";
import Login from "./pages/user/Login.jsx";
import Register from "./pages/user/Register.jsx";

// Seller pages
import SellerDashboard from "./pages/seller/Dashboard.jsx";
import SellerOrders from "./pages/seller/Orders.jsx";
import SellerAllProducts from "./pages/seller/AllProducts.jsx";
import SellerProductDetails from "./pages/seller/ProductDetails.jsx";
import SellerAddProduct from "./pages/seller/AddProduct.jsx";
import SellerPayment from "./pages/seller/Payment.jsx";
import SellerPayment2 from "./pages/seller/Payment2.jsx";
import SellerProfile from "./pages/seller/Profile.jsx";

// Admin pages
import AdminDashboard from "./pages/admin/Dashboard.jsx";

function App() {
  const dispatch = useDispatch();
  const getCurrentUser = async () => {
    try {
      const response = await api.get("/auth/get-current-user");
      if (response.data.success) {
        dispatch(login(response.data.user));
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getCurrentUser();
  }, []);
  return (
    <>
      <Toaster position="top-center" />
      <Routes>
        {/* Shopping pages: Navbar + page + Footer */}
        <Route element={<UserLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/order-confirmation" element={<OrderConfirmation />} />
          <Route path="/product" element={<SingleProduct />} />
        </Route>

        {/* Full-screen pages */}
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

        {/* Seller */}
        <Route
          path="/seller"
          element={<Navigate to="/seller/dashboard" replace />}
        />
        <Route path="/seller/dashboard" element={<SellerDashboard />} />
        <Route path="/seller/orders" element={<SellerOrders />} />
        <Route path="/seller/products" element={<SellerAllProducts />} />
        <Route
          path="/seller/products/details"
          element={<SellerProductDetails />}
        />
        <Route path="/seller/products/add" element={<SellerAddProduct />} />
        <Route path="/seller/payments" element={<SellerPayment />} />
        <Route path="/seller/payments-2" element={<SellerPayment2 />} />
        <Route path="/seller/profile" element={<SellerProfile />} />

        {/* Admin */}
        <Route
          path="/admin"
          element={<Navigate to="/admin/dashboard" replace />}
        />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
      </Routes>
    </>
  );
}

export default App;
