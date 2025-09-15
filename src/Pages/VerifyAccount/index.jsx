import { Button } from "@mui/material";
import React, { useState } from "react";
import { CiLogin } from "react-icons/ci";
import { FaRegUser } from "react-icons/fa";
import { Link, NavLink } from "react-router-dom";
import OtpBox from "../../Component/OtpBox";
import { useContext } from "react";
import { MyContext } from "../../App";
import { useNavigate } from "react-router-dom";
import { postData } from "../../utils/api";
import CircularProgress from "@mui/material/CircularProgress";
const VerifyAccount = () => {
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const context = useContext(MyContext);
  const navigate = useNavigate();

  const email = localStorage.getItem("userEmail");
  const actionType = localStorage.getItem("actionType");

  const handleOtpChange = (value) => {
    setOtp(value);
  };

  const verifyOtp = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    // check if OTP is empty
    if (otp === "") {
      context.openAlertBox("error", "Please enter Otp");
      setIsLoading(false);
      return;
    }

    try {
      let res;

      if (actionType === "register") {
        res = await postData("/api/user/verifyEmail", {
          email: localStorage.getItem("userEmail"),
          otp: otp,
        });

        console.log(res);

        if (res?.error === false) {
          context.openAlertBox("success", res?.message);
          localStorage.removeItem("userEmail");
          navigate("/login");
        } else {
          context.openAlertBox("error", res?.message);
          setIsLoading(false);
        }
      }

      if (actionType === "forgot-password") {
        res = await postData("/api/user/verify-Forgot-Password-Otp", {
          email: localStorage.getItem("userEmail"),
          otp: otp,
        });

        console.log(res);

        if (res?.error === false) {
          context.openAlertBox("success", res?.message);

          navigate("/change-password");
        } else {
          context.openAlertBox("error", res?.message);
          setIsLoading(false);
        }
      }
    } catch (error) {
      console.log(error.message);
      if (error.response) {
        context.openAlertBox(
          "error",
          error.response.data?.message || error?.message || "Server Error"
        );
      }
      setIsLoading(false);
    }
  };

  return (
    <section className="bg-white w-full h-[100vh]">
      <header className="w-full fixed top-0 left-0 px-4 py-3 flex items-center justify-between z-50">
        <Link to="/">
          <img
            src="https://isomorphic-doc.vercel.app/images/logo.svg"
            alt=""
            className="w-[150]"
          />
        </Link>

        <div className="flex items-center gap-0">
          <NavLink to="/login" exact={true} activeClassName="isActive">
            <Button className="!rounded-full !text-[rgba(0,0,0,0.8)] !px-5 flex gap-1">
              <CiLogin className="text-[18px]" /> Login
            </Button>
          </NavLink>

          <NavLink to="/sign-up" exact={true} activeClassName="isActive">
            <Button className="!rounded-full !text-[rgba(0,0,0,0.8)] !px-5 flex gap-1">
              <FaRegUser className="text-[15px]" /> Sign Up
            </Button>
          </NavLink>
        </div>
      </header>
      <img
        src="https://ecommerce-admin-view.netlify.app/patern.webp"
        alt=""
        className="w-full fixed top-0 left-0 opacity-5 pointer-events-none"
      />

      <div className="loginBox card w-[600px] h-[auto] mx-auto pt-20 pb-52">
        <div className="text-center">
          <img src="./image.png" alt="" className="w-[100px] mx-auto" />
        </div>
        <h1 className="text-center text-[35px] font-[800] mt-4">
          Welcome Back! <br /> Please Verify Your Email.
        </h1>
        <br />
        <p className="text-center text-[15px]">
          OTP send to &nbsp;
          <span className="text-primary-500 font-bold">{email}</span>
        </p>

        <br />

        <form onSubmit={verifyOtp}>
          <div className="flex text-center items-center justify-center">
            <OtpBox length={6} onChange={handleOtpChange} />
          </div>
          <br />
          <div className="w-[300px] m-auto">
            <Button type="submit" className="btn-blue w-full">
              {isLoading === true ? (
                <CircularProgress color="inherit" />
              ) : (
                "Verify OTP"
              )}
            </Button>
          </div>
        </form>
        <br />
      </div>
    </section>
  );
};

export default VerifyAccount;
