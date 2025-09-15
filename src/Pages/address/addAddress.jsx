import React, { useContext, useEffect } from "react";
import { Button } from "@mui/material";
import { FaCloudUploadAlt } from "react-icons/fa";
import { PhoneInput } from "react-international-phone";
import "react-international-phone/style.css";
import { useState } from "react";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import { fetchDataFromApi, postData } from "../../utils/api";
import { MyContext } from "../../App";

const AddAddress = () => {
  const [phone, setPhone] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState(false);

  const context = useContext(MyContext);

  const [formFields, setFormFields] = useState({
    address_line1: "",
    city: "",
    state: "",
    pincode: "",
    country: "",
    mobile: "",
    status: "",
    userId: context?.userData?._id,
  });

  useEffect(() => {
    if (context?.userData?._id) {
      setFormFields((prev) => ({
        ...prev,
        userId: context.userData._id,
      }));
    }
  }, [context?.userData]);

  const handleChangeStatus = (event) => {
    setStatus(event.target.value);

    setFormFields((prev) => ({
      ...prev,
      status: event.target.value,
    }));
  };

  const onChangeInput = (e) => {
    const { name, value } = e.target;
    setFormFields(() => {
      return {
        ...formFields,
        [name]: value,
      };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    if (formFields.address_line1 === "") {
      context.openAlertBox("error", "Please enter Address Line 1");
      return false;
    }

    if (formFields.city === "") {
      context.openAlertBox("error", "Please enter your city name");
      return false;
    }

    if (formFields.state === "") {
      context.openAlertBox("error", "Please enter  your state");
      return false;
    }

    if (formFields.pincode === "") {
      context.openAlertBox("error", "Please enter  your pincode");
      return false;
    }

    if (formFields.country === "") {
      context.openAlertBox("error", "Please enter  your country");
      return false;
    }

    if (formFields.mobile === "") {
      context.openAlertBox(
        "error",
        "Please enter  your 10-digit mobile number"
      );
      return false;
    }

    // update user-Detail .................
    postData(`/api/address/add`, formFields, {
      withCredentials: true,
    }).then((res) => {
      console.log(res);
      if (res?.error !== true) {
        console.log(res);

        context?.setIsOpenFullScreenPanel({ open: false });
        context.openAlertBox("success", res?.data?.message);

        if (context?.userData?._id) {
          fetchDataFromApi(
            `/api/address/get?userId=${context?.userData?._id}`
          ).then((res) => {
            context?.setAddress(res.address);

            console.log(res);
          });
        }
      } else {
        context.openAlertBox("error", res?.data?.message);
        setIsLoading(false);
      }
    });
  };

  return (
    <section className="p-5 bg-gray-50">
      <form className="form p-8 py-3" onSubmit={handleSubmit}>
        <div className="scroll max-h-[72vh] overflow-y-scroll pr-4 pt-4">
          <div className="grid grid-cols-2 gap-4 mb-3">
            <div className="col w-[100%]">
              <h3 className="text-[14px] font-[500] mb-1">Address Line 1</h3>
              <input
                type="text"
                className="w-full bg-[#fff] h-[40px] border border-[rgba(0,0,0,0.1)] focus:outline-none focus:border-[rgba(0,0,0,0.4)] rounded-sm p-3 text-sm"
                name="address_line1"
                value={formFields.address_line1}
                onChange={onChangeInput}
              />
            </div>

            <div className="col w-[100%]">
              <h3 className="text-[14px] font-[500] mb-1">City</h3>
              <input
                type="text"
                className="w-full bg-[#fff] h-[40px] border border-[rgba(0,0,0,0.1)] focus:outline-none focus:border-[rgba(0,0,0,0.4)] rounded-sm p-3 text-sm"
                name="city"
                value={formFields.city}
                onChange={onChangeInput}
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-3">
            <div className="col w-[100%]">
              <h3 className="text-[14px] font-[500] mb-1">State</h3>
              <input
                type="text"
                className="w-full bg-[#fff] h-[40px] border border-[rgba(0,0,0,0.1)] focus:outline-none focus:border-[rgba(0,0,0,0.4)] rounded-sm p-3 text-sm"
                name="state"
                value={formFields.state}
                onChange={onChangeInput}
              />
            </div>

            <div className="col w-[100%]">
              <h3 className="text-[14px] font-[500] mb-1">Pincode</h3>
              <input
                type="text"
                className="w-full bg-[#fff] h-[40px] border border-[rgba(0,0,0,0.1)] focus:outline-none focus:border-[rgba(0,0,0,0.4)] rounded-sm p-3 text-sm"
                name="pincode"
                value={formFields.pincode}
                onChange={onChangeInput}
              />
            </div>

            <div className="col w-[100%]">
              <h3 className="text-[14px] font-[500] mb-1">Country</h3>
              <input
                type="text"
                className="w-full bg-[#fff] h-[40px] border border-[rgba(0,0,0,0.1)] focus:outline-none focus:border-[rgba(0,0,0,0.4)] rounded-sm p-3 text-sm"
                name="country"
                value={formFields.country}
                onChange={onChangeInput}
              />
            </div>

            <div className="col w-[100%]">
              <h3 className="text-[14px] font-[500] mb-1">Mobile</h3>
              <PhoneInput
                defaultCountry="in"
                value={phone}
                onChange={(phone) => {
                  setPhone(phone);
                  setFormFields((prev) => ({
                    ...prev,
                    mobile: phone,
                  }));
                }}
                disabled={isLoading === true ? true : false}
              />
            </div>

            <div className="col w-[100%]">
              <h3 className="text-[14px] font-[500] mb-1">Status</h3>
              <Select
                labelId="demo-simple-select-standard-label"
                id="demo-simple-select-standard"
                value={status}
                onChange={handleChangeStatus}
                size="small"
                className="w-full"
              >
                <MenuItem value={false}>False</MenuItem>
                <MenuItem value={true}>True</MenuItem>
              </Select>
            </div>
          </div>

          <br />
        </div>

        <div className="w-[250px]">
          <Button
            type="submit"
            className="btn-blue  btn-lg flex items-center w-full gap-2"
          >
            <FaCloudUploadAlt className="text-[25px] text-white" /> Publish and
            View
          </Button>
        </div>
      </form>
    </section>
  );
};

export default AddAddress;
