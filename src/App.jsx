import React, { useState, useEffect } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Header from "./Component/Header";
import Sidebar from "./Component/Sidebar";
import "./App.css";
import Dashboard from "./Pages/Dashboard";
import { createContext } from "react";
import Login from "./Pages/Login.jsx";
import SignUp from "./Pages/SignUp/index.jsx";
import toast, { Toaster } from "react-hot-toast";
import Products from "./Pages/Products/index.jsx";
import AddProduct from "./Pages/Products/AddProduct.jsx";

// .......dialogbox...........
import Dialog from "@mui/material/Dialog";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Slide from "@mui/material/Slide";
import { MdClose } from "react-icons/md";
import { Button } from "@mui/material";
import HomeSliderBanner from "./Pages/HomeSliderBanner/index.jsx";
import AddHomeSlide from "./Pages/HomeSliderBanner/AddHomeSlide.jsx";
import CategoryList from "./Pages/Category/index.jsx";
import AddCategory from "./Pages/Category/AddCategory.jsx";
import SubCategoryList from "./Pages/Category/SubCatList.jsx";
import AddSubCategory from "./Pages/Category/AddSubCategory.jsx";
import Users from "./Pages/Users/index.jsx";
import Orders from "./Pages/Orders/index.jsx";
import ForgotPassword from "./Pages/ForgotPassword/index.jsx";
import VerifyAccount from "./Pages/VerifyAccount/index.jsx";
import ChangePassword from "./Pages/ChangePassword/index.jsx";
import { fetchDataFromApi } from "./utils/api.js";
import Profile from "./Pages/Profile/index.jsx";
import AddAddress from "./Pages/address/addAddress.jsx";
// import { useEffect } from "react";

export const MyContext = createContext();
const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});

