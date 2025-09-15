import { Button } from "@mui/material";
import React from "react";
import { CiLogin } from "react-icons/ci";
import { FaRegUser } from "react-icons/fa";

import { Link, NavLink } from "react-router-dom";

const ForgotPassword = () => {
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
          <img
            src="	https://ecommerce-admin-view.netlify.app/icon.svg"
            alt=""
            className="mx-auto
          "
          />
        </div>
        <h1 className="text-center text-[35px] font-[800] mt-4">
          Having trouble to sign in? <br /> Reset your password.
        </h1>

        <br />
        <div className="w-full flex items-center justify-center gap-3">
          <span className="flex items-center !w-[100px] !h-[1px] !bg-[rgba(0,0,0,0.2)]"></span>
          <span className="text-[14px] font-[500]">
            Or, Sign in with your email
          </span>
          <span className="flex items-center w-[100px] h-[1px] bg-[rgba(0,0,0,0.2)]"></span>
        </div>

        <form className="w-full px-8 mt-3">
          <div className="form-group mb-4 w-full">
            <h4 className="text-[14px] font-[500] mb-1">Email</h4>
            <input
              type="email"
              className="w-full h-[50px] border-2 border-[rgba(0,0,0,0.1)] rounded-md focus:border-[rgba(0,0,0,0.7)] focus:outline-none px-3"
            />
          </div>

          <Button className="btn-blue btn-lg w-full">Reset Password</Button>
          <br />
          <br />

          <div className="text-center flex items-center justify-center gap-4">
            <span>Don't want to reset?</span>
            <Link
              to={"/forgot-password"}
              className="text-primary-500 font-[700] text-[15px] hover:underline hover:text-gray-700"
            >
              Sign In?
            </Link>
          </div>
        </form>
      </div>
    </section>
  );
};

export default ForgotPassword;
