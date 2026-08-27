import { Button } from "@mui/material";
import React, { useState } from "react";
import { CiLogin } from "react-icons/ci";
import { FaEye, FaEyeSlash, FaFacebook, FaRegUser } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { Link, NavLink } from "react-router-dom";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import { useNavigate } from "react-router-dom";
import CircularProgress from "@mui/material/CircularProgress";
import { postData } from "../../utils/api";
import { useContext } from "react";
import { MyContext } from "../../App";
import toast from "react-hot-toast";
import { getAuth, signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { firebaseApp } from "../../firebase";
const auth = getAuth();
const googleProvider = new GoogleAuthProvider();

const SignUp = () => {
  const [loadingGoogle, setLoadingGoogle] = React.useState(false);
  const [loadingFb, setLoadingFb] = React.useState(false);
  const [isPasswordShow, setIsPasswordShow] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const [formFields, setFormFields] = useState({
    name: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate();
  const context = useContext(MyContext);

  const onChangeinput = (e) => {
    const { name, value } = e.target;
    setFormFields(() => {
      return {
        ...formFields,
        [name]: value,
      };
    });
  };

  const validValue = Object.values(formFields).every((el) => el);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    if (formFields.name === "") {
      context.openAlertBox("error", "Please enter full name");
      setIsLoading(false);
      return;
    }

    if (formFields.email === "") {
      context.openAlertBox("error", "Please enter email");
      setIsLoading(false);
      return;
    }

    if (formFields.password === "") {
      context.openAlertBox("error", "Please enter password");
      setIsLoading(false);
      return;
    }

    postData("/api/user/register", formFields).then((res) => {
      if (res?.success) {
        localStorage.setItem("userEmail", formFields.email);
        localStorage.setItem("actionType", "register");
        context.openAlertBox("success", res.message);
        setIsLoading(false);

        setFormFields({
          name: "",
          email: "",
          password: "",
        });
        navigate("/verify-account");
      } else {
        context.openAlertBox("error", res.response.data.message);
      }
    });
  };

  function handleClickGoogle() {
    setLoadingGoogle(true);
  }

  function handleClickFb() {
    setLoadingFb(true);
  }

  const authWithGoogle = () => {
    signInWithPopup(auth, googleProvider)
      .then((result) => {
        // This gives you a Google Access Token. You can use it to access the Google API.
        const credential = GoogleAuthProvider.credentialFromResult(result);
        const token = credential.accessToken;
        // The signed-in user info.
        const user = result.user;
        // IdP data available using getAdditionalUserInfo(result)
        // ...

        const fields = {
          name: user.providerData[0].displayName,
          email: user.providerData[0].email,
          password: null,
          avatar: user.providerData[0].photoURL,
          mobile: user.providerData[0].phoneNumber,
          signUpWithGoogle: true,
          role: "USER",
        };
        postData("/api/user/authWithGoogle", fields).then((res) => {
          if (res?.success) {
            localStorage.setItem("userEmail", fields.email);
            localStorage.setItem("accesstoken", res?.data?.accesstoken);
            localStorage.setItem("refreshtoken", res?.data?.refreshtoken);
            localStorage.setItem("actionType", "register");
            context.openAlertBox("success", res.message);
            setIsLoading(false);

            setFormFields({
              name: "",
              email: "",
              password: "",
            });

            context.openAlertBox("success", res.message);
            context.setIsLogin(true);
            navigate("/");
          } else {
            context.openAlertBox("error", res.response.data.message);
          }
        });
      })
      .catch((error) => {
        // Handle Errors here.
        const errorCode = error.code;
        const errorMessage = error.message;
        // The email of the user's account used.
        const email = error.customData.email;
        // The AuthCredential type that was used.
        const credential = GoogleAuthProvider.credentialFromError(error);
        // ...
      });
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
          <NavLink
            to="/login"
            className={({ isActive }) => (isActive ? "isActive" : "")}
          >
            <Button className="!rounded-full !text-[rgba(0,0,0,0.8)] !px-5 flex gap-1">
              <CiLogin className="text-[18px]" /> Login
            </Button>
          </NavLink>

          <NavLink
            to="/login"
            className={({ isActive }) => (isActive ? "isActive" : "")}
          >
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

      <div className="loginBox card w-[600px] h-[auto] mx-auto pt-10 right-0 pb-52 left-0">
        <div className="text-center">
          <img
            src="	https://ecommerce-admin-view.netlify.app/icon.svg"
            alt=""
            className="mx-auto
          "
          />
        </div>
        <h1 className="text-center text-[35px] font-[800] mt-4">
          Join us today! Get special <br /> benefits and stay up-to-date.
        </h1>
        <div className="flex items-center justify-center w-full mt-5 gap-2">
          <Button
            size="small"
            onClick={authWithGoogle}
            endIcon={<FcGoogle />}
            loading={loadingGoogle}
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
            <h4 className="text-[14px] font-[500] mb-1">FullName</h4>
            <input
              type="text"
              className="w-full h-[50px] border-2 border-[rgba(0,0,0,0.1)] rounded-md focus:border-[rgba(0,0,0,0.7)] focus:outline-none px-3"
              name="name"
              value={formFields.name}
              disabled={isLoading === true ? true : false}
              onChange={onChangeinput}
            />
          </div>

          <div className="form-group mb-4 w-full">
            <h4 className="text-[14px] font-[500] mb-1">Email</h4>
            <input
              type="email"
              className="w-full h-[50px] border-2 border-[rgba(0,0,0,0.1)] rounded-md focus:border-[rgba(0,0,0,0.7)] focus:outline-none px-3"
              value={formFields.email}
              disabled={isLoading === true ? true : false}
              name="email"
              onChange={onChangeinput}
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
                onChange={onChangeinput}
                disabled={isLoading === true ? true : false}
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

            <Link
              to="/forgot-password"
              className="text-primary-500 font-[700] text-[14px] hover:underline hover:text-gray-800"
            >
              Forgot Password?
            </Link>
          </div>

          <Button
            type="submit"
            className="btn-blue btn-lg w-full"
            disabled={!validValue}
          >
            {isLoading === true ? (
              <CircularProgress color="inherit" />
            ) : (
              "Sign Up"
            )}
          </Button>
        </form>
      </div>
    </section>
  );
};

export default SignUp;
