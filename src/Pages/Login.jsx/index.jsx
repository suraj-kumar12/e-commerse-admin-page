import { Button } from "@mui/material";
import React, { useState } from "react";
import { CiLogin } from "react-icons/ci";
import { FaEye, FaEyeSlash, FaFacebook, FaRegUser } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { Link, NavLink, useNavigate } from "react-router-dom";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import { useContext } from "react";
import { MyContext } from "../../App";
import { postData } from "../../utils/api";
import CircularProgress from "@mui/material/CircularProgress";

const Login = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [loadingGoogle, setLoadingGoogle] = React.useState(false);
  const [loadingFb, setLoadingFb] = React.useState(false);
  const [isPasswordShow, setIsPasswordShow] = useState(false);
  const [formFields, setFormFields] = useState({
    email: "",
    password: "",
  });

  const context = useContext(MyContext);
  const navigate = useNavigate();

  function handleClickGoogle() {
    setLoadingGoogle(true);
  }

  function handleClickFb() {
    setLoadingFb(true);
  }

  const onChangeInput = (e) => {
    const { name, value } = e.target;
    setFormFields(() => {
      return { ...formFields, [name]: value };
    });
  };

  const validValue = Object.values(formFields).every((el) => el);

  // forgot password>>>>>>>>>>>>>>>>>>>>>>

  const forgotPassword = async () => {
    if (formFields.email === "") {
      context.openAlertBox("error", "please enter email Id");
      return false;
    }

    try {
      context.openAlertBox("success", `OTP send to ${formFields.email}`);
      localStorage.setItem("userEmail", formFields.email);
      localStorage.setItem("actionType", "forgot-password");

      // forgotPassword API call
      const res = await postData("/api/user/forgot-password", {
        email: formFields.email,
      });

      if (res?.success === true) {
        context.openAlertBox("success", res?.message);
        navigate("/verify-account");
      } else {
        context.openAlertBox("error", res?.message);
      }
    } catch (error) {
      context.openAlertBox("error", error.response.data?.message);
    }
  };

  // admin login>>>>>>>>>>
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    // validation for login...
    if (formFields.email === "") {
      context.openAlertBox("error", "Please enter email id");
      setIsLoading(false);
      return;
    }

    if (formFields.password === "") {
      context.openAlertBox("error", "Please enter password");
      setIsLoading(false);
      return;
    }

    // api call for login ........

    try {
      const res = await postData("/api/user/login", formFields, {
        withCredentials: true,
      });

      console.log(res);
      if (res?.success === true) {
        context.openAlertBox("success", res?.message);

        setFormFields({
          email: "",
          password: "",
        });

        localStorage.setItem("accesstoken", res?.data?.accesstoken);
        localStorage.setItem("refreshtoken", res?.data?.refreshtoken);
        context.setIsLogin(true);

        navigate("/");
      } else {
        context.openAlertBox("error", res?.message);
        setIsLoading(false);
        navigate("/login");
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
    <section className="bg-white w-full">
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
          Welcome Back! <br /> Sign in with your credentials.
        </h1>
        <div className="flex items-center justify-center w-full mt-5 gap-2">
          <Button
            size="small"
            onClick={handleClickGoogle}
            endIcon={<FcGoogle />}
            loading={loadingGoogle}
            loadingPosition="end"
            variant="outlined"
            className="!bg-none !text-[15px] !px-5 !py-2 !capitalize !text-[rgba(0,0,0,0.7)]"
          >
            Signin with Google
          </Button>

          <Button
            size="small"
            onClick={handleClickFb}
            endIcon={<FaFacebook />}
            loading={loadingFb}
            loadingPosition="end"
            variant="outlined"
            className="!bg-none !text-[15px] !px-5 !py-2 !capitalize !text-[rgba(0,0,0,0.7)]"
          >
            Signin with Google
          </Button>
        </div>
        <br />
        <div className="w-full flex items-center justify-center gap-3">
          <span className="flex items-center !w-[100px] !h-[1px] !bg-[rgba(0,0,0,0.2)]"></span>
          <span className="text-[14px] font-[500]">
            Or, Sign in with your email
          </span>
          <span className="flex items-center w-[100px] h-[1px] bg-[rgba(0,0,0,0.2)]"></span>
        </div>

        <form className="w-full px-8 mt-3" onSubmit={handleSubmit}>
          <div className="form-group mb-4 w-full">
            <h4 className="text-[14px] font-[500] mb-1">Email</h4>
            <input
              type="email"
              className="w-full h-[50px] border-2 border-[rgba(0,0,0,0.1)] rounded-md focus:border-[rgba(0,0,0,0.7)] focus:outline-none px-3"
              name="email"
              value={formFields.email}
              disabled={isLoading === true ? true : false}
              onChange={onChangeInput}
            />
          </div>

          <div className="form-group mb-4 w-full">
            <h4 className="text-[14px] font-[500] mb-1">Password</h4>
            <div className="relative">
              <input
                type={isPasswordShow === false ? "password" : " text"}
                className="w-full h-[50px] border-2 border-[rgba(0,0,0,0.1)] rounded-md focus:border-[rgba(0,0,0,0.7)] focus:outline-none px-3"
                name="password"
                value={formFields.password}
                disabled={isLoading === true ? true : false}
                onChange={onChangeInput}
              />

              <Button
                className="!absolute top-[9px] right-[10px] z-50 !rounded-full !w-[35px] !h-[35px] !min-w-[35px] !text-gray-600"
                onClick={() => setIsPasswordShow(!isPasswordShow)}
              >
                {isPasswordShow === false ? (
                  <FaEye className="text-[18px]" />
                ) : (
                  <FaEyeSlash className="text-[18px]" />
                )}
              </Button>
            </div>
          </div>

          <div className="form-group flex w-full items-center justify-between mb-4">
            <FormControlLabel
              control={<Checkbox defaultChecked />}
              label="Remember Me"
            />

            <a
              className="text-primary-500 font-[700] text-[14px] hover:underline hover:text-gray-800 cursor-pointer"
              onClick={forgotPassword}
            >
              Forgot Password?
            </a>
          </div>

          <Button
            type="submit"
            className="btn-blue btn-lg w-full"
            disabled={!validValue}
          >
            {isLoading ? (
              <CircularProgress color="inherit" size={24} />
            ) : (
              "Sign In"
            )}
          </Button>
        </form>
      </div>
    </section>
  );
};

export default Login;