const App = () => {
  const [userData, setUserData] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isLogin, setIsLogin] = useState(false);
  const [isOpenFullScreenPanel, setIsOpenFullScreenPanel] = useState({
    open: false,
    model: "",
  });
  const [address, setAddress] = useState([]);
  const router = createBrowserRouter([
    {
      path: "/",
      exact: true,
      element: (
        <>
          <section className="main">
            <Header />
            <div className="contentMain flex">
              <div
                className={`sidebarWrapper  transition-all duration-300 ${
                  isSidebarOpen === true ? "w-[16%]" : "w-0 opacity-0"
                }`}
              >
                <Sidebar />
              </div>

              <div
                className={`contentRight transition-all py-4 px-5 ${
                  isSidebarOpen === true ? "w-[82%]" : "w-[100%]"
                }`}
              >
                <Dashboard />
              </div>
            </div>
          </section>
        </>
      ),
    },

    {
      path: "products",
      exact: true,
      element: (
        <>
          <section className="main">
            <Header />
            <div className="contentMain flex">
              <div
                className={`sidebarWrapper  transition-all duration-300 ${
                  isSidebarOpen === true ? "w-[16%]" : "w-0 opacity-0"
                }`}
              >
                <Sidebar />
              </div>

              <div
                className={`contentRight transition-all py-4 px-5 ${
                  isSidebarOpen === true ? "w-[82%]" : "w-[100%]"
                }`}
              >
                <Products />
              </div>
            </div>
          </section>
        </>
      ),
    },

    {
      path: "/homeSlider/list",
      exact: true,
      element: (
        <>
          <section className="main">
            <Header />
            <div className="contentMain flex">
              <div
                className={`sidebarWrapper  transition-all duration-300 ${
                  isSidebarOpen === true ? "w-[16%]" : "w-0 opacity-0"
                }`}
              >
                <Sidebar />
              </div>

              <div
                className={`contentRight transition-all py-4 px-5 ${
                  isSidebarOpen === true ? "w-[82%]" : "w-[100%]"
                }`}
              >
                <HomeSliderBanner />
              </div>
            </div>
          </section>
        </>
      ),
    },

    {
      path: "/subCategory/list",
      exact: true,
      element: (
        <>
          <section className="main">
            <Header />
            <div className="contentMain flex">
              <div
                className={`sidebarWrapper  transition-all duration-300 ${
                  isSidebarOpen === true ? "w-[16%]" : "w-0 opacity-0"
                }`}
              >
                <Sidebar />
              </div>

              <div
                className={`contentRight transition-all py-4 px-5 ${
                  isSidebarOpen === true ? "w-[82%]" : "w-[100%]"
                }`}
              >
                <SubCategoryList />
              </div>
            </div>
          </section>
        </>
      ),
    },

    {
      path: "/orders",
      exact: true,
      element: (
        <>
          <section className="main">
            <Header />
            <div className="contentMain flex">
              <div
                className={`sidebarWrapper  transition-all duration-300 ${
                  isSidebarOpen === true ? "w-[16%]" : "w-0 opacity-0"
                }`}
              >
                <Sidebar />
              </div>

              <div
                className={`contentRight transition-all py-4 px-5 ${
                  isSidebarOpen === true ? "w-[82%]" : "w-[100%]"
                }`}
              >
                <Orders />
              </div>
            </div>
          </section>
        </>
      ),
    },

    {
      path: "/users",
      exact: true,
      element: (
        <>
          <section className="main">
            <Header />
            <div className="contentMain flex">
              <div
                className={`sidebarWrapper  transition-all duration-300 ${
                  isSidebarOpen === true ? "w-[16%]" : "w-0 opacity-0"
                }`}
              >
                <Sidebar />
              </div>

              <div
                className={`contentRight transition-all py-4 px-5 ${
                  isSidebarOpen === true ? "w-[82%]" : "w-[100%]"
                }`}
              >
                <Users />
              </div>
            </div>
          </section>
        </>
      ),
    },

    {
      path: "/category/list",
      exact: true,
      element: (
        <>
          <section className="main">
            <Header />
            <div className="contentMain flex">
              <div
                className={`sidebarWrapper  transition-all duration-300 ${
                  isSidebarOpen === true ? "w-[16%]" : "w-0 opacity-0"
                }`}
              >
                <Sidebar />
              </div>

              <div
                className={`contentRight transition-all py-4 px-5 ${
                  isSidebarOpen === true ? "w-[82%]" : "w-[100%]"
                }`}
              >
                <CategoryList />
              </div>
            </div>
          </section>
        </>
      ),
    },

    {
      path: "/login",
      exact: true,
      element: (
        <>
          <Login />
        </>
      ),
    },

    {
      path: "/forgot-password",
      exact: true,
      element: (
        <>
          <ForgotPassword />
        </>
      ),
    },

    {
      path: "/verify-account",
      exact: true,
      element: (
        <>
          <VerifyAccount />
        </>
      ),
    },

    {
      path: "/change-password",
      exact: true,
      element: (
        <>
          <ChangePassword />
        </>
      ),
    },

    {
      path: "/sign-up",
      exact: true,
      element: (
        <>
          <SignUp />
        </>
      ),
    },

    {
      path: "/products/upload",
      exact: true,
      element: (
        <>
          <AddProduct />
        </>
      ),
    },

    {
      path: "/profile",
      exact: true,
      element: (
        <>
          <section className="main">
            <Header />
            <div className="contentMain flex">
              <div
                className={`sidebarWrapper  transition-all duration-300 ${
                  isSidebarOpen === true ? "w-[16%]" : "w-0 opacity-0"
                }`}
              >
                <Sidebar />
              </div>

              <div
                className={`contentRight transition-all py-4 px-5 ${
                  isSidebarOpen === true ? "w-[82%]" : "w-[100%]"
                }`}
              >
                <Profile />
              </div>
            </div>
          </section>
        </>
      ),
    },
  ]);

  useEffect(() => {
    const token = localStorage.getItem("accesstoken");

    if (token !== null && token !== undefined && token !== "") {
      // setIsLogin(true);

      fetchDataFromApi("/api/user/user-details").then((res) => {
        setUserData(res.data);
        setIsLogin(true);
        // if (res?.response?.data?.error === true) {
        if (res?.response?.data?.message === "you have not login") {
          localStorage.removeItem("accesstoken");
          localStorage.removeItem("refreshtoken");
          openAlertBox("error", "Your session is closed please login again");
          setIsLogin(false);
          window.location.href = "/login";
        }
        // }
      });
    } else {
      setIsLogin(false);
    }
  }, [isLogin]);

  const openAlertBox = (status, msg) => {
    if (status === "success") {
      toast.success(msg);
    }
    if (status === "error") {
      toast.error(msg);
    }
    toast(status);
  };

  const values = {
    openAlertBox,
    isSidebarOpen,
    setIsSidebarOpen,
    isLogin,
    setIsLogin,
    isOpenFullScreenPanel,
    setIsOpenFullScreenPanel,
    userData,
    setUserData,
    address,
    setAddress,
  };

  return (
    <>
      <MyContext.Provider value={values}>
        <RouterProvider router={router} />

        <Dialog
          fullScreen
          open={isOpenFullScreenPanel.open}
          onClose={() =>
            setIsOpenFullScreenPanel({
              open: false,
            })
          }
          slots={{
            transition: Transition,
          }}
        >
          <AppBar sx={{ position: "relative" }}>
            <Toolbar>
              <IconButton
                edge="start"
                color="inherit"
                onClick={() => setIsOpenFullScreenPanel({ open: false })}
                aria-label="close"
              >
                <MdClose className="text-black" />
              </IconButton>
              <Typography sx={{ ml: 2, flex: 1 }} variant="h6" component="div">
                <span className="text-gray-800">
                  {isOpenFullScreenPanel?.model}
                </span>
              </Typography>
            </Toolbar>
          </AppBar>

          {isOpenFullScreenPanel?.model === "Add Product" && <AddProduct />}
          {isOpenFullScreenPanel?.model === "Add Home Slide" && (
            <AddHomeSlide />
          )}
          {isOpenFullScreenPanel?.model === "Add New Category" && (
            <AddCategory />
          )}

          {isOpenFullScreenPanel?.model === "Add New Sub Category" && (
            <AddSubCategory />
          )}

          {isOpenFullScreenPanel?.model === "Add New Address" && <AddAddress />}
        </Dialog>

        <Toaster />
      </MyContext.Provider>
    </>
  );
};

export default App;
