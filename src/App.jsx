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
import "./responsive.css"

// .......dialogbox...........
import HomeSliderBanner from "./Pages/HomeSliderBanner/index.jsx";
import CategoryList from "./Pages/Category/index.jsx";
import SubCategoryList from "./Pages/Category/SubCatList.jsx";
import Users from "./Pages/Users/index.jsx";
import Orders from "./Pages/Orders/index.jsx";
import ForgotPassword from "./Pages/ForgotPassword/index.jsx";
import VerifyAccount from "./Pages/VerifyAccount/index.jsx";
import ChangePassword from "./Pages/ChangePassword/index.jsx";
import { fetchDataFromApi } from "./utils/api.js";
import Profile from "./Pages/Profile/index.jsx";
import ProductDetails from "./Pages/Products/ProductDetails.jsx";
import AddRAMS from "./Pages/Products/addRAMS.jsx";
import AddWEIGHTS from "./Pages/Products/AddWEIGHTS.jsx";
import AddSIZES from "./Pages/Products/AddSIZES.jsx";
import BannerV1List from "./Pages/Banners/BannerV1List.jsx";
import BlogList from "./Pages/Blog/index.jsx";

export const MyContext = createContext();

const App = () => {
  const [windowWidth, setWindowWidth] = useState(window.innerWidth)
  const [catData, setCatData] = useState([]);
  const [userData, setUserData] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isLogin, setIsLogin] = useState(false);
  const [isOpenFullScreenPanel, setIsOpenFullScreenPanel] = useState({
    open: false,
    model: "",
    id: "",
  });
  const [address, setAddress] = useState([]);

  useEffect(() => {
    console.log(windowWidth)
    if(windowWidth < 992) {
      setIsSidebarOpen(false)
    }
  })

  const router = createBrowserRouter([
    // >>>>>>>>>>>>>>>> Login >>>>>>>>>>>>>>>>>>

    {
      path: "/login",
      exact: true,
      element: (
        <>
          <Login />
        </>
      ),
    },

    // >>>>>>>>>>>>>>>>>>> VerifyAccount >>>>>>>>>>>>>>>

    {
      path: "/verify-account",
      exact: true,
      element: (
        <>
          <VerifyAccount />
        </>
      ),
    },

    // >>>>>>>>>>>>>>>>> ForgotPassword >>>>>>>>>>>>>>>>>

    {
      path: "/forgot-password",
      exact: true,
      element: (
        <>
          <ForgotPassword />
        </>
      ),
    },

    // >>>>>>>>>>>>>>>>>>>> ChangePassword  >>>>>>>>>>>>>>>>>>>
    {
      path: "/change-password",
      exact: true,
      element: (
        <>
          <ChangePassword />
        </>
      ),
    },

    // >>>>>>>>>>>>>> SignUp >>>>>>>>>>>>>>>>>>

    {
      path: "/sign-up",
      exact: true,
      element: (
        <>
          <SignUp />
        </>
      ),
    },
    // >>>>>>>>>>>>>>> Dashboard >>>>>>>>>>>>>>>>>>>>>>>>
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
                  isSidebarOpen === true ? "w-[16%]" : "w-[0px] opacity-0"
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

    // >>>>>>>>>>>>>>>>> HomeSliderBanner >>>>>>>>>>>>>>>>

    {
      path: "/homeSlider/list",
      exact: true,
      element: (
        <>
          <section className="main">
            <Header />
            <div className="contentMain flex">
              <div
                className={`overflow-hidden sidebarWrapper  transition-all duration-300 ${
                  isSidebarOpen === true ? "w-[18%]" : "w-[0px] opacity-0"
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

    // >>>>>>>>>>>>>>>>>>>>>>>> Users >>>>>>>>>>>>>>>>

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

    //  >>>>>>>>>>>>>>>>>>>>>>> Profile >>>>>>>>>>>>>>>>>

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

    // >>>>>>>>>>>>>>>>>>>>>>>.. Product.. >>>>>>>>>>>>>>>>>>>>>>>

    {
      path: "/products",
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

    // >>>>>>>>>>>>>>>>>> AddProduct >>>>>>>>>>>>>>> AddProduct

    {
      path: "/products/upload",
      exact: true,
      element: (
        <>
          <AddProduct />
        </>
      ),
    },

    // ............AddRAMS..................

    {
      path: "/product/addRams",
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
                <AddRAMS />
              </div>
            </div>
          </section>
        </>
      ),
    },

    // Weight ..................
    {
      path: "/product/addWeight",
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
                <AddWEIGHTS />
              </div>
            </div>
          </section>
        </>
      ),
    },

    // ................ Size ..................
    {
      path: "/proudct/addSize",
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
                <AddSIZES />
              </div>
            </div>
          </section>
        </>
      ),
    },

    // >>>>>>>>>>>>>>>>>>>>>>>>. ProductDetails >>>>>>>>>>>>>>>>>>

    {
      path: "/product/:id",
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
                <ProductDetails />
              </div>
            </div>
          </section>
        </>
      ),
    },

    // >>>>>>>>>>>>>>>>>>>>>> CategoryList >>>>>>>>>>>>>>>>>>>>>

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

    // >>>>>>>>>>>>>>>>> SubCategoryList >>>>>>>>>>>>>>>>>>>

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

    // >>>>>>>>>>>>>>>>>>>>>>>>>> Orders >>>>>>>>>>>>>>>>>>>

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

    // >>>>>>>>>>>>>>>>>>>>>>>. Banner >>>>>>>>>>>>>>>>>>>>>
    {
      path: "/bannerV1/list",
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
                <BannerV1List />
              </div>
            </div>
          </section>
        </>
      ),
    },

    // >>>>>>>>>>>>>>>>>>>>>>>. Blog >>>>>>>>>>>>>>>>>>>>>
    {
      path: "/blog/list",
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
                <BlogList />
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

  useEffect(() => {
       const handleResize = () => {
      setWindowWidth(window.innerWidth)
    }

    window.addEventListener("resize", handleResize)

    return () => {
      window.removeEventListener("resize", handleResize)
    }
    getCat();
  }, []);

  const getCat = () => {
    fetchDataFromApi("/api/category").then((res) => {
      setCatData(res?.data);
    });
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
    catData,
    setCatData,
    getCat,
    windowWidth,
  };

  return (
    <>
      <MyContext.Provider value={values}>
        <RouterProvider router={router} />
        <Toaster />
      </MyContext.Provider>
    </>
  );
};

export default App;
