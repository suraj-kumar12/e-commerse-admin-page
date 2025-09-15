import React, { useContext, useEffect, useState } from "react";
import { MyContext } from "../../App";
import CircularProgress from "@mui/material/CircularProgress";
import { FaCloudUploadAlt } from "react-icons/fa";
import {
  editData,
  fetchDataFromApi,
  postData,
  uploadImage,
} from "../../utils/api";
import { useNavigate } from "react-router-dom";
import { Button, Collapse, TextField } from "@mui/material";
import { PhoneInput } from "react-international-phone";
import Radio from "@mui/material/Radio";
import "react-international-phone/style.css";

const label = { inputProps: { "aria-label": "Checkbox demo" } };

const Profile = () => {
  const [phone, setPhone] = useState("");
  const [previews, setPreviews] = useState([]);
  const [upLoading, setUpLoading] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isLoading2, setIsLoading2] = useState(false);
  const [userId, setUserId] = useState("");
  const [address, setAddress] = useState([]);
  const [isChangePasswordFormShow, setIsChangePasswordFormShow] =
    useState(false);
  const [formFields, setFormFields] = useState({
    name: "",
    email: "",
    mobile: "",
  });

  const [changePassword, setChangePassword] = useState({
    email: "",
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [selectedValue, setSelectedValue] = useState("");

  const handleChange = (event) => {
    setSelectedValue(event.target.value);
  };

  const context = useContext(MyContext);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("accesstoken");
    console.log(token);
    if (token === null) {
      navigate("/login");
    } else {
      navigate("/profile");
    }
  }, [context?.isLogin]);

  useEffect(() => {
    const userAvatar = [];
    if (
      context?.userData?.avatar !== "" &&
      context?.userData?.avatar !== undefined
    ) {
      userAvatar.push(context?.userData?.avatar);
      setPreviews(userAvatar);
    }
  }, [context?.userData]);

  useEffect(() => {
    if (context?.userData?._id !== "" && context?.userData?._id !== undefined) {
      if (context?.userData?._id) {
        fetchDataFromApi(
          `/api/address/get?userId=${context?.userData?._id}`
        ).then((res) => {
          setAddress(res.address);
          context?.setAddress(res.address);

          console.log(res);
        });
      }

      setUserId(context?.userData?._id);
      setFormFields({
        name: context?.userData?.name,
        email: context?.userData?.email,
        mobile: context?.userData?.mobile,
      });

      const ph = `"${context?.userData?.mobile}"`;

      setPhone(ph);

      setChangePassword({
        email: context?.userData?.email,
      });
    }
  }, [context?.userData]);

  const onChangeInput = (e) => {
    const { name, value } = e.target;
    setFormFields(() => {
      return {
        ...formFields,
        [name]: value,
      };
    });

    setChangePassword(() => {
      return {
        ...changePassword,
        [name]: value,
      };
    });
  };

  const validValue = Object.values(formFields).every((el) => el);
  const validValue2 = Object.values(changePassword).every((el) => el);

  // update userDetail ..............

  function handleSubmit(e) {
    e.preventDefault();
    setIsLoading(true);

    if (formFields.name === "") {
      context.openAlertBox("error", "Please enter full name");
      return false;
    }

    if (formFields.email === "") {
      context.openAlertBox("error", "Please enter email id");
      return false;
    }

    if (formFields.mobile === "") {
      context.openAlertBox("error", "Please enter  mobile number");
      return false;
    }

    // update user-Detail .................
    editData(`/api/user/${userId}`, formFields, {
      withCredentials: true,
    }).then((res) => {
      if (res?.error !== true) {
        console.log(res);
        setIsLoading(false);
        context.openAlertBox("success", res?.data?.message);
      } else {
        context.openAlertBox("error", res?.data?.message);
        setIsLoading(false);
      }
    });
  }

  // changePassword  ............

  const handleSubmitChangePassword = (e) => {
    e.preventDefault();
    setIsLoading2(true);

    if (changePassword.oldPassword === "") {
      context.openAlertBox("error", "Please enter Old password");
      return false;
    }

    if (changePassword.newPassword === "") {
      context.openAlertBox("error", "Please enter New Password");
      return false;
    }

    if (changePassword.confirmPassword === "") {
      context.openAlertBox("error", "Please enter Confirm Password");
      return false;
    }

    if (changePassword.confirmPassword !== changePassword.newPassword) {
      context.openAlertBox("error", "Password and New Password not match");
      setIsLoading2(false);
      return false;
    }

    // update user-Detail .................
    postData(`/api/user/update-password`, changePassword, {
      withCredentials: true,
    }).then((res) => {
      console.log(res);
      if (res?.error !== true) {
        console.log(res);
        setIsLoading2(false);
        context.openAlertBox("success", res?.message);
      } else {
        setIsLoading2(false);
        context.openAlertBox("error", res?.message);
      }
    });
  };

  let selectedImages = [];

  const onChangeFile = async (e, apiEndPoint) => {
    try {
      setPreviews([]);
      const files = e.target.files;
      setUpLoading(true);
      console.log(files);

      for (var i = 0; i < files.length; i++) {
        if (
          // validate...........
          files[i] &&
          (files[i].type === "image/jpeg" ||
            files[i].type === "image/jpg" ||
            files[i].type === "image/png" ||
            files[i].type === "image/webp")
        ) {
          const file = files[i];
          selectedImages.push(file);
          const formData = new FormData();
          formData.append(`avatar`, file);

          const previewUrl = URL.createObjectURL(file);
          setPreviews((prev) => [...prev, previewUrl]);

          // api calling ..........
          uploadImage("/api/user/user-avatar", formData).then((res) => {
            setUpLoading(false);
            let avatar = [];
            avatar.push(res?.data?.avatar);
            setPreviews(avatar);
            console.log(res);
          });
        } else {
          context.openAlertBox(
            "error",
            "Pleage select a valid JPG,JPEG,WEBP or PNG image file."
          );
          setUpLoading(false);
          return false;
        }
      }
    } catch (error) {
      console.log(error);
      return error.response.data?.message || error.message;
    }
  };
  return (
    <>
      <div className="card my-4 pt-5 w-[65%] shadow-md sm:rounded-lg bg-white px-5 pb-5">
        <div className="flex items-center justify-between">
          <h2 className="text-[18px] font-[600]">User Profile</h2>

          <Button
            className="!ml-auto"
            onClick={() =>
              setIsChangePasswordFormShow(!isChangePasswordFormShow)
            }
          >
            Change Password
          </Button>
        </div>

        <br />

        <div className="w-[110px] h-[110px] rounded-full overflow-hidden mb-4 relative group flex items-center justify-center bg-gray-200">
          {upLoading ? (
            <CircularProgress color="inherit" />
          ) : (
            <>
              {previews?.length > 0 ? (
                previews.map((img, index) => (
                  <img
                    src={img}
                    key={index}
                    className="w-full h-full object-cover"
                  />
                ))
              ) : (
                <img
                  src="/user img.png"
                  className="w-full h-full object-cover"
                />
              )}
            </>
          )}

          <div className="overlay w-[100%] h-[100%] absolute top-0 left-0 z-50 bg-[rgba(0,0,0,0.7)] flex items-center justify-center cursor-pointer opacity-0 transition-all group-hover:opacity-100">
            <FaCloudUploadAlt className="text-[25px] text-[#fff] " />
            <input
              type="file"
              className="absolute top-0 left-0 w-full h-full opacity-0"
              accept="image/*"
              onChange={(e) => onChangeFile(e, "/api/user/user-avatar")}
              name="avatar"
            />
          </div>
        </div>

        <form className="form mt-8" onSubmit={handleSubmit}>
          <div className="flex items-center gap-5">
            <div className="w-[50%]">
              <input
                type="text"
                className="w-full bg-[#fff] h-[40px] border border-[rgba(0,0,0,0.1)] focus:outline-none focus:border-[rgba(0,0,0,0.4)] rounded-sm p-3 text-sm"
                name="name"
                value={formFields.name}
                disabled={isLoading === true ? true : false}
                onChange={onChangeInput}
              />
            </div>

            <div className="w-[50%]">
              <input
                type="email"
                className="w-full bg-[#fff] h-[40px] border border-[rgba(0,0,0,0.1)] focus:outline-none focus:border-[rgba(0,0,0,0.4)] rounded-sm p-3 text-sm"
                name="email"
                value={formFields.email}
                disabled={isLoading === true ? true : false}
                onChange={onChangeInput}
              />
            </div>
          </div>
          <div className="flex items-center mt-5">
            <div className="w-[49%]">
              <PhoneInput
                defaultCountry="in"
                value={phone}
                onChange={(phone) => {
                  setPhone(phone);
                  setFormFields(() => ({
                    ...formFields,
                    mobile: phone,
                  }));
                }}
                disabled={isLoading === true ? true : false}
              />
            </div>
          </div>
          <br />
          <div
            className="flex items-center justify-center hover:bg-[#e7f3f9] p-5 border border-dashed border-[rgba(0,0,0,0.2)] bg-[#f1f1f1]"
            onClick={() =>
              context.setIsOpenFullScreenPanel({
                open: true,
                model: "Add New Address",
              })
            }
          >
            <span className="text-[14px] font-[500]">Add Address</span>
          </div>
          <div className="flex gap-2 flex-col  mt-4">
            {address?.length > 0 ? (
              address.map((address, index) => (
                <label
                  key={index}
                  className="addressBox w-full border border-dashed border-[rgba(0,0,0,0.2)] flex items-center justify-center bg-[#f1f1f1] p-3 rounded-md cursor-pointer"
                >
                  <Radio
                    {...label}
                    name="address"
                    value={
                      address?.address_line1 +
                      address?.city +
                      address?.pincode +
                      address?.state +
                      address?.country
                    }
                    checked={
                      selectedValue ===
                      address?.address_line1 +
                        " " +
                        address?.city +
                        " " +
                        address?.pincode +
                        " " +
                        address?.state +
                        " " +
                        address?.country
                    }
                    onChange={handleChange}
                  />
                  <span>
                    {address?.address_line1 +
                      " " +
                      address?.city +
                      " " +
                      address?.pincode +
                      " " +
                      address?.state +
                      " " +
                      address?.country}
                  </span>
                </label>
              ))
            ) : (
              <p>No address found</p>
            )}
          </div>
          <br />
          <div className="flex items-center gap-4">
            <Button className="btn-blue btn-org btn-sm w-full" type="submit">
              {isLoading === true ? (
                <CircularProgress color="inherit" />
              ) : (
                "Update Profile"
              )}
            </Button>
          </div>
        </form>
      </div>

      <Collapse in={isChangePasswordFormShow}>
        <div className="card w-[65%] bg-white p-5 shadow-md rounded-md">
          <div className="flex items-center pb-3">
            <h2 className="pb-0 text-[18px] font-[600]">Change Password</h2>
          </div>
          <hr />

          <form className="mt-5" onSubmit={handleSubmitChangePassword}>
            <div className="flex items-center gap-5">
              <div className="w-[50%]">
                <TextField
                  label="Old Password"
                  type="password"
                  variant="outlined"
                  size="small"
                  className="w-full"
                  name="oldPassword"
                  value={changePassword.oldPassword || ""}
                  disabled={isLoading2 === true ? true : false}
                  onChange={onChangeInput}
                  autoComplete="new-password"
                />
              </div>

              <div className="w-[50%]">
                <TextField
                  label="New Password"
                  type="password"
                  variant="outlined"
                  size="small"
                  className="w-full"
                  name="newPassword"
                  value={changePassword.newPassword || ""}
                  onChange={onChangeInput}
                />
              </div>
            </div>
            <div className="flex items-center mt-5">
              <div className="w-[49%]">
                <TextField
                  type="password"
                  label="Confirm Password"
                  variant="outlined"
                  autoComplete="off"
                  size="small"
                  className="w-full"
                  name="confirmPassword"
                  value={changePassword.confirmPassword || ""}
                  disabled={isLoading === true ? true : false}
                  onChange={onChangeInput}
                />
              </div>
            </div>
            <br />
            <div className="flex items-center gap-4">
              <Button
                className="btn-org btn-blue btn-lg btn-sm w-full"
                type="submit"
                disabled={!validValue2}
              >
                {isLoading2 === true ? (
                  <CircularProgress color="inherit" />
                ) : (
                  "Change Password"
                )}
              </Button>
            </div>
          </form>
        </div>
      </Collapse>
    </>
  );
};

export default Profile;
